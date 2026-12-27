/* Loaded after every bank and lesson: number templates can come out as "1 packs" or "1 tens".
   This makes the counted word singular everywhere a question or lesson shows text. */
(() => {
  const ONE = { boxes: 'box', inches: 'inch', feet: 'foot', pennies: 'penny', children: 'child' };
  for (const w of 'packs bags bundles rolls sticks groups tens ones hundreds thousands stacks cups pints quarts gallons rows blocks jars cans trays plates dozens dimes nickels quarters dollars minutes hours days weeks yards miles pounds ounces grams kilograms milliliters meters liters centimeters millimeters kilometers jumps parts pieces tenths hundredths thousandths spaces squares cubes marbles books students stickers pencils apples cookies'.split(' ')) ONE[w] = w.slice(0, -1);
  // Not after a digit, decimal point, fraction bar or operator: "2 − 1 pieces" and "3/1 parts" are left alone.
  // The text before is checked in fix(), not with a regex lookbehind: Safari before 16.4 cannot read one (see splitSents in app.js).
  const RE = new RegExp(`\\b1 (${Object.keys(ONE).join('|')})\\b(?! (?:place|digit))`, 'g');
  const fix = s => s.includes('1 ') ? s.replace(RE, (m, w, i) => /[\d.,/−×+÷=$-]\s?$/.test(s.slice(Math.max(0, i - 2), i)) ? m : '1 ' + ONE[w]) : s;
  // Two more slips number templates make, in display text only: "a 8-foot pole" (eight, eleven and eighteen start with a vowel
  // sound) and "7:15 a.m.." at the end of a sentence.
  const AN = /(^|[\s(“"])a (?=\$?(?:8|11(?!\d)|18(?!\d)|11,\d|18,\d))/g, AN1 = /(^|[.!?]\s+)A (?=\$?(?:8|11(?!\d)|18(?!\d)|11,\d|18,\d))/g;
  const words = s => s.includes('a ') || s.includes('A ') || s.includes('.m..') ? s.replace(AN, '$1an ').replace(AN1, '$1An ').replace(/\b([ap]\.m)\.\.(?!\.)/g, '$1.') : s;
  // Math only: a hyphen in front of a number is a minus sign in the text a child reads (−8, not -8). Typed answers and data keep theirs.
  const SHOWN = new Set(['stem', 'why', 'choices', 'rubric', 'model']);
  const minus = s => s.replace(/(^|[\s(=:,|])-(?=\d)/g, '$1−');
  const signs = (x, show) => { for (const k in x){ const v = x[k], on = show || SHOWN.has(k); if (typeof v === 'string'){ if (on && v.includes('-')){ const f = minus(v); if (f !== v) x[k] = f; } } else if (v && typeof v === 'object' && (on || k === 'parts' || /^\d+$/.test(k))) signs(v, on); } };
  const walk = (x, d) => { for (const k in x){ const v = x[k]; if (typeof v === 'string') { if (k !== 'id') { const f = words(fix(v)); if (f !== v) x[k] = f; } } else if (v && typeof v === 'object' && !(v instanceof RegExp) && d < 7) walk(v, d + 1); } };
  for (const b of Object.values(window.OWL_BANK || {})) walk(b.items || [], 0);
  for (const [k, b] of Object.entries(window.OWL_BANK || {})) if (/^[K1-8]$/.test(k)) signs(b.items || [], false);
  for (const l of Object.values(window.OWL_LESSONS || {})) walk(l, 0);
  window.OWL_ONE = fix;
})();
