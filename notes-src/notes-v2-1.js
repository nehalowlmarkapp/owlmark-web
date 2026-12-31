/* ===== Owl Notes: grade 1 math (2026-12-29). Format: notes-v0-k2kit.js. Checked against 1.OA, 1.NBT, 1.MD, 1.G, and the money and fraction skills of states that teach them in grade 1. ===== */
(function(){
if (!window.OWL_NOTE_K2) return;
const { svg, T, B, nl, tbl, dot, rect, frame, blocks, boxes, clock, coins, poly, bars, SUN, SKY, CORAL } = window.OWL_NOTE_K2PIC;
const P = {
 count: nl(95, 105, { step: 1, y: 40, pts: [[99, ''], [100, '']] }),
 pv: svg(100, blocks(0, 4, 6, 96, 12) + T(122, 96, '4 tens', B) + T(184, 96, '6 ones', B)),
 cmp: svg(104, blocks(0, 5, 2, 24, 12) + T(66, 98, '52', B + ' font-size="15"') + T(160, 56, '>', B + ' font-size="30"') + blocks(0, 2, 5, 216, 12) + T(246, 98, '25', B + ' font-size="15"')),
 facts: svg(76, frame(20, 12, 8, 2) + T(160, 40, '+', B + ' font-size="18"') + frame(180, 12, 0, 3) + T(80, 74, '8 and 2 make 10', B) + T(240, 74, '3 more make 13', B)),
 more: tbl(['10 less', 'Number', '10 more'], [['24', '<b>34</b>', '44'], ['57', '<b>67</b>', '77'], ['80', '<b>90</b>', '100']]),
 addsub2: svg(100, blocks(0, 3, 4, 20, 12) + T(56, 97, '34', B) + T(120, 52, '+', B + ' font-size="20"') + blocks(0, 2, 5, 146, 12) + T(180, 97, '25', B) + T(262, 52, '= 59', B + ' font-size="20"')),
 three: svg(66, [6, 5, 4].map((n, i) => rect(50 + i * 80, 8, 50, 30, i === 1 ? SKY : SUN, .5) + T(75 + i * 80, 29, n, B + ' font-size="17"')).join('') + T(115, 29, '+', B + ' font-size="15"') + T(195, 29, '+', B + ' font-size="15"') + '<path d="M75 40 v8 h160 v-8" fill="none"/>' + T(155, 63, '6 + 4 = 10, then 10 + 5 = 15', B)),
 word: svg(84, rect(20, 26, 170, 28) + T(105, 45, '8 in the first part', B) + rect(190, 26, 110, 28, SKY, .4) + T(245, 45, '?', B + ' font-size="15"') + '<path d="M20 20 v-6 h280 v6" fill="none"/>' + T(160, 10, '13 in all', B) + T(160, 76, '8 + ? = 13', B)),
 eq: svg(84, `<line x1="60" y1="52" x2="260" y2="52" stroke-width="3"/><path d="M160 52 l-16 26 h32 z" fill="${SUN}" stroke-width="1.5"/>` + rect(78, 20, 60, 30) + T(108, 40, '5 + 4', B + ' font-size="14"') + rect(182, 20, 60, 30, SKY, .4) + T(212, 40, '9', B + ' font-size="14"')),
 frac: svg(92, `<circle cx="80" cy="42" r="34" fill="none" stroke-width="1.8"/><path d="M80 8 A34 34 0 0 1 80 76 Z" fill="${SUN}" stroke-width="1.5"/>` + T(80, 90, 'one half', B) + rect(200, 10, 64, 64, 'none') + rect(200, 10, 32, 32) + '<path d="M232 10 v64 M200 42 h64"/>' + T(232, 90, 'one fourth (a quarter)', B)),
 time: svg(116, clock(86, 52, 3, 0) + clock(234, 52, 3, 30) + T(86, 112, '3:00', B + ' font-size="13"') + T(234, 112, '3:30 (half past 3)', B + ' font-size="13"')),
 money: svg(76, coins([1, 5, 10, 25])),
 len: svg(72, rect(30, 10, 240, 18) + T(150, 23, 'pencil', B) + [0, 1, 2, 3, 4, 5].map(i => rect(30 + i * 40, 36, 40, 14, SKY, .45) + T(50 + i * 40, 65, i + 1, B)).join('')),
 shapes: svg(98, poly('20,74 100,74 60,14') + '<path d="M60 74 v-10 M20 74" />' + rect(126, 24, 56, 50, SUN, .6) + poly('126,24 146,8 202,8 182,24', SUN, .35) + poly('182,24 202,8 202,58 182,74', SUN, .8) + `<path d="M236 22 v44 a28 9 0 0 0 56 0 v-44" fill="${SUN}" fill-opacity=".6" stroke-width="1.6"/><ellipse cx="264" cy="22" rx="28" ry="9" fill="${SUN}" stroke-width="1.6"/>` + T(60, 92, 'triangle', B) + T(162, 92, 'cube', B) + T(264, 92, 'cylinder', B)),
 data: tbl(['Fruit', 'Tally', 'How many'], [['Apples', '|||| ||', '7'], ['Bananas', '||||', '4'], ['Grapes', '|||| |||', '8']].map(([a, b, c]) => [a, b.replace(/\|\|\|\| /, '<s>||||</s> ').replace(/^\|\|\|\|$/, '||||'), c]))
};
P.data = tbl(['Fruit', 'Tally', 'How many'], [['Apples', '<s>&nbsp;||||&nbsp;</s> ||', '7'], ['Bananas', '||||', '4'], ['Grapes', '<s>&nbsp;||||&nbsp;</s> |||', '8']]);
window.OWL_NOTE_K2('1', 'Math', [['Numbers to 120', ['count', 'pv', 'cmp', 'more']], ['Adding and subtracting', ['facts', 'three', 'addsub2', 'word', 'eq']], ['Time, money and measuring', ['time', 'money', 'len', 'data']], ['Shapes and equal parts', ['shapes', 'frac']]], ['pv', 'facts', 'time', 'shapes'], P, `
# count | Counting to 120 and skip-counting
b: You know how to count to 100. Now go past it. After 100 comes 101, 102, 103, all the way to 120. You can also skip-count by 2s, 5s and 10s.
w: Digit = One of the number signs 0 to 9. | Skip-count = Count by jumps, such as 5, 10, 15. | Count back = Say the numbers down, such as 12, 11, 10. | Pattern = Something that repeats in a way you can guess.
r: After 109 comes 110. After 119 comes 120. | Counting by 10s from 10: the last digit is always 0. | Counting by 5s from 5: the last digit is 5, then 0. | Counting by 2s from 2: 2, 4, 6, 8, 10. | You can start at any number.
c: After 99 comes 100. The next number is 101.
x: Count on from 98. Say five numbers. | Say 99 first. | Next comes 100. | Then 101, 102, 103. => 99, 100, 101, 102, 103
y: What number is missing? 45, 50, 55, ___, 65 | Look at the jumps: 45 to 50 is 5. | 50 to 55 is 5, too. | 55 and 5 more is 60. | Check: 60 and 5 more is 65. => 60
o: Do not write 101 as 1001. There is one hundred, no tens and one more: 101.
t: After 100, the counting starts over: one hundred one, one hundred two.
l: You skip-count by 5s when you read the minutes on a clock.
g: Count together from a number such as 87 and go past 100. Write a few of the numbers down. Writing 104 or 110 correctly is harder than saying it.
q: What comes after 109? => 110 | What comes before 100? => 99 | Count by 10s: 70, 80, 90, ___ => 100 | Count by 2s: 12, 14, 16, ___ => 18 | You count by 5s from 5 to 40. How many numbers do you say? => 8
k: pv more
dw: Our numbers use only ten digits. Each time you run out of ones at 9, you make a new ten. When you run out of tens at 99, you make a new hundred.
dx: Jo has 6 piles of 10 cards and 3 more piles of 5 cards. How many cards does she have? | Count the tens: 10, 20, 30, 40, 50, 60. | Go on by 5s: 65, 70, 75. => 75 cards
ds: Sam counts 108, 109, 200.
df: After 109 comes 110. There are nine ones, so one more makes a new ten, not a new hundred.
dg: Count back from 103. Say four numbers. => 102, 101, 100, 99 | What number is between 118 and 120? => 119 | Count by 10s from 34. What are the next three numbers? => 44, 54, 64
# pv | Place value: tens and ones
b: In a two-digit number, the first digit tells how many tens. The second digit tells how many ones. So 46 is 4 tens and 6 ones.
w: Tens = Groups of 10. | Ones = Single things. | Place = Where a digit sits in a number. | Value = How much a digit is worth.
r: The digit on the left is the tens. | The digit on the right is the ones. | 10 ones make 1 ten. | 10 tens make 100. | A 0 in the ones place means no extra ones.
c: 4 long blocks are 40. 6 small blocks are 6. That makes 46.
x: How many tens and ones are in 73? | The first digit is 7. That is 7 tens. | The second digit is 3. That is 3 ones. => 7 tens and 3 ones
y: Lee has 3 tens and 14 ones. What number is that? | 14 ones are 1 ten and 4 ones. | Now there are 4 tens and 4 ones. => 44
o: The 5 in 52 does not mean 5. It means 5 tens, and that is 50.
t: Tens on the left, ones on the right.
l: You see tens and ones when pencils come in packs of 10.
g: Bundle straws or pasta in tens. Ask your child to show 34, and then ask what the 3 stands for. The answer you want is "3 tens" or "30," not "3."
q: How many tens are in 58? => 5 | What number is 6 tens and 2 ones? => 62 | What is the 9 worth in 91? => 90 | How many ones make 2 tens? => 20 | What number is 2 tens and 17 ones? => 37
k: cmp more addsub2
dw: It would take long to count 46 things one by one. When you pack them in tens, you need to count only 4 packs and 6 more. The place of a digit tells you if it counts packs or single things.
dx: I am a two-digit number. My digits add up to 9. I have 1 more ten than ones. What number am I? | Find digits that add up to 9: 9 and 0, 8 and 1, 7 and 2, 6 and 3, 5 and 4. | The tens digit is 1 more than the ones digit. | 5 is 1 more than 4. => 54
ds: Mina says 38 has 8 tens and 3 ones.
df: Read from the left. The 3 is in the tens place and the 8 is in the ones place. 38 is 3 tens and 8 ones.
dg: What is the greatest number you can make with the digits 2 and 7? => 72 | 50 is 5 tens. It is also 4 tens and how many ones? => 10 | Which has more ones, 29 or 41? => 29
# cmp | Comparing numbers
b: To compare two numbers, look at the tens first. More tens means a greater number. If the tens are the same, look at the ones.
w: Greater than (>) = The first number is more. | Less than (<) = The first number is less. | Equal (=) = The same amount. | Compare = Find out which is more.
r: Look at the tens first. | If the tens are the same, compare the ones. | The open side of > and < points to the greater number. | Read from left to right: 52 > 25 is "52 is greater than 25."
c: 52 has 5 tens. 25 has only 2 tens. So 52 is greater.
x: Which sign goes in the space? 47 ___ 74 | 47 has 4 tens. | 74 has 7 tens. | 4 tens is less than 7 tens. => 47 < 74
y: Put these in order from least to greatest: 63, 36, 60 | The tens are 6, 3 and 6. So 36 is the least. | 63 and 60 both have 6 tens. Look at the ones: 0 is less than 3. => 36, 60, 63
o: Do not look for the biggest digit. In 19 and 21, the 9 is big, but 21 has more tens.
t: Tens talk first. Ones talk only when the tens tie.
l: You compare when you look at two scores and see who is ahead.
g: Turn over two playing cards each to make a two-digit number. The greater number wins. Ask your child to put the digits in the best order.
q: Which is greater, 81 or 18? => 81 | 35 ___ 32. Which sign? => > | 50 ___ 5 tens. Which sign? => = | Name a number between 67 and 70. => 68 or 69 | Which digits can go in the space? 4_ > 47 => 8 or 9
k: pv count
dw: One ten is more than any number of ones from 0 to 9. That is why the tens decide first. Even 9 ones cannot beat one more ten.
dx: Ann has 5 tens and 3 ones. Bo has 4 tens and 15 ones. Who has more? | Ann has 53. | Bo has 40 and 15 more: 55. | The tens are the same (5), and 5 ones is more than 3 ones. => Bo
ds: Raj writes 29 > 31, because 9 is the biggest digit.
df: Compare the tens first. 2 tens is less than 3 tens, so 29 < 31.
dg: What is the least two-digit number? => 10 | Use the digits 4 and 6 to make a number less than 50. => 46 | Is 70 greater than, less than or equal to 6 tens and 10 ones? => Equal
# more | 10 more, 10 less
b: You can find 10 more or 10 less in your head. Only the tens digit changes. The ones digit stays the same.
w: 10 more = Add one ten. | 10 less = Take away one ten. | Tens digit = The digit that counts the tens. | In your head = Without counting one by one.
r: For 10 more, the tens digit goes up by 1. | For 10 less, the tens digit goes down by 1. | The ones digit does not change. | To take away tens, count the tens: 70 − 30 is 7 tens − 3 tens.
c: Read across each row. The ones digit stays the same.
x: What is 10 more than 46? | 46 has 4 tens and 6 ones. | One more ten makes 5 tens. | The ones stay 6. => 56
y: What is 80 − 50? | 80 is 8 tens. 50 is 5 tens. | 8 tens − 5 tens = 3 tens. => 30
o: Be careful not to change the ones. 10 more than 46 is 56, not 47. The number 47 is 1 more.
t: One ten up or one ten down. The ones do not move.
l: You use this when you pay with dimes. One more dime is 10 more cents.
g: Say a number and ask for 10 more and then 10 less. Ask, "How did you know?" You want to hear about tens, not counting on fingers.
q: 10 more than 23 => 33 | 10 less than 95 => 85 | 60 − 20 => 40 | 10 less than 17 => 7 | What number is 10 more than 1 less than 40? => 49
k: pv addsub2
dw: On a chart of numbers with 10 in each row, 10 more is right below and 10 less is right above. You move one whole row, so your place in the row stays the same.
dx: Kim has 65 stamps. She gets 10 more, and then she gives 30 away. How many does she have? | 10 more than 65 is 75. | 7 tens − 3 tens = 4 tens. | The 5 ones stay. => 45 stamps
ds: Ty says 10 less than 40 is 39.
df: 39 is 1 less. For 10 less, take away one ten: 4 tens − 1 ten = 3 tens. That is 30.
dg: What number is 10 less than 100? => 90 | Start at 8. Add 10 three times. Where do you land? => 38 | 90 − ___ = 40 => 50
# facts | Addition and subtraction facts
b: You can add and subtract to 20 with smart steps. Make a ten first, use a double you know, or think of an addition fact to subtract.
w: Sum = The answer when you add. | Difference = The answer when you subtract. | Double = A number plus itself, such as 6 + 6. | Fact family = Facts with the same three numbers.
r: Make a ten: 8 + 5 is 8 + 2 + 3. | Use a double: 6 + 7 is 6 + 6 and 1 more. | You can add in any order. | To find 13 − 8, ask what goes with 8 to make 13. | Count on only when you add 1, 2 or 3.
c: Take 2 from the 5 to fill the ten. Then 10 + 3 = 13.
x: What is 9 + 6? | 9 needs 1 more to make 10. | Take 1 from the 6. Now there are 5 left. | 10 + 5 = 15. => 15
y: What is 14 − 6? | Take away 4 first to get to 10: 14 − 4 = 10. | You need to take away 2 more. | 10 − 2 = 8. | Check: 8 + 6 = 14. => 8
o: When you make a ten, do not add the part you moved two times. 9 + 6 is 10 + 5, not 10 + 6.
t: Friends of 10 come first.
l: You use facts when you add up points in a game.
g: Practice a few facts each day, not a long page. Ask, "How did you get it?" If your child counts on fingers for 8 + 7, show the way to make a ten.
q: 7 + 7 => 14 | 8 + 3 => 11 | 12 − 9 => 3 | 6 + 8 => 14 | 15 − ___ = 7 => 8
k: three eq word
dw: Subtraction is a missing part. In 13 − 8, you know the whole (13) and one part (8). The other part is what you add to 8 to get 13. So one fact can give you four.
dx: Use the numbers 7, 9 and 16. Write all four facts of the family. | Add two ways: 7 + 9 = 16 and 9 + 7 = 16. | Take away one part, and the other is left: 16 − 9 = 7 and 16 − 7 = 9. => 7 + 9 = 16, 9 + 7 = 16, 16 − 9 = 7, 16 − 7 = 9
ds: Ella knows 8 + 8 = 16. She says 8 + 9 = 15.
df: 9 is one more than 8, so the sum is one more than 16. 8 + 9 = 17.
dg: What double is close to 5 + 6? What is the sum? => 5 + 5 (or 6 + 6); the sum is 11 | 20 − 4 => 16 | Two numbers make 12. One is 2 more than the other. What are they? => 5 and 7
# three | Adding three numbers
b: You can add three numbers in any order. Look for two numbers that make 10, or for a double. Add those first.
w: Addend = A number that you add. | Sum = The answer when you add. | Partners of 10 = Two numbers that make 10. | Order = Which number comes first, next and last.
r: Look for partners of 10. | Look for a double. | Add those two first, and then add the last number. | The sum stays the same in any order. | Check by adding in a different order.
c: 6 and 4 make 10. Then add the 5.
x: What is 3 + 8 + 7? | 3 and 7 make 10. | 10 + 8 = 18. => 18
y: Meg picks 5 red, 5 pink and 6 white flowers. How many flowers does she pick? | 5 and 5 is a double. It makes 10. | 10 + 6 = 16. => 16 flowers
o: Be sure to add all three numbers. Cross out each number when you use it.
t: Find ten, then add the friend who is left.
l: You add three numbers when you play a game with three turns.
g: Roll three dice and ask your child to add them. Ask which two were best to add first.
q: 2 + 8 + 5 => 15 | 4 + 4 + 3 => 11 | 9 + 6 + 1 => 16 | 7 + 0 + 7 => 14 | 5 + ___ + 5 = 17 => 7
k: facts word
dw: When you put three piles of blocks together, it does not matter which piles you push together first. The blocks are the same, so the total is the same.
dx: Three numbers add up to 15. Two of them are the same. The other one is 7. What are the two numbers? | Take away the 7: 15 − 7 = 8. | Two equal numbers make 8. | 4 + 4 = 8. => 4 and 4
ds: Finn adds 6 + 3 + 4. He says 6 + 4 = 10, and he stops.
df: He did not use the 3. 10 + 3 = 13.
dg: 1 + 9 + 10 => 20 | Find three different numbers that add up to 6. => 1, 2 and 3 (or 0 with 1 and 5, or 0 with 2 and 4) | 8 + 6 + 2 = 10 + ___ => 6
# addsub2 | Adding and subtracting two-digit numbers
b: Two-digit numbers are made of tens and ones. Add tens to tens and ones to ones. If you get 10 or more ones, make a new ten.
w: Tens = Groups of 10. | Ones = Single things. | Make a ten = Trade 10 ones for 1 ten. | Break apart = Split a number, such as 34 into 30 and 4.
r: Break each number into tens and ones. | Add the ones. Add the tens. | If you have 10 ones or more, trade 10 of them for a ten. | Put the tens and ones back together. | To subtract tens, take away only from the tens.
c: 3 tens and 2 tens make 5 tens. 4 ones and 5 ones make 9 ones.
x: What is 42 + 7? | 42 is 40 and 2. | Add the ones: 2 + 7 = 9. | 40 and 9 is 49. => 49
y: What is 38 + 25? | Tens: 30 + 20 = 50. | Ones: 8 + 5 = 13. | 13 is one ten and 3 ones. | 50 + 13 = 63. => 63
o: Do not add a ten to a one. In 42 + 7, the 7 goes with the 2, not with the 4.
t: Tens with tens. Ones with ones.
l: You add two-digit numbers when you put two sticker books together.
g: Let your child use coins: dimes for tens and pennies for ones. When there are 10 pennies, trade them for a dime. That is just what "make a ten" means.
q: 30 + 40 => 70 | 56 + 3 => 59 | 27 + 20 => 47 | 45 + 8 => 53 | 36 + ___ = 50 => 14
k: pv facts more
dw: You can add in parts because a number is still the same when you break it up. 38 is 30 and 8, and 25 is 20 and 5. All the parts together give the same total.
dx: There are 28 kids on a bus. 14 more get on. The bus has 50 seats. How many seats are empty? | 28 + 14: the tens make 30, and the ones make 12. | 30 + 12 = 42 kids. | From 42 to 50 is 8 more. => 8 seats
ds: Uma adds 29 + 6 and gets 215. She wrote 2 and then 15.
df: 9 + 6 = 15 is one ten and 5 ones. Put that ten with the 2 tens. The answer is 35.
dg: 19 + 19 => 38 | What is the greatest sum you can make? Use each digit once: 1, 2, 3, 4. __ + __ => 73 (41 + 32 or 42 + 31) | 67 − 40 => 27
# word | Word problems
b: A word problem tells a story with numbers. Find out what you know and what is missing. Then draw it and write a number sentence.
w: Known = A number the story gives you. | Unknown = The number you must find. | How many more = The difference between two groups. | Number sentence = A math sentence, such as 8 + 5 = 13.
r: Read the story two times. | Ask, "What do I need to find?" | Draw a bar or a picture. | Write a number sentence with a ? for the unknown. | Check that your answer fits the story.
c: The whole is 13 and one part is 8. The missing part is 5.
x: Omar had some shells. He found 6 more. Now he has 14. How many did he have first? | The start is missing: ? + 6 = 14. | Think 14 − 6 = 8. | Check: 8 + 6 = 14. => 8 shells
y: Ada has 12 beads. That is 5 more than Ben has. How many beads does Ben have? | Ada has more, so Ben has fewer. | 12 − 5 = 7. | Check: 7 and 5 more is 12. => 7 beads
o: Do not look only for the word "more." In the bead story it says "more," but you subtract. Think about who has more.
t: Read it, draw it, write it, check it.
l: You solve word problems when you work out how many days are left until your birthday.
g: Ask your child to tell the story back in their own words before writing any numbers. If the story makes sense, the math will follow.
q: 9 birds sit in a tree. 4 more come. How many birds? => 13 | You have 11 grapes. You eat 5. How many are left? => 6 | 7 red cars and 7 blue cars. How many cars? => 14 | Lin has 15 pens. Max has 9. How many more does Lin have? => 6 | Some kids play. 5 go home, and 8 stay. How many played at first? => 13
k: eq facts three
dw: A story has three numbers: two parts and a whole. If you know two of them, you can always find the third one. You add to find the whole and subtract to find a part.
dx: Sofia has 6 stickers. Dan has 3 more than Sofia. How many stickers do they have together? | First find Dan's stickers: 6 + 3 = 9. | Now put them together: 6 + 9 = 15. => 15 stickers
ds: "Kim has 8 pens. Jo has 3 fewer." Lee says Jo has 11 pens.
df: Fewer means not as many. 8 − 3 = 5, so Jo has 5 pens.
dg: 4 cats, 5 dogs and 6 fish. How many pets? => 15 | There are 16 nuts. 9 are in a bowl and the others are in a bag. How many are in the bag? => 7 | Zed is 7. His sister is 4 years older. How old will his sister be next year? => 12
# eq | Equations and missing numbers
b: The equal sign means "the same as." Both sides must have the same amount, like a seesaw that is level.
w: Equal sign (=) = Is the same as. | Equation = A math sentence with an equal sign. | True = Both sides are the same. | False = The sides are not the same.
r: Find the total of each side. | If both sides match, the equation is true. | A missing number makes the two sides match. | The answer can come first: 9 = 5 + 4. | There can be plus or minus on both sides: 5 + 2 = 6 + 1.
c: 5 + 4 on one side is the same as 9 on the other side.
x: Is this true or false? 7 + 1 = 9 | Add the left side: 7 + 1 = 8. | The right side is 9. | 8 and 9 are not the same. => False
y: What number is missing? 6 + 4 = ___ + 7 | The left side is 10. | So the right side must be 10 as well. | 3 + 7 = 10. => 3
o: The equal sign does not mean "the answer comes next." In 6 + 4 = ___ + 7, do not write 10 in the space.
t: Think of a level seesaw.
l: You use "the same as" when you trade 5 pennies for 1 nickel.
g: Write some number sentences, both right and wrong, and play "True or false?" Put in some with the answer first, such as 8 = 10 − 2.
q: True or false? 5 = 5 => True | 8 = 3 + ___ => 5 | ___ − 4 = 6 => 10 | True or false? 2 + 6 = 6 + 2 => True | 9 + 5 = 10 + ___ => 4
k: facts word
dw: If you do the same thing to both sides of a level seesaw, it stays level. That is why you can move 1 from one number to the other: 9 + 5 is the same as 10 + 4.
dx: Put the numbers 2, 3, 6 and 7 in the spaces so that it is true: ___ + ___ = ___ + ___ | All four numbers make 18, so each side must be 9. | 2 + 7 = 9. | 3 + 6 = 9. => 2 + 7 = 3 + 6
ds: Gus fills in 8 + 2 = 10 + 3.
df: The left side is 10 and the right side is 13. They are not the same. 8 + 2 + 3 = 10 + 3 would be true.
dg: 12 − 2 = 5 + ___ => 5 | True or false? 4 + 4 + 4 = 6 + 6 => True | 14 = 20 − ___ => 6
# time | Telling time
b: A clock has two hands. The short hand tells the hour. The long hand tells the minutes. When the long hand is on 12, it is exactly that hour. When it is on 6, it is half past.
w: Hour hand = The short hand. | Minute hand = The long hand. | O'clock = Exactly on the hour. | Half past = 30 minutes after the hour.
r: Read the short hand first. That is the hour. | Long hand on 12: write :00. | Long hand on 6: write :30. | At half past, the short hand is halfway to the next number.
c: On the left it is 3:00. On the right it is 3:30.
x: The short hand is on 8. The long hand is on 12. What time is it? | The short hand tells the hour: 8. | The long hand is on 12, so it is exactly 8. => 8:00
y: The short hand is between 5 and 6. The long hand is on 6. What time is it? | The short hand has passed 5 but is not at 6 yet. The hour is 5. | The long hand on 6 means 30 minutes. => 5:30
o: At 5:30 the short hand is close to 6, but it is not 6:30. Use the number the short hand has passed.
t: Short hand, short word: hour. Long hand, long word: minutes.
l: You read a clock to know when it is time for lunch or for bed.
g: Ask, "What time is it now?" on the hour and on the half hour, with a clock that has hands. Talk about where the short hand is at half past.
q: Long hand on 12, short hand on 4. What time is it? => 4:00 | Where is the long hand at 7:30? => On the 6 | How do you write half past 9? => 9:30 | What time is one hour after 2:00? => 3:00 | What time is half an hour after 11:30? => 12:00
k: count frac
dw: In one hour, the long hand goes all the way around. The short hand moves only from one number to the next. So when the long hand is halfway around, the short hand is halfway between two numbers.
dx: Soccer starts at 3:30 and lasts one hour. Then you walk home for half an hour. What time do you get home? | One hour after 3:30 is 4:30. | Half an hour after 4:30 is 5:00. => 5:00
ds: Pia sees the short hand on 12 and the long hand on 6. She says it is 12:30.
df: At 12:30 the short hand is halfway between 12 and 1. If it points right at 12 while the long hand is on 6, something is wrong with that clock.
dg: At what time do both hands point to 12? => 12:00 | It is 6:30. What time was it one hour ago? => 5:30 | How many times does the long hand go around from 1:00 to 4:00? => 3
# money | Coins and money
b: Each coin is worth a different number of cents. A penny is 1¢, a nickel is 5¢, a dime is 10¢ and a quarter is 25¢.
w: Cent (¢) = The smallest amount of money. | Penny = 1 cent. | Nickel = 5 cents. | Dime = 10 cents. | Quarter = 25 cents.
r: Start with the coins that are worth the most. | Count dimes by 10s. | Count nickels by 5s. | Count pennies by 1s. | Keep going from the last number you said.
c: A dime is the smallest coin, but it is worth more than a nickel.
x: You have 2 dimes and 3 pennies. How much money is that? | Count the dimes: 10, 20. | Go on with the pennies: 21, 22, 23. => 23¢
y: You have 1 quarter, 1 dime and 2 nickels. How much money is that? | Start with the quarter: 25. | Add the dime: 35. | Add the nickels: 40, 45. => 45¢
o: More coins does not always mean more money. 1 dime is worth more than 7 pennies.
t: Biggest value first, then count on.
l: You use coins when you save in a piggy bank or buy a treat.
g: Give your child a small pile of real coins to sort and count. Then ask for the same amount in a different way.
q: How much is a nickel worth? => 5¢ | 4 dimes => 40¢ | 1 dime and 1 nickel => 15¢ | Which is worth more, 1 quarter or 2 dimes? => 1 quarter | You have 3 coins that make 16¢. What are they? => 1 dime, 1 nickel and 1 penny
k: count pv
dw: Coins are like short names for a number of pennies. A dime stands for 10 pennies, so you do not have to carry all of them. Trading coins does not change how much money you have.
dx: A pencil costs 30¢. Show two ways to pay for it with dimes and nickels. | 3 dimes: 10, 20, 30. | Trade 1 dime for 2 nickels. | 2 dimes and 2 nickels: 10, 20, 25, 30. => 3 dimes, or 2 dimes and 2 nickels
ds: Ari counts 1 dime and 2 nickels like this: 10, 20, 30.
df: Nickels count by 5s. Say 10, 15, 20. It is 20¢.
dg: How many nickels make a quarter? => 5 | You have 2 quarters. How much is that? => 50¢ | A sticker costs 12¢. You pay with 2 dimes. How much do you get back? => 8¢
# len | Measuring length
b: To measure how long something is, put units of the same size next to it. Count the units. A paper clip or a cube can be a unit.
w: Length = How long something is from end to end. | Unit = The thing you measure with, such as a paper clip. | Gap = An empty space between units. | Overlap = When one unit lies on top of another.
r: Use units that are all the same size. | Start at one end. | Leave no gaps and no overlaps. | Count the units. | Say the number and the unit: "6 clips long."
c: The pencil is 6 units long.
x: A ribbon is as long as 7 cubes. A string is as long as 4 cubes. How much longer is the ribbon? | Compare 7 and 4. | 7 − 4 = 3. => 3 cubes longer
y: A leash is longer than a rope. The rope is longer than a belt. Which is the shortest? | The leash is longer than the rope. | The belt is shorter than the rope. | So the belt is shorter than both. => The belt
o: Do not leave gaps. If there are spaces between the clips, your number will be too small.
t: Same size, end to end, no gaps.
l: You measure when you want to know if a book fits on a shelf.
g: Let your child measure the table with spoons and then with paper clips. Ask why the numbers are not the same.
q: A pen is 8 clips long. A crayon is 5 clips long. How much longer is the pen? => 3 clips | Can you mix big and small units? => No | A is longer than B. B is longer than C. Which is longest? => A | A book is 9 cubes long. You add 2 more books in a line. How long is the line? => 27 cubes | You measure a desk with short clips and then with long clips. Which number is greater? => The number of short clips
k: data cmp
dw: A longer unit covers more, so you need fewer of them. That is why you must say the unit. "It is 6 long" does not tell anyone how long it is.
dx: A shoe is 10 small cubes long. 2 small cubes are as long as 1 big block. How many big blocks long is the shoe? | Make pairs of small cubes: 2, 4, 6, 8, 10. | That is 5 pairs. | Each pair is as long as 1 block. => 5 blocks
ds: Tess puts 4 clips next to her toy, but the clips lie on top of each other. She says the toy is 4 clips long.
df: The clips overlap, so she used too many. Put them end to end and count again. The toy is less than 4 clips long.
dg: Put in order from shortest: 12 cubes, 9 cubes, 15 cubes => 9, 12, 15 cubes | Two toy trains are 6 cubes and 8 cubes long. How long are they end to end? => 14 cubes | Tom's string reaches past the door, but not past the window. Which is wider, the door or the window? => The window
# data | Graphs and data
b: Tally marks and graphs help you keep track of what you count. Then you can answer questions, such as "Which one has the most?" and "How many more?"
w: Data = Facts you collect, such as votes. | Tally mark = One line for one thing. The fifth line crosses the other four. | Graph = A picture that shows data. | Total = All of them together.
r: Make one mark for each thing. | Cross every fifth mark, and count by 5s. | To find "how many more," subtract. | To find "how many in all," add.
c: Count the crossed marks as 5. Apples have 5 and 2 more. That is 7.
x: Look at the table. How many more kids chose grapes than bananas? | Grapes: 8. Bananas: 4. | 8 − 4 = 4. => 4 more kids
y: Look at the table. How many kids chose a fruit in all? | Add 7 + 4 + 8. | 7 + 4 = 11. | 11 + 8 = 19. => 19 kids
o: "How many more" is not the biggest number. It asks for the difference between two groups.
t: One mark, one vote.
l: You can use tallies to keep score or to vote for a movie.
g: Ask people in your home to vote for a dinner or a game. Let your child make the tally chart and tell you two things it shows.
q: What number do two crossed groups and 1 more mark show? => 11 | 6 dogs, 9 cats. How many more cats? => 3 | 3 red, 5 blue and 2 green. How many in all? => 10 | Which group has the least: 7, 4 or 8? => 4 | 15 kids voted. 6 chose art and 5 chose music. The others chose gym. How many chose gym? => 4
k: word len
dw: Tally marks come in groups of five because your eyes can see "five" at once. It is much faster to count 5, 10, 15 than to count each line.
dx: In the fruit table, how many more kids must choose bananas so that bananas have as many as grapes and apples have the least? | Grapes have 8, so bananas need 8. | Bananas have 4 now. 8 − 4 = 4. | Then apples have 7, and that is the least. => 4 kids
ds: Hana sees 8 for grapes and 7 for apples. She says there are 15 more grapes.
df: "How many more" means subtract. 8 − 7 = 1, so there is 1 more.
dg: How do you show 12 with tally marks? => Two groups of 5 and 2 more marks | 2 kids change from apples to bananas. How many have bananas now? => 6 | A graph shows 5 cats and 5 dogs. What can you say? => There are the same number of cats and dogs
# shapes | Shapes
b: What makes a triangle a triangle? It is closed, and it has 3 straight sides. Color and size do not matter. You can also put shapes together to make new ones.
w: Closed = No opening in the outline. | Side = A straight edge of a flat shape. | Corner = The point where sides meet. | Face = A flat side of a solid shape. | Trapezoid = A shape with 4 sides, such as the red block in many block sets.
r: Triangle: 3 sides and 3 corners. | Rectangle: 4 sides and 4 square corners. A square has 4 equal sides, too. | Cube: 6 faces that are all squares. | Cylinder: 2 flat circles and a round side. | Cone: 1 flat circle and a point.
c: A triangle is flat. A cube and a cylinder are solid shapes.
x: Is a shape with 3 sides and an open corner a triangle? | A triangle has 3 sides. This one does, too. | A triangle must be closed. This shape has an opening. => No
y: You put two cubes side by side. What solid shape do you make? | The two cubes touch, face to face. | The new shape is longer than a cube, and its faces are flat. => A rectangular prism (a box)
o: "Big," "red" and "upside down" do not tell what shape it is. Count sides and corners.
t: Ask: Is it closed? How many sides? How many corners?
l: Boxes, cans, balls and party hats are solid shapes you can find at home.
g: Give your child one rule, such as "4 sides," and look for shapes that fit it. Then ask which things about the shape could change without changing its name.
q: How many faces does a cube have? => 6 | What solid is a party hat? => A cone | How many corners does a rectangle have? => 4 | Two equal triangles can make what shape? => A square, a rectangle or a bigger triangle | How many small squares do you need to make a bigger square, if one is not enough? => 4
k: frac len
dw: A rule for a shape names only what must be true. A square follows the rule for rectangles: 4 sides and 4 square corners. So every square is a rectangle, but not every rectangle is a square.
dx: A trapezoid is made of 3 equal triangles in a row. How many of those triangles do you need for 2 trapezoids? What shape do the 2 trapezoids make if their long sides touch? | One trapezoid needs 3 triangles. | 3 + 3 = 6 triangles. | The new shape has 6 equal sides. => You need 6 triangles. The 2 trapezoids make a hexagon.
ds: Cole says a long, thin shape with 3 sides is not a triangle, because triangles have to look like a roof.
df: The rule is 3 straight sides and closed. A long, thin one fits the rule, so it is a triangle.
dg: Which solids can roll: cube, ball, cylinder? => Ball and cylinder | A shape has 4 equal sides and 4 square corners. Give it two names. => Square and rectangle | How many corners do 2 triangles and 1 square have in all? => 10
# frac | Halves and fourths
b: You can cut a shape into equal parts. Two equal parts are halves. Four equal parts are fourths, and we also call them quarters.
w: Equal parts = Parts that are the same size. | Half = One of two equal parts. | Fourth (quarter) = One of four equal parts. | Whole = All of the shape.
r: The parts must be the same size. | 2 halves make a whole. | 4 fourths make a whole. | More parts means smaller parts.
c: The circle is cut into 2 equal parts. The square is cut into 4 equal parts.
x: A sandwich is cut into 2 parts. One part is much bigger. Are they halves? | Halves are two parts of the same size. | These parts are not the same size. => No
y: Two pizzas are the same size. One is cut into halves and one into fourths. Which piece is bigger? | Halves: only 2 people share, so each piece is big. | Fourths: 4 people share, so each piece is smaller. => One half
o: Four is more than two, but one fourth is smaller than one half. More pieces means each piece is smaller.
t: Fair shares are equal shares.
l: You use halves when you share a cookie with a friend.
g: Let your child cut toast into halves and then into fourths. Ask, "Would you like a half or a fourth? Why?"
q: How many halves make a whole? => 2 | What is another name for a fourth? => A quarter | You cut a pie into 4 equal parts and eat 1. How many fourths are left? => 3 | Which is smaller, a half or a quarter of the same cake? => A quarter | How many fourths are the same as one half? => 2
k: shapes time
dw: If you cut each half into two equal parts, you get fourths. So two fourths fill the same space as one half. The cake did not grow. It only has more cuts.
dx: 4 friends share 2 sandwiches so that each gets the same amount. How much does each friend get? | Cut each sandwich into halves. | 2 sandwiches make 4 halves. | Each friend gets one. => One half of a sandwich
ds: Bea folds a paper into 4 parts of different sizes. She colors one part and says it is a fourth.
df: Fourths must be equal. Fold the paper in half, and then in half again.
dg: Can the two halves of a square be triangles? => Yes, if you cut from corner to corner | You eat 2 fourths of a pizza. How much is left? => 2 fourths (one half) | How many quarters are in 2 whole oranges? => 8
`);
})();
