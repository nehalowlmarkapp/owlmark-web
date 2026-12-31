/* Grade 8 math lessons, rewritten the way an experienced teacher explains (Nehal, 2026-12-31). Topic by topic, as in teach-7.js: three pages
   (the idea, watch me, your turn), a real situation first, every number says what it is, and the answer is a full sentence.
   Topics that grade 8 shares with grade 7 (some states teach them a year later) use the new grade 7 lessons.
   Loaded after teach-7.js. Holds no questions. */
{
const L = window.OWL_LESSONS['8'], L7 = window.OWL_LESSONS['7'];
const T = (id, ...parts) => {
  if (!L[id]) throw new Error('teach-8: no lesson ' + id);
  const old = L[id].parts || [], o = L[id] = { ...L[id], ...parts[0] };
  if (old.length > parts.length - 1 || parts.slice(old.length + 1).some(p => !p.title)) throw new Error('teach-8: parts of ' + id);
  if (parts.length > 1) o.parts = parts.slice(1).map((p, i) => ({ ...old[i], ...p }));
};
const w = (title, q, steps, a, careful, x = {}) => ({ title, q, steps: steps.split(' | '), a, ...(careful ? { careful } : {}), ...x });
for (const [a, b] of [['pct', 'pct'], ['fdp', 'conv'], ['expr', 'expr'], ['area', 'area'], ['sa', 'cyl'], ['pyr', 'solid'], ['stats', 'stats']]) L[a] = { ...L7[b] };
L.pct.parts = L.pct.parts.filter(p => !/interest/i.test(p.title)).map(({ lead, ...p }) => p);   // simple interest is part of "Money skills" in grade 8

T('irr', {
  emoji: '♾️', title: 'Rational or irrational?',
  about: 'A rational number can be written as a fraction, and its decimal ends or repeats. The decimal of an irrational number, such as √2 or π, never ends and never repeats.',
  hook: 'Divide 1 by 4, and you get 0.25. The decimal ends. Divide 1 by 3, and you get 0.333... It never ends, but the same digit repeats. Every fraction behaves in one of these two ways. Numbers that you can write as a fraction are called rational. But there are other numbers. The decimal of √2 starts with 1.41421356..., and it never ends and never repeats. You cannot write it as a fraction. Such a number is called irrational. The square root of a whole number is irrational, unless the number is a perfect square, such as 9 or 49.',
  pic: null, ask: 'Which of the four side lengths is an irrational number?',
  fig: { k: 'card', t: 'Square tiles', s: 'The side is the square root of the area.', rows: [['Area 36 square inches', 'side √36'], ['Area 2.25 square feet', 'side √2.25'], ['Area 4/9 square yard', 'side √(4/9)'], ['Area 20 square inches', 'side √20']] },
  cap: 'Each tile is a square. Its side is the number that gives the area when you multiply it by itself.',
  bridge: 'The side of the table top was irrational, because 10 is not a perfect square. Now test four square tiles in the same way.',
  steps: ['Try to find a number that gives the area. 6 × 6 = 36, so √36 = 6. That is rational.', '1.5 × 1.5 = 2.25, so √2.25 = 1.5. That is rational, too.', '2/3 × 2/3 = 4/9, so √(4/9) = 2/3. That is a fraction, so it is rational.', '4² = 16 and 5² = 25, so 20 is not a perfect square. The decimal of √20 never ends and never repeats.'],
  ans: 'Only √20 is irrational. The other three sides are 6 inches, 1.5 feet and 2/3 yard.',
  watch: [
    w('a table top', 'A square table top has an area of 10 square feet, so each side is √10 feet long. Is √10 a rational or an irrational number?',
      'Is 10 a perfect square? 3 × 3 = 9 and 4 × 4 = 16, so it is not. | The square root of a whole number that is not a perfect square is irrational. | A calculator shows 3.16227766... The digits never end and never repeat.',
      '√10 is an irrational number. You can round it to 3.16, but you cannot write it exactly as a decimal or as a fraction.', 'Do not think that 3.16 is the exact number. 3.16 × 3.16 = 9.9856, and that is not quite 10.'),
    w('from a repeating decimal to a fraction', 'The decimal 0.727272... repeats 72 forever. Show that it is a rational number: write it as a fraction.',
      'Call the number x, so x = 0.727272... | Two digits repeat, so multiply by 100: 100x = 72.727272... | Subtract x: 100x − x = 72, because the parts after the decimal point are the same. So 99x = 72. | x = 72/99 = 8/11.',
      '0.727272... = 8/11. It is a fraction, so the number is rational.', 'Do not write 72/100. That is 0.72, and it ends after two digits.')],
  turn: [
    { q: 'Which number is irrational?', a: '√45',
      why: 'Step 1: √81 = 9, 0.363636... repeats, and 7/11 is a fraction. These three are rational.\nStep 2: 6² = 36 and 7² = 49, so 45 is not a perfect square.\nStep 3: So √45 is irrational.',
      wrong: [['√81', 'Which number times itself is 81?'], ['0.363636...', 'It never ends, but do its digits repeat?'], ['7/11', 'Which kind of number can be written as a fraction?']] },
    { q: 'Which fraction is equal to 0.555..., where the 5 goes on forever?', a: '5/9',
      why: 'Step 1: x = 0.555... and 10x = 5.555...\nStep 2: Subtract: 9x = 5.\nStep 3: x = 5/9.',
      wrong: [['5/10', 'That is 0.5, and it ends.'], ['55/100', 'That is 0.55, and it ends.'], ['1/5', 'That is 0.2.']] }],
  lead: 'You cannot write √20 exactly as a decimal. But you can find out how large it is, even without a calculator. The next lesson shows how.',
  tip: 'Does the decimal end or repeat? Then the number is rational.' }, {
  emoji: '📍', title: 'How large is a square root?',
  about: 'To estimate a square root, look for the perfect squares on both sides: 64 < 70 < 81, so √70 is between 8 and 9.',
  hook: 'Suppose you need a board that is √70 inches long. No ruler has a mark for √70, so you must know about how long that is. Think of the perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100. The number 70 is between 64 and 81. So √70 is between 8 and 9. Then try a few decimals between 8 and 9, and square them. The closer you get to 70, the better your estimate is.',
  pic: null, ask: 'How long is √70, to the nearest tenth?',
  fig: { k: 'zline', from: 8, to: 9, step: 0.1, labs: ['8', '', '', '', '', '8.5', '', '', '', '', '9'], pts: [[8.367, '√70']] },
  cap: 'The number line goes from 8 to 9, and there is a mark for each tenth. √70 is somewhere between two marks.',
  bridge: 'For the garden, you looked for two squares around 150. For √70, do the same, and then find the place on the number line.',
  steps: ['Find the perfect squares: 8² = 64 and 9² = 81. So √70 is between 8 and 9, and that is where the number line starts and ends.', 'Try tenths: 8.3² = 68.89 and 8.4² = 70.56. So the point is between the marks for 8.3 and 8.4.', 'Which one is closer? 70 − 68.89 = 1.11, and 70.56 − 70 = 0.56. So √70 is closer to 8.4.'],
  ans: '√70 is about 8.4.',
  watch: [
    w('a square garden', 'A square garden covers 150 square feet. About how long is each side, to the nearest tenth of a foot?',
      'Each side is √150 feet long. | 12² = 144 and 13² = 169, so √150 is between 12 and 13. | 12.2² = 148.84 and 12.3² = 151.29, so √150 is between 12.2 and 12.3. | 150 is 1.16 more than 148.84 and 1.29 less than 151.29, so √150 is closer to 12.2.',
      'Each side is about 12.2 feet long.', 'Do not divide 150 by 2 or by 4. The side is the number that gives 150 when you multiply it by itself.'),
    w('put them in order', 'Put 4.2, √18 and 4 1/8 in order from least to greatest, without a calculator.',
      'Write the fraction as a decimal: 4 1/8 = 4.125, and that is less than 4.2. | Compare 4.2 with √18. Square both numbers: 4.2² = 17.64, and the square of √18 is 18. | 17.64 is less than 18, so 4.2 is less than √18.',
      'From least to greatest, the order is 4 1/8, 4.2, √18.', 'Do not compare the 18 with the 4.2. The root of 18 is only a little more than 4.')],
  turn: [
    { q: 'Between which two whole numbers is √110?', a: '10 and 11',
      why: 'Step 1: 10² = 100 and 11² = 121.\nStep 2: 110 is between 100 and 121.\nStep 3: So √110 is between 10 and 11.',
      wrong: [['11 and 12', 'What is 11²? Is it more or less than 110?'], ['9 and 10', 'What is 10²? Is it more or less than 110?'], ['54 and 56', 'You took half of 110. Which number gives 110 when you square it?']] },
    { q: 'Which number is closest to √40?', a: '6.3',
      why: 'Step 1: 6² = 36 and 7² = 49, so √40 is between 6 and 7.\nStep 2: 6.3² = 39.69 and 6.4² = 40.96.\nStep 3: 39.69 is closer to 40, so √40 is about 6.3.',
      wrong: [['6.4', 'What is 6.4²? How far away from 40 is it?'], ['6.1', 'What is 6.1²? Is it close to 40?'], ['20', 'You took half of 40. What is 20²?']] }],
  tip: 'Find the perfect squares on both sides. Then try tenths.' });

T('exp', {
  emoji: '⚡', title: 'What does a negative exponent mean?',
  about: 'A negative exponent does not make a number negative. It tells you to divide: 2⁻³ = 1/2³ = 1/8.',
  hook: 'You know that 2³ means 2 × 2 × 2 = 8. But what could 2⁻³ mean? You cannot write “minus three” factors. Look at a pattern instead. 2³ = 8, 2² = 4, 2¹ = 2. Each time the exponent goes down by 1, you divide by 2. Go on: 2⁰ = 1, 2⁻¹ = 1/2, 2⁻² = 1/4, 2⁻³ = 1/8. So a positive exponent tells you how often to multiply by 2, and a negative exponent tells you how often to divide by 2. The number gets smaller and smaller, but it never gets negative.',
  pic: null, ask: 'What is 3⁻²?',
  fig: { k: 'card', t: 'Powers of 3', s: 'Divide by 3 at each step.', rows: [['3²', '9'], ['3¹', '3'], ['3⁰', '1'], ['3⁻¹', '1/3'], ['=3⁻²', '?']] },
  cap: 'From one row to the next, the exponent goes down by 1.',
  bridge: 'The dust mite showed you a power of 10. The same idea works with every base, so now look at powers of 3.',
  steps: ['Look at the first rows: 9 ÷ 3 = 3, and 3 ÷ 3 = 1. You divide by 3 at each step.', 'The next step is 1 ÷ 3 = 1/3. That is 3⁻¹.', 'One more step: 1/3 ÷ 3 = 1/9. That is 3⁻².', 'The short way: 3⁻² = 1/3² = 1/9.'],
  ans: '3⁻² = 1/9.',
  watch: [
    w('a tiny animal', 'A dust mite is about 10⁻⁴ meter long. Write its length as a fraction and as a decimal.',
      'The minus sign in the exponent means that you divide 1 by the power: 10⁻⁴ = 1/10⁴. | 10⁴ = 10,000, so it is 1/10,000 of a meter. | As a decimal, 1 ÷ 10,000 = 0.0001.',
      'A dust mite is about 1/10,000 of a meter long. That is 0.0001 meter.', 'Do not write −40 or −10,000. The length is a small number, not a negative one.'),
    w('paper sizes', 'If you cut a large sheet of paper in half again and again, each piece is 2⁻¹, 2⁻², 2⁻³ and so on of the large sheet. What part of the large sheet is a piece after 5 cuts, and how many of these pieces make the large sheet?',
      'After 5 cuts, a piece is 2⁻⁵ of the large sheet. | 2⁻⁵ = 1/2⁵, and 2⁵ = 2 × 2 × 2 × 2 × 2 = 32. | So one piece is 1/32 of the large sheet.',
      'Each piece is 1/32 of the large sheet, so 32 of the pieces make the large sheet.', 'Do not say 1/10. The 5 counts how often you cut the paper in half. It is not multiplied by 2.')],
  turn: [
    { q: 'What is 4⁻³?', a: '1/64',
      why: 'Step 1: The negative exponent means divide: 4⁻³ = 1/4³.\nStep 2: 4³ = 4 × 4 × 4 = 64.\nStep 3: So 4⁻³ = 1/64.',
      wrong: [['−64', 'Is the minus sign in the base or in the exponent?'], ['1/12', 'You multiplied 4 by 3. What is 4³?'], ['−12', 'What does an exponent count?']] },
    { q: 'Which power is equal to 1/1,000?', a: '10⁻³',
      why: 'Step 1: 1,000 = 10 × 10 × 10 = 10³.\nStep 2: 1/10³ = 10⁻³.',
      wrong: [['−10³', 'That is −1,000. Is 1/1,000 a negative number?'], ['10³', 'That is 1,000. How do you show that you divide?'], ['10⁻⁴', 'How many zeros does 1,000 have?']] }],
  lead: 'The laws of exponents also work with negative numbers. The next lesson shows how.',
  tip: 'A minus sign in the exponent means: divide.' }, {
  emoji: '🧮', title: 'The laws with negative exponents',
  about: 'Multiply powers: add the exponents. Divide powers: subtract them. Power of a power: multiply them. The bases must be the same.',
  hook: 'An exponent counts factors. If you multiply 5² by 5³, you put 2 and 3 factors together, so you get 5⁵. If you divide 5⁶ by 5², you take 2 factors away, so you get 5⁴. The same rules work if an exponent is negative or 0. You only have to be careful with the signs. If the bases are different, such as 4 and 2, first try to write them with the same base: 4 = 2².',
  pic: null, ask: 'How many times as heavy as the ant is the mouse?',
  fig: { k: 'card', t: 'Weights in kilograms', s: 'Rounded to powers of 10', rows: [['Mouse', '10⁻² kilogram'], ['Ant', '10⁻⁵ kilogram'], ['Flea', '10⁻⁶ kilogram']] },
  cap: 'All three weights are powers of 10, so you can compare them with the exponents.',
  bridge: 'With the powers of 6, you added a negative exponent. To compare the mouse with the ant, you divide, so you subtract one.',
  steps: ['“How many times as heavy” means that you divide: 10⁻² ÷ 10⁻⁵.', 'The bases are the same, so subtract the exponents: −2 − (−5) = −2 + 5 = 3.', 'So it is 10³, and that is 1,000.'],
  ans: 'The mouse is about 1,000 times as heavy as the ant.',
  watch: [
    w('multiply', 'What is 6⁴ × 6⁻⁶? Write it as a power and as a fraction.',
      'The powers have the same base and are multiplied, so add the exponents: 4 + (−6) = −2. | It is 6⁻². | The negative exponent means divide: 6⁻² = 1/6² = 1/36.',
      '6⁴ × 6⁻⁶ = 6⁻² = 1/36.', 'Do not multiply the bases. The 6 stays, and only the exponents change.'),
    w('different bases', 'What is (2³)⁻² × 4⁵? Write it as a power of 2.',
      'For a power of a power, multiply the exponents: (2³)⁻² = 2⁻⁶, because 3 × (−2) = −6. | Write 4 as a power of 2: 4⁵ = (2²)⁵ = 2¹⁰. | Multiply: 2⁻⁶ × 2¹⁰ = 2⁴, because −6 + 10 = 4.',
      '(2³)⁻² × 4⁵ = 2⁴, and that is 16.', 'Do not add the exponents of 2 and 4 right away. The bases must be the same first.')],
  turn: [
    { q: 'What is 8⁻³ ÷ 8⁻⁵?', a: '64',
      why: 'Step 1: The powers are divided, so subtract the exponents: −3 − (−5) = 2.\nStep 2: 8² = 64.',
      wrong: [['1/64', 'What is −3 − (−5)? Is it positive or negative?'], ['8⁻⁸', 'You added the exponents. What do you do if you divide?'], ['16', 'You found 8². What does the exponent 2 mean?']] },
    { q: 'Write 9² × 3⁻⁵ as a power of 3.', a: '3⁻¹',
      why: 'Step 1: 9 = 3², so 9² = (3²)² = 3⁴.\nStep 2: Multiply: 3⁴ × 3⁻⁵ = 3⁻¹, because 4 + (−5) = −1.',
      wrong: [['3⁻³', 'You used 9² = 3². What is 9 as a power of 3?'], ['27⁻³', 'You multiplied the bases. How can you write 9 with the base 3?'], ['3⁹', 'What is 4 + (−5)?']] }],
  tip: 'First make the bases the same. Then work only with the exponents.' });

}
