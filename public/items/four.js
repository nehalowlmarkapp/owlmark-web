/* Owlmark: every multiple-choice question has at least four choices (Nick, 2026-12-15).
   The hand-written K-2 math items were written with three choices (two for true/false); this file
   adds a fourth original distractor by item id, after the banks load and before the shuffle.
   add: extra wrong choices appended (the answer index does not move).
   shape: extra shape drawn in the figure, with its letter added as a choice.
   set: replaces stem, choices, answer and explanation (true/false items rewritten as "Which one is true?"). */
{
const ADD = {
  // Kindergarten
  'gKm-0001': '9', 'gKm-0002': '10', 'gKm-0003': 'fourth', 'gKm-0004': 'You cannot tell', 'gKm-0005': '15',
  'gKm-0006': '18', 'gKm-0007': '35', 'gKm-0008': '11', 'gKm-0010': '3', 'gKm-0011': '8',
  'gKm-0012': '3', 'gKm-0013': '8', 'gKm-0014': '6', 'gKm-0015': '5', 'gKm-0016': '4',
  'gKm-0017': '5 + 2', 'gKm-0018': '2 and 5', 'gKm-0019': '9', 'gKm-0020': '6', 'gKm-0021': '9',
  'gKm-0022': '3 + 2 = 7', 'gKm-0023': '7 − 1 = 7', 'gKm-0024': '11', 'gKm-0027': 'a book',
  'gKm-0028': 'cone', 'gKm-0029': '6', 'gKm-0030': 'its smell', 'gKm-0031': 'You cannot tell',
  'gKm-0032': 'a cat', 'gKm-0033': 'They all got the same', 'gKm-0034': '3',
  'gKm-0009': '17', 'gKm-0101': '6', 'gKm-0102': '8', 'gKm-0103': '11', 'gKm-0104': '19', 'gKm-0105': 'second',
  'gKm-0106': 'third', 'gKm-0107': 'You cannot tell', 'gKm-0108': '12', 'gKm-0109': '19', 'gKm-0110': '10',
  'gKm-0111': '31', 'gKm-0112': '90', 'gKm-0113': '6', 'gKm-0114': '14', 'gKm-0115': '9 tens and 9 ones',
  'gKm-0116': '3', 'gKm-0117': '1', 'gKm-0118': '10', 'gKm-0119': '8', 'gKm-0121': '3', 'gKm-0122': '7',
  'gKm-0123': '8', 'gKm-0124': '5 and 1', 'gKm-0125': '3 and 3', 'gKm-0126': '7 and 2', 'gKm-0127': '5',
  'gKm-0128': '3', 'gKm-0129': '9', 'gKm-0130': '4', 'gKm-0131': '5', 'gKm-0132': '4',
  'gKm-0133': '2 + 2 = 6', 'gKm-0134': '6 = 2 + 3', 'gKm-0135': '5 + 2 = 4 + 1', 'gKm-0136': '10', 'gKm-0137': '4',
  'gKm-0138': '3 and 3', 'gKm-0141': 'rectangle', 'gKm-0143': '5', 'gKm-0144': 'rectangle',
  'gKm-0145': 'Both have 5 sides', 'gKm-0146': 'rectangular prism', 'gKm-0147': 'cylinder', 'gKm-0148': 'cylinder',
  'gKm-0149': 'sphere', 'gKm-0150': 'its shape name', 'gKm-0151': 'You cannot tell', 'gKm-0152': 'You cannot tell',
  'gKm-0153': 'a bowl', 'gKm-0154': 'They all have the same', 'gKm-0155': '4', 'gKm-0156': '4',
  'gKm-0157': 'They all have the same',
  // Grade 1
  'g1m-0001': '60', 'g1m-0002': '98', 'g1m-0003': '5 + 80', 'g1m-0004': '43', 'g1m-0005': '85',
  'g1m-0006': '11', 'g1m-0007': '16', 'g1m-0008': '9', 'g1m-0009': '45', 'g1m-0010': '68',
  'g1m-0011': '43', 'g1m-0012': '22', 'g1m-0013': 'a whole', 'g1m-0014': '14', 'g1m-0015': '7 + 5 − 3',
  'g1m-0016': '16', 'g1m-0017': '6', 'g1m-0018': '8', 'g1m-0019': '15', 'g1m-0020': '6 + 14 = ?',
  'g1m-0021': '8 + 2 = 8 + 3', 'g1m-0023': '6', 'g1m-0024': '7', 'g1m-0025': 'They are all the same length',
  'g1m-0026': '4:00', 'g1m-0027': '8:30', 'g1m-0028': 'a quarter', 'g1m-0029': '26¢', 'g1m-0031': '1',
  'g1m-0032': 'sphere', 'g1m-0033': '8', 'g1m-0034': '6',
  'g1m-0101': '45', 'g1m-0102': '108', 'g1m-0103': '99', 'g1m-0104': '30 + 40', 'g1m-0105': '70',
  'g1m-0106': '63', 'g1m-0107': '19', 'g1m-0108': 'You cannot tell', 'g1m-0109': '108, 18, 81',
  'g1m-0110': '12', 'g1m-0111': '13', 'g1m-0112': '6', 'g1m-0113': '43', 'g1m-0114': '85',
  'g1m-0115': '78', 'g1m-0116': '64', 'g1m-0117': '60', 'g1m-0118': 'a whole', 'g1m-0119': 'You cannot tell',
  'g1m-0121': '11', 'g1m-0122': '18', 'g1m-0123': '8 + 9 − 2', 'g1m-0124': '10', 'g1m-0125': '7',
  'g1m-0126': '13', 'g1m-0127': '7', 'g1m-0128': '16', 'g1m-0129': '13', 'g1m-0130': '12 + 12 = 24',
  'g1m-0133': '6 + 4 = 6 + 5', 'g1m-0134': '2', 'g1m-0135': '7', 'g1m-0136': '16', 'g1m-0137': '9 + 9',
  'g1m-0138': '17 + 9 = 26', 'g1m-0141': 'You cannot tell', 'g1m-0142': 'You cannot tell',
  'g1m-0143': 'They are all the same length', 'g1m-0144': '10:00', 'g1m-0145': '2:00', 'g1m-0146': '1:30',
  'g1m-0147': 'quarter', 'g1m-0148': 'quarter', 'g1m-0149': '17¢', 'g1m-0150': '36¢', 'g1m-0151': '6',
  'g1m-0153': 'a hexagon', 'g1m-0154': 'cylinder', 'g1m-0155': 'They all got the same', 'g1m-0156': '5', 'g1m-0157': '17'
};
// Shape-picking items: draw one more shape and offer its letter.
const SHAPE = { 'gKm-0025': 'rectangle', 'gKm-0026': 'triangle', 'gKm-0142': 'hexagon', 'g1m-0030': 'trapezoid', 'g1m-0152': 'rhombus' };
// True/false items rewritten with four equations.
const SET = {
  'gKm-0105': ['Which comes first in line: first, second, third or fifth?', ['first', 'third', 'fifth', 'second'], 0, 'First comes before second, third and fifth.'],
  'g1m-0022': ['Which one is true?', ['9 = 4 + 5', '9 = 4 + 4', '9 = 3 + 5', '8 = 4 + 5'], 0, '4 + 5 is 9, so both sides of 9 = 4 + 5 are equal.'],
  'g1m-0131': ['Which one is true?', ['7 = 7', '7 = 8', '7 = 6 + 2', '7 = 1 + 7'], 0, 'Both sides are the same number, so 7 = 7 is true. 6 + 2 is 8 and 1 + 7 is 8, not 7.'],
  'g1m-0132': ['Which one is true?', ['3 + 5 = 8', '3 + 5 = 9', '3 + 5 = 7', '3 + 5 = 35'], 0, '3 + 5 = 8, so only 3 + 5 = 8 is true.'],
  'g2m-0125': ['Which equation is true?', ['10 + 5 = 15', '10 + 5 = 16', '10 + 5 = 105', '10 + 5 = 14'], 0, '10 + 5 is 15, so 10 + 5 = 15 is true.'],
  'g4m-0115': ['Which equation is true?', ['6 × 40 = 24 × 10', '6 × 40 = 24 × 100', '6 × 40 = 64 × 10', '6 × 4 = 24 × 10'], 0, '6 × 40 = 240 and 24 × 10 = 240. Both sides are equal, so it is true.'],
  'g5m-0146': ['Which equation is true?', ['4 × (5 + 3) = 4 × 5 + 4 × 3', '4 × (5 + 3) = 4 × 5 + 3', '4 × (5 + 3) = 4 + 5 × 3', '4 × (5 + 3) = 4 × 5 × 3'], 0, 'Both sides equal 32: 4 × 8 = 32 and 20 + 12 = 32. This is the distributive property.']
};
for (const b of Object.values(window.OWL_BANK)) for (const it of b.items || []) {
  if (it.type !== 'mc') continue;
  const s = SET[it.id];
  if (s) { [it.stem, it.choices, it.answer, it.why] = [s[0], s[1].slice(), s[2], s[3]]; delete it.traps; continue; }
  if (SHAPE[it.id] && it.fig && it.fig.list) { it.fig = { ...it.fig, list: it.fig.list.concat(SHAPE[it.id]) }; it.choices = it.choices.concat(String.fromCharCode(64 + it.fig.list.length)); }
  const a = ADD[it.id];
  if (a && !it.choices.includes(a)) it.choices = it.choices.concat(a);
}
}
