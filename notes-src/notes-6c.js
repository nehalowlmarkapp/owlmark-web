/* ===== Owl Notes, grade 6 math: topics added for full coverage (Nick 2026-12-21) =====
   Nick asked that the notes cover every topic, using the most in-depth state resources or the most used textbooks as
   the model. Checklist used: the Common Core grade 6 standards (the base for most states' tests) and the public unit
   lists of two widely used programs. Five topics had no note: multi-digit division, adding and subtracting decimals,
   two-variable relationships, statistical questions and histograms, and mean absolute deviation. Only the topic
   lists were used as a checklist; all wording, examples and pictures are our own. */
(function(){
const NOTES = (window.OWL_NOTES || {})['6'], D = window.OWL_NOTE_DRAW, G = (window.OWL_NOTE_GROUPS || {})['6']; if (!NOTES || !D || !G) return;
const { tbl, svg, T, SUN } = D;
const hist = svg(150, [[3, '0–9'], [7, '10–19'], [5, '20–29'], [1, '30–39']].map(([n, l], i) => `<rect x="${70 + i * 52}" y="${118 - n * 13}" width="52" height="${n * 13}" fill="${SUN}" fill-opacity=".7" stroke-width="1.5"/>` + T(96 + i * 52, 132, l, 'font-size="10"') + T(96 + i * 52, 112 - n * 13, n, 'font-weight="700"')).join('')
  + `<line x1="70" y1="118" x2="290" y2="118" stroke-width="1.5"/><line x1="70" y1="20" x2="70" y2="118" stroke-width="1.5"/>` + T(180, 147, 'Minutes of reading', 'font-size="10"') + `<text x="22" y="72" stroke="none" font-size="10" transform="rotate(-90 22 72)" text-anchor="middle">Students</text>`);
const add = (grp, k, n) => { NOTES[k] = n; const g = G.groups.find(x => x[0] === grp); if (g) g[1].push(k); };
add('Numbers', 'div', { name: 'Dividing multi-digit numbers',
  big: 'Long division breaks a big division into small ones. You work one place at a time, from left to right, repeating the same four steps.',
  words: [['Dividend', 'The number being divided.'], ['Divisor', 'The number you divide by.'], ['Quotient', 'The answer.'], ['Remainder', 'What is left over when the division is not exact.']],
  rules: ['Repeat: Divide, Multiply, Subtract, Bring down.', 'Each remainder along the way must be smaller than the divisor.', 'Check: (quotient × divisor) + remainder = dividend.'],
  pic: tbl(['Step', 'For 1,872 ÷ 12'], [['Divide', '12 goes into 18 one time. Write 1.'], ['Multiply', '1 × 12 = 12.'], ['Subtract', '18 − 12 = 6.'], ['Bring down', 'Bring down the 7 to make 67, and start again.']]), cap: 'The first trip around the four steps.',
  ex: { q: 'Find 1,872 ÷ 12.', steps: ['18 ÷ 12 = 1, with 6 left. Bring down 7 to make 67.', '67 ÷ 12 = 5 (5 × 12 = 60), with 7 left. Bring down 2 to make 72.', '72 ÷ 12 = 6 exactly.', 'Check: 156 × 12 = 1,872. ✓'], a: '156' },
  ex2: { q: 'A school orders 1,150 pencils. They are packed in boxes of 24. How many full boxes are there, and how many pencils are left over?', steps: ['115 ÷ 24 = 4 (4 × 24 = 96), with 19 left. Bring down 0 to make 190.', '190 ÷ 24 = 7 (7 × 24 = 168), with 22 left.', 'The quotient is 47 and the remainder is 22.', 'Check: 47 × 24 = 1,128, and 1,128 + 22 = 1,150. ✓'], a: '47 full boxes, with 22 pencils left over' },
  watch: 'Do not forget to write a 0 in the quotient. In 2,015 ÷ 5, after 20 ÷ 5 = 4, the next digit (1) is too small to divide. Write 0 before you bring down the 5. The answer is 403, not 43.',
  tip: 'Does McDonald\'s Sell Burgers? Divide, Multiply, Subtract, Bring down.',
  life: 'You use long division to share a cost among many people, to pack items into boxes and to find an average.',
  test: 'In a word problem, think about what the remainder means. Sometimes you drop it (full boxes), sometimes you round up (buses needed), and sometimes it is the answer.',
  links: ['decmd', 'stats', 'rate'],
  quick: [['936 ÷ 4 = ?', '234'], ['2,015 ÷ 5 = ?', '403'], ['384 ÷ 16 = ?', '24'], ['1,000 ÷ 8 = ?', '125'], ['Challenge: 7,254 ÷ 31 = ?', '234']] });
add('Numbers', 'decas', { name: 'Adding and subtracting decimals',
  big: 'To add or subtract decimals, line up the decimal points so that each digit sits in its correct place. Then work just as you do with whole numbers.',
  words: [['Place value', 'What a digit is worth because of where it sits: ones, tenths, hundredths.'], ['Annex a zero', 'Write a 0 at the end of a decimal. It does not change the value: 12.5 = 12.50.']],
  rules: ['Line up the decimal points, one under the other.', 'Fill empty places with zeros so both numbers have the same number of decimal places.', 'Bring the decimal point straight down into the answer.'],
  pic: tbl(['', 'Tens', 'Ones', '.', 'Tenths', 'Hundredths'], [['12.5', '1', '2', '.', '5', '0'], ['+ 3.75', '', '3', '.', '7', '5'], ['Sum', '1', '6', '.', '2', '5']]), cap: 'Every digit in its own column. The 0 fills the empty hundredths place.',
  ex: { q: 'Find 12.5 + 3.75.', steps: ['Write 12.5 as 12.50 and line up the points.', 'Hundredths: 0 + 5 = 5. Tenths: 5 + 7 = 12, so write 2 and carry 1.', 'Ones: 2 + 3 + 1 = 6. Tens: 1.'], a: '16.25' },
  ex2: { q: 'Two runners finish in 58.3 seconds and 61.07 seconds. How much faster was the first runner?', steps: ['Subtract the smaller time from the larger: 61.07 − 58.3.', 'Write 58.3 as 58.30 and line up the points.', '61.07 − 58.30 = 2.77.', 'Check by adding back: 58.30 + 2.77 = 61.07. ✓'], a: '2.77 seconds' },
  watch: 'Line up the decimal points, not the last digits. In 12.5 + 3.75, the points must be stacked. The sum is 16.25.',
  tip: 'Think of money. $12.50 + $3.75 only makes sense when dollars are under dollars and cents are under cents.',
  life: 'You add and subtract decimals when you add prices, make change, compare race times and measure in metric units.',
  test: 'Whole numbers hide a decimal point at the end: 10 is 10.00. Write it in before you subtract from a whole number.',
  links: ['decmd', 'multi', 'fdp'],
  quick: [['4.6 + 2.75 = ?', '7.35'], ['10 − 3.4 = ?', '6.6'], ['0.8 + 0.25 = ?', '1.05'], ['7.02 − 0.9 = ?', '6.12'], ['Challenge: 15 − 6.38 + 2.5 = ?', '11.12']] });
add('Expressions and equations', 'twovar', { name: 'Two-variable relationships: tables, graphs and equations',
  big: 'Sometimes one quantity depends on another, like pay depending on hours worked. You can show the same relationship three ways: a table, a graph and an equation.',
  words: [['Independent variable', 'The quantity you choose or that changes on its own, such as hours worked.'], ['Dependent variable', 'The quantity that depends on the other one, such as pay.']],
  rules: ['In an equation such as p = 12h, the dependent variable usually stands alone on one side.', 'On a graph, the independent variable goes on the x-axis and the dependent variable on the y-axis.', 'To find the rule from a table, ask what you do to each x to get its y. It must work for every row.'],
  pic: tbl(['Hours, h', '1', '2', '3', '4'], [['Pay, p', '$12', '$24', '$36', '$48']]), cap: 'Pay depends on hours. Each pay is 12 times the hours, so p = 12h.',
  ex: { q: 'Tickets cost $8 each. Write an equation for the cost c of t tickets. Then find the cost of 7 tickets.', steps: ['Cost depends on the number of tickets, so c is the dependent variable.', 'Each ticket adds $8: c = 8t.', 'Put in t = 7: c = 8 × 7.'], a: 'The equation is c = 8t. Seven tickets cost $56.' },
  ex2: { q: 'A table shows the points (1, 3.5), (2, 7) and (4, 14). Write an equation for y in terms of x, then find y when x = 10.', steps: ['Test a rule on the first pair: 1 × 3.5 = 3.5.', 'Check it on the others: 2 × 3.5 = 7 and 4 × 3.5 = 14. It works for every row.', 'The equation is y = 3.5x. Put in x = 10.'], a: 'The equation is y = 3.5x. When x = 10, y = 35.' },
  watch: 'Do not mix up which variable depends on which. Ask yourself, "Which one would I look up or choose first?" That one is independent.',
  tip: 'Dependent Depends. The dependent variable is the result; the independent variable is the cause.',
  life: 'Many pairs of quantities work this way: pay and hours, distance and time, cost and number of items, a plant\'s height and its age.',
  test: 'Expect to match a table, a graph and an equation that show the same relationship. Check at least two points, not one.',
  links: ['expr', 'eq', 'coord'],
  quick: [['In d = 60t, which variable is independent?', 't'], ['If y = 4x and x = 9, what is y?', '36'], ['A table has (2, 10) and (3, 15). What is the equation?', 'y = 5x'], ['Which axis shows the independent variable?', 'The x-axis'], ['Challenge: A plant is 5 cm tall and grows 2 cm each week. Write an equation for its height h after w weeks.', 'h = 2w + 5']] });
add('Data', 'statq', { name: 'Statistical questions and histograms',
  big: 'A statistical question is one whose answers vary, so you need data to answer it. A histogram shows that data by counting how many values fall in each equal interval.',
  words: [['Statistical question', 'A question that expects many different answers, like "How tall are sixth graders?"'], ['Histogram', 'A bar graph of number data, where each bar covers an interval and the bars touch.'], ['Frequency', 'How many data values fall in an interval.']],
  rules: ['If a question has one fixed answer, it is not statistical.', 'Histogram intervals must be the same width and must not overlap.', 'A histogram shows how many values are in each interval, but not the exact values.'],
  pic: hist, cap: 'Minutes of reading for 16 students. The tallest bar shows that 7 students read for 10 to 19 minutes.',
  ex: { q: 'Which is a statistical question: "How old is my teacher?" or "How old are the teachers at my school?"', steps: ['The first has one answer. No data set is needed.', 'The second has many answers, because teachers have different ages.', 'A question with answers that vary is statistical.'], a: '"How old are the teachers at my school?"' },
  ex2: { q: 'Use the histogram above. How many students read for at least 20 minutes, and what fraction of the class is that?', steps: ['"At least 20" means the 20–29 bar and the 30–39 bar.', 'Add those bars: 5 + 1 = 6 students.', 'Find the total: 3 + 7 + 5 + 1 = 16 students.', 'Fraction: 6⁄16 = 3⁄8.'], a: '6 students, which is 3⁄8 of the class' },
  watch: 'You cannot read exact values from a histogram. You can tell that 7 students read 10 to 19 minutes. You cannot tell that anyone read exactly 15.',
  tip: 'Statistical means "it varies." If everyone you ask could give a different answer, it is statistical.',
  life: 'Statistical questions and histograms show up in surveys, sports statistics, weather records and test score reports.',
  test: 'You may be asked which question is statistical, or to find how many values are "more than" or "at most" a number. Add whole bars only.',
  links: ['stats', 'plots', 'mad'],
  quick: [['Statistical or not: "How many days are in June?"', 'Not statistical'], ['Statistical or not: "How many pets do my classmates have?"', 'Statistical'], ['In the histogram above, how many students read fewer than 10 minutes?', '3'], ['In the histogram above, which interval has the fewest students?', '30–39 minutes'], ['Challenge: In the histogram above, what percent of the students read fewer than 20 minutes?', '62.5% (10 of 16)']] });
add('Data', 'mad', { name: 'Mean absolute deviation',
  big: 'The mean absolute deviation (MAD) tells how far the values in a data set are from the mean, on average. A small MAD means the data are close together. A large MAD means they are spread out.',
  words: [['Deviation', 'How far a value is from the mean.'], ['Mean absolute deviation', 'The average of those distances.']],
  rules: ['Step 1: Find the mean.', 'Step 2: Find each value\'s distance from the mean. Distances are never negative.', 'Step 3: Find the mean of those distances.'],
  pic: tbl(['Value', '2', '4', '6', '8'], [['Distance from the mean, 5', '3', '1', '1', '3']]), cap: 'The distances add to 8. Shared among 4 values, the MAD is 2.',
  ex: { q: 'Find the mean absolute deviation of 2, 4, 6 and 8.', steps: ['Mean: 2 + 4 + 6 + 8 = 20, and 20 ÷ 4 = 5.', 'Distances from 5: 3, 1, 1 and 3.', 'Mean of the distances: 3 + 1 + 1 + 3 = 8, and 8 ÷ 4 = 2.'], a: 'The MAD is 2' },
  ex2: { q: 'Team A scored 10, 10, 11 and 9 points. Team B scored 4, 16, 8 and 12. Both have a mean of 10. Which team is more consistent?', steps: ['Team A distances from 10: 0, 0, 1, 1. Their mean is 2 ÷ 4 = 0.5.', 'Team B distances from 10: 6, 6, 2, 2. Their mean is 16 ÷ 4 = 4.', 'Compare the MADs: 0.5 is much smaller than 4.'], a: 'Team A is more consistent. Even though both teams have a mean of 10, Team A\'s scores stay much closer to it (a MAD of 0.5 compared to 4).' },
  watch: 'Do not use negative distances. A value 3 below the mean is still 3 away, so its distance is 3, not −3. If you used negatives, the distances would cancel out to 0.',
  tip: 'MAD in three words: mean, distances, mean again.',
  life: 'The MAD helps you judge how steady something is: a player\'s scores, daily temperatures or the weights of items from a machine.',
  test: 'Two data sets can share a mean and still be very different. Expect to compare their MADs and explain what the larger one tells you.',
  links: ['stats', 'abs', 'plots'],
  quick: [['The mean is 10. How far is 7 from the mean?', '3'], ['What is the MAD of 5, 5, 5, 5?', '0'], ['What is the MAD of 1, 3, 5, 7?', '2'], ['Does a larger MAD mean more spread or less?', 'More spread'], ['Challenge: Find the MAD of 6, 10 and 14, to the nearest hundredth.', '2.67']] });
/* Access (Nick 2026-12-21): about a quarter of each grade is free, and every note is included with a paid plan.
   Free picks: one or two per unit, favoring the skills families search for most. */
(window.OWL_NOTE_FREE = window.OWL_NOTE_FREE || {})['6'] = ['int', 'frmd', 'ratio', 'pct', 'eq', 'area', 'stats'];
})();
