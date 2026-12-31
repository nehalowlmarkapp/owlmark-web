// Grade 4 math, new questions of Dec 31, 2026 (part 2): dividing, estimating, comparing, problems with steps, equations.
// Original questions. No clips needed (grade 4).
window.OWL_MATH_LV('4', 'g4wb-', ({ lv, tbl }) => {
  const card = (t, s, rows, h) => ({ fig: { k: 'card', t, s, rows, ...(h ? { h } : {}) } });
  const D = ['div', 'NSO.2.4', '', 'Why check with multiplication? It puts the equal groups back together.'];
  const E = ['est', 'NSO.2.5', '', 'Why use friendly numbers? They are easy to calculate with, and the result is still close.'];
  const C = ['compare', 'OWN.4.compare', 'whole', 'Why ask who has more? It tells you if the answer must be larger or smaller.'];
  const S = ['multi', 'AR.1.1', '', 'Why name each number? Then you know which one the next step needs.'];
  const Q = ['eq', 'AR.2.2', '', 'Why work out one side first? The other side must have the same value.'];

  lv(D, 2, 'A family pays $1,260 for 4 plane tickets. All tickets cost the same. How much is one ticket?', ['$315', ['$1,256', 'You subtracted 4. Share the price by 4.'], ['$35', 'Check it: 4 × 35 is only 140.'], ['$310', 'Check it: 4 × 310 is 1,240. $20 are missing.']],
    'Share $1,260 by 4. | 4 × 300 = 1,200, and 60 dollars are left. 4 × 15 = 60. | 300 + 15 = 315, so one ticket costs $315.',
    { hint: 'How many hundreds does each ticket cost? What is left then?' });
  lv(D, 3, 'A printer makes 1,875 cards. A box holds 9 cards. The shop sells only full boxes. How many full boxes are there, and how many cards are left over?', ['208 boxes, 3 cards left over', ['28 boxes, 3 cards left over', 'You left out a 0. 9 × 28 is only 252.'], ['209 boxes, 0 cards left over', '9 × 209 is 1,881. There are not that many cards.'], ['207 boxes, 12 cards left over', '12 cards are enough for one more box.']],
    '200 boxes hold 200 × 9 = 1,800 cards, and 75 are left. | 8 more boxes hold 72 cards, and 3 are left. | 200 + 8 = 208. There are 208 full boxes, and 3 cards are left over.',
    { hint: 'How many cards are in 200 boxes?' });
  lv(D, 4, 'A bakery uses 1,350 eggs in a week of 6 days. It uses the same number each day. Eggs come in trays of 30. How many trays does it open each day, if it uses all of the eggs in a tray?', 8, 'First find the eggs for one day: 1,350 ÷ 6 = 225. | Now the trays: 7 trays have 210 eggs, and that is 15 too few. | So it needs one more tray: 7 + 1 = 8. The bakery opens 8 trays each day.',
    { wrong: [[7, '7 trays have only 210 eggs, and the bakery needs 225.'], [225, 'This is the number of eggs for one day.'], [45, 'This is the number of trays for the whole week.']], hint: 'How many eggs does the bakery use in one day?' });

  lv(E, 2, 'A family plans a trip. About how many miles do they drive in all?', ['about 1,200 miles', ['about 900 miles', 'You left out one of the days.'], ['about 12,000 miles', 'Count the zeros again. Each day is only a few hundred miles.'], ['about 1,500 miles', 'Round again: 289 is about 300, and 412 is about 400.']],
    'Round each day to the nearest hundred: 412 is about 400, 289 is about 300, and 515 is about 500. | Add: 400 + 300 + 500 = 1,200. | They drive about 1,200 miles.',
    { hint: 'Round the miles of each day to the nearest hundred.', ...card('Our trip', 'Miles', [['Monday', '412'], ['Tuesday', '289'], ['Wednesday', '515']]) });
  lv(E, 3, 'A school wants to buy 48 chairs. One chair costs $62. The school has $2,500. What does an estimate show?', ['50 × 60 = 3,000, so the money is not enough.', ['50 × 60 = 300, so the money is enough.', '5 × 6 is 30. Then come two zeros.'], ['40 × 60 = 2,400, so the money is enough.', '48 is closer to 50 than to 40.'], ['50 + 60 = 110, so the money is enough.', '48 chairs for $62 each means multiply.']],
    'Round both numbers: 48 is about 50, and 62 is about 60. | 50 × 60 = 3,000, so the chairs cost about $3,000. | This is much more than $2,500, so the money is not enough.',
    { hint: 'Which operation gives the price of all chairs? Round first.' });

  lv(C, 2, 'Look at the weights. The horse weighs how many times as much as the dog?', ['15 times', ['840 times', 'This is how many pounds more the horse weighs.'], ['960 times', 'You added the two weights.'], ['12 times', 'Check it: 12 × 60 is only 720.']],
    '“How many times as much” means divide: 900 ÷ 60. | 60 × 10 = 600, and 300 are left. 60 × 5 = 300. | 10 + 5 = 15, so the horse weighs 15 times as much as the dog.',
    { hint: 'How many dogs weigh as much as one horse?', ...card('Animal weights', 'Pounds', [['Cat', '9'], ['Dog', '60'], ['Horse', '900']]) });
  lv(C, 3, 'A small car costs $18,000. A truck costs 3 times as much. A family has $50,000. How much money is missing for the truck?', ['$4,000', ['$54,000', 'This is the price of the truck.'], ['$32,000', 'This is what is left after buying the small car.'], ['$14,000', 'Multiply again: 3 × 18 is 54.']],
    'The truck costs 3 × $18,000. | 3 × 18 = 54, so it costs $54,000. | 54,000 − 50,000 = 4,000. $4,000 is missing.',
    { hint: 'Find the price of the truck first.' });

  lv(S, 2, 'A family rents a boat for 4 hours. How much do they pay?', ['$125', ['$110', 'Add the price for the life jackets, too.'], ['$45', 'This is for the first hour and the life jackets. They stay 4 hours.'], ['$135', 'Only the first hour costs $35. The other three cost less.']],
    'The first hour costs $35. | The other 3 hours cost 3 × 25 = 75 dollars. | Then come the life jackets for $15: 35 + 75 + 15 = 125. The family pays $125.',
    { hint: 'How many hours come after the first one?', ...card('Lake Rentals', 'Motor boat', [['First hour', '$35'], ['Each extra hour', '$25'], ['Life jackets for all', '$15']]) });
  lv(S, 3, 'A bookstore has 14 shelves with 65 books each. It sells 378 books in one month. The books that are left are put on 7 shelves equally. How many books are on each shelf then?', ['76', ['130', 'Take away the books that were sold.'], ['532', 'This is the number of books that are left. Share them.'], ['54', 'You divided the books that were sold.']],
    'All books: 14 × 65 = 910. | Books that are left: 910 − 378 = 532. | Share them by 7 shelves: 532 ÷ 7 = 76. | There are 76 books on each shelf.',
    { hint: 'How many books are there at first? How many are left?' });

  lv(Q, 2, 'Tim buys 3 equal sandwiches and a drink for $2. He pays $20 in all. Which equation tells this story, if s is the price of one sandwich?', ['3 × s + 2 = 20', ['3 + s + 2 = 20', '3 sandwiches cost 3 times the price of one.'], ['3 × s − 2 = 20', 'The drink is part of the $20. Add it.'], ['3 × 2 + s = 20', 'The drink costs $2, and there is only one.']],
    '3 sandwiches cost 3 × s dollars. | The drink costs 2 dollars more: 3 × s + 2. | Everything together is 20 dollars, so the equation is 3 × s + 2 = 20.',
    { hint: 'How do you write the price of 3 sandwiches, if each one costs s?' });
  lv(Q, 3, 'Which number makes this true? 250 + □ = 4 × 85', ['90', ['340', 'This is the right side. How much more than 250 is it?'], ['590', 'You added 250. Undo it by subtracting.'], ['110', 'Multiply again: 4 × 85 is 340.']],
    'Work out the side without a box: 4 × 85 = 340. | So 250 + □ must be 340, too. | 340 − 250 = 90. The number is 90.',
    { hint: 'What is 4 × 85?' });
  lv(Q, 4, 'Gym A costs $40 to join and $25 a month. Gym B costs nothing to join and $35 a month. After how many months have both cost the same?', 4, 'After m months, gym A costs 40 + 25 × m dollars, and gym B costs 35 × m dollars. | Each month, gym B costs $10 more: 35 − 25 = 10. | Gym A starts $40 higher. 40 ÷ 10 = 4 months. | Check: 40 + 25 × 4 = 140, and 35 × 4 = 140. After 4 months, both have cost the same.',
    { wrong: [[10, 'This is how many dollars more gym B costs each month.'], [40, 'This is what gym A costs to join. How fast does gym B catch up?'], [140, 'This is what both cost by then. The question asks for the months.']], u: 'months', hint: 'How much more does gym B cost each month?' });
});
