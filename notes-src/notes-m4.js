/* ===== Owl Notes: grade 4 math (2026-12-21) =====
   Nick: add Owl Notes to grades 3 and 4, thorough and rich. Coverage check before writing: the Florida B.E.S.T. grade 4
   benchmarks (our topic ids in topics.js), the Common Core grade 4 standards and the public unit lists of two widely used
   programs (Illustrative Mathematics grade 4, enVision grade 4). Three areas had no topic of their own and were added:
   adding and subtracting large numbers ('addsub', 4.NBT.B.4), multiplicative comparison ('compare', 4.OA.A.1-2,
   MA.4.AR.2.2 "times as many") and lines, shapes and symmetry ('shapes', 4.G.A.1-3). Lists used as a checklist only;
   all wording, examples and pictures are Owlmark's own. Written for 9- and 10-year-olds: short sentences, every step shown. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl, svg, T, SUN } = K;
const NOTES = window.OWL_NOTES = window.OWL_NOTES || {}; const N = NOTES['4'] = {};
// stacked fraction bars: rows [[parts, shaded, label]]
const fbars = (rows, w = 220) => svg(rows.length * 40 + 6, rows.map(([n, k, lab], r) => Array.from({ length: n }, (_, i) => `<rect x="${24 + i * w / n}" y="${8 + r * 40}" width="${w / n}" height="28" fill="${SUN}" fill-opacity="${i < k ? '.85' : '.08'}" stroke-width="1.3"/>`).join('') + (lab ? T(24 + w + 34, 27 + r * 40, lab, 'font-weight="700" font-size="12"') : '')).join(''));
// groups of fraction bars, side by side: g groups, each n parts with k shaded
const fgroups = (g, n, k, lab) => { const gw = Math.min(90, (290 - (g - 1) * 10) / g); let s = '';
  for (let j = 0; j < g; j++) for (let i = 0; i < n; i++) s += `<rect x="${(320 - g * gw - (g - 1) * 10) / 2 + j * (gw + 10) + i * gw / n}" y="10" width="${gw / n}" height="30" fill="${SUN}" fill-opacity="${i < k ? '.85' : '.08'}" stroke-width="1.2"/>`;
  return svg(72, s + T(160, 62, lab, 'font-weight="700"')); };
// timeline: marks [[x, label]], jumps [[x1, x2, label]]
const tline = (marks, jumps) => { let s = `<line x1="14" y1="70" x2="306" y2="70" stroke-width="1.5"/>`;
  marks.forEach(([x, l]) => { s += `<line x1="${x}" y1="64" x2="${x}" y2="76" stroke-width="1.5"/>` + T(x, 92, l, 'font-weight="700" font-size="10.5"'); });
  jumps.forEach(([a, b, l]) => { s += `<path d="M${a} 64 Q${(a + b) / 2} ${Math.max(18, 64 - (b - a) * .45)} ${b} 64" fill="none" stroke="${SUN}" stroke-width="2.5"/>` + T((a + b) / 2, Math.max(16, 60 - (b - a) * .25), l, 'font-weight="700" font-size="10.5"'); });
  return svg(100, s); };

N.pv = { name: 'Place value to a million',
  big: 'In grade 3 you worked with numbers in the thousands. Now the numbers go up to a million, and the same rule still works. Every digit has a value that depends on its place. Each place is worth 10 times the place to its right. In 352,617 the 5 is worth 50,000, but the 6 is worth only 600.',
  words: [['Digit', 'One of the symbols 0 to 9.'], ['Period', 'A group of three places. Commas separate the thousands period from the ones period.'], ['Standard form', 'The number written with digits: 352,617.'], ['Expanded form', 'The number written as a sum of place values: 300,000 + 50,000 + 2,000 + 600 + 10 + 7.'], ['Word form', 'The number in words: three hundred fifty-two thousand, six hundred seventeen.']],
  rules: ['Read the thousands period first, say "thousand" at the comma, then read the last three digits.', 'A digit is worth 10 times as much as the same digit one place to its right: 700 is 10 times 70.', 'A zero holds a place. In 405,030 there are no ten thousands, no hundreds and no ones.', 'Adding 10,000 changes the ten thousands digit (and may regroup into the hundred thousands).'],
  pic: tbl(['100,000s', '10,000s', '1,000s', '100s', '10s', '1s'], [['3', '5', '2', '6', '1', '7'], ['300,000', '50,000', '2,000', '600', '10', '7']]), cap: '352,617 = 300,000 + 50,000 + 2,000 + 600 + 10 + 7. Each place is 10 times the place to its right.',
  ex: { q: 'Write 352,617 in expanded form and in word form.', steps: ['Find the value of each digit using the chart: 3 hundred thousands = 300,000, 5 ten thousands = 50,000, 2 thousands = 2,000, 6 hundreds = 600, 1 ten = 10, 7 ones = 7.', 'Expanded form: 300,000 + 50,000 + 2,000 + 600 + 10 + 7.', 'Word form: read the first period, "three hundred fifty-two", and say "thousand" at the comma.', 'Then read the last three digits: "six hundred seventeen".'], a: 'Expanded form: 300,000 + 50,000 + 2,000 + 600 + 10 + 7. Word form: three hundred fifty-two thousand, six hundred seventeen.' },
  ex2: { q: 'In 444,444, how many times greater is the 4 in the ten thousands place than the 4 in the thousands place? Then find the number that is 10,000 more than 395,200.', steps: ['The 4 in the ten thousands place is worth 40,000.', 'The 4 in the thousands place is worth 4,000.', '40,000 ÷ 4,000 = 10, so it is 10 times greater.', 'For 395,200 + 10,000: the ten thousands digit is 9. Adding 1 more ten thousand makes 10 ten thousands.', 'Regroup: 10 ten thousands = 1 hundred thousand. 3 hundred thousands become 4, and the ten thousands digit becomes 0.', '395,200 + 10,000 = 405,200.'], a: 'The first 4 is worth 10 times as much. The number is 405,200.' },
  watch: 'Do not forget a zero that holds a place. "Seventy thousand, five" is 70,005. It is not 7,005 and it is not 70,5.',
  tip: 'Moving one place to the left = times 10. Moving one place to the right = divide by 10.',
  life: 'You read big numbers when you see a city\'s population, the cost of a house or how many people fill a stadium.',
  test: 'You may need to match standard form, expanded form and word form. You may also compare the value of the same digit in two places ("10 times as much").',
  links: ['round', 'addsub', 'mult'],
  quick: [['What is the value of the 8 in 584,203?', '80,000'], ['Write 600,000 + 4,000 + 30 + 9 in standard form.', '604,039'], ['Write "seventy thousand, five" with digits.', '70,005'], ['How much is 10 times 300?', '3,000'], ['Challenge: Use the digits 5, 0, 3, 8, 1, 7 once each. Make the greatest and the least 6-digit numbers.', 'Greatest 875,310; least 103,578']] };

N.round = { name: 'Comparing and rounding',
  big: 'To compare big numbers, line up the places and compare the digits, starting from the left. To round, find the place you are rounding to. Then look at the digit just to its right. If that digit is 5 or more, round up. If it is 4 or less, the rounding digit stays the same.',
  words: [['Compare', 'Decide which number is greater (>), less (<) or if they are equal (=).'], ['Round', 'Change a number to a nearby, easier number, like the nearest thousand.'], ['Halfway', 'The point exactly in the middle: halfway between 46,000 and 47,000 is 46,500.']],
  rules: ['More digits (no zeros in front) means a greater whole number: 100,000 > 99,999.', 'Same number of digits: compare place by place from the left. The first place that is different decides.', 'Rounding: underline the rounding place, circle the digit to its right. 5 to 9: add 1 to the underlined digit. 0 to 4: keep it. All places after it become 0.', 'A number exactly halfway rounds up.'],
  pic: svg(96, (() => { const x = v => 40 + (v - 46000) / 1000 * 240; let s = `<line x1="28" y1="56" x2="292" y2="56" stroke-width="1.5"/>`;
    for (let v = 46000; v <= 47000; v += 100) s += `<line x1="${x(v)}" y1="${v % 500 ? 51 : 46}" x2="${x(v)}" y2="${v % 500 ? 61 : 66}" stroke-width="${v % 500 ? 1 : 1.6}"/>`;
    [[46000, '46,000'], [46500, '46,500 halfway'], [47000, '47,000']].forEach(([v, l]) => { s += T(x(v), 82, l, 'font-weight="700" font-size="10.5"'); });
    return s + `<circle cx="${x(46382)}" cy="56" r="6" fill="${SUN}"/>` + T(x(46382), 42, '46,382', 'font-weight="700"') + `<path d="M${x(46382) - 26} 38 h-44 m6 -5 l-6 5 l6 5" fill="none" stroke-width="1.5"/>`; })()), cap: '46,382 is before the halfway point 46,500, so it rounds down to 46,000.',
  ex: { q: 'Round 638,472 to the nearest ten thousand.', steps: ['Find the ten thousands place: 638,472. The digit is 3 (worth 30,000).', 'Look at the digit to its right, in the thousands place: 8.', '8 is 5 or more, so round up: the 3 becomes 4.', 'Change every place after it to 0: 640,000.', 'Check: 638,472 is between 630,000 and 640,000 and past the halfway point 635,000, so 640,000 makes sense.'], a: '640,000' },
  ex2: { q: 'Order these from least to greatest: 305,920; 350,290; 305,092.', steps: ['All three have 6 digits, so compare from the left.', 'Hundred thousands: all 3. Ten thousands: 0, 5, 0. So 350,290 is the greatest.', 'Compare 305,920 and 305,092. Thousands: both 5. Hundreds: 9 and 0.', '0 hundreds is less than 9 hundreds, so 305,092 < 305,920.', 'Order: 305,092; 305,920; 350,290.'], a: '305,092 < 305,920 < 350,290' },
  watch: 'Change the rounding digit, not the digit you look at. Then turn every digit after it into a zero. 5,649 to the nearest hundred is 5,600, not 5,650.',
  tip: 'Five or more, let it soar. Four or less, let it rest.',
  life: 'News reports round big numbers ("about 46,000 fans"). Shoppers compare prices and amounts.',
  test: 'Questions may ask for the rounded number or for a number that rounds to a given value. Some ask which comparison (<, >, =) is true.',
  links: ['pv', 'est', 'addsub'],
  quick: [['Compare: 72,401 ___ 72,410', '<'], ['Round 5,649 to the nearest hundred.', '5,600'], ['Round 284,515 to the nearest thousand.', '285,000'], ['Round 97,600 to the nearest thousand.', '98,000'], ['Challenge: A whole number rounds to 40,000 when rounded to the nearest ten thousand. What are the least and greatest it could be?', 'Least 35,000; greatest 44,999']] };

N.addsub = { name: 'Adding and subtracting large numbers',
  big: 'Line up the places and start with the ones. Then work to the left, one place at a time. When a place adds up to 10 or more, regroup 10 of them into the next place. When you do not have enough to subtract, borrow 1 from the next place to the left.',
  words: [['Sum', 'The answer to an addition.'], ['Difference', 'The answer to a subtraction.'], ['Regroup', 'Trade 10 of one place for 1 of the next place (or 1 for 10 going the other way).'], ['Inverse operations', 'Addition and subtraction undo each other, so you can check one with the other.']],
  rules: ['Write the numbers so the ones line up, then the tens, and so on.', 'Add or subtract one place at a time, starting with the ones.', 'Subtracting across zeros: borrow from the first place that is not zero. 50,003 becomes 4 ten thousands, 9 thousands, 9 hundreds, 9 tens and 13 ones.', 'Check subtraction by adding: difference + the number you took away = the number you started with.'],
  pic: tbl(['', '10,000s', '1,000s', '100s', '10s', '1s'], [['50,003', '5', '0', '0', '0', '3'], ['Regrouped', '4', '9', '9', '9', '13'], ['− 27,468', '2', '7', '4', '6', '8'], ['Difference', '2', '2', '5', '3', '5']]), cap: '50,003 − 27,468: regroup across the zeros first, then subtract each place. Answer 22,535.',
  ex: { q: 'Add 47,856 + 28,379.', steps: ['Ones: 6 + 9 = 15. Write 5, regroup 1 ten.', 'Tens: 5 + 7 + 1 = 13. Write 3, regroup 1 hundred.', 'Hundreds: 8 + 3 + 1 = 12. Write 2, regroup 1 thousand.', 'Thousands: 7 + 8 + 1 = 16. Write 6, regroup 1 ten thousand.', 'Ten thousands: 4 + 2 + 1 = 7.', 'Estimate to check: 48,000 + 28,000 = 76,000. 76,235 is close. ✓'], a: '76,235' },
  ex2: { q: 'A stadium has 62,500 seats. 48,736 tickets were sold. How many seats are empty?', steps: ['"How many are empty" means find the difference: 62,500 − 48,736.', 'Ones: 0 − 6 cannot be done. The tens place is also 0, so borrow from the hundreds. 5 hundreds become 4 hundreds and 10 tens. Then 10 tens become 9 tens and 10 ones.', 'Ones: 10 − 6 = 4. Tens: 9 − 3 = 6. Hundreds: 4 − 7 cannot be done, so borrow 1 thousand: 14 − 7 = 7.', 'Thousands: 1 − 8 cannot be done, so borrow 1 ten thousand: 11 − 8 = 3. Ten thousands: 5 − 4 = 1.', 'Difference: 13,764.', 'Check by adding: 48,736 + 13,764 = 62,500. ✓'], a: '13,764 empty seats' },
  watch: 'Do not just subtract the smaller digit from the bigger one in every place. In 62,500 − 48,736, the ones are 0 − 6, so you must borrow. You cannot write 6 − 0 = 6.',
  tip: 'Borrowing across zeros: the zeros turn into 9s and the last place gets 10 more.',
  life: 'You subtract large numbers to find how many more points, people or dollars one amount has than another. Comparing the populations of two cities is one example.',
  test: 'Questions often have two steps: add, then subtract. Check which answer the question wants. Use an estimate to throw out choices that make no sense.',
  links: ['pv', 'est', 'multi'],
  quick: [['3,456 + 2,789 = ?', '6,245'], ['9,000 − 3,672 = ?', '5,328'], ['125,400 + 74,600 = ?', '200,000'], ['60,512 − 8,309 = ?', '52,203'], ['Challenge: A library had 18,450 books. It gave away 2,975 and then bought 4,380. How many books does it have now?', '19,855']] };

N.est = { name: 'Estimating',
  big: 'An estimate is a close answer that you can find quickly in your head. Round the numbers to easy ones, then do the math. Estimates help you plan. They also help you check whether an exact answer makes sense.',
  words: [['Estimate', 'A number close to the exact answer.'], ['Compatible numbers', 'Numbers that are easy to work with together, like 360 and 6.'], ['Reasonable', 'Makes sense; close to what you expected.']],
  rules: ['Round each number, then add, subtract, multiply or divide the rounded numbers.', 'Rounding to a smaller place (hundreds instead of thousands) usually gives a closer estimate.', 'For division, change the first number to one the divisor goes into evenly: 358 ÷ 6 is about 360 ÷ 6 = 60.', 'If the exact answer is far from your estimate, check your work.'],
  pic: tbl(['Problem', 'Rounded', 'Estimate', 'Exact'], [['4,872 + 3,119', '5,000 + 3,000', '8,000', '7,991'], ['68 × 4', '70 × 4', '280', '272'], ['31 × 52', '30 × 50', '1,500', '1,612'], ['358 ÷ 6', '360 ÷ 6', '60', 'about 59']]), cap: 'Round, then do easy math. The estimate lands close to the exact answer.',
  ex: { q: 'Estimate 6,812 − 2,395 two ways: to the nearest thousand and to the nearest hundred. Which is closer to the exact answer, 4,417?', steps: ['Nearest thousand: 6,812 → 7,000 and 2,395 → 2,000. 7,000 − 2,000 = 5,000.', 'Nearest hundred: 6,812 → 6,800 and 2,395 → 2,400. 6,800 − 2,400 = 4,400.', 'Compare with 4,417: 4,400 is only 17 away. 5,000 is 583 away.', 'Rounding to the hundreds gave the closer estimate.'], a: '5,000 and 4,400; the hundreds estimate is closer' },
  ex2: { q: 'Lena says 487 × 6 = 2,322. Use an estimate to decide if her answer is reasonable. Then find the exact answer.', steps: ['Round 487 to 500. 500 × 6 = 3,000.', 'Her answer, 2,322, is about 700 less than 3,000. That is too far away, so it is not reasonable.', 'Exact: 6 × 7 = 42, write 2, regroup 4 tens. 6 × 8 = 48, plus 4 = 52 tens, write 2, regroup 5 hundreds. 6 × 4 = 24, plus 5 = 29 hundreds.', '487 × 6 = 2,922. That is close to 3,000. ✓'], a: 'Not reasonable; 2,922' },
  watch: 'Do not give an estimate when the question asks for an exact answer. Read the question. The words "about" or "estimate" tell you to round. If you do not see them, find the exact answer.',
  tip: 'Round, compute, compare: if the answer is far from the estimate, look again.',
  life: 'You estimate at the store to check that you have enough money. You also estimate to plan how many snacks to buy or how long a trip will take.',
  test: 'Questions may ask which expression gives the best estimate, or whether an answer is reasonable. Some ask if an estimate is too high or too low.',
  links: ['round', 'mult', 'div'],
  quick: [['Estimate 398 + 512.', 'About 900'], ['Estimate 6,190 − 2,870 to the nearest thousand.', '6,000 − 3,000 = 3,000'], ['Estimate 49 × 21.', '50 × 20 = 1,000'], ['Use compatible numbers to estimate 243 ÷ 6.', '240 ÷ 6 = 40'], ['Challenge: A school needs 1,215 chairs. It has 9 rooms with 128 chairs each. Is that enough? Use an estimate, then check.', 'No. About 9 × 130 = 1,170; exactly 9 × 128 = 1,152, which is less than 1,215']] };

N.facts = { name: 'Multiplication and division facts to 12',
  big: 'When you know your facts up to 12 × 12, every bigger problem goes faster. If you forget a fact, do not guess. Build it from a fact you know: tens, doubles, fives and nines.',
  words: [['Fact family', 'Related facts with the same three numbers: 7 × 12 = 84, 12 × 7 = 84, 84 ÷ 7 = 12, 84 ÷ 12 = 7.'], ['Square number', 'A number times itself: 6 × 6 = 36.'], ['Distributive property', 'Break one factor into parts, multiply each part, and add: 12 × 7 = 10 × 7 + 2 × 7.']],
  rules: ['×11 with a 1-digit number: write the digit twice (11 × 8 = 88).', '×12: multiply by 10, then add 2 groups more (12 × 7 = 70 + 14 = 84).', '×9: multiply by 10, then take away one group (9 × 7 = 70 − 7 = 63).', '×6: double the ×3 fact (6 × 8 = 2 × 24 = 48).', 'To divide, think of the missing factor: 84 ÷ 7 = ? means 7 × ? = 84.'],
  pic: tbl(['Fact', 'Strategy', 'Think'], [['12 × 7', '×10, then add 2 more groups', '70 + 14 = 84'], ['11 × 8', 'write the digit twice', '88'], ['9 × 7', '×10, then take away one group', '70 − 7 = 63'], ['6 × 8', 'double 3 × 8', '24 + 24 = 48'], ['84 ÷ 7', 'think 7 × ? = 84', '7 × 12 = 84, so 12']]), cap: 'Build hard facts from easy ones.',
  ex: { q: 'Find 12 × 8.', steps: ['Break 12 into 10 + 2.', '10 × 8 = 80.', '2 × 8 = 16.', 'Add: 80 + 16 = 96.'], a: '96' },
  ex2: { q: 'Find 108 ÷ 9. Then write the whole fact family.', steps: ['Think: 9 × ? = 108.', '9 × 10 = 90. That leaves 108 − 90 = 18.', '18 is 9 × 2, so 2 more nines.', '10 + 2 = 12 nines. So 108 ÷ 9 = 12.', 'Fact family: 9 × 12 = 108, 12 × 9 = 108, 108 ÷ 9 = 12, 108 ÷ 12 = 9.'], a: '12' },
  watch: 'Some facts look alike and are easy to mix up, like 6 × 7 = 42 and 6 × 8 = 48. Check with a strategy: 6 × 8 is 6 × 4 doubled, and 24 + 24 = 48.',
  tip: 'Square numbers are anchors: 6 × 6 = 36, 7 × 7 = 49, 8 × 8 = 64. Then 7 × 8 is one more 7 than 7 × 7: 49 + 7 = 56.',
  life: 'You see 12s everywhere. Eggs come in 12s, a year has 12 months and a clock counts hours in 12s.',
  test: 'Many grade 4 problems need a fact as one of the steps. When your facts are fast, you have more time for the hard parts.',
  links: ['mult', 'div', 'factors'],
  quick: [['11 × 7 = ?', '77'], ['12 × 6 = ?', '72'], ['132 ÷ 11 = ?', '12'], ['8 × 9 = ?', '72'], ['Challenge: 4 × ? = 6 × 8. What is the missing number?', '12 (6 × 8 = 48 and 48 ÷ 4 = 12)']] };

N.mult = { name: 'Multi-digit multiplication',
  big: 'You can multiply big numbers by breaking them into place-value parts. Multiply each part, then add the answers. Those answers are called partial products. An area model shows the parts as a picture. The standard method writes the same parts in a shorter way.',
  words: [['Partial products', 'The smaller answers you add together: 200 + 80 + 30 + 12.'], ['Area model', 'A rectangle split into parts by place value, with a product in each part.'], ['Standard algorithm', 'The step-by-step written method that regroups as you go.']],
  rules: ['Split each factor by place value: 23 = 20 + 3 and 14 = 10 + 4.', 'Multiply every part of one factor by every part of the other, then add.', 'For × tens, multiply by the digit and put a 0 in the ones place first: 136 × 20 = 136 × 2 × 10 = 2,720.', 'Estimate first so you know about how big the answer should be.'],
  pic: svg(150, (() => { let s = '';
    const xs = [70, 230, 290], ys = [24, 104, 136]; const parts = [['200', '30'], ['80', '12']];
    s += `<rect x="70" y="24" width="160" height="80" fill="${SUN}" fill-opacity=".55" stroke-width="1.4"/><rect x="230" y="24" width="60" height="80" fill="${SUN}" fill-opacity=".25" stroke-width="1.4"/><rect x="70" y="104" width="160" height="32" fill="${SUN}" fill-opacity=".25" stroke-width="1.4"/><rect x="230" y="104" width="60" height="32" fill="${SUN}" fill-opacity=".1" stroke-width="1.4"/>`;
    s += T(150, 16, '20', 'font-weight="700"') + T(260, 16, '3', 'font-weight="700"') + T(56, 68, '10', 'font-weight="700"') + T(56, 124, '4', 'font-weight="700"');
    s += T(150, 69, '20 × 10 = 200', 'font-weight="700"') + T(260, 69, '3 × 10', 'font-size="10"') + T(260, 82, '= 30', 'font-size="10" font-weight="700"') + T(150, 125, '20 × 4 = 80', 'font-weight="700"') + T(260, 125, '3 × 4 = 12', 'font-size="9.5" font-weight="700"');
    void xs; void ys; void parts; return s + T(160, 148, '23 × 14 = 200 + 30 + 80 + 12 = 322', 'font-weight="700"'); })()), cap: 'An area model for 23 × 14. Each box is one partial product.',
  ex: { q: 'Find 23 × 14 using partial products.', steps: ['Split: 23 = 20 + 3 and 14 = 10 + 4.', '20 × 10 = 200.', '3 × 10 = 30.', '20 × 4 = 80.', '3 × 4 = 12.', 'Add the partial products: 200 + 30 + 80 + 12 = 322.'], a: '322' },
  ex2: { q: 'A theater has 136 rows with 24 seats in each row. How many seats are there?', steps: ['Equal rows means multiply: 136 × 24.', 'Multiply by the 4 ones: 136 × 4. 6 × 4 = 24 (write 4, regroup 2). 3 × 4 = 12, + 2 = 14 (write 4, regroup 1). 1 × 4 = 4, + 1 = 5. So 544.', 'Multiply by the 2 tens: 136 × 20 = 2,720 (write a 0, then 136 × 2 = 272).', 'Add the two rows: 544 + 2,720 = 3,264.', 'Check with an estimate: 130 × 25 = 3,250, which is close. ✓'], a: '3,264 seats' },
  watch: 'Remember that the 2 in 24 means 2 tens. In 136 × 24, the second row is not 136 × 2 = 272. It is 136 × 20 = 2,720.',
  tip: 'Every part times every part. In 23 × 14 there are 2 × 2 = 4 partial products.',
  life: 'You multiply big numbers to count the seats in a theater or to find the cost of 24 tickets. You can even find how many hours are in 15 days.',
  test: 'Questions may show an area model with a missing part, or ask which expression matches a model. FAST grade 4 goes up to 3 digits × 2 digits.',
  links: ['facts', 'est', 'multi'],
  quick: [['4 × 327 = ?', '1,308'], ['30 × 60 = ?', '1,800'], ['15 × 12 = ?', '180'], ['2,045 × 3 = ?', '6,135'], ['Challenge: A box holds 48 crayons. A school orders 125 boxes and gives 3,000 crayons to classes. How many are left?', '3,000 (48 × 125 = 6,000)']] };

N.div = { name: 'Division with remainders',
  big: 'Division splits a total into equal groups. Sometimes the total does not split evenly. The amount left over is called the remainder. To divide big numbers, you can take away easy chunks (partial quotients). You can also use long division, one place at a time.',
  words: [['Dividend', 'The number being divided (the total).'], ['Divisor', 'The number you divide by.'], ['Quotient', 'The answer to a division.'], ['Remainder', 'What is left over. It must be less than the divisor.']],
  rules: ['Long division steps: divide, multiply, subtract, bring down. Repeat.', 'The remainder must be smaller than the divisor. If not, you can fit one more group.', 'Check: (quotient × divisor) + remainder = dividend.', 'A remainder can also be written as a fraction of the divisor: 25 ÷ 4 = 6 R1 = 6 1⁄4.'],
  pic: tbl(['Take away', 'Left', 'Groups of 4'], [['857 − 800 (4 × 200)', '57', '200'], ['57 − 40 (4 × 10)', '17', '10'], ['17 − 16 (4 × 4)', '1', '4'], ['Total', 'remainder 1', '214']]), cap: '857 ÷ 4 with partial quotients: take away easy groups of 4, then add the groups. 214 R1.',
  ex: { q: 'Find 96 ÷ 4 with long division.', steps: ['Divide the tens: 9 ÷ 4 = 2. Write 2 in the tens place.', 'Multiply: 2 × 4 = 8. Subtract: 9 − 8 = 1.', 'Bring down the 6 to make 16.', 'Divide the ones: 16 ÷ 4 = 4. Write 4 in the ones place.', 'Check: 24 × 4 = 96. ✓'], a: '24' },
  ex2: { q: 'A factory packs 2,519 cards, 7 to a pack. How many full packs are there, and how many cards are left over?', steps: ['Full packs of 7 means divide: 2,519 ÷ 7.', '2 thousands cannot make a group of 7, so start with 25 hundreds: 25 ÷ 7 = 3, since 3 × 7 = 21. 25 − 21 = 4.', 'Bring down the 1: 41 tens. 41 ÷ 7 = 5, since 5 × 7 = 35. 41 − 35 = 6.', 'Bring down the 9: 69 ones. 69 ÷ 7 = 9, since 9 × 7 = 63. 69 − 63 = 6.', 'Quotient 359, remainder 6.', 'Check: 359 × 7 = 2,513, and 2,513 + 6 = 2,519. ✓'], a: '359 full packs, 6 cards left over' },
  watch: 'Do not skip a zero in the quotient. In 824 ÷ 4, the 2 tens cannot make a group of 4, so write 0 in the tens place. The answer is 206, not 26.',
  tip: 'Dad, Mom, Sister, Brother: Divide, Multiply, Subtract, Bring down. Then check: (quotient × divisor) + remainder.',
  life: 'You divide to pack things into boxes, to share money equally and to split a class into teams.',
  test: 'FAST grade 4 divides up to 4 digits by 1 digit. Questions often ask what the remainder means in the story.',
  links: ['facts', 'multi', 'eq'],
  quick: [['84 ÷ 4 = ?', '21'], ['75 ÷ 6 = ?', '12 R3'], ['600 ÷ 5 = ?', '120'], ['4,236 ÷ 4 = ?', '1,059'], ['Challenge: A number divided by 5 gives 24 R3. What is the number?', '123 (5 × 24 + 3)']] };

N.compare = { name: 'Times as many (comparing with multiplication)',
  big: '"Times as many" compares two amounts with multiplication. Suppose Ben has 4 times as many cards as Ana. Then Ben\'s amount is 4 copies of Ana\'s amount. "More than" is different. It compares with addition or subtraction.',
  words: [['Times as many', 'A multiplication comparison: 24 is 4 times as many as 6.'], ['More than', 'An addition comparison: 24 is 18 more than 6.'], ['Bar model', 'A drawing with equal bars that shows the comparison.']],
  rules: ['Bigger amount = how many times × smaller amount.', 'To find the smaller amount, divide: smaller = bigger ÷ times.', 'To find "how many times", divide: times = bigger ÷ smaller.', 'If the question asks "how many more", subtract after you find both amounts.'],
  pic: svg(96, `<text x="10" y="28" stroke="none" font-weight="700">Ana</text><rect x="52" y="12" width="56" height="24" fill="${SUN}" fill-opacity=".85" stroke-width="1.3"/>` + T(80, 29, '6', 'font-weight="700"') + `<text x="10" y="70" stroke="none" font-weight="700">Ben</text>` + [0, 1, 2, 3].map(i => `<rect x="${52 + i * 56}" y="54" width="56" height="24" fill="${SUN}" fill-opacity=".45" stroke-width="1.3"/>` + T(80 + i * 56, 71, '6', 'font-weight="700"')).join('') + T(290, 71, '= 24', 'font-weight="700"') + T(190, 92, '4 times as many: 4 × 6 = 24', 'font-size="10"')), cap: 'Ben has 4 times as many as Ana. Ben\'s bar is 4 copies of Ana\'s bar.',
  ex: { q: 'Ben has 4 times as many cards as Ana. Ana has 6 cards. How many cards does Ben have?', steps: ['Ana is the smaller amount: 6.', '"4 times as many" means 4 copies of Ana\'s 6.', 'Equation: b = 4 × 6.', 'b = 24.'], a: '24 cards' },
  ex2: { q: 'A giraffe is 18 feet tall. That is 3 times as tall as a man. How tall is the man? How much taller is the giraffe?', steps: ['The giraffe is the bigger amount: 18 = 3 × m.', 'To find the smaller amount, divide: m = 18 ÷ 3 = 6 feet.', '"How much taller" is a "more than" question, so subtract: 18 − 6 = 12 feet.', 'Check: 3 × 6 = 18. ✓'], a: 'The man is 6 feet; the giraffe is 12 feet taller.' },
  watch: 'Do not mix up "times as many" and "more than". 24 is 4 times as many as 6, but it is 18 more than 6.',
  tip: 'Times means copies. More means add on.',
  life: 'You compare this way with prices ("this bike costs 3 times as much"), the heights of animals or how far two friends ran.',
  test: 'You may need to pick the equation that matches a comparison, like 32 = 4 × 8. You may also solve a two-step "times as many" story.',
  links: ['mult', 'div', 'eq'],
  quick: [['What is 7 times as many as 8?', '56'], ['45 is 9 times as many as what number?', '5'], ['Write an equation: 32 is 4 times as many as 8.', '32 = 4 × 8'], ['A red ribbon is 12 inches. A blue ribbon is 3 times as long. How much longer is the blue ribbon?', '24 inches (36 − 12)'], ['Challenge: A dog weighs 6 times as much as a cat. Together they weigh 84 pounds. How much does the cat weigh?', '12 pounds (7 equal parts: 84 ÷ 7 = 12)']] };

N.multi = { name: 'Multi-step word problems and remainders',
  big: 'Some problems need more than one step. Plan your steps before you compute. When a division has a remainder, the story tells you what to do with it. You may round up, drop it, use it as the answer or share it as a fraction.',
  words: [['Multi-step', 'A problem that needs two or more operations.'], ['Interpret', 'Decide what an answer means in the story.'], ['Variable', 'A letter that stands for an unknown number, like n.']],
  rules: ['Read the question first: what does it ask for?', 'Write an equation for each step, with a letter for the unknown.', 'Round up when everyone or everything must fit (vans, boxes needed).', 'Drop the remainder when only full groups count (full bags).', 'Use the remainder when the question asks what is left over.'],
  pic: tbl(['30 ÷ 4 = 7 R2', 'What to do', 'Answer'], [['30 kids ride in cars of 4. How many cars?', 'Round up: the 2 extra kids need a car too', '8 cars'], ['30 cookies go in bags of 4. How many full bags?', 'Drop the remainder', '7 bags'], ['How many cookies are left over?', 'Use the remainder', '2 cookies'], ['30 inches of ribbon cut into 4 equal pieces', 'Share it as a fraction', '7 2⁄4 inches each']]), cap: 'One division, four different answers. The story decides.',
  ex: { q: '52 students are going on a trip. Each van holds 8 students. How many vans are needed?', steps: ['Equal groups of 8: divide 52 ÷ 8.', '8 × 6 = 48, and 52 − 48 = 4. So 52 ÷ 8 = 6 R4.', '6 vans carry 48 students. 4 students are still waiting.', 'Every student must ride, so round up: 7 vans.'], a: '7 vans' },
  ex2: { q: 'A baker makes 6 trays of 24 muffins. She packs them in boxes of 5. How many boxes can she fill, and how many muffins are left?', steps: ['Step 1, find all the muffins: 6 × 24 = 144.', 'Step 2, make boxes of 5: 144 ÷ 5.', '5 × 28 = 140, and 144 − 140 = 4. So 144 ÷ 5 = 28 R4.', 'Only full boxes count, so 28 boxes. The remainder, 4, is the muffins left.', 'Check: 28 × 5 + 4 = 144. ✓'], a: '28 full boxes, 4 muffins left' },
  watch: 'Do not write the remainder in your answer without thinking about the story. "6 R4 vans" makes no sense. You need 7 vans.',
  tip: 'Ask: Do the leftovers still need a group? Then round up.',
  life: 'You solve problems like these when you plan a field trip. How many cars do you need? How many packs of juice should you buy?',
  test: 'The answer choices often include every possible remainder answer (6, 7, 4, 6 R4). Read the question again to pick the one that makes sense.',
  links: ['div', 'eq', 'mult'],
  quick: [['45 kids sit at tables of 6. How many tables are needed?', '8'], ['26 apples go in bags of 4. How many full bags?', '6'], ['26 apples in bags of 4: how many apples are left over?', '2'], ['Sam buys 3 packs of 12 pencils and gives away 15. How many pencils does he have now?', '21'], ['Challenge: 125 people come to a party. Each table seats 8, and each table needs a $3 tablecloth. How much do the tablecloths cost?', '$48 (16 tables)']] };

N.eq = { name: 'Equations and unknowns',
  big: 'An equation says that two sides are equal. The equal sign means "is the same amount as". A letter or a box can stand for a number you do not know yet. That unknown can be in any spot in the equation.',
  words: [['Equation', 'A number sentence with an equal sign, like 8 × n = 96.'], ['Unknown', 'The number you need to find. It is often a letter like n.'], ['True equation', 'Both sides really are the same amount: 6 × 8 = 50 − 2.']],
  rules: ['To check if an equation is true, work out each side. They must match.', 'Use the opposite operation to find an unknown: 8 × n = 96, so n = 96 ÷ 8.', 'In a division like 72 ÷ n = 8, ask: 72 divided into how many groups makes 8? n = 72 ÷ 8.', 'Put your answer back in the equation to check it.'],
  pic: tbl(['Equation', 'Left side', 'Right side', 'True?'], [['7 × 6 = 40 + 2', '42', '42', 'True'], ['56 ÷ 8 = 3 + 5', '7', '8', 'False'], ['9 × 4 = 6 × 6', '36', '36', 'True'], ['8 × n = 96', '96 ÷ 8 = 12', 'n = 12', '8 × 12 = 96 ✓']]), cap: 'Work out each side. An equation is true only when both sides match.',
  ex: { q: 'Solve 8 × n = 96.', steps: ['n is a missing factor.', 'Use division, the opposite of multiplication: n = 96 ÷ 8.', '8 × 12 = 96, so 96 ÷ 8 = 12.', 'Check: 8 × 12 = 96. ✓'], a: 'n = 12' },
  ex2: { q: 'Mia has some packs of markers. Each pack has 9 markers, and she has 63 markers in all. Write an equation and find the number of packs. Is 45 ÷ 5 = 3 × 3 true?', steps: ['Let p be the number of packs. Equation: p × 9 = 63.', 'p = 63 ÷ 9 = 7 packs.', 'Check: 7 × 9 = 63. ✓', 'For 45 ÷ 5 = 3 × 3: the left side is 9 and the right side is 9.', 'Both sides match, so it is true.'], a: 'The equation is p × 9 = 63, so there are 7 packs. Yes, 45 ÷ 5 = 3 × 3 is true, because both sides are 9.' },
  watch: 'The equal sign does not mean "the answer comes next". In 6 × 8 = n + 8, n is not 48. Both sides must equal 48, so n = 40.',
  tip: 'The equal sign is a balance: both sides must weigh the same.',
  life: 'You use equations to figure out how many packs to buy or to find a missing price on a receipt.',
  test: 'You may pick the equation that matches a story or decide if an equation is true or false. You may also find an unknown in any spot.',
  links: ['compare', 'multi', 'div'],
  quick: [['7 × n = 84. n = ?', '12'], ['120 ÷ n = 10. n = ?', '12'], ['True or false: 4 × 9 = 6 × 6', 'True (36 = 36)'], ['n − 250 = 750. n = ?', '1,000'], ['Challenge: ▲ × ▲ = 81 and ▲ + ■ = 20. What is ■?', '11 (▲ = 9)']] };

N.factors = { name: 'Factors, multiples, primes and composites',
  big: 'Factors are the numbers you multiply to get a product. Multiples are the numbers you say when you skip count. A prime number has exactly two factors: 1 and itself. A composite number has more than two factors.',
  words: [['Factor pair', 'Two numbers that multiply to make a product: 4 and 6 are a factor pair of 24.'], ['Multiple', 'The product of a number and a counting number: 6, 12, 18, 24 are multiples of 6.'], ['Prime', 'Exactly 2 factors: 2, 3, 5, 7, 11, 13...'], ['Composite', 'More than 2 factors: 4, 6, 8, 9, 10...'], ['Divisible', 'Can be divided with no remainder.']],
  rules: ['To list factors, start with 1 × the number, then try 2, 3, 4... Stop when the pairs start to repeat.', '1 is neither prime nor composite. 2 is the only even prime.', 'Every whole number is a multiple of each of its factors: 24 is a multiple of 6 because 6 × 4 = 24.', 'Divisibility tricks: a number divides evenly by 2 if it is even, by 5 if it ends in 0 or 5, and by 10 if it ends in 0. It divides evenly by 3 if its digits add to a multiple of 3.'],
  pic: svg(96, (() => { const f = [1, 2, 3, 4, 6, 8, 12, 24], x = i => 34 + i * 36; let s = f.map((v, i) => `<circle cx="${x(i)}" cy="70" r="13" fill="${SUN}" fill-opacity=".6" stroke-width="1.2"/>` + T(x(i), 74, v, 'font-weight="700"')).join('');
    [[0, 7], [1, 6], [2, 5], [3, 4]].forEach(([a, b]) => { const r = (x(b) - x(a)) / 2; s += `<path d="M${x(a)} 55 A${r} ${(r * 0.38).toFixed(1)} 0 0 1 ${x(b)} 55" fill="none" stroke-width="1.6"/>`; });
    return s; })()), cap: 'A factor rainbow for 24: 1 × 24, 2 × 12, 3 × 8, 4 × 6. Eight factors, so 24 is composite.',
  ex: { q: 'List all the factors of 36.', steps: ['1 × 36 = 36.', '2 × 18 = 36.', '3 × 12 = 36.', '4 × 9 = 36. (5 does not work: 36 ÷ 5 has a remainder.)', '6 × 6 = 36. The next try, 7, is past 6, so the pairs would repeat. Stop.', 'Write them in order: 1, 2, 3, 4, 6, 9, 12, 18, 36.'], a: '1, 2, 3, 4, 6, 9, 12, 18, 36' },
  ex2: { q: 'Is 51 prime or composite? Explain.', steps: ['51 is odd, so 2 is not a factor.', 'Add the digits: 5 + 1 = 6. 6 is a multiple of 3, so 51 is divisible by 3.', '51 ÷ 3 = 17, so 3 × 17 = 51.', '51 has factors 1, 3, 17 and 51: more than two factors.'], a: 'Composite' },
  watch: 'Not every odd number is prime. 9, 15, 21, 27 and 51 are odd, but they are composite.',
  tip: 'Factors fit into a number. Multiples grow from a number.',
  life: 'You use factors and multiples to set up chairs in equal rows or split a group into equal teams. They also tell you when two events will fall on the same day.',
  test: 'Questions may ask which list shows all the factors of a number, or whether one number is a multiple of another. Some ask which numbers are prime.',
  links: ['facts', 'div', 'pat'],
  quick: [['List the factors of 15.', '1, 3, 5, 15'], ['List the first 5 multiples of 7.', '7, 14, 21, 28, 35'], ['Is 29 prime or composite?', 'Prime'], ['Is 6 a factor of 42?', 'Yes (6 × 7 = 42)'], ['Challenge: I am a prime number between 40 and 50. My digits add up to 11. What am I?', '47']] };

N.pat = { name: 'Number and shape patterns',
  big: 'A pattern follows a rule, like "start at 3 and add 4". Once you know the rule, you can find any term. Look closely and you may notice more. Some patterns have features the rule does not say out loud, like "every number is odd".',
  words: [['Term', 'One number or shape in the pattern.'], ['Rule', 'What you do to get from one term to the next.'], ['Feature', 'Something true about the whole pattern, like "the ones digit repeats".']],
  rules: ['Find the rule: look at how each term changes. Test it on every pair, not just one.', 'Adding the same number each time makes the pattern grow by the same amount.', 'Multiplying each time makes it grow faster and faster.', 'Odd + even = odd, even + even = even. Use this to explain features.'],
  pic: tbl(['Figure', '1', '2', '3', '4', '10'], [['Tiles (add 3)', '4', '7', '10', '13', '31'], ['Start 2, × 3', '2', '6', '18', '54', '...']]), cap: 'Figure 10 has 4 + 9 × 3 = 31 tiles: 9 jumps of 3 after the first figure.',
  ex: { q: 'Rule: start at 5 and add 6. Write the first 6 terms. What do you notice?', steps: ['Start: 5.', 'Add 6 each time: 11, 17, 23, 29, 35.', 'Terms: 5, 11, 17, 23, 29, 35.', 'Notice: every term is odd. 5 is odd, and odd + even (6) is always odd.'], a: '5, 11, 17, 23, 29, 35. All of the terms are odd.' },
  ex2: { q: 'Figure 1 has 4 tiles. Each new figure has 3 more tiles. How many tiles are in figure 10?', steps: ['From figure 1 to figure 10 there are 9 jumps.', 'Each jump adds 3 tiles: 9 × 3 = 27 more tiles.', 'Add the starting tiles: 4 + 27 = 31.', 'Check by counting: 4, 7, 10, 13, 16, 19, 22, 25, 28, 31. ✓'], a: '31 tiles' },
  watch: 'Count the jumps carefully. To get from figure 1 to figure 10, there are only 9 jumps, not 10.',
  tip: 'Jumps = figure number − 1.',
  life: 'You see patterns when you save the same amount each week. You also see them when each row of a theater has more seats, or when a patio grows tile by tile.',
  test: 'Questions ask for a missing term, the rule or a true statement about a pattern. Test each statement with the numbers.',
  links: ['factors', 'facts', 'eq'],
  quick: [['What comes next: 7, 14, 21, 28, ...?', '35'], ['What is the rule for 100, 92, 84, 76?', 'Subtract 8'], ['Start at 1 and multiply by 2. What is the 6th term?', '32'], ['Start at 4 and add 4. Will any term be odd? Why?', 'No; even + even is always even'], ['Challenge: Figure 1 has 5 dots, and each figure adds 4 dots. Which figure has 45 dots?', 'Figure 11']] };

N.equiv = { name: 'Equivalent fractions',
  big: 'Equivalent fractions name the same amount. To make one, multiply (or divide) the numerator and the denominator by the same number. The value stays the same. The pieces get smaller, but you get more of them.',
  words: [['Numerator', 'The top number: how many parts you have.'], ['Denominator', 'The bottom number: how many equal parts make one whole.'], ['Equivalent', 'Equal in value.'], ['Simplest form', 'When no number but 1 divides both the numerator and the denominator.']],
  rules: ['Multiply the top and bottom by the same number: 2⁄3 = (2 × 4)⁄(3 × 4) = 8⁄12.', 'Divide the top and bottom by the same number to simplify: 8⁄10 = 4⁄5.', 'Never add the same number to the top and bottom: 1⁄2 is not equal to 2⁄3.', 'On a number line, equivalent fractions land on the same point.'],
  pic: fbars([[3, 2, '2⁄3'], [6, 4, '4⁄6'], [12, 8, '8⁄12']]), cap: '2⁄3 = 4⁄6 = 8⁄12. Cut each piece in 2, then in 2 again: more pieces, same amount.',
  ex: { q: 'Is 3⁄4 equal to 9⁄12?', steps: ['Look at the denominators: 4 × 3 = 12.', 'Do the same to the numerator: 3 × 3 = 9.', '3⁄4 = (3 × 3)⁄(4 × 3) = 9⁄12.'], a: 'Yes, 3⁄4 = 9⁄12' },
  ex2: { q: 'Find the missing number: 5⁄6 = ?⁄12. Then write 8⁄10 in simplest form.', steps: ['6 × 2 = 12, so the denominator was multiplied by 2.', 'Multiply the numerator by 2 too: 5 × 2 = 10. So 5⁄6 = 10⁄12.', 'For 8⁄10: both 8 and 10 can be divided by 2.', '8 ÷ 2 = 4 and 10 ÷ 2 = 5, so 8⁄10 = 4⁄5.', '4 and 5 share no factor but 1, so 4⁄5 is in simplest form.'], a: 'The missing number is 10. In simplest form, 8⁄10 is 4⁄5.' },
  watch: 'Do not change only the denominator. Look at 1⁄2 = ?⁄8. The bottom was multiplied by 4, so the top must be multiplied by 4 too. The answer is 4⁄8.',
  tip: 'Whatever you do to the bottom, do to the top.',
  life: 'You use equivalent fractions in recipes (2⁄4 cup is the same as 1⁄2 cup), when you share pizza and when you read a ruler.',
  test: 'Questions show fraction models or number lines and ask which fractions are equivalent. Some ask you to pick all the answers that are correct.',
  links: ['cmpf', 'addf', 'dec'],
  quick: [['1⁄2 = ?⁄8', '4'], ['2⁄5 = ?⁄10', '4'], ['6⁄8 = 3⁄?', '4'], ['Is 2⁄3 equal to 4⁄9?', 'No (2⁄3 = 4⁄6)'], ['Challenge: Write three fractions equal to 3⁄5 with denominators less than 25.', '6⁄10, 9⁄15, 12⁄20']] };

N.cmpf = { name: 'Comparing fractions',
  big: 'To compare fractions, first make them easy to compare. You can give them the same denominator. You can give them the same numerator. Or you can compare each one to a benchmark, which is a number you know well, like 1⁄2 or 1. Remember that you can only compare fractions of the same size whole.',
  words: [['Common denominator', 'A denominator both fractions can share: 2⁄3 = 8⁄12 and 3⁄4 = 9⁄12.'], ['Benchmark', 'An easy fraction to compare with, like 0, 1⁄2 or 1.'], ['Mixed number', 'A whole number and a fraction: 2 1⁄4.']],
  rules: ['Same denominator: the bigger numerator is bigger. 5⁄8 > 3⁄8.', 'Same numerator: the smaller denominator is bigger (bigger pieces). 3⁄4 > 3⁄5.', 'Benchmark: if one fraction is less than 1⁄2 and the other is more, you are done.', 'Otherwise, rewrite both with a common denominator.'],
  pic: tbl(['Strategy', 'Example', 'Why'], [['Same denominator', '3⁄8 < 5⁄8', 'Same size pieces; 3 pieces is less than 5'], ['Same numerator', '3⁄4 > 3⁄5', 'Fourths are bigger pieces than fifths'], ['Benchmark 1⁄2', '3⁄8 < 4⁄6', '3⁄8 is less than 1⁄2; 4⁄6 is more'], ['Common denominator', '2⁄3 < 3⁄4', '8⁄12 < 9⁄12']]), cap: 'Pick the fastest strategy for each pair.',
  ex: { q: 'Compare 5⁄6 and 7⁄12.', steps: ['The denominators are different. 6 × 2 = 12, so use twelfths.', '5⁄6 = (5 × 2)⁄(6 × 2) = 10⁄12.', 'Compare 10⁄12 and 7⁄12: same denominator, 10 > 7.', 'So 5⁄6 > 7⁄12.'], a: '5⁄6 > 7⁄12' },
  ex2: { q: 'Order 2⁄3, 5⁄8 and 3⁄4 from least to greatest.', steps: ['All three are more than 1⁄2, so the benchmark does not help.', 'Find a denominator all three share: 24 (3 × 8 = 24, 8 × 3 = 24, 4 × 6 = 24).', '2⁄3 = 16⁄24. 5⁄8 = 15⁄24. 3⁄4 = 18⁄24.', 'Order the numerators: 15, 16, 18.'], a: '5⁄8, 2⁄3, 3⁄4' },
  watch: 'A bigger denominator does not mean a bigger fraction. 1⁄8 is less than 1⁄4 because eighths are smaller pieces.',
  tip: 'Bigger bottom, smaller pieces.',
  life: 'You compare fractions to decide who ate more of a pizza, which bottle is more full or who ran farther.',
  test: 'Questions use <, > and =, or ask you to put fractions in order. They include fractions greater than 1 and mixed numbers.',
  links: ['equiv', 'addf', 'dec'],
  quick: [['Compare: 3⁄10 ___ 3⁄8', '<'], ['Compare: 4⁄5 ___ 2⁄3', '> (12⁄15 > 10⁄15)'], ['Compare: 5⁄10 ___ 1⁄2', '='], ['Compare: 9⁄4 ___ 2 1⁄3', '< (9⁄4 = 2 1⁄4)'], ['Challenge: Ana ran 7⁄8 mile, Ben ran 5⁄6 mile and Cal ran 3⁄4 mile. Who ran the farthest?', 'Ana (21⁄24 > 20⁄24 > 18⁄24)']] };

N.addf = { name: 'Adding and subtracting fractions',
  big: 'When fractions have the same denominator, the pieces are the same size. So you just add or subtract the numerators. The denominator stays the same. You can add mixed numbers part by part: wholes with wholes, fractions with fractions. Sometimes you need to regroup a whole.',
  words: [['Like denominators', 'The same denominator, like 3⁄8 and 2⁄8.'], ['Decompose', 'Break a fraction into a sum: 5⁄6 = 1⁄6 + 1⁄6 + 3⁄6.'], ['Fraction greater than 1', 'The numerator is bigger than the denominator: 5⁄4 = 1 1⁄4.']],
  rules: ['Add or subtract the numerators. Keep the denominator.', 'Mixed numbers: add the wholes, add the fractions, then simplify (5⁄4 becomes 1 1⁄4).', 'If the fraction you subtract is bigger, regroup 1 whole: 3 1⁄4 = 2 5⁄4.', 'To change 1 whole into fourths: 1 = 4⁄4.'],
  pic: svg(76, Array.from({ length: 8 }, (_, i) => `<rect x="${30 + i * 32}" y="10" width="32" height="30" fill="${SUN}" fill-opacity="${i < 3 ? '.85' : i < 5 ? '.4' : '.06'}" stroke-width="1.3"/>`).join('') + T(160, 62, '3⁄8 + 2⁄8 = 5⁄8 (the pieces stay eighths)', 'font-weight="700"')), cap: 'Dark: 3 eighths. Light: 2 more eighths. Together: 5 eighths.',
  ex: { q: 'Add 3⁄8 + 2⁄8.', steps: ['The denominators match: both are eighths.', 'Add the numerators: 3 + 2 = 5.', 'Keep the denominator: 8.'], a: '5⁄8' },
  ex2: { q: 'A ribbon is 3 1⁄4 feet long. Jo cuts off 1 3⁄4 feet. How much is left?', steps: ['Subtract: 3 1⁄4 − 1 3⁄4.', '1⁄4 is less than 3⁄4, so regroup 1 whole from the 3.', '1 whole = 4⁄4, so 3 1⁄4 = 2 + 4⁄4 + 1⁄4 = 2 5⁄4.', 'Subtract the fractions: 5⁄4 − 3⁄4 = 2⁄4.', 'Subtract the wholes: 2 − 1 = 1.', 'Answer: 1 2⁄4 feet, which is the same as 1 1⁄2 feet.'], a: '1 2⁄4 (or 1 1⁄2) feet' },
  watch: 'Do not add the denominators. 3⁄8 + 2⁄8 is not 5⁄16. The pieces are still eighths, so the answer is 5⁄8.',
  tip: 'The denominator is the name of the piece. Three eighths plus two eighths is five eighths.',
  life: 'You add and subtract fractions to add cups in a recipe, to find how much pizza is left or to measure wood.',
  test: 'Questions may ask for all the ways to decompose (break apart) a fraction. Some are mixed-number stories that need regrouping.',
  links: ['equiv', 'multf', 'cmpf'],
  quick: [['2⁄5 + 1⁄5 = ?', '3⁄5'], ['7⁄10 − 4⁄10 = ?', '3⁄10'], ['1 2⁄6 + 2 3⁄6 = ?', '3 5⁄6'], ['Write 5⁄4 as a mixed number.', '1 1⁄4'], ['Challenge: 4 − 1 2⁄3 = ?', '2 1⁄3 (4 = 3 3⁄3)']] };

N.multf = { name: 'Multiplying a fraction by a whole number',
  big: 'You know that 3 × 4 means 3 groups of 4. Fractions work the same way. 3 × 2⁄5 is 3 groups of 2 fifths, which is 6 fifths. Multiply the whole number by the numerator, and keep the denominator.',
  words: [['Unit fraction', 'A fraction with 1 on top, like 1⁄5.'], ['Multiple of a fraction', '3 × 2⁄5 is a multiple of 2⁄5 (and of 1⁄5).'], ['Mixed number', 'A whole number and a fraction, like 1 1⁄5.']],
  rules: ['whole × a⁄b = (whole × a)⁄b.', 'Any fraction is a multiple of its unit fraction: 3⁄4 = 3 × 1⁄4.', 'If the answer is more than 1, change it to a mixed number: 6⁄5 = 1 1⁄5.', 'Estimate to check: 2⁄5 is less than 1⁄2, so 3 × 2⁄5 must be less than 3 halves (1 1⁄2).'],
  pic: fgroups(3, 5, 2, '3 groups of 2⁄5 = 6⁄5 = 1 1⁄5'), cap: 'Three bars, each with 2 fifths shaded. 6 fifths in all.',
  ex: { q: 'Find 4 × 2⁄3.', steps: ['4 groups of 2 thirds.', 'Multiply the whole number by the numerator: 4 × 2 = 8.', 'Keep the denominator: 8⁄3.', 'Change to a mixed number: 8 thirds = 2 wholes (6⁄3) and 2⁄3 more. So 2 2⁄3.'], a: '8⁄3 = 2 2⁄3' },
  ex2: { q: 'Each lap around the park is 3⁄4 mile. Kai runs 5 laps. How far does he run? Is it more than 3 miles?', steps: ['5 laps of 3⁄4 mile: 5 × 3⁄4.', '5 × 3 = 15, so 15⁄4.', '4⁄4 is 1 whole. 15 ÷ 4 = 3 R3, so 15⁄4 = 3 3⁄4.', '3 3⁄4 is more than 3.'], a: 'He runs 3 3⁄4 miles. Yes, that is more than 3 miles.' },
  watch: 'Do not multiply the denominator. 3 × 2⁄5 is not 6⁄15. The pieces are still fifths, so the answer is 6⁄5.',
  tip: 'Multiply the top, keep the bottom.',
  life: 'You multiply fractions to double or triple a recipe. You also use it to find the total length of several pieces of tape, or the distance of many laps.',
  test: 'Questions may show a model and ask for the matching expression. Some ask which expressions equal a fraction like 6⁄5 (6 × 1⁄5, 3 × 2⁄5).',
  links: ['addf', 'equiv', 'mult'],
  quick: [['2 × 1⁄4 = ?', '2⁄4 (= 1⁄2)'], ['5 × 1⁄3 = ?', '5⁄3 = 1 2⁄3'], ['6 × 2⁄6 = ?', '12⁄6 = 2'], ['3⁄8 = 3 × ?', '1⁄8'], ['Challenge: A recipe uses 2⁄3 cup of flour per batch. You make 4 batches and have 2 cups of flour. How much more flour do you need?', '2⁄3 cup (4 × 2⁄3 = 2 2⁄3)']] };

N.dec = { name: 'Decimals: tenths and hundredths',
  big: 'A decimal is another way to write a fraction with a denominator of 10 or 100. 0.3 means 3 tenths (3⁄10). 0.45 means 45 hundredths (45⁄100). The decimal point separates the wholes from the parts.',
  words: [['Tenths', 'The first place after the decimal point: 0.3 = 3⁄10.'], ['Hundredths', 'The second place after the decimal point: 0.07 = 7⁄100.'], ['Decimal point', 'The dot between the ones and the tenths.']],
  rules: ['Tenths can be written as hundredths: 0.3 = 0.30 = 30⁄100.', 'To add tenths and hundredths as fractions, change the tenths first: 3⁄10 + 4⁄100 = 30⁄100 + 4⁄100 = 34⁄100.', 'To compare decimals, line up the decimal points and compare from the left. Adding a 0 at the end can help: 0.6 = 0.60.', 'To add or subtract decimals, line up the decimal points.', 'Money is written in hundredths of a dollar: $3.75 = 3 dollars and 75 hundredths.'],
  pic: svg(150, (() => { let s = ''; for (let i = 0; i < 100; i++){ const r = Math.floor(i / 10), c = i % 10; s += `<rect x="${110 + c * 12}" y="${10 + r * 12}" width="12" height="12" fill="${SUN}" fill-opacity="${c < 4 || (c === 4 && r < 5) ? '.85' : '.06'}" stroke-width=".7"/>`; }
    return s + T(54, 60, '45⁄100', 'font-weight="700" font-size="14"') + T(54, 80, '= 0.45', 'font-weight="700" font-size="14"') + T(272, 52, '4 tenths', 'font-size="10"') + T(272, 66, '+ 5 hundredths', 'font-size="10"'); })()), cap: '45 of 100 squares are shaded: 4 full columns (4 tenths) and 5 more squares (5 hundredths).',
  ex: { q: 'Write 37⁄100 as a decimal and in words.', steps: ['The denominator is 100, so use 2 places after the decimal point.', '37 hundredths = 0.37 (3 tenths, 7 hundredths).', 'Words: thirty-seven hundredths.'], a: '0.37; thirty-seven hundredths' },
  ex2: { q: 'Which is greater, 0.6 or 0.58? Then add 0.6 + 0.58.', steps: ['Write both with hundredths: 0.6 = 0.60.', 'Compare 0.60 and 0.58: 6 tenths is more than 5 tenths.', 'So 0.6 > 0.58.', 'Add, lining up the decimal points: 0.60 + 0.58.', 'Hundredths: 0 + 8 = 8. Tenths: 6 + 5 = 11, write 1 and regroup 1 one. Ones: 0 + 1 = 1.', '0.60 + 0.58 = 1.18.'], a: '0.6 is greater. The sum is 1.18.' },
  watch: 'It is easy to think 0.58 is greater than 0.6 because 58 is more than 6. Compare place by place instead. 6 tenths beats 5 tenths, so 0.6 is greater.',
  tip: 'Line up the points, fill empty spots with zeros.',
  life: 'You see decimals in money, in sports times (12.45 seconds) and on a centimeter ruler.',
  test: 'Questions may ask you to match fractions to decimals, place decimals on a number line or compare them. Some ask for 0.1 or 0.01 more or less than a number.',
  links: ['equiv', 'cmpf', 'timemoney'],
  quick: [['Write 7⁄10 as a decimal.', '0.7'], ['5⁄10 + 7⁄100 = ?', '57⁄100'], ['Order from least to greatest: 0.5, 0.45, 0.54', '0.45, 0.5, 0.54'], ['What is 0.1 more than 2.95?', '3.05'], ['Challenge: Ben has $3.75. He buys a pen for $1.49. How much money does he have left?', '$2.26']] };

N.conv = { name: 'Measurement and converting units',
  big: 'Sometimes you need to change one unit into another. To change a bigger unit into a smaller unit, multiply, because it takes more of the small units. To change a smaller unit into a bigger unit, divide. Learn the key facts in the table.',
  words: [['Convert', 'Change a measurement to a different unit.'], ['Customary units', 'Inches, feet, yards, miles, ounces, pounds, cups, pints, quarts, gallons.'], ['Metric units', 'Millimeters, centimeters, meters, kilometers, grams, kilograms, milliliters, liters.']],
  rules: ['Big unit to small unit: multiply by how many small units fit in one big unit.', 'Small unit to big unit: divide.', 'Metric units go by 10, 100 and 1,000: 1 m = 100 cm, 1 km = 1,000 m, 1 kg = 1,000 g, 1 L = 1,000 mL.', 'A ruler shows inches split into halves, fourths and eighths; measure from the 0 mark.'],
  pic: tbl(['Length', 'Weight and mass', 'Liquid volume', 'Time'], [['1 ft = 12 in', '1 lb = 16 oz', '1 gal = 4 qt', '1 hr = 60 min'], ['1 yd = 3 ft', '1 kg = 1,000 g', '1 qt = 2 pt', '1 min = 60 sec'], ['1 m = 100 cm', '', '1 pt = 2 cups', '1 day = 24 hr'], ['1 km = 1,000 m', '', '1 L = 1,000 mL', '1 week = 7 days']]), cap: 'Key facts to know by heart.',
  ex: { q: 'How many inches are in 5 feet?', steps: ['Feet are bigger than inches, so multiply.', '1 foot = 12 inches.', '5 × 12 = 60.'], a: '60 inches' },
  ex2: { q: 'A rope is 4 yards long. Mr. Cruz cuts it into pieces that are each 2 feet long. How many pieces does he get?', steps: ['The units do not match, so convert yards to feet first.', '1 yard = 3 feet, so 4 yards = 4 × 3 = 12 feet.', 'Now divide into 2-foot pieces: 12 ÷ 2 = 6.'], a: '6 pieces' },
  watch: 'Think before you pick multiply or divide. 3 kg in grams is a bigger number (3,000 g), because grams are tiny. That means you multiply.',
  tip: 'Big to small, multiply all. Small to big, divide it big.',
  life: 'You change units when you cook with cups and quarts, read a distance in miles or kilometers, or time a game.',
  test: 'Questions often ask you to complete a conversion table. Others are two-step stories where you must change the units first.',
  links: ['timemoney', 'mult', 'area'],
  quick: [['3 kg = ? g', '3,000 g'], ['6 qt = ? pt', '12 pt'], ['2 hours 15 minutes = ? minutes', '135 minutes'], ['7 m = ? cm', '700 cm'], ['Challenge: A jug holds 2 gallons. How many 1-cup glasses can it fill?', '32 (2 gal = 8 qt = 16 pt = 32 cups)']] };

N.timemoney = { name: 'Elapsed time and money',
  big: 'Elapsed time is how much time passes from a start time to an end time. Jump along a timeline to friendly times, like the next hour. For money, line up the decimal points. Then add or subtract just as you do with whole numbers. To make change, count up from the price.',
  words: [['Elapsed time', 'The time that passes between start and end.'], ['a.m. and p.m.', 'a.m. is from midnight to noon; p.m. is from noon to midnight.'], ['Change', 'The money you get back when you pay more than the price.']],
  rules: ['Jump to the next full hour, then jump by hours, then add the extra minutes.', '60 minutes = 1 hour. 75 minutes = 1 hour 15 minutes.', 'Money: $1.00 = 100 cents. Write cents with 2 digits: $3.05.', 'Make change by counting up from the price to the amount paid.'],
  pic: tline([[30, '9:45'], [70, '10:00'], [230, '12:00'], [282, '12:20']], [[30, 70, '15 min'], [70, 230, '2 hours'], [230, 282, '20 min']]), cap: '9:45 a.m. to 12:20 p.m.: 15 minutes + 2 hours + 20 minutes = 2 hours 35 minutes.',
  ex: { q: 'A movie starts at 9:45 a.m. and ends at 12:20 p.m. How long is it?', steps: ['Jump from 9:45 to the next hour, 10:00: 15 minutes.', 'Jump from 10:00 to 12:00: 2 hours.', 'Jump from 12:00 to 12:20: 20 minutes.', 'Add: 2 hours + 15 minutes + 20 minutes = 2 hours 35 minutes.'], a: '2 hours 35 minutes' },
  ex2: { q: 'Kim buys a book for $8.65 and a pen for $1.95. She pays with a $20 bill. How much change does she get?', steps: ['Add the prices, lining up the points: $8.65 + $1.95.', 'Cents: 65 + 95 = 160 cents = $1.60. Dollars: 8 + 1 = 9. Total: $9 + $1.60 = $10.60.', 'Count up from $10.60 to $20.00: $10.60 to $11.00 is $0.40.', '$11.00 to $20.00 is $9.00.', 'Change: $9.00 + $0.40 = $9.40.', 'Check: $10.60 + $9.40 = $20.00. ✓'], a: '$9.40' },
  watch: 'Time does not work like base-10 numbers. From 3:50 to 4:10 is 20 minutes, not 60. You cannot subtract 350 from 410.',
  tip: 'Jump to the hour, then hop the hours, then add the rest.',
  life: 'You use these skills to know when to leave for practice, how long a game lasts and whether you have enough money.',
  test: 'Questions may give the start time and the elapsed time and ask for the end time. Others ask for the change from a purchase.',
  links: ['conv', 'dec', 'multi'],
  quick: [['How long is it from 3:50 to 5:15?', '1 hour 25 minutes'], ['90 minutes = ? hours ? minutes', '1 hour 30 minutes'], ['$5.00 − $2.35 = ?', '$2.65'], ['How much money is 4 quarters, 3 dimes and 2 pennies?', '$1.32'], ['Challenge: Practice starts at 4:35 p.m. and lasts 1 hour 50 minutes. The drive home takes 15 minutes. When do you get home?', '6:40 p.m.']] };

N.area = { name: 'Area and perimeter',
  big: 'Perimeter is the distance around a shape. To find it, add all the sides. Area is the space inside a shape. For a rectangle, area is length × width, in square units. If you know the area or the perimeter and one side, you can work backward to find the missing side.',
  words: [['Perimeter', 'The total length of the sides. Measured in units like feet.'], ['Area', 'The number of unit squares inside. Measured in square units like square feet.'], ['Formula', 'A rule written with letters: A = l × w and P = 2 × l + 2 × w.']],
  rules: ['Rectangle area: A = length × width.', 'Rectangle perimeter: P = l + w + l + w, or 2 × l + 2 × w.', 'Missing side from area: width = area ÷ length.', 'Missing side from perimeter: subtract the two known sides, then divide what is left by 2.', 'Rectangles with the same area can have different perimeters.'],
  pic: svg(132, `<rect x="70" y="20" width="180" height="90" fill="${SUN}" fill-opacity=".3" stroke-width="2"/>` + T(160, 14, '8 ft', 'font-weight="700"') + T(272, 69, '? ft', 'font-weight="700"') + T(160, 62, 'Area = 48 square feet', 'font-weight="700"') + T(160, 80, '48 ÷ 8 = 6, so the width is 6 ft', 'font-size="10"') + T(160, 126, 'Perimeter = 8 + 6 + 8 + 6 = 28 ft', 'font-size="10.5"')), cap: 'Work backward: area ÷ length = width.',
  ex: { q: 'A rectangle is 12 meters long and 7 meters wide. Find its area and perimeter.', steps: ['Area = length × width = 12 × 7 = 84.', 'Area is in square units: 84 square meters.', 'Perimeter = 12 + 7 + 12 + 7.', '12 + 12 = 24 and 7 + 7 = 14, so 24 + 14 = 38 meters.'], a: 'Area 84 square meters; perimeter 38 meters' },
  ex2: { q: 'A garden has a perimeter of 30 feet. Its length is 9 feet. What is its width? What is its area?', steps: ['The two lengths together: 9 + 9 = 18 feet.', 'What is left for the two widths: 30 − 18 = 12 feet.', 'The two widths are equal: 12 ÷ 2 = 6 feet.', 'Area = 9 × 6 = 54 square feet.', 'Check the perimeter: 9 + 6 + 9 + 6 = 30. ✓'], a: 'The width is 6 feet, and the area is 54 square feet.' },
  watch: 'Do not add only two sides for perimeter. A rectangle has 4 sides. 12 + 7 is only halfway around.',
  tip: 'Perimeter is a fence (around). Area is a carpet (inside).',
  life: 'People use perimeter and area to buy fencing for a yard, carpet for a room or a frame for a picture.',
  test: 'Questions often give the area or the perimeter and one side, then ask for the missing side. Check which one the question gives you.',
  links: ['mult', 'div', 'conv'],
  quick: [['Area of a 5 by 9 rectangle?', '45 square units'], ['Perimeter of a 5 by 9 rectangle?', '28 units'], ['Area 72, length 9. Width?', '8'], ['A square has a perimeter of 36 cm. What is its area?', '81 square cm (side 9 cm)'], ['Challenge: Two rectangles each have an area of 36 square feet. One is 6 ft by 6 ft, the other is 9 ft by 4 ft. Which has the longer perimeter?', 'The 9 by 4 (26 ft vs 24 ft)']] };

N.angles = { name: 'Angles',
  big: 'An angle is made by two rays that share an endpoint. That endpoint is called the vertex. You measure angles in degrees (°) with a protractor. A full turn is 360°, a straight line is 180° and a square corner is 90°. Angles that sit side by side add together.',
  words: [['Vertex', 'The point where the two rays of an angle meet.'], ['Degree (°)', 'The unit for angles. A full turn has 360 degrees.'], ['Right angle', 'Exactly 90°, a square corner.'], ['Acute angle', 'Less than 90°.'], ['Obtuse angle', 'More than 90° but less than 180°.'], ['Straight angle', 'Exactly 180°, a straight line.'], ['Reflex angle', 'More than 180° but less than 360°. It is the bigger way around.']],
  rules: ['To use a protractor, put the center on the vertex and line one ray up with 0. Then read where the other ray crosses the same scale.', 'If the angle looks smaller than a square corner, the answer must be less than 90°.', 'Angles side by side add: a 35° angle and a 55° angle make 90°.', 'To find a missing part, subtract: 90° − 35° = 55°.', 'Angles on a straight line add to 180°. Angles all the way around a point add to 360°.'],
  pic: svg(140, `<line x1="60" y1="120" x2="290" y2="120" stroke-width="2"/><line x1="60" y1="120" x2="60" y2="10" stroke-width="2"/><line x1="60" y1="120" x2="${(60 + 210 * Math.cos(35 * Math.PI / 180)).toFixed(1)}" y2="${(120 - 210 * Math.sin(35 * Math.PI / 180)).toFixed(1)}" stroke-width="2"/><path d="M${60 + 50} 120 A50 50 0 0 0 ${(60 + 50 * Math.cos(35 * Math.PI / 180)).toFixed(1)} ${(120 - 50 * Math.sin(35 * Math.PI / 180)).toFixed(1)}" fill="${SUN}" fill-opacity=".5" stroke-width="1.5"/><path d="M${(60 + 34 * Math.cos(35 * Math.PI / 180)).toFixed(1)} ${(120 - 34 * Math.sin(35 * Math.PI / 180)).toFixed(1)} A34 34 0 0 0 60 86" fill="none" stroke-width="1.5"/><rect x="60" y="108" width="12" height="12" fill="none" stroke-width="1"/>` + T(132, 108, '35°', 'font-weight="700"') + T(90, 72, '55°', 'font-weight="700"') + T(52, 132, 'vertex', 'font-size="9.5"') + T(250, 100, '35° + 55° = 90°', 'font-weight="700"')), cap: 'A right angle split into two angles. The parts add up to the whole: 35° + 55° = 90°.',
  ex: { q: '∠ABC is 130°. A ray splits it into two angles. One of them is 45°. What is the other?', steps: ['The two parts add up to the whole angle.', 'Equation: 45 + n = 130.', 'Subtract: n = 130 − 45 = 85.', 'Check: 45° + 85° = 130°. ✓'], a: '85°' },
  ex2: { q: 'Three angles sit side by side on a straight line. Two of them are 40° and 75°. What is the third? What kind of angle is it?', steps: ['A straight line is 180°.', 'Add the two known angles: 40 + 75 = 115.', 'Subtract from 180: 180 − 115 = 65.', '65° is less than 90°, so it is acute.'], a: 'The third angle is 65°. It is an acute angle.' },
  watch: 'A protractor has two scales, so check that you read the right one. An angle that looks small (acute) cannot be 120°. If it looks acute, use the smaller number.',
  tip: 'Acute is a-cute little angle. Obtuse is open wide. Right is a perfect corner.',
  life: 'You can spot angles in skateboard turns (a 180 or a 360), clock hands, ramps and the corners of a room.',
  test: 'You may read a protractor, classify an angle or find a missing angle when angles are joined together.',
  links: ['shapes', 'area', 'eq'],
  quick: [['What kind of angle is 120°?', 'Obtuse'], ['What kind of angle is 200°?', 'Reflex'], ['How many degrees is a quarter turn?', '90°'], ['A right angle is split into two angles. One is 25°. What is the other?', '65°'], ['Challenge: A full turn is split into 5 equal angles. How big is each one?', '72° (360 ÷ 5)']] };

N.shapes = { name: 'Lines, shapes and symmetry',
  big: 'Lines can be parallel (they never meet), perpendicular (they meet at a right angle) or intersecting (they cross). You can sort shapes by their sides and their angles. Look for parallel sides, perpendicular sides and right, acute or obtuse angles. A line of symmetry folds a shape into two matching halves.',
  words: [['Parallel lines', 'Lines that stay the same distance apart and never meet.'], ['Perpendicular lines', 'Lines that meet at a right angle.'], ['Intersecting lines', 'Lines that cross at one point.'], ['Line of symmetry', 'A fold line that makes two halves match exactly.'], ['Right triangle', 'A triangle with one right angle.']],
  rules: ['Triangles are named by their angles: right (one 90° angle), obtuse (one angle more than 90°), acute (all angles less than 90°).', 'A trapezoid has at least one pair of parallel sides. A parallelogram has two pairs.', 'A rectangle has 4 right angles, so its sides meet in perpendicular pairs.', 'Test for symmetry: fold (or imagine folding). The two halves must match exactly.'],
  pic: svg(108, `<line x1="14" y1="30" x2="94" y2="30" stroke-width="2"/><line x1="14" y1="60" x2="94" y2="60" stroke-width="2"/>` + T(54, 92, 'parallel', 'font-weight="700"') + `<line x1="160" y1="14" x2="160" y2="76" stroke-width="2"/><line x1="124" y1="56" x2="196" y2="56" stroke-width="2"/><rect x="160" y="44" width="12" height="12" fill="none" stroke-width="1"/>` + T(160, 92, 'perpendicular', 'font-weight="700"') + `<polygon points="228,76 288,76 258,16" fill="${SUN}" fill-opacity=".35" stroke-width="1.5"/><line x1="258" y1="8" x2="258" y2="84" stroke-width="1.5" stroke-dasharray="4 3"/>` + T(258, 100, '1 line of symmetry', 'font-weight="700"')), cap: 'Parallel lines never meet. Perpendicular lines make a square corner. The dashed line folds the triangle into matching halves.',
  ex: { q: 'How many lines of symmetry does a square have?', steps: ['Fold up and down through the middle: the halves match. That is 1.', 'Fold left and right through the middle: they match. That is 2.', 'Fold along each diagonal (corner to corner): they match. That is 2 more.', '1 + 1 + 2 = 4.'], a: '4 lines of symmetry' },
  ex2: { q: 'A shape has 4 sides, exactly one pair of parallel sides and two right angles. Name the shape and say how many pairs of perpendicular sides it has.', steps: ['4 sides: it is a quadrilateral.', 'Exactly one pair of parallel sides: it is a trapezoid.', 'Two right angles: one side meets both parallel sides at a square corner.', 'Each right angle is a pair of perpendicular sides, so there are 2 pairs.'], a: 'A right trapezoid with 2 pairs of perpendicular sides' },
  watch: 'Short lines can still be parallel. Imagine the line segments going on forever. If they would never meet, they are parallel.',
  tip: 'The two l\'s in parallel are parallel lines.',
  life: 'Railroad tracks are parallel. Street corners are perpendicular. Butterfly wings and many letters have symmetry.',
  test: 'Questions may ask you to sort shapes into groups or find parallel or perpendicular sides. Some ask you to pick all the lines of symmetry.',
  links: ['angles', 'area'],
  quick: [['Lines that meet at a right angle are called what?', 'Perpendicular'], ['A triangle has one 100° angle. What kind of triangle is it?', 'Obtuse triangle'], ['How many lines of symmetry does a (non-square) rectangle have?', '2'], ['How many lines of symmetry does the letter H have?', '2'], ['Challenge: Can a triangle have two right angles? Explain.', 'No. The two sides would be parallel and never meet to close the triangle.']] };

N.data = { name: 'Line plots, stem-and-leaf plots and data',
  big: 'Data are numbers we collect, like heights or test scores. A line plot puts an X or a dot above a number line for each value. A stem-and-leaf plot splits each number into a stem (the tens) and a leaf (the ones). The mode, the median and the range describe the data.',
  words: [['Mode', 'The value that appears most often.'], ['Median', 'The middle value when the data are in order.'], ['Range', 'Greatest value − least value.'], ['Stem and leaf', 'In 23, the stem is 2 (tens) and the leaf is 3 (ones).'], ['Key', 'Shows how to read the plot: 2 | 3 means 23.']],
  rules: ['Put the data in order before finding the median.', 'If there is an even number of values, the median is halfway between the two middle ones.', 'Range = greatest − least.', 'On a line plot, each dot or X is one data value. Count them carefully.'],
  pic: tbl(['Stem (tens)', 'Leaf (ones)'], [['2', '3  5  5  8'], ['3', '0  1  4'], ['4', '2  6'], ['Key', '2 | 3 means 23']]), cap: 'Data: 23, 25, 25, 28, 30, 31, 34, 42, 46. Nine values, already in order.',
  ex: { q: 'Use the stem-and-leaf plot above. Find the mode, median and range.', steps: ['Read the values: 23, 25, 25, 28, 30, 31, 34, 42, 46.', 'Mode: 25 appears twice, more than any other. Mode = 25.', 'Median: there are 9 values, so the middle one is the 5th: 30.', 'Range: 46 − 23 = 23.'], a: 'The mode is 25, the median is 30 and the range is 23.' },
  ex2: { q: 'A line plot shows the lengths of 6 worms in inches: 1 1⁄4, 1 1⁄2, 1 1⁄2, 1 3⁄4, 2, 2. How much longer is the longest worm than the shortest? What is the total length of the 1 1⁄2-inch worms?', steps: ['Longest: 2 inches. Shortest: 1 1⁄4 inches.', 'Difference: 2 − 1 1⁄4. Regroup: 2 = 1 4⁄4. 1 4⁄4 − 1 1⁄4 = 3⁄4.', 'There are two 1 1⁄2-inch worms.', '1 1⁄2 + 1 1⁄2 = 2 + 2⁄2 = 2 + 1 = 3 inches.'], a: 'The longest worm is 3⁄4 inch longer. The 1 1⁄2-inch worms are 3 inches long in total.' },
  watch: 'Put the data in order before you find the median. On a stem-and-leaf plot, read the key first.',
  tip: 'Median is in the middle, like the median of a road.',
  life: 'You will find data in sports stats and class survey results. You can also collect your own, like how tall your plant grows.',
  test: 'FAST grade 4 asks for the mode, median and range from line plots and stem-and-leaf plots. Some line plots use fractions.',
  links: ['addf', 'cmpf', 'est'],
  quick: [['Data: 4, 7, 7, 9, 12. What is the median?', '7'], ['Data: 4, 7, 7, 9, 12. What is the mode?', '7'], ['Data: 4, 7, 7, 9, 12. What is the range?', '8'], ['In a stem-and-leaf plot, stem 5 and leaf 2 means what number?', '52'], ['Challenge: Add one number to 3, 5, 8, 10 so the median of the 5 numbers is 8. What numbers could you add?', 'Any number 8 or greater']] };

(window.OWL_NOTE_GROUPS = window.OWL_NOTE_GROUPS || {})['4'] = { subject: 'Math', groups: [
  ['Place value, adding and subtracting', ['pv', 'round', 'addsub', 'est']],
  ['Multiplying and dividing', ['facts', 'mult', 'div', 'compare', 'multi', 'eq']], ['Factors and patterns', ['factors', 'pat']],
  ['Fractions and decimals', ['equiv', 'cmpf', 'addf', 'multf', 'dec']], ['Measurement', ['conv', 'timemoney', 'area']],
  ['Geometry', ['angles', 'shapes']], ['Data', ['data']]] };
(window.OWL_NOTE_FREE = window.OWL_NOTE_FREE || {})['4'] = ['mult', 'div', 'equiv', 'addf', 'dec', 'angles'];
})();
