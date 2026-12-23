/* Loaded after every bank and lesson: number templates can come out as "1 packs" or "1 tens".
   This makes the counted word singular everywhere a question or lesson shows text. */
(() => {
  const ONE = { boxes: 'box', inches: 'inch', feet: 'foot', pennies: 'penny', children: 'child' };
  for (const w of 'packs bags bundles rolls sticks groups tens ones hundreds thousands stacks cups pints quarts gallons rows blocks jars cans trays plates dozens dimes nickels quarters dollars minutes hours days weeks yards miles pounds ounces grams kilograms milliliters meters liters centimeters millimeters kilometers jumps parts pieces tenths hundredths thousandths spaces squares cubes marbles books students stickers pencils apples cookies'.split(' ')) ONE[w] = w.slice(0, -1);
  // Not after a digit, decimal point, fraction bar or operator: "2 − 1 pieces" and "3/1 parts" are left alone.
  // The text before is checked in fix(), not with a regex lookbehind: Safari before 16.4 cannot read one (see splitSents in app.js).
  const RE = new RegExp(`\\b1 (${Object.keys(ONE).join('|')})\\b(?! (?:place|digit))`, 'g');
  const fix = s => s.includes('1 ') ? s.replace(RE, (m, w, i) => /[\d.,/−×+÷=$-]\s?$/.test(s.slice(Math.max(0, i - 2), i)) ? m : '1 ' + ONE[w]) : s;
  const walk = (x, d) => { for (const k in x){ const v = x[k]; if (typeof v === 'string') { if (k !== 'id') { const f = fix(v); if (f !== v) x[k] = f; } } else if (v && typeof v === 'object' && !(v instanceof RegExp) && d < 7) walk(v, d + 1); } };
  for (const b of Object.values(window.OWL_BANK || {})) walk(b.items || [], 0);
  for (const l of Object.values(window.OWL_LESSONS || {})) walk(l, 0);
  window.OWL_ONE = fix;
})();
