// Grade 5 math, new questions of Dec 31, 2026: shapes, angles, grid, units, money, budgets, data and percents.
// Original questions. No clips needed (grade 5).
window.OWL_MATH_LV('5', 'g5rt-', ({ lv, tbl }) => {
  const card = (t, s, rows, h) => ({ fig: { k: 'card', t, s, rows, ...(h ? { h } : {}) } });
  const S = ['shapes', 'GR.1.1', '', 'Why check every property? One property that does not fit is enough to rule out a shape.'];
  const A = ['ang', 'OWN.5.ang', 'geo', 'Why ask for the whole first? The parts of an angle must add up to it.'];
  const C = ['coord', 'GR.4.2', '', 'Why does the order matter? The first number goes across, and the second number goes up.'];
  const V = ['conv', 'M.1.1', '', 'Why change to one unit first? You can only compare or add amounts in the same unit.'];
  const M = ['money', 'M.2.1', '', 'Why line up the points? Dollars go with dollars and cents go with cents.'];
  const D = ['data', 'DP.1.1', '', 'Why read the labels first? They tell what each number or mark stands for.'];
  const P = ['pct', 'MA.6.AR.3.4', 'c', 'Why think of 100? A percent tells how many of each 100.'];

  lv(S, 3, 'A gardener wants a flower bed with exactly four sides. The rules are on the card. Which shapes can the flower bed have?', ['a square or a rhombus',
    ['only a square', 'A rhombus has four equal sides and two pairs of parallel sides, too.'], ['a rectangle of 4 by 7 feet', 'Its sides are not all equal.'], ['a trapezoid with one pair of parallel sides', 'It must have two pairs of parallel sides.']],
    'Rule 1 leaves only shapes with four equal sides. | A square and a rhombus have four equal sides. | Both have two pairs of parallel sides, so rule 2 is true for them, too. | The flower bed can be a square or a rhombus. || Why not only a square? The card does not ask for right angles.',
    { ...card('Flower bed', 'rules', [['Rule 1', 'All four sides are equal'], ['Rule 2', 'Two pairs of parallel sides'], ['Color', 'red and white'], ['Fence', '24 feet']]), hint: 'Does the card say anything about right angles?' });
  lv(S, 4, 'Mr. Shah builds the frame of a tent from poles. The tent is a prism, and its two ends are triangles. Each pole is one edge of the prism. Poles cost $14 each, and he already has 2. What does he pay for the poles that he still needs?', ['$98',
    ['$126', 'He already has 2 poles.'], ['$84', 'A prism like this has 9 edges, not 8.'], ['$42', 'You counted only the 3 edges between the two ends.']],
    'Each triangle has 3 edges, so the two ends have 6. | 3 more edges connect the two ends: 6 + 3 = 9 poles. | He needs 9 − 2 = 7 more poles. | 7 × 14 = 98, so he pays $98. || Why 9 edges? Each of the 3 corners at the front is connected with one corner at the back.',
    { hint: 'Count the edges of the two triangles first. Then count the edges between them.' });

  lv(A, 3, 'A security camera turns from side to side. The card shows its positions. Through how many degrees does it turn from the parking lot to the back door?', 97, 'The camera points at 38° for the parking lot and at 135° for the back door. | Subtract: 135 − 38 = 97. | The camera turns through 97°. || Why subtract? The turn is the part between the two positions.',
    { ...card('Camera 4', 'position in degrees', [['Parking lot', '38°'], ['Front door', '90°'], ['Back door', '135°'], ['Turns each hour', '12']]), u: 'degrees', hint: 'Find the two positions. How far is it from one to the other?', wrong: [[173, 'You added. The turn is the part between the two positions.'], [45, 'This is the turn from the front door to the back door.'], [52, 'This is the turn from the parking lot to the front door.']] });
  lv(A, 4, 'A carpenter cuts a straight board. The first cut leaves an angle of 57° on one side of the blade. On the other side, the angle is cut again into two equal angles. What is the measure of each of these two angles?', ['61.5°',
    ['123°', 'This is the whole angle on the other side. It is cut into two equal parts.'], ['16.5°', 'A straight line is 180°, not 90°.'], ['28.5°', 'You cut the 57° angle in half. The other side is cut.']],
    'The edge of the board is a straight line, so both sides together are 180°. | The other side: 180 − 57 = 123. | Two equal angles: 123 ÷ 2 = 61.5. | Each of them measures 61.5°.',
    { hint: 'Both sides of the blade together make a straight line.' });
  lv(A, 2, 'The minute hand of a clock goes all the way around in 60 minutes. Through how many degrees does it turn in 20 minutes?', ['120°', ['20°', '20 is the number of minutes.'], ['60°', 'This is the turn in 10 minutes.'], ['180°', 'This is the turn in half an hour.']],
    'A full turn is 360°. | 20 minutes are one third of an hour. | 360 ÷ 3 = 120, so it turns through 120°. || Why divide by 3? 20 minutes fit into 60 minutes three times.', { hint: 'What part of an hour is 20 minutes?' });

  lv(C, 4, 'A city map has the points on the card. 1 unit on the grid is 0.25 mile. A bus drives along the grid lines from the station to the museum and then to the zoo. How many miles is that?', ['4 miles',
    ['16 miles', 'This is the number of units. Each one is only 0.25 mile.'], ['2.25 miles', 'This is only the way to the museum.'], ['1.75 miles', 'This is only the way from the museum to the zoo.']],
    'Station (2, 1) to museum (8, 4): 6 units across and 3 units up make 9 units. | Museum (8, 4) to zoo (5, 8): 3 units back and 4 units up make 7 units. | 9 + 7 = 16 units. | 16 × 0.25 = 4 miles.',
    { ...card('City map', '', [['Station', '(2, 1)'], ['Museum', '(8, 4)'], ['Zoo', '(5, 8)'], ['Library', '(8, 9)']]), hint: 'Count the units across and the units up for each part of the ride.' });

  lv(V, 3, 'A moving company weighs a truck on a scale. The empty truck weighs 5 tons. With furniture it weighs 13,250 pounds. How many pounds of furniture are on the truck? (1 ton = 2,000 pounds)', ['3,250',
    ['8,250', '1 ton is 2,000 pounds, not 1,000.'], ['13,245', 'You subtracted 5. Change the tons to pounds first.'], ['23,250', 'You added. The truck without furniture weighs less.']],
    'Change the tons: 5 × 2,000 = 10,000 pounds. | Subtract the empty truck: 13,250 − 10,000 = 3,250. | There are 3,250 pounds of furniture on the truck.', { hint: 'How many pounds are 5 tons?' });
  lv(V, 4, 'A school kitchen makes soup for lunch. Read the card. How many full bowls can be served?', 213, '10 gallons: 10 × 128 = 1,280 fluid ounces. | Divide by the size of a bowl: 1,280 ÷ 6. | 6 × 213 = 1,278, so 2 fluid ounces are left. | 213 full bowls can be served. || Why not 214? The last 2 fluid ounces do not fill a bowl.',
    { ...card('Tomato soup', 'today', [['Amount', '10 gallons'], ['1 gallon', '128 fluid ounces'], ['One bowl', '6 fluid ounces'], ['Price', '$2.75']]), u: 'bowls', hint: 'Change the gallons to fluid ounces first.', wrong: [[214, 'The last 2 fluid ounces do not fill a bowl.'], [21, 'This is for 1 gallon. The kitchen makes 10.'], [1280, 'These are the fluid ounces. How many bowls are that?']] });

  lv(M, 4, 'A soccer team of 14 players orders shirts. Which offer is cheaper for 14 shirts, and by how much?', ['Offer B, by $14.50',
    ['Offer A, by $14.50', 'Compare the totals again: $262.50 and $248.00.'], ['Offer B, by $2.75', 'This is the difference for one shirt. The team needs 14, and Offer B has a printing fee.'], ['Offer B, by $38.50', 'You forgot the printing fee of $24.']],
    'Offer A: 14 × 18.75 = 262.50 dollars. The printing is free. | Offer B: 14 × 16 = 224 dollars, and 224 + 24 = 248 dollars with the printing fee. | 248 is less than 262.50. | 262.50 − 248 = 14.50, so Offer B is cheaper by $14.50.',
    { ...tbl(['', 'Offer A', 'Offer B'], [['One shirt', '$18.75', '$16.00'], ['Printing fee', 'free', '$24.00'], ['Delivery', '5 days', '9 days']]), hint: 'Find the total price for 14 shirts in each offer.' });

  lv(D, 4, 'The line plot shows the rain on 10 days in April. The city says, “We had more than 5 inches of rain in these 10 days.” Is that right?', ['No, it was 4 1/2 inches.',
    ['Yes, it was 10 inches.', '10 is the number of days.'], ['Yes, it was 5 1/2 inches.', 'Add again. Multiply each number by its X’s.'], ['No, it was 1 1/2 inches.', 'You added the numbers on the line only once. Count each X.']],
    '4 days with 1/4 inch: 4 × 1/4 = 1 inch. | 4 days with 1/2 inch: 4 × 1/2 = 2 inches. | 2 days with 3/4 inch: 2 × 3/4 = 1 1/2 inches. | 1 + 2 + 1 1/2 = 4 1/2 inches, and that is less than 5. The city is not right.',
    { fig: { k: 'lplot', label: 'Rain in one day (inches)', vals: ['1/4', '1/2', '3/4'], cnt: [4, 4, 2] }, hint: 'Each X is one day. How much rain do the 4 days with 1/4 inch have together?' });
  lv(D, 3, 'A coach writes down how long it takes six runners to run one mile. What is the median time?', ['8.5 minutes',
    ['7.5 minutes', 'You did not put the times in order first.'], ['9 minutes', 'This is the mean. Look for the middle of the list.'], ['5 minutes', 'This is the range: 12 − 7.']],
    'Put the times in order: 7, 8, 8, 9, 10, 12. | Six numbers have two in the middle: 8 and 9. | Halfway between 8 and 9 is 8.5. | The median time is 8.5 minutes. || Why order them first? The middle of a mixed list tells nothing.',
    { ...card('One mile', 'minutes', [['Ana', '9'], ['Ben', '12'], ['Cleo', '8'], ['Dev', '7'], ['Eli', '10'], ['Fay', '8']]), hint: 'Put the six times in order. Which two are in the middle?' });

  lv(P, 3, 'A store has this sign: “Everything 30% off today!” Rosa has $50. Can she buy the lamp?', ['Yes, it costs $45.50 today.',
    ['No, it costs $65.', 'This is the old price. Take 30% off.'], ['Yes, it costs $19.50 today.', 'This is what she saves, not what she pays.'], ['Yes, it costs $35 today.', '30% off does not mean 30 dollars off.']],
    '10% of 65 is 6.50 dollars. | 30% is 3 × 6.50 = 19.50 dollars. | New price: 65 − 19.50 = 45.50 dollars. | $45.50 is less than $50, so she can buy it. || Why not subtract 30? 30% means 30 of each 100, so it depends on the price.',
    { ...card('Home store', 'old prices', [['Lamp', '$65'], ['Rug', '$120'], ['Pillow', '$24']]), hint: 'Find 10% of the price of the lamp first.' });
  lv(P, 4, 'A town asks 250 people if they want a new pool. The results are on the card. The mayor says, “More than 60% want the pool.” Is that right?', ['No, 58% want the pool.',
    ['Yes, 145% want the pool.', '145 is the number of people, not the percent.'], ['Yes, 72.5% want the pool.', 'You divided by 200. The town asked 250 people.'], ['No, 42% want the pool.', 'These are the people who do not say yes.']],
    '145 of 250 people say yes. | 145/250 = 29/50 = 58/100. | That is 58%. | 58% is less than 60%, so the mayor is not right.',
    { ...card('Do you want a new pool?', '250 people', [['Yes', '145'], ['No', '80'], ['Not sure', '25']]), hint: 'Write the part over the whole, and change it to hundredths.' });
});
