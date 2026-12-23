# Real Final League

League app: live ESPN scores, odds, forfeits, votes and wheel night.

- `api/index.js` the one server function. `lib/app.js` league rules, `lib/odds.js` the odds model, `lib/espn.js` ESPN reads, `lib/league.js` week dates.
- `public/` the app itself. No build step.
- Database tables create themselves on first visit. All start with `rfl_`.

## Setup
1. Import this repo in Vercel.
2. Storage tab: create a Supabase database and connect it to the project (sets `POSTGRES_URL`).
3. Settings, Environment Variables: add `SETUP_CODE`, a password you make up (12+ characters).
4. Redeploy, then open `https://YOUR-APP/?k=YOUR_SETUP_CODE` once. That signs in as Andre.
5. Home, Invite links: send each person theirs.

Tests: `node test/server.js` (needs `test/real.json`, a saved ESPN response).
