// Grade 3 math, new questions of Jan 1, 2027 (part 3): two-digit multiplying, longer stories, patterns, area, perimeter.
// Original questions. Grade 3 has recorded voice: after a change here, new clips are needed.
window.OWL_MATH_LV('3', 'g3wc-', ({ lv, tbl }) => {
  const card = (t, s, rows, h) => ({ fig: { k: 'card', t, s, rows, ...(h ? { h } : {}) } });
  const plan = (pts, lab, dash, say) => ({ fig: { k: 'plan', pts, lab, ...(dash ? { dash } : {}), ...(say ? { say } : {}) } });
  const T2 = ['two', 'OWN.3.two', 'add', 'Why break the number into tens and ones? Then you can use facts that you know.'];
  const S = ['multi', 'AR.1.2', '', 'Why two steps? You must know one number before you can find the other.'];
  const N = ['pat', 'AR.3.3', '', 'Why look at the jumps? A pattern follows one rule all the time.'];
  const A = ['area', 'GR.2.2', '', 'Why multiply? The area is the number of square units, and they lie in equal rows.'];
  const P = ['perim', 'GR.2.3', '', 'Why add the sides? The perimeter is the distance all the way around.'];

  lv(T2, 3, 'A class of 26 children goes to the museum with 3 adults. How much do the children pay for their tickets?', 104, 'The children’s ticket costs $4, and there are 26 children: 26 × 4. | 20 × 4 = 80, and 6 × 4 = 24. | 80 + 24 = 104, so the children pay $104.',
    { u: 'dollars', wrong: [[116, 'You counted the 3 adults as children.'], [137, 'You added the adult tickets. The question is only about the children.'], [30, 'You added 26 and 4. Each child pays $4.']], hint: 'Which price is for children? How many children are there?', ...card('Museum tickets', '', [['Child', '$4'], ['Adult', '$11'], ['Open', '9 to 5 o’clock']]) });
  lv(T2, 4, 'A hall has 5 rows with 18 chairs in each row. 100 parents want to come to the school play. Are there enough chairs?', ['No, 10 more chairs are needed.', ['Yes, 10 chairs are left over.', 'Is 90 more or less than 100?'], ['No, 50 more chairs are needed.', 'This is only 5 × 10. Multiply the 8, too.'], ['Yes, there are exactly 100 chairs.', '5 × 20 is 100. But each row has only 18 chairs.']],
    'Find the number of chairs: 5 × 18. | 5 × 10 = 50, and 5 × 8 = 40. That is 90 chairs. | 100 − 90 = 10, so 10 more chairs are needed.', { hint: 'How many chairs are in all 5 rows?' });

  lv(S, 3, 'Nina has $40. She buys 3 T-shirts and 1 cap at this yard sale. How much money does she have left?', 14, 'The T-shirts: 3 × 6 = 18 dollars. | Add the cap: 18 + 8 = 26 dollars. | 40 − 26 = 14, so she has $14 left.',
    { u: 'dollars', wrong: [[26, 'This is what she pays. How much is left?'], [22, 'You forgot the cap.'], [10, 'Three T-shirts cost 3 × $6 = $18. Then add the $8 cap.']], hint: 'First find out how much the 3 T-shirts cost.', ...card('Yard sale', 'Saturday', [['T-shirt', '$6'], ['Jeans', '$9'], ['Cap', '$8']]) });
  lv(S, 4, 'A swim team has 350 points before the last meet. In the last meet, it wins 4 races and gets 8 points for each race. It needs 400 points to win a trophy. Does the team get the trophy?', ['No, it is 18 points short.', ['Yes, it has 32 points too many.', 'The 32 points are from the last meet. Add them to 350.'], ['No, it is 38 points short.', 'You added 4 and 8. Each of the 4 races brings 8 points.'], ['No, it is 50 points short.', 'You forgot the points from the last meet.']],
    'The last meet: 4 × 8 = 32 points. | Now the team has 350 + 32 = 382 points. | 400 − 382 = 18, so it is 18 points short.', { hint: 'How many points does the team get in the last meet?' });

  lv(N, 3, 'A parking garage has this price list. The pattern goes on. How much do 6 hours cost?', 23, 'Find the jump from one hour to the next: 11 − 8 = 3, and 14 − 11 = 3. | The rule is “add 3.” | 4 hours: 17. 5 hours: 20. 6 hours: 23. So 6 hours cost $23.',
    { u: 'dollars', wrong: [[17, 'This is the price for 4 hours.'], [48, 'You used $8 for every hour. Only the first hour costs $8.'], [20, 'This is the price for 5 hours.']], hint: 'How much more is each hour?', ...tbl(['Hours', 'Price'], [['1', '$8'], ['2', '$11'], ['3', '$14']]) });
  lv(N, 4, 'Joe adds two odd numbers. Then he adds 1. What can you say about his answer?', ['It is always odd.', ['It is always even.', 'Try it: 3 + 5 + 1. Is that even?'], ['It can be even or odd.', 'Try two or three examples. What do you see each time?'], ['It always ends in 1.', 'Try it: 3 + 5 + 1 = 9.']],
    'Two odd numbers make an even number. For example, 3 + 5 = 8. | If you add 1 to an even number, you get an odd number: 8 + 1 = 9. | Try another one: 7 + 9 = 16, and 16 + 1 = 17. It is always odd. || Why always? Two odd numbers each have one left over. These two make a pair, and then the 1 is alone.', { hint: 'Try it with small numbers, such as 3 and 5.' });

  lv(A, 3, 'This is the plan of a small store. What is the area of the floor?', ['46 square yards', ['30 square yards', 'You found only one part. Add the other one.'], ['80 square yards', 'You used 10 by 8. But a corner of this rectangle is missing.'], ['36 square yards', 'This is the distance around. Find the space inside.']],
    'Cut the shape along the dashed line into two rectangles. | The part below: 10 × 3 = 30 square yards. | The part above: 4 × 4 = 16 square yards. | 30 + 16 = 46, so the area is 46 square yards.',
    { hint: 'The dashed line cuts the floor into two rectangles. Find each area.', ...plan([[0, 0], [10, 0], [10, 3], [4, 3], [4, 7], [0, 7]], [[5, 0, '10 yd', 'b'], [10, 1.5, '3 yd', 'r'], [4, 5, '4 yd', 'r'], [2, 7, '4 yd', 't']], [[0, 3, 4, 3]], 'A floor plan in the shape of an L, cut into a rectangle of 10 yards by 3 yards and a square with sides of 4 yards.') });

  lv(P, 3, 'Mr. Ortiz wants to put a fence around his yard. He finds 60 feet of fence in the garage. How much more fence does he need?', 24, 'Find the distance around: 25 + 17 + 25 + 17. | 25 + 25 = 50, and 17 + 17 = 34. That is 84 feet. | 84 − 60 = 24, so he needs 24 more feet.',
    { u: 'feet', wrong: [[84, 'This is all the way around. He has 60 feet already.'], [18, 'You added only two sides of the yard. A rectangle has four.'], [144, 'You added the 60 feet. He has them already.']], hint: 'How far is it around the yard? Add all four sides.', ...plan([[0, 0], [10, 0], [10, 6.8], [0, 6.8]], [[5, 0, '25 feet', 'b'], [0, 3.4, '17 feet', 'l']], null, 'A rectangle yard, 25 feet long and 17 feet wide.') });
  lv(P, 4, 'A square table has sides of 4 feet. Ms. Bell puts two of these tables together to make one long table. A chair takes 2 feet along the edge. How many chairs fit around the long table?', ['12', ['16', 'This is for two single tables. Two sides are hidden now.'], ['24', 'This is how many feet it is around. Each chair takes 2 feet.'], ['8', 'This is for only one table.']],
    'The long table is 8 feet long and 4 feet wide. | Around it: 8 + 4 + 8 + 4 = 24 feet. | Each chair takes 2 feet: 24 ÷ 2 = 12 chairs.', { hint: 'How long and how wide is the new table?' });
});
