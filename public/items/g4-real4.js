// Grade 4 math, new questions of Jan 1, 2027 (part 4): decimals, adding decimals, adding fractions, fraction times whole number, angles.
// Original questions. No clips needed (grade 4).
window.OWL_MATH_LV('4', 'g4wd-', ({ lv, tbl }) => {
  const card = (t, s, rows, h) => ({ fig: { k: 'card', t, s, rows, ...(h ? { h } : {}) } });
  const D = ['dec', 'FR.1.2', '', 'Why tenths and hundredths? The first place after the point counts tenths, and the second one counts hundredths.'];
  const A = ['decas', 'OWN.4.decas', 'fd', 'Why line up the points? Then tenths are added to tenths and hundredths to hundredths.'];
  const S = ['addf', 'FR.2.2', '', 'Why do only the top numbers change? The pieces stay the same size. You only count how many there are.'];
  const M = ['multf', 'FR.2.4', '', 'Why multiply only the top number? There are more pieces, but each piece keeps its size.'];
  const W = ['angles', 'GR.1.3', '', 'Why add angles? When angles lie side by side, all of them together make the large angle.'];

  lv(D, 2, 'A digital scale at the store shows 0.50 pound for a bag of nuts. The sign asks for half a pound. Is the bag right?', ['Yes, because 0.50 is 50 of 100 parts', ['No, half a pound is 0.2 pound', '0.2 is only 2 of 10 parts.'], ['No, half a pound is 0.05 pound', '0.05 is only 5 of 100 parts.'], ['No, half a pound is 2.0 pounds', '2.0 is 2 whole pounds.']],
    '0.50 is 50 hundredths. | 50 is half of 100, so 50/100 = 1/2. | The bag weighs half a pound, so it is right.',
    { hint: 'How many hundredths are in one whole? What is half of them?' });
  lv(D, 3, 'The sign at a gas station shows the prices for one gallon. Which station is the cheapest?', ['Lake Gas', ['Sun Gas', '$3.19 is 2 cents more than $3.17.'], ['City Gas', '$3.20 is the highest price.'], ['They all cost the same.', 'Look at the tenths and the hundredths.']],
    'All prices have 3 dollars. Compare the cents. | 19 cents, 17 cents and 20 cents: 17 is the least. | So Lake Gas is the cheapest.',
    { hint: 'The dollars are the same. What do you compare next?', ...card('Gas prices today', 'One gallon', [['Sun Gas', '$3.19'], ['Lake Gas', '$3.17'], ['City Gas', '$3.20']]) });
  lv(D, 4, 'A track coach writes down four long jumps. A jump of 2.5 meters or more wins a ribbon. How many jumpers win one?', ['2', ['1', 'One is exactly 2.5 meters. Does it count?'], ['3', '2.45 is less than 2.50.'], ['4', '2.09 is much less than 2.50.']],
    'Write 2.5 as 2.50. | 2.45 and 2.09 are less than 2.50. | 2.50 and 2.61 are 2.50 or more. | So 2 jumpers win a ribbon.',
    { hint: 'Write 2.5 as hundredths. Which jumps are just as long or longer?', ...card('Long jump', 'In meters', [['Abe', '2.45'], ['Bea', '2.5'], ['Cal', '2.61'], ['Dot', '2.09']]) });

  lv(A, 3, 'Ms. Ortiz has $20 for lunch. Look at the menu. She buys a sandwich and a salad. How much money does she have left?', ['$4.55', ['$15.45', 'This is what she pays.'], ['$5.55', 'Check it: 15.45 + 5.55 is 21.'], ['$11.05', 'You subtracted only the sandwich. She buys a salad, too.']],
    'Sandwich and salad: 8.95 + 6.50 = 15.45 dollars. | Subtract from 20 dollars: 20.00 − 15.45 = 4.55. | She has $4.55 left. You do not need the price of the soup.',
    { hint: 'How much do the sandwich and the salad cost together?', ...card('Corner Cafe', 'Lunch', [['Sandwich', '$8.95'], ['Salad', '$6.50'], ['Soup', '$5.25']]) });

  lv(S, 3, 'A muffin recipe is on the card. How much flour and oats are needed together?', ['3 1/4 cups', ['2 1/4 cups', '3/4 + 2/4 is 5/4. You lost the new whole.'], ['2 5/8 cups', 'The pieces are still fourths.'], ['3 3/4 cups', '3/4 + 2/4 is 5/4. After 1 whole, 1/4 is left.']],
    'Use only the flour and the oats: 1 3/4 + 1 2/4. | Wholes: 1 + 1 = 2. Fourths: 3/4 + 2/4 = 5/4 = 1 1/4. | 2 + 1 1/4 = 3 1/4 cups.',
    { hint: 'Which two lines do you need? Add the wholes, and add the fourths.', ...card('Oat muffins', 'In cups', [['Flour', '1 3/4'], ['Oats', '1 2/4'], ['Milk', '3/4']]) });
  lv(S, 4, 'Ty needs 6 feet of wood for a birdhouse. He has one board of 2 3/8 feet and one board of 2 7/8 feet. How much wood is missing?', ['6/8 foot', ['5 2/8 feet', 'This is how much wood he has.'], ['1 6/8 feet', '2 3/8 + 2 7/8 is 4 10/8, and that is more than 5.'], ['1 2/8 feet', 'Write 6 as 5 8/8 before you subtract 5 2/8.']],
    'Both boards: 2 3/8 + 2 7/8 = 4 10/8 = 5 2/8 feet. | He needs 6 feet, and that is 5 8/8 feet. | 5 8/8 − 5 2/8 = 6/8. | So 6/8 foot of wood is missing.',
    { hint: 'How long are both boards together? Trade 8 eighths for a whole.' });

  lv(M, 2, 'The label on a soap bottle says: “Use 2/3 cup for each bucket of water.” How much soap do you need for 4 buckets?', ['2 2/3 cups', ['8/12 cup', 'Do not multiply the bottom number. 8/12 is the same as 2/3, and this is only one bucket.'], ['4 2/3 cups', 'You added 4 and 2/3.'], ['8 cups', '4 × 2 is 8, and these are thirds, not cups.']],
    'Take 2 thirds 4 times: 4 × 2 = 8 thirds. | 3 thirds are one cup, so 6 thirds are 2 cups. | 2 thirds are left over: 8/3 = 2 2/3 cups.',
    { hint: 'How many thirds are 4 groups of 2 thirds?' });
  lv(M, 4, 'Mr. Hill walks his dog each day. Look at the plan. How many miles do they walk in one week?', ['6 3/4 miles', ['3 3/4 miles', 'You counted only Monday to Friday.'], ['2 1/4 miles', 'You added the two distances only once. Use all seven days.'], ['8 miles', 'Find each part again: 5 × 3/4, and 2 × 1 2/4.']],
    'Monday to Friday are 5 days: 5 × 3/4 = 15/4 miles. | Saturday and Sunday: 1 2/4 + 1 2/4 = 3 miles, and 3 miles are 12/4 miles. | 15/4 + 12/4 = 27/4 miles. | 27/4 = 6 3/4 miles.',
    { hint: 'How far do they walk from Monday to Friday? How far on the weekend?', ...card('Dog walks', '', [['Monday to Friday', '3/4 mile each day'], ['Saturday', '1 2/4 miles'], ['Sunday', '1 2/4 miles']]) });

  lv(W, 2, 'A ladder leans against a wall. It makes an angle of 75° with the ground. What kind of angle is that?', ['an acute angle', ['a right angle', 'A right angle is exactly 90°.'], ['an obtuse angle', 'An obtuse angle is more than 90°.'], ['a straight angle', 'A straight angle is 180°.']],
    'Compare 75° with 90°. | 75 is less than 90. | So it is an acute angle. || Why compare with 90°? A right angle is easy to see, and it separates acute angles from obtuse ones.',
    { hint: 'Is 75° more or less than the corner of a sheet of paper?' });
  lv(W, 3, 'A camera on a building turns from side to side. It begins at 0° and turns 65°. Then it turns 48° farther. How many more degrees must it turn to reach 180°?', ['67°', ['113°', 'This is how far it has turned already.'], ['115°', 'You forgot the 48°.'], ['77°', 'Check it: 65 + 48 is 113, and 113 + 77 is 190.']],
    'Add both turns: 65 + 48 = 113°. | Subtract from 180: 180 − 113 = 67. | The camera must turn 67° more.',
    { hint: 'How far has it turned so far?' });
});
