// D1 schema. Every statement is idempotent; the Worker runs them once per instance.
export const schema = [
  `CREATE TABLE IF NOT EXISTS waitlist (email TEXT PRIMARY KEY, grades TEXT, consent_version TEXT NOT NULL, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS parents (id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, created_at INTEGER NOT NULL,
     terms_version TEXT, consent_version TEXT, consent_at INTEGER, consent_confirm_sent_at INTEGER, last_login_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS login_tokens (hash TEXT PRIMARY KEY, email TEXT NOT NULL, created_at INTEGER NOT NULL,
     expires_at INTEGER NOT NULL, used_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS login_tokens_email ON login_tokens (email, created_at)`,
  `CREATE TABLE IF NOT EXISTS sessions (id_hash TEXT PRIMARY KEY, parent_id TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS sessions_parent ON sessions (parent_id)`,
  `CREATE TABLE IF NOT EXISTS kids (id TEXT PRIMARY KEY, parent_id TEXT NOT NULL, nick TEXT NOT NULL, grade TEXT NOT NULL,
     color INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS kids_parent ON kids (parent_id)`,
  `CREATE TABLE IF NOT EXISTS results (id TEXT PRIMARY KEY, kid_id TEXT NOT NULL, parent_id TEXT NOT NULL, t0 INTEGER NOT NULL,
     t1 INTEGER, grade TEXT, test TEXT, mode TEXT, got INTEGER, n INTEGER, cats TEXT, missed TEXT, created_at INTEGER NOT NULL)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS results_kid_t0 ON results (kid_id, t0)`,
  `CREATE INDEX IF NOT EXISTS results_parent ON results (parent_id)`,
  `CREATE TABLE IF NOT EXISTS subscriptions (parent_id TEXT PRIMARY KEY, customer_id TEXT, sub_id TEXT, status TEXT,
     interval TEXT, period_end INTEGER, cancel_at_period_end INTEGER, updated_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS subscriptions_customer ON subscriptions (customer_id)`,
  `CREATE TABLE IF NOT EXISTS contact_messages (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, name TEXT, topic TEXT, message TEXT NOT NULL, created_at INTEGER NOT NULL)`
];

// Column additions for tables that already exist. SQLite has no "ADD COLUMN IF NOT EXISTS",
// so each runs on its own and a "duplicate column" error just means it already ran.
export const migrations = [
  `ALTER TABLE parents ADD COLUMN pw TEXT`,
  `ALTER TABLE parents ADD COLUMN failed_logins INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE parents ADD COLUMN locked_until INTEGER`,
  `ALTER TABLE sessions ADD COLUMN via TEXT`
];
migrations.push(
  `ALTER TABLE parents ADD COLUMN email_verified_at INTEGER`,
  // Accounts made before passwords existed signed in through an emailed link, so their email is confirmed.
  `UPDATE parents SET email_verified_at = COALESCE(last_login_at, created_at) WHERE email_verified_at IS NULL AND pw IS NULL`
);
// Weekly progress report email.
schema.push(`CREATE TABLE IF NOT EXISTS report_recipients (id TEXT PRIMARY KEY, parent_id TEXT NOT NULL, email TEXT NOT NULL, token TEXT NOT NULL UNIQUE,
  confirmed_at INTEGER, created_at INTEGER NOT NULL, UNIQUE (parent_id, email))`);
migrations.push(
  `ALTER TABLE parents ADD COLUMN weekly_report INTEGER NOT NULL DEFAULT 1`,
  `ALTER TABLE parents ADD COLUMN report_sent_at INTEGER`,
  `ALTER TABLE parents ADD COLUMN report_test_at INTEGER`,
  `ALTER TABLE parents ADD COLUMN unsub_token TEXT`
);
// The child's US state (2 letters, or 'XX' outside the US), used only to pick the standards: Florida B.E.S.T. or Common Core.
migrations.push(`ALTER TABLE kids ADD COLUMN state TEXT`);
// Kid logins: a generated username and a simple password (hashed) per child. A kid session can only practice.
migrations.push(
  `ALTER TABLE kids ADD COLUMN login TEXT`,
  `ALTER TABLE kids ADD COLUMN kpw TEXT`,
  `ALTER TABLE kids ADD COLUMN kfail INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE kids ADD COLUMN klocked INTEGER`,
  `CREATE UNIQUE INDEX IF NOT EXISTS kids_login ON kids (login)`,
  `ALTER TABLE sessions ADD COLUMN kid_id TEXT`
);
migrations.push(`ALTER TABLE kids ADD COLUMN goal INTEGER NOT NULL DEFAULT 0`);
migrations.push(`ALTER TABLE kids ADD COLUMN picked INTEGER NOT NULL DEFAULT 0`);
// One-subject plan: 'math' or 'read'; NULL means the Family plan (both subjects).
migrations.push(`ALTER TABLE subscriptions ADD COLUMN subject TEXT`);

// Grade changes in the last 12 months (JSON list of times); parents get up to 3 a year.
migrations.push(`ALTER TABLE kids ADD COLUMN grade_log TEXT`);

// Payment receipt emails already sent, one row per Stripe invoice (stops duplicates when Stripe resends an event).
schema.push(`CREATE TABLE IF NOT EXISTS receipts (invoice_id TEXT PRIMARY KEY, parent_id TEXT NOT NULL, sent_at INTEGER NOT NULL)`);
// Cross-device practice progress per child: seen questions, weekly plan checkmarks, today's free samples.
// k is 'seen.<test>.<grade>', 'plan.<bank>' or 'samples.<subject>.<day>'; v is the JSON the app keeps on the device.
schema.push(`CREATE TABLE IF NOT EXISTS kid_state (kid_id TEXT NOT NULL, parent_id TEXT NOT NULL, k TEXT NOT NULL, v TEXT NOT NULL, t INTEGER NOT NULL, PRIMARY KEY (kid_id, k))`);
schema.push(`CREATE INDEX IF NOT EXISTS kid_state_parent ON kid_state (parent_id)`);
// 1 = live-mode Stripe data, 0/NULL = test mode. Test-mode rows are ignored once live keys are set (and vice versa).
migrations.push(`ALTER TABLE subscriptions ADD COLUMN live INTEGER`);
migrations.push(`ALTER TABLE subscriptions ADD COLUMN disc INTEGER`);
// When the coupon on a plan ends (ms; 0 = no end date or not known) and whether the plan is free until then (Nehal 2026-12-28:
// the Account page showed "$9.99 a month, renews Jan 28" on a plan with six free months).
migrations.push(`ALTER TABLE subscriptions ADD COLUMN disc_end INTEGER`);
migrations.push(`ALTER TABLE subscriptions ADD COLUMN disc_free INTEGER`);
// The next charge in cents while a discount is on the plan, from Stripe's invoice preview (NULL = not known), and when it was looked up.
migrations.push(`ALTER TABLE subscriptions ADD COLUMN disc_due INTEGER`);
migrations.push(`ALTER TABLE subscriptions ADD COLUMN disc_at INTEGER`);
// The day the plan started, in ms (Nehal 2026-12-28: say the effective date of the subscription on the Account page).
migrations.push(`ALTER TABLE subscriptions ADD COLUMN started INTEGER`);
// Plan goals (bits): 1 = finish this week's plan days, 2 = take the weekly practice. Shown with a paid plan.
migrations.push(`ALTER TABLE kids ADD COLUMN pgoal INTEGER NOT NULL DEFAULT 3`);

// Per-skill right/total for each result ({code: [got, n]}), for the weekly email's skill charts.
migrations.push(`ALTER TABLE results ADD COLUMN skills TEXT`);

// Mistake fingerprint: counts per kind of mistake for each result ({kind: n}); never the answers.
migrations.push(`ALTER TABLE results ADD COLUMN mk TEXT`);
// Right/total per topic (skill) for each result ({topicId: [got, n]}), so a missed standard shared by two skills counts once.
migrations.push(`ALTER TABLE results ADD COLUMN tops TEXT`);
schema.push(`CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY AUTOINCREMENT, parent_id TEXT NOT NULL, rating INTEGER, good TEXT, fix TEXT, page TEXT, created_at INTEGER NOT NULL)`);
// Beta survey answers (JSON of fixed choices from the #beta-feedback form); the two comment boxes use good/fix.
migrations.push(`ALTER TABLE feedback ADD COLUMN extra TEXT`);
// Family reward a parent sets for a child (JSON {t: text, n: sticker target, b: stickers when set, at}); shown on the child page.
migrations.push(`ALTER TABLE kids ADD COLUMN reward TEXT`);
// Read aloud on full-length practice tests, turned on by a parent (0/1). Only the choice is kept; we never ask for a reason.
migrations.push(`ALTER TABLE kids ADD COLUMN tts INTEGER NOT NULL DEFAULT 0`);
// Written answers saved for parent scoring (Nehal 2026-12-27), turned on by a parent for one child (0/1). Off: the child's
// writing never leaves the device. On: each finished practice's written answers are kept in kid_state under wa.<start time>
// for 30 days, so the parent can read and score them from the dashboard. Turning it off deletes them.
migrations.push(`ALTER TABLE kids ADD COLUMN wsave INTEGER NOT NULL DEFAULT 0`);
// carry: the parent lets this child finish an unfinished practice on another device. Off (0) by default: then the unfinished practice
// never leaves the device. On: its chosen answers and place are kept in kid_state under wipc.s for up to 30 days.
migrations.push(`ALTER TABLE kids ADD COLUMN carry INTEGER NOT NULL DEFAULT 0`);
// Another grade for math, reading or science, set by a parent (JSON {read: '3'}; only subjects that differ from the child's grade). See src/grades.js.
migrations.push(`ALTER TABLE kids ADD COLUMN sg TEXT`);
// Homeschool tools (practice record, a grade for each subject), turned on by a parent on the Account page (0/1). Off for everyone: public school
// families must see nothing new (Nehal 2027-01-02).
migrations.push(`ALTER TABLE parents ADD COLUMN hs INTEGER NOT NULL DEFAULT 0`);
// State checklist for homeschool families (src/hs-dates.js). hsc: the parent's ticks for one child, a JSON list of line ids, nothing else.
// hsr: email the parent about two weeks before a date on the list (0/1), off until the parent turns it on.
migrations.push(`ALTER TABLE kids ADD COLUMN hsc TEXT`);
migrations.push(`ALTER TABLE parents ADD COLUMN hsr INTEGER NOT NULL DEFAULT 0`);
// hsw: the family's school days and breaks as JSON (src/hs-week.js), used only while the homeschool switch is on.
migrations.push(`ALTER TABLE parents ADD COLUMN hsw TEXT`);

// "Report a problem" on a question: counts only (question id, fixed reason, state-grade-subject, day). No account,
// child, device or free text is stored, so children and guests can use it.
schema.push(`CREATE TABLE IF NOT EXISTS qreports (qid TEXT NOT NULL, why TEXT NOT NULL, ctx TEXT NOT NULL, day TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 1, PRIMARY KEY (qid, why, ctx, day))`);
// How many of a row's reports were in an email to admin@ already (see qreportDigest).
migrations.push(`ALTER TABLE qreports ADD COLUMN sent INTEGER NOT NULL DEFAULT 0`);
// Which grades' full question banks a paying family opened in the last 30 days (src/bank.js), so one plan cannot copy them all.
schema.push(`CREATE TABLE IF NOT EXISTS bank_use (parent_id TEXT NOT NULL, grade TEXT NOT NULL, t INTEGER NOT NULL, PRIMARY KEY (parent_id, grade))`);
// One row that records which schema version this database has, so a new worker instance can skip the setup statements.
// Printed worksheets: which questions are on each sheet. One per child and day ('day') or week ('any'); deleted after 90 days.
schema.push(`CREATE TABLE IF NOT EXISTS worksheets (id TEXT PRIMARY KEY, parent_id TEXT NOT NULL, kid_id TEXT NOT NULL, kind TEXT NOT NULL, slot TEXT NOT NULL, grade TEXT NOT NULL, qs TEXT NOT NULL, created_at INTEGER NOT NULL, UNIQUE (kid_id, kind, slot))`);
schema.push(`CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT NOT NULL)`);
// Updates list (src/updates.js): token = unsubscribe key, upd = number of the last update email this address got.
migrations.push(
  `ALTER TABLE waitlist ADD COLUMN token TEXT`,
  `ALTER TABLE waitlist ADD COLUMN welcomed_at INTEGER`,
  `ALTER TABLE waitlist ADD COLUMN upd INTEGER NOT NULL DEFAULT 0`,
  `CREATE INDEX IF NOT EXISTS waitlist_token ON waitlist (token)`
);
schema.push(`CREATE TABLE IF NOT EXISTS updates (n INTEGER PRIMARY KEY, token TEXT NOT NULL, drafted_at INTEGER NOT NULL, approved_at INTEGER, done_at INTEGER, sent INTEGER NOT NULL DEFAULT 0)`);
// The subject of a result, as the app's own key ('math', 'read', 'sci', 'socky' ...). NULL on results from before 2026-12-30 (src/subject.js).
migrations.push(`ALTER TABLE results ADD COLUMN subj TEXT`);
// How much of the practice was left blank, in percent of its questions; NULL for results from before 2026-12-31.
migrations.push(`ALTER TABLE results ADD COLUMN blank INTEGER`);
