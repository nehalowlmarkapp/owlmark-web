# Owlmark website MVP (preview build)

Static site in `public/` (`index.html`, `app.js`, `items/`). Open `public/index.html` in a browser; no build step.

Hosting: Cloudflare Workers static assets via `wrangler.jsonc`. Cloudflare build settings: build command empty, deploy command `npx wrangler deploy`.

## What's in it
- Landing page, how it works, test lineup
- Math practice, Kindergarten to Grade 5 (grade picker, quick 10-question sample or full-length test):
  - K, 1, 2: 34 multiple-choice items each, in the style of FAST Star Math (34 items on test day), with a Read to me button (browser speech).
  - Grade 3: 36 items, 9 per FAST category. Grade 4: 36 items, 12 per category (3 categories). Grade 5: 36 items, 9 per category. 80-minute timer in full mode (PM1/PM2 limit). Item styles: multiple choice, multiselect, type-in, matching, fraction model, plus figures (grid, pictograph, clock, base-ten blocks, coins, shapes, angle, bar graph, unit-cube prism, coordinate grid).
- Reading practice, Kindergarten to Grade 5 (Reading/Math subject switch above the grade picker):
  - K and 1: 27 items each in the style of FAST Star Early Literacy (phonological awareness, phonics and sight words, vocabulary, short passages). Read to me reads every question; items marked `sayChoices: false` do not read the choices, so the child still decodes the words.
  - 2: 34 items in the style of FAST Star Reading (vocabulary-in-context sentences, then a story, a poem, an article and an opinion piece). No read-aloud.
  - 3, 4, 5: 36 items each in the style of FAST ELA Reading over 5 original passages (story, poem, article, argument, paired texts), 11/11/14 across Reading Prose and Poetry, Reading Informational Text, and Reading Across Genres and Vocabulary (blueprint 25-35/25-35/35-50%). 90-minute timer in full mode (PM1/PM2 limit). Item types: multiple choice, multiselect, two-part Part A/Part B, table match.
  - Passages show beside the question on wide screens with numbered paragraphs. All passages are original; made-up towns and people are labeled on screen.
- Parent score report: total, practice band, per-category bars, B.E.S.T. benchmarks to practice, per-item explanations and distractor feedback
- Placeholder pricing (Free / Family $9.99 mo or $79 yr / Schools custom). Numbers are guesses.
- Parent-only sign-up: 18+ guardian attestation, consent checkbox, child nickname + grade only. Preview sends nothing.

## Item bank shape (re-mappable)
One file per grade in `public/items/`. Each item carries an `align` map keyed by framework (`"FL-BEST": "MA.3.NSO.1.4"`). Adding Texas later means adding `"TX-TEKS": ...` keys, not rewriting items. B.E.S.T. codes and reporting categories were checked on 2026-12-15 against FLDOE's Grade 3 benchmark list and the FAST Mathematics Reporting Category Statements. Difficulty (`diff`) is an author estimate until real student data exists.

## Proposed production stack (low cost, guesses marked)
- Site: Astro or Next.js, hosted on Cloudflare Pages or Vercel free tier
- Accounts + results: Supabase (Postgres + Auth), free tier to start, about $25/mo once past it (guess)
- Payments: Stripe Billing (no monthly fee, per-transaction fees)
- Analytics: none on child screens; cookieless analytics on marketing pages only
- Apps later: Expo (React Native) reading the same item bank JSON
- Expected cost before traction: domain about $12/yr, hosting $0 (guess)

## COPPA notes
Parent is the account holder; child profile created only after parent email confirmation (email-plus style consent for internal-use-only data). No child email, name, birthday, photo, voice, location; no ads, third-party trackers, chat or outbound links on child screens. Have a lawyer review the privacy notice before launch.

## Authoring notes
- Reading banks live in `items/r{K,1,2,3,4,5}.js` under keys `RK`..`R5`. A bank can carry `passages: { id: { title, by?, intro?, poem?, paras: [...] } }`; a paragraph starting with `## ` is a heading (not numbered). Items point at one or two passages with `psg`. `ordered: true` keeps questions grouped by passage. Table-match items use `match(...)` with `opts: [...]` for the column choices. ELA codes checked 2026-12-15 against FLDOE B.E.S.T. ELA benchmarks and the FAST ELA test design summary.
- `items/_helpers.js` has `mc`, `entry`, `multi`, `match`. Write the correct choice first; banks with `shuffle: true` reorder choices with a fixed per-item seed. Use `fixed: true` where order matters (A/B/C figure labels, True/False).
- Codes and reporting categories for every grade were checked 2026-12-15 against FLDOE's B.E.S.T. benchmark lists and FAST Mathematics Reporting Category Statements. K-2 groupings are Owlmark's own (Star reports a scale score, not FAST categories).

## Parent accounts (branch `accounts`)
- Passwordless sign-in: `POST /api/auth/start` emails a one-time link (`/signin.html#t=...`, 20 min). The page posts the token to `/api/auth/verify`, which sets an HttpOnly `owl_sid` cookie (30 days). Tokens and session ids are stored only as SHA-256 hashes.
- Child profiles (nickname, grade) and result summaries live in D1 (`src/schema.js`). Individual answers are never stored server-side.
- COPPA: consent (versioned `coppa-YYYY-MM-DD`) is required before the first child profile; a daily cron (`0 14 * * *`) sends the delayed confirmation email ("email plus"), deletes accounts inactive for 24 months, and clears expired links/sessions. Parents can export (`/api/export`), delete a child, withdraw consent (deletes all child data) or delete the account.
- Email goes through Resend. Set the Worker secret `RESEND_API_KEY` in Cloudflare (never commit it). Local testing: `npx wrangler dev --var DEV_MAIL:1 --test-scheduled` prints emails to the console.
- Before going live: fill `{{PHONE}}` and `{{DATE}}` in `public/privacy.html` and `public/terms.html`.

## Family plan billing (Stripe)

Billing stays off (everything free) until the `STRIPE_SECRET_KEY` secret is set on the Worker.
When on, the Family plan ($9.99/month or $79/year) unlocks full-length tests, progress, the sticker
book and up to 6 children; the free plan keeps quick samples and 1 child.

1. Stripe dashboard (test mode first): Developers > API keys, copy the secret key.
2. Developers > Webhooks > Add endpoint: `https://owlmarkapp.com/api/stripe/webhook`, events
   `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`,
   `customer.subscription.deleted`. Copy its signing secret.
3. Settings > Billing > Customer portal: save the settings once (cancel, update card, invoices).
4. Cloudflare > Worker owlmark-web > Settings > Variables and Secrets: add secrets
   `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`.

The Worker creates the "Owlmark Family" product and both prices itself (lookup keys
`owlmark_family_monthly`, `owlmark_family_yearly`). Card numbers never touch our server.
