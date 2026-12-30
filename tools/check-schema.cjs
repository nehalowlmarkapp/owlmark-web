/* Checks that the structured data on every published page says only what a visitor can read on that page, and that the
   search pages lead somewhere (Nehal, 2026-12-30: "schema parity" and "cross-link deliberately").
     node tools/check-schema.cjs [dist]     every page in public/ (or dist/)
   For each page: the data parses; every FAQPage question and answer, breadcrumb name and link, and Dataset fact is in the visible
   text; the fields Google requires are there. For the change and state vs. state pages: a link to each state's page and to its
   free set. Every link inside the site goes to a page that exists. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', process.argv[2] || 'public'), SITE = 'https://owlmarkapp.com';
const files = []; (function walk(d){ for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.html$/.test(f.name)) files.push(p); } })(ROOT);
const dec = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const txt = h => dec(h.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').replace(/ ([.,;:?!)])/g, '$1');
const norm = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const redir = new Set(fs.readFileSync(path.join(ROOT, '_redirects'), 'utf8').split('\n').map(l => l.trim().split(/\s+/)[0]));
const bad = [], n = { pages: 0, faq: 0, q: 0, crumb: 0, data: 0, links: 0 };
for (const f of files) {
  const h = fs.readFileSync(f, 'utf8'), rel = '/' + path.relative(ROOT, f).replace(/(index)?\.html$/, ''), t = txt(h.slice(h.indexOf('<body'))), say = m => bad.push(`${rel}: ${m}`), has = s => t.includes(norm(s));
  const lds = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => { try { return JSON.parse(m[1]); } catch (e) { say('data does not parse'); return {}; } });
  const nodes = lds.flatMap(l => l['@graph'] || [l]), of = ty => nodes.filter(x => x['@type'] === ty); n.pages++;
  if (of('FAQPage').length > 1) say('more than one FAQPage'); if (of('BreadcrumbList').length > 1) say('more than one BreadcrumbList');
  for (const x of of('FAQPage')) { n.faq++; if (!(x.mainEntity || []).length) say('empty FAQPage');
    for (const q of x.mainEntity || []) { n.q++; const a = (q.acceptedAnswer || {}).text; if (!q.name || !a) say('question without text'); if (!has(q.name)) say('question not on the page: ' + q.name); if (!has(a)) say('answer not on the page: ' + q.name); } }
  for (const x of of('BreadcrumbList')) { n.crumb++; const c = (h.match(/<p class="crumb">([\s\S]*?)<\/p>|<div class="on-crumb"[^>]*>([\s\S]*?)<\/div>/) || []).slice(1).find(Boolean) || '', vis = [...c.matchAll(/<(a|span)([^>]*)>([^<]*)<\/\1>/g)].map(m => [dec(m[3]), (m[2].match(/href="([^"]*)"/) || [])[1]]);
    if (vis.length !== x.itemListElement.length) say('breadcrumb length differs');
    x.itemListElement.forEach((e, i) => { if (e.position !== i + 1 || !e.item) say('breadcrumb field'); if (!vis[i] || vis[i][0] !== e.name) say('breadcrumb name differs: ' + e.name); else if (vis[i][1] && SITE + vis[i][1] !== e.item) say('breadcrumb link differs: ' + e.item); });
    const last = x.itemListElement[x.itemListElement.length - 1].item, can = (h.match(/rel="canonical" href="([^"]+)"/) || [])[1]; if (last !== can) say(`breadcrumb ends at ${last}, page is ${can}`); }
  for (const x of of('Dataset')) { n.data++; if (!x.name || !x.description || x.description.length < 50) say('dataset name or description'); if (!has(x.description)) say('dataset description not on the page'); if (!x.creator || !['Organization', 'Person'].includes(x.creator['@type'])) say('dataset creator: Google takes only Organization or Person');
    for (const v of x.variableMeasured || []) { if (typeof v === 'string') { if (!has(v)) say('dataset column not on the page: ' + v); } else if (!has(`${v.name} ${v.value}`)) say(`dataset fact not on the page: ${v.name}`); } }
  const links = [...h.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)].map(m => dec(m[1]));
  for (const l of new Set(links)) { n.links++; const [p, id] = l.split('#'), q = p.split('?')[0]; if (/^\/api\//.test(q)) continue;
    const c = q.endsWith('/') ? [q + 'index.html'] : [q, q + '.html', q + '/index.html'], hit = c.map(z => path.join(ROOT, z)).find(z => fs.existsSync(z) && fs.statSync(z).isFile());
    if (!hit) { if (!redir.has(q)) say('broken link ' + l); } else if (id && q !== '/' && !fs.readFileSync(hit, 'utf8').includes(`id="${id}"`)) say('link to a missing part ' + l); }
  const m = rel.match(/^\/state-tests\/(?:([a-z-]+)\/changes|compare\/([a-z-]+)-vs-([a-z-]+))$/);
  if (m) { for (const st of m[1] ? [m[1]] : [m[2], m[3]]) if (!links.includes('/state-tests/' + st)) say('no link back to ' + st); const need = m[1] ? 1 : 2; if (new Set(links.filter(l => /^\/\?state=[A-Z]{2}#practice$/.test(l))).size < need) say('no link to the free set'); }
}
console.log(`${n.pages} pages, ${n.faq} with questions (${n.q} questions), ${n.crumb} breadcrumbs, ${n.data} datasets, ${n.links} links`);
if (bad.length) { console.log(bad.slice(0, 60).join('\n')); console.log(bad.length + ' problems'); process.exit(1); } console.log('OK');
