/* Owlmark Kindergarten math: 34 original multiple-choice items in the style of FAST Star Math
   (34 questions, read-aloud available). Aligned to FLDOE B.E.S.T. Kindergarten benchmarks (checked 2026-12-15).
   Not copied from any released or secure item. Not affiliated with Renaissance. */
{
const { mc } = window.OWL_Q;
const N = 'num', A = 'alg', G = 'geo';
const votes = { k: 'picto', title: 'Favorite fruit votes', rows: [['Apples', 4], ['Bananas', 2], ['Grapes', 5]], per: 1, unit: 'votes' };
window.OWL_BANK['K'] = {
  short: 'Star Math', test: 'FAST Star Math practice', style: 'star', minutes: 0, shuffle: true,
  about: 'Short multiple-choice questions like the K-2 FAST Star Math test, 34 questions on test day. Your child can tap Read to me to hear each question. Sit nearby and help with the buttons, but let your child choose the answers.',
  cats: { num: 'Counting and numbers', alg: 'Adding and subtracting', geo: 'Shapes, measuring and data' },
  items: [
    mc('gKm-0001', N, 'MA.K.NSO.1.1', 'How many apples?', ['7', '6', '8'], 'Touch each apple once as you count: 1, 2, 3, 4, 5, 6, 7.', { fig: { k: 'objs', n: 7, kind: 'apple' } }),
    mc('gKm-0002', N, 'MA.K.NSO.1.1', 'How many stars?', ['12', '11', '13'], 'Count the first row of 5, then keep going: 6, 7, 8, 9, 10, 11, 12.', { fig: { k: 'objs', n: 12, kind: 'star' } }),
    mc('gKm-0003', N, 'MA.K.NSO.1.3', 'Which word tells the place right after second?', ['third', 'first', 'fifth'], 'First, second, third, fourth, fifth. Third comes right after second.'),
    mc('gKm-0004', N, 'MA.K.NSO.1.4', 'Kim has 8 fish. Jo has 5 fish. Who has more fish?', ['Kim', 'Jo', 'They have the same'], '8 is more than 5, so Kim has more fish.'),
    mc('gKm-0005', N, 'MA.K.NSO.1.4', 'Which number is less than 14?', ['11', '16', '19'], 'When you count, 11 comes before 14, so 11 is less.'),
    mc('gKm-0006', N, 'MA.K.NSO.2.1', 'What number comes next? 17, 18, 19, ...', ['20', '21', '10'], 'After 19 comes 20.'),
    mc('gKm-0007', N, 'MA.K.NSO.2.1', 'Count by tens: 10, 20, 30, ... What comes next?', ['40', '31', '50'], 'Counting by tens: 10, 20, 30, 40.'),
    mc('gKm-0008', N, 'MA.K.NSO.2.1', 'Count back: 15, 14, 13, ... What comes next?', ['12', '14', '16'], 'Counting back means each number is one less: 15, 14, 13, 12.'),
    mc('gKm-0009', N, 'MA.K.NSO.2.2', 'The long block is a ten. The small blocks are ones. What number do the blocks show?', ['16', '61', '7'], '1 ten and 6 ones make 16.', { fig: { k: 'blocks', t: 1, o: 6 } }),
    mc('gKm-0010', N, 'MA.K.NSO.2.2', 'Which number is the same as 1 ten and 3 ones?', ['13', '31', '4'], '1 ten is 10. 10 and 3 more is 13.'),
    mc('gKm-0011', N, 'MA.K.NSO.2.3', 'Which number is between 8 and 10 on a number line?', ['9', '7', '11'], '8, 9, 10. The number 9 is between them.'),
    mc('gKm-0012', N, 'MA.K.NSO.3.1', 'There are 3 apples. Then 2 more apples come. How many apples in all?', ['5', '4', '6'], '3 and 2 more: 4, 5. There are 5 apples.', { fig: { k: 'objs', n: 5, kind: 'apple' } }),
    mc('gKm-0013', N, 'MA.K.NSO.3.2', '4 + 3 = ?', ['7', '6', '1'], 'Start at 4 and count on 3: 5, 6, 7.', { say: '4 plus 3 equals what?' }),
    mc('gKm-0014', N, 'MA.K.NSO.3.2', '9 − 4 = ?', ['5', '13', '4'], 'Start at 9 and count back 4: 8, 7, 6, 5.', { say: '9 minus 4 equals what?' }),

    mc('gKm-0015', A, 'MA.K.AR.1.1', 'What number goes with 6 to make 10?', ['4', '3', '16'], '6 and 4 make 10. On a ten frame, 6 spaces are full and 4 are empty.'),
    mc('gKm-0016', A, 'MA.K.AR.1.1', '7 + ? = 10', ['3', '17', '2'], 'Count up from 7 to 10: 8, 9, 10. That is 3 more.', { say: '7 plus what number equals 10?' }),
    mc('gKm-0017', A, 'MA.K.AR.1.2', 'Which is another way to make 8?', ['5 + 3', '4 + 3', '6 + 3'], '5 + 3 = 8. The others make 7 and 9.', { say: 'Which is another way to make 8?' }),
    mc('gKm-0018', A, 'MA.K.AR.1.2', 'Which two numbers make 6?', ['2 and 4', '3 and 4', '1 and 4'], '2 and 4 make 6.'),
    mc('gKm-0019', A, 'MA.K.AR.1.3', 'Lily has 5 balloons. She gets 3 more. How many balloons does she have now?', ['8', '2', '7'], '5 and 3 more: 6, 7, 8.'),
    mc('gKm-0020', A, 'MA.K.AR.1.3', 'There are 9 birds. 4 birds fly away. How many birds are left?', ['5', '13', '4'], '9 take away 4 is 5.'),
    mc('gKm-0021', A, 'MA.K.AR.1.3', 'Max has 2 red cars and 6 blue cars. How many cars does he have?', ['8', '4', '26'], '2 and 6 make 8.'),
    mc('gKm-0022', A, 'MA.K.AR.2.1', 'Which one is true?', ['3 + 2 = 5', '3 + 2 = 6', '3 + 2 = 4'], '3 and 2 more is 5.', { say: 'Which one is true? 3 plus 2 equals 5. 3 plus 2 equals 6. 3 plus 2 equals 4.' }),
    mc('gKm-0023', A, 'MA.K.AR.2.1', 'Which one is true?', ['7 − 1 = 6', '7 − 1 = 8', '7 − 1 = 5'], '7 take away 1 is 6.', { say: 'Which one is true? 7 minus 1 equals 6. 7 minus 1 equals 8. 7 minus 1 equals 5.' }),
    mc('gKm-0024', A, 'MA.K.AR.1.3', 'There are 8 ducks in a pond. 2 more ducks come. How many ducks are there now?', ['10', '6', '9'], '8 and 2 more: 9, 10.'),

    mc('gKm-0025', G, 'MA.K.GR.1.1', 'Which shape is a triangle?', ['A', 'B', 'C'], 'A triangle has 3 straight sides and 3 corners. Shape A is the triangle.', { fixed: true, fig: { k: 'shapes', list: ['triangle', 'circle', 'square'] } }),
    mc('gKm-0026', G, 'MA.K.GR.1.1', 'Which shape is a circle?', ['C', 'A', 'B'], 'A circle is round with no corners. Shape C is the circle.', { fixed: true, choices: ['A', 'B', 'C'], answer: 2, fig: { k: 'shapes', list: ['rectangle', 'hexagon', 'circle'] } }),
    mc('gKm-0027', G, 'MA.K.GR.1.4', 'Which object is shaped like a sphere?', ['a ball', 'a box', 'a can'], 'A sphere is round all over, like a ball.'),
    mc('gKm-0028', G, 'MA.K.GR.1.3', 'Which solid shape can roll and can also be stacked?', ['cylinder', 'cube', 'sphere'], 'A cylinder has a curved side to roll on and flat ends to stack. A cube cannot roll and a sphere cannot stack.'),
    mc('gKm-0029', G, 'MA.K.GR.1.2', 'How many sides does a square have?', ['4', '3', '5'], 'A square has 4 sides that are all the same length.'),
    mc('gKm-0030', G, 'MA.K.M.1.1', 'What can you measure about a pencil?', ['how long it is', 'its color', 'its name'], 'Length is something we can measure. Color and name are not measured.'),
    mc('gKm-0031', G, 'MA.K.M.1.2', 'A crayon is 3 inches long. A marker is 5 inches long. Which is longer?', ['the marker', 'the crayon', 'they are the same'], '5 is more than 3, so the marker is longer.'),
    mc('gKm-0032', G, 'MA.K.M.1.2', 'Which is the heaviest?', ['an elephant', 'a mouse', 'a feather'], 'An elephant weighs much more than a mouse or a feather.'),
    mc('gKm-0033', G, 'MA.K.DP.1.1', 'Kids voted for their favorite fruit. Which fruit got the most votes?', ['Grapes', 'Apples', 'Bananas'], 'Grapes have the most stars: 5.', { fig: votes }),
    mc('gKm-0034', G, 'MA.K.DP.1.1', 'How many more votes did apples get than bananas?', ['2', '6', '4'], 'Apples have 4 and bananas have 2. 4 is 2 more than 2.', { fig: votes })
  ]
};
}
