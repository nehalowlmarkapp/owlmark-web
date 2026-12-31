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

T('sci', {
  emoji: '🔭', title: 'Write very large and very small numbers',
  about: 'Scientific notation is a short way to write very large and very small numbers: a number that is at least 1 and less than 10, times a power of 10.',
  hook: 'Light travels about 9,460,000,000,000 kilometers in one year. Can you read that number? It is easy to lose a zero. So scientists write 9.46 × 10¹². The first number is at least 1 and less than 10. The exponent tells how many places the decimal point moves. Tiny numbers work in the same way. A virus is about 0.0000001 meter wide. That is 1 divided by 10 seven times, so you write 1 × 10⁻⁷. A positive exponent belongs to a large number, and a negative exponent belongs to a number between 0 and 1.',
  pic: null, ask: 'How do you write the two weights in scientific notation?',
  fig: { k: 'card', t: 'Animal weights', s: 'Rounded', rows: [['Blue whale', '150,000 kilograms'], ['Fruit fly', '0.0000009 kilogram']] },
  cap: 'One number is very large, and the other one is very small.',
  bridge: 'The number of bytes was large, so its exponent was positive. The two animals give you a large number and a tiny one.',
  steps: ['For the whale, the first number must be 1.5. From 150,000 to 1.5, the decimal point moves 5 places.', '150,000 is a large number, so the exponent is positive: 1.5 × 10⁵.', 'For the fly, the first number must be 9. From 0.0000009 to 9, the decimal point moves 7 places.', '0.0000009 is less than 1, so the exponent is negative: 9 × 10⁻⁷.'],
  ans: 'The blue whale weighs about 1.5 × 10⁵ kilograms, and the fruit fly weighs about 9 × 10⁻⁷ kilogram.',
  watch: [
    w('a phone', 'A phone can hold 256,000,000,000 bytes. Write this number in scientific notation.',
      'The first number must be at least 1 and less than 10, so it is 2.56. | From 256,000,000,000 to 2.56, the decimal point moves 11 places. | The number is large, so the exponent is positive.',
      'The phone can hold 2.56 × 10¹¹ bytes.', 'Do not write 256 × 10⁹. It is the same number, but 256 is not less than 10, so it is not in scientific notation.'),
    w('back to a decimal', 'A calculator shows 3.8E-5. Write this number as a decimal.',
      'On a calculator, E stands for “times 10 to the power”. So the number is 3.8 × 10⁻⁵. | The exponent is −5, so divide by 10 five times. | Move the decimal point 5 places to the left, and fill the empty places with zeros: 0.000038.',
      '3.8E-5 is 0.000038.', 'Do not write five zeros after the decimal point. The digit 3 is in the fifth place, so only four zeros come before it.')],
  turn: [
    { q: 'How do you write 0.00604 in scientific notation?', a: '6.04 × 10⁻³',
      why: 'Step 1: The first number must be at least 1 and less than 10: 6.04.\nStep 2: From 0.00604 to 6.04, the decimal point moves 3 places.\nStep 3: 0.00604 is less than 1, so the exponent is negative: 6.04 × 10⁻³.',
      wrong: [['6.04 × 10³', 'Is 0.00604 a large number or a small number?'], ['6.04 × 10⁻²', 'You counted the zeros after the point. How many places does the point move?'], ['60.4 × 10⁻⁴', 'Is the first number less than 10?']] },
    { q: 'What is 7.25 × 10⁶ as an ordinary number?', a: '7,250,000',
      why: 'Step 1: The exponent is 6, so move the decimal point 6 places to the right.\nStep 2: Two of the places are the digits 2 and 5. Fill the other four with zeros.\nStep 3: The number is 7,250,000.',
      wrong: [['725,000,000', 'You added six zeros after 725. How many places must the point move?'], ['725,000', 'How many places did you move the point?'], ['0.00000725', 'What does a positive exponent tell you?']] }],
  lead: 'Now you can write the numbers. The next lesson shows how to multiply and divide them.' ,
  tip: 'Large number: positive exponent. Number between 0 and 1: negative exponent.' }, {
  emoji: '⚖️', title: 'Multiply, divide and compare',
  about: 'Work in two parts. Multiply or divide the first numbers, and add or subtract the exponents. At the end, check that the first number is at least 1 and less than 10.',
  hook: 'To multiply 200 by 3,000, you do not write long rows of zeros. You think: 2 × 3 = 6, and then you take care of the zeros. Scientific notation does the same. Multiply the first numbers, and add the exponents: (2 × 10²) × (3 × 10³) = 6 × 10⁵. To divide, divide the first numbers, and subtract the exponents. Dividing also answers a question that you see again and again: how many times as large is one number as another one?',
  pic: null, ask: 'How many times as many people live in the country as in the town?',
  fig: { k: 'card', t: 'People', s: 'A made-up country', rows: [['Whole country', '3 × 10⁸'], ['Capital city', '7.2 × 10⁶'], ['One small town', '4 × 10⁴']] },
  cap: 'You need only two of the three rows.',
  bridge: 'For the coins, you multiplied and added the exponents. To compare the country with the town, divide and subtract the exponents.',
  steps: ['“How many times as many” means that you divide: (3 × 10⁸) ÷ (4 × 10⁴).', 'Divide the first numbers: 3 ÷ 4 = 0.75.', 'Subtract the exponents: 8 − 4 = 4. So it is 0.75 × 10⁴.', '0.75 is less than 1. Move the point one place, and take one away from the exponent: 7.5 × 10³. That is 7,500.'],
  ans: '7,500 times as many people live in the whole country as in the small town.',
  watch: [
    w('a coin factory', 'A mint makes 3.5 × 10⁷ coins each day. How many coins does it make in 300 days? Write the answer in scientific notation.',
      'Write 300 in scientific notation: 3 × 10². | Multiply the first numbers: 3.5 × 3 = 10.5. Add the exponents: 7 + 2 = 9. So it is 10.5 × 10⁹. | 10.5 is not less than 10. Write 10.5 as 1.05 × 10, and add 1 to the exponent.',
      'The mint makes 1.05 × 10¹⁰ coins in 300 days. That is about 10 and a half billion.', 'Do not stop at 10.5 × 10⁹. The first number must be less than 10.'),
    w('small numbers', 'A human hair is 8 × 10⁻⁵ meter wide. A spider’s thread is 4 × 10⁻⁶ meter wide. How many times as wide as the thread is the hair?',
      'Divide the first numbers: 8 ÷ 4 = 2. | Subtract the exponents: −5 − (−6) = −5 + 6 = 1. So 10¹ is left. | 2 × 10 = 20.',
      'The hair is 20 times as wide as the spider’s thread.', 'Do not write −5 − 6 = −11. You subtract a negative number, so you add 6.')],
  turn: [
    { q: 'What is (4 × 10⁵) × (6 × 10³) in scientific notation?', a: '2.4 × 10⁹',
      why: 'Step 1: Multiply the first numbers: 4 × 6 = 24.\nStep 2: Add the exponents: 5 + 3 = 8. So it is 24 × 10⁸.\nStep 3: 24 is not less than 10, so write 2.4 × 10⁹.',
      wrong: [['24 × 10⁸', 'The value is right. But is 24 less than 10?'], ['2.4 × 10⁷', '24 = 2.4 × 10. Does the exponent go up or down by 1?'], ['2.4 × 10¹⁶', 'Did you multiply the exponents?']] },
    { q: 'How many times as large as 5 × 10⁻³ is 2 × 10²?', a: '40,000 times',
      why: 'Step 1: Divide the first numbers: 2 ÷ 5 = 0.4.\nStep 2: Subtract the exponents: 2 − (−3) = 5. So it is 0.4 × 10⁵.\nStep 3: 0.4 × 100,000 = 40,000.',
      wrong: [['0.04 times', 'What is 2 − (−3)?'], ['400,000 times', '2 ÷ 5 is 0.4, not 4.'], ['4,000 times', 'What is 0.4 × 100,000?']] }],
  lead: 'Adding and subtracting works in a different way. The last lesson of this topic shows how.',
  tip: 'Multiply: add the exponents. Divide: subtract the exponents. Then check the first number.' }, {
  emoji: '➕', title: 'Add and subtract', re: '\\) [+−] \\(|adds|how many more|how much more|in all',
  about: 'To add or subtract in scientific notation, first write both numbers with the same power of 10. Then add or subtract the first numbers. The power of 10 stays.',
  hook: '3 dollars plus 5 dollars is 8 dollars. But 3 dollars plus 5 cents is not 8 of anything. First you must use the same unit. It is the same with powers of 10. 3 × 10⁶ means 3 millions, and 5 × 10⁵ means 5 hundred thousands. Before you add them, write both with the same power of 10: 5 × 10⁵ = 0.5 × 10⁶. Now you have 3 millions plus 0.5 millions, and that is 3.5 × 10⁶.',
  pic: null, ask: 'How many more people came to the park in the summer than in the winter?',
  fig: { k: 'card', t: 'Visitors to a national park', s: 'Last year', rows: [['Winter', '4 × 10⁵'], ['Spring', '1.1 × 10⁶'], ['Summer', '2.7 × 10⁶']] },
  cap: 'The exponents of the summer and the winter are not the same.',
  bridge: 'For the two planets, you changed one number and then added. In the park, change one number and then subtract.',
  steps: ['“How many more” means subtract: 2.7 × 10⁶ − 4 × 10⁵.', 'Write the winter number with 10⁶: 4 × 10⁵ = 0.4 × 10⁶.', 'Subtract the first numbers: 2.7 − 0.4 = 2.3. The power of 10 stays.'],
  ans: '2.3 × 10⁶ more people came in the summer than in the winter. That is 2,300,000.',
  watch: [
    w('two planets', 'Earth’s mass is about 6 × 10²⁴ kilograms. The mass of Mars is about 6.4 × 10²³ kilograms. What is the mass of both planets together?',
      'Write both numbers with the same power of 10: 6.4 × 10²³ = 0.64 × 10²⁴. | Add the first numbers: 6 + 0.64 = 6.64. | The power of 10 stays: 6.64 × 10²⁴.',
      'Together, the two planets have a mass of about 6.64 × 10²⁴ kilograms.', 'Do not add 6 + 6.4 = 12.4. The 6.4 counts something that is ten times as small.'),
    w('when the sum gets too large', 'A streaming service had 7.8 × 10⁷ users in one country and 4.5 × 10⁷ in another one. How many users is that in all?',
      'The powers of 10 are the same, so add the first numbers: 7.8 + 4.5 = 12.3. | The sum is 12.3 × 10⁷. | 12.3 is not less than 10, so write 1.23 × 10⁸.',
      'The service had 1.23 × 10⁸ users in all. That is 123 million.', 'Do not add the exponents. 7 + 7 = 14 is right only when you multiply.')],
  turn: [
    { q: 'What is (5.2 × 10⁴) + (3 × 10³) in scientific notation?', a: '5.5 × 10⁴',
      why: 'Step 1: Use the same power of 10: 3 × 10³ = 0.3 × 10⁴.\nStep 2: Add the first numbers: 5.2 + 0.3 = 5.5.\nStep 3: The power of 10 stays: 5.5 × 10⁴.',
      wrong: [['8.2 × 10⁴', 'Do the 5.2 and the 3 count the same thing?'], ['8.2 × 10⁷', 'You added the exponents. When do you do that?'], ['5.23 × 10⁴', 'What is 3 × 10³ as a number times 10⁴?']] },
    { q: 'What is (6.1 × 10⁸) − (5.7 × 10⁸) in scientific notation?', a: '4 × 10⁷',
      why: 'Step 1: The powers of 10 are the same, so subtract the first numbers: 6.1 − 5.7 = 0.4.\nStep 2: So it is 0.4 × 10⁸.\nStep 3: 0.4 is less than 1, so write 4 × 10⁷.',
      wrong: [['0.4 × 10⁸', 'The value is right. But is 0.4 at least 1?'], ['4 × 10⁸', '6.1 − 5.7 is 0.4, not 4.'], ['4 × 10⁹', '0.4 = 4 × 10⁻¹. Does the exponent go up or down by 1?']] }],
  tip: 'Same power of 10 first. Then add or subtract the first numbers.' });

T('ooo', {
  emoji: '🧗', title: 'Powers, roots and signs in the right order',
  about: 'First parentheses, then powers and roots, then × and ÷ from left to right, and at the end + and − from left to right.',
  hook: 'If you see 2 + 3 × 4², where do you start? If each person started in a different place, each one would get a different answer. So there is one order for the whole world. First come parentheses. Then come powers and roots. Then you multiply and divide, from left to right. At the end, you add and subtract, from left to right. In grade 8, you have to watch two things. A root sign works like parentheses: work out what is under it first. And an exponent belongs only to what it touches: −3² is −9, but (−3)² is 9.',
  pic: null, ask: 'What is the value of 3 + 2 × (4 − 7)² − √16?',
  fig: { k: 'card', t: '3 + 2 × (4 − 7)² − √16', s: 'One step in each row', rows: [['Parentheses', '3 + 2 × (−3)² − √16'], ['Power and root', '3 + 2 × 9 − 4'], ['Multiply', '3 + 18 − 4'], ['=Add and subtract', '?']] },
  cap: 'In each row, only one kind of step is done. The rest is copied.',
  bridge: 'For the stone, the root came first and × came after it. This expression has parentheses, a power AND a root.',
  steps: ['Parentheses first: 4 − 7 = −3.', 'Then the power and the root: (−3)² = 9 and √16 = 4.', 'Then multiply: 2 × 9 = 18.', 'At the end, add and subtract from left to right: 3 + 18 = 21, and 21 − 4 = 17.'],
  ans: 'The value is 17.',
  watch: [
    w('a falling stone', 'If you drop a stone from a height of h feet, it hits the ground with a speed of 8 × √h feet per second. How fast is a stone that falls from a height of 225 feet?',
      'Put in 225 for h: 8 × √225. | The root comes before multiplying: √225 = 15, because 15 × 15 = 225. | Multiply: 8 × 15 = 120.',
      'The stone hits the ground with a speed of 120 feet per second.', 'Do not multiply 8 × 225 first. The root sign covers only the 225.'),
    w('two minus signs', 'What is −6² + (−6)²?',
      'In −6², the exponent belongs only to the 6. So it is −(6 × 6) = −36. | In (−6)², the minus sign is in the parentheses. So it is −6 × (−6) = 36. | Add: −36 + 36 = 0.',
      'The value is 0.', 'Do not read −6² as (−6)². Without parentheses, the minus sign waits until the power is done.')],
  turn: [
    { q: 'What is 50 − 2 × 4²?', a: '18',
      why: 'Step 1: The power comes first: 4² = 16.\nStep 2: Then multiply: 2 × 16 = 32.\nStep 3: At the end, subtract: 50 − 32 = 18.',
      wrong: [['768', 'You subtracted first. Which steps come before subtracting?'], ['−14', 'You multiplied 2 × 4 first. Which number does the exponent belong to?'], ['34', '4² is 4 × 4, not 4 × 2.']] },
    { q: 'What is (−5)² − 5²?', a: '0',
      why: 'Step 1: (−5)² = −5 × (−5) = 25.\nStep 2: 5² = 25.\nStep 3: 25 − 25 = 0.',
      wrong: [['−50', 'The minus sign is in the parentheses. What is −5 × (−5)?'], ['50', 'You added. Which sign is between the two powers?'], ['−20', 'What does the exponent 2 mean?']] }],
  lead: 'A root sign can cover a whole calculation. The next lesson shows what to do then.',
  tip: 'Parentheses, powers and roots, × and ÷, + and −.' }, {
  emoji: '√', title: 'What is under the root sign?',
  about: 'A root sign and a fraction bar work like parentheses. First work out everything under the root, then take the root.',
  hook: 'What is √(9 + 16)? You could take two roots, 3 + 4 = 7. But is that right? Work under the root first: 9 + 16 = 25, and √25 = 5. So 7 is wrong. The root sign works like parentheses. It says: first finish everything under me, and then take the root. A fraction bar works in the same way. Finish the top, finish the bottom, and then divide.',
  pic: null, ask: 'How much ribbon does Lea save if she cuts straight across the box lid?',
  fig: { k: 'card', t: 'Ribbon on a box lid', s: 'The lid is 15 inches long and 8 inches wide.', rows: [['Along two sides', '15 + 8'], ['Straight across', '√(15² + 8²)']] },
  cap: 'The rule for “straight across” has two powers and a plus sign under the root.',
  bridge: 'In the skid rule, you multiplied under the root first. On the lid, there are powers and a sum under the root.',
  steps: ['Along two sides: 15 + 8 = 23 inches.', 'Straight across, work under the root first. The powers come before adding: 15² = 225 and 8² = 64.', 'Add: 225 + 64 = 289. Then take the root: √289 = 17 inches.', 'Compare: 23 − 17 = 6.'],
  ans: 'Straight across, Lea uses only 17 inches of ribbon. That saves 6 inches.',
  watch: [
    w('skid marks', 'Police find the speed of a car from its skid marks: speed = √(20 × length). The length is in feet, and the speed is in miles per hour. A car left marks that are 125 feet long. How fast was it?',
      'Put in 125 for the length: √(20 × 125). | Multiply under the root first: 20 × 125 = 2,500. | Take the root: √2,500 = 50, because 50 × 50 = 2,500.',
      'The car was going 50 miles per hour.', 'Do not take the root of 20 alone. The root sign covers the whole product.'),
    w('a fraction bar', 'What is (√49 + 5) ÷ (2³ − 4)?',
      'Finish the first parentheses: √49 = 7, and 7 + 5 = 12. | Finish the second parentheses: 2³ = 8, and 8 − 4 = 4. | Divide: 12 ÷ 4 = 3.',
      'The value is 3.', 'Do not write √49 + 5 ÷ 2³ − 4 without parentheses. Then you would have to divide first.')],
  turn: [
    { q: 'What is √(6² + 8²)?', a: '10',
      why: 'Step 1: Work under the root first. The powers: 6² = 36 and 8² = 64.\nStep 2: Add: 36 + 64 = 100.\nStep 3: Take the root: √100 = 10.',
      wrong: [['14', 'You took two roots: 6 + 8. What do you do under the root first?'], ['100', 'That is the number under the root. What is its square root?'], ['50', 'A square root is not a half. Which number times itself is 100?']] },
    { q: 'What is 3 × √(30 − 5) − 2²?', a: '11',
      why: 'Step 1: Work under the root first: 30 − 5 = 25, and √25 = 5.\nStep 2: The power: 2² = 4.\nStep 3: Multiply: 3 × 5 = 15.\nStep 4: Subtract: 15 − 4 = 11.',
      wrong: [['3', 'You subtracted 4 from the root first. What comes before subtracting?'], ['71', 'You forgot the root. What is √25?'], ['19', 'You added 4. Which sign is in front of 2²?']] }],
  tip: 'Finish everything under the root. Then take the root.' });

}
