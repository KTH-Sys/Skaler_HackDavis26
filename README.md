# Volunteer Match — Backend

Next.js + MongoDB Atlas backend for the swipeable volunteer-opportunity feed.

## Setup

1. `cp .env.example .env.local` and fill in:
   - `MONGODB_URI` — Atlas → Project → Connect → Drivers → Node.js. Include the db name in the path: `mongodb+srv://.../volunteer?retryWrites=true`. Whitelist your IP under Atlas → Network Access.
   - `GEMINI_API_KEY` — get from https://aistudio.google.com/apikey
2. `npm install`
3. `npm run seed` — wipes and reseeds with 8 users, 35 opportunities, prior saves
4. `npm run dev` — starts at http://localhost:3000

## API

- `GET /api/users` — list all users (for the user-picker login)
- `GET /api/users/:id` — single user profile
- `GET /api/feed?userId=<id>` — ranked feed for a user, excluding ones already swiped on. Each item includes `score`, `reason`, and `socialProof`.
- `GET /api/saves?userId=<id>` — list a user's saved opportunities
- `POST /api/saves` — body: `{ userId, opportunityId, action: "save" | "skip" }`. Upserts so re-swiping just overwrites.

## Models

- [User](src/models/User.ts) — name, avatar, skills, interests, network (other user ids)
- [Opportunity](src/models/Opportunity.ts) — org info, role, image, skills needed, interest tags, prior volunteers
- [Save](src/models/Save.ts) — one record per (user, opportunity) swipe decision

## Matching layer

Active matcher: [src/lib/geminiMatcher.ts](src/lib/geminiMatcher.ts). One batched Gemini call per user ranks all 35 opportunities and writes a one-line "why this fits you" reason for each, using `responseSchema` to force JSON. Social proof ("Maya from your network volunteered here") is computed in code from the seeded volunteer data — only score + reason come from the LLM.

Results are cached per-user in memory for 5 minutes ([src/lib/geminiMatcher.ts](src/lib/geminiMatcher.ts)). Cold call ~7s with `gemini-2.5-flash-lite`; cache hits ~2s.

Stub matcher at [src/lib/matcher.ts](src/lib/matcher.ts) is kept around as a deterministic fallback (skill-overlap math + templated reasons) — same return shape, drop-in if Gemini is unavailable.
