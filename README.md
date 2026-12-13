# Santa's Workshop Gift Finder

A festive AI-powered Christmas gift finder built for a beginner AI hackathon. Enter a recipient's interests and budget, watch three opinionated elves (**Practical**, **Sentimental**, and **Chaotic**) debate four gift options in a staged chat, and let **Santa** make the final pick.

## Tech Stack

- **Next.js (App Router, TypeScript)** + **Tailwind CSS**
- **Google Gemini** via the official `@google/genai` SDK (server-side only)
- **localStorage** for saved gift lists (no database required)
- Zero-config **Vercel** deployment

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` in the project root (you can copy `.env.local.example`):

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Tip for live demos:** Visit `http://localhost:3000/?demo=1` to immediately launch the curated Maya demo without calling the Gemini API, or use the **"Skip animation"** link during the debate.

## Server-Side AI Validation

In `app/api/gifts/route.ts`, every Gemini response is validated against `lib/schema.ts`:
- Exactly 4 gifts, each priced at or below the user's budget
- 7–9 debate turns with all three elves speaking and no two consecutive turns by the same elf
- All `backsGiftId` and `santa.pickGiftId` references point to valid gift IDs
- Excluded gifts from `"Ask the elves again"` are never repeated

If validation fails, the server retries up to 2 times with the exact rule violations appended to the prompt, and falls back gracefully to `lib/fallback.ts` (`fromFallback: true`) if retries or API calls fail.

## Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Add `GEMINI_API_KEY` and `GEMINI_MODEL` in **Project Settings → Environment Variables**.
4. Deploy — no extra configuration required.
