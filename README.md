# Owlmark website MVP (preview build)

Static site in `public/` (`index.html`, `app.js`, `items.js`). Open `public/index.html` in a browser; no build step.

Hosting: Cloudflare Workers static assets via `wrangler.jsonc`. Cloudflare build settings: build command empty, deploy command `npx wrangler deploy`.

## What's in it
- Landing page, how it works, test lineup
- Grade 3 FAST Math practice: 36 original items, 9 per FAST reporting category (each category is 23-29% of the real test). Two modes: a 10-item quick sample, and a full-length 36-item test with an 80-minute timer (PM1/PM2 limit). Item styles: multiple choice, multiselect, type-in, matching, fraction model, plus grid, pictograph and clock figures.
- Parent score report: total, practice band, per-category bars, B.E.S.T. benchmarks to practice, per-item explanations and distractor feedback
- Placeholder pricing (Free / Family $9.99 mo or $79 yr / Schools custom). Numbers are guesses.
- Parent-only sign-up: 18+ guardian attestation, consent checkbox, child nickname + grade only. Preview sends nothing.

## Item bank shape (re-mappable)
Each item carries an Owlmark `skill` id plus an `align` map keyed by framework (`"FL-BEST": "MA.3.NSO.1.4"`). Adding Texas later means adding `"TX-TEKS": ...` keys, not rewriting items. B.E.S.T. codes and reporting categories were checked on 2026-12-15 against FLDOE's Grade 3 benchmark list and the FAST Mathematics Reporting Category Statements. Difficulty (`diff`) is an author estimate until real student data exists.

## Proposed production stack (low cost, guesses marked)
- Site: Astro or Next.js, hosted on Cloudflare Pages or Vercel free tier
- Accounts + results: Supabase (Postgres + Auth), free tier to start, about $25/mo once past it (guess)
- Payments: Stripe Billing (no monthly fee, per-transaction fees)
- Analytics: none on child screens; cookieless analytics on marketing pages only
- Apps later: Expo (React Native) reading the same item bank JSON
- Expected cost before traction: domain about $12/yr, hosting $0 (guess)

## COPPA notes
Parent is the account holder; child profile created only after parent email confirmation (email-plus style consent for internal-use-only data). No child email, name, birthday, photo, voice, location; no ads, third-party trackers, chat or outbound links on child screens. Have a lawyer review the privacy notice before launch.
