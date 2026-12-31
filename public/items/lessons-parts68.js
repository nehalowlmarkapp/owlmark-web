/* Grade 6-8 math lesson series (2026-12-17): extra lesson parts for topics that bundle several skills.
   Same format as lessons-parts3.js. Original Owlmark content; every number checked by hand. */
{
const all = window.OWL_LESSONS || {};
const add = (g, id, ...parts) => { const L = all[g]; if (L && L[id]) L[id].parts = (L[id].parts || []).concat(parts); };

/* ---------------- Grade 6 ---------------- */
add('6', 'int',
  { title: 'Integer stories: temperature, money, elevation', re: 'temperature|°|feet|below|owes|account|elevation|sea level|debt', emoji: '🌡️',
    hook: 'Negative numbers describe real things: 5° below zero is −5, owing $20 is −20, 30 feet below sea level is −30.',
    pic: ['above zero / gain / deposit → positive', 'below zero / loss / owe / withdraw → negative', 'start −4°, rises 9° → −4 + 9 = 5°', 'diver at −30 ft rises 12 ft → −30 + 12 = −18 ft'], cap: 'Turn the words into a signed number, then add or subtract.',
    steps: ['Write the starting amount as a positive or negative number.', 'Decide if the change is up (add) or down (subtract).', 'Compute using integer rules (a number line helps).', 'Answer in words with units, and check if it makes sense.'],
    watch: [{ q: 'At 6 a.m. it was −8°F. By noon it rose 15°. What was the noon temperature?', steps: ['Start: −8.', 'Rise 15: −8 + 15.', 'On a number line, go 8 up to 0, then 7 more: 7.', 'Noon temperature: 7°F.'], a: '7°F', careful: 'Rising from a negative temperature does not make it more negative. −8 + 15 is 7, not −23.' },
      { title: 'difference', q: 'How much warmer is 12°F than −5°F?', steps: ['Difference = higher − lower.', '12 − (−5).', 'Subtracting a negative is adding: 12 + 5 = 17.', 'It is 17 degrees warmer.'], a: '17 degrees' }],
    ex: { q: 'A diver is at −30 feet. She rises 12 feet. Where is she now?', a: '−18 feet', why: 'Start: −30.\nRising means add: −30 + 12.\n−30 + 12 = −18.\nWhy? Moving up from −30 by 12 is still below sea level.' }, wrong: ['−42 feet', '18 feet', '42 feet'],
    tip: 'Draw a vertical number line, like a thermometer.' });

add('6', 'frmd',
  { title: 'Dividing fractions: keep, change, flip', re: '÷', emoji: '🔄',
    hook: 'To divide by a fraction, multiply by its reciprocal (its flip). 3/4 ÷ 1/8 asks how many eighths fit in 3/4.',
    pic: ['3/4 ÷ 1/8', 'keep 3/4, change ÷ to ×, flip 1/8 to 8/1', '3/4 × 8/1 = 24/4 = 6', '↳ six 1/8 pieces fit in 3/4'], cap: 'Keep, change, flip, then multiply.',
    steps: ['Keep the first fraction.', 'Change ÷ to ×.', 'Flip the second fraction (write its reciprocal).', 'Multiply and simplify. Change mixed numbers to improper fractions first.'],
    watch: [{ q: '2/3 ÷ 4/5 = ?', steps: ['Keep 2/3.', 'Change to ×, flip 4/5 to 5/4.', '2/3 × 5/4 = 10/12.', 'Simplify: 10/12 = 5/6.'], a: '5/6', careful: 'Flip only the SECOND fraction (the divisor). Flipping the first gives the wrong answer.' },
      { title: 'mixed numbers', q: '2 1/2 ÷ 3/4 = ?', steps: ['2 1/2 = 5/2.', '5/2 × 4/3 = 20/6.', '20/6 = 10/3.', '10/3 = 3 1/3.'], a: '3 1/3' }],
    ex: { q: '3/4 ÷ 3/8 = ?', a: '2', why: 'Keep 3/4, change to ×, flip 3/8 to 8/3.\n3/4 × 8/3 = 24/12.\n24/12 = 2.\nWhy? Two pieces of size 3/8 fit in 3/4.' }, wrong: ['9/32', '1/2', '6/12'],
    tip: 'Estimate: if the divisor is smaller than the number, the answer is more than 1.' });

add('6', 'pct',
  { title: 'Percent of a number', re: '% of \\d|percent of|tip|off|discount', emoji: '🏷️',
    hook: '25% off a $40 shirt: 25% means 25 per 100, or 1/4. A quarter of $40 is $10.',
    pic: ['10% of 40 = 4 (move the point one place left)', '25% of 40 = 1/4 of 40 = 10', '35% of 40 = 30% + 5% = 12 + 2 = 14'], cap: 'Build any percent from 10%, 5% and 1%.',
    steps: ['Start with 10%: move the decimal point one place left. 10% of 40 = 4.', 'Use a fraction when you know one: 25% is 1/4, and 1/4 of 40 = 10.', 'Build other percents from easy pieces: 35% = 30% + 5%. 30% is 3 × 4 = 12 and 5% is half of 4 = 2, so 35% of 40 = 14.', 'Or change the percent to a decimal and multiply: 0.35 × 40 = 14. Check: 14 is a sensible part of 40.'],
    watch: [{ q: 'What is 35% of 80?', steps: ['10% of 80 = 8, so 30% = 24.', '5% is half of 10%: 4.', '24 + 4 = 28.', 'Check with decimals: 0.35 × 80 = 28. ✓'], a: '28', careful: '35% of 80 is not 35 or 80 − 35. Percent means "out of 100," so multiply.' },
      { title: 'sale price', q: 'A $60 jacket is 15% off. What is the sale price?', steps: ['10% of 60 = 6; 5% = 3; so 15% = 9.', 'The discount is $9.', '60 − 9 = 51.', 'Sale price: $51.'], a: '$51' }],
    ex: { q: 'What is 20% of 45?', a: '9', why: '10% of 45 = 4.5.\n20% is double: 9.\nCheck: 0.2 × 45 = 9.\nWhy? Percents can be built from 10% pieces.' }, wrong: ['20', '25', '0.9'],
    tip: 'Find 10% first; most other percents follow from it.' });

add('6', 'ratio',
  { title: 'Ratio problems with tape diagrams', re: 'for every|ratio of|ratio|total|in all', emoji: '📐',
    hook: 'Boys to girls is 2 : 3 and there are 25 students. Draw 2 boxes and 3 boxes: 5 equal boxes share 25, so each box is 5.',
    pic: ['boys:  [ ][ ]', 'girls: [ ][ ][ ]', '5 boxes = 25 → 1 box = 5', 'boys = 10, girls = 15'], cap: 'Equal boxes turn a ratio into real numbers.',
    steps: ['Draw a box for each part of the ratio.', 'Find the total number of boxes.', 'Divide the given amount by the boxes it matches to find one box.', 'Multiply to find each quantity.'],
    watch: [{ q: 'Juice to water is 2 : 5. You use 15 cups of water. How much juice?', steps: ['Water is the 5-box part, and it is 15 cups.', '1 box = 15 ÷ 5 = 3 cups.', 'Juice is 2 boxes: 2 × 3 = 6 cups.', 'Check: 6 : 15 simplifies to 2 : 5. ✓'], a: '6 cups', careful: 'Match the given number to the RIGHT part of the ratio. Here 14 is water (the 5 part), not the total.' },
      { title: 'difference', q: 'Red to blue marbles is 3 : 7. There are 20 more blue than red. How many red?', steps: ['Blue has 7 boxes, red has 3: 4 more boxes.', '4 boxes = 20, so 1 box = 5.', 'Red = 3 × 5 = 15.', 'Check: blue = 35, and 35 − 15 = 20. ✓'], a: '15 red marbles' }],
    ex: { q: 'Cats to dogs at a shelter is 4 : 5. There are 36 animals in all. How many cats?', a: '16', why: '4 + 5 = 9 boxes for 36 animals.\n1 box = 36 ÷ 9 = 4.\nCats = 4 × 4 = 16.\nWhy? The total matches all the boxes together.' }, wrong: ['20', '9', '4'],
    tip: 'Label what the given number matches: one part, the total, or the difference.' });

add('6', 'rate',
  { title: 'Converting units with rates', re: 'inches|feet|yards|cups|quarts|ounces|pounds|minutes|seconds|convert', emoji: '📏',
    hook: '12 inches = 1 foot is a rate: 12 inches per foot. Multiply or divide by it to change units.',
    pic: ['5 feet → inches: 5 × 12 = 60 inches', '48 ounces → pounds: 48 ÷ 16 = 3 pounds', '↳ big → small: multiply', '↳ small → big: divide'], cap: 'Write the units to see what cancels.',
    steps: ['Find the conversion rate: 12 inches per foot, 16 ounces per pound, 60 minutes per hour.', 'Going to a smaller unit: multiply (you need more of them). 5 feet = 5 × 12 = 60 inches.', 'Going to a larger unit: divide. 48 ounces = 48 ÷ 16 = 3 pounds.', 'Check: does the number of units make sense? Inches are small, so it takes 60 of them to make 5 feet.'],
    watch: [{ q: 'A recipe needs 3 quarts of broth. How many cups is that? (1 quart = 4 cups)', steps: ['Quarts → cups: smaller unit, so multiply.', '3 × 4 = 12.', '3 quarts = 12 cups.', 'Check: cups are smaller, so we need more of them. ✓'], a: '12 cups', careful: 'Dividing here (3 ÷ 4) gives less than 1 cup, which cannot be right for 3 quarts.' },
      { title: 'speed', q: 'A runner goes 300 meters in 60 seconds. How many meters per minute? Per second?', steps: ['60 seconds = 1 minute, so 300 meters per minute.', 'Per second: 300 ÷ 60 = 5.', '5 meters per second.', 'Both describe the same speed.'], a: '300 m per minute, 5 m per second' }],
    ex: { q: 'How many feet are in 84 inches?', a: '7', why: 'Inches → feet: larger unit, so divide.\n84 ÷ 12 = 7.\n84 inches = 7 feet.\nWhy? 12 inches make each foot.' }, wrong: ['1,008', '72', '96'],
    tip: 'Write units on every number: 84 in × (1 ft / 12 in) = 7 ft.' });

add('6', 'eq',
  { title: 'Writing equations from words', re: 'Which equation|write an equation|represents', emoji: '✍️',
    hook: '"Maya saved some money, then got $15 more and now has $42." Let m = the money she saved: m + 15 = 42.',
    pic: ['"5 more than a number is 12" → n + 5 = 12', '"3 times a number is 27" → 3n = 27', '"a number divided by 4 is 9" → n ÷ 4 = 9'], cap: 'Pick a letter for the unknown, then translate.',
    steps: ['Choose a letter for the unknown and say what it means.', 'Translate the words: more/total → +, less/fewer → −, times/each → ×, split/per → ÷.', 'Write "=" where the story gives the result.', 'Solve and check in the story.'],
    watch: [{ q: 'Tickets cost $8 each. Jo spent $56. Which equation finds the number of tickets t?', steps: ['Each ticket is $8, so t tickets cost 8t.', 'She spent $56 in all.', '8t = 56.', 't = 7 tickets.'], a: '8t = 56', careful: '8 + t = 56 would mean one ticket plus some extra. "Each" means multiply.' },
      { title: 'less than', q: 'A number less 9 is 14. Write and solve.', steps: ['Let n be the number.', '"less 9" means subtract 9: n − 9 = 14.', 'Add 9 to both sides: n = 23.', 'Check: 23 − 9 = 14. ✓'], a: 'n − 9 = 14, n = 23' }],
    ex: { q: 'Leo has some marbles. After giving away 12, he has 30. Which equation fits?', a: 'm − 12 = 30', why: 'Let m be the marbles he started with.\nGiving away means subtract: m − 12.\nHe has 30 left: m − 12 = 30 (so m = 42).\nWhy? The equation must tell the story in order.' }, wrong: ['m + 12 = 30', '12m = 30', 'm − 30 = 12'],
    tip: 'Read your equation back as a sentence and compare to the story.' });

add('6', 'area',
  { title: 'Composite shapes', re: 'composite|made of|L-shaped|shape below|figure|trapezoid|parallelogram', emoji: '🧩',
    hook: 'An odd shape is often just rectangles and triangles stuck together. Split it, find each area, then add.',
    pic: ['House shape: rectangle 8 × 6 + triangle on top (base 8, height 3)', '↳ rectangle: 8 × 6 = 48', '↳ triangle: 1/2 × 8 × 3 = 12', '↳ total: 48 + 12 = 60 square units'], cap: 'Split, find each area, add.',
    steps: ['Split the shape into rectangles and triangles.', 'Find any missing side lengths from the ones you know.', 'Find each area (triangle = 1/2 × base × height).', 'Add the areas (or subtract a cut-out part).'],
    watch: [{ q: 'A parallelogram has base 9 cm and height 4 cm. What is its area?', steps: ['Cut the triangle off one end and move it to the other: it becomes a rectangle.', 'Rectangle: 9 by 4.', 'Area = base × height = 9 × 4 = 36.', '36 square cm.'], a: '36 square cm', careful: 'Use the HEIGHT (straight up and down), not the slanted side.' },
      { title: 'cut-out', q: 'A 10 × 8 rectangle has a 3 × 2 rectangle cut out. What area is left?', steps: ['Whole: 10 × 8 = 80.', 'Cut-out: 3 × 2 = 6.', '80 − 6 = 74.', 'Area left: 74 square units.'], a: '74 square units' }],
    ex: { q: 'An L-shape is a 6 × 4 rectangle joined to a 3 × 2 rectangle. What is the total area?', a: '30', why: 'First rectangle: 6 × 4 = 24.\nSecond rectangle: 3 × 2 = 6.\n24 + 6 = 30 square units.\nWhy? The area of the whole is the sum of its parts.' }, wrong: ['24', '19', '144'],
    tip: 'Mark each piece with its area before adding.' });

add('6', 'vol',
  { title: 'Surface area with nets', re: 'surface area|net|wrap|paint|cover', emoji: '🎁',
    hook: 'Unfold a box flat and you get a net: six rectangles. Surface area is the total area of all of them.',
    pic: ['Box 5 × 3 × 2', 'top + bottom: 2 × (5 × 3) = 30', 'front + back: 2 × (5 × 2) = 20', 'left + right: 2 × (3 × 2) = 12', 'total: 62 square units'], cap: 'Three pairs of matching faces.',
    steps: ['Find the three different faces: length × width, length × height, width × height.', 'Each face has a matching partner, so double each.', 'Add all six faces.', 'Write square units (area), not cubic units (volume).'],
    watch: [{ q: 'A box is 4 cm × 2 cm × 3 cm. What is its surface area?', steps: ['4 × 2 = 8, doubled = 16.', '4 × 3 = 12, doubled = 24.', '2 × 3 = 6, doubled = 12.', '16 + 24 + 12 = 52 square cm.'], a: '52 square cm', careful: 'Surface area is NOT 4 × 2 × 3. That is volume (how much fits inside).' },
      { title: 'a cube', q: 'A cube has edges of 5 in. What is its surface area?', steps: ['Each face is 5 × 5 = 25.', 'A cube has 6 faces.', '6 × 25 = 150.', '150 square inches.'], a: '150 square inches' }],
    ex: { q: 'A box is 6 × 2 × 1 ft. What is its surface area?', a: '40 square feet', why: '6 × 2 = 12, doubled = 24.\n6 × 1 = 6, doubled = 12. 2 × 1 = 2, doubled = 4.\n24 + 12 + 4 = 40 square feet.\nWhy? Surface area adds all six faces.' }, wrong: ['12 square feet', '20 square feet', '24 square feet'],
    tip: 'Sketch the net and write the area on each face.' });

/* ---------------- Grade 7 ---------------- */
add('7', 'pct',
  { title: 'Percent increase and decrease', re: 'increase|decrease|percent change|went up|went down|rose|fell', emoji: '📈',
    hook: 'A game went from $40 to $50. It rose $10. Compared with the original $40, that is a 25% increase.',
    pic: ['percent change = (change ÷ original) × 100', '$40 → $50: change 10, 10 ÷ 40 = 0.25 → 25% increase', '$50 → $40: change 10, 10 ÷ 50 = 0.2 → 20% decrease'], cap: 'Always divide by the ORIGINAL amount.',
    steps: ['Find the change: new − original.', 'Divide the change by the original amount.', 'Multiply by 100 to get a percent.', 'Say "increase" if it went up, "decrease" if it went down.'],
    watch: [{ q: 'A town had 800 people and now has 920. What is the percent increase?', steps: ['Change: 920 − 800 = 120.', 'Divide by the original: 120 ÷ 800 = 0.15.', '0.15 × 100 = 15%.', '15% increase.'], a: '15% increase', careful: 'Divide by the ORIGINAL (800), not the new number (920).' },
      { title: 'decrease', q: 'A $75 coat is now $60. What is the percent decrease?', steps: ['Change: 75 − 60 = 15.', '15 ÷ 75 = 0.2.', '0.2 = 20%.', '20% decrease.'], a: '20% decrease' }],
    ex: { q: 'A plant grew from 20 cm to 26 cm. What is the percent increase?', a: '30%', why: 'Change: 26 − 20 = 6.\n6 ÷ 20 = 0.3.\n0.3 = 30% increase.\nWhy? Percent change compares the change to the starting amount.' }, wrong: ['6%', '23%', '130%'],
    tip: 'Up then down by the same percent does NOT get you back: the original changes.' },
  { title: 'Simple interest', re: 'interest|saves|account|borrow|loan', emoji: '🏦',
    hook: 'Put $500 in an account at 4% simple interest per year. Each year it earns 4% of $500 = $20.',
    pic: ['I = P × r × t', 'P = principal (starting money)', 'r = rate as a decimal (4% = 0.04)', 't = time in years'], cap: 'Interest = principal × rate × time.',
    steps: ['Start with the formula: I = P × r × t.', 'Change the rate to a decimal.', 'Multiply principal × rate × years.', 'For the total in the account, add the interest to the principal.'],
    watch: [{ q: '$500 at 4% simple interest for 3 years. How much interest?', steps: ['I = P × r × t.', 'I = 500 × 0.04 × 3.', '500 × 0.04 = 20; 20 × 3 = 60.', 'Interest: $60.'], a: '$60', careful: 'Use the rate as a decimal: 4% = 0.04, not 4.' },
      { title: 'total', q: 'What is the total in the account after those 3 years?', steps: ['Total = principal + interest.', '500 + 60.', '= 560.', 'Total: $560.'], a: '$560' }],
    ex: { q: '$1,200 at 5% simple interest for 2 years. How much interest?', a: '$120', why: 'I = P × r × t = 1,200 × 0.05 × 2.\n1,200 × 0.05 = 60.\n60 × 2 = 120.\nWhy? Simple interest is the same amount every year.' }, wrong: ['$60', '$1,320', '$12,000'],
    tip: 'Months? Divide by 12 to get years: 6 months = 0.5 year.' });

add('7', 'eq',
  { title: 'Two-step equations from stories', re: 'charges|plus|per|each|fee|costs', emoji: '🎳',
    hook: 'Bowling costs $5 for shoes plus $4 per game. You spent $25. That is 4g + 5 = 25.',
    pic: ['fixed amount (one time) → added once', 'rate (per, each) → times the unknown', '4g + 5 = 25', '↳ 4g = 20 → g = 5 games'], cap: '(Rate × unknown) + fixed = total.',
    steps: ['Find the one-time amount (fee, starting value).', 'Find the "per" or "each" amount: it multiplies the unknown.', 'Write: (rate × unknown) + one-time amount = total.', 'Solve: undo + or − first, then × or ÷.'],
    watch: [{ q: 'A plumber charges $50 to come plus $40 per hour. The bill was $210. How many hours?', steps: ['40h + 50 = 210.', 'Subtract 50: 40h = 160.', 'Divide by 40: h = 4.', 'Check: 40 × 4 + 50 = 210. ✓ 4 hours.'], a: '4 hours', careful: 'The $50 is paid once, so do not multiply it by the hours.' },
      { title: 'a starting amount that goes down', q: 'You have $90 and spend $12 per week. When will you have $30?', steps: ['90 − 12w = 30.', 'Subtract 90: −12w = −60.', 'Divide by −12: w = 5.', 'After 5 weeks.'], a: '5 weeks' }],
    ex: { q: 'A taxi charges $3 plus $2 per mile. The ride cost $19. How many miles?', a: '8', why: '2m + 3 = 19.\nSubtract 3: 2m = 16.\nDivide by 2: m = 8 miles.\nWhy? Undo the adding first, then the multiplying.' }, wrong: ['11', '9.5', '6'],
    tip: 'Check your answer in the story, not just in the equation.' });

add('7', 'propr',
  { title: 'Proportional graphs', re: 'graph|origin|point|line', emoji: '📉',
    hook: 'A proportional relationship makes a straight line through the origin (0, 0). The point (1, r) shows the unit rate.',
    pic: ['(0, 0) → (1, 3) → (2, 6) → (4, 12)', '↳ straight line through (0, 0): proportional', '↳ unit rate r = 3 (y per 1 x)'], cap: 'Straight + through the origin = proportional.',
    steps: ['Check that the graph is a straight line: the points (0, 0), (1, 3), (2, 6) and (4, 12) all lie on one line.', 'Check that it goes through (0, 0). It does, so the relationship is proportional.', 'Find the point where x = 1: its y is the unit rate. At (1, 3), the unit rate is 3.', 'Or pick any point (x, y): unit rate = y ÷ x. At (4, 12), 12 ÷ 4 = 3.'],
    watch: [{ q: 'A line goes through (0, 0) and (5, 20). What is the unit rate?', steps: ['It passes through the origin and is straight: proportional.', 'Unit rate = y ÷ x = 20 ÷ 5.', '= 4.', 'The point (1, 4) is on the line.'], a: '4', careful: 'A straight line that does NOT start at (0, 0) is not proportional, like y = 2x + 3.' },
      { title: 'is it proportional?', q: 'A line goes through (0, 5) and (2, 9). Proportional?', steps: ['It crosses the y-axis at 5, not 0.', 'So it does not go through the origin.', 'Not proportional.', '(9 ÷ 2 is not 5 ÷ 0: the ratios are not equal.)'], a: 'No' }],
    ex: { q: 'A proportional graph passes through (3, 12). What is y when x = 1?', a: '4', why: 'Unit rate = 12 ÷ 3 = 4.\nAt x = 1, y = 4.\nSo the point (1, 4) is on the line.\nWhy? In a proportional relationship y = rx.' }, wrong: ['3', '12', '36'],
    tip: 'Read the point at x = 1 first: it is the unit rate.' });

add('7', 'circle',
  { title: 'Area of a circle', re: 'area', emoji: '🍕',
    hook: 'Cut a circle into thin pizza slices and line them up: they make a shape close to a rectangle with sides πr and r. So area = πr².',
    pic: ['A = π × r × r', 'radius 5 cm: A = 3.14 × 5 × 5 = 78.5 sq cm', 'diameter 10 → radius 5 (half!)'], cap: 'Use the radius, not the diameter.',
    steps: ['Start with the formula: A = πr².', 'Find the radius (half the diameter).', 'Square the radius (r × r), then multiply by 3.14.', 'Write square units.'],
    watch: [{ q: 'A pizza has a diameter of 12 inches. What is its area? (Use 3.14.)', steps: ['Radius = 12 ÷ 2 = 6 in.', 'r² = 6 × 6 = 36.', 'A = 3.14 × 36 = 113.04.', 'About 113.04 square inches.'], a: '113.04 square inches', careful: 'r² means r × r, not r × 2. For r = 6, r² = 36, not 12.' },
      { title: 'half circle', q: 'A half-circle rug has radius 2 m. What is its area?', steps: ['Full circle: 3.14 × 2 × 2 = 12.56.', 'Half of it: 12.56 ÷ 2.', '= 6.28.', '6.28 square meters.'], a: '6.28 square meters' }],
    ex: { q: 'A circle has a radius of 10 cm. What is its area? (Use 3.14.)', a: '314 square cm', why: 'A = πr².\nr² = 10 × 10 = 100.\n3.14 × 100 = 314 square cm.\nWhy? Area uses the radius squared.' }, wrong: ['62.8 square cm', '31.4 square cm', '628 square cm'],
    tip: 'Circumference uses 2πr (a length); area uses πr² (square units).' });

add('7', 'prob',
  { title: 'Compound events', re: 'both|twice|two|and then|tree|outcomes|sample space', emoji: '🌳',
    hook: 'Flip a coin and roll a number cube. A tree diagram or a table lists every possible pair: 2 × 6 = 12 outcomes.',
    pic: ['coin: H or T; cube: 1-6', 'outcomes: H1 H2 H3 H4 H5 H6 T1 T2 T3 T4 T5 T6', 'P(heads and 6) = 1/12'], cap: 'Count the outcomes you want over all outcomes.',
    steps: ['List all outcomes with a tree diagram, table or organized list.', 'Total outcomes = choices for event 1 × choices for event 2.', 'Count the outcomes that match.', 'Probability = matching ÷ total.'],
    watch: [{ q: 'Spin a spinner with red, blue and green, then flip a coin. What is P(blue and heads)?', steps: ['Total: 3 colors × 2 sides = 6 outcomes.', 'Only one is blue-heads.', 'P = 1/6.', 'Check the list: RH, RT, BH, BT, GH, GT. ✓'], a: '1/6', careful: 'Do not add the choices (3 + 2 = 5). Pairs come from multiplying.' },
      { title: 'at least one', q: 'Flip two coins. What is P(at least one head)?', steps: ['Outcomes: HH, HT, TH, TT (4).', 'At least one head: HH, HT, TH (3).', 'P = 3/4.', 'Shortcut: 1 − P(no heads) = 1 − 1/4 = 3/4.'], a: '3/4' }],
    ex: { q: 'Roll two number cubes. How many outcomes are possible?', a: '36', why: 'The first cube has 6 outcomes.\nThe second cube has 6 outcomes.\n6 × 6 = 36 pairs.\nWhy? Each outcome of the first can pair with each outcome of the second.' }, wrong: ['12', '6', '18'],
    tip: 'A table with one event across the top and one down the side shows every pair.' });

/* ---------------- Grade 8 ---------------- */
add('8', 'lineq',
  { title: 'Equation of a line from two points or a table', re: 'through|points|table|passes', emoji: '📏',
    hook: 'Two points are enough to write the equation of a line: find the slope, then find where it crosses the y-axis.',
    pic: ['points (2, 7) and (5, 13)', 'slope m = (13 − 7) ÷ (5 − 2) = 6 ÷ 3 = 2', '7 = 2(2) + b → b = 3', 'y = 2x + 3'], cap: 'Slope first, then the y-intercept.',
    steps: ['Find the slope: m = (y₂ − y₁) ÷ (x₂ − x₁).', 'Put m and one point into y = mx + b.', 'Solve for b.', 'Write y = mx + b and check with the other point.'],
    watch: [{ q: 'Write the equation of the line through (1, 4) and (3, 10).', steps: ['m = (10 − 4) ÷ (3 − 1) = 6 ÷ 2 = 3.', '4 = 3(1) + b, so b = 1.', 'y = 3x + 1.', 'Check (3, 10): 3(3) + 1 = 10. ✓'], a: 'y = 3x + 1', careful: 'Subtract in the same order on top and bottom: (y₂ − y₁) and (x₂ − x₁).' },
      { title: 'from a table', q: 'x: 0, 1, 2 → y: −2, 1, 4. What is the equation?', steps: ['When x = 0, y = −2, so b = −2.', 'Each time x goes up 1, y goes up 3: m = 3.', 'y = 3x − 2.', 'Check x = 2: 3(2) − 2 = 4. ✓'], a: 'y = 3x − 2' }],
    ex: { q: 'A line passes through (0, 5) and (2, 1). What is its equation?', a: 'y = −2x + 5', why: 'm = (1 − 5) ÷ (2 − 0) = −4 ÷ 2 = −2.\n(0, 5) is the y-intercept, so b = 5.\ny = −2x + 5.\nWhy? Slope and intercept build the equation.' }, wrong: ['y = 2x + 5', 'y = −2x + 1', 'y = 5x − 2'],
    tip: 'If one point has x = 0, its y is b for free.' });

add('8', 'sys',
  { title: 'Solving by substitution', re: 'solve|solution|substitut|both equations', emoji: '🔁',
    hook: 'If y = 2x + 1 and y = x + 4, both y\'s are equal, so 2x + 1 = x + 4. Now it is a one-variable equation!',
    pic: ['y = 2x + 1', 'y = x + 4', '2x + 1 = x + 4 → x = 3', 'y = 3 + 4 = 7 → solution (3, 7)'], cap: 'Set equal, solve, then find the other variable.',
    steps: ['Get one equation as "y = …" (or "x = …").', 'Substitute that expression into the other equation.', 'Solve for the one variable left.', 'Plug back in to find the other, and check in both equations.'],
    watch: [{ q: 'Solve: y = 3x and x + y = 12.', steps: ['Substitute y = 3x: x + 3x = 12.', '4x = 12, so x = 3.', 'y = 3(3) = 9.', 'Solution (3, 9). Check: 3 + 9 = 12. ✓'], a: '(3, 9)', careful: 'A solution is a PAIR. Finding x = 3 is only half the answer.' },
      { title: 'a word problem', q: 'Adult tickets cost $10, child tickets $5. 8 tickets cost $55. How many adult tickets?', steps: ['a + c = 8, so c = 8 − a.', '10a + 5(8 − a) = 55.', '10a + 40 − 5a = 55 → 5a = 15 → a = 3.', '3 adult tickets (and 5 child).'], a: '3 adult tickets' }],
    ex: { q: 'Solve: y = x + 2 and y = 2x − 1.', a: '(3, 5)', why: 'Set equal: x + 2 = 2x − 1.\nSubtract x and add 1: 3 = x.\ny = 3 + 2 = 5, so (3, 5).\nWhy? The solution makes both equations true.' }, wrong: ['(1, 3)', '(5, 3)', '(3, 7)'],
    tip: 'Check your pair in BOTH equations.' });

add('8', 'func',
  { title: 'Comparing functions', re: 'greater rate|compare|faster|steeper|which function', emoji: '🏁',
    hook: 'One function is a table, another is a graph, another an equation. To compare, find each one\'s rate of change (slope) and starting value.',
    pic: ['A: y = 4x + 2 → rate 4, start 2', 'B: table (0, 5), (1, 8), (2, 11) → rate 3, start 5', '↳ A grows faster; B starts higher'], cap: 'Rate of change and initial value.',
    steps: ['For an equation y = mx + b: rate m, start b.', 'For a table: rate = change in y ÷ change in x; start = y when x = 0.', 'For a graph: rate = rise ÷ run; start = where it crosses the y-axis.', 'Compare the numbers to answer the question.'],
    watch: [{ q: 'Plan A: $3 per song. Plan B: table (2, 8), (4, 16). Which costs more per song?', steps: ['Plan A rate: 3.', 'Plan B rate: (16 − 8) ÷ (4 − 2) = 8 ÷ 2 = 4.', '4 > 3.', 'Plan B costs more per song.'], a: 'Plan B', careful: 'Use the rate (change ÷ change), not just one y-value from the table.' },
      { title: 'linear or not', q: 'Is y = x² linear?', steps: ['Table: (0, 0), (1, 1), (2, 4), (3, 9).', 'Changes: +1, +3, +5. Not constant.', 'A linear function changes by the same amount.', 'y = x² is not linear.'], a: 'No' }],
    ex: { q: 'Function A: y = 2x + 7. Function B passes through (0, 1) and (1, 5). Which has the greater rate of change?', a: 'Function B', why: 'A\'s rate is 2.\nB\'s rate is (5 − 1) ÷ (1 − 0) = 4.\n4 > 2, so B changes faster.\nWhy? Rate of change is the slope.' }, wrong: ['Function A', 'They are equal', 'Cannot tell'],
    tip: 'Turn every form into "rate and start" before comparing.' });

add('8', 'pyth',
  { title: 'Distance between two points', re: 'distance|\\(-?\\d+, -?\\d+\\)', emoji: '📍',
    hook: 'To find the straight distance between two points, draw a right triangle under them and use the Pythagorean theorem.',
    pic: ['(1, 2) to (4, 6)', 'across: 4 − 1 = 3, up: 6 − 2 = 4', 'distance² = 3² + 4² = 25', 'distance = 5'], cap: 'The legs are the across and up distances.',
    steps: ['Find the horizontal distance (difference in x).', 'Find the vertical distance (difference in y).', 'Use a² + b² = c².', 'Take the square root to find c, the distance.'],
    watch: [{ q: 'Find the distance from (−2, 1) to (4, 9).', steps: ['Across: 4 − (−2) = 6.', 'Up: 9 − 1 = 8.', '6² + 8² = 36 + 64 = 100.', '√100 = 10.'], a: '10', careful: 'Subtracting a negative x: 4 − (−2) = 6, not 2.' },
      { title: 'not a whole number', q: 'Distance from (0, 0) to (2, 3)?', steps: ['Across 2, up 3.', '2² + 3² = 4 + 9 = 13.', 'Distance = √13.', '√13 is between 3 and 4 (about 3.6).'], a: '√13 ≈ 3.6' }],
    ex: { q: 'Find the distance between (1, 1) and (6, 13).', a: '13', why: 'Across: 6 − 1 = 5. Up: 13 − 1 = 12.\n5² + 12² = 25 + 144 = 169.\n√169 = 13.\nWhy? The distance is the hypotenuse of the right triangle.' }, wrong: ['17', '7', '169'],
    tip: 'Sketch the triangle; the legs are always horizontal and vertical.' });

add('8', 'eq',
  { title: 'One, none or infinitely many solutions', re: 'no solution|infinitely|how many solutions', emoji: '♾️',
    hook: 'Solve and see what is left. x = 4 means one solution. 5 = 5 means every number works. 3 = 7 means none work.',
    pic: ['x = a number → one solution', 'a = a (true, like 6 = 6) → infinitely many', 'a = b (false, like 2 = 9) → no solution'], cap: 'What is left after the x\'s cancel tells you.',
    steps: ['Simplify both sides (distribute, combine like terms).', 'Move the x-terms to one side.', 'If the x\'s cancel, look at what is left.', 'True statement: infinitely many; false: none; x = number: one.'],
    watch: [{ q: 'How many solutions: 3(x + 2) = 3x + 6?', steps: ['Distribute: 3x + 6 = 3x + 6.', 'Subtract 3x: 6 = 6.', 'That is always true.', 'Infinitely many solutions.'], a: 'infinitely many', careful: 'Do not say "x = 0" when the x\'s cancel. The x is gone; look at the numbers left.' },
      { title: 'no solution', q: 'How many solutions: 2x + 5 = 2x − 1?', steps: ['Subtract 2x: 5 = −1.', 'That is false.', 'No value of x can make it true.', 'No solution.'], a: 'no solution' }],
    ex: { q: 'How many solutions does 4x − 2 = 2(2x + 3) have?', a: 'no solution', why: 'Distribute: 4x − 2 = 4x + 6.\nSubtract 4x: −2 = 6.\nThat is false, so there is no solution.\nWhy? Same x-terms but different constants never balance.' }, wrong: ['one solution', 'infinitely many', 'x = 2'],
    tip: 'Same slope, different number: no solution. Same everything: infinitely many.' });

add('8', 'sci',
  { title: 'How many times bigger?', re: 'times (larger|greater|as|bigger|more)|how many times', emoji: '🔭',
    hook: 'The Sun is about 1.5 × 10⁸ km away and the Moon about 3.8 × 10⁵ km. Divide to compare: about 400 times farther.',
    pic: ['(6 × 10⁸) ÷ (2 × 10³)', '↳ 6 ÷ 2 = 3', '↳ 10⁸ ÷ 10³ = 10⁵', '= 3 × 10⁵ times as large'], cap: 'Divide the numbers, subtract the exponents.',
    steps: ['Write both numbers in scientific notation.', 'Divide the front numbers.', 'Divide the powers of 10 by subtracting exponents.', 'Write the answer in scientific notation (front number from 1 to less than 10).'],
    watch: [{ q: 'How many times greater is 8 × 10⁹ than 2 × 10⁶?', steps: ['8 ÷ 2 = 4.', '10⁹ ÷ 10⁶ = 10³.', '4 × 10³ = 4,000.', 'It is 4,000 times greater.'], a: '4,000 times', careful: 'Subtract the exponents when dividing (9 − 6 = 3). Do not divide them (9 ÷ 6).' },
      { title: 'fixing the front number', q: '(2 × 10⁷) ÷ (5 × 10³) = ?', steps: ['2 ÷ 5 = 0.4.', '10⁷ ÷ 10³ = 10⁴.', '0.4 × 10⁴ is not proper form.', '0.4 × 10⁴ = 4 × 10³.'], a: '4 × 10³' }],
    ex: { q: 'How many times greater is 9 × 10⁸ than 3 × 10⁵?', a: '3 × 10³', why: '9 ÷ 3 = 3.\n10⁸ ÷ 10⁵ = 10³.\nSo it is 3 × 10³ = 3,000 times greater.\nWhy? Dividing compares how many times one fits in the other.' }, wrong: ['3 × 10¹³', '6 × 10³', '3 × 10²'],
    tip: 'Estimate with powers of 10 only to check your order of magnitude.' });
}
