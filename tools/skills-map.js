// Builds public/items/skills.json for the Worker's weekly progress email:
//   codes:  benchmark code -> skill (topic) name
//   topics: bank key -> { topic id -> name },  shorts: bank key -> test short name (as saved in results.test)
// Re-run after changing topics or banks:
//   (cd public && python3 -m http.server 8765) & node tools/skills-map.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const map = await p.evaluate(() => {
    const codes = {}, topics = {}, shorts = {}, cats = {};
    for (const [key, ts] of Object.entries(window.OWL_TOPICS)) if (Array.isArray(ts)) {
      topics[key] = {};
      for (const t of ts){ topics[key][t.id] = t.name; for (const c of t.codes || []) if (!codes[c]) codes[c] = t.name; }
    }
    for (const [key, bk] of Object.entries(window.OWL_BANK || {})) if (bk && bk.short) { shorts[key] = bk.short; if (bk.cats) cats[key] = Object.fromEntries(Object.entries(bk.cats).map(([c, v]) => [c, typeof v === 'string' ? v : v.name || v.label || c])); }
    return { codes, topics, shorts, cats };
  });
  await b.close();
  fs.writeFileSync(path.join(__dirname, '../public/items/skills.json'), JSON.stringify(map));
  console.log(Object.keys(map.codes).length, 'codes,', Object.keys(map.topics).length, 'topic banks,', Object.keys(map.shorts).length, 'banks');
})();
