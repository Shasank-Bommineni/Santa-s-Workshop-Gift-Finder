import { GoogleGenAI, Type, type Schema } from "@google/genai";
import { FALLBACK_RESPONSE } from "@/lib/fallback";
import { buildUserPrompt, SYSTEM_PROMPT } from "@/lib/prompt";
import { validateGiftRequest, validateGiftResponse } from "@/lib/schema";

export const maxDuration = 30;

const GIFT_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    recipientSummary: {
      type: Type.STRING,
      description: "A 1-sentence summary of the recipient.",
    },
    gifts: {
      type: Type.ARRAY,
      description: "Exactly 4 specific, buyable gift ideas within budget.",
      items: {
        type: Type.OBJECT,
        properties: {
          id: {
            type: Type.STRING,
            description: 'Gift id: "g1", "g2", "g3", or "g4".',
          },
          name: {
            type: Type.STRING,
            description: "Specific, buyable product name.",
          },
          approxPrice: {
            type: Type.NUMBER,
            description: "Approximate price in the requested currency, <= budget.",
          },
          whyItFits: {
            type: Type.STRING,
            description: "Short explanation of why this fits the recipient.",
          },
        },
        required: ["id", "name", "approxPrice", "whyItFits"],
      },
    },
    debate: {
      type: Type.ARRAY,
      description:
        "7 to 9 debate turns between practical, sentimental, and chaotic elves.",
      items: {
        type: Type.OBJECT,
        properties: {
          elf: {
            type: Type.STRING,
            enum: ["practical", "sentimental", "chaotic"],
          },
          text: {
            type: Type.STRING,
            description:
              "Max 2 sentences in the elf's voice reacting to the previous elf.",
          },
          backsGiftId: {
            type: Type.STRING,
            nullable: true,
            description: 'One of "g1"-"g4" or null.',
          },
        },
        required: ["elf", "text", "backsGiftId"],
      },
    },
    santa: {
      type: Type.OBJECT,
      properties: {
        pickGiftId: {
          type: Type.STRING,
          description: 'Winning gift id from "g1"-"g4".',
        },
        reason: {
          type: Type.STRING,
          description:
            "Max 2 sentences from Santa naming the gift and acknowledging both the backed and overruled elf.",
        },
        elfHeSidedWith: {
          type: Type.STRING,
          enum: ["practical", "sentimental", "chaotic"],
        },
      },
      required: ["pickGiftId", "reason", "elfHeSidedWith"],
    },
  },
  required: ["recipientSummary", "gifts", "debate", "santa"],
};

const MAX_RETRIES = 2;
const REQUEST_TIMEOUT_MS = 15000;

async function callGeminiWithTimeout(
  ai: GoogleGenAI,
  model: string,
  contents: string
): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: GIFT_RESPONSE_SCHEMA,
        temperature: 0.9,
        abortSignal: controller.signal,
      },
    });
    return response.text ?? "";
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsedRequest = validateGiftRequest(body);
  if (!parsedRequest.valid) {
    return Response.json({ error: parsedRequest.error }, { status: 400 });
  }

  const reqData = parsedRequest.data;
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";

  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set; returning fallback response.");
    return Response.json({ ...FALLBACK_RESPONSE, fromFallback: true });
  }

  const ai = new GoogleGenAI({ apiKey });
  let lastErrors: string[] | undefined;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const prompt = buildUserPrompt(reqData, lastErrors);
      const rawText = await callGeminiWithTimeout(ai, model, prompt);

      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(rawText);
      } catch {
        lastErrors = ["Output was not valid JSON."];
        continue;
      }

      const validation = validateGiftResponse(parsedJson, {
        budget: reqData.budget,
        excludeGifts: reqData.excludeGifts,
      });

      if (validation.valid) {
        return Response.json({
          ...validation.data,
          fromFallback: false,
        });
      }

      lastErrors = validation.errors;
    } catch (error) {
      console.error(`Gemini attempt ${attempt + 1} failed:`, error);
      lastErrors = [
        error instanceof Error
          ? `Previous call failed: ${error.message}`
          : "Previous call failed unexpectedly.",
      ];
    }
  }

  return Response.json({ ...FALLBACK_RESPONSE, fromFallback: true });
}
