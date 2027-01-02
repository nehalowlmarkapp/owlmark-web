// Family week for homeschool families (homeschool switch only): the days of the week they teach and their family breaks.
// Saved for the family as JSON in parents.hsw: { d: [1..5], b: [['2027-06-07', '2027-08-15'], ...] }, d: 1 Monday to 7 Sunday, b: first and last day off.
const ISO = /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, DAY = 86400000, at = s => Date.parse(s + 'T12:00:00Z');
const real = s => typeof s === 'string' && ISO.test(s) && new Date(at(s)).toISOString().slice(0, 10) === s;
export const MAX_BREAKS = 12, MAX_DAYS = 186;
// A clean copy, or a sentence that says what is wrong. Breaks that ended over 400 days ago are dropped: no school year needs them.
export function hswClean(v, t) {
  const d = [...new Set(Array.isArray(v && v.d) ? v.d : [])].filter(x => Number.isInteger(x) && x >= 1 && x <= 7).sort();
  if (!d.length) return 'Please keep at least one school day.';
  const b = (Array.isArray(v.b) ? v.b : []).map(x => Array.isArray(x) ? [x[0], x[1]] : []);
  if (!b.every(([f, l]) => real(f) && real(l))) return 'Please choose the first and the last day off.';
  if (b.some(([f, l]) => f > l)) return 'The last day off is before the first day off.';
  if (b.some(([f, l]) => at(l) - at(f) > MAX_DAYS * DAY)) return 'A break can be up to 6 months long.';
  const keep = b.filter(([, l]) => at(l) > t - 400 * DAY).sort((x, y) => x[0] < y[0] ? -1 : 1);
  if (keep.some((x, i) => i && x[0] <= keep[i - 1][1])) return 'These dates overlap another break.';
  if (keep.length > MAX_BREAKS) return `You can keep up to ${MAX_BREAKS} breaks.`;
  return { d, b: keep };
}
export const hswOf = s => { try { const v = JSON.parse(s); return v && Array.isArray(v.d) && Array.isArray(v.b) ? v : null; } catch (e) { return null; } };
// The break that holds this day ('2027-06-09'), or undefined.
export const offOn = (w, day) => w ? w.b.find(([f, l]) => f <= day && day <= l) : undefined;
