// The sitemap's <lastmod> dates. Google uses the date only if it is right, so a page keeps its date until its own content changes
// (words, links or structured data inside <main>; not the menu, the footer or styles).
// tools/sitemap-dates.json remembers { path: [content key, date] }. mkstate.cjs updates it; build-site.cjs only reads it, so a
// page edited by hand since then gets the day of the build.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const FILE = path.join(__dirname, 'sitemap-dates.json');
const fileOf = p => p === '/' ? 'index.html' : p.endsWith('/') ? p.slice(1) + 'index.html' : p.slice(1) + '.html';
function key(html) {
  const ld = (html.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || []).join('');
  const m = html.match(/<main[\s\S]*?<\/main>/), body = m ? m[0] : (html.split(/<body[^>]*>/)[1] || html).split('<footer')[0];
  const t = body.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '').replace(/<a[^>]*?href="([^"]*)"[^>]*>/g, ' [$1] ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  return crypto.createHash('sha1').update(ld + t).digest('base64url').slice(0, 10);
}
const read = () => fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {};
// root = folder with the pages, paths = page addresses without the site name
function dates(root, paths) {
  const old = read(), today = new Date().toISOString().slice(0, 10), out = {};
  for (const p of paths) {
    const f = path.join(root, fileOf(p)); if (!fs.existsSync(f)) throw new Error('sitemap: no page for ' + p);
    const k = key(fs.readFileSync(f, 'utf8')), o = old[p]; out[p] = o && o[0] === k ? o : [k, today];
  }
  return out;
}
const save = d => fs.writeFileSync(FILE, '{\n' + Object.keys(d).sort().map(p => `${JSON.stringify(p)}: ${JSON.stringify(d[p])}`).join(',\n') + '\n}\n');
const xml = (site, paths, d) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `  <url><loc>${site}${p}</loc><lastmod>${d[p][1]}</lastmod></url>`).join('\n')}\n</urlset>\n`;
module.exports = { dates, save, xml, key, fileOf };
