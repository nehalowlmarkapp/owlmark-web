// Page titles: Bing's site scan warns above 70 characters. fit() takes the title we want first and shorter wordings after it,
// and returns the first one that fits. check() stops a build when no wording fits or two pages end up with the same title.
const MAX = 70, seen = new Map();
const fit = (...list) => list.find(t => t.length <= MAX) || list[list.length - 1];
function check(title, url){
  if (title.length > MAX) throw new Error(`title is ${title.length} characters (limit ${MAX}): ${title}`);
  if (seen.has(title) && seen.get(title) !== url) throw new Error(`same title on ${seen.get(title)} and ${url}: ${title}`);
  seen.set(title, url); return title;
}
module.exports = { MAX, fit, check };
