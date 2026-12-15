/* Owlmark Grade 1 math: 34 original multiple-choice items in the style of FAST Star Math.
   Aligned to FLDOE B.E.S.T. Grade 1 benchmarks (checked 2026-12-15).
   Not copied from any released or secure item. Not affiliated with Renaissance. */
{
const { mc } = window.OWL_Q;
const N = 'num', A = 'alg', G = 'geo';
const pets = { k: 'picto', title: 'Pets in our class', rows: [['Dogs', 6], ['Cats', 4], ['Fish', 2]], per: 1, unit: 'pets' };
window.OWL_BANK['1'] = {
  short: 'Star Math', test: 'FAST Star Math practice', style: 'star', minutes: 0, shuffle: true,
  about: 'Short multiple-choice questions like the K-2 FAST Star Math test, 34 questions on test day. Your child can tap Read to me to hear each question. Have scratch paper ready.',
  cats: { num: 'Numbers, place value and fractions', alg: 'Adding, subtracting and equations', geo: 'Measurement, time, money, shapes and data' },
  items: [
    mc('g1m-0001', N, 'MA.1.NSO.1.1', 'Count by 5s: 35, 40, 45, ... What comes next?', ['50', '46', '55'], 'Counting by 5s adds 5 each time: 45 + 5 = 50.'),
    mc('g1m-0002', N, 'MA.1.NSO.1.1', 'What number comes just before 100?', ['99', '101', '90'], 'Counting up: 98, 99, 100. 99 is just before 100.'),
    mc('g1m-0003', N, 'MA.1.NSO.1.2', 'Which shows 58 in expanded form?', ['50 + 8', '5 + 8', '80 + 5'], '58 is 5 tens and 8 ones: 50 + 8.', { say: 'Which shows 58 in expanded form? 50 plus 8. 5 plus 8. 80 plus 5.' }),
    mc('g1m-0004', N, 'MA.1.NSO.1.3', 'Each long block is a ten. Each small block is a one. What number do the blocks show?', ['47', '74', '11'], '4 tens and 7 ones make 47.', { fig: { k: 'blocks', t: 4, o: 7 } }),
    mc('g1m-0005', N, 'MA.1.NSO.1.4', 'Which number is the greatest?', ['86', '68', '58'], 'Compare the tens first. 86 has 8 tens, which is the most.'),
    mc('g1m-0006', N, 'MA.1.NSO.2.1', '6 + 4 = ?', ['10', '9', '2'], '6 and 4 make 10.', { say: '6 plus 4 equals what?' }),
    mc('g1m-0007', N, 'MA.1.NSO.2.2', '8 + 7 = ?', ['15', '14', '1'], 'Make a ten: 8 + 2 = 10, and 5 more is 15.', { say: '8 plus 7 equals what?' }),
    mc('g1m-0008', N, 'MA.1.NSO.2.2', '13 − 5 = ?', ['8', '18', '7'], 'Think addition: 5 + 8 = 13, so 13 − 5 = 8.', { say: '13 minus 5 equals what?' }),
    mc('g1m-0009', N, 'MA.1.NSO.2.3', 'What number is 10 more than 46?', ['56', '47', '36'], '10 more adds 1 ten: 4 tens becomes 5 tens. 46 becomes 56.'),
    mc('g1m-0010', N, 'MA.1.NSO.2.3', 'What number is 1 less than 70?', ['69', '71', '60'], 'Counting back 1 from 70 is 69.'),
    mc('g1m-0011', N, 'MA.1.NSO.2.4', '37 + 5 = ?', ['42', '32', '87'], '37 + 3 = 40, and 2 more is 42.', { say: '37 plus 5 equals what?' }),
    mc('g1m-0012', N, 'MA.1.NSO.2.5', '24 − 3 = ?', ['21', '27', '20'], 'Count back 3 from 24: 23, 22, 21.', { say: '24 minus 3 equals what?' }),
    mc('g1m-0013', N, 'MA.1.FR.1.1', 'A sandwich is cut into 2 equal parts. What is each part called?', ['a half', 'a fourth', 'a third'], 'When a whole is cut into 2 equal parts, each part is one half.'),

    mc('g1m-0014', A, 'MA.1.AR.1.1', '4 + 6 + 3 = ?', ['13', '12', '10'], 'Make a ten first: 4 + 6 = 10. Then 10 + 3 = 13.', { say: '4 plus 6 plus 3 equals what?' }),
    mc('g1m-0015', A, 'MA.1.AR.1.1', 'Which is a smart way to add 7 + 5 + 3?', ['(7 + 3) + 5', '7 + 53', '(7 − 3) + 5'], '7 + 3 makes a ten. Then 10 + 5 = 15.', { say: 'Which is a smart way to add 7 plus 5 plus 3?' }),
    mc('g1m-0016', A, 'MA.1.AR.1.2', 'Ana has 9 stickers. She gets 6 more. How many stickers does she have now?', ['15', '3', '14'], '9 + 6: 9 + 1 = 10, and 5 more is 15.'),
    mc('g1m-0017', A, 'MA.1.AR.1.2', 'There were 16 bees. Some flew away. Now there are 9 bees. How many bees flew away?', ['7', '25', '8'], '16 − ? = 9. Count up from 9 to 16: that is 7.'),
    mc('g1m-0018', A, 'MA.1.AR.1.2', 'Tom has 12 marbles. Sue has 5 fewer marbles than Tom. How many marbles does Sue have?', ['7', '17', '5'], '5 fewer than 12 means 12 − 5 = 7.'),
    mc('g1m-0019', A, 'MA.1.AR.1.2', 'There are 8 red apples and 8 green apples. How many apples are there?', ['16', '0', '18'], 'Doubles: 8 + 8 = 16.'),
    mc('g1m-0020', A, 'MA.1.AR.2.1', 'Which can help you solve 14 − 6 = ?', ['6 + ? = 14', '14 + 6 = ?', '6 − 14 = ?'], 'Subtraction can be turned into a missing addend: 6 plus what makes 14? The answer is 8.', { say: 'Which can help you solve 14 minus 6?' }),
    mc('g1m-0021', A, 'MA.1.AR.2.2', 'Which one is true?', ['8 + 2 = 5 + 5', '8 + 2 = 9 + 2', '7 + 3 = 11'], 'Both sides of 8 + 2 = 5 + 5 equal 10.', { say: 'Which one is true? 8 plus 2 equals 5 plus 5. 8 plus 2 equals 9 plus 2. 7 plus 3 equals 11.' }),
    mc('g1m-0022', A, 'MA.1.AR.2.2', 'Is this true or false? 9 = 4 + 5', ['True', 'False'], '4 + 5 is 9, so both sides are equal. It is true.', { fixed: true, say: 'Is this true or false? 9 equals 4 plus 5.' }),
    mc('g1m-0023', A, 'MA.1.AR.2.3', '? + 5 = 12', ['7', '17', '8'], 'What plus 5 makes 12? 7 + 5 = 12.', { say: 'What number plus 5 equals 12?' }),
    mc('g1m-0024', A, 'MA.1.AR.2.3', '15 − ? = 9', ['6', '24', '5'], '15 minus what leaves 9? 15 − 6 = 9.', { say: '15 minus what number equals 9?' }),

    mc('g1m-0025', G, 'MA.1.M.1.2', 'A pencil is longer than a crayon. The crayon is longer than an eraser. Which is the shortest?', ['the eraser', 'the pencil', 'the crayon'], 'The pencil is longest, then the crayon, then the eraser.'),
    mc('g1m-0026', G, 'MA.1.M.2.1', 'What time does the clock show?', ['3:00', '12:15', '3:30'], 'The long hand points to 12 and the short hand points to 3. It is 3 o\'clock.', { fig: { k: 'clock', h: 3, m: 0 } }),
    mc('g1m-0027', G, 'MA.1.M.2.1', 'What time does the clock show?', ['7:30', '6:30', '7:00'], 'The long hand points to 6, which means half past. The short hand is between 7 and 8, so it is 7:30.', { fig: { k: 'clock', h: 7, m: 30 } }),
    mc('g1m-0028', G, 'MA.1.M.2.2', 'Which coin is worth 10 cents?', ['a dime', 'a nickel', 'a penny'], 'A dime is worth 10 cents. A nickel is 5 cents and a penny is 1 cent.'),
    mc('g1m-0029', G, 'MA.1.M.2.3', 'How much money is shown?', ['27¢', '25¢', '32¢'], 'Count the biggest coins first: 10, 20, 25, 26, 27 cents.', { fig: { k: 'coins', list: ['d', 'd', 'n', 'p', 'p'] }, say: 'How much money is shown? 27 cents. 25 cents. 32 cents.' }),
    mc('g1m-0030', G, 'MA.1.GR.1.1', 'Which shape has 6 sides?', ['A', 'B', 'C'], 'Shape A is a hexagon. It has 6 sides.', { fixed: true, fig: { k: 'shapes', list: ['hexagon', 'pentagon', 'square'] } }),
    mc('g1m-0031', G, 'MA.1.GR.1.1', 'How many corners (vertices) does a triangle have?', ['3', '4', '2'], 'A triangle has 3 sides and 3 corners.'),
    mc('g1m-0032', G, 'MA.1.GR.1.4', 'A can of soup is shaped like a...', ['cylinder', 'cone', 'cube'], 'A can has two flat circle ends and a curved side, like a cylinder.'),
    mc('g1m-0033', G, 'MA.1.DP.1.2', 'Each picture stands for 1 pet. How many dogs and cats are there in all?', ['10', '6', '12'], '6 dogs + 4 cats = 10.', { fig: pets }),
    mc('g1m-0034', G, 'MA.1.DP.1.2', 'How many more dogs than fish are there?', ['4', '8', '2'], '6 dogs and 2 fish: 6 − 2 = 4 more dogs.', { fig: pets })
  ]
};
}
