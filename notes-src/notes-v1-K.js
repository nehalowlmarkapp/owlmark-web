/* ===== Owl Notes: Kindergarten math (2026-12-29). Format: notes-v0-k2kit.js. Checked against K.CC, K.OA, K.NBT, K.MD, K.G. ===== */
(function(){
if (!window.OWL_NOTE_K2) return;
const { svg, T, B, nl, dot, rect, frame, blocks, poly, bars, SKY, CORAL } = window.OWL_NOTE_K2PIC;
const P = {
 count: svg(76, [1, 2, 3, 4, 5, 6, 7].map((n, i) => dot(30 + i * 43, 28, 13) + T(30 + i * 43, 62, n, B + (n === 7 ? ' font-size="17"' : ''))).join('')),
 seq: nl(10, 100, { step: 10, y: 60, jumps: [[10, 20, '+10'], [20, 30, '+10'], [30, 40, '+10']] }),
 cmp: svg(84, [0, 1, 2, 3, 4, 5].map(i => dot(60 + i * 36, 22, 12)).join('') + [0, 1, 2, 3].map(i => dot(60 + i * 36, 60, 12, CORAL)).join('') + [0, 1, 2, 3].map(i => `<line x1="${60 + i * 36}" y1="35" x2="${60 + i * 36}" y2="47" stroke-dasharray="3 2"/>`).join('') + T(24, 27, '6', B + ' font-size="17"') + T(24, 65, '4', B + ' font-size="17"')),
 teen: svg(76, frame(20, 14, 10) + frame(180, 14, 0, 4) + T(80, 74, 'one ten', B) + T(240, 74, '4 ones', B)),
 facts: svg(60, [0, 1, 2, 3].map(i => dot(24 + i * 28, 28, 11)).join('') + T(142, 34, '+', B + ' font-size="19"') + [0, 1, 2].map(i => dot(170 + i * 28, 28, 11, CORAL)).join('') + T(270, 34, '= 7', B + ' font-size="19"')),
 word: svg(76, rect(20, 12, 130, 50, SKY, .25) + [0, 1, 2, 3, 4].map(i => dot(38 + i * 23, 37, 9)).join('') + T(172, 43, '→', 'font-size="22"') + rect(194, 12, 106, 50, SKY, .25) + [0, 1].map(i => dot(212 + i * 23, 37, 9)).join('') + T(85, 74, '5 birds', B) + T(247, 74, '3 fly away: 2 are left', B)),
 ten: svg(76, frame(100, 10, 7, 3) + T(160, 74, '7 and 3 make 10', B)),
 shapes: svg(96, dot(42, 40, 26) + poly('92,66 148,66 120,14') + rect(170, 14, 52, 52, '#ffc93c', .6) + rect(242, 22, 70, 38, '#ffc93c', .6) + ['circle', 'triangle', 'square', 'rectangle'].map((s, i) => T([42, 120, 196, 277][i], 88, s, B)).join('')),
 build: svg(92, poly('20,70 100,70 100,20') + poly('20,70 20,20 100,20', CORAL) + T(134, 50, 'or', B) + poly('170,70 220,70 195,24') + poly('195,24 245,24 220,70', CORAL) + poly('220,70 270,70 245,24') + T(60, 88, '2 triangles', B) + T(220, 88, '3 triangles', B)),
 meas: svg(80, `<line x1="30" y1="6" x2="30" y2="70" stroke-dasharray="4 3"/>` + rect(30, 14, 210, 16) + rect(30, 46, 130, 16, SKY) + T(280, 27, 'longer', B) + T(200, 59, 'shorter', B)),
 data: bars([['Dogs', 5], ['Cats', 3], ['Fish', 2]], 6, 'Our pets', 1)
};
window.OWL_NOTE_K2('K', 'Math', [['Counting and numbers', ['count', 'seq', 'cmp', 'teen']], ['Adding and taking away', ['facts', 'word', 'ten']], ['Shapes', ['shapes', 'build']], ['Measuring and sorting', ['meas', 'data']]], ['count', 'ten', 'shapes'], P, `
# count | Counting objects
b: You count to find out how many. Touch each thing one time and say one number. The last number you say tells how many there are.
w: Count = Say one number for each thing. | How many = The number of things in a group. | Zero = None at all. We write 0. | Group = Things that are together.
r: Say the numbers in order: 1, 2, 3, 4, 5. | Touch each thing only one time. | The last number you say is how many. | If you move the things around, the number stays the same.
c: The last number is 7. There are 7 dots.
x: You see 5 buttons in a row. How many buttons are there? | Touch the first button. Say 1. | Touch the next ones: 2, 3, 4, 5. | You said 5 last. => 5 buttons
y: 8 blocks are spread all over the rug. How can you count them without a mistake? | Put the blocks in a row. | Touch one block for each number. | Stop when every block is touched: 1, 2, 3, 4, 5, 6, 7, 8. => 8 blocks
o: Be careful not to count one thing two times. Move each thing to the side after you count it.
t: One touch, one number.
l: You count when you set the table. How many forks do you need?
g: Let your child count real things, such as stairs or grapes. Then ask, "So how many are there?" A child who knows says the last number and does not count again.
q: Hold up one hand. How many fingers? => 5 | Count: 1, 2, 3, 4. What comes next? => 5 | A plate has no cookies. What number is that? => 0 | You count 6 toys. Then you mix them up. How many now? => 6 | You have 9 beads. You put one more bead down. How many now? => 10
k: seq cmp
dw: Each thing gets one number, and no number is skipped. That is why the last number is the same if you start on the left, on the right or in the middle.
dx: Ava counts 7 ducks. Then she counts them again and starts with a different duck. What number will she get? | No duck came and no duck left. | She still gives each duck one number. | The last number is the same. => 7 ducks
ds: Leo has 6 cars. He counts 1, 2, 3, 4, 5, 6, 7. He touched one car two times.
df: Each car gets only one number. Push each car away after you count it. There are 6 cars.
dg: Draw 10 dots. Cross out 1. How many are not crossed out? => 9 | 4 children each need a cup. How many cups? => 4 | Which group has more, 6 big balls or 8 small beads? => The 8 small beads
# seq | Counting by 1s and 10s
b: Numbers have an order. You can start at any number and count on. You can also jump by tens: 10, 20, 30.
w: Count on = Start at a number and keep going. | Next = The number that comes right after. | Before = The number that comes right in front. | Tens = 10, 20, 30, 40, 50, 60, 70, 80, 90, 100.
r: To count by 1s, say the next number each time. | After 9 comes a new ten: 19, 20 and 29, 30. | To count by 10s, say 10, 20, 30, all the way to 100. | You do not need to start at 1.
c: Each jump is ten more. Ten jumps from 0 take you to 100.
x: Start at 14. Count on three numbers. | Say the number after 14: 15. | Say two more: 16, 17. => 15, 16, 17
y: What number is missing? 27, 28, ___, 30 | Count from 27: 27, 28. | The next number is 29. | Check: after 29 comes 30. => 29
o: Watch out when you get to a 9. After 39 comes 40, not 30 and not 50.
t: The tens sound like counting: six-ty, seven-ty, eight-y, nine-ty.
l: You count on when you play a board game and move your piece.
g: Count together on the stairs or in the car. Start at a number such as 23, not at 1. It is harder, and it helps later with adding.
q: What comes after 12? => 13 | What comes after 49? => 50 | Count by tens: 30, 40, 50, ___ => 60 | What number is missing? 16, ___, 18 => 17 | You count by tens from 10 to 60. How many numbers do you say? => 6
k: count teen
dw: The numbers 1 to 9 come back again and again: 21, 22, 23 and then 31, 32, 33. Only the ten changes. If you know the pattern, you can count all the way to 100.
dx: Mia counts by ones from 58 to 63. What numbers does she say after 58? | After 58 comes 59. | 59 ends in 9, so a new ten is next: 60. | Go on: 61, 62, 63. => 59, 60, 61, 62, 63
ds: Ben counts 27, 28, 29, 40.
df: After the twenties come the thirties. The number after 29 is 30.
dg: What number is just before 50? => 49 | Count by tens. What comes after 90? => 100 | Start at 95. Count on five numbers. Where do you stop? => 100
# cmp | Comparing and ordering numbers
b: You can tell which group has more. Match the things one to one. The group with some left over has more.
w: More = A bigger number of things. | Fewer (or less) = A smaller number of things. | Equal (the same) = Both groups have the same number. | Compare = Look at two groups and tell which is more.
r: Match one from each group. Leftovers mean more. | The number you say later when you count is greater. | If nothing is left over, the groups are equal. | Look at how many, not at how big the things are.
c: Two yellow dots have no partner. So 6 is more than 4.
x: Which is more, 7 or 5? | Count: 1, 2, 3, 4, 5, 6, 7. | You say 7 after 5. => 7 is more
y: Put these in order from least to most: 8, 3, 6. | Count up and listen for the numbers. | You say 3 first, then 6, then 8. => 3, 6, 8
o: A long row does not always have more. Things can be far apart. Count them to be sure.
t: Later in the count means more.
l: You compare when you ask, "Who has more grapes?"
g: Put out two small groups of cereal. Ask which has more and how your child knows. Try one row that is spread out and one that is close together.
q: Which is more, 9 or 6? => 9 | Which is less, 2 or 4? => 2 | You have 5 cups and 5 lids. Are they equal? => Yes | Name a number that is more than 8. => 9, 10 or any greater number | Sam has 7 shells. Eva has 2 fewer. How many does Eva have? => 5
k: count data
dw: When you match one to one, the partners cancel out. Only the leftovers matter. The leftovers show how many more.
dx: There are 8 kids and 6 chairs. How many kids have no chair? | Give one chair to each kid. | 6 kids sit down. | Count the others: 7, 8. That is 2 kids. => 2 kids
ds: Kai says 3 big apples are more than 5 little berries.
df: More means how many, not how big. 5 comes after 3, so there are more berries.
dg: Name a number between 6 and 9. => 7 or 8 | I am more than 4 and less than 6. What am I? => 5 | You have 10 beads. Your friend has 7. How many more do you have? => 3
# teen | Teen numbers: tens and ones
b: Every number from 11 to 19 is one full ten and some more ones. The number 14 is 10 and 4 more.
w: Ten = A full group of 10. | Ones = The extra ones that do not fill a ten. | Teen number = A number from 11 to 19. | Ten frame = A box with 10 spaces.
r: Fill the ten frame first. | Count the extra ones. | The 1 in a teen number stands for one ten. | The second digit tells how many extra ones.
c: One full frame is 10. There are 4 more. That makes 14.
x: What number is 10 and 6 more? | Start at 10. | Count on 6: 11, 12, 13, 14, 15, 16. => 16
y: 18 crayons fill a box of 10. How many crayons are left over? | 18 is one ten and some ones. | The second digit is 8. => 8 crayons
o: Thirteen and thirty sound alike. Thirteen is 13 (one ten). Thirty is 30 (three tens).
t: The 1 in front means one full ten.
l: A pack of 12 eggs is 10 eggs and 2 more.
g: Use an egg carton with two cups cut off as a ten frame. Give your child 11 to 19 small things and ask, "One full ten and how many more?"
q: 10 and 3 more is ___ => 13 | 17 is 10 and ___ => 7 | Which is more, 12 or 15? => 15 | What number is 10 and 1 more? => 11 | 10 and what number make 19? => 9
k: seq ten
dw: We have only ten digits, 0 to 9. When we have ten ones, we tie them into a group and write a 1 in a new place. That is why 1 and 4 can mean fourteen.
dx: Two bags have the same number. Bag A has one ten and 5 ones. Bag B has 9 beads and some more. How many more does bag B have than 9? | Bag A has 15. | Count on from 9 to 15: 10, 11, 12, 13, 14, 15. | That is 6 numbers. => 6 more
ds: Zoe writes fourteen as 41.
df: The ten goes first. 14 is 1 ten and 4 ones. 41 is 4 tens and 1 one.
dg: What number is one more than 19? => 20 | You have 16 stickers. You give away 6. How many are left? => 10 | Which has more ones, 13 or 18? => 18
# facts | Adding and subtracting within 10
b: Adding puts groups together. Subtracting takes some away. You can use fingers, dots or a picture.
w: Add (+) = Put together. | Subtract (−) = Take away. | Equals (=) = Is the same as. | Number sentence = Numbers and signs, such as 4 + 3 = 7.
r: To add, start with the bigger number and count on. | To subtract, start with all and take some away. | Adding 0 changes nothing. | You can add in any order: 2 + 5 is the same as 5 + 2.
c: 4 dots and 3 dots make 7 dots.
x: What is 6 + 2? | Start at 6. | Count on 2: 7, 8. => 8
y: What number is missing? 5 + ___ = 9 | Start at 5. | Count up to 9: 6, 7, 8, 9. | That is 4 numbers. => 4
o: Do not count the first number again. For 6 + 2, say 7, 8. Do not say 6, 7.
t: Put the big number in your head and count on.
l: You add when you put your toys and a friend's toys together.
g: Play "How many now?" Put 4 beans under a cup, add 2 more, and ask how many are under the cup. Let your child check.
q: 3 + 4 = ___ => 7 | 8 − 2 = ___ => 6 | 9 + 0 = ___ => 9 | 5 − 5 = ___ => 0 | 2 + 3 + 4 = ___ => 9
k: word ten
dw: Adding and subtracting undo each other. If 4 + 3 = 7, then 7 − 3 = 4. The 3 comes in, and the 3 goes out again.
dx: Nia has 4 red pens and 5 blue pens. She gives away 3 pens. How many pens does she have now? | Put them together: 4 + 5 = 9. | Take away 3: 9 − 3 = 6. => 6 pens
ds: Tim says 7 − 2 = 6. He counted back 7, 6.
df: Start at 7 but do not count it. Count back two steps: 6, 5. So 7 − 2 = 5.
dg: Name two numbers that make 8. => 4 and 4, 5 and 3, 6 and 2, 7 and 1, or 8 and 0 | What is 10 − 4? => 6 | I add 3 to a number and get 9. What is the number? => 6
# word | Story problems
b: A number story tells what happened. Did more come, or did some go away? That tells you to add or to take away.
w: Story problem = A little story with a question. | In all = Everything together. | Left = What is still there. | Join = Come together.
r: Listen to the whole story first. | Act it out or draw it. | More come: add. Some go away: take away. | Say the answer with a word: "6 birds," not just "6."
c: Five birds, and three fly away. Two birds are left.
x: 4 frogs sit on a log. 3 more frogs come. How many frogs are there now? | More frogs come, so add. | 4 + 3 = 7. => 7 frogs
y: Ana has 8 grapes. Some are green and 5 are red. How many are green? | All of them make 8. | Start at 5 and count up to 8: 6, 7, 8. | That is 3. => 3 green grapes
o: Do not just add every time. Ask, "Will the answer be more or less than what we started with?"
t: See it, draw it, solve it.
l: You use number stories when you share snacks with a friend.
g: Tell short stories with your child's own toys. Then trade places and let your child make up a story for you to solve.
q: 5 ducks swim. 2 more come. How many ducks? => 7 | You have 6 nuts. You eat 1. How many are left? => 5 | 3 cats and 3 dogs play. How many pets in all? => 6 | 9 kids play. 4 go home. How many are left? => 5 | There are 10 hats. 6 are blue. The others are red. How many are red? => 4
k: facts ten
dw: A drawing shows what the words mean. When you can see the story, you do not have to guess if you add or take away.
dx: 6 kids are on the bus. 2 get off. Then 3 get on. How many kids are on the bus now? | Two get off: 6 − 2 = 4. | Three get on: 4 + 3 = 7. => 7 kids
ds: Eli hears "Mom had 7 eggs and used 3." He says 10 eggs are left.
df: She used some, so there are fewer. Take away: 7 − 3 = 4 eggs.
dg: You have 5 shells. How many more do you need to have 9? => 4 | 2 cows, 2 pigs and 2 hens live on a farm. How many animals? => 6 | Make up a story for 8 − 3. What is the answer? => 5
# ten | Making 10 and number partners
b: Two numbers that make 10 are partners. 7 and 3 are partners. If you know the partners of 10, adding gets easy.
w: Partners = Two numbers that make a total. | Total = All of it together. | Take apart = Break a number into two parts. | Full ten = Exactly 10, with no empty space.
r: The partners of 10 are 1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5, and 0 and 10. | In a ten frame, the empty boxes show the partner. | One number goes up by 1, and the other goes down by 1. | Other numbers have partners too: 5 is 4 and 1, or 3 and 2.
c: 7 boxes are yellow. 3 boxes are orange. The frame is full.
x: How many more do you need to make 10 if you have 6? | Start at 6. | Count up to 10: 7, 8, 9, 10. | That is 4. => 4
y: Show three ways to take apart 6. | Start with 5 and 1. | Move one over: 4 and 2. | Move one more: 3 and 3. => 5 and 1, 4 and 2, 3 and 3
o: Do not stop at 9. A full ten has no empty box.
t: Use your ten fingers. Fingers up and fingers down are partners.
l: You use partners of 10 when you see 8 fingers and know that 2 are hiding.
g: Hold up some fingers and ask, "How many more to make ten?" A minute a day is enough. These pairs help with all the adding in grade 1.
q: 5 and ___ make 10. => 5 | 8 and ___ make 10. => 2 | 10 and ___ make 10. => 0 | Name two partners of 7. => 6 and 1, 5 and 2, 4 and 3, or 7 and 0 | 10 is 4 and 4 and ___. => 2
k: facts teen
dw: When you move one dot from one side to the other, you still have 10 dots. One side gets one more, and the other side gets one less. That is why there are so many ways to make 10.
dx: A box holds 10 eggs. There are 3 brown eggs and 4 white eggs in it. How many spaces are empty? | Put the eggs together: 3 + 4 = 7. | Find the partner of 7 that makes 10. | It is 3. => 3 spaces
ds: Rosa says the partner of 6 is 5, because 6 + 5 is 10.
df: Count on from 6: 7, 8, 9, 10. That is 4. So 6 and 4 make 10. 6 and 5 make 11.
dg: How many ways can you split 4 toys into two boxes? A box may be empty. => 5 ways: 0 and 4, 1 and 3, 2 and 2, 3 and 1, 4 and 0 | You have 9. What makes 10? => 1 | 2 + 8 = 7 + ___ => 3
# shapes | Shapes
b: Shapes have names. Look at the sides and the corners. A triangle has 3 sides, even if it is tiny or upside down.
w: Side = A straight edge of a shape. | Corner = The point where two sides meet. | Flat shape = A shape on paper, like a circle or a square. | Solid shape = A shape you can hold, like a ball (sphere), a box, a can (cylinder) or a cone.
r: A circle is round and has no corners. | A triangle has 3 sides and 3 corners. | A rectangle has 4 sides and 4 square corners. | A square is a rectangle with 4 equal sides. | A hexagon has 6 sides.
c: Count the sides. Turning a shape does not change its name.
x: A shape has 3 sides and 3 corners. What is it? | Count the sides: 3. | A shape with 3 sides is a triangle. => A triangle
y: Which solid can roll, a cube or a ball? | A cube has flat faces, so it slides. | A ball is round all over, so it rolls. => A ball
o: A square that stands on its corner is still a square. The sides did not change.
t: Count sides, not size.
l: Look around you. A door is a rectangle, a clock can be a circle, and a can is a cylinder.
g: Go on a shape hunt at home. Use place words too: "What is above the door? What is next to the lamp?" Those words are part of Kindergarten math.
q: How many corners does a circle have? => 0 | How many sides does a square have? => 4 | What shape is a ball? => A sphere | Which has more sides, a triangle or a hexagon? => A hexagon | I have 4 square corners. My sides are not all the same. What am I? => A rectangle
k: build meas
dw: A name tells what is always true about a shape. All triangles have 3 sides. Color, size and turning are not part of the rule, so they can change.
dx: Which is NOT a triangle: a tall shape with 3 sides, a tiny shape with 3 sides, or a pointy shape with 4 sides? | A triangle needs 3 sides. | The tall one and the tiny one both have 3 sides. | The pointy one has 4 sides. => The pointy shape with 4 sides
ds: Omar says a cube is a square.
df: A square is flat. A cube is solid, and you can hold it. Each face of a cube is a square.
dg: How many sides do 2 triangles have in all? => 6 | What solid shape is a soup can? => A cylinder | Draw a shape with 4 sides that is not a square. Name one. => A rectangle, or any other shape with 4 sides
# build | Making shapes from shapes
b: You can put small shapes together to make a new shape. Two triangles can make a rectangle. You can build shapes with sticks and clay, too.
w: Join = Put shapes side by side so they touch. | New shape = What you get when you join shapes. | Corner = Where two sides meet. | Model = Something you build to show a shape.
r: Put the sides together with no gap. | Do not lay one shape on top of the other. | Turn a shape if it does not fit. | Sticks are the sides, and clay balls are the corners.
c: Two triangles make a rectangle. Three triangles in a row make a longer shape.
x: You have 2 squares of the same size. You put them side by side. What shape do you get? | The sides touch, so there is no gap. | The new shape is longer one way. | It has 4 sides and 4 square corners. => A rectangle
y: How many sticks and clay balls do you need to build a triangle? | A triangle has 3 sides, so take 3 sticks. | It has 3 corners, so take 3 clay balls. => 3 sticks and 3 clay balls
o: Do not leave a space between the shapes. A shape with a gap is not one new shape.
t: Sticks are sides. Balls are corners.
l: Puzzles, quilts and block towers are all shapes made from shapes.
g: Cut a paper square from corner to corner. Ask your child to make as many new shapes as possible with the two triangles.
q: How many sticks do you need for a square? => 4 | How many corners does it have? => 4 | You cut a square from corner to corner. What two shapes do you get? => 2 triangles | 2 rows of 2 small squares make one big square. How many small squares is that? => 4 | You join 6 equal triangles around one point. What shape do you get? => A hexagon
k: shapes ten
dw: When you join shapes, the sides in the middle are hidden inside. Only the outside sides count for the new shape. That is why two triangles with 3 sides each can make a shape with 4 sides.
dx: You have 4 sticks that are all the same length. Which shape can you make, a triangle, a square or a circle? You must use every stick as one side. | A triangle has 3 sides, so one stick is left over. | A circle has no straight sides. | A square has 4 equal sides. => A square
ds: Lily puts one square on top of another square. She says she made a rectangle.
df: On top, you still see one square. Put the squares side by side to make a rectangle.
dg: How many triangles do you get if you cut 2 squares from corner to corner? => 4 | How many sticks do you need for 2 triangles that do not touch? => 6 | How many sticks do you need if the 2 triangles share one side? => 5
# meas | Measuring and comparing
b: You can compare how long, how tall or how heavy things are. Line up the ends first. Then look at the other end.
w: Longer = Goes farther from end to end. | Shorter = Does not go as far. | Heavier = Harder to lift. | Holds more = Has more room inside.
r: Line up one end of both things. | Look at the other end to see which is longer. | Use your hands or a scale to feel which is heavier. | A big thing is not always heavy.
c: Both bars start at the same line. The yellow bar goes farther, so it is longer.
x: A crayon and a pencil start at the same line. The pencil sticks out. Which is longer? | They start at the same line. | The pencil goes farther. => The pencil
y: A red string is longer than a blue string. The blue string is longer than a green string. Which is the longest? | Red is longer than blue. | Blue is longer than green. | So red is longer than both. => The red string
o: If the ends are not lined up, you can be fooled. Start both things at the same line.
t: Same start, then look at the end.
l: You compare when you stand back to back with a friend to see who is taller.
g: Ask your child to find three things longer than a spoon and three that are shorter. In the kitchen, let your child guess which cup holds more. Then pour water to check.
q: Which is longer, a bus or a bike? => A bus | Which is heavier, a feather or a book? => A book | Which holds more, a cup or a bathtub? => A bathtub | Which is taller, a door or a chair? => A door | A big balloon and a small rock: which is heavier? => The small rock
k: cmp shapes
dw: Comparing is fair only when both things start at the same place. It is like a race: everybody starts at the same line.
dx: Put these in order from shortest to longest: a bed, a paper clip, a spoon. | The paper clip is the smallest. | A spoon is longer than a paper clip. | A bed is the longest. => Paper clip, spoon, bed
ds: Noah says his pencil is longer because it sticks out at the top. But his pencil starts higher than the other one.
df: Line up the bottoms first. Then look at the tops.
dg: Name two ways to compare a book and a box. => How heavy and how long (or how tall, how wide) | Max is taller than Sue. Sue is taller than Pat. Who is the shortest? => Pat | Two cups hold the same. One is tall. What must be true about the other? => It is wider
# data | Graphs and data
b: You can sort things into groups and count each group. A graph shows the groups so you can see which has more.
w: Sort = Put things that are alike together. | Group = Things that go together. | Graph = A picture that shows how many. | Most = More than all the others.
r: Pick one rule to sort by, such as color. | Put each thing in only one group. | Count each group. | The tallest bar has the most.
c: The dogs bar is the tallest. More kids have dogs.
x: Look at the graph. How many cats are there? | Find the bar for cats. | Go to the top of the bar. | Read the number: 3. => 3 cats
y: Look at the graph. How many more dogs than fish? | Dogs: 5. Fish: 2. | Count up from 2 to 5: 3, 4, 5. | That is 3. => 3 more dogs
o: Do not put one thing in two groups. A red block goes with red things if you sort by color.
t: Sort, count, compare.
l: You sort when you put socks with socks and shirts with shirts.
g: Let your child sort the clean laundry or a handful of coins. Ask, "What rule did you use?" Then ask for a different rule.
q: 4 red, 2 blue. Which color has more? => Red | How many is that in all? => 6 | Name a way to sort buttons. => By color, size, shape or number of holes | Three groups have 5, 1 and 3. Which number is the least? => 1 | A class has 6 dogs, 4 cats and 2 fish. How many pets are NOT dogs? => 6
k: cmp count
dw: A graph puts every group on the same starting line. You can see right away which one is taller, just as you do when you stand back to back.
dx: 9 kids chose a fruit. 4 chose apples and 3 chose grapes. The others chose pears. How many chose pears? | Apples and grapes: 4 + 3 = 7. | Count up from 7 to 9: 8, 9. | That is 2. => 2 kids
ds: Ivy sorts by color. She puts a big red ball in the "red" group and in the "big" group.
df: Use one rule at a time. If the rule is color, the ball goes only in the red group.
dg: One group has 5 and one has 5. Which has more? => They are equal | You add one more fish to the graph. How many fish now? => 3 | Sort these: cat, car, dog, bus. What are the two groups? => Animals and things to ride in
`);
})();
