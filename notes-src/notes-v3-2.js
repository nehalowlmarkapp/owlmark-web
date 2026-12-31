/* ===== Owl Notes: grade 2 math (2026-12-29). Format: notes-v0-k2kit.js. Checked against 2.OA, 2.NBT, 2.MD, 2.G, and the rounding, fraction and perimeter skills of states that teach them in grade 2. ===== */
(function(){
if (!window.OWL_NOTE_K2) return;
const { svg, T, B, nl, tbl, dot, rect, frame, blocks, boxes, clock, coins, poly, bars, SUN, SKY, CORAL } = window.OWL_NOTE_K2PIC;
const jump = (a, b, step, js) => nl(a, b, { step, y: 20 + 24 + js.length * 14, jumps: js });
const P = {
 pv: svg(104, blocks(2, 4, 3, 20, 10) + T(93, 98, '2 hundreds', B) + T(196, 98, '4 tens', B) + T(256, 98, '3 ones', B)),
 cmp: tbl(['Number', 'Hundreds', 'Tens', 'Ones'], [['462', '<b>4</b>', '<b>6</b>', '2'], ['427', '<b>4</b>', '<b>2</b>', '7']]),
 facts: svg(76, frame(20, 12, 9, 1) + T(160, 40, '+', B + ' font-size="18"') + frame(180, 12, 0, 6) + T(80, 74, '9 and 1 make 10', B) + T(240, 74, '6 more make 16', B)),
 more: tbl(['100 less', '10 less', 'Number', '10 more', '100 more'], [['245', '335', '<b>345</b>', '355', '445'], ['508', '598', '<b>608</b>', '618', '708']]),
 skip: jump(0, 30, 5, [[0, 5, '+5'], [5, 10, '+5'], [10, 15, '+5'], [15, 20, '+5']]),
 add100: jump(40, 90, 10, [[47, 57, '+10'], [57, 67, '+10'], [67, 75, '+8']]),
 add1000: tbl(['', 'Hundreds', 'Tens', 'Ones'], [['356', '3', '5', '6'], ['+ 217', '2', '1', '7'], ['= 573', '5', '7 <small>(1 is new)</small>', '3 <small>(13 ones)</small>']]),
 word: svg(100, rect(20, 14, 240, 24) + T(140, 31, 'Ana: 46 cards', B) + rect(20, 48, 150, 24, SKY, .5) + T(95, 65, 'Leo: ?', B) + '<path d="M170 52 v16 M170 60 h90 M260 52 v16" fill="none" stroke-width="1.5"/>' + T(215, 86, '18 more', B)),
 eq: svg(84, `<line x1="50" y1="52" x2="270" y2="52" stroke-width="3"/><path d="M160 52 l-16 26 h32 z" fill="${SUN}" stroke-width="1.5"/>` + rect(66, 20, 80, 30) + T(106, 40, '30 + 25', B + ' font-size="14"') + rect(176, 20, 80, 30, SKY, .4) + T(216, 40, '? + 15', B + ' font-size="14"')),
 even: svg(90, [0, 1, 2, 3].map(i => dot(36 + i * 28, 20, 10) + dot(36 + i * 28, 48, 10)).join('') + [0, 1, 2].map(i => dot(196 + i * 28, 20, 10, SKY) + dot(196 + i * 28, 48, 10, SKY)).join('') + dot(280, 20, 10, CORAL) + T(78, 80, '8 is even: all have a partner', B + ' font-size="10"') + T(238, 80, '7 is odd: one is left over', B + ' font-size="10"')),
 arrays: svg(108, [0, 1, 2].map(r => [0, 1, 2, 3].map(c => dot(110 + c * 32, 18 + r * 28, 10)).join('')).join('') + T(48, 50, '3 rows', B) + T(262, 50, '4 in each row', B) + T(160, 104, '4 + 4 + 4 = 12', B)),
 frac: svg(94, [[2, 'halves'], [3, 'thirds'], [4, 'fourths']].map(([n, s], i) => Array.from({ length: n }, (_, j) => rect(18 + i * 102 + j * 84 / n, 12, 84 / n, 56, j ? 'none' : SUN, j ? 1 : .8)).join('') + T(60 + i * 102, 86, `${n} ${s}`, B)).join('')),
 len: svg(78, rect(40, 10, 200, 16) + rect(40, 34, 260, 26, SKY, .25) + [0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${40 + i * 40}" y1="34" x2="${40 + i * 40}" y2="44" stroke-width="1.5"/>` + T(40 + i * 40 + (i ? 0 : 4), 56, i, B)).join('') + T(160, 74, 'inches', B)),
 time: svg(116, clock(86, 52, 4, 20) + clock(234, 52, 9, 45) + T(86, 112, '4:20', B + ' font-size="13"') + T(234, 112, '9:45', B + ' font-size="13"')),
 money: svg(76, coins([25, 25, 10, 5, 1, 1])),
 shapes: svg(100, poly('60,8 98,36 84,80 36,80 22,36') + poly('160,8 194,26 194,66 160,84 126,66 126,26', SKY, .5) + rect(230, 20, 60, 54) + '<line x1="260" y1="8" x2="260" y2="86" stroke-dasharray="5 4" stroke-width="1.8"/>' + T(60, 96, 'pentagon: 5 sides', B + ' font-size="10"') + T(160, 98, 'hexagon: 6 sides', B + ' font-size="10"') + T(262, 98, 'line of symmetry', B + ' font-size="10"')),
 perim: svg(96, rect(80, 18, 160, 52, SUN, .45) + T(160, 12, '8 ft', B) + T(160, 86, '8 ft', B) + T(64, 48, '3 ft', B) + T(258, 48, '3 ft', B)),
 data: bars([['Soccer', 9], ['Swim', 6], ['Dance', 4], ['Chess', 3]], 10, 'Our favorite clubs', 1)
};
window.OWL_NOTE_K2('2', 'Math', [['Numbers to 1,000', ['pv', 'cmp', 'more', 'skip', 'even']], ['Adding and subtracting', ['facts', 'add100', 'add1000', 'word', 'eq', 'arrays']], ['Time, money, measuring and data', ['time', 'money', 'len', 'perim', 'data']], ['Shapes and fractions', ['shapes', 'frac']]], ['pv', 'add100', 'time', 'arrays', 'frac'], P, `
# pv | Place value to 1,000
b: You know tens and ones. Ten tens make a new group: one hundred. In 243, the 2 means 2 hundreds, the 4 means 4 tens and the 3 means 3 ones.
w: Hundred = 10 tens, or 100 ones. | Digit = One of the number signs 0 to 9. | Expanded form = A number written as a sum, such as 200 + 40 + 3. | Word form = A number written in words. | Thousand = 10 hundreds.
r: From left to right: hundreds, tens, ones. | The place tells what a digit is worth. | A 0 holds an empty place: 508 has no tens. | 10 hundreds make 1,000. | Do not say "and" when you read 243: two hundred forty-three.
c: 2 hundreds, 4 tens and 3 ones make 243.
x: Write 607 in expanded form. | 6 hundreds is 600. | There are 0 tens. | 7 ones is 7. => 600 + 7
y: What number is 3 hundreds, 14 tens and 5 ones? | 14 tens are 1 hundred and 4 tens. | Now there are 4 hundreds, 4 tens and 5 ones. => 445
o: Do not leave out the zero. Five hundred eight is 508, not 58 and not 5008.
t: Hundreds, tens, ones: each place is ten times the one on its right.
l: You use hundreds when you look for a room number or a page in a thick book.
g: Say a number such as "four hundred twenty" and let your child write it. Then ask what each digit is worth. Zeros are the hard part, so use some.
q: What is the 7 worth in 372? => 70 | How many tens are in 100? => 10 | Write 500 + 60 + 1 as one number. => 561 | Write 940 in expanded form. => 900 + 40 | What number has 25 tens and 6 ones? => 256
k: cmp more
dw: Each time you have ten of something, you trade them for one of the next place. That works for ones, tens and hundreds. It is why nine is the greatest digit you ever need.
dx: I am a three-digit number. My tens digit is 0. My hundreds digit is 3 more than my ones digit. My digits add up to 7. What number am I? | The tens digit is 0, so the other two digits add up to 7. | One of them is 3 more than the other: 5 and 2. | The hundreds digit is the greater one. => 502
ds: Milo says 34 tens is 34.
df: 30 tens make 3 hundreds, and 4 tens are 40 more. 34 tens is 340.
dg: What is the greatest number you can make with 4, 0 and 9? => 940 | How many hundreds are in 1,000? => 10 | 6 hundreds, 2 tens and 15 ones => 635
# cmp | Comparing, ordering and rounding
b: To compare three-digit numbers, start with the biggest place, the hundreds. If they are the same, go to the tens. Then go to the ones.
w: Greater than (>) = The first number is more. | Less than (<) = The first number is less. | Order = Put from least to greatest, or the other way. | Round = Find the nearest ten. Some states teach this in grade 2 and others in grade 3.
r: Compare the hundreds first. | Same hundreds? Compare the tens. | Same tens? Compare the ones. | A three-digit number is always more than a two-digit number. | To round to the nearest ten, look at the ones: 5 or more goes up.
c: The hundreds are the same. 6 tens is more than 2 tens, so 462 > 427.
x: Which sign goes in the space? 538 ___ 583 | The hundreds are the same: 5. | The tens are 3 and 8. | 3 tens is less than 8 tens. => 538 < 583
y: Put these in order from least to greatest: 709, 97, 790, 700 | 97 has no hundreds, so it is the least. | The others have 7 hundreds. | Compare the tens and ones: 00, 09, 90. => 97, 700, 709, 790
o: Do not start with the ones. In 419 and 421, the 9 is big, but 421 has more tens.
t: Start at the left. Stop when the digits are not the same.
l: You compare numbers when you check which game has more points or which book has more pages.
g: Write three numbers on cards, such as 306, 360 and 63. Let your child put them in order and tell you which digit helped.
q: 612 ___ 621. Which sign? => < | 300 + 5 ___ 350. Which sign? => < | Which is greatest: 289, 298 or 199? => 298 | Round 47 to the nearest ten. => 50 | Which digits make this true? 4_6 > 466 => 7, 8 or 9
k: pv more
dw: One hundred is more than all the tens and ones you can fit under it (99). That is why the hundreds decide first, no matter how big the other digits are.
dx: Use the digits 2, 5 and 8. Write every number you can that is greater than 500 and less than 850. Use each digit once. | It can start with 5: 528 and 582. | It can start with 8: 825 and 852. | 852 is greater than 850, so it does not count. => 528, 582 and 825
ds: Eva says 98 > 102, because 9 is more than 1.
df: Look at the places. The 9 means 9 tens, and the 1 means 1 hundred. 102 is greater.
dg: Name a number between 399 and 401. => 400 | What is the least number that rounds to 60? => 55 | 7 hundreds ___ 69 tens. Which sign? => >
# more | 10 and 100 more or less
b: To find 10 more, add one ten. To find 100 more, add one hundred. Most of the time, just one digit changes.
w: 10 more = One more ten. | 100 more = One more hundred. | 10 less = One ten taken away. | 100 less = One hundred taken away.
r: 100 more: the hundreds digit goes up by 1. | 10 more: the tens digit goes up by 1. | If the tens digit is 9, ten more makes a new hundred: 395, 405. | If the tens digit is 0, ten less uses up a hundred: 304, 294.
c: Look at 608. Ten less is 598, because there is no ten to take. You must break a hundred.
x: What is 100 more than 472? | 472 has 4 hundreds. | One more makes 5 hundreds. | The tens and ones stay the same. => 572
y: What is 10 more than 293? | 293 has 9 tens. | One more ten makes 10 tens. That is a new hundred. | 2 hundreds become 3 hundreds, with 0 tens and 3 ones. => 303
o: Do not turn 9 tens into "10" inside the number. 10 more than 293 is 303, not 2103.
t: Ask, "Is there room for one more ten?"
l: You use this when you count dollar bills of $10 and $100.
g: Pick a page number in a book. Ask for 10 more, 10 less, 100 more and 100 less. Choose some with a 0 or a 9 in the tens place.
q: 100 less than 836 => 736 | 10 more than 540 => 550 | 10 less than 215 => 205 | 10 more than 797 => 807 | What number is 100 more and 10 less than 405? => 495
k: pv skip add1000
dw: Adding one ten is the same as moving one row down on a chart of numbers. Your place in the row stays the same. That is why the ones digit does not change.
dx: A number is 10 less than 100 more than 250. What number is it? | 100 more than 250 is 350. | 10 less than 350 is 340. => 340
ds: Nico says 10 less than 407 is 307.
df: 307 is 100 less. 10 less than 407: break one hundred into 10 tens, take one away, and 9 tens are left. It is 397.
dg: Start at 180. Add 10 four times. => 220 | 10 less than 1,000 => 990 | ___ is 100 less than 1,000. => 900
# skip | Skip-counting by 5s, 10s and 100s
b: You can count in equal jumps. Count by 5s, 10s or 100s, and start at any number up to 1,000. It is a fast way to count, and it gets you ready to multiply.
w: Skip-count = Count by equal jumps. | Jump = How much you add each time. | Pattern = What repeats, so you can guess the next number. | Multiple of 5 = A number you say when you count by 5s from 0.
r: By 5s from 0, the last digit is 5, 0, 5, 0. | By 10s, the ones digit never changes. | By 100s, the tens and ones never change. | To find the jump, look at two numbers next to each other.
c: Each jump is 5. Four jumps from 0 take you to 20.
x: Count by 10s from 370. Say the next four numbers. | Add one ten each time: 380, 390. | 390 and one ten makes a new hundred: 400. | Then 410. => 380, 390, 400, 410
y: What numbers are missing? 645, 650, ___, 660, ___ | 645 to 650 is a jump of 5. | 650 and 5 is 655. | 660 and 5 is 665. => 655 and 665
o: Look at the jump before you go on. The numbers 200, 210 jump by 10, and 200, 300 jump by 100.
t: Find the jump, then keep the beat.
l: You skip-count nickels by 5s, dimes by 10s and dollar bills by 1s.
g: Count aloud together by 5s, 10s or 100s, but start in the middle, such as at 85 or at 240. Going past a hundred is the hard part.
q: 25, 30, 35, ___ => 40 | 100, 200, 300, ___ => 400 | 468, 478, 488, ___ => 498 | 90, 95, 100, ___ => 105 | You count by 5s from 130 to 160. How many jumps is that? => 6
k: more arrays money
dw: When you skip-count, you add the same number again and again. Three jumps of 5 is 5 + 5 + 5. Next year you will write it as 3 × 5.
dx: Two frogs start at 0. One jumps by 5s and the other by 10s. The second frog makes 4 jumps. How many jumps must the first frog make to land at the same place? | The second frog lands on 10, 20, 30, 40. | The first frog lands on 5, 10, 15, 20, 25, 30, 35, 40. | That is 8 jumps. => 8 jumps
ds: Jada counts by 100s: 560, 660, 670, 770.
df: From 660 she added 10, not 100. It goes 560, 660, 760, 860.
dg: You count by 10s from 7. Will you say 70? => No. Every number ends in 7. | Count back by 5s from 420. What are the next two numbers? => 415 and 410 | How many 100s do you count from 0 to 1,000? => 10
# even | Even and odd numbers
b: An even number can be put into pairs with none left over. An odd number has one left over.
w: Pair = Two things that go together. | Even = Every one has a partner. | Odd = One has no partner. | Double = The same number two times.
r: Even numbers end in 0, 2, 4, 6 or 8. | Odd numbers end in 1, 3, 5, 7 or 9. | An even number is a double: 8 = 4 + 4. | Look only at the ones digit.
c: 8 dots make 4 pairs. 7 dots make 3 pairs and 1 is left over.
x: Is 14 even or odd? | Make pairs: 2, 4, 6, 8, 10, 12, 14. | None is left over. => Even
y: Write 18 as a sum of two equal numbers. | 18 is even, so it is a double. | 9 + 9 = 18. => 9 + 9
o: Look at the ones digit, not at the first digit. 36 is even, and 63 is odd.
t: Even: every one has a friend. Odd: one is left out.
l: You use even numbers when you make two fair teams.
g: Take a handful of beans. Guess: even or odd? Then put them in pairs to check. Ask what happens if you add one more bean.
q: Is 9 even or odd? => Odd | Is 20 even or odd? => Even | What even number comes after 16? => 18 | 12 = ___ + ___ (the same number) => 6 + 6 | You add two odd numbers. Is the sum even or odd? => Even
k: facts arrays
dw: Tens are always even, because 10 makes 5 pairs. So only the ones can leave someone without a partner. That is why you need to look only at the ones digit.
dx: There are 13 kids. They want to walk in pairs. How many pairs are there, and what is the least number of kids who must come so that all have a partner? | Make pairs: 2, 4, 6, 8, 10, 12. That is 6 pairs. | One kid is left over. | One more kid makes a new pair. => There are 6 pairs, with 1 kid alone. 1 more kid must come.
ds: Lola says 50 is odd, because 5 is odd.
df: Look at the ones digit. It is 0, so 50 is even. 25 + 25 = 50.
dg: Even + odd = even or odd? => Odd | I am odd. I am between 20 and 24. My digits are not in order from small to big. What am I? => 21 | How many even numbers are there from 1 to 10? => 5
# facts | Fact fluency within 20
b: This year you learn your facts by heart. Smart steps help: make a ten, use a double, or think of the other fact in the family.
w: Fluent = Quick and correct, without counting on fingers. | Sum = The answer when you add. | Difference = The answer when you subtract. | Fact family = Facts with the same three numbers.
r: Make a ten: 9 + 7 is 10 + 6. | Near a double: 7 + 8 is 7 + 7 and 1 more. | Turn it around: 3 + 9 is 9 + 3. | To subtract, think of adding: 15 − 7 means 7 and what make 15?
c: 1 from the 7 fills the ten. 10 + 6 = 16.
x: What is 8 + 6? | 8 needs 2 to make 10. | 6 is 2 and 4. | 10 + 4 = 14. => 14
y: What is 17 − 9? | Think: 9 and what make 17? | 9 and 1 make 10. 10 and 7 make 17. | 1 + 7 = 8. => 8
o: Do not count on your fingers for every fact. Use a fact you know to find one you do not know.
t: One fact you know can help you with three more.
l: You use facts all day: with points, with money and with minutes.
g: Five minutes a day is better than one long hour. Mix easy facts with two or three new ones. Praise the way your child thinks, not only the speed.
q: 7 + 5 => 12 | 13 − 6 => 7 | 9 + 9 => 18 | 16 − 8 => 8 | 6 + ___ + 4 = 19 => 9
k: add100 even
dw: You can move 1 from one number to the other, and the sum stays the same. 9 + 7 and 10 + 6 are the same pile of blocks, but tens are easier to add.
dx: Three numbers in a row on the number line add up to 18. What are they? | Try 4 + 5 + 6 = 15. That is too small. | Try 5 + 6 + 7. | 5 + 7 = 12, and 12 + 6 = 18. => 5, 6 and 7
ds: Owen knows 6 + 6 = 12. He says 6 + 8 = 13.
df: 8 is 2 more than 6, so the sum is 2 more than 12. 6 + 8 = 14.
dg: 14 − ___ = 5 => 9 | 8 + 8 = 7 + ___ => 9 | Two numbers have a sum of 15 and a difference of 1. What are they? => 7 and 8
# add100 | Adding and subtracting within 100
b: Think in tens and ones. When you add and get 10 or more ones, make a new ten. When you subtract and need more ones, break a ten.
w: Regroup = Trade 10 ones for a ten, or a ten for 10 ones. | Number line = A line you can jump on. | Break apart = Split into tens and ones. | Check = Do it another way to be sure.
r: Add tens to tens and ones to ones. | 10 ones or more? Trade 10 of them for one ten. | Not enough ones to take away? Break one ten into 10 ones. | You can also jump on a number line: tens first, then ones. | Check a subtraction by adding.
c: 47 + 28: jump two tens and then 8 ones. You land on 75.
x: What is 36 + 47? | Ones: 6 + 7 = 13. That is 1 ten and 3 ones. | Tens: 3 + 4 + 1 = 8. | 8 tens and 3 ones. => 83
y: What is 62 − 38? | There are only 2 ones, so break a ten. Now you have 5 tens and 12 ones. | 12 − 8 = 4 ones. | 5 − 3 = 2 tens. | Check: 24 + 38 = 62. => 24
o: Do not turn the ones around. In 62 − 38, you cannot do 8 − 2. You start with 2 ones, so you must break a ten.
t: Add too many ones, make a ten. Need more ones, break a ten.
l: You subtract to see how many pages are left in your book.
g: Ask your child to solve one problem in two ways, for example with a number line and with tens and ones. If the answers match, great. If not, look for the slip together.
q: 45 + 30 => 75 | 58 + 27 => 85 | 80 − 24 => 56 | 71 − 46 => 25 | 19 + 24 + 31 + 16 => 90
k: facts add1000 word
dw: When you break a ten, you do not change the number. 62 is 6 tens and 2 ones. It is also 5 tens and 12 ones. You only make it easier to take some away.
dx: A jar has 100 beans. Mia takes 37, and Raj takes 28. How many are left? | Together they take 37 + 28 = 65. | 100 − 65: from 65 to 70 is 5, and from 70 to 100 is 30. | 5 + 30 = 35. => 35 beans
ds: Abe says 53 − 26 = 33. He did 6 − 3 in the ones place.
df: You must take 6 from 3, not 3 from 6. Break a ten: 13 − 6 = 7, and 4 tens − 2 tens = 2 tens. The answer is 27.
dg: What number is missing? 48 + ___ = 100 => 52 | 90 − 41 => 49 | Two equal numbers add up to 76. What are they? => 38 and 38
# add1000 | Adding and subtracting within 1,000
b: It works just like two-digit numbers, with one more place. Add or subtract ones, tens and hundreds. Regroup when you need to.
w: Regroup = Trade 10 of one place for 1 of the next, or the other way. | Hundreds = Groups of 100. | Line up = Write ones under ones and tens under tens. | Estimate = A number that is close.
r: Line up the places. | Start with the ones. | 10 or more in a place? Trade 10 for 1 in the next place. | Not enough to take away? Break one from the next place. | Ask at the end, "Does it make sense?"
c: 6 + 7 = 13 ones. Trade 10 ones for a ten. The sum is 573.
x: What is 285 + 340? | Ones: 5 + 0 = 5. | Tens: 8 + 4 = 12 tens. That is 1 hundred and 2 tens. | Hundreds: 2 + 3 + 1 = 6. => 625
y: What is 503 − 168? | There are 3 ones and 0 tens. Break a hundred: 4 hundreds, 10 tens, 3 ones. | Break a ten: 4 hundreds, 9 tens, 13 ones. | 13 − 8 = 5, 9 − 6 = 3, 4 − 1 = 3. | Check: 335 + 168 = 503. => 335
o: Be careful with a zero in the middle. In 503, you must break a hundred first, and then a ten.
t: Work from right to left. Trade when you have ten.
l: You add big numbers when you add up the miles of a long trip.
g: Let your child draw squares for hundreds, lines for tens and dots for ones. A quick drawing shows why we trade. Rules make more sense after that.
q: 400 + 250 => 650 | 327 + 148 => 475 | 690 − 300 => 390 | 812 − 5 => 807 | 1,000 − 375 => 625
k: add100 pv
dw: You can trade in every place because ten of one thing always make one of the next. Ten ones are a ten, and ten tens are a hundred. The rule never changes.
dx: What are the missing digits? 2_7 + 35_ = 641 | Ones: 7 + ___ ends in 1, so it is 7 + 4 = 11. Trade 1 ten. | Tens: ___ + 5 + 1 ends in 4, so it is 8 + 5 + 1 = 14. Trade 1 hundred. | Hundreds: 2 + 3 + 1 = 6. ✓ => 287 + 354
ds: Rita adds 460 + 75 like this: 460 + 750 = 1,210.
df: 75 is 7 tens and 5 ones. Line up the ones: 460 + 75 = 535.
dg: 199 + 199 => 398 (200 + 200 − 2) | What number is 250 less than 600? => 350 | 305 − 299 => 6 (count up from 299)
# word | Word problems
b: Some word problems have one step, and some have two. Draw what happens. Then decide what to do first.
w: Two-step problem = You must find one thing before you can answer the question. | Compare = Find how many more or fewer. | Unknown = What you need to find. | Bar model = Bars that show the numbers.
r: Read it all. Say it in your own words. | Draw bars for the numbers. | Ask, "What do I know? What is missing?" | In a two-step problem, write two number sentences. | Read the question again. Did you answer it?
c: Ana has 46 cards. That is 18 more than Leo has. Leo has 46 − 18 = 28 cards.
x: A shop has 52 kites. It sells 25 on Saturday and 9 on Sunday. How many kites are left? | Saturday: 52 − 25 = 27. | Sunday: 27 − 9 = 18. => 18 kites
y: Beth ran 35 laps. That is 16 fewer than Carl. How many laps did Carl run? | Beth has fewer, so Carl has more. | 35 + 16 = 51. | Check: 51 − 16 = 35. => 51 laps
o: Do not let one word choose for you. The lap story says "fewer," but you add, because Carl ran more.
t: Who has more? Draw that bar longer.
l: You solve two-step problems when you buy two things and want to know how much money is left.
g: Ask, "What did you find first, and why?" A child who can say the steps in order understands the story.
q: 24 kids and 6 grown-ups are on a bus. 11 people get off. How many are left? => 19 | Pat has 40¢. He needs 75¢. How much more does he need? => 35¢ | Eli has 17 cars. Jo has 8 more. How many does Jo have? => 25 | 63 birds were in a tree. Now there are 48. How many flew away? => 15 | Sue has 14 beads. Kim has 5 more than Sue. How many do they have together? => 33
k: add100 eq money
dw: In every compare story there are three numbers: the bigger one, the smaller one and the difference. If you know two of them, a drawing shows how to find the third.
dx: Two classes picked 90 apples in all. Class A picked 10 more than class B. How many did class B pick? | Take away the 10 extra apples: 90 − 10 = 80. | Now both classes have the same: 40 and 40. | Check: 40 + 50 = 90. => 40 apples
ds: "There were some frogs. 12 left, and 19 are still here." Ian says there were 7 frogs.
df: The frogs that left and the frogs that stayed make all the frogs. 12 + 19 = 31.
dg: You read 15 pages each day for 3 days. The book has 60 pages. How many pages are left? => 15 | Max is 8. His dad is 40. How much older is his dad? => 32 years | You have 50 stickers. You give 12 to each of 2 friends. How many are left? => 26
# eq | Equations and missing numbers
b: The equal sign means that both sides are the same amount. You can find a missing number by making both sides match.
w: Equation = A math sentence with an equal sign. | Unknown = The number that is missing. | Balance = The same amount on both sides. | Opposite = Adding and subtracting undo each other.
r: Find the side that you can work out. | The other side must be the same. | To find a missing part, subtract. | To find a missing start, do the opposite. | Put your number in and check.
c: 30 + 25 = 55. What goes with 15 to make 55? It is 40.
x: ___ + 28 = 63. What number is missing? | The whole is 63, and one part is 28. | 63 − 28 = 35. | Check: 35 + 28 = 63. => 35
y: ___ − 17 = 45. What number is missing? | Some number loses 17, and 45 is left. | Put the 17 back: 45 + 17 = 62. | Check: 62 − 17 = 45. => 62
o: Do not just add or subtract the numbers you see. For ___ − 17 = 45, you add to find the start.
t: Undo it to find it.
l: You find a missing number when you know the total price and the price of one of two toys.
g: Cover one number in a finished problem with a coin. Ask your child to find what is under the coin and to say how they know.
q: 14 + ___ = 30 => 16 | ___ − 8 = 12 => 20 | True or false? 25 + 10 = 10 + 25 => True | 50 − ___ = 18 => 32 | 34 + 20 = ___ + 30 => 24
k: word add100
dw: Think of a level seesaw. If one side goes up by 10, the other side must go up by 10, too. That is why 34 + 20 is the same as 24 + 30: the first number lost 10 and the second one got 10.
dx: A square and a triangle each stand for a number. Square + square = 24. Square + triangle = 20. What is the triangle? | Two equal numbers make 24: 12 + 12. The square is 12. | 12 + triangle = 20. | 20 − 12 = 8. => 8
ds: Vera fills in 40 − 15 = 25 + 5.
df: The left side is 25 and the right side is 30. They do not match. 40 − 10 = 25 + 5 is true.
dg: 100 = 45 + ___ => 55 | ___ + ___ + 6 = 20 (the same number in both spaces) => 7 and 7 | True or false? 60 − 20 = 20 + 20 => True
# arrays | Equal groups and arrays
b: An array has equal rows, like eggs in a carton. To find how many, add the same number for each row. You can also cut a rectangle into rows and columns of equal squares and count them.
w: Array = Things in equal rows and columns. | Row = Goes from side to side. | Column = Goes up and down. | Repeated addition = Adding the same number again and again.
r: Count the rows. | Count how many are in each row. | Add that number once for each row. | You can add the columns, and you get the same total. | Squares in a rectangle must be the same size, with no gaps.
c: 3 rows of 4 is 4 + 4 + 4. You can also see 4 columns of 3: 3 + 3 + 3 + 3.
x: A box has 4 rows of 5 muffins. How many muffins are there? | Add one 5 for each row: 5 + 5 + 5 + 5. | 5, 10, 15, 20. => 20 muffins
y: A rectangle is cut into 2 rows and 6 columns of equal squares. How many squares are there? | Each row has 6 squares. | 2 rows: 6 + 6 = 12. | Check with columns: 2 + 2 + 2 + 2 + 2 + 2 = 12. => 12 squares
o: Do not add the rows and the columns. 3 rows of 4 is not 3 + 4. It is 4 + 4 + 4.
t: Rows run left to right. Columns stand up tall.
l: You see arrays in windows, muffin pans and egg cartons.
g: Look for arrays at home. Ask, "How many rows? How many in each row? What can you add?" Write the adding sentence together.
q: 2 rows of 3 => 6 | 5 rows of 2 => 10 | Write an adding sentence for 3 rows of 5. => 5 + 5 + 5 = 15 | An array has 4 columns with 4 in each. How many? => 16 | 12 dots are in 3 equal rows. How many dots are in each row? => 4
k: even skip
dw: When you turn an array on its side, the rows become columns. No dot is added and no dot is lost. That is why 3 rows of 4 and 4 rows of 3 have the same total.
dx: You have 10 tiles. Show all the ways to put them in equal rows, with at least 2 rows and at least 2 tiles in each row. | 2 rows need 5 in each: 5 + 5 = 10. | 3 rows and 4 rows do not work. Some tiles are left over. | 5 rows of 2: 2 + 2 + 2 + 2 + 2 = 10. => 2 rows of 5, or 5 rows of 2
ds: Gia has rows of 4, 4 and 3 cups. She says it is an array.
df: All rows in an array must be equal. She needs one more cup in the last row.
dg: 5 rows of 5 => 25 | A rectangle has 15 equal squares in 3 rows. How many columns are there? => 5 | Which has more, 4 rows of 3 or 2 rows of 5? => 4 rows of 3 (12 and 10)
# time | Telling time
b: The numbers on a clock also count minutes by 5s. When the minute hand is on 1, it is 5 minutes. On 2, it is 10 minutes. On 9, it is 45 minutes.
w: Minute hand = The long hand. | Hour hand = The short hand. | a.m. = From midnight to noon. | p.m. = From noon to midnight. | Quarter past = 15 minutes after the hour.
r: Read the hour first. Use the number the short hand has passed. | Count by 5s from the 12 to the long hand. | Write two digits for minutes: 7:05. | a.m. is before noon. p.m. is after noon. | A half hour is 30 minutes. A quarter hour is 15 minutes.
c: Long hand on 4: count 5, 10, 15, 20. It is 4:20. Long hand on 9: it is 45 minutes past 9.
x: The short hand is just past 2. The long hand is on 3. What time is it? | The short hand has passed 2, so the hour is 2. | Count by 5s to 3: 5, 10, 15. => 2:15
y: The short hand is almost on 8. The long hand is on 11. What time is it? | The short hand is not at 8 yet, so the hour is 7. | Count by 5s to 11: 55 minutes. => 7:55
o: At 7:55, the short hand looks as if it is on 8. It is not 8:55. Eight o'clock has not come yet.
t: Short hand: which number did it pass? Long hand: count by 5s.
l: You use a.m. for breakfast time and p.m. for bedtime.
g: Ask the time when the long hand is on a number. The hardest times are close to the next hour, such as 6:50 and 11:55. Practice those.
q: Long hand on 6, short hand between 1 and 2. What time? => 1:30 | How many minutes is it when the long hand is on 8? => 40 | You eat lunch at 12:15. Is that a.m. or p.m.? => p.m. | Write "five minutes past ten." => 10:05 | It is 9:50. What time will it be in 15 minutes? => 10:05
k: skip money
dw: There are 60 minutes in an hour and 12 numbers on the clock. 5 minutes for each number makes 60: count by 5s and see. That is why the same clock can show hours and minutes.
dx: Art class starts at 1:40 p.m. and lasts 45 minutes. When does it end? | From 1:40 to 2:00 is 20 minutes. | 45 − 20 = 25 minutes are left. | 25 minutes after 2:00 is 2:25. => 2:25 p.m.
ds: Kofi sees the long hand on 7. He says it is 7 minutes past.
df: Each number on the clock stands for 5 minutes. On 7, it is 35 minutes past.
dg: What time is a quarter past 6? => 6:15 | How many minutes are there from 3:10 to 3:55? => 45 | School starts at 8:30 a.m. You wake up one hour and 15 minutes earlier. When do you wake up? => 7:15 a.m.
# money | Money
b: Count money from the greatest value to the least. Dollar bills come first, then quarters, dimes, nickels and pennies. 100 cents make one dollar.
w: Dollar ($) = 100 cents. | Quarter = 25¢. 4 quarters make a dollar. | Dime = 10¢. 10 dimes make a dollar. | Nickel = 5¢. | Change = The money you get back.
r: Sort the coins first. | Count quarters: 25, 50, 75, 100. | Count dimes by 10s, nickels by 5s and pennies by 1s. | Use $ or ¢, but not both: $5 or 62¢. | To find the change, count up from the price.
c: 25, 50, 60, 65, 66, 67. This is 67¢.
x: You have 1 quarter, 3 dimes and 1 nickel. How much is that? | Quarter: 25. | Dimes: 35, 45, 55. | Nickel: 60. => 60¢
y: A toy car costs 68¢. You pay with 3 quarters. How much change do you get? | 3 quarters: 25, 50, 75. You pay 75¢. | Count up from 68 to 75: that is 7. => 7¢
o: Do not count a coin by its size. A dime is smaller than a nickel, but it is worth more.
t: Big values first. Change counts up.
l: You use money when you shop or run a lemonade stand.
g: Play store. Put prices under $1 on a few things, and let your child pay with real coins. Trade places, so your child gives the change.
q: 2 quarters and 2 dimes => 70¢ | How many nickels make 50¢? => 10 | A $5 bill and three $1 bills => $8 | You buy a pen for 35¢ and pay 50¢. How much change? => 15¢ | You have 5 coins that make 47¢. One is a quarter and one is a dime. What are the other three? => 1 dime and 2 pennies
k: skip add100 word
dw: You can start with any coin and get the same total. But it is easier to add small numbers to big ones. 25, 35, 40, 41 is easier than 1, 6, 16, 41.
dx: Show 50¢ in three ways. Use only quarters, dimes and nickels. | 2 quarters: 25 + 25 = 50. | 5 dimes: 10, 20, 30, 40, 50. | 1 quarter, 2 dimes and 1 nickel: 25, 35, 45, 50. => Three of many ways: 2 quarters; 5 dimes; 1 quarter, 2 dimes and 1 nickel
ds: Zara has 3 quarters and 2 nickels. She counts 25, 50, 75, 85, 95.
df: She counted the nickels like dimes. Nickels are 5¢: 25, 50, 75, 80, 85. She has 85¢.
dg: What is the fewest coins you can use to make 30¢? => 2 (1 quarter and 1 nickel) | Two apples cost 40¢ each. You pay with a $1 bill. How much change? => 20¢ | How much are 7 dimes and 7 pennies? => 77¢
# len | Measuring length
b: A ruler has equal units: inches or centimeters. Put the 0 at one end of the thing. Read the number at the other end.
w: Inch = About as wide as two of your fingers. | Foot = 12 inches. | Yard = 3 feet, or 36 inches. | Centimeter = About as wide as your little finger. | Meter = 100 centimeters, a bit longer than a yard.
r: Line up one end with 0. | Read the number at the other end. | Always say the unit. | Use inches or centimeters for small things, and feet, yards or meters for big things. | To find how much longer, subtract.
c: The bar starts at 0 and ends at 5. It is 5 inches long.
x: A leaf starts at 2 on the ruler and ends at 9. The ruler shows centimeters. How long is the leaf? | It does not start at 0, so do not read just the 9. | Subtract: 9 − 2 = 7. => 7 centimeters
y: A rope is 48 feet long. Dad cuts off 19 feet. How long is the rope now? | The rope gets shorter, so subtract. | 48 − 19 = 29. => 29 feet
o: Do not start at 1, and do not start at the edge of the ruler if the 0 is not at the edge. Find the 0 first.
t: Zero at the start. Read at the end.
l: You measure to see how much you have grown since last year.
g: Guess first, and then measure: "About how many inches long is this spoon?" Guesses get better with practice, and that is a grade 2 skill, too.
q: Which is longer, 1 foot or 1 yard? => 1 yard | Would you measure a bus in inches or in feet? => Feet | A bug goes from 3 to 8 on an inch ruler. How far is that? => 5 inches | One pencil is 17 cm and another is 12 cm. How much longer is the first? => 5 cm | A table is 4 feet long. How many inches is that? => 48 inches
k: perim add100
dw: Inches are longer than centimeters. A longer unit fits fewer times. So the same pencil may be about 6 inches long and about 15 centimeters long.
dx: Three ribbons are 25 cm, 38 cm and 17 cm long. Jay needs 1 meter of ribbon. Does he have enough? | Add them: 25 + 38 = 63, and 63 + 17 = 80. | 1 meter is 100 centimeters. | 80 is less than 100. 100 − 80 = 20. => No, he needs 20 cm more
ds: A crayon lies from 1 to 5 on the ruler. Tom says it is 5 inches long.
df: It starts at 1, not at 0. Count the spaces: 5 − 1 = 4. It is 4 inches long.
dg: Which number is greater if you measure your bed: the number of feet or the number of inches? => The number of inches | About how tall is a door: 2 inches, 2 feet or 2 meters? => 2 meters | A path is 90 yards long. You walked 35 yards. How far is it to the end? => 55 yards
# perim | Perimeter
b: Perimeter is how far it is around a shape. Add the lengths of all the sides. Some states teach this in grade 2 and others in grade 3.
w: Perimeter = The distance around a shape. | Side = A straight edge. | Unit = What you measure in, such as feet. | Around = All the way, back to where you started.
r: Find the length of each side. | Add every side one time. | In a rectangle, sides across from each other are equal. | In a square, all four sides are equal. | Write the unit.
c: 8 + 3 + 8 + 3 = 22. It is 22 feet around the garden.
x: A triangle has sides of 6 cm, 7 cm and 9 cm. What is its perimeter? | Add all three sides. | 6 + 7 = 13, and 13 + 9 = 22. => 22 cm
y: A square has a perimeter of 20 inches. How long is each side? | All four sides are equal. | What number, added four times, makes 20? | 5 + 5 + 5 + 5 = 20. => 5 inches
o: Be sure to add all the sides. If a picture shows only 8 and 3 on a rectangle, there are still four sides.
t: Walk all the way around, and stop where you began.
l: You use perimeter to find how much fence goes around a yard.
g: Let your child walk around a rug, heel to toe, and count the steps. Then measure each side with a tape and add.
q: A square has sides of 4 feet. What is the perimeter? => 16 feet | A rectangle is 5 inches long and 2 inches wide. What is the perimeter? => 14 inches | A shape has 5 sides of 3 cm. What is the perimeter? => 15 cm | Do you use perimeter for a frame or for a carpet? => For a frame | A triangle has a perimeter of 18 cm. Two sides are 5 cm and 6 cm. How long is the third side? => 7 cm
k: len shapes
dw: Think of a string laid around the shape. If you cut the string and pull it straight, its length is the perimeter. Adding the sides does the same thing.
dx: A rectangle has a perimeter of 24 feet. It is 8 feet long. How wide is it? | The two long sides are 8 + 8 = 16 feet. | 24 − 16 = 8 feet are left for two sides. | Each one is 4 feet. => 4 feet
ds: Nell finds the perimeter of a 7 by 4 rectangle: 7 + 4 = 11.
df: She added only two sides. 7 + 4 + 7 + 4 = 22.
dg: Name the sides of a rectangle with a perimeter of 12. => 5 and 1, or 4 and 2 (or a 3 by 3 square) | Two squares have sides of 2 inches. You put them side by side. What is the perimeter of the new shape? => 12 inches | Which has the greater perimeter: a square with sides of 5 or a triangle with sides of 6? => The square (20 and 18)
# data | Bar graphs and data
b: A graph turns numbers into a picture. In a bar graph, look at the top of the bar and read the number on the side. Then you can compare and add.
w: Bar graph = A graph with bars that show how many. | Picture graph = A graph that uses little pictures. | Line plot = Marks above a number line that show how many times each number came up. | Scale = The numbers along the side.
r: Read the title and the labels first. | Go to the top of the bar, and then across to the number. | "How many more" means subtract. | "How many in all" means add. | On a line plot, each X is one thing.
c: 9 kids like soccer best. 3 kids like chess best.
x: Look at the graph. How many more kids like swimming than chess? | Swim: 6. Chess: 3. | 6 − 3 = 3. => 3 more kids
y: Look at the graph. How many kids do NOT like soccer best? | Add the other three: 6 + 4 + 3. | 6 + 4 = 10, and 10 + 3 = 13. => 13 kids
o: Do not guess when a bar is between two lines. Follow the top of the bar to the side with your finger.
t: Title, labels, numbers. Then the question.
l: You can use a graph to show the weather of a whole month.
g: Measure six pencils to the nearest inch and make a line plot. Making a graph from your own numbers is part of grade 2 in most states.
q: 8 like red, 5 like blue. How many more like red? => 3 | 4, 7 and 6 votes. How many votes in all? => 17 | A line plot has 3 X marks above 5 inches. What does that tell you? => 3 things are 5 inches long | The tallest bar shows 10, and the shortest shows 2. What is the difference? => 8 | 20 kids voted. 8 chose cats and 5 chose dogs. The others chose fish. How many chose fish? => 7
k: len word
dw: All the bars start at the same line. That is what makes a graph fair. You can see the difference between two bars as the part that sticks out.
dx: 5 more kids join the clubs. After that, dance has as many kids as swimming. The others go to chess. How many kids are in chess now? | Dance has 4 and needs 6: that is 2 kids. | 5 − 2 = 3 kids are left. | Chess: 3 + 3 = 6. => 6 kids
ds: Paul says 10 kids voted, because the numbers on the side go up to 10.
df: The numbers on the side only help you read the bars. Add the bars: 9 + 6 + 4 + 3 = 22. So 22 kids voted.
dg: Which two clubs have 9 kids together? => Swim and chess (6 + 3) | Two bars are the same height. What does it tell you? => The two groups have the same number | A picture graph uses one star for each book. Ada read 7 books. How many stars? => 7
# shapes | Shapes and symmetry
b: You can name a shape by its sides and its corners. 5 sides make a pentagon, and 6 sides make a hexagon. All shapes with 4 straight sides are called quadrilaterals.
w: Quadrilateral = A shape with 4 straight sides. | Pentagon = A shape with 5 sides. | Hexagon = A shape with 6 sides. | Angle = The corner where two sides meet. | Line of symmetry = A fold line that makes two matching halves. Some states teach it in grade 2.
r: Count the sides to name the shape. | A closed shape has as many corners as sides. | Squares, rectangles and trapezoids are all quadrilaterals. | A cube has 6 equal square faces. | Fold on a line of symmetry, and both halves match.
c: The sides do not have to be equal. Any closed shape with 5 straight sides is a pentagon.
x: A shape has 6 straight sides, and none of them are the same length. Is it a hexagon? | A hexagon needs 6 straight sides. | The sides can be of any length. => Yes
y: Draw a quadrilateral with no square corners. | It needs 4 straight sides and must be closed. | Tilt the sides, like a square that is pushed over. | Check each corner. None looks like the corner of a book. => One way: a rhombus (a pushed-over square)
o: Do not name a shape by how it looks. Count the sides. A stop sign has 8 sides, so it is not a hexagon.
t: Tri is 3, quad is 4, penta is 5, hexa is 6.
l: You see hexagons in a honeycomb and on some floors.
g: Ask your child to draw "a shape with 5 corners" and then a very different one that also has 5 corners. Both are pentagons.
q: How many corners does a pentagon have? => 5 | Name a quadrilateral. => Square, rectangle, trapezoid, rhombus or another shape with 4 sides | How many faces does a cube have? => 6 | How many lines of symmetry does a circle have: 1, 4 or more than you can count? => More than you can count | How many sides do 2 triangles and 1 hexagon have in all? => 12
k: frac perim
dw: Each side of a closed shape begins at one corner and ends at the next one. Go around once, and there is one corner for each side. That is why the numbers are always the same.
dx: You cut one corner off a square with a straight cut. How many sides does the shape that is left have? | The square had 4 sides. | The cut takes off one corner but leaves a part of each side. | The cut itself is a new side: 4 + 1 = 5. => 5 sides, a pentagon
ds: Sasha says a square is not a quadrilateral, because it is a square.
df: A quadrilateral is any shape with 4 straight sides. A square has 4, so it is both.
dg: I have 1 more side than a quadrilateral. What am I? => A pentagon | How many lines of symmetry does a square have? => 4 | You put 2 equal squares together. How many sides does the new shape have? => 4 (it is a rectangle)
# frac | Halves, thirds and fourths
b: You can cut a shape into 2, 3 or 4 equal parts. We call them halves, thirds and fourths. Equal parts have the same size, but they do not need to have the same shape.
w: Equal parts = Parts of the same size. | Half = One of 2 equal parts. | Third = One of 3 equal parts. | Fourth = One of 4 equal parts, also called a quarter. | Whole = All the parts together.
r: 2 halves, 3 thirds or 4 fourths make one whole. | Equal means the same size. | The more parts, the smaller each part. | You can cut the same shape in more than one way.
c: The three rectangles are the same size. One half is the biggest part, and one fourth is the smallest.
x: A pizza is cut into 3 equal slices. You eat 1. What part did you eat, and what part is left? | There are 3 equal parts, so each part is one third. | You ate 1 of them. 2 are left. => You ate one third, and two thirds are left
y: Two squares are the same size. One is cut from corner to corner into 2 triangles. One is cut down the middle into 2 rectangles. Is a triangle the same size as a rectangle? | Each one is half of its square. | The squares are the same size. | So the halves are the same size, even if they look different. => Yes
o: A shape with 3 parts is not always cut into thirds. The parts must be equal.
t: The name tells how many equal parts: thirds, 3. Fourths, 4.
l: You use thirds and fourths when you follow a recipe.
g: Give your child two paper rectangles of the same size. Ask for fourths in two different ways, and ask how your child knows that the parts are equal.
q: How many thirds make a whole? => 3 | Which is bigger, one third or one fourth of the same pie? => One third | What do we call 1 of 2 equal parts? => A half | 3 of 4 equal parts are blue. What part is NOT blue? => One fourth | You cut each half of a cake into 2 equal parts. What is each part called? => A fourth
k: shapes arrays
dw: When more people share one cake, each piece gets smaller. So one third is more than one fourth, even if 3 is less than 4. The number tells how many pieces, not how big they are.
dx: Two brownies are the same size. Ann eats two fourths of hers. Bo eats one half of his. Who eats more? | Cut a half into two equal parts, and you get two fourths. | So two fourths fill the same space as one half. => They eat the same amount
ds: Theo cuts a circle with two lines that go straight down, side by side. He says he made thirds.
df: The middle part is bigger than the parts at the ends. Thirds must be equal. Cut from the center, like slices of a pie.
dg: How many fourths are in 3 whole pies? => 12 | You drink one third of a glass. How many thirds are left? => 2 | Would you like one half of a small cookie or one fourth of a cookie that is much, much bigger? Why ask first? => The wholes are not the same size, so you cannot compare the parts by name alone
`);
})();
