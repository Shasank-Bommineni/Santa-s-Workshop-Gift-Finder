export type ElfType = "practical" | "sentimental" | "chaotic";

export type Currency = "USD" | "INR" | "EUR" | "GBP";

export interface GiftRequest {
  name: string;
  age?: number;
  interests: string[];
  budget: number;
  currency: string;
  relationship?: string;
  excludeGifts?: string[];
}

export interface GiftOption {
  id: string;
  name: string;
  approxPrice: number;
  whyItFits: string;
}

export interface DebateTurn {
  elf: ElfType;
  text: string;
  backsGiftId: string | null;
}

export interface SantaVerdictData {
  pickGiftId: string;
  reason: string;
  elfHeSidedWith: ElfType;
}

export interface GiftFinderResponse {
  recipientSummary: string;
  gifts: GiftOption[];
  debate: DebateTurn[];
  santa: SantaVerdictData;
  fromFallback?: boolean;
}

const VALID_ELVES: ReadonlySet<string> = new Set([
  "practical",
  "sentimental",
  "chaotic",
]);

export function validateGiftRequest(
  body: unknown
): { valid: true; data: GiftRequest } | { valid: false; error: string } {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "Request body must be a JSON object." };
  }

  const raw = body as Record<string, unknown>;
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  if (!name) {
    return { valid: false, error: "Please enter the recipient's name." };
  }

  let age: number | undefined;
  if (raw.age !== undefined && raw.age !== null && raw.age !== "") {
    const parsedAge =
      typeof raw.age === "number" ? raw.age : Number(raw.age);
    if (!Number.isFinite(parsedAge) || parsedAge < 1 || parsedAge > 100) {
      return {
        valid: false,
        error: "Please enter a valid age between 1 and 100.",
      };
    }
    age = Math.round(parsedAge);
  }

  const interests = Array.isArray(raw.interests)
    ? raw.interests
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  if (interests.length === 0) {
    return {
      valid: false,
      error: "Please add at least one interest so the elves have something to work with.",
    };
  }

  const budget =
    typeof raw.budget === "number" ? raw.budget : Number(raw.budget);
  if (!Number.isFinite(budget) || budget <= 0) {
    return {
      valid: false,
      error: "Budget must be greater than zero—even elves can't conjure gifts out of thin air!",
    };
  }

  const currency =
    typeof raw.currency === "string" && raw.currency.trim()
      ? raw.currency.trim().toUpperCase()
      : "USD";

  const relationship =
    typeof raw.relationship === "string" && raw.relationship.trim()
      ? raw.relationship.trim()
      : undefined;

  const excludeGifts = Array.isArray(raw.excludeGifts)
    ? raw.excludeGifts
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
    : undefined;

  return {
    valid: true,
    data: {
      name,
      age,
      interests,
      budget,
      currency,
      relationship,
      excludeGifts,
    },
  };
}

export function validateGiftResponse(
  data: unknown,
  options: { budget: number; excludeGifts?: string[] }
): { valid: true; data: GiftFinderResponse } | { valid: false; errors: string[] } {
  const errors: string[] = [];

  if (!data || typeof data !== "object") {
    return { valid: false, errors: ["Response is not a JSON object."] };
  }

  const obj = data as Record<string, unknown>;

  if (
    typeof obj.recipientSummary !== "string" ||
    obj.recipientSummary.trim().length === 0
  ) {
    errors.push("recipientSummary must be a non-empty string.");
  }

  // Validate gifts: exactly 4 items
  if (!Array.isArray(obj.gifts) || obj.gifts.length !== 4) {
    errors.push(
      `gifts must contain exactly 4 items (got ${Array.isArray(obj.gifts) ? obj.gifts.length : "non-array"}).`
    );
  }

  const giftIds = new Set<string>();
  const excludedNormalized = new Set(
    (options.excludeGifts ?? []).map((g) => g.trim().toLowerCase())
  );

  if (Array.isArray(obj.gifts)) {
    obj.gifts.forEach((gift, index) => {
      if (!gift || typeof gift !== "object") {
        errors.push(`gifts[${index}] must be an object.`);
        return;
      }
      const g = gift as Record<string, unknown>;

      if (typeof g.id !== "string" || g.id.trim().length === 0) {
        errors.push(`gifts[${index}].id must be a non-empty string.`);
      } else if (giftIds.has(g.id)) {
        errors.push(`Duplicate gift id "${g.id}".`);
      } else {
        giftIds.add(g.id);
      }

      if (typeof g.name !== "string" || g.name.trim().length === 0) {
        errors.push(`gifts[${index}].name must be a non-empty string.`);
      } else if (excludedNormalized.has(g.name.trim().toLowerCase())) {
        errors.push(
          `gifts[${index}].name ("${g.name}") was in excludeGifts and must not be repeated.`
        );
      }

      if (
        typeof g.approxPrice !== "number" ||
        !Number.isFinite(g.approxPrice) ||
        g.approxPrice <= 0
      ) {
        errors.push(
          `gifts[${index}].approxPrice must be a positive number.`
        );
      } else if (g.approxPrice > options.budget) {
        errors.push(
          `gifts[${index}] ("${String(g.name)}") costs ${g.approxPrice}, which exceeds the budget of ${options.budget}.`
        );
      }

      if (typeof g.whyItFits !== "string" || g.whyItFits.trim().length === 0) {
        errors.push(`gifts[${index}].whyItFits must be a non-empty string.`);
      }
    });
  }

  // Validate debate: 7 to 9 turns
  if (!Array.isArray(obj.debate)) {
    errors.push("debate must be an array.");
  } else {
    if (obj.debate.length < 7 || obj.debate.length > 9) {
      errors.push(
        `debate must have between 7 and 9 turns (got ${obj.debate.length}).`
      );
    }

    const elvesSpoken = new Set<string>();
    const elfTurnCounts: Record<string, number> = {
      practical: 0,
      sentimental: 0,
      chaotic: 0,
    };
    let prevElf: string | null = null;

    obj.debate.forEach((turn, index) => {
      if (!turn || typeof turn !== "object") {
        errors.push(`debate[${index}] must be an object.`);
        return;
      }
      const t = turn as Record<string, unknown>;

      if (typeof t.elf !== "string" || !VALID_ELVES.has(t.elf)) {
        errors.push(
          `debate[${index}].elf must be "practical", "sentimental", or "chaotic".`
        );
      } else {
        elvesSpoken.add(t.elf);
        elfTurnCounts[t.elf] = (elfTurnCounts[t.elf] ?? 0) + 1;
        if (prevElf === t.elf) {
          errors.push(
            `debate[${index}] has two consecutive turns by "${t.elf}".`
          );
        }
        prevElf = t.elf;
      }

      if (typeof t.text !== "string" || t.text.trim().length === 0) {
        errors.push(`debate[${index}].text must be a non-empty string.`);
      }

      if (t.backsGiftId !== null) {
        if (typeof t.backsGiftId !== "string" || !giftIds.has(t.backsGiftId)) {
          errors.push(
            `debate[${index}].backsGiftId ("${String(t.backsGiftId)}") does not match any gift id.`
          );
        }
      }
    });

    for (const elf of VALID_ELVES) {
      if (!elvesSpoken.has(elf)) {
        errors.push(`debate is missing turns from "${elf}" elf.`);
      }
      if ((elfTurnCounts[elf] ?? 0) > 4) {
        errors.push(
          `"${elf}" elf spoke ${elfTurnCounts[elf]} times (max 4 allowed).`
        );
      }
    }
  }

  // Validate santa
  if (!obj.santa || typeof obj.santa !== "object") {
    errors.push("santa must be an object.");
  } else {
    const s = obj.santa as Record<string, unknown>;
    if (typeof s.pickGiftId !== "string" || !giftIds.has(s.pickGiftId)) {
      errors.push(
        `santa.pickGiftId ("${String(s.pickGiftId)}") does not match any gift id.`
      );
    }
    if (typeof s.reason !== "string" || s.reason.trim().length === 0) {
      errors.push("santa.reason must be a non-empty string.");
    }
    if (
      typeof s.elfHeSidedWith !== "string" ||
      !VALID_ELVES.has(s.elfHeSidedWith)
    ) {
      errors.push(
        `santa.elfHeSidedWith must be "practical", "sentimental", or "chaotic".`
      );
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: data as GiftFinderResponse,
  };
}
