/* ===== Owl Notes: two practice topics that had no note (main-features review, 2026-12-29) =====
   Grade 5 pct: the bonus topic "percents" (a head start on grade 6: Common Core 6.RP.A.3c, Maryland 6.AT.A.4). See items/g5-pct.js.
   Grade 7 urate: unit rates when the amounts are fractions (7.RP.A.1). See items/gap-g7.js.
   All wording, numbers and pictures are Owlmark's own. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl, svg, T, SUN } = K, B = 'font-weight="700"', NOTES = window.OWL_NOTES, G = window.OWL_NOTE_GROUPS;
const add = (set, grp, k, n) => { const g = G[set].groups.find(x => x[0] === grp); if (!g || NOTES[set][k]) throw new Error('note ' + set + '.' + k); NOTES[set][k] = n; g[1].push(k); };
const box = (x, y, w, h, on, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${SUN}" fill-opacity="${on}" stroke-width="1.5"/>` + (s ? T(x + w / 2, y + h / 2 + 4, s, B) : '');

add('5', 'Fractions', 'pct', { name: 'Percents: a head start',
  big: 'You know that 1⁄2 and 5⁄10 are the same amount. A percent is one more way to write a fraction. Percent means "out of 100", so 25% is 25⁄100, or 1⁄4. Percents are a grade 6 skill, and you are ready to start.',
  words: [['Percent (%)', 'Out of 100. 40% means 40 out of every 100.'], ['Whole', 'All of it. The whole is always 100%.'], ['Hundredth', 'One of 100 equal parts. 1% is one hundredth, or 0.01.'], ['Bar model', 'A bar cut into equal parts that stand for the whole.'], ['Discount', 'The part taken off a price.'], ['Part', 'The piece of the whole you are asked about.']],
  rules: ['100% is the whole. 50% is half of it.', '25% is one fourth. 75% is three fourths.', 'For 10%, divide the whole by 10.', 'Build other percents from 10%. For 30%, take 10% three times. For 5%, take half of 10%.', 'To write a percent as a decimal, think of hundredths: 35% = 35⁄100 = 0.35.'],
  pic: svg(96, Array.from({ length: 10 }, (_, i) => box(20 + i * 28, 28, 28, 34, i < 3 ? .75 : .08, '6')).join('') + T(160, 16, 'The whole bar is 60', B) + T(20, 80, '0%') + T(104, 80, '30%', B) + T(160, 80, '50%') + T(300, 80, '100%')), cap: 'Ten equal parts make 60, so each part (10%) is 6. Three parts (30%) are 18.',
  ex: { q: 'What is 20% of 45?', steps: ['Start with 10%. Divide 45 by 10: 4.5.', '20% is two times 10%.', '4.5 + 4.5 = 9.'], a: '9' },
  ex2: { q: 'Test style. A $40 coat is on sale for 25% off. What is the sale price?', steps: ['25% is one fourth. 40 ÷ 4 = 10.', 'The discount is $10. That is not the answer yet.', 'The sale price is what is left: 40 − 10 = 30.', 'Check: you pay 75%, and three fourths of 40 is 30. ✓'], a: '$30' },
  watch: 'Do not read 8% as 0.8. Percent means hundredths, so 8% is 0.08. The decimal 0.8 is 80%.',
  tip: 'Find 10% first. It opens the door to almost every other percent.',
  test: 'Percents are on grade 6 tests in most states. In grade 5 this is extra practice, so take your time with it.',
  life: 'You see percents on a phone battery, on sale signs and on test scores.',
  links: ['addf', 'multf', 'decmd'],
  quick: [['What is 50% of 18?', '9'], ['Write 7% as a decimal.', '0.07'], ['What is 10% of 230?', '23'], ['Which is more, 3⁄5 or 55%?', '3⁄5 (it is 60%)'], ['Challenge: 30% of a number is 12. What is the number?', '40 (10% is 4)']] });

add('7', 'Ratios, proportions and percents', 'urate', { name: 'Unit rates with fractions',
  big: 'You already know that 120 miles in 2 hours is 60 miles in one hour. The same idea works when the amounts are fractions. To find the rate for ONE, divide by the amount that should become 1. For example, 1⁄2 mile in 1⁄4 hour is 1⁄2 ÷ 1⁄4 = 2 miles in one hour.',
  words: [['Rate', 'A comparison of two amounts with different units, such as miles and hours.'], ['Unit rate', 'The amount for exactly one of the other unit.'], ['Per', 'For each one. "Miles per hour" means miles for one hour.'], ['Complex fraction', 'A fraction that has a fraction on the top, on the bottom, or both.'], ['Reciprocal', 'A fraction turned upside down. The reciprocal of 2⁄3 is 3⁄2.'], ['Mixed number', 'A whole number and a fraction together, such as 1 1⁄2.']],
  rules: ['Say the rate in words first. "Cups per batch" means cups ÷ batches.', 'Divide by the amount that comes after "per".', 'Change mixed numbers to improper fractions before you divide.', 'To divide by a fraction, multiply by its reciprocal.', 'A line between two fractions means divide: the top fraction ÷ the bottom fraction.'],
  pic: svg(112, [0, 1, 2, 3].map(i => box(20 + i * 70, 34, 70, 32, i ? .12 : .75, '½ mi') + T(55 + i * 70, 84, '¼ h')).join('') + T(160, 20, '½ mile in every ¼ hour', B) + T(160, 106, 'one hour = 4 quarter hours = 2 miles', B)), cap: 'Four quarter hours fit in one hour. Each one adds 1⁄2 mile, so the unit rate is 2 miles per hour.',
  ex: { q: 'A pump fills 3⁄4 of a tank in 1⁄2 hour. How many tanks does it fill in one hour?', steps: ['You want tanks per hour, so divide tanks by hours.', '3⁄4 ÷ 1⁄2 = 3⁄4 × 2⁄1.', '3⁄4 × 2 = 6⁄4 = 1 1⁄2.'], a: '1 1⁄2 tanks per hour' },
  ex2: { q: 'Test style. Lea walks 2 1⁄4 miles in 3⁄4 hour. Omar walks 1 3⁄4 miles in 1⁄2 hour. Who walks faster, and by how much?', steps: ['Lea: 9⁄4 ÷ 3⁄4 = 9⁄4 × 4⁄3 = 3 miles per hour.', 'Omar: 7⁄4 ÷ 1⁄2 = 7⁄4 × 2 = 3 1⁄2 miles per hour.', 'Both rates are now for one hour, so you can compare them.', '3 1⁄2 − 3 = 1⁄2.'], a: 'Omar, by 1⁄2 mile per hour' },
  watch: 'Be careful not to divide the wrong way round. For miles per hour, the hours go on the bottom. If you divide hours by miles, you get the time for one mile.',
  tip: 'The word after "per" is the number you divide by.',
  test: 'You may be asked for a unit rate, or to compare two people or two stores. You may also need to choose the division that gives the rate.',
  life: 'You use unit rates when you change a recipe, compare walking speeds or work out how long a job will take.',
  links: ['propr', 'propw', 'units'],
  quick: [['1⁄3 cup of oil makes 1⁄2 batch. How many cups make one batch?', '2⁄3 cup'], ['A turtle goes 3⁄4 yard in 1⁄4 minute. How many yards in one minute?', '3 yards'], ['Write (5⁄6) over (2⁄3) as a division and solve it.', '5⁄6 ÷ 2⁄3 = 1 1⁄4'], ['You read 2⁄5 of a book in 4 days. What part is that per day?', '1⁄10 of the book'], ['Challenge: You paint 1⁄6 of a wall in 1⁄4 hour. How long does the whole wall take?', '1 1⁄2 hours']] });

/* Grade 3 unk: missing numbers and true equations with × and ÷ (3.OA.A.4; Florida MA.3.AR.2.2 and 2.3). See items/gap-k3.js. */
add('3', 'Multiplication and division', 'unk', { name: 'Missing numbers in × and ÷ equations',
  big: 'An equation is like a balance scale. The equal sign means that both sides are worth the same. When one number is hidden, the other numbers help you find it. Multiplying and dividing undo each other, so you can use one to solve the other.',
  words: [['Equation', 'A number sentence with an equal sign, such as 3 × 5 = 15.'], ['Equal sign (=)', 'It means "is the same as".'], ['Unknown', 'The number you do not know yet. It can be a box, a letter or a question mark.'], ['Factor', 'A number you multiply. In 3 × 5, the factors are 3 and 5.'], ['Product', 'The answer when you multiply. It is the total.'], ['Fact family', 'The four facts that use the same three numbers.']],
  rules: ['Say the equation in words first. ☐ × 4 = 28 means "some number of groups of 4 is 28".', 'If a factor is missing, divide the total. In ☐ × 4 = 28, the box is 28 ÷ 4 = 7.', 'If the total is missing, multiply. In ☐ ÷ 5 = 6, the box is 6 × 5 = 30.', 'If the number you divide by is missing, divide the total by the answer. In 42 ÷ ☐ = 7, the box is 42 ÷ 7 = 6.', 'Put your number in the box and check that the equation is true.'],
  pic: svg(112, box(20, 14, 280, 32, .7, '28 in all') + [0, 1, 2, 3].map(i => box(20 + i * 70, 50, 70, 32, .15, '☐')).join('') + T(160, 102, '4 equal parts make 28, so each part is 7', B)), cap: 'The bar shows 4 × ☐ = 28 and 28 ÷ 4 = ☐. Both equations have the same missing number: 7.',
  ex: { q: 'What number goes in the box? ☐ ÷ 3 = 8', steps: ['The number in the box is shared into 3 equal groups, and each group gets 8.', 'So the box holds the total. Multiply to put the groups back together.', '8 × 3 = 24. Check: 24 ÷ 3 = 8.'], a: '24' },
  ex2: { q: 'Test style. What number makes this equation true? 6 × ☐ = 3 × 8', steps: ['Start with the side that has no box: 3 × 8 = 24.', 'Now you know that 6 × ☐ is 24, too.', '24 ÷ 6 = 4. Check: 6 × 4 = 24, and 3 × 8 = 24. ✓'], a: '4' },
  watch: 'Do not divide every time you see ÷. In ☐ ÷ 3 = 9, the total is hidden. If you divide 9 by 3, you get 3, and 3 ÷ 3 is not 9. The right number is 27.',
  tip: 'Total hidden? Multiply. Part hidden? Divide.',
  test: 'You may type the missing number, choose all the true equations, or find the equation that fits a story. Always test your number in the equation.',
  life: 'You solve for an unknown when you ask, "How many packs of 6 do we need to get 24 rolls?"',
  links: ['mult', 'div', 'facts'],
  quick: [['☐ × 7 = 35', '5'], ['54 ÷ ☐ = 9', '6'], ['☐ ÷ 4 = 8', '32'], ['Is this true? 4 × 6 = 3 × 8', 'Yes. Both sides are 24.'], ['Challenge: 2 × ☐ = 36 ÷ 4 + 1', '5 (the right side is 10)']] });
})();
