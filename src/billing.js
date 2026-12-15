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

// Family covers math and reading. One-subject plans cover math or reading only ($6.99/month or $59/year).
export const PLANS = {
  month: { lookup: 'owlmark_family_monthly', amount: 999, label: '$9.99 per month', interval: 'month', subject: null, name: 'Family plan' },
  year: { lookup: 'owlmark_family_yearly', amount: 7900, label: '$79 per year', interval: 'year', subject: null, name: 'Family plan' },
  math: { lookup: 'owlmark_math_monthly', amount: 699, label: '$6.99 per month', interval: 'month', subject: 'math', name: 'Math plan' },
  read: { lookup: 'owlmark_reading_monthly', amount: 699, label: '$6.99 per month', interval: 'month', subject: 'read', name: 'Reading plan' },
  math_year: { lookup: 'owlmark_math_yearly_59', amount: 5900, label: '$59 per year', interval: 'year', subject: 'math', name: 'Math plan' },
  read_year: { lookup: 'owlmark_reading_yearly_59', amount: 5900, label: '$59 per year', interval: 'year', subject: 'read', name: 'Reading plan' }
};
const PRODUCTS = {
  family: { name: 'Owlmark Family', description: 'Weekly plans, full-length practice tests, topic sets, progress tracking and stickers in math and reading for up to 3 children.' },
  subject: { name: 'Owlmark One Subject', description: 'Weekly plans, full-length practice tests, topic sets, progress tracking and stickers in one subject (math or reading) for up to 3 children.' }
};
// Earlier $49/year test-mode prices keep their subject.
const LEGACY_SUBJECT = { owlmark_math_yearly: 'math', owlmark_reading_yearly: 'read' };
const subjectOfLookup = k => { if (LEGACY_SUBJECT[k]) return LEGACY_SUBJECT[k]; const e = Object.values(PLANS).find(p => p.lookup === k); return e ? e.subject : null; };
const ACTIVE = new Set(['active', 'trialing', 'past_due']);

export const billingOn = env => !!env.STRIPE_SECRET_KEY;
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
  const q = new URLSearchParams({ active: 'true' });
  for (const p of Object.values(PLANS)) q.append('lookup_keys[]', p.lookup);
  const found = await stripe(env, 'GET', '/prices?' + q.toString());
  const by = Object.fromEntries((found.data || []).map(p => [p.lookup_key, p.id]));
  const products = {};
  for (const [key, p] of Object.entries(PLANS)) if (!by[p.lookup]) {
    const g = p.subject ? 'subject' : 'family';
    if (!products[g]) {
      // Reuse a product that already has one of our prices, so a new price joins its group.
      const sib = Object.values(PLANS).find(o => !!o.subject === !!p.subject && by[o.lookup]);
      products[g] = sib ? (await stripe(env, 'GET', '/prices/' + by[sib.lookup])).product
        : (await stripe(env, 'POST', '/products', PRODUCTS[g], 'owlmark-' + g + '-product-v2')).id;
    }
    const pr = await stripe(env, 'POST', '/prices', { product: products[g], currency: 'usd', unit_amount: String(p.amount),
      'recurring[interval]': p.interval, lookup_key: p.lookup, nickname: p.name + ' ' + p.interval + 'ly' }, 'owlmark-price-' + p.lookup + '-v1');
    by[p.lookup] = pr.id;
  }
  priceCache = Object.fromEntries(Object.entries(PLANS).map(([k, p]) => [k, by[p.lookup]]));
  return priceCache;
}

export async function planOf(p, env) {
  if (!billingOn(env)) return { billing: false, active: true };
  const s = await env.DB.prepare('SELECT status, interval, period_end, cancel_at_period_end, subject FROM subscriptions WHERE parent_id = ?').bind(p.id).first();
  const active = !!s && ACTIVE.has(s.status);
  return { billing: true, active, status: s ? s.status : null, interval: s && s.interval, subject: (s && s.subject) || null, renews: s && s.period_end,
    canceling: !!(s && s.cancel_at_period_end), hasCustomer: !!s };
}

async function customerFor(p, env) {
  const row = await env.DB.prepare('SELECT customer_id FROM subscriptions WHERE parent_id = ?').bind(p.id).first();
  if (row && row.customer_id) return row.customer_id;
  const c = await stripe(env, 'POST', '/customers', { email: p.email, 'metadata[parent_id]': p.id }, 'owlmark-customer-' + p.id);
  await env.DB.prepare('INSERT INTO subscriptions (parent_id, customer_id, status, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(parent_id) DO UPDATE SET customer_id = excluded.customer_id')
    .bind(p.id, c.id, 'none', Date.now()).run();
  return c.id;
}

export async function checkout(req, p, env, url, json, fail) {
  if (!billingOn(env)) return fail(400, 'Payments are not open yet.');
  const d = await req.json();
  const key = PLANS[d.plan] ? d.plan : d.interval === 'year' ? 'year' : 'month', want = PLANS[key];
  const plan = await planOf(p, env);
  if (plan.active) {
    if (!plan.subject) return fail(400, 'You already have the Family plan. Use Manage billing to change it.');
    if (plan.subject === want.subject) return fail(400, `You already have the ${want.name}. Use Manage billing to change it.`);
    // Switching from a one-subject plan: change the price on the same subscription, charging the difference now.
    const row = await env.DB.prepare('SELECT sub_id FROM subscriptions WHERE parent_id = ?').bind(p.id).first();
    const sub = await stripe(env, 'GET', '/subscriptions/' + row.sub_id);
    const pr = await prices(env);
    const upd = await stripe(env, 'POST', '/subscriptions/' + sub.id, { 'items[0][id]': sub.items.data[0].id, 'items[0][price]': pr[key],
      proration_behavior: 'always_invoice', cancel_at_period_end: 'false' });
    await saveSub(env, upd);
    return json({ ok: true, url: `${base(url)}/?billing=done#family` });
  }
  const [pr, customer] = [await prices(env), await customerFor(p, env)];
  const s = await stripe(env, 'POST', '/checkout/sessions', {
    mode: 'subscription', customer, client_reference_id: p.id,
    'line_items[0][price]': pr[key], 'line_items[0][quantity]': '1',
    'subscription_data[metadata][parent_id]': p.id,
    allow_promotion_codes: 'true',
    'custom_text[submit][message]': `Your ${want.name} renews automatically at ${want.label} until you cancel. You can cancel at any time from Manage billing on your Owlmark account page.`,
    success_url: `${base(url)}/?billing=done#family`,
    cancel_url: `${base(url)}/#pricing`
  });
  return json({ ok: true, url: s.url });
}

export async function portal(p, env, url, json, fail) {
  if (!billingOn(env)) return fail(400, 'Payments are not open yet.');
  const row = await env.DB.prepare('SELECT customer_id FROM subscriptions WHERE parent_id = ?').bind(p.id).first();
  if (!row || !row.customer_id) return fail(400, 'No billing account yet.');
  const s = await stripe(env, 'POST', '/billing_portal/sessions', { customer: row.customer_id, return_url: `${base(url)}/#family` });
  return json({ ok: true, url: s.url });
}

// Called when a parent deletes their account: deleting the Stripe customer cancels any subscription at once.
export async function closeBilling(p, env) {
  if (!billingOn(env)) return;
  const row = await env.DB.prepare('SELECT customer_id FROM subscriptions WHERE parent_id = ?').bind(p.id).first();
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
  const r = await env.DB.prepare(`UPDATE subscriptions SET sub_id = ?, status = ?, interval = ?, subject = ?, period_end = ?, cancel_at_period_end = ?, updated_at = ?, customer_id = ? WHERE ${where}`)
    .bind(sub.id, sub.status, interval, subject, periodEnd, sub.cancel_at_period_end || sub.cancel_at ? 1 : 0, Date.now(), customer, parentId || customer).run();
  if (!r.meta.changes && parentId) {
    const exists = await env.DB.prepare('SELECT id FROM parents WHERE id = ?').bind(parentId).first();
    if (exists) await env.DB.prepare('INSERT OR REPLACE INTO subscriptions (parent_id, customer_id, sub_id, status, interval, subject, period_end, cancel_at_period_end, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(parentId, customer, sub.id, sub.status, interval, subject, periodEnd, sub.cancel_at_period_end ? 1 : 0, Date.now()).run();
  }
}

export async function webhook(req, env, json, fail) {
  const body = await req.text();
  if (!(await verifySig(env, body, req.headers.get('stripe-signature')))) return fail(400, 'Bad signature');
  const ev = JSON.parse(body), o = ev.data && ev.data.object;
  if (ev.type === 'checkout.session.completed' && o.subscription) {
    await saveSub(env, await stripe(env, 'GET', '/subscriptions/' + o.subscription));
  } else if (/^customer\.subscription\.(created|updated|deleted|paused|resumed)$/.test(ev.type)) {
    // Re-read the subscription so out-of-order events still leave the latest state.
    const sub = ev.type.endsWith('deleted') ? o : await stripe(env, 'GET', '/subscriptions/' + o.id).catch(() => o);
    await saveSub(env, sub);
  }
  return json({ received: true });
}
