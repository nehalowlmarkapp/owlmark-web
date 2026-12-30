// Family and one-subject plan billing with Stripe Checkout and the Stripe customer portal.
//
// Owlmark never sees or stores card numbers: Stripe hosts the payment page.
// We keep only the parent's Stripe customer id, subscription id, status, interval and renewal date.
// Billing is off until the STRIPE_SECRET_KEY secret is set; then the Family plan gates full-length
// tests, progress, the sticker book and more than one child.
//
// Secrets (Cloudflare dashboard > Worker > Settings > Variables and Secrets):
//   STRIPE_SECRET_KEY      sk_test_... first, sk_live_... at launch
//   STRIPE_WEBHOOK_SECRET  whsec_... from the webhook endpoint for /api/stripe/webhook
// STRIPE_API_BASE is only for local tests against a mock server.

// Family covers every subject. A Math or Reading plan covers that subject and science ($6.99/month or $59/year).
// Science comes with them at no extra cost (Nick, 2026-12-24); src/bank.js and family() in app.js hold the same rule.
export const PLANS = {
  month: { lookup: 'owlmark_family_monthly', amount: 999, label: '$9.99 per month', interval: 'month', subject: null, name: 'Family plan' },
  year: { lookup: 'owlmark_family_yearly', amount: 7900, label: '$79 per year', interval: 'year', subject: null, name: 'Family plan' },
  math: { lookup: 'owlmark_math_monthly', amount: 699, label: '$6.99 per month', interval: 'month', subject: 'math', name: 'Math plan' },
  read: { lookup: 'owlmark_reading_monthly', amount: 699, label: '$6.99 per month', interval: 'month', subject: 'read', name: 'Reading plan' },
  math_year: { lookup: 'owlmark_math_yearly_59', amount: 5900, label: '$59 per year', interval: 'year', subject: 'math', name: 'Math plan' },
  read_year: { lookup: 'owlmark_reading_yearly_59', amount: 5900, label: '$59 per year', interval: 'year', subject: 'read', name: 'Reading plan' },
  // Science-only plans: added and then withdrawn from sale on 2026-12-24, when science became part of the Math and Reading
  // plans. They stay here only so that an account that already has one is still read correctly (its name, what it covers,
  // which upgrades it may take). "gone" keeps them out of checkout: Nehal removed their two prices from Stripe on 2026-12-28,
  // so prices() must never look them up or make them again, and nobody can buy or move to them.
  sci: { lookup: 'owlmark_science_monthly', amount: 699, label: '$6.99 per month', interval: 'month', subject: 'sci', name: 'Science plan', gone: true },
  sci_year: { lookup: 'owlmark_science_yearly_59', amount: 5900, label: '$59 per year', interval: 'year', subject: 'sci', name: 'Science plan', gone: true }
};
const PRODUCTS = {
  family: { name: 'Owlmark Family', description: 'Weekly plans, full-length practice tests, topic sets, progress tracking and stickers in math and reading for up to 3 children.' },
  subject: { name: 'Owlmark One Subject', description: 'Weekly plans, full-length practice tests, topic sets, progress tracking and stickers in one subject (math or reading), with science for grades 3 to 8 included, for up to 3 children.' }
};
// Earlier $49/year test-mode prices keep their subject.
const LEGACY_SUBJECT = { owlmark_math_yearly: 'math', owlmark_reading_yearly: 'read' };
const subjectOfLookup = k => { if (LEGACY_SUBJECT[k]) return LEGACY_SUBJECT[k]; const e = Object.values(PLANS).find(p => p.lookup === k); return e ? e.subject : null; };
// Version of the no-refund policy the parent ticks before paying (must match REFUND_TERMS in public/app.js).
const REFUND_TERMS = 'norefund-2026-12-16';
const ACTIVE = new Set(['active', 'trialing', 'past_due']);

export const billingOn = env => !!env.STRIPE_SECRET_KEY;
// Test-mode and live-mode Stripe ids don't mix: rows saved under the other mode are ignored.
const liveKey = env => /^(sk|rk)_live_/.test(env.STRIPE_SECRET_KEY || '') ? 1 : 0;
const MODE = env => liveKey(env) ? 'live = 1' : '(live IS NULL OR live = 0)';
// Stripe redirects back here. Local dev keeps its own origin; everything else goes to the real site.
const base = url => /^(localhost|127\.0\.0\.1)$/.test(url.hostname) ? url.origin : 'https://owlmarkapp.com';

async function stripe(env, method, path, params, idem) {
  const headers = { authorization: `Bearer ${env.STRIPE_SECRET_KEY}` };
  let body;
  if (params) { headers['content-type'] = 'application/x-www-form-urlencoded'; body = new URLSearchParams(params).toString(); }
  if (idem) headers['idempotency-key'] = idem;
  const url = (env.STRIPE_API_BASE || 'https://api.stripe.com') + '/v1' + path + (method === 'GET' && params ? '?' + body : '');
  const r = await fetch(url, { method, headers, body: method === 'GET' ? undefined : body });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { console.error('stripe error', path, r.status, d.error && d.error.code); throw new Error('Payments are not available right now. Please try again later.'); }
  return d;
}

// Prices are found by lookup key, and created once if missing, so no dashboard setup is needed.
let priceCache = null;  // per Worker instance
async function prices(env) {
  if (priceCache) return priceCache;
  const sold = Object.entries(PLANS).filter(([, p]) => !p.gone); // plans on sale; the withdrawn science-only plans have no price in Stripe
  const q = new URLSearchParams({ active: 'true' });
  for (const [, p] of sold) q.append('lookup_keys[]', p.lookup);
  const found = await stripe(env, 'GET', '/prices?' + q.toString());
  const by = Object.fromEntries((found.data || []).map(p => [p.lookup_key, p.id]));
  const products = {};
  for (const [key, p] of sold) if (!by[p.lookup]) {
    const g = p.subject ? 'subject' : 'family';
    if (!products[g]) {
      // Reuse a product that already has one of our prices, so a new price joins its group.
      const sib = sold.map(([, o]) => o).find(o => !!o.subject === !!p.subject && by[o.lookup]);
      products[g] = sib ? (await stripe(env, 'GET', '/prices/' + by[sib.lookup])).product
        : (await stripe(env, 'POST', '/products', PRODUCTS[g], 'owlmark-' + g + '-product-v2')).id;
    }
    const pr = await stripe(env, 'POST', '/prices', { product: products[g], currency: 'usd', unit_amount: String(p.amount),
      'recurring[interval]': p.interval, lookup_key: p.lookup, nickname: p.name + ' ' + p.interval + 'ly' }, 'owlmark-price-' + p.lookup + '-v1');
    by[p.lookup] = pr.id;
  }
  priceCache = Object.fromEntries(sold.map(([k, p]) => [k, by[p.lookup]]));
  return priceCache;
}

// 1 while a coupon is on the subscription, so the Account page does not promise the list price for the next charge.
async function discOf(p, env) { try { const r = await env.DB.prepare(`SELECT disc FROM subscriptions WHERE parent_id = ? AND ${MODE(env)}`).bind(p.id).first(); return !!(r && r.disc); } catch (e) { return false; } }
// What the coupon on a subscription does, for the Account page: when it ends, and whether it covers the whole price until then.
// Stripe sends a discount as an object or as an id, and names its coupon in one of two places (discount.coupon, or
// discount.source.coupon since API version 2025-09-30), so both forms are read. Returns null when there is no discount.
async function discInfo(env, subId) {
  let sub; try { sub = await stripe(env, 'GET', '/subscriptions/' + subId, { 'expand[]': 'discounts' }); } catch (e) { sub = await stripe(env, 'GET', '/subscriptions/' + subId); }
  const list = (Array.isArray(sub.discounts) ? sub.discounts : []).concat(sub.discount ? [sub.discount] : []).filter(d => d && typeof d === 'object');
  if (!list.length) return null;
  const nx = sub.cancel_at_period_end || sub.cancel_at ? null : await nextBill(env, subId);
  const item = sub.items && sub.items.data && sub.items.data[0], price = item && item.price ? item.price.unit_amount : 0;
  let end = 0, free = false;
  for (const d of list) {
    let c = d.coupon || (d.source && d.source.coupon) || null;
    if (typeof c === 'string') { try { c = await stripe(env, 'GET', '/coupons/' + encodeURIComponent(c)); } catch (e) { c = null; } }
    const full = !!c && (c.percent_off === 100 || (c.amount_off > 0 && price > 0 && (c.currency || 'usd') === 'usd' && c.amount_off >= price));
    const at = d.end ? d.end * 1000 : 0;
    if (full && !free) { free = true; end = at; } else if (!free && at > end) end = at;
  }
  // Stripe's own preview of the next invoice settles it: a coupon that was deleted after it was used can no longer be read, though its
  // discount goes on (docs.stripe.com/billing/subscriptions/coupons). The one thing the preview cannot show is a free period that is
  // already running and ends before the next renewal, so there the coupon's own answer is kept.
  const until = sub.current_period_end || (item && item.current_period_end) || 0;
  if (nx) free = nx.total === 0 || (free && end > 0 && end <= until * 1000);
  return { end, free, due: nx ? nx.due : null };
}
// What the next renewal will cost, as Stripe works it out. A read-only preview: it creates no invoice and charges nothing.
// create_preview replaced the older "upcoming" address in API version 2025-03-31, so both are tried. total = after discounts, due = after any account credit too.
async function nextBill(env, subId) {
  let v = null;
  try { v = await stripe(env, 'POST', '/invoices/create_preview', { subscription: subId }); }
  catch (e) { try { v = await stripe(env, 'GET', '/invoices/upcoming', { subscription: subId }); } catch (e2) {} }
  return v && typeof v.total === 'number' && typeof v.amount_due === 'number' && (v.currency || 'usd') === 'usd' ? { total: v.total, due: v.amount_due } : null;
}
const discTried = new Map(); // per Worker instance: subscription id -> when Stripe was last asked
// The stored copy of discInfo, looked up again once a day so the amount shown is never old (a coupon can be changed on Stripe's side).
async function discFacts(p, env) {
  const none = { end: null, free: false, due: null };
  try {
    const r = await env.DB.prepare(`SELECT sub_id, disc, disc_end, disc_free, disc_due, disc_at FROM subscriptions WHERE parent_id = ? AND ${MODE(env)}`).bind(p.id).first();
    if (!r || !r.disc) return none;
    const old = r.disc_end == null || !(Date.now() - (r.disc_at || 0) < 864e5);
    if (old && r.sub_id && !(Date.now() - (discTried.get(r.sub_id) || 0) < 600000)) {
      discTried.set(r.sub_id, Date.now()); // if Stripe does not answer, ask again in ten minutes at the earliest; the page keeps what it has until then
      try {
        const f = await discInfo(env, r.sub_id);
        r.disc_end = f ? f.end : 0; r.disc_free = f && f.free ? 1 : 0; r.disc_due = f ? f.due : null;
        await env.DB.prepare(`UPDATE subscriptions SET disc_end = ?, disc_free = ?, disc_due = ?, disc_at = ? WHERE parent_id = ? AND ${MODE(env)}`).bind(r.disc_end, r.disc_free, r.disc_due, f && f.due == null ? null : Date.now(), p.id).run();
      } catch (e) {}
    }
    return { end: r.disc_end || null, free: !!r.disc_free, due: r.disc_due == null ? null : r.disc_due };
  } catch (e) { return none; }
}
// The day the plan first started, for the Account page. Plans saved before the column existed are looked up once.
const startTried = new Map();
async function startOf(p, env) {
  try {
    const r = await env.DB.prepare(`SELECT sub_id, started FROM subscriptions WHERE parent_id = ? AND ${MODE(env)}`).bind(p.id).first();
    if (!r) return null;
    if (r.started == null && r.sub_id && !(Date.now() - (startTried.get(r.sub_id) || 0) < 600000)) {
      startTried.set(r.sub_id, Date.now());
      const sub = await stripe(env, 'GET', '/subscriptions/' + r.sub_id), at = sub.start_date || sub.created;
      if (at) { r.started = at * 1000; await env.DB.prepare(`UPDATE subscriptions SET started = ? WHERE parent_id = ? AND ${MODE(env)}`).bind(r.started, p.id).run(); }
    }
    return r.started || null;
  } catch (e) { return null; }
}
export async function planOf(p, env) {
  if (!billingOn(env)) return { billing: false, active: true };
  const s = await env.DB.prepare(`SELECT status, interval, period_end, cancel_at_period_end, subject FROM subscriptions WHERE parent_id = ? AND ${MODE(env)}`).bind(p.id).first();
  const active = !!s && ACTIVE.has(s.status);
  const discount = !!(s && await discOf(p, env)), df = discount ? await discFacts(p, env) : { end: null, free: false, due: null };
  const started = active ? await startOf(p, env) : null;
  return { billing: true, active, started, status: s ? s.status : null, interval: s && s.interval, subject: (s && s.subject) || null, renews: s && s.period_end,
    canceling: !!(s && s.cancel_at_period_end), hasCustomer: !!s, discount, discountEnd: df.end, discountFree: df.free, nextDue: df.due };
}

// True when the customer was deleted in the Stripe dashboard: Stripe refuses checkout and the billing page for it.
async function customerGone(id, env) {
  try { return !!(await stripe(env, 'GET', '/customers/' + id)).deleted; } catch (e) { return false; }
}

async function customerFor(p, env) {
  const row = await env.DB.prepare(`SELECT customer_id FROM subscriptions WHERE parent_id = ? AND ${MODE(env)}`).bind(p.id).first();
  const old = row && row.customer_id;
  if (old && !(await customerGone(old, env))) return old;
  const live = liveKey(env);
  const c = await stripe(env, 'POST', '/customers', { email: p.email, 'metadata[parent_id]': p.id }, 'owlmark-customer-' + (live ? 'live-' : '') + p.id + (old ? '-after-' + old : ''));
  // A test-mode row is replaced whole when the first live customer is made.
  await env.DB.prepare(`INSERT INTO subscriptions (parent_id, customer_id, status, updated_at, live) VALUES (?, ?, ?, ?, ?) ON CONFLICT(parent_id) DO UPDATE SET
    customer_id = excluded.customer_id, live = excluded.live, sub_id = CASE WHEN subscriptions.live IS excluded.live THEN subscriptions.sub_id END,
    status = CASE WHEN subscriptions.live IS excluded.live THEN subscriptions.status ELSE 'none' END`)
    .bind(p.id, c.id, 'none', Date.now(), live).run();
  return c.id;
}

// Upgrade paths: same or longer billing period, and the same subject or Family. Exported for the tests and the client mirror.
export function canUpgrade(cur, next) {
  const a = PLANS[cur], b = PLANS[next];
  if (!a || !b || b.gone || cur === next) return false;
  const longer = (b.interval === 'year') >= (a.interval === 'year');
  const wider = a.subject ? (!b.subject || b.subject === a.subject) : !b.subject;
  return longer && wider;
}

export async function checkout(req, p, env, url, json, fail) {
  if (!billingOn(env)) return fail(400, 'Payments are not open yet.');
  const d = await req.json();
  const key = PLANS[d.plan] ? d.plan : d.interval === 'year' ? 'year' : 'month', want = PLANS[key];
  if (want.gone) return fail(400, 'The Science plan is no longer sold. Science is included with the Math plan, the Reading plan and the Family plan.');
  if (d.agree !== REFUND_TERMS) return fail(400, 'Please agree to the no-refund policy first.');
  const agreed = { 'metadata[refund_terms]': REFUND_TERMS, 'metadata[refund_terms_agreed_at]': new Date().toISOString() };
  const plan = await planOf(p, env);
  if (plan.active) {
    // Upgrades only: monthly to yearly, and one subject to Family. Stripe charges the difference now
    // (unused time on the old plan is credited against the new price). Smaller plans: cancel, then pick one later.
    const cur = Object.keys(PLANS).find(k => PLANS[k].interval === (plan.interval || 'month') && PLANS[k].subject === (plan.subject || null));
    if (!canUpgrade(cur, key)) return fail(400, key === cur ? `You already have the ${want.name}${want.interval === 'year' ? ' (yearly)' : ''}.`
      : 'That would be a smaller plan. To move to it, cancel with Manage billing and choose it when your current plan ends.');
    const row = await env.DB.prepare('SELECT sub_id FROM subscriptions WHERE parent_id = ?').bind(p.id).first();
    const sub = await stripe(env, 'GET', '/subscriptions/' + row.sub_id);
    const pr = await prices(env);
    const upd = await stripe(env, 'POST', '/subscriptions/' + sub.id, { 'items[0][id]': sub.items.data[0].id, 'items[0][price]': pr[key],
      proration_behavior: 'always_invoice', cancel_at_period_end: 'false', ...agreed });
    await saveSub(env, upd);
    return json({ ok: true, url: `${base(url)}/?billing=done#family` });
  }
  const [pr, customer] = [await prices(env), await customerFor(p, env)];
  const s = await stripe(env, 'POST', '/checkout/sessions', {
    mode: 'subscription', customer, client_reference_id: p.id,
    'line_items[0][price]': pr[key], 'line_items[0][quantity]': '1',
    'subscription_data[metadata][parent_id]': p.id,
    'subscription_data[metadata][refund_terms]': REFUND_TERMS,
    'subscription_data[metadata][refund_terms_agreed_at]': agreed['metadata[refund_terms_agreed_at]'],
    allow_promotion_codes: 'true',
    'custom_text[submit][message]': `Your ${want.name} renews automatically at ${want.label} until you cancel. You can cancel at any time from Manage billing on your Owlmark account page. All payments are final and non-refundable, as you agreed.`,
    success_url: `${base(url)}/?billing=done#family`,
    cancel_url: `${base(url)}/#pricing`
  });
  return json({ ok: true, url: s.url });
}

export async function portal(p, env, url, json, fail) {
  if (!billingOn(env)) return fail(400, 'Payments are not open yet.');
  const row = await env.DB.prepare(`SELECT customer_id FROM subscriptions WHERE parent_id = ? AND ${MODE(env)}`).bind(p.id).first();
  if (!row || !row.customer_id) return fail(400, 'No billing account yet.');
  if (await customerGone(row.customer_id, env)) return fail(400, 'Your billing record was removed, so there is no billing history to show. You can choose a plan again at any time.');
  const s = await stripe(env, 'POST', '/billing_portal/sessions', { customer: row.customer_id, return_url: `${base(url)}/#family` });
  return json({ ok: true, url: s.url });
}

// Called when a parent deletes their account: deleting the Stripe customer cancels any subscription at once.
export async function closeBilling(p, env) {
  if (!billingOn(env)) return;
  const row = await env.DB.prepare(`SELECT customer_id FROM subscriptions WHERE parent_id = ? AND ${MODE(env)}`).bind(p.id).first();
  if (row && row.customer_id) await stripe(env, 'DELETE', '/customers/' + row.customer_id).catch(() => {});
  await env.DB.prepare('DELETE FROM subscriptions WHERE parent_id = ?').bind(p.id).run();
}

const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
async function verifySig(env, body, header) {
  if (!env.STRIPE_WEBHOOK_SECRET || !header) return false;
  const parts = Object.fromEntries(header.split(',').map(x => x.split('=')).filter(x => x.length === 2 && x[0] === 't'));
  const sigs = header.split(',').filter(x => x.startsWith('v1=')).map(x => x.slice(3));
  const t = Number(parts.t);
  if (!t || Math.abs(Date.now() / 1000 - t) > 300) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.STRIPE_WEBHOOK_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const want = hex(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${t}.${body}`)));
  const enc = new TextEncoder(), w = enc.encode(want);
  return sigs.some(s => { const v = enc.encode(s); return v.byteLength === w.byteLength && crypto.subtle.timingSafeEqual(v, w); });
}

async function saveSub(env, sub) {
  const item = sub.items && sub.items.data && sub.items.data[0];
  const parentId = (sub.metadata && sub.metadata.parent_id) || null;
  const customer = typeof sub.customer === 'string' ? sub.customer : sub.customer && sub.customer.id;
  const periodEnd = (sub.current_period_end || (item && item.current_period_end) || 0) * 1000;
  const interval = item && item.price && item.price.recurring ? item.price.recurring.interval : null;
  const subject = item && item.price ? subjectOfLookup(item.price.lookup_key) : null;
  const where = parentId ? 'parent_id = ?' : 'customer_id = ?';
  const live = sub.livemode ? 1 : 0;
  const disc = (Array.isArray(sub.discounts) && sub.discounts.length) || sub.discount ? 1 : 0;
  // A late message about an older subscription that is over must not switch off the one that is running now.
  if (!ACTIVE.has(sub.status)) {
    const cur = await env.DB.prepare(`SELECT sub_id, status, live FROM subscriptions WHERE ${where}`).bind(parentId || customer).first();
    if (cur && cur.sub_id && cur.sub_id !== sub.id && ACTIVE.has(cur.status) && (cur.live ? 1 : 0) === live) return;
  }
  const r = await env.DB.prepare(`UPDATE subscriptions SET sub_id = ?, status = ?, interval = ?, subject = ?, period_end = ?, cancel_at_period_end = ?, updated_at = ?, customer_id = ?, live = ? WHERE ${where}`)
    .bind(sub.id, sub.status, interval, subject, periodEnd, sub.cancel_at_period_end || sub.cancel_at ? 1 : 0, Date.now(), customer, live, parentId || customer).run();
  if (!r.meta.changes && parentId) {
    const exists = await env.DB.prepare('SELECT id FROM parents WHERE id = ?').bind(parentId).first();
    if (exists) await env.DB.prepare('INSERT OR REPLACE INTO subscriptions (parent_id, customer_id, sub_id, status, interval, subject, period_end, cancel_at_period_end, updated_at, live) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(parentId, customer, sub.id, sub.status, interval, subject, periodEnd, sub.cancel_at_period_end ? 1 : 0, Date.now(), live).run();
  }
  try { await env.DB.prepare(`UPDATE subscriptions SET disc = ? WHERE ${where}`).bind(disc, parentId || customer).run(); } catch (e) {}
  try { const at = sub.start_date || sub.created; await env.DB.prepare(`UPDATE subscriptions SET started = ? WHERE ${where}`).bind(at ? at * 1000 : null, parentId || customer).run(); } catch (e) {}
  // When the coupon ends and whether the plan is free until then. Left empty (NULL) if Stripe cannot be asked now, so it is looked up later.
  try { let f = null; if (disc) { try { f = await discInfo(env, sub.id); } catch (e) {} }
    await env.DB.prepare(`UPDATE subscriptions SET disc_end = ?, disc_free = ?, disc_due = ?, disc_at = ? WHERE ${where}`).bind(disc && f ? f.end : null, disc && f ? (f.free ? 1 : 0) : null, disc && f ? f.due : null, disc && f && f.due != null ? Date.now() : null, parentId || customer).run(); } catch (e) {}
}

/* ---------- payment receipt email ---------- */
// Sent once per paid invoice (new plan, each renewal, and plan switches). Stripe keeps the official invoice;
// the email links to it. Plan details come from the live subscription, so they match what the parent now has.
const money = (cents, cur) => (cur && cur !== 'usd' ? cur.toUpperCase() + ' ' : '$') + (cents / 100).toFixed(2).replace(/\.00$/, '');
const day = sec => new Date(sec * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' });
const planFor = lookup => Object.values(PLANS).find(p => p.lookup === lookup)
  || (LEGACY_SUBJECT[lookup] ? { name: LEGACY_SUBJECT[lookup] === 'math' ? 'Math plan' : 'Reading plan', subject: LEGACY_SUBJECT[lookup] } : null);
const covers = p => !p ? '' : p.subject === 'math' ? 'Math, science and social studies for up to 3 children' : p.subject === 'read' ? 'Reading, science and social studies for up to 3 children' : p.subject === 'sci' ? 'Science (grades 3 to 8) for up to 3 children' : 'Math, reading, science and social studies for up to 3 children';
const WHY = { subscription_create: 'Your new plan', subscription_cycle: 'Your plan renewal', subscription_update: 'Your plan change' };

async function sendReceipt(env, inv, mail) {
  if (!inv || !inv.amount_paid) return;   // $0 invoices (credits, free months) get no receipt
  const customer = typeof inv.customer === 'string' ? inv.customer : inv.customer && inv.customer.id;
  const row = await env.DB.prepare('SELECT p.id, p.email FROM subscriptions s JOIN parents p ON p.id = s.parent_id WHERE s.customer_id = ?').bind(customer).first();
  if (!row) return;
  const claim = await env.DB.prepare('INSERT OR IGNORE INTO receipts (invoice_id, parent_id, sent_at) VALUES (?, ?, ?)').bind(inv.id, row.id, Date.now()).run();
  if (!claim.meta.changes) return;   // Stripe sent this event before; the receipt already went out
  try {
    const subId = inv.subscription || (inv.parent && inv.parent.subscription_details && inv.parent.subscription_details.subscription);
    const sub = subId ? await stripe(env, 'GET', '/subscriptions/' + (typeof subId === 'string' ? subId : subId.id)).catch(() => null) : null;
    const item = sub && sub.items && sub.items.data && sub.items.data[0];
    const price = item && item.price, plan = price ? planFor(price.lookup_key) : null;
    const name = plan ? plan.name : 'Owlmark plan';
    const ends = sub && (sub.current_period_end || (item && item.current_period_end));
    const every = price && price.recurring ? (price.recurring.interval === 'year' ? 'per year' : 'per month') : '';
    const lines = (inv.lines && inv.lines.data) || [];
    const per = lines.find(l => l.period && l.amount > 0) || lines[0];
    const paidAt = (inv.status_transitions && inv.status_transitions.paid_at) || inv.created;
    const rows = [
      ['Plan', name + (plan ? ' (' + covers(plan).toLowerCase() + ')' : '')],
      ['Amount paid', money(inv.amount_paid, inv.currency)],
      ['Paid on', day(paidAt)],
      per && per.period ? ['Covers', day(per.period.start) + ' to ' + day(per.period.end)] : null,
      sub && ends ? (sub.cancel_at_period_end || sub.cancel_at
        ? ['Ends on', day(sub.cancel_at || ends) + ' (canceled, no more charges)']
        : ['Next payment', day(ends) + ', ' + (price ? money(price.unit_amount, price.currency) + ' ' + every : '')]) : null,
      inv.number ? ['Receipt number', inv.number] : null
    ].filter(Boolean);
    const detail = lines.length > 1 ? lines.map(l => [l.description || 'Plan', money(l.amount, inv.currency)]) : [];
    const why = WHY[inv.billing_reason] || 'Your payment';
    const subject = `Your Owlmark receipt: ${money(inv.amount_paid, inv.currency)} for the ${name}`;
    const renewNote = sub && !(sub.cancel_at_period_end || sub.cancel_at)
      ? `Your plan renews automatically until you cancel. You can cancel any time from Manage billing on your Account page, and you keep access until the end of the period you paid for. All payments are final and non-refundable.`
      : `You keep access until the end of the period you paid for. All payments are final and non-refundable.`;
    const text = `Thank you! ${why} is paid.\n\n` + rows.map(r => `${r[0]}: ${r[1]}`).join('\n')
      + (detail.length ? '\n\nDetails:\n' + detail.map(r => `- ${r[0]}: ${r[1]}`).join('\n') : '')
      + (inv.hosted_invoice_url ? `\n\nView or download your invoice: ${inv.hosted_invoice_url}` : '')
      + `\n\n${renewNote}\nManage billing: ${mail.SITE}/#account\n\nQuestions about a charge? Reply to this email within 30 days.`;
    const td = 'padding:7px 0;border-bottom:1px solid #e3f0f1;vertical-align:top';
    const table = r => `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;font-size:15px;margin:6px 0 14px">${r.map(([k, v]) =>
      `<tr><td style="${td};color:#4c6168;width:42%">${mail.esc(k)}</td><td style="${td};font-weight:bold">${mail.esc(v)}</td></tr>`).join('')}</table>`;
    const html = mail.wrap('Thank you! Your payment went through', `<p>${mail.esc(why)} is paid. Here are the details.</p>${table(rows)}`
      + (detail.length ? `<p style="margin:0;font-weight:bold">Details</p>${table(detail)}` : '')
      + (inv.hosted_invoice_url ? `<p><a href="${mail.esc(inv.hosted_invoice_url)}" style="color:#0f4c5c;font-weight:bold">View or download your invoice</a></p>` : '')
      + `<p style="font-size:13px;color:#4c6168">${mail.esc(renewNote)} Questions about a charge? Reply to this email within 30 days.</p>`
      + mail.button(mail.SITE + '/#account', 'Manage billing'));
    await mail.send(env, row.email, subject, text, html);
  } catch (e) {
    // Let Stripe retry the event later.
    await env.DB.prepare('DELETE FROM receipts WHERE invoice_id = ?').bind(inv.id).run();
    throw e;
  }
}

async function sendPlanNotice(env, evId, sub, kind, mail) {
  const customer = typeof sub.customer === 'string' ? sub.customer : sub.customer && sub.customer.id;
  const row = await env.DB.prepare('SELECT p.id, p.email, s.sub_id FROM subscriptions s JOIN parents p ON p.id = s.parent_id WHERE s.customer_id = ?').bind(customer).first();
  if (!row || (row.sub_id && row.sub_id !== sub.id)) return; // no "your plan has ended" about an older plan while another one is running
  const claim = await env.DB.prepare('INSERT OR IGNORE INTO receipts (invoice_id, parent_id, sent_at) VALUES (?, ?, ?)').bind('evt:' + evId, row.id, Date.now()).run();
  if (!claim.meta.changes) return;
  try {
    const item = sub.items && sub.items.data && sub.items.data[0], price = item && item.price;
    const plan = price ? planFor(price.lookup_key) : null, name = plan ? plan.name : 'Owlmark plan';
    const end = sub.cancel_at || sub.current_period_end || (item && item.current_period_end);
    const T = {
      canceled: [`Your ${name} is canceled`, `Your ${name} is canceled. You will not be charged again. You keep everything in the plan until ${end ? day(end) : 'the end of the period you paid for'}, and then your account moves to the free plan. Your children's profiles and results stay. Changed your mind? Choose Manage billing on your Account page to keep the plan going.`],
      resumed: [`Your ${name} will keep going`, `Your ${name} is no longer canceled. It renews automatically${end ? ' on ' + day(end) : ''}${price ? ' at ' + money(price.unit_amount, price.currency) + (price.recurring && price.recurring.interval === 'year' ? ' per year' : ' per month') : ''}. All payments are final and non-refundable. You can cancel any time from Manage billing.`],
      ended: [`Your ${name} has ended`, `Your ${name} has ended, and your account is now on the free plan. Your children's profiles and results are still there. You can choose a plan again any time from your Account page.`]
    }[kind];
    await mail.send(env, row.email, T[0], T[1] + `\n\nAccount page: ${mail.SITE}/#account`,
      mail.wrap(mail.esc(T[0]), `<p>${mail.esc(T[1])}</p>` + mail.button(mail.SITE + '/#account', 'Open my account')));
  } catch (e) {
    await env.DB.prepare('DELETE FROM receipts WHERE invoice_id = ?').bind('evt:' + evId).run();
    throw e;
  }
}

export async function webhook(req, env, json, fail, mail) {
  const body = await req.text();
  if (!(await verifySig(env, body, req.headers.get('stripe-signature')))) return fail(400, 'Bad signature');
  const ev = JSON.parse(body), o = ev.data && ev.data.object;
  if (ev.type === 'checkout.session.completed' && o.subscription) {
    await saveSub(env, await stripe(env, 'GET', '/subscriptions/' + o.subscription));
  } else if (/^customer\.subscription\.(created|updated|deleted|paused|resumed)$/.test(ev.type)) {
    // Re-read the subscription so out-of-order events still leave the latest state.
    const sub = ev.type.endsWith('deleted') ? o : await stripe(env, 'GET', '/subscriptions/' + o.id).catch(() => o);
    await saveSub(env, sub);
    // Cancel / un-cancel / ended: tell the parent. (Paid upgrades get the receipt email instead.)
    const prev = (ev.data && ev.data.previous_attributes) || {};
    const kind = ev.type.endsWith('deleted') ? 'ended'
      : ev.type.endsWith('updated') && ('cancel_at_period_end' in prev || 'cancel_at' in prev) ? (o.cancel_at_period_end || o.cancel_at ? 'canceled' : 'resumed') : null;
    if (kind && mail) {
      try { await sendPlanNotice(env, ev.id, o, kind, mail); }
      catch (e) { console.error('plan email failed', e.message); return fail(500, 'Email not sent'); }
    }
  } else if (ev.type === 'invoice.paid' && mail) {
    try { await sendReceipt(env, o, mail); }
    catch (e) { console.error('receipt failed', e.message); return fail(500, 'Receipt not sent'); }
  }
  return json({ received: true });
}
