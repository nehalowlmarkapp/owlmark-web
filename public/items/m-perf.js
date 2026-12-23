/* Math performance tasks for the Smarter Balanced states (California CAASPP, Washington, Oregon and others), grades 3-8.
   On test day the math test has an adaptive part and a performance task: one real-life situation (a chart, a plan, a
   picture) with 4-6 connected questions, up to four of them scored by people. Sources, read 2026-12-23: Smarter Balanced
   math summative blueprint (Connecticut posting, 10/25/2018), ODE OSAS math blueprint 2026-27, and the consortium's grade
   3-8 practice performance task scoring guides (each has 5 questions: easy entry questions worth 1 point, then written
   answers worth up to 2). The blueprints put the task's questions in problem solving and modeling (Claims 2 and 4) and
   communicating reasoning (Claim 3), never in Claim 1. The format is modeled on those; every situation, number and
   sentence here is our own.
   Shape: OWL_STATE.passages['pt3-1'] = { title, task: [blocks], paras: [] }; blocks: { p }, { list }, { head, rows, cap }, { fig }.
   Questions go to pool 'PT' (keys PT-3 ... PT-8) with pt: 'c24' or 'c3'; app.js adds one whole task at the end of a
   full-length test when the state's profile has perf: 5. Written questions have a 2-line checklist (2 points, scored by
   a parent). Type 'fill' = a table with boxes to type in. Self-check: OWL_STATE._perf.bad must be []. */
if (window.OWL_STATE && window.OWL_STATE.tests) {
const ST = window.OWL_STATE, report = ST._perf = { n: 0, bad: [] };
const LEN = 'Use words and numbers.';
const topicName = (g, code) => { const t = ((window.OWL_TOPICS || {})[g] || []).find(t => (t.codes || []).includes(code)); return t && t.name; };
// Question makers. c = 'c24' or 'c3'; code = the Florida benchmark that ties the question to an Owlmark skill.
const num = (c, code, stem, answer, unit, why, x) => ({ c, code, type: 'entry', stem, answer, unit: unit || '', why, ...x });
const fill = (c, code, stem, head, rows, answer, why) => ({ c, code, type: 'fill', stem, head, rows, answer, why }); // rows: null = a box to type in, read left to right, top to bottom
const multi = (c, code, stem, choices, answer, why) => ({ c, code, type: 'multi', stem, choices, answer, fixed: true, why });
const wr = (c, code, stem, rubric, model) => ({ c, code, type: 'write', stem, rubric, model, len: LEN, diff: 3 });
const count = {};
function task(g, title, blocks, qs){
  const k = count[g] = (count[g] || 0) + 1, pid = `pt${g}-${k}`, list = ST.items[`PT-${g}`] = ST.items[`PT-${g}`] || [];
  ST.passages[pid] = { title, task: blocks, paras: [], diff: 2 };
  if (qs.length !== 5) report.bad.push(`${pid}: ${qs.length} questions`);
  const nw = qs.filter(q => q.type === 'write').length; if (nw < 2 || nw > 4) report.bad.push(`${pid}: ${nw} written questions`);
  if (!qs.some(q => q.c === 'c3')) report.bad.push(`${pid}: no reasoning question`);
  qs.forEach((q, i) => {
    const { c, code: cd, ...it } = q, id = `g${g}pt-${k}${'abcde'[i]}`, code = `MA.${g}.${cd}`, skill = topicName(g, code);
    if (!skill) report.bad.push(`${id}: no topic for ${code}`);
    if (it.type === 'write'){ if (it.rubric.length !== 2 || it.model.length < 80) report.bad.push(`${id}: needs a 2-line checklist and a sample answer`); }
    else if (!/^Step 1:/.test(it.why) || !/\nWhy /.test(it.why)) report.bad.push(`${id}: explanation needs steps and a Why line`);
    if (it.type === 'fill' && it.rows.flat().filter(x => x === null).length !== it.answer.length) report.bad.push(`${id}: boxes and answers do not match`);
    list.push({ id, cat: c, pt: c, psg: pid, diff: 2, align: { 'FL-BEST': code }, skill, ...it });
    report.n++;
  });
}

/* ---------- Grade 3 ---------- */
task(3, 'Book Fair Boxes', [
  { p: 'Your class is helping to set up the school book fair. The books came in boxes. Every box of the same kind has the same number of books.' },
  { cap: 'Books for the fair', head: ['Kind of book', 'Number of boxes', 'Books in each box'], rows: [['Animals', 6, 8], ['Mystery', 4, 9], ['Sports', 7, 5], ['Comics', 8, 7]] },
  { p: 'The library has 6 empty shelves for the fair. Each shelf holds 30 books.' }], [
  fill('c24', 'NSO.2.4', 'Find the total number of books of each kind. Type the missing numbers in the table.', ['Kind of book', 'Total books'], [['Animals', null], ['Mystery', null], ['Sports', null], ['Comics', null]], [48, 36, 35, 56],
    'Step 1: Equal boxes mean multiply: boxes × books in each box.\nStep 2: Animals: 6 × 8 = 48.\nStep 3: Mystery: 4 × 9 = 36.\nStep 4: Sports: 7 × 5 = 35.\nStep 5: Comics: 8 × 7 = 56.\nWhy multiply? Each kind is a number of equal groups, and multiplying counts equal groups quickly.'),
  num('c24', 'AR.1.2', 'On Monday the fair sold 38 books. On Tuesday it sold 47 books. How many of all the books are left?', 90, 'books',
    'Step 1: Find all the books at the start: 48 + 36 + 35 + 56 = 175.\nStep 2: Find how many were sold: 38 + 47 = 85.\nStep 3: Subtract: 175 − 85 = 90.\nWhy add the sales first? Both days take books away, so you can take them away together.'),
  wr('c24', 'AR.1.2', 'Think about the start of the fair, before any books were sold. Is there enough room on the 6 shelves for all the books? Explain how you know.',
    ['Finds the room on the shelves, 6 × 30 = 180 books, and the total number of books, 175.', 'Says yes, there is enough room, because 175 is less than 180 (5 places are left).'],
    'Yes, there is enough room. The shelves hold 6 × 30 = 180 books. There are 48 + 36 + 35 + 56 = 175 books in all. 175 is less than 180, so all the books fit and there is room for 5 more.'),
  num('c24', 'NSO.2.4', 'The 36 mystery books are put in 4 equal stacks. Then 2 books are taken from one stack for a display. How many books are left in that stack?', 7, 'books',
    'Step 1: Equal stacks mean divide: 36 ÷ 4 = 9 books in each stack.\nStep 2: Take 2 books from one stack: 9 − 2 = 7.\nWhy divide first? You need to know how tall one stack is before you take books from it.'),
  wr('c3', 'AR.1.2', 'Next year the school wants at least 200 books at the fair. Mr. Ortiz says, "We can order the same boxes as this year and add 2 more boxes of any one kind. That will be enough." Is Mr. Ortiz correct? Explain. If he is not correct, tell what he could order.',
    ['Says Mr. Ortiz is not correct and shows why: 25 more books are needed, and even 2 mystery boxes add only 18.', 'Gives extra boxes that add 25 or more books, such as 3 mystery boxes (27 books), and shows the math.'],
    'Mr. Ortiz is not correct. There are 175 books now, and 200 − 175 = 25, so 25 more books are needed. The biggest boxes are the mystery boxes with 9 books. Two of them add only 2 × 9 = 18 books, which is not enough. He could order 3 more mystery boxes. 3 × 9 = 27, and 175 + 27 = 202 books.')]);

task(3, 'A Garden for the Class', [
  { p: 'Your class is planning a garden. The garden is a rectangle that is 8 feet long and 6 feet wide.' },
  { fig: { k: 'plan', pts: [[0, 0], [8, 0], [8, 6], [0, 6]], lab: [[4, 0, '8 feet', 'b'], [8, 3, '6 feet', 'r']], grid: 1, say: 'A rectangle garden 8 feet long and 6 feet wide on a grid of square feet' } },
  { p: 'Each plant needs its own space to grow.' },
  { cap: 'Space for plants', head: ['Plant', 'Space for 1 plant'], rows: [['Tomato', '4 square feet'], ['Squash', '6 square feet'], ['Pepper', '2 square feet']] },
  { p: 'A fence will go all the way around the garden. The fence comes in pieces that are 4 feet long.' }], [
  num('c24', 'GR.2.2', 'What is the area of the garden?', 48, 'square feet',
    'Step 1: Area of a rectangle = length × width.\nStep 2: 8 × 6 = 48 square feet.\nWhy multiply? The garden is 6 rows with 8 square feet in each row.'),
  num('c24', 'GR.2.3', 'How many pieces of fence does the class need to go all the way around the garden?', 7, 'pieces',
    'Step 1: Find the distance around: 8 + 6 + 8 + 6 = 28 feet.\nStep 2: Each piece is 4 feet long: 28 ÷ 4 = 7 pieces.\nWhy use the distance around? A fence goes along the edges of the garden, not over the inside.'),
  fill('c24', 'NSO.2.4', 'The class wants 3 tomato plants, 2 squash plants and 8 pepper plants. Find the total space for each kind of plant.', ['Plant', 'Number of plants', 'Total space (square feet)'], [['Tomato', 3, null], ['Squash', 2, null], ['Pepper', 8, null]], [12, 12, 16],
    'Step 1: Multiply the number of plants by the space for 1 plant.\nStep 2: Tomato: 3 × 4 = 12.\nStep 3: Squash: 2 × 6 = 12.\nStep 4: Pepper: 8 × 2 = 16.\nWhy multiply? Every plant of the same kind needs the same amount of space.'),
  wr('c24', 'AR.1.2', 'Will all of these plants fit in the garden? If there is space left over, tell one way to fill it with more plants. Show your math.',
    ['Shows that the plants need 12 + 12 + 16 = 40 square feet and fit, with 48 − 40 = 8 square feet left.', 'Gives more plants that fit in the 8 square feet, such as 2 tomato plants or 4 pepper plants.'],
    'Yes, all the plants fit. They need 12 + 12 + 16 = 40 square feet, and the garden has 48 square feet. 48 − 40 = 8 square feet are left. The class could add 2 more tomato plants, because 2 × 4 = 8 square feet.'),
  wr('c3', 'GR.2.4', 'Kim says, "Let\'s make the garden 12 feet long and 4 feet wide. It will have the same area, and it will need less fence." Is Kim correct? Explain, using both area and perimeter.',
    ['Shows that Kim is right about the area: 12 × 4 = 48 square feet, the same as 8 × 6.', 'Shows that Kim is wrong about the fence: 12 + 4 + 12 + 4 = 32 feet, which is more than 28 feet.'],
    'Kim is only partly correct. The area is the same, because 12 × 4 = 48 square feet and 8 × 6 = 48 square feet. But the new garden needs more fence, not less. Its perimeter is 12 + 4 + 12 + 4 = 32 feet. The first garden has a perimeter of only 28 feet.')]);

task(3, 'Science Museum Trip', [
  { p: 'Your class is going to the science museum. The bus leaves school at 9:15 a.m. and gets to the museum at 10:00 a.m. The class must be back on the bus at 1:30 p.m.' },
  { cap: 'Things to do at the museum', head: ['Activity', 'How long it takes'], rows: [['Dinosaur Hall', '35 minutes'], ['Star Show', '40 minutes'], ['Water Lab', '25 minutes'], ['Robot Room', '20 minutes'], ['Bug Zoo', '30 minutes'], ['Lunch', '30 minutes'], ['Museum shop', '30 minutes']] }], [
  num('c24', 'M.2.2', 'How many minutes is the bus ride to the museum?', 45, 'minutes',
    'Step 1: Start at 9:15 and count on to 10:00.\nStep 2: From 9:15 to 9:30 is 15 minutes. From 9:30 to 10:00 is 30 minutes.\nStep 3: 15 + 30 = 45 minutes.\nWhy stop at 9:30? Half past is an easy place to stop when you count minutes.'),
  multi('c24', 'M.2.2', 'Which pairs of activities take less than 1 hour together?', ['Dinosaur Hall and Robot Room', 'Star Show and Water Lab', 'Water Lab and Bug Zoo', 'Star Show and Robot Room', 'Robot Room and Lunch'], [0, 2, 4],
    'Step 1: 1 hour is 60 minutes, so look for sums less than 60.\nStep 2: Dinosaur Hall and Robot Room: 35 + 20 = 55. Yes.\nStep 3: Star Show and Water Lab: 40 + 25 = 65. No.\nStep 4: Water Lab and Bug Zoo: 25 + 30 = 55. Yes.\nStep 5: Star Show and Robot Room: 40 + 20 = 60. No, that is exactly 1 hour.\nStep 6: Robot Room and Lunch: 20 + 30 = 50. Yes.\nWhy is 60 not an answer? "Less than 1 hour" means it has to be smaller than 60 minutes.'),
  fill('c24', 'M.2.2', 'The class starts with these three activities, one right after the other. Type the time each one ends, like 10:20.', ['Activity', 'Start', 'End'], [['Dinosaur Hall', '10:00', null], ['Star Show', 'right after Dinosaur Hall', null], ['Lunch', 'right after Star Show', null]], ['10:35', '11:15', '11:45'],
    'Step 1: Dinosaur Hall takes 35 minutes: 10:00 to 10:35.\nStep 2: The Star Show takes 40 minutes. From 10:35, 25 minutes gets to 11:00, and 15 more minutes gets to 11:15.\nStep 3: Lunch takes 30 minutes: 11:15 to 11:45.\nWhy does each time depend on the one before? An activity can start only when the last one is over.'),
  wr('c3', 'M.2.2', 'After lunch, Ms. Lee says, "We have time for the Water Lab, the Robot Room, the Bug Zoo and the museum shop before we get back on the bus at 1:30." Is Ms. Lee correct? Explain how you know.',
    ['Finds the time from 11:45 to 1:30 (105 minutes, or 1 hour 45 minutes) and the time needed: 25 + 20 + 30 + 30 = 105 minutes. Working with clock times is also fine.', 'Says Ms. Lee is correct because the activities take exactly the time that is left.'],
    'Ms. Lee is correct. Lunch ends at 11:45. From 11:45 to 12:45 is 60 minutes, and to 1:30 is 45 more minutes, so there are 105 minutes left. The four activities take 25 + 20 + 30 + 30 = 105 minutes. That is exactly the time they have.'),
  wr('c24', 'M.2.2', 'The bus driver calls. Now the class must be on the bus at 1:00, not 1:30. Make a new plan for after lunch. The plan must have the museum shop and at least one other activity. Show that your plan ends by 1:00.',
    ['The plan has the museum shop and at least one other activity that was not done yet, and takes 75 minutes or less.', 'Shows the math or the clock times that prove the plan ends by 1:00.'],
    'After lunch the class goes to the Water Lab, the Robot Room and the museum shop. From 11:45 to 1:00 is 75 minutes. My plan takes 25 + 20 + 30 = 75 minutes. The Water Lab ends at 12:10, the Robot Room ends at 12:30 and the shop ends at 1:00, so they are on time.')]);

task(3, 'Friendship Bracelets', [
  { p: 'Your class is making bracelets to sell at the spring fair. Every bracelet has 9 beads.' },
  { cap: 'Beads in 1 bracelet', head: ['Color', 'Number of beads'], rows: [['Blue', 4], ['White', 3], ['Gold', 2]] },
  { p: 'The teacher has 1 bag of beads for each color. There are 40 beads in each bag.' }], [
  fill('c24', 'NSO.2.4', 'How many beads of each color does the class need to make 6 bracelets?', ['Color', 'Beads for 6 bracelets'], [['Blue', null], ['White', null], ['Gold', null]], [24, 18, 12],
    'Step 1: Multiply the beads in 1 bracelet by 6.\nStep 2: Blue: 6 × 4 = 24.\nStep 3: White: 6 × 3 = 18.\nStep 4: Gold: 6 × 2 = 12.\nWhy multiply by 6? Each of the 6 bracelets uses the same beads.'),
  num('c24', 'AR.1.2', 'The class makes 6 bracelets. How many beads are left in all three bags together?', 66, 'beads',
    'Step 1: Find the beads at the start: 40 + 40 + 40 = 120.\nStep 2: Find the beads used: 6 bracelets × 9 beads = 54.\nStep 3: Subtract: 120 − 54 = 66.\nWhy use 9? Every bracelet uses 9 beads, so you do not have to count each color.'),
  num('c24', 'AR.1.2', 'The class sells each bracelet for $3. They want to earn $24. After selling 6 bracelets, how many more bracelets do they need to sell?', 2, 'bracelets',
    'Step 1: Money from 6 bracelets: 6 × 3 = 18 dollars.\nStep 2: Money still needed: 24 − 18 = 6 dollars.\nStep 3: Bracelets still needed: 6 ÷ 3 = 2.\nWhy divide by 3? Each bracelet brings in 3 dollars.'),
  wr('c3', 'AR.1.2', 'Nora says, "There are 120 beads in the bags. That is more than enough to make 12 bracelets, because 12 bracelets use only 108 beads." Is Nora correct that the class can make 12 bracelets? Explain.',
    ['Shows that 12 bracelets need 12 × 4 = 48 blue beads.', 'Says Nora is not correct because there are only 40 blue beads, even though there are enough beads in all.'],
    'Nora is not correct. It is true that 12 bracelets use 108 beads and there are 120 beads. But the colors matter. Each bracelet needs 4 blue beads, so 12 bracelets need 12 × 4 = 48 blue beads. There are only 40 blue beads, so the class would run out of blue.'),
  wr('c24', 'AR.1.2', 'Make a new bracelet pattern so the class can make 12 bracelets that are all the same with the 3 bags. Each bracelet must still have 9 beads and use all 3 colors. Tell how many beads of each color you would use. Show that there are enough beads.',
    ['The new pattern has 9 beads and uses 3 blue, 3 white and 3 gold.', 'Shows there are enough beads: 12 × 3 = 36 of each color, and 36 is less than 40.'],
    'I would use 3 blue, 3 white and 3 gold beads. That makes 3 + 3 + 3 = 9 beads. For 12 bracelets the class needs 12 × 3 = 36 beads of each color. Each bag has 40 beads, so there are enough. Using 4 of any color would need 48 beads, which is too many.')]);

/* ---------- Grade 4 ---------- */
task(4, 'Camping Weekend', [
  { p: 'You are helping to plan a camping trip for 28 people. The trip lasts 2 days.' },
  { list: ['Each person needs 3 quarts of water a day.', 'Water comes in jugs. Each jug holds 5 gallons.', '1 gallon = 4 quarts'] },
  { cap: 'Tents to borrow', head: ['Size of tent', 'People it holds'], rows: [['Large', 6], ['Small', 4]] }], [
  num('c24', 'NSO.2.2', 'How many quarts of water does the group need for 1 day?', 84, 'quarts',
    'Step 1: Each of the 28 people needs 3 quarts, so multiply.\nStep 2: 28 × 3 = 84 quarts.\nWhy multiply? There are 28 equal groups of 3 quarts.'),
  wr('c24', 'M.1.2', 'How many jugs of water should the group bring for the whole 2-day trip? Explain how you found your answer.',
    ['Finds that the group needs 168 quarts and that one jug holds 20 quarts (or uses gallons: 42 gallons and 5-gallon jugs).', 'Says 9 jugs and explains that 8 jugs hold only 160 quarts, so one more jug is needed.'],
    'The group should bring 9 jugs. They need 84 × 2 = 168 quarts for 2 days. One jug holds 5 gallons, and 5 × 4 = 20 quarts. 168 ÷ 20 is 8 with 8 quarts left over. 8 jugs hold only 160 quarts, so they need 1 more jug for the last 8 quarts.'),
  num('c24', 'AR.1.1', 'The group borrows 3 large tents. The rest of the people sleep in small tents. What is the least number of small tents they need?', 3, 'small tents',
    'Step 1: The large tents hold 3 × 6 = 18 people.\nStep 2: People left: 28 − 18 = 10.\nStep 3: Each small tent holds 4 people: 10 ÷ 4 = 2 remainder 2.\nStep 4: The 2 people left over need a tent too, so 3 small tents.\nWhy round up? A remainder of 2 means 2 people still have no place to sleep.'),
  wr('c24', 'AR.3.1', 'The leader wants every tent to be full, with no empty places. Find two different ways to use large and small tents for exactly 28 people. Show your math.',
    ['Gives one way that works, such as 2 large and 4 small tents (12 + 16 = 28).', 'Gives a second way that works, such as 4 large and 1 small tent (24 + 4 = 28), or 7 small tents.'],
    'One way is 2 large tents and 4 small tents. 2 × 6 = 12 and 4 × 4 = 16, and 12 + 16 = 28. Another way is 4 large tents and 1 small tent. 4 × 6 = 24 and 1 × 4 = 4, and 24 + 4 = 28. Every tent is full both ways.'),
  wr('c3', 'AR.1.1', 'Two more people join the trip, so now there are 30 people. Jada says, "We can still fill every tent, but only if we use all large tents." Do you agree with Jada? Explain.',
    ['Shows that all large tents would work: 5 × 6 = 30.', 'Says Jada is not correct that it is the only way, and gives another way, such as 3 large and 3 small tents (18 + 12 = 30) or 1 large and 6 small (6 + 24 = 30).'],
    'I do not agree. Jada is right that 5 large tents work, because 5 × 6 = 30. But that is not the only way. 3 large tents hold 18 people and 3 small tents hold 12 people. 18 + 12 = 30, so all of those tents are full too.')]);

task(4, 'The Friendship Quilt', [
  { p: 'Your class is sewing a quilt out of cloth squares. The quilt has 8 rows with 12 squares in each row. Each cloth square is 6 inches long on every side.' },
  { fig: { k: 'plan', pts: [[0, 0], [12, 0], [12, 8], [0, 8]], lab: [[6, 0, '12 squares', 'b'], [12, 4, '8 rows', 'r']], grid: 1, say: 'A quilt with 8 rows of 12 squares' } },
  { list: ['¼ of the squares are blue.', '⅜ of the squares are yellow.', 'The rest of the squares are green.'] },
  { p: 'Ribbon will be sewn along all four edges of the quilt.' }], [
  num('c24', 'NSO.2.2', 'How many squares are in the whole quilt?', 96, 'squares',
    'Step 1: Equal rows mean multiply: 8 × 12.\nStep 2: 8 × 10 = 80 and 8 × 2 = 16, so 8 × 12 = 96.\nWhy split 12 into 10 and 2? Multiplying by 10 is easy, and the two parts add back together.'),
  fill('c24', 'FR.2.4', 'How many squares of each color are in the quilt?', ['Color', 'Number of squares'], [['Blue', null], ['Yellow', null], ['Green', null]], [24, 36, 36],
    'Step 1: Blue is ¼ of 96: 96 ÷ 4 = 24.\nStep 2: Yellow is ⅜ of 96. One eighth is 96 ÷ 8 = 12, so three eighths is 3 × 12 = 36.\nStep 3: Green is the rest: 96 − 24 − 36 = 36.\nWhy divide by 8 first? The bottom number tells how many equal parts the quilt is split into.'),
  wr('c3', 'FR.2.2', 'Leo says, "We do not need to count squares to know that the green part is the same size as the yellow part. We can use the fractions." Is Leo correct? Use the fractions ¼ and ⅜ to explain.',
    ['Uses equal parts to work with the fractions: ¼ = 2/8, and 2/8 + 3/8 = 5/8.', 'Says Leo is correct because green is 1 whole − 5/8 = 3/8, the same fraction as yellow.'],
    'Leo is correct. ¼ is the same as 2/8. Blue and yellow together are 2/8 + 3/8 = 5/8 of the quilt. The whole quilt is 8/8, so green is 8/8 − 5/8 = 3/8. Yellow is also 3/8, so the two parts are the same size.'),
  num('c24', 'GR.2.1', 'How many feet of ribbon does the class need to go around all four edges of the quilt? (12 inches = 1 foot)', 20, 'feet',
    'Step 1: Find the long side: 12 squares × 6 inches = 72 inches.\nStep 2: Find the short side: 8 squares × 6 inches = 48 inches.\nStep 3: Add all four sides: 72 + 48 + 72 + 48 = 240 inches.\nStep 4: Change to feet: 240 ÷ 12 = 20 feet.\nWhy not use 12 and 8? Those count squares. Each square is 6 inches long.'),
  wr('c24', 'AR.1.1', 'The store sells ribbon in two sizes. A 3-foot roll costs $4. A 10-foot roll costs $11. The class can buy any mix of rolls. What is the least they can spend to get enough ribbon? Explain how you know, and compare at least two ways.',
    ['Finds the cost of at least two ways to buy 20 feet or more, such as 7 small rolls for $28 and 2 large rolls for $22.', 'Says 2 large rolls for $22 is the least.'],
    'The least they can spend is $22. The class needs 20 feet. Two 10-foot rolls make exactly 20 feet and cost 2 × 11 = $22. Seven 3-foot rolls make 21 feet and cost 7 × 4 = $28. One large roll and four small rolls make 22 feet and cost 11 + 16 = $27. Two large rolls cost the least.')]);

task(4, 'Pine Loop Trail', [
  { p: 'A hiking club is planning a walk on the Pine Loop Trail. The club starts at the Trailhead and walks to the Pond, then the Bridge, then the Lookout, and then back to the Trailhead.' },
  { cap: 'Distances on the trail', head: ['Part of the trail', 'Distance'], rows: [['Trailhead to Pond', '1.2 miles'], ['Pond to Bridge', '0.8 mile'], ['Bridge to Lookout', '1.5 miles'], ['Lookout to Trailhead', '1.4 miles']] },
  { p: 'The club leaves the Trailhead at 9:00 a.m. The club walks 1 tenth (0.1) of a mile every 3 minutes.' }], [
  num('c24', 'NSO.2.6', 'How many miles long is the whole loop?', 4.9, 'miles',
    'Step 1: Add the four parts of the trail.\nStep 2: 1.2 + 0.8 = 2.0\nStep 3: 1.5 + 1.4 = 2.9\nStep 4: 2.0 + 2.9 = 4.9 miles.\nWhy add in pairs? 1.2 and 0.8 make a whole number, so the rest is easy.'),
  fill('c24', 'M.2.1', 'Suppose the club walks without stopping. What time does it get to each place? Type each time like 9:20.', ['Place', 'Time the club gets there'], [['Pond', null], ['Bridge', null], ['Lookout', null]], ['9:36', '10:00', '10:45'],
    'Step 1: 1.2 miles is 12 tenths. 12 × 3 = 36 minutes, so the club is at the Pond at 9:36.\nStep 2: 0.8 mile is 8 tenths. 8 × 3 = 24 minutes. 9:36 plus 24 minutes is 10:00 at the Bridge.\nStep 3: 1.5 miles is 15 tenths. 15 × 3 = 45 minutes, so the club is at the Lookout at 10:45.\nWhy change miles to tenths? The walking speed is given for each tenth of a mile.'),
  wr('c24', 'M.2.1', 'The club wants to rest for 10 minutes at the Pond and 10 minutes at the Bridge. A ranger talk starts at the Lookout at 11:00. Will the club be there on time? Explain.',
    ['Adds the two rests to the walking time: 10:45 plus 20 minutes is 11:05.', 'Says the club will not be on time because 11:05 is 5 minutes after the talk starts.'],
    'No, the club will be 5 minutes late. Without stops it gets to the Lookout at 10:45. The two rests add 10 + 10 = 20 minutes. 20 minutes after 10:45 is 11:05, and the talk starts at 11:00.'),
  wr('c24', 'M.2.1', 'Make a new plan so the club gets to the Lookout between 10:50 and 11:00. The club still leaves at 9:00, walks at the same speed and rests at least once. Tell where it rests and for how long. Show that your plan works.',
    ['The plan has at least one rest, and all the rests together are 5 to 15 minutes.', 'Shows the time the club gets to the Lookout and that it is between 10:50 and 11:00.'],
    'The club rests for 10 minutes at the Bridge and does not stop at the Pond. It gets to the Bridge at 10:00 and leaves at 10:10. The walk to the Lookout takes 45 minutes, so it gets there at 10:55. That is between 10:50 and 11:00.'),
  wr('c3', 'AR.1.1', 'Sam looks at the distances and says, "When we are at the Bridge, we are more than halfway around the loop." Is Sam correct? Explain how you know.',
    ['Finds the distance to the Bridge, 1.2 + 0.8 = 2 miles, and compares it with the whole loop, 4.9 miles (or with the 2.9 miles that are left).', 'Says Sam is not correct because 2 miles is less than half of 4.9 miles.'],
    'Sam is not correct. From the Trailhead to the Bridge is 1.2 + 0.8 = 2 miles. From the Bridge back to the Trailhead is 1.5 + 1.4 = 2.9 miles. There is more trail left than the club has walked, so the Bridge is less than halfway.')]);

task(4, 'Spring Concert Chairs', [
  { p: 'Your school is getting the gym ready for the spring concert. You need to set up 72 chairs.' },
  { p: 'Rules for the chairs:' },
  { list: ['Every row has the same number of chairs.', 'There are at least 6 rows.', 'There are at least 5 chairs in each row.'] },
  { cap: 'Ticket prices', head: ['Ticket', 'Price'], rows: [['Adult', '$5'], ['Child', '$2']] }], [
  multi('c24', 'AR.3.1', 'Which plans use all 72 chairs and follow every rule?', ['4 rows of 18 chairs', '6 rows of 12 chairs', '8 rows of 9 chairs', '10 rows of 7 chairs', '12 rows of 6 chairs', '18 rows of 4 chairs'], [1, 2, 4],
    'Step 1: Check that rows × chairs = 72. 10 × 7 = 70, so that plan does not use all the chairs.\nStep 2: Check for at least 6 rows. 4 rows is too few.\nStep 3: Check for at least 5 chairs in each row. 4 chairs is too few, so 18 rows of 4 is out.\nStep 4: 6 × 12, 8 × 9 and 12 × 6 all equal 72 and follow every rule.\nWhy check every rule? A plan can have the right total and still break a rule.'),
  num('c24', 'AR.1.1', 'The school sells 38 adult tickets and 34 child tickets. It spends $114 on lights and music. How much ticket money is left?', 144, 'dollars',
    'Step 1: Adult tickets: 38 × 5 = 190 dollars.\nStep 2: Child tickets: 34 × 2 = 68 dollars.\nStep 3: All the ticket money: 190 + 68 = 258 dollars.\nStep 4: Take away the cost: 258 − 114 = 144 dollars.\nWhy find each kind of ticket first? The two kinds have different prices.'),
  wr('c24', 'M.1.2', 'Each chair takes up 20 inches across. The space for the chairs is 16 feet wide. Can you use the plan with 6 rows of 12 chairs? Explain. (1 foot = 12 inches)',
    ['Changes to the same unit and finds both widths: the space is 16 × 12 = 192 inches, and a row of 12 chairs is 12 × 20 = 240 inches.', 'Says the plan does not work because 240 inches is more than 192 inches.'],
    'No, that plan does not fit. The space is 16 feet wide, and 16 × 12 = 192 inches. A row of 12 chairs is 12 × 20 = 240 inches wide. 240 is more than 192, so the row is too wide.'),
  num('c24', 'AR.1.1', 'What is the greatest number of chairs that can fit across the 16-foot space in one row?', 9, 'chairs',
    'Step 1: Change 16 feet to inches: 16 × 12 = 192 inches.\nStep 2: Each chair takes 20 inches: 192 ÷ 20 = 9 remainder 12.\nStep 3: 12 inches is not enough for another chair, so 9 chairs fit.\nWhy not round up? Part of a chair cannot fit in the row.'),
  wr('c3', 'AR.3.1', 'The principal now wants 84 chairs. The same rules apply, and each row must fit in the 16-foot space. Mia says, "7 rows of 12 is the only way to make 84, so it can\'t be done." Is Mia correct? Explain, and give a plan if there is one.',
    ['Says Mia is not correct because 84 can be made in other ways.', 'Gives a plan that follows every rule, 12 rows of 7 or 14 rows of 6, and shows that it makes 84 and has 9 chairs or fewer in a row.'],
    'Mia is not correct. 84 chairs can also be 12 rows of 7, because 12 × 7 = 84. That plan has at least 6 rows and at least 5 chairs in each row. 7 chairs take up 7 × 20 = 140 inches, which is less than 192 inches, so the rows fit.')]);

/* ---------- Grade 5 ---------- */
task(5, 'Raised Garden Beds', [
  { p: 'A neighborhood is building three raised garden beds. Each bed is a box shaped like a rectangular prism, and each one will be filled to the top with soil.' },
  { cap: 'Garden beds', head: ['Bed', 'Length', 'Width', 'Height'], rows: [['A', '6 feet', '4 feet', '1 foot'], ['B', '5 feet', '3 feet', '2 feet'], ['C', '8 feet', '2 feet', '2 feet']] },
  { p: 'Volume of a rectangular prism = length × width × height' },
  { cap: 'Ways to buy soil', head: ['Soil', 'Amount', 'Price'], rows: [['Bag', '2 cubic feet', '$4.25'], ['Truck delivery', '45 cubic feet', '$79']] }], [
  fill('c24', 'GR.3.2', 'Find the volume of soil each bed holds.', ['Bed', 'Volume (cubic feet)'], [['A', null], ['B', null], ['C', null]], [24, 30, 32],
    'Step 1: Multiply length × width × height for each bed.\nStep 2: Bed A: 6 × 4 × 1 = 24.\nStep 3: Bed B: 5 × 3 × 2 = 30.\nStep 4: Bed C: 8 × 2 × 2 = 32.\nWhy volume and not area? Soil fills the whole box, not only the bottom.'),
  num('c24', 'M.2.1', 'How much would it cost to fill all three beds using only bags of soil?', 182.75, 'dollars',
    'Step 1: Add the volumes: 24 + 30 + 32 = 86 cubic feet.\nStep 2: Each bag has 2 cubic feet: 86 ÷ 2 = 43 bags.\nStep 3: Each bag costs $4.25: 43 × 4.25 = 182.75 dollars.\nWhy find the bags first? The price is for one bag, not for one cubic foot.'),
  wr('c24', 'M.2.1', 'Would it cost less to use only truck deliveries? The truck brings only full 45-cubic-foot loads. Explain, and tell how much more or less the deliveries cost than the bags.',
    ['Finds that 2 deliveries are needed (45 is not enough for 86, but 90 is) and cost 2 × $79 = $158.', 'Says deliveries cost less, by $182.75 − $158 = $24.75.'],
    'Yes, truck deliveries cost less. One load is only 45 cubic feet and the beds need 86, so the neighborhood needs 2 loads, or 90 cubic feet. Two loads cost 2 × $79 = $158. The bags cost $182.75. The deliveries save $182.75 − $158 = $24.75.'),
  wr('c3', 'M.2.1', 'Marcus says, "We can spend even less than $158 if we use one truck delivery and fill in the rest with bags." Is Marcus correct? Show how you know.',
    ['Finds what one delivery and bags would cost: 86 − 45 = 41 cubic feet are left, which takes 21 bags, so 21 × $4.25 = $89.25 and the total is $168.25.', 'Says Marcus is not correct because $168.25 is more than $158.'],
    'Marcus is not correct. After one delivery, 86 − 45 = 41 cubic feet are still needed. 41 ÷ 2 = 20.5, so they need 21 bags. The bags cost 21 × $4.25 = $89.25. Then $79 + $89.25 = $168.25. That is more than $158 for two deliveries.'),
  wr('c24', 'GR.3.3', 'The neighborhood wants one more bed that holds exactly 36 cubic feet of soil. It can be no more than 4 feet wide, so people can reach the middle, and no more than 2 feet high. Give a length, width and height that work. Explain how your bed fits every rule.',
    ['Gives a length, width and height with a volume of exactly 36 cubic feet, such as 9 × 4 × 1 or 6 × 3 × 2.', 'Shows that the width is 4 feet or less and the height is 2 feet or less.'],
    'The new bed could be 6 feet long, 3 feet wide and 2 feet high. Its volume is 6 × 3 × 2 = 36 cubic feet. The width is 3 feet, which is less than 4 feet, and the height is 2 feet, which is allowed. So it fits every rule.')]);

task(5, 'Field Day Punch', [
  { p: 'You are making fruit punch for Field Day. This recipe makes 1 batch.' },
  { cap: 'Fruit punch (1 batch)', head: ['Ingredient', 'Amount'], rows: [['Orange juice', '1 ½ cups'], ['Pineapple juice', '¾ cup'], ['Sparkling water', '2 cups'], ['Lime juice', '¼ cup']] },
  { p: 'You plan to make 12 batches. Each student will get ¾ cup of punch.' }], [
  num('c24', 'FR.2.1', 'How many cups of punch does 1 batch make?', 4.5, 'cups',
    'Step 1: Write the amounts with the same bottom number: 1 2/4 + 3/4 + 2 + 1/4.\nStep 2: Add the fourths: 2/4 + 3/4 + 1/4 = 6/4 = 1 2/4.\nStep 3: Add the whole cups: 1 + 2 = 3.\nStep 4: 3 + 1 2/4 = 4 1/2 cups.\nWhy use fourths? You can add the parts only when they are the same size.', { frac: true, shownAns: '4 1/2' }),
  fill('c24', 'FR.2.2', 'How many cups of each ingredient do you need for 12 batches?', ['Ingredient', 'Cups for 12 batches'], [['Orange juice', null], ['Pineapple juice', null], ['Sparkling water', null], ['Lime juice', null]], [18, 9, 24, 3],
    'Step 1: Multiply each amount by 12.\nStep 2: Orange juice: 12 × 1 1/2 = 12 + 6 = 18.\nStep 3: Pineapple juice: 12 × 3/4 = 36/4 = 9.\nStep 4: Sparkling water: 12 × 2 = 24.\nStep 5: Lime juice: 12 × 1/4 = 12/4 = 3.\nWhy multiply everything? All parts of the recipe must grow by the same amount to keep the taste.'),
  wr('c24', 'FR.2.2', 'There are 70 students at Field Day. Will 12 batches be enough for every student to get ¾ cup? Explain how you know.',
    ['Finds the punch made, 12 × 4 1/2 = 54 cups, and the punch needed, 70 × 3/4 = 52 1/2 cups (or finds that 54 cups makes 72 servings).', 'Says yes, it is enough, because 54 is more than 52 1/2 (or 72 is more than 70).'],
    'Yes, 12 batches are enough. 12 batches make 12 × 4 1/2 = 54 cups. The students need 70 × 3/4 = 210/4 = 52 1/2 cups. 54 is more than 52 1/2, so there will be 1 1/2 cups left over.'),
  wr('c24', 'FR.2.1', 'Your friend wants to change the recipe so that 1 batch has the same amount of orange juice and pineapple juice. The batch must still make 4 ½ cups, and the sparkling water and lime juice stay the same. How much orange juice and pineapple juice should 1 batch have? Show your work.',
    ['Finds that the two juices together are 1 1/2 + 3/4 = 2 1/4 cups (or 4 1/2 − 2 − 1/4 = 2 1/4).', 'Splits 2 1/4 cups into two equal parts: 1 1/8 cups of each juice.'],
    'Each juice should be 1 1/8 cups. The two juices together are 1 1/2 + 3/4 = 2 1/4 cups, and that total has to stay the same. Half of 2 1/4 is half of 2, which is 1, plus half of 1/4, which is 1/8. So 1 batch has 1 1/8 cups of orange juice and 1 1/8 cups of pineapple juice.'),
  wr('c3', 'FR.2.3', 'Ella says, "If we make only half a batch, we need more pineapple juice than lime juice and orange juice put together, because ¾ is the biggest fraction in the recipe." Is Ella correct? Explain.',
    ['Finds the amounts for half a batch: 3/8 cup of pineapple, 3/4 cup of orange and 1/8 cup of lime (or compares the full-batch amounts).', 'Says Ella is not correct because 3/8 cup is less than 3/4 + 1/8 = 7/8 cup.'],
    'Ella is not correct. In half a batch there is 3/8 cup of pineapple juice, 3/4 cup of orange juice and 1/8 cup of lime juice. Orange and lime together are 6/8 + 1/8 = 7/8 cup, which is more than 3/8 cup. Ella looked only at the fraction ¾ and forgot that the recipe has 1 whole cup and ½ cup of orange juice.')]);

task(5, 'Run a Marathon, Week by Week', [
  { p: 'Students in a running club try to run a total of 42.2 kilometers in 8 weeks. That is the length of a marathon. They run laps on a track, and each lap is 0.4 kilometer.' },
  { cap: 'Distance Priya ran', head: ['Week', 'Kilometers'], rows: [[1, 3.2], [2, 4.8], [3, 4.4], [4, 5.6], [5, '6.0']] }], [
  num('c24', 'NSO.2.5', 'How many laps did Priya run in Week 2?', 12, 'laps',
    'Step 1: Divide the distance by the length of 1 lap: 4.8 ÷ 0.4.\nStep 2: Think in tenths: 48 tenths ÷ 4 tenths = 12.\nWhy divide? You are finding how many 0.4-kilometer laps fit in 4.8 kilometers.'),
  num('c24', 'NSO.2.3', 'After 5 weeks, how many more kilometers does Priya need to reach 42.2 kilometers?', 18.2, 'kilometers',
    'Step 1: Add the five weeks: 3.2 + 4.8 + 4.4 + 5.6 + 6.0 = 24.0 kilometers.\nStep 2: Subtract from the goal: 42.2 − 24.0 = 18.2 kilometers.\nWhy add first? The goal is for all the weeks together.'),
  wr('c3', 'NSO.2.4', 'Priya says, "If I run 6 kilometers in each of the last 3 weeks, I will reach the goal." Is Priya correct? Explain.',
    ['Finds the distance for the last 3 weeks: 3 × 6 = 18 kilometers (or a total of 24 + 18 = 42 kilometers).', 'Says Priya is not correct because she would be 0.2 kilometer short of 42.2 kilometers.'],
    'Priya is not correct, but she is close. 3 weeks of 6 kilometers is 3 × 6 = 18 kilometers. She needs 18.2 kilometers to reach the goal. She would have 24 + 18 = 42 kilometers, which is 0.2 kilometer short.'),
  wr('c24', 'NSO.2.4', 'Make a plan for Weeks 6, 7 and 8 so Priya reaches at least 42.2 kilometers. She runs only whole laps, and she should never run more than 0.8 kilometer farther than she did the week before. Give the number of laps or kilometers for each week and show that your plan works.',
    ['The plan uses whole laps, adds up to at least 18.2 kilometers (46 laps or more), and shows the total.', 'Shows that no week is more than 0.8 kilometer (2 laps) farther than the week before, starting from 6.0 kilometers in Week 5.'],
    'Priya runs 15 laps in Week 6, 15 laps in Week 7 and 16 laps in Week 8. That is 6.0, 6.0 and 6.4 kilometers. 6.0 + 6.0 + 6.4 = 18.4 kilometers, which is more than 18.2. Each week is the same as the week before or only 0.4 kilometer farther, so she never goes up by more than 0.8 kilometer.'),
  num('c24', 'NSO.2.4', 'Priya runs 1 lap in about 2.5 minutes. About how many minutes did she run in Week 5?', 37.5, 'minutes',
    'Step 1: Find the laps in Week 5: 6.0 ÷ 0.4 = 15 laps.\nStep 2: Multiply by the time for 1 lap: 15 × 2.5 = 37.5 minutes.\nWhy find the laps first? The time is given for each lap, not for each kilometer.')]);

task(5, 'Shipping Toy Boats', [
  { p: 'A company packs each toy boat in a small box. Then it packs the small boxes into cartons to ship them.' },
  { cap: 'Boxes and cartons (inches)', head: ['', 'Length', 'Width', 'Height'], rows: [['Small box (1 boat)', 4, 3, 2], ['Shipping carton', 16, 12, 10]] },
  { p: 'Volume of a rectangular prism = length × width × height' },
  { cap: 'Cost to ship', head: ['', 'Small boxes it can hold', 'Cost'], rows: [['Full carton', '?', '$8.40'], ['Half carton', 40, '$5.10']] }], [
  num('c24', 'GR.3.2', 'What is the volume of one small box?', 24, 'cubic inches',
    'Step 1: Volume = length × width × height.\nStep 2: 4 × 3 × 2 = 24 cubic inches.\nWhy cubic inches? You are counting how many 1-inch cubes fill the box.'),
  num('c24', 'GR.3.3', 'The small boxes fill the shipping carton with no gaps. How many small boxes fit in one full carton?', 80, 'small boxes',
    'Step 1: See how many fit along each side: 16 ÷ 4 = 4, 12 ÷ 3 = 4 and 10 ÷ 2 = 5.\nStep 2: Multiply: 4 × 4 × 5 = 80.\nStep 3: Check with volume: 16 × 12 × 10 = 1,920, and 1,920 ÷ 24 = 80.\nWhy check each side? The boxes must line up along every side to leave no gaps.'),
  wr('c3', 'GR.3.3', 'Leo finds a flat carton that is 48 inches long, 40 inches wide and 1 inch high. He says, "This carton also has a volume of 1,920 cubic inches, so it will hold 80 small boxes too." Do you agree with Leo? Explain.',
    ['Shows that the volume really is the same: 48 × 40 × 1 = 1,920 cubic inches.', 'Says Leo is not correct because the carton is only 1 inch high and every side of a small box is at least 2 inches, so no box fits.'],
    'I do not agree. Leo is right that the volume is 48 × 40 × 1 = 1,920 cubic inches. But the carton is only 1 inch high. The shortest side of a small box is 2 inches, so not even one small box fits inside. The same volume does not mean the boxes will fit.'),
  num('c24', 'AR.1.1', 'A store orders 500 toy boats. The company uses 6 full cartons and puts the rest of the boats in a half carton. How many empty places are left in the half carton?', 20, 'places',
    'Step 1: Boats in 6 full cartons: 6 × 80 = 480.\nStep 2: Boats left: 500 − 480 = 20.\nStep 3: A half carton holds 40: 40 − 20 = 20 empty places.\nWhy subtract from 40? The half carton has room for 40 boxes, and only 20 are used.'),
  wr('c24', 'M.2.1', 'What is the least it can cost to ship all 500 boats? Compare at least two ways to pack them, and explain which one costs the least.',
    ['Finds the correct cost of at least two ways that hold 500 boats, such as 7 full cartons for $58.80, or 6 full cartons and 1 half carton for $55.50.', 'Says the least cost is $55.50, with 6 full cartons and 1 half carton.'],
    'The least cost is $55.50. 7 full cartons hold 560 boats and cost 7 × $8.40 = $58.80. 6 full cartons and 1 half carton hold 480 + 40 = 520 boats and cost 6 × $8.40 + $5.10 = $50.40 + $5.10 = $55.50. 13 half cartons hold 520 boats and cost 13 × $5.10 = $66.30. Using 6 full and 1 half costs the least.')]);

/* ---------- Grade 6 ---------- */
task(6, 'Bike Share Plans', [
  { p: 'Maya\'s city has a bike share program. Riders can choose one of two plans.' },
  { cap: 'Bike share plans', head: ['Plan', 'Monthly fee', 'Cost for each ride'], rows: [['Pay as You Go', 'none', '$2.50'], ['Monthly Pass', '$24', '$0.50']] },
  { p: 'Maya wrote down how many times she rode a bike each week for 8 weeks.' },
  { cap: 'Maya\'s rides', head: ['Week', '1', '2', '3', '4', '5', '6', '7', '8'], rows: [['Rides', 3, 5, 4, 6, 2, 5, 4, 7]] }], [
  num('c24', 'DP.1.2', 'What is the mean number of rides Maya took each week?', 4.5, 'rides',
    'Step 1: Add the rides: 3 + 5 + 4 + 6 + 2 + 5 + 4 + 7 = 36.\nStep 2: Divide by the number of weeks: 36 ÷ 8 = 4.5.\nWhy divide by 8? The mean shares the total evenly across all 8 weeks.'),
  fill('c24', 'AR.1.3', 'Find the cost of each plan for one month with 8, 12 and 16 rides. Type only the numbers.', ['Rides in a month', 'Pay as You Go ($)', 'Monthly Pass ($)'], [['8', null, null], ['12', null, null], ['16', null, null]], [20, 28, 30, 30, 40, 32],
    'Step 1: Pay as You Go: multiply the rides by 2.50. 8 × 2.50 = 20, 12 × 2.50 = 30, 16 × 2.50 = 40.\nStep 2: Monthly Pass: multiply the rides by 0.50, then add 24. 8 × 0.50 + 24 = 28, 12 × 0.50 + 24 = 30, 16 × 0.50 + 24 = 32.\nWhy add 24 only once? The fee is paid one time each month, not for every ride.'),
  num('c24', 'AR.1.1', 'Write an expression for the cost, in dollars, of one month on the Monthly Pass with r rides.', 0, '',
    'Step 1: Each ride costs 0.50 dollars, so r rides cost 0.5r.\nStep 2: Add the monthly fee: 0.5r + 24.\nWhy is 24 not multiplied by r? The fee does not change with the number of rides.', { expr: '0.5r + 24', form: 'simple', shownAns: '0.5r + 24' }),
  wr('c24', 'AR.1.3', 'Maya expects to keep riding at the same mean number of rides each week. Which plan should she choose for a 4-week month? Explain, and tell how much she saves.',
    ['Finds about how many rides are in 4 weeks, 4.5 × 4 = 18, and the cost of both plans: $45 for Pay as You Go and $33 for the Monthly Pass.', 'Chooses the Monthly Pass and says it saves $12.'],
    'Maya should choose the Monthly Pass. She takes about 4.5 × 4 = 18 rides in 4 weeks. Pay as You Go costs 18 × $2.50 = $45. The Monthly Pass costs $24 + 18 × $0.50 = $33. The pass saves her $45 − $33 = $12.'),
  wr('c3', 'AR.1.3', 'Eli says, "The Monthly Pass is always the better deal because each ride costs only $0.50." Do you agree with Eli? Use numbers to explain when each plan is the better deal.',
    ['Says Eli is not correct and gives an example where Pay as You Go costs less, such as 8 rides ($20 and $28).', 'Tells when each plan is better: Pay as You Go for fewer than 12 rides, the Monthly Pass for more than 12, and the same cost ($30) at 12.'],
    'I do not agree. With 8 rides, Pay as You Go costs $20 and the pass costs $28, so the pass is not better. Both plans cost $30 for 12 rides. The pass saves $2 on every ride, and it takes 12 rides to make up the $24 fee. Pay as You Go is better for fewer than 12 rides, and the pass is better for more than 12 rides.')]);

task(6, 'A Safer Playground', [
  { p: 'A town is putting a new surface on its playground. The playground is a rectangle joined to a triangle, as shown.' },
  { fig: { k: 'plan', pts: [[0, 0], [40, 0], [50, 12], [40, 24], [0, 24]], dash: [[40, 0, 40, 24]], thin: [[40, 12, 50, 12]], lab: [[20, 0, '40 ft', 'b'], [0, 12, '24 ft', 'l'], [44, 12, '10 ft', 't']], say: 'A rectangle 40 feet long and 24 feet wide. A triangle is joined to one 24-foot side. The triangle is 10 feet high.' } },
  { cap: 'Choices for the surface', head: ['Surface', 'Facts'], rows: [['Wood mulch', 'Spread ¾ foot deep. Costs $32 for each cubic yard. All of it must be replaced every 2 years.'], ['Rubber tiles', 'Cost $6 for each square foot. All of them must be replaced every 15 years.']] },
  { p: '1 cubic yard = 27 cubic feet' }], [
  num('c24', 'GR.2.2', 'What is the area of the whole playground?', 1080, 'square feet',
    'Step 1: Area of the rectangle: 40 × 24 = 960 square feet.\nStep 2: Area of the triangle: ½ × 24 × 10 = 120 square feet.\nStep 3: Add: 960 + 120 = 1,080 square feet.\nWhy take half for the triangle? A triangle is half of a rectangle with the same base and height.'),
  num('c24', 'GR.2.3', 'How many cubic yards of mulch are needed to cover the playground ¾ foot deep?', 30, 'cubic yards',
    'Step 1: Volume = area × depth: 1,080 × ¾ = 810 cubic feet.\nStep 2: Change to cubic yards: 810 ÷ 27 = 30 cubic yards.\nWhy divide by 27? Each cubic yard is made of 27 cubic feet.'),
  num('c24', 'AR.3.4', 'The tile company offers the town 15% off the regular price of $6 for each square foot. How much would the tiles for the whole playground cost with the discount?', 5508, 'dollars',
    'Step 1: Regular price: 1,080 × 6 = 6,480 dollars.\nStep 2: The discount is 15% of 6,480: 0.15 × 6,480 = 972 dollars.\nStep 3: Subtract: 6,480 − 972 = 5,508 dollars.\nWhy subtract? A discount is taken off the regular price.'),
  wr('c24', 'NSO.2.3', 'Use the regular prices, with no discount. The town wants to know the cost of each surface for the first 10 years. The mulch goes down at the start and again at the end of years 2, 4, 6 and 8. Which surface costs less for the 10 years? Explain.',
    ['Finds the cost of one load of mulch, 30 × $32 = $960, and of the tiles, 1,080 × $6 = $6,480.', 'Shows that mulch goes down 5 times in 10 years for $4,800, and says mulch costs less.'],
    'Mulch costs less for 10 years. One time, the mulch costs 30 × $32 = $960. It goes down 5 times in 10 years, so it costs 5 × $960 = $4,800. The rubber tiles cost 1,080 × $6 = $6,480, and they last the whole 10 years. $4,800 is less than $6,480.'),
  wr('c3', 'NSO.2.3', 'Dana says, "If we plan for 30 years, the rubber tiles cost less." Is Dana correct? Explain how you know.',
    ['Finds both costs for 30 years: tiles 2 × $6,480 = $12,960 and mulch 15 × $960 = $14,400.', 'Says Dana is correct because $12,960 is less than $14,400.'],
    'Dana is correct. In 30 years the tiles are put down 2 times, at the start and after 15 years. That costs 2 × $6,480 = $12,960. The mulch is put down every 2 years, which is 30 ÷ 2 = 15 times. That costs 15 × $960 = $14,400. The tiles cost $1,440 less.')]);

task(6, 'Trail Mix for the Science Club', [
  { p: 'The science club is making trail mix to sell. The recipe uses nuts, raisins and chocolate in the ratio 5 : 3 : 2 by weight.' },
  { cap: 'Cost of ingredients', head: ['Ingredient', 'Cost for each pound'], rows: [['Nuts', '$6.40'], ['Raisins', '$3.20'], ['Chocolate', '$4.80']] },
  { p: 'The club will make 20 pounds of trail mix and put it in bags. Each bag holds ½ pound.' }], [
  fill('c24', 'AR.3.3', 'How many pounds of each ingredient does the club need for 20 pounds of trail mix?', ['Ingredient', 'Pounds'], [['Nuts', null], ['Raisins', null], ['Chocolate', null]], [10, 6, 4],
    'Step 1: Add the parts: 5 + 3 + 2 = 10 parts.\nStep 2: Find the size of 1 part: 20 ÷ 10 = 2 pounds.\nStep 3: Nuts: 5 × 2 = 10. Raisins: 3 × 2 = 6. Chocolate: 2 × 2 = 4.\nWhy add the parts? The whole mix is 10 equal parts, and 20 pounds is shared among them.'),
  num('c24', 'AR.3.5', 'What do the ingredients cost for each bag of trail mix?', 2.56, 'dollars',
    'Step 1: Cost of each ingredient: 10 × 6.40 = 64, 6 × 3.20 = 19.20 and 4 × 4.80 = 19.20.\nStep 2: Total cost: 64 + 19.20 + 19.20 = 102.40 dollars.\nStep 3: Number of bags: 20 ÷ ½ = 40 bags.\nStep 4: Cost for each bag: 102.40 ÷ 40 = 2.56 dollars.\nWhy 40 bags and not 10? Each pound fills 2 half-pound bags.'),
  wr('c24', 'NSO.2.3', 'The club wants a profit of at least $50 if it sells every bag. Profit is the money from sales minus the cost of the ingredients. Is a price of $3.75 for each bag high enough? Explain. If it is not, give a price that works.',
    ['Finds the profit at $3.75: 40 × $3.75 = $150, and $150 − $102.40 = $47.60, which is less than $50.', 'Says $3.75 is not enough and gives a price that works, $3.81 or more, such as $4 for a profit of $57.60.'],
    'No, $3.75 is not high enough. The club would take in 40 × $3.75 = $150. The ingredients cost $102.40, so the profit is $150 − $102.40 = $47.60. That is $2.40 short of $50. A price of $4 works, because 40 × $4 = $160 and $160 − $102.40 = $57.60.'),
  wr('c3', 'AR.3.3', 'Rosa wants to change the ratio to 6 : 2 : 2. She says, "The mix still has 10 parts, so 20 pounds will cost the same to make." Is Rosa correct? Explain.',
    ['Finds the new cost: 12 pounds of nuts, 4 of raisins and 4 of chocolate cost $76.80 + $12.80 + $19.20 = $108.80 (or explains that 2 pounds of raisins are replaced by 2 pounds of nuts, which cost $3.20 more a pound).', 'Says Rosa is not correct because the cost goes up by $6.40, since nuts cost more than raisins.'],
    'Rosa is not correct. In her mix, 20 pounds needs 12 pounds of nuts, 4 pounds of raisins and 4 pounds of chocolate. That costs 12 × $6.40 + 4 × $3.20 + 4 × $4.80 = $76.80 + $12.80 + $19.20 = $108.80. The first recipe costs $102.40. The new one costs $6.40 more, because she traded 2 pounds of raisins for 2 pounds of nuts, and nuts cost more.'),
  num('c24', 'AR.3.4', 'Raisins are what percent of the total weight in the first recipe?', 30, '%',
    'Step 1: Raisins are 3 of the 10 parts.\nStep 2: 3/10 = 30/100 = 30%.\nWhy use 10? A percent compares a part with the whole, and the whole mix is 10 parts.')]);

task(6, 'Save Water in the Shower', [
  { p: 'A class is studying how much water people use in the shower. Ten students timed one shower. The times are in the table.' },
  { cap: 'Shower times (minutes)', head: ['Student', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], rows: [['Minutes', 8, 12, 7, 10, 15, 9, 10, 8, 11, 10]] },
  { cap: 'Water used', head: ['Shower head', 'Gallons each minute'], rows: [['Old', 2.5], ['New', 1.8]] }], [
  num('c24', 'DP.1.2', 'What is the mean shower time for the ten students?', 10, 'minutes',
    'Step 1: Add the times: 8 + 12 + 7 + 10 + 15 + 9 + 10 + 8 + 11 + 10 = 100.\nStep 2: Divide by the number of students: 100 ÷ 10 = 10 minutes.\nWhy is the mean useful here? It gives one typical time to use for the whole class.'),
  fill('c24', 'AR.3.2', 'How many gallons does a shower of the mean length use with each shower head?', ['Shower head', 'Gallons'], [['Old', null], ['New', null]], [25, 18],
    'Step 1: Use the mean time, 10 minutes.\nStep 2: Old: 10 × 2.5 = 25 gallons.\nStep 3: New: 10 × 1.8 = 18 gallons.\nWhy multiply? The rate tells the gallons for each minute, and there are 10 minutes.'),
  num('c24', 'AR.3.4', 'For a shower of the mean length, what percent of the water does the new shower head save?', 28, '%',
    'Step 1: Gallons saved: 25 − 18 = 7.\nStep 2: Compare with the old amount: 7/25 = 28/100 = 28%.\nWhy divide by 25? The savings are compared with the water used before the change.'),
  wr('c3', 'AR.3.2', 'Ty says, "Buying the new shower head and still taking a 10-minute shower saves more water than keeping the old one and making the shower 3 minutes shorter." Is Ty correct? Explain.',
    ['Finds the water for the shorter shower with the old shower head: 7 × 2.5 = 17.5 gallons.', 'Says Ty is not correct because 17.5 gallons is less than 18 gallons, so the shorter shower saves a little more.'],
    'Ty is not correct. A 10-minute shower with the new shower head uses 10 × 1.8 = 18 gallons. If the shower is 3 minutes shorter with the old shower head, it lasts 7 minutes and uses 7 × 2.5 = 17.5 gallons. 17.5 is less than 18, so the shorter shower saves half a gallon more.'),
  wr('c24', 'AR.3.2', 'The class sets a goal: no shower should use more than 15 gallons. Find the longest shower, in whole minutes, that meets the goal with each shower head. Then tell which of the ten students already meet the goal with the new shower head.',
    ['Finds the longest times: 6 minutes with the old shower head (15 ÷ 2.5) and 8 minutes with the new one (15 ÷ 1.8 is about 8.3).', 'Says students 1, 3 and 8 meet the goal with the new shower head because their showers are 8 minutes or less.'],
    'With the old shower head, 15 ÷ 2.5 = 6, so the longest shower is 6 minutes. With the new one, 15 ÷ 1.8 is about 8.3, so the longest shower in whole minutes is 8 minutes. 8 × 1.8 = 14.4 gallons, and 9 minutes would use 16.2 gallons. Students 1, 3 and 8 took 8 minutes or less, so they meet the goal with the new shower head.')]);

/* ---------- Grade 7 ---------- */
task(7, 'Team T-Shirts', [
  { p: 'The robotics team wants to sell T-shirts. The team found two companies that print shirts.' },
  { cap: 'T-shirt printing', head: ['Company', 'Setup fee', 'Cost for each shirt', 'Discount'], rows: [['Ace Prints', '$45', '$6.50', 'none'], ['Bright Tees', 'none', '$9.00', '10% off the whole order for 50 or more shirts']] }], [
  fill('c24', 'AR.3.1', 'Find the cost of each order. Type only the numbers.', ['Shirts', 'Ace Prints ($)', 'Bright Tees ($)'], [['10', null, null], ['30', null, null], ['50', null, null]], [110, 90, 240, 270, 370, 405],
    'Step 1: Ace Prints: multiply the shirts by 6.50 and add 45. 65 + 45 = 110, 195 + 45 = 240, 325 + 45 = 370.\nStep 2: Bright Tees for 10 and 30 shirts: 10 × 9 = 90 and 30 × 9 = 270.\nStep 3: Bright Tees for 50 shirts gets the discount: 50 × 9 = 450, and 10% of 450 is 45, so 450 − 45 = 405.\nWhy does the discount matter only once? It starts at 50 shirts, so 10 and 30 shirts pay full price.'),
  num('c24', 'AR.1.1', 'Write an expression for the cost, in dollars, of s shirts from Ace Prints.', 0, '',
    'Step 1: Each shirt costs 6.50 dollars, so s shirts cost 6.5s.\nStep 2: Add the setup fee: 6.5s + 45.\nWhy is 45 added and not multiplied? The setup fee is paid one time for the whole order.', { expr: '6.5s + 45', form: 'simple', shownAns: '6.5s + 45' }),
  num('c24', 'AR.3.1', 'The team orders 60 shirts from Ace Prints. It sells each shirt for 40% more than what one shirt cost the team. What is the selling price of one shirt?', 10.15, 'dollars',
    'Step 1: Cost of the order: 60 × 6.50 + 45 = 390 + 45 = 435 dollars.\nStep 2: Cost of one shirt: 435 ÷ 60 = 7.25 dollars.\nStep 3: Add 40%: 7.25 × 1.40 = 10.15 dollars.\nWhy not use $6.50? The setup fee is part of what each shirt cost the team.'),
  wr('c24', 'AR.2.1', 'For orders of fewer than 50 shirts, what is the least number of shirts that makes Ace Prints cost less than Bright Tees? Explain how you found it.',
    ['Compares the two costs with an inequality, an equation or a table, such as 6.5s + 45 < 9s, and finds that they are equal at 18 shirts ($162).', 'Says 19 shirts is the least number.'],
    'The least number is 19 shirts. Ace Prints costs 6.5s + 45 and Bright Tees costs 9s. 6.5s + 45 < 9s means 45 < 2.5s, so s > 18. At 18 shirts both cost $162. At 19 shirts Ace Prints costs $168.50 and Bright Tees costs $171, so Ace Prints costs less.'),
  wr('c3', 'AR.3.1', 'Tess says, "For big orders of 50 or more shirts, Bright Tees will be the cheaper company because of the 10% discount." Do you agree with Tess? Explain.',
    ['Finds that Bright Tees costs $8.10 a shirt with the discount, or compares the costs of at least one big order, such as 50 shirts ($370 and $405).', 'Says Tess is not correct for any big order, because Bright Tees costs more at 50 shirts and each extra shirt adds $8.10 there but only $6.50 at Ace Prints.'],
    'I do not agree. With the discount, a shirt from Bright Tees costs 0.9 × $9 = $8.10. For 50 shirts, Bright Tees costs $405 and Ace Prints costs $370, so Ace Prints is already cheaper. Each extra shirt adds $8.10 at Bright Tees but only $6.50 at Ace Prints. So the difference keeps growing, and Ace Prints stays cheaper.')]);

task(7, 'A New Dog Park', [
  { p: 'A town made a scale drawing of its new dog park. The park is a rectangle with a round pond inside. On the drawing, 1 inch stands for 20 feet.' },
  { fig: { k: 'plan', pts: [[0, 0], [6, 0], [6, 4.5], [0, 4.5]], circ: [4.3, 2.6, .75], lab: [[3, 0, '6 in.', 'b'], [0, 2.25, '4.5 in.', 'l'], [4.3, 2.6, 'Pond', 'c']], say: 'Scale drawing of a rectangle 6 inches by 4.5 inches with a circle inside for a pond' } },
  { list: ['The pond is 1.5 inches across on the drawing.', 'Dogs cannot go in the pond.', 'A fence goes around the outside of the park. It has one gate that is 4 feet wide.'] },
  { p: 'Use 3.14 for π.' }], [
  num('c24', 'GR.1.5', 'What is the area of the real park, with the pond included?', 10800, 'square feet',
    'Step 1: Change each length: 6 × 20 = 120 feet and 4.5 × 20 = 90 feet.\nStep 2: Area = 120 × 90 = 10,800 square feet.\nWhy change the lengths first? The scale works for lengths. One square inch stands for 20 × 20 = 400 square feet, not 20.'),
  num('c24', 'GR.1.4', 'What is the area of the real pond?', 706.5, 'square feet',
    'Step 1: Real distance across: 1.5 × 20 = 30 feet, so the radius is 15 feet.\nStep 2: Area = 3.14 × 15 × 15 = 706.5 square feet.\nWhy use 15 and not 30? The area formula uses the radius, which is half of the distance across.'),
  num('c24', 'AR.4.5', 'The town wants at least 400 square feet of land, not counting the pond, for each dog. What is the greatest number of dogs that can be in the park at one time?', 25, 'dogs',
    'Step 1: Land without the pond: 10,800 − 706.5 = 10,093.5 square feet.\nStep 2: Divide by the space for each dog: 10,093.5 ÷ 400 = 25.23.\nStep 3: Only whole dogs count, so 25.\nWhy round down? With 26 dogs, each dog would have less than 400 square feet.'),
  wr('c24', 'NSO.2.3', 'Fence comes in 8-foot panels that cost $38.50 each. The gate costs $125 and takes the place of 4 feet of fence. The town has $2,100 to spend on the fence and the gate. Is that enough? Explain.',
    ['Finds the number of panels: the distance around is 420 feet, 420 − 4 = 416 feet of fence, and 416 ÷ 8 = 52 panels.', 'Finds the total cost, 52 × $38.50 + $125 = $2,127, and says $2,100 is not enough (it is $27 short).'],
    'No, $2,100 is not enough. The distance around the park is 2 × 120 + 2 × 90 = 420 feet. The gate takes 4 feet, so the fence is 416 feet long. 416 ÷ 8 = 52 panels. The panels cost 52 × $38.50 = $2,002. With the gate, the total is $2,002 + $125 = $2,127. The town needs $27 more.'),
  wr('c3', 'GR.1.5', 'Jo wants to make a new drawing of the same park with a scale of 1 inch to 15 feet. She says, "The park will look smaller on the new drawing, because 15 is less than 20." Is Jo correct? Explain.',
    ['Finds the size on the new drawing: 120 ÷ 15 = 8 inches by 90 ÷ 15 = 6 inches.', 'Says Jo is not correct because 8 by 6 inches is larger than 6 by 4.5 inches: each inch stands for fewer feet, so more inches are needed.'],
    'Jo is not correct. The real park is 120 feet by 90 feet. On the new drawing it would be 120 ÷ 15 = 8 inches by 90 ÷ 15 = 6 inches. That is larger than 6 inches by 4.5 inches. When each inch stands for fewer feet, it takes more inches to show the same park.')]);

task(7, 'Spinner Game at the School Fair', [
  { p: 'Your class is running a spinner game at the school fair. The spinner has 8 equal sections. A player gives 2 tickets to spin one time and may win tickets back.' },
  { cap: 'The spinner', head: ['Section', 'Number of sections', 'Tickets the player wins'], rows: [['Star', 1, 8], ['Moon', 2, 2], ['Blank', 5, 0]] },
  { p: 'Your class tested the spinner by spinning it 40 times.' },
  { cap: 'Test results', head: ['Section', 'Star', 'Moon', 'Blank'], rows: [['Times', 7, 9, 24]] }], [
  num('c24', 'DP.2.3', 'What is the probability that a player lands on Star in one spin? Type a fraction.', .125, '',
    'Step 1: Count the Star sections: 1.\nStep 2: Count all the equal sections: 8.\nStep 3: Probability = 1/8.\nWhy use the sections and not the test? The spinner has equal sections, so each one has the same chance.', { frac: true, shownAns: '1/8' }),
  fill('c24', 'DP.2.4', 'The class expects 200 spins at the fair. About how many times should each section come up?', ['Section', 'Expected times in 200 spins'], [['Star', null], ['Moon', null], ['Blank', null]], [25, 50, 125],
    'Step 1: Star: 1/8 of 200 = 25.\nStep 2: Moon: 2/8 of 200 = 50.\nStep 3: Blank: 5/8 of 200 = 125.\nStep 4: Check: 25 + 50 + 125 = 200.\nWhy multiply by the probability? It tells what part of all the spins each section should get in the long run.'),
  wr('c3', 'DP.2.4', 'Omar looks at the test results. He says, "Star came up 7 times in 40 spins, but it should come up 5 times. The spinner must be broken." Do you agree with Omar? Explain.',
    ['Shows that 5 is the expected number: 1/8 of 40 = 5.', 'Says Omar is not correct because results from a small number of spins usually differ a little from what is expected; more spins would give better evidence.'],
    'I do not agree. Omar is right that 1/8 of 40 is 5, so 5 stars are expected. But the expected number is not a promise. In only 40 spins, 7 stars is close to 5, and small differences happen by chance. The class should spin many more times. If Star keeps coming up much more than 1/8 of the time, then the spinner may be unfair.'),
  num('c24', 'DP.2.4', 'If the 200 spins come out as expected, how many tickets will the class keep after giving out all the winning tickets?', 100, 'tickets',
    'Step 1: Tickets the players give: 200 × 2 = 400.\nStep 2: Tickets for Star: 25 × 8 = 200.\nStep 3: Tickets for Moon: 50 × 2 = 100.\nStep 4: Tickets kept: 400 − 200 − 100 = 100.\nWhy subtract both prizes? The class gives out tickets for Star and for Moon.'),
  wr('c24', 'DP.2.4', 'The class wants players to win more often. Design a new spinner with 8 equal sections where a player has at least a ½ chance to win some tickets, and the class still expects to keep at least 50 tickets after 200 spins that cost 2 tickets each. Give the sections and prizes, and show that your spinner works.',
    ['The spinner has 8 equal sections, and at least 4 of them win tickets.', 'Finds the expected tickets given out in 200 spins and shows it is 350 or less, so the class keeps at least 50 of the 400 tickets.'],
    'My spinner has 1 Star that wins 5 tickets, 3 Moons that win 2 tickets and 4 Blanks. 4 of the 8 sections win, so the chance to win is 4/8 = ½. In 200 spins, Star should come up 25 times and Moon 75 times. The class gives out 25 × 5 + 75 × 2 = 125 + 150 = 275 tickets. The class takes in 400 tickets, so it keeps about 400 − 275 = 125 tickets, which is more than 50.')]);

task(7, 'Climbing Eagle Mountain', [
  { p: 'A group is climbing Eagle Mountain. The air gets colder as they go up. On this mountain, the temperature drops 4°F for every 1,000 feet of height.' },
  { cap: 'Places on the mountain', head: ['Place', 'Height above sea level'], rows: [['Trailhead', '2,000 feet'], ['Camp 1', '4,000 feet'], ['Camp 2', '7,000 feet'], ['Summit', '11,000 feet']] },
  { p: 'At noon it is 48°F at the Trailhead. At night, every place on the mountain is 15°F colder than it is at noon.' }], [
  fill('c24', 'NSO.2.3', 'Find the temperature at each place at noon.', ['Place', 'Temperature at noon (°F)'], [['Camp 1', null], ['Camp 2', null], ['Summit', null]], [40, 28, 12],
    'Step 1: Find how far each place is above the Trailhead: 2,000, 5,000 and 9,000 feet.\nStep 2: The temperature drops 4°F for each 1,000 feet: 2 × 4 = 8, 5 × 4 = 20 and 9 × 4 = 36.\nStep 3: Subtract from 48: 48 − 8 = 40, 48 − 20 = 28 and 48 − 36 = 12.\nWhy subtract 2,000 first? 48°F is the temperature at the Trailhead, not at sea level.'),
  num('c24', 'AR.4.5', 'Water freezes at 32°F. At what height above sea level is the temperature 32°F at noon?', 6000, 'feet',
    'Step 1: Find the drop from the Trailhead: 48 − 32 = 16°F.\nStep 2: Each 1,000 feet drops 4°F: 16 ÷ 4 = 4, so 4,000 feet above the Trailhead.\nStep 3: Add the height of the Trailhead: 2,000 + 4,000 = 6,000 feet.\nWhy add 2,000? The question asks for the height above sea level.'),
  num('c24', 'NSO.2.2', 'What is the temperature at the Summit at night?', -3, '°F',
    'Step 1: The Summit is 12°F at noon.\nStep 2: Night is 15°F colder: 12 − 15 = −3°F.\nWhy is the answer negative? Taking away more than 12 goes below zero.'),
  wr('c24', 'AR.2.1', 'The group\'s sleeping bags are safe to use at 20°F or warmer. Can the group sleep at Camp 2? What is the greatest height above sea level where the group can safely sleep? Explain.',
    ['Shows that Camp 2 is 28 − 15 = 13°F at night, which is too cold.', 'Finds the greatest height, 5,250 feet, such as by solving 33 − 4h ≥ 20, which gives h ≤ 3.25 thousand feet above the Trailhead.'],
    'The group cannot sleep at Camp 2. It is 28 − 15 = 13°F there at night, and that is below 20°F. At the Trailhead it is 48 − 15 = 33°F at night. The temperature can drop only 33 − 20 = 13 more degrees. 13 ÷ 4 = 3.25, so the group can go 3,250 feet above the Trailhead. 2,000 + 3,250 = 5,250 feet is the greatest height.'),
  wr('c3', 'AR.4.5', 'Ken says, "If the Trailhead were 10 degrees warmer at noon, the Summit would be 10 degrees warmer too, because the drop from the Trailhead to the Summit stays the same." Mira says, "No, it would be more than 10 degrees warmer." Who is correct? Use numbers to explain.',
    ['Finds the new temperature at the Summit: 58 − 36 = 22°F, compared with 12°F before.', 'Says Ken is correct because the drop of 36°F depends only on the height, so both places change by the same 10 degrees.'],
    'Ken is correct. The Summit is 9,000 feet above the Trailhead, so the temperature always drops 9 × 4 = 36 degrees. If the Trailhead were 58°F, the Summit would be 58 − 36 = 22°F. Before, it was 12°F. 22 − 12 = 10, so the Summit is exactly 10 degrees warmer too.')]);

/* ---------- Grade 8 ---------- */
task(8, 'Two Water Tanks', [
  { p: 'A farm has two water tanks. At the same moment, a worker opens a valve to let water out of Tank A and turns on a pump to put water into Tank B.' },
  { cap: 'The tanks', head: ['Tank', 'Water at the start', 'Change each minute'], rows: [['A', '600 gallons', 'loses 12 gallons'], ['B', '240 gallons', 'gains 8 gallons']] },
  { p: 'Tank B can hold 500 gallons. After that it overflows.' }], [
  fill('c24', 'AR.3.5', 'Find the number of gallons in each tank after 10 minutes and after 20 minutes.', ['Minutes', 'Tank A (gallons)', 'Tank B (gallons)'], [['0', '600', '240'], ['10', null, null], ['20', null, null]], [480, 320, 360, 400],
    'Step 1: Tank A loses 12 gallons a minute: 600 − 120 = 480 after 10 minutes and 600 − 240 = 360 after 20 minutes.\nStep 2: Tank B gains 8 gallons a minute: 240 + 80 = 320 after 10 minutes and 240 + 160 = 400 after 20 minutes.\nWhy does the same change repeat? The rate stays the same, so every 10 minutes adds or takes away the same amount.'),
  num('c24', 'AR.3.4', 'Write an equation for the number of gallons, y, in Tank A after x minutes.', 0, '',
    'Step 1: The starting amount is 600 gallons.\nStep 2: Tank A loses 12 gallons each minute, so the rate is −12.\nStep 3: y = −12x + 600.\nWhy is the rate negative? The amount of water goes down as time goes on.', { eqn: { kind: 'lin', y: 'y', v: 'x', expr: '-12x + 600' }, shownAns: 'y = −12x + 600' }),
  num('c24', 'AR.4.3', 'After how many minutes do the two tanks have the same amount of water?', 18, 'minutes',
    'Step 1: Set the two amounts equal: 600 − 12x = 240 + 8x.\nStep 2: Add 12x and subtract 240 on both sides: 360 = 20x.\nStep 3: Divide by 20: x = 18 minutes.\nStep 4: Check: 600 − 216 = 384 and 240 + 144 = 384.\nWhy set them equal? "The same amount" means both expressions have the same value.'),
  wr('c3', 'AR.2.1', 'The worker leaves with both the valve and the pump running and plans to be back in 35 minutes. The worker says, "Tank B will not overflow before I get back." Is the worker correct? Explain.',
    ['Finds when Tank B is full: (500 − 240) ÷ 8 = 32.5 minutes (or finds that 35 minutes would bring it to 520 gallons).', 'Says the worker is not correct because the tank is full 2.5 minutes before the worker is back.'],
    'The worker is not correct. Tank B has room for 500 − 240 = 260 more gallons. At 8 gallons a minute, it is full after 260 ÷ 8 = 32.5 minutes. The worker comes back after 35 minutes, so the tank will overflow for 2.5 minutes. After 35 minutes the pump has added enough for 240 + 8 × 35 = 520 gallons, which is 20 too many.'),
  wr('c24', 'AR.2.2', 'The worker wants to slow the pump so that Tank B does not overflow before Tank A is empty. Choose a new pump rate, in gallons each minute, that works. Explain how you know. The rate must be greater than 0.',
    ['Finds when Tank A is empty: 600 ÷ 12 = 50 minutes.', 'Gives a rate greater than 0 and no more than 5.2 gallons a minute, and shows that Tank B has 500 gallons or less after 50 minutes.'],
    'A rate of 5 gallons a minute works. Tank A is empty after 600 ÷ 12 = 50 minutes. At 5 gallons a minute, Tank B will have 240 + 5 × 50 = 490 gallons then. That is less than 500, so it does not overflow. The fastest rate that works is 260 ÷ 50 = 5.2 gallons a minute.')]);

task(8, 'A Ramp for the Library', [
  { p: 'A library door is 2.5 feet above the sidewalk. The library wants to build a ramp up to the door.' },
  { fig: { k: 'plan', pts: [[0, 0], [30, 0], [30, 6]], lab: [[15, 0, 'horizontal length', 'b'], [30, 3, '2.5 ft', 'r'], [14, 3, 'ramp', 't']], say: 'A right triangle. The ramp is the long sloped side, the horizontal length is the bottom and the rise of 2.5 feet is the short side. Not drawn to scale.' } },
  { p: 'The drawing is not to scale.' },
  { p: 'Rules for the ramp in this problem:' },
  { list: ['The slope (rise ÷ horizontal length) can be no greater than 1/12.', 'A long ramp may be built in two sections with a flat landing between them. The landing does not go up or down.'] }], [
  num('c24', 'AR.3.2', 'What is the least horizontal length a straight ramp to the door can have?', 30, 'feet',
    'Step 1: The steepest slope allowed is 1/12, so 1 foot of rise needs 12 feet of length.\nStep 2: 2.5 × 12 = 30 feet.\nWhy does the steepest slope give the least length? A steeper ramp gets to the door in a shorter distance.'),
  num('c24', 'GR.1.1', 'A straight ramp has that horizontal length. How long is the sloped part of the ramp? Round to the nearest tenth of a foot.', 30.1, 'feet',
    'Step 1: The ramp, the rise and the horizontal length make a right triangle.\nStep 2: Use the Pythagorean theorem: 30² + 2.5² = 900 + 6.25 = 906.25.\nStep 3: √906.25 ≈ 30.10, so about 30.1 feet.\nWhy is it only a little longer than 30? The ramp rises very little, so the sloped side is close to the flat side.'),
  wr('c3', 'AR.3.2', 'There are only 20 feet between the door and the sidewalk. A builder says, "A straight ramp with a horizontal length of 20 feet will still follow the slope rule, because 2.5 feet is not very high." Is the builder correct? Explain.',
    ['Finds the slope of that ramp: 2.5 ÷ 20 = 1/8 (0.125).', 'Says the builder is not correct because 1/8 is greater than 1/12 (0.125 is greater than about 0.083).'],
    'The builder is not correct. The slope would be 2.5 ÷ 20 = 0.125, which is 1/8. The rule says the slope can be no greater than 1/12, which is about 0.083. 1/8 is greater than 1/12, so the ramp would be too steep. A straight ramp needs at least 30 feet.'),
  num('c24', 'AR.3.2', 'The builder tries two sections with a landing. The first section has a horizontal length of 18 feet and is as steep as the rule allows. How many feet does the second section still have to rise?', 1, 'foot',
    'Step 1: Rise of the first section: 18 × 1/12 = 1.5 feet.\nStep 2: Rise left: 2.5 − 1.5 = 1 foot.\nWhy is the landing not counted? The landing is flat, so it does not add any height.'),
  wr('c24', 'AR.3.2', 'Design a ramp with two sections. Each section can have a horizontal length of no more than 18 feet, and the two sections do not have to be the same. Give the rise and the horizontal length of each section. Show that your ramp follows every rule and gets to the door.',
    ['The two rises add up to 2.5 feet, and each horizontal length is 18 feet or less.', 'Shows that the slope of each section is 1/12 or less (each length is at least 12 times its rise).'],
    'Each section can rise 1.25 feet over a horizontal length of 15 feet. The two rises are 1.25 + 1.25 = 2.5 feet, so the ramp gets to the door. The slope of each section is 1.25 ÷ 15 = 1/12, which is allowed. Each section is 15 feet long, and that is less than 18 feet.')]);

task(8, 'How Tall Will It Grow?', [
  { p: 'A science class is growing a sunflower. The class measured its height every 10 days and drew a line that fits the points.' },
  { fig: { k: 'scatter', xmax: 60, ymax: 120, xstep: 10, ystep: 20, pts: [[10, 22], [20, 41], [30, 58], [40, 81], [50, 98]], line: [0, 3, 60, 117], xl: 'Days after planting', yl: 'Height (cm)' } },
  { cap: 'Measured heights', head: ['Day', '10', '20', '30', '40', '50'], rows: [['Height (cm)', 22, 41, 58, 81, 98]] },
  { p: 'Line of fit: y = 1.9x + 3, where x is the number of days after planting and y is the height in centimeters.' },
  { p: 'The seed packet says that this kind of sunflower stops growing when it is about 180 centimeters tall.' }], [
  num('c24', 'DP.1.3', 'Use the line of fit to predict the height of the sunflower on day 35.', 69.5, 'centimeters',
    'Step 1: Put 35 in place of x: y = 1.9 × 35 + 3.\nStep 2: 1.9 × 35 = 66.5.\nStep 3: 66.5 + 3 = 69.5 centimeters.\nWhy use the line? There is no measurement for day 35, and the line shows the pattern between the points.'),
  num('c24', 'DP.1.3', 'On day 40, how many centimeters taller was the real sunflower than the line of fit predicts?', 2, 'centimeters',
    'Step 1: Find the prediction: 1.9 × 40 + 3 = 76 + 3 = 79 centimeters.\nStep 2: The measured height was 81 centimeters.\nStep 3: 81 − 79 = 2 centimeters.\nWhy are they different? A line of fit passes close to the points, but not through every one.'),
  wr('c24', 'AR.3.5', 'What does the number 1.9 in the line of fit tell you about the sunflower? What does the number 3 tell you? Does the 3 make sense for a sunflower that was planted as a seed? Explain.',
    ['Says 1.9 is the rate of growth: the sunflower grows about 1.9 centimeters each day.', 'Says 3 is the height the line gives for day 0, and explains whether it makes sense (a seed has no height above the ground yet, so 3 is only a result of fitting the line).'],
    'The 1.9 is the slope. It means the sunflower grows about 1.9 centimeters each day. The 3 is the height the line gives on day 0, which is 3 centimeters. That does not really make sense, because on day 0 it was a seed in the soil with a height of 0. The line fits the days that were measured, and it is not exact before then.'),
  num('c24', 'AR.2.1', 'According to the line of fit, on about what day will the sunflower be 98 centimeters tall?', 50, '',
    'Step 1: Put 98 in place of y: 98 = 1.9x + 3.\nStep 2: Subtract 3: 95 = 1.9x.\nStep 3: Divide by 1.9: x = 50.\nWhy solve for x? The height is known this time, and the day is unknown.'),
  wr('c3', 'DP.1.3', 'Lin says, "On day 120 the sunflower will be 231 centimeters tall, because 1.9 × 120 + 3 = 231." Is 231 centimeters a good prediction? Explain, and tell about which day the line says the sunflower gets to its full height.',
    ['Says it is not a good prediction because the sunflower stops growing at about 180 centimeters (Lin\'s math is right, but the pattern does not go on that long).', 'Finds the day when the line gets to 180: (180 − 3) ÷ 1.9 is about 93, so about day 93.'],
    'It is not a good prediction. Lin did the math correctly, but the seed packet says this kind of sunflower stops growing at about 180 centimeters. The line says the sunflower is 180 centimeters tall when 1.9x + 3 = 180. Then 1.9x = 177, and x is about 93. After about day 93 the sunflower should stop getting taller, so the line does not work for day 120.')]);

task(8, 'The Candle Shop', [
  { p: 'A shop makes candles in three shapes. All of the candles are solid wax.' },
  { cap: 'Candle shapes', head: ['Shape', 'Radius', 'Height'], rows: [['Cylinder', '3 cm', '10 cm'], ['Cone', '3 cm', '10 cm'], ['Sphere', '3 cm', '']] },
  { cap: 'Volume formulas', head: ['Shape', 'Volume'], rows: [['Cylinder', 'V = πr²h'], ['Cone', 'V = ⅓πr²h'], ['Sphere', 'V = 4/3 πr³']] },
  { p: 'Use 3.14 for π. Each candle burns 7.85 cubic centimeters of wax every hour.' }], [
  fill('c24', 'AR.2.3', 'Find the volume of wax in each candle. Do not round.', ['Shape', 'Volume (cubic centimeters)'], [['Cylinder', null], ['Cone', null], ['Sphere', null]], [282.6, 94.2, 113.04],
    'Step 1: Cylinder: 3.14 × 3² × 10 = 3.14 × 90 = 282.6.\nStep 2: Cone: ⅓ of the cylinder: 282.6 ÷ 3 = 94.2.\nStep 3: Sphere: 4/3 × 3.14 × 3³ = 4/3 × 3.14 × 27 = 36 × 3.14 = 113.04.\nWhy is the cone ⅓ of the cylinder? A cone with the same base and height always holds one third as much.'),
  num('c24', 'AR.2.1', 'How many hours will the cylinder candle burn?', 36, 'hours',
    'Step 1: The cylinder candle has 282.6 cubic centimeters of wax.\nStep 2: It burns 7.85 cubic centimeters each hour: 282.6 ÷ 7.85 = 36 hours.\nWhy divide? You are finding how many groups of 7.85 are in the whole candle.'),
  num('c24', 'AR.2.1', 'The shop has 1,500 cubic centimeters of melted wax. It makes 4 cylinder candles. How many whole cone candles can it make with the wax that is left?', 3, 'cone candles',
    'Step 1: Wax for 4 cylinders: 4 × 282.6 = 1,130.4 cubic centimeters.\nStep 2: Wax left: 1,500 − 1,130.4 = 369.6 cubic centimeters.\nStep 3: Cones: 369.6 ÷ 94.2 is about 3.9, so 3 whole candles.\nWhy round down? There is not enough wax for a fourth cone.'),
  wr('c3', 'AR.2.3', 'Nora says, "If we make a cylinder candle with double the radius and the same height, it will use double the wax." Is Nora correct? Explain.',
    ['Finds the new volume: 3.14 × 6² × 10 = 1,130.4 cubic centimeters (or explains that the radius is squared, so 2² = 4).', 'Says Nora is not correct because the new candle uses 4 times as much wax.'],
    'Nora is not correct. With a radius of 6 cm, the volume is 3.14 × 6² × 10 = 3.14 × 360 = 1,130.4 cubic centimeters. The first candle has 282.6 cubic centimeters. 1,130.4 ÷ 282.6 = 4, so it uses 4 times the wax. The radius is squared in the formula, so doubling it multiplies the volume by 2 × 2 = 4.'),
  wr('c24', 'AR.2.3', 'Design a new cylinder candle that burns for at least 50 hours and uses no more than 450 cubic centimeters of wax. Its height can be no more than 12 centimeters. Give the radius and the height, and show that your candle follows every rule.',
    ['Gives a radius and a height of 12 cm or less with a volume from 392.5 to 450 cubic centimeters, such as radius 4 cm and height 8 cm.', 'Shows the volume and that it burns for at least 50 hours (at least 50 × 7.85 = 392.5 cubic centimeters).'],
    'My candle has a radius of 4 cm and a height of 8 cm. To burn for 50 hours it needs at least 50 × 7.85 = 392.5 cubic centimeters of wax. The volume is 3.14 × 4² × 8 = 3.14 × 128 = 401.92 cubic centimeters. That is more than 392.5 and less than 450. It burns for 401.92 ÷ 7.85 = 51.2 hours, and it is only 8 cm high.')]);
}
