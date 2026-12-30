// IndexNow: tells Bing and the other search engines that use it which pages are new or changed (Nehal, 2026-12-30).
// Runs once a day from daily() in index.js. The sitemap's <lastmod> changes only when a page's own words change, so this
// sends the pages changed since yesterday and nothing on a quiet day. Only public page addresses are sent, no family data.
// The key is public by design: it proves that whoever sends the list can also put a file on this site.
export const INDEXNOW_KEY = '5e115193b2ca329766c56b1b1a6ea030';
export async function indexNow(env, site, now = Date.now(), send = fetch) {
  const r = await env.ASSETS.fetch(new Request(site + '/sitemap.xml'));
  if (!r.ok) return 0;
  const since = new Date(now - 36 * 3600 * 1000).toISOString().slice(0, 10);
  const urls = [...(await r.text()).matchAll(/<loc>([^<]+)<\/loc><lastmod>([\d-]{10})<\/lastmod>/g)].filter(m => m[2] >= since).map(m => m[1]).slice(0, 10000);
  if (!urls.length) return 0;
  const a = await send('https://api.indexnow.org/indexnow', { method: 'POST', signal: AbortSignal.timeout(10000), headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(site).host, key: INDEXNOW_KEY, keyLocation: `${site}/${INDEXNOW_KEY}.txt`, urlList: urls }) });
  if (a.status !== 200 && a.status !== 202) console.error('indexnow answered ' + a.status);
  return urls.length;
}
