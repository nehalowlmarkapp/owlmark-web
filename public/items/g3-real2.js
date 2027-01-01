// Grade 3 math, new questions of Jan 1, 2027 (part 2): multiplication, division, facts, missing numbers, properties.
// Original questions. Grade 3 has recorded voice: after a change here, new clips are needed.
window.OWL_MATH_LV('3', 'g3wb-', ({ lv, tbl }) => {
  const card = (t, s, rows, h) => ({ fig: { k: 'card', t, s, rows, ...(h ? { h } : {}) } });
  const M = ['mult', 'NSO.2.4', '', 'Why multiply? There are equal groups, so it is faster than adding.'];
  const D = ['div', 'AR.2.3', '', 'Why divide? Something is shared into equal groups.'];
  const F = ['facts', 'NSO.2.4', '', 'Why know facts by heart? One fact helps you to find many others.'];
  const U = ['unk', 'AR.2.3', '', 'Why go backward? Multiplying and dividing undo each other.'];
  const P = ['props', 'AR.1.1', '', 'Why does it work? The number of things stays the same when you only turn or regroup them.'];

  lv(M, 3, 'A school orders pizza for 50 children. Each child gets one slice. Is this order large enough?', ['No, 2 slices are missing.', ['Yes, 2 slices are left over.', '6 × 8 is 48. Is that more or less than 50?'], ['No, 36 slices are missing.', 'You added 6 and 8. Each pizza has 8 slices.'], ['Yes, there are exactly 50 slices.', 'Multiply again: 6 × 8.']],
    'There are 6 pizzas with 8 slices each: 6 × 8 = 48 slices. | 50 children need 50 slices. | 50 − 48 = 2, so 2 slices are missing.', { hint: 'How many slices do the 6 pizzas have together?', ...card('Pizza order', 'For Friday', [['Pizzas', '6'], ['Slices in each pizza', '8'], ['Price of each pizza', '$14']]) });
  lv(M, 4, 'Ms. Ray needs 24 muffins for her class. How much does she pay if she buys only full boxes?', 36, 'Find how many boxes she needs: 24 ÷ 6 = 4 boxes. | Each box costs $9. | 4 × 9 = 36, so she pays $36.',
    { u: 'dollars', wrong: [[48, 'This is the price of 24 single muffins. She buys boxes.'], [9, 'This is the price of only one box.'], [216, 'You multiplied 24 by 9. But $9 is the price for a whole box.']], hint: 'How many boxes of 6 make 24 muffins?', ...card('Bakery', '', [['Box of 6 muffins', '$9'], ['1 muffin', '$2'], ['1 juice', '$3']]) });

  lv(D, 3, 'Ben has 50 strawberries. How many smoothies can he make?', 8, 'Each smoothie takes 6 strawberries. So count by 6. | 8 × 6 = 48. That works. 9 × 6 = 54. That is too many. | So Ben can make 8 smoothies, and 2 strawberries are left over.',
    { u: 'smoothies', wrong: [[9, '9 smoothies take 54 strawberries. Ben has only 50.'], [44, 'You subtracted 6. Make groups of 6.'], [25, 'You used the 2 bananas. Look at the strawberries.']], hint: 'How many strawberries go into one smoothie?', ...card('Berry smoothie', 'For one glass', [['Strawberries', '6'], ['Bananas', '2'], ['Milk', '1 cup']]) });
  lv(D, 4, 'A store sells 3 balls for $12. All of the balls cost the same. How much do 7 balls cost?', 28, 'Find the price of one ball: 12 ÷ 3 = 4 dollars. | 7 balls cost 7 × 4. | 7 × 4 = 28, so they cost $28.',
    { u: 'dollars', wrong: [[84, 'You multiplied 7 by 12. But $12 is the price for 3 balls.'], [16, 'You added 4 to 12. That pays for only 1 more ball.'], [4, 'This is the price of one ball.']], hint: 'How much does one ball cost?' });

  lv(F, 3, 'Summer break starts in 6 weeks and 3 days. How many days is that?', 45, 'One week has 7 days. | 6 × 7 = 42 days. | Add the 3 days: 42 + 3 = 45 days.',
    { u: 'days', wrong: [[42, 'You forgot the 3 days.'], [33, 'You used 5 days for a week. A week has 7 days.'], [9, 'You added 6 and 3. Change the weeks into days first.']], hint: 'How many days are in one week?' });

  lv(U, 3, 'An egg farm packs the same number of eggs in every box. Which number is missing in the table?', 9, 'Find out how many eggs are in one box: 18 ÷ 3 = 6, and 30 ÷ 5 = 6. | So ask: how many boxes of 6 make 54? | 9 × 6 = 54, so the missing number is 9.',
    { u: 'boxes', wrong: [[7, 'The table does not count on by 2. Look at the eggs in one box.'], [6, 'This is how many eggs are in one box.'], [29, 'Do not add the 24 eggs to the boxes. Find the eggs in one box.']], hint: 'How many eggs are in one box? Use the first row.', ...tbl(['Boxes', 'Eggs'], [['3', '18'], ['5', '30'], ['?', '54']]) });

  lv(P, 3, 'A movie room has 8 rows. Each row has 6 seats on the left side and 4 seats on the right side. Which one does NOT give the number of all seats?', ['(8 × 6) + 4', ['8 × 10', 'Each row has 6 + 4 = 10 seats. So this is right.'], ['(8 × 6) + (8 × 4)', 'This is the left side and the right side. So it is right.'], ['(8 × 4) + (8 × 6)', 'You may add the two sides in any order. So it is right.']],
    'Each row has 10 seats, so there are 8 × 10 = 80 seats. | The left side has 8 × 6 = 48 seats, and the right side has 8 × 4 = 32 seats. 48 + 32 = 80. | (8 × 6) + 4 counts the right side of only one row. That is 52, and it is not right.',
    { hint: 'Every row has 4 seats on the right side. Is every row counted?' });
});
