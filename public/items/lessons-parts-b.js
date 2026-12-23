/* More lesson parts (2026-12-17), after a skills check against public K-5 curriculum outlines Nick shared (Bridges
   in Mathematics student books, used only to see which methods and sub-skills a topic usually includes; no wording,
   problems or pictures taken). Adds method-based parts: open number lines, estimating to check, ratio tables,
   area models, remainders, thousandths. Original Owlmark content; numbers checked by hand. */
{
const all = window.OWL_LESSONS || {};
const add = (g, id, ...parts) => { const L = all[g]; if (L && L[id]) L[id].parts = (L[id].parts || []).concat(parts); };

add('3', 'addsub',
  { title: 'Using an open number line', re: 'Subtract|Add|How many more', emoji: '🦘',
    hook: 'You can subtract by counting UP. Hop from the smaller number to friendly numbers, then to the bigger number, and add your hops.',
    pic: ['158 ⟶ 160   hop +2', '160 ⟶ 200   hop +40', '200 ⟶ 403   hop +203', 'hops: 2 + 40 + 203 = 245'], cap: 'So 403 − 158 = 245: the distance from 158 up to 403.',
    steps: ['Draw a line and put the smaller number on the left.', 'Hop to the next friendly number (a ten or a hundred).', 'Keep hopping by tens or hundreds until you land on the bigger number.', 'Add up all your hops. That is the difference.'],
    watch: [{ q: '403 − 158 = ? (count up)', steps: ['Start at 158. Hop +2 to 160.', 'Hop +40 to 200.', 'Hop +203 to 403.', 'Add the hops: 2 + 40 + 203 = 245.'], a: '245', careful: 'Add the HOPS, not the numbers you landed on.' },
      { title: 'adding with hops', q: '367 + 245 = ?', steps: ['Start at 367. Hop +200 to 567.', 'Hop +33 to 600 (a friendly number).', 'You still need 245 − 200 − 33 = 12 more. Hop +12 to 612.', '367 + 245 = 612.'], a: '612' }],
    ex: { q: 'Count up to find 500 − 286.', a: '214', why: 'Start at 286. Hop +14 to 300.\nHop +200 to 500.\nAdd the hops: 14 + 200 = 214.\nWhy? The difference is the distance between the two numbers.' }, wrong: ['386', '224', '314'],
    tip: 'Counting up works great for numbers near hundreds, like 600 − 397.' });

add('3', 'round',
  { title: 'Estimate to check your answer', re: 'estimate|reasonable|about', emoji: '✅',
    hook: 'Before you trust an answer, round the numbers and do the easy math in your head. If the answer is far off, check again!',
    pic: ['389 + 214 = 603?', '↳ estimate: 400 + 200 = 600', '↳ 603 is close to 600, so it is reasonable'], cap: 'Round, compute, compare.',
    steps: ['Round each number to the nearest ten or hundred.', 'Add or subtract the rounded numbers in your head.', 'Compare your estimate to the exact answer.', 'If they are far apart, look for a mistake.'],
    watch: [{ q: 'Sam says 512 − 198 = 414. Is that reasonable?', steps: ['Round: 512 is about 500, 198 is about 200.', 'Estimate: 500 − 200 = 300.', '414 is far from 300, so something is wrong.', 'The real answer is 314.'], a: 'No, it should be about 300 (it is 314).', careful: 'An estimate is not the answer. It only tells you if your answer is in the right neighborhood.' },
      { title: 'choose an estimate', q: 'Which is the best estimate for 49 × 3?', steps: ['Round 49 to 50.', '50 × 3 = 150.', 'The exact answer will be a little less (147).', 'Best estimate: 150.'], a: '150' }],
    ex: { q: 'Which is the best estimate of 297 + 405?', a: '700', why: 'Round: 297 is about 300 and 405 is about 400.\n300 + 400 = 700.\nThe exact sum, 702, is very close.\nWhy? Rounding to the nearest hundred makes quick mental math.' }, wrong: ['600', '800', '500'],
    tip: 'Ask yourself: "Is my answer about the size I expected?"' });

add('3', 'cmpf',
  { title: 'Comparing on a number line', re: 'number line|greater|less|compare', emoji: '📏',
    hook: 'On a number line, the fraction farther to the right is greater.',
    fig: { k: 'nline', den: 8, max: 1, pt: 3, lab: '3/8' }, cap: '3/8 is less than halfway. 3/4 (6/8) would be farther right, so 3/4 > 3/8.',
    steps: ['Draw two number lines from 0 to 1, the same length.', 'Split each into the denominator\'s equal parts.', 'Count the numerator\'s parts to place each fraction.', 'The one farther right is greater.'],
    watch: [{ q: 'Which is greater: 1/3 or 1/6?', steps: ['Thirds: 3 big parts. 1/3 is the first mark.', 'Sixths: 6 smaller parts. 1/6 is the first mark.', '1/3 is farther right than 1/6.', 'So 1/3 > 1/6.'], a: '1/3', careful: 'A bigger denominator means SMALLER pieces. 6 is bigger than 3, but 1/6 is smaller than 1/3.' },
      { title: 'same denominator', q: 'Which is greater: 4/6 or 5/6?', steps: ['Both are sixths: same size pieces.', '5 pieces is more than 4 pieces.', '5/6 is farther right on the line.', 'So 5/6 > 4/6.'], a: '5/6' }],
    ex: { q: 'Which is greater: 2/8 or 2/3?', a: '2/3', why: 'Both have 2 pieces.\nThirds are much bigger pieces than eighths.\n2/3 is farther right on the number line.\nWhy? Same number of pieces: bigger pieces make a bigger fraction.' }, wrong: ['2/8', 'They are equal', 'You cannot tell'],
    tip: 'Fractions must be parts of the same-size whole to compare.' });

add('5', 'div',
  { title: 'What to do with the remainder', re: 'buses|vans|tickets|pieces|full|left over|remainder|shared', emoji: '🚌',
    hook: 'A remainder can mean "round up," "drop it," "it is what is left," or "make it a fraction." The story decides.',
    pic: ['250 students, buses hold 48: 5 R10 → need 6 buses', '$100, tickets cost $15: 6 R10 → can buy 6 tickets', '7 pizzas shared by 4: 1 R3 → 1 3/4 pizzas each'], cap: 'Same math, different meaning.',
    steps: ['Divide and find the quotient and remainder.', 'Everyone must fit (buses, boxes)? Round up.', 'Only whole things count (tickets, full pieces)? Use the quotient.', 'Something can be cut (pizza, ribbon length)? Write the remainder as a fraction.'],
    watch: [{ q: '250 students ride buses that hold 48. How many buses?', steps: ['250 ÷ 48: 48 × 5 = 240, remainder 10.', '5 buses carry 240 students.', '10 students still need a seat.', 'So 6 buses are needed.'], a: '6 buses', careful: '5 R10 is not an answer about buses. Decide what the remainder means.' },
      { title: 'as a fraction', q: '7 pizzas are shared equally by 4 friends. How much does each get?', steps: ['7 ÷ 4 = 1 R3.', 'Each friend gets 1 whole pizza.', 'The 3 leftover pizzas are cut into fourths: 3/4 each.', 'Each gets 1 3/4 pizzas.'], a: '1 3/4 pizzas' }],
    ex: { q: 'A 160-inch ribbon is cut into 12-inch pieces. How many full pieces?', a: '13', why: '12 × 13 = 156, so 160 ÷ 12 = 13 R4.\nThe 4 inches left are not a full piece.\nSo there are 13 full pieces.\nWhy? "Full pieces" means use the quotient only.' }, wrong: ['14', '4', '13 1/3'],
    tip: 'Say the answer in a sentence ("6 buses"). If it sounds silly, recheck.' },
  { title: 'Dividing with a ratio table', re: 'Divide|÷', emoji: '📋',
    hook: 'Big division with a 2-digit divisor? Build a table of easy multiples (× 10, × 20, × 5, × 2) and add the ones you need.',
    pic: ['432 ÷ 16', '10 × 16 = 160   20 × 16 = 320', '5 × 16 = 80   2 × 16 = 32', '320 + 80 + 32 = 432 → 20 + 5 + 2 = 27'], cap: 'Pick rows that add up to 432; their multipliers add to the quotient.',
    steps: ['Write easy rows for the divisor 16: 10 × 16 = 160, 20 × 16 = 320, 5 × 16 = 80 and 2 × 16 = 32.', 'Choose rows whose products add up to the number you divide: 320 + 80 + 32 = 432.', 'Add the multipliers of those rows: 20 + 5 + 2 = 27. So 432 ÷ 16 = 27.', 'Anything left that is smaller than the divisor is the remainder. Here nothing is left.'],
    watch: [{ q: '432 ÷ 16 = ?', steps: ['20 × 16 = 320. Left: 432 − 320 = 112.', '5 × 16 = 80. Left: 112 − 80 = 32.', '2 × 16 = 32. Left: 0.', '20 + 5 + 2 = 27.'], a: '27', careful: 'Add the multipliers (20 + 5 + 2), not the products.' },
      { title: 'with a remainder', q: '500 ÷ 24 = ?', steps: ['20 × 24 = 480. Left: 20.', '20 is less than 24, so stop.', 'Quotient 20, remainder 20.', '500 ÷ 24 = 20 R20.'], a: '20 R20' }],
    ex: { q: '345 ÷ 15 = ?', a: '23', why: '20 × 15 = 300. Left: 45.\n3 × 15 = 45. Left: 0.\n20 + 3 = 23.\nWhy? The multipliers you used add up to the quotient.' }, wrong: ['21', '25', '33'],
    tip: 'Doubling and halving rows makes the table fast: 10 → 20 → 5.' });

add('5', 'multf',
  { title: 'Fraction × fraction with an area model', re: '\\d\\/\\d+ × \\d\\/\\d+|of the garden|of an acre', emoji: '🟨',
    hook: 'Shade 3/4 of a square one way and 2/3 of it the other way. The part shaded twice is 2/3 × 3/4.',
    pic: ['3 rows × 4 columns = 12 small boxes', 'shade 3 of 4 columns (3/4)', 'shade 2 of 3 rows (2/3)', 'shaded twice: 2 × 3 = 6 boxes → 6/12 = 1/2'], cap: 'Overlap ÷ total boxes = the product.',
    steps: ['Draw a square. Cut it into columns for one denominator and rows for the other.', 'Shade the first fraction\'s columns and the second fraction\'s rows.', 'Count the boxes shaded twice (top × top) out of all boxes (bottom × bottom).', 'Simplify if you can.'],
    watch: [{ q: '2/3 × 3/4 = ?', steps: ['Boxes: 3 rows × 4 columns = 12.', 'Shaded twice: 2 rows × 3 columns = 6.', '6/12.', 'Simplify: 6/12 = 1/2.'], a: '1/2', careful: 'Multiply top × top and bottom × bottom. Do not find a common denominator to multiply.' },
      { title: 'a half of a half', q: '1/2 × 1/2 = ?', steps: ['2 rows × 2 columns = 4 boxes.', 'Shaded twice: 1 box.', '1/4.', 'Half of a half is one fourth.'], a: '1/4' }],
    ex: { q: '3/5 × 1/2 = ?', a: '3/10', why: 'Top × top: 3 × 1 = 3.\nBottom × bottom: 5 × 2 = 10.\n3/5 × 1/2 = 3/10.\nWhy? The area model has 10 boxes and 3 are shaded twice.' }, wrong: ['4/7', '3/7', '4/10'],
    tip: 'The answer is smaller than both fractions when both are less than 1.' });

add('5', 'addf',
  { title: 'Using LCM and GCF', re: 'simplest|simplify|\\d\\/\\d+ [+−] \\d\\/\\d+', emoji: '🧮',
    hook: 'The least common multiple (LCM) gives the smallest common denominator. The greatest common factor (GCF) simplifies the answer in one step.',
    pic: ['1/6 + 3/8: LCM of 6 and 8 = 24', '↳ 4/24 + 9/24 = 13/24', 'Simplify 12/18: GCF of 12 and 18 = 6', '↳ 12 ÷ 6 / 18 ÷ 6 = 2/3'], cap: 'LCM to add, GCF to simplify.',
    steps: ['LCM: list multiples of each denominator and find the smallest they share.', 'Rename both fractions with the LCM and add or subtract.', 'GCF: find the biggest number that divides the top and bottom.', 'Divide top and bottom by the GCF to simplify.'],
    watch: [{ q: '1/6 + 3/8 = ?', steps: ['Multiples of 6: 6, 12, 18, 24. Of 8: 8, 16, 24.', 'LCM = 24.', '1/6 = 4/24 and 3/8 = 9/24.', '4/24 + 9/24 = 13/24.'], a: '13/24', careful: '6 × 8 = 48 also works, but then you must simplify at the end. The LCM saves a step.' },
      { title: 'simplify', q: 'Write 12/18 in simplest form.', steps: ['Factors of 12: 1, 2, 3, 4, 6, 12.', 'Factors of 18: 1, 2, 3, 6, 9, 18.', 'GCF = 6.', '12 ÷ 6 = 2 and 18 ÷ 6 = 3, so 2/3.'], a: '2/3' }],
    ex: { q: 'Write 16/24 in simplest form.', a: '2/3', why: 'Find the GCF of 16 and 24: it is 8.\n16 ÷ 8 = 2 and 24 ÷ 8 = 3.\nSo 16/24 = 2/3.\nWhy? Dividing by the GCF simplifies in one step.' }, wrong: ['4/6', '8/12', '3/4'],
    tip: 'If you divided by a small factor, check again: maybe it can be simplified more.' });

add('5', 'pv',
  { title: 'Thousandths', re: 'thousandths|\\d\\.\\d\\d\\d', emoji: '🔬',
    hook: 'Thousandths are tiny: split a hundredth into 10 more pieces. 0.347 = 3 tenths + 4 hundredths + 7 thousandths.',
    pic: ['0.347', '↳ 3 tenths = 0.3', '↳ 4 hundredths = 0.04', '↳ 7 thousandths = 0.007'], cap: 'Three places after the point.',
    steps: ['Name the places after the point: tenths, hundredths, thousandths.', 'Each place is 10 times smaller than the one to its left.', 'To compare, line up the points and add zeros so every number has 3 places.', 'Compare digits from left to right.'],
    watch: [{ q: 'Which is greater: 0.5 or 0.457?', steps: ['Add zeros: 0.500 and 0.457.', 'Compare tenths: 5 > 4.', 'So 0.500 > 0.457.', '0.5 is greater.'], a: '0.5', careful: 'More digits does not mean bigger. 0.457 has more digits but is smaller than 0.5.' },
      { title: 'expanded form', q: 'Write 2.086 in expanded form.', steps: ['2 ones = 2.', '0 tenths = 0.', '8 hundredths = 0.08, 6 thousandths = 0.006.', '2 + 0.08 + 0.006.'], a: '2 + 0.08 + 0.006' }],
    ex: { q: 'Which is the greatest: 0.08, 0.6, 0.065 or 0.59?', a: '0.6', why: 'Write each with 3 places: 0.080, 0.600, 0.065, 0.590.\nCompare tenths: 6 is the biggest.\nSo 0.6 is the greatest.\nWhy? The tenths place is worth the most after the point.' }, wrong: ['0.59', '0.065', '0.08'],
    tip: 'Money helps: 0.6 is like 60 cents; 0.59 is 59 cents.' });

add('5', 'mult',
  { title: 'Partial products and the standard algorithm', re: 'Multiply|× \\d\\d', emoji: '🔢',
    hook: 'The standard algorithm is partial products written in a shortcut. See them side by side and it makes sense.',
    pic: ['   37', '×  48', '  296   ← 37 × 8', '+1480   ← 37 × 40', ' 1776'], mono: true, cap: 'Each row is a partial product.',
    steps: ['Multiply the top number by the ones digit of the bottom number: 37 × 8 = 296.', 'Multiply by the tens digit. Write a 0 first, because the 4 is really 40: 37 × 40 = 1,480.', 'Add the rows: 296 + 1,480 = 1,776.', 'Estimate to check: 37 × 48 is about 40 × 50 = 2,000, and 1,776 is close.'],
    watch: [{ q: '37 × 48 = ?', steps: ['37 × 8 = 296.', '37 × 40 = 1,480 (write the 0, then 37 × 4).', '296 + 1,480 = 1,776.', 'Estimate: 40 × 50 = 2,000. Close enough. ✓'], a: '1,776', careful: 'Forgetting the 0 in the second row is the most common mistake: 37 × 4 = 148 must be 1,480.' },
      { title: '3-digit × 2-digit', q: '123 × 24 = ?', steps: ['123 × 4 = 492.', '123 × 20 = 2,460.', '492 + 2,460 = 2,952.', 'Estimate: 120 × 25 = 3,000. ✓'], a: '2,952' }],
    ex: { q: '54 × 23 = ?', a: '1,242', why: '54 × 3 = 162.\n54 × 20 = 1,080.\n162 + 1,080 = 1,242.\nWhy? Each row multiplies by one place of 23, and the rows add up.' }, wrong: ['270', '1,142', '1,342'],
    tip: 'Write the placeholder 0 in a different color so you never forget it.' });
}
