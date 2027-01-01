/* ===== Owl Notes: the "Think harder" page, grade 3 math (2026-12-29) =====
   Same plan as notes-u5-deep.js. Short sentences, about 16 words at most. All wording and numbers are Owlmark's own, and every answer
   was worked out a second time. */
(function(){
const D = (k, o) => window.OWL_NOTE_DEEP('3', k, o);
D('mult', { why: '4 × 6 is a short way to say 6 + 6 + 6 + 6. If you turn the array on its side, you see 6 groups of 4. Nothing was added, so 4 × 6 and 6 × 4 are the same amount.',
  q: 'A shop has 6 shelves with 8 jars on each shelf. 9 jars break. Then a truck brings 5 boxes with 4 jars in each box. How many jars are there now?',
  steps: ['Jars at the start: 6 × 8 = 48.', 'Take away the broken jars: 48 − 9 = 39.', 'Jars from the truck: 5 × 4 = 20.', 'Add them: 39 + 20 = 59.'], a: '59 jars',
  said: 'Abe says, "There are 7 bags with 3 apples in each bag. That is 7 + 3 = 10 apples."', fix: 'Abe added the bags to the apples. There are 7 groups of 3, so multiply: 7 × 3 = 21 apples.',
  go: [['You know that 8 × 7 = 56. What is 9 × 7?', '63 (one more 7)'], ['What number is missing? 4 × ▢ = 6 × 6', '9'], ['24 chairs are in equal rows. There are more than 3 rows and fewer than 8 rows. How many rows could there be?', '4 or 6']] });
D('div', { why: 'Dividing is multiplying backward. 5 × 7 = 35 tells you that 35 has 5 groups of 7. So 35 ÷ 7 must be 5. If you know the multiplication fact, you already know the division fact.',
  q: 'Mom bakes 40 cookies. She keeps 4 for herself. She puts the rest on plates, with 6 on each plate. Then she gives away 2 plates. How many plates are left?',
  steps: ['Take away the ones she keeps: 40 − 4 = 36.', 'Put them on plates: 36 ÷ 6 = 6 plates.', 'Give away 2 plates: 6 − 2 = 4.', 'Check: 6 plates of 6 is 36, and 36 + 4 = 40. ✓'], a: '4 plates',
  said: 'Bea says 0 ÷ 5 cannot be done, because there is nothing to share.', fix: 'You can share nothing. Each of the 5 friends gets 0, so 0 ÷ 5 = 0. What you cannot do is divide BY 0.',
  go: [['What number is missing? ▢ ÷ 8 = 7', '56'], ['45 kids make teams of 9. Each team needs 2 balls. How many balls?', '10'], ['Which is greater, 48 ÷ 6 or 63 ÷ 9?', '48 ÷ 6 (8 is more than 7)']] });
D('facts', { why: 'You do not need to remember every fact by itself. Hard facts are made from easy ones. 7 × 8 is five 8s and two more 8s. You know 5 × 8 = 40 and 2 × 8 = 16, so it is 56.',
  q: 'Cal forgot 9 × 6. Show two different ways to find it with facts that are easier.',
  steps: ['Way 1: Use 10. 10 × 6 = 60. That is one 6 too many, so 60 − 6 = 54.', 'Way 2: Use 5 and 4. 5 × 6 = 30 and 4 × 6 = 24.', '30 + 24 = 54.', 'Both ways give 54, so you can be sure.'], a: '54',
  said: 'Deb finds 6 × 7 like this: "6 × 6 = 36, and 1 more is 37."', fix: '6 × 7 has one more GROUP of 6, not just 1 more. So it is 36 + 6 = 42.',
  go: [['How can 4 × 7 help you find 8 × 7?', 'Double it: 28 + 28 = 56'], ['Two numbers multiply to 36 and add up to 13. What are they?', '4 and 9'], ['Which fact is not equal to 24: 3 × 8, 4 × 6, 5 × 5 or 2 × 12?', '5 × 5 (it is 25)']] });
D('props', { why: 'You can multiply in any order because the groups do not change the total. You can also cut one array into two smaller arrays. The two parts together have the same number of squares as before.',
  q: 'Find 2 × 7 × 5 in your head. Then use the answer to find 2 × 7 × 6.',
  steps: ['Look for a pair that makes 10: 2 × 5 = 10.', 'Then 10 × 7 = 70.', '2 × 7 × 6 has one more group of 2 × 7, and that is 14.', '70 + 14 = 84.'], a: '2 × 7 × 5 = 70 and 2 × 7 × 6 = 84',
  said: 'Eli says that 12 ÷ 4 is the same as 4 ÷ 12, because you can change the order.', fix: 'You can change the order when you add or multiply. You cannot when you subtract or divide. 12 ÷ 4 = 3, but 4 ÷ 12 is less than 1.',
  go: [['What number is missing? 7 × 9 = (7 × 5) + (7 × ▢)', '4'], ['Which is easier to do first in 4 × 9 × 5, and what is the answer?', '4 × 5 = 20, and then 20 × 9 = 180'], ['True or false: 8 × 6 = (8 × 3) + (8 × 3)', 'True. Both are 48.']] });
D('x10', { why: '40 is 4 tens. So 3 × 40 is 3 groups of 4 tens. That is 12 tens, and 12 tens is 120. You multiply the tens the same way you multiply ones.',
  q: 'A school has 7 classes with 20 kids in each class. Another school has 4 classes with 30 kids in each class. Which school has more kids, and how many more?',
  steps: ['First school: 7 × 20 is 7 × 2 tens = 14 tens = 140.', 'Second school: 4 × 30 is 4 × 3 tens = 12 tens = 120.', 'Compare: 140 − 120 = 20.', 'The first school has 20 more kids.'], a: 'The first school, by 20',
  said: 'Fay says 5 × 80 = 40, because 5 × 8 = 40.', fix: '80 is 8 tens, so the answer is 40 tens, not 40 ones. 40 tens is 400.',
  go: [['What number is missing? ▢ × 60 = 420', '7'], ['How many 50s make 300?', '6'], ['4 × 90 = 6 × ▢. What is the missing number?', '60']] });
D('multi', { why: 'A story with two steps hides a number. You need the hidden number before you can answer. Ask yourself, "What do I need to know first?"',
  q: 'Gus has $50. He buys 4 books for $6 each. He buys a game with half of the money that is left. How much does the game cost?',
  steps: ['Find the cost of the books: 4 × 6 = 24 dollars.', 'Find what is left: 50 − 24 = 26 dollars.', 'Half of 26 is 13.', 'Check: 24 + 13 + 13 = 50. ✓'], a: '$13',
  said: 'Hana reads, "There are 5 vans with 7 kids in each. 3 kids are sick and stay home." She writes 5 × 7 × 3.', fix: 'The 3 kids go away, so subtract them. 5 × 7 = 35, and 35 − 3 = 32 kids.',
  go: [['Ian has 18 cards. Jo has 3 times as many. How many do they have together?', '72'], ['A rope is 60 feet long. You cut off 4 pieces of 9 feet. How much is left?', '24 feet'], ['Kay saves $8 a week. After how many weeks does she have $50 or more?', '7 weeks ($56)']] });
D('pv', { why: 'We only have ten digits, 0 to 9. When you have ten of something, you trade it for one of the next size. Ten tens make a hundred, and ten hundreds make a thousand.',
  q: 'Write 2 thousands, 13 hundreds, 4 tens and 16 ones as one number.',
  steps: ['13 hundreds is 1 thousand and 3 hundreds. Now there are 3 thousands and 3 hundreds.', '16 ones is 1 ten and 6 ones. Now there are 5 tens and 6 ones.', 'Put them together: 3,000 + 300 + 50 + 6.', 'The number is 3,356.'], a: '3,356',
  said: 'Lou says that 4,082 has 8 tens in it, and no more.', fix: '8 is the digit in the tens place. But the thousands are made of tens too. 4,082 has 408 tens.',
  go: [['How many hundreds are in 5,600?', '56'], ['Use 3, 0, 9 and 6 once each. What is the least four-digit number?', '3,069'], ['What number is 1,000 less than 10,000 and 10 more?', '9,010']] });
D('round', { why: 'When you round, you ask which ten or hundred is the closest. 5 is just in the middle. Everyone agrees to round up from the middle, so that we all get the same answer.',
  q: 'I am a number between 340 and 360. I round to 300 to the nearest hundred. I round to 350 to the nearest ten. I am odd. Which numbers could I be?',
  steps: ['To round to 300, I must be less than 350.', 'To round to 350 to the nearest ten, I must be 345 or more.', 'So I could be 345, 346, 347, 348 or 349.', 'I am odd, so take away 346 and 348.'], a: '345, 347 or 349',
  said: 'Meg rounds 638 to the nearest hundred and gets 700, because 8 is more than 5.', fix: 'For the nearest hundred, look at the tens digit, not at the ones. The tens digit is 3, so 638 rounds down to 600.',
  go: [['What is the greatest whole number that rounds to 80 to the nearest ten?', '84'], ['Round 996 to the nearest ten.', '1,000'], ['A number rounds to 500 and also to 450. To which places was it rounded?', '500 is to the nearest hundred, and 450 is to the nearest ten']] });
D('addsub', { why: 'When you have more than 9 ones, ten of them make a new ten. When you do not have enough ones to take away, you open a ten and get 10 ones. The number stays the same. You only trade.',
  q: 'A zoo has 700 tickets. It sells 268 in the morning and 157 in the afternoon. It needs to save 50 tickets for a school. How many more tickets can it sell?',
  steps: ['Tickets sold: 268 + 157 = 425.', 'Tickets left: 700 − 425 = 275.', 'Save 50 for the school: 275 − 50 = 225.', 'Check: 425 + 50 + 225 = 700. ✓'], a: '225 tickets',
  said: 'Nat finds 503 − 126 and gets 423.', fix: 'Nat took the small digit from the big digit in each place. You must open a hundred: 503 is 4 hundreds, 9 tens and 13 ones. So 503 − 126 = 377.',
  go: [['What digit goes in the box? 4▢7 + 285 = 752', '6'], ['▢ − 348 = 275. What is the missing number?', '623'], ['Use 2, 4, 5, 6, 7 and 9 once each. Make two 3-digit numbers with the greatest sum.', 'One way: 964 + 752 = 1,716']] });
D('est', { why: 'An estimate is a quick, close answer. It tells you if your exact answer makes sense. It also tells you if you have enough, when you do not need to know exactly.',
  q: 'Pat needs 900 stickers. She has 287 stars, 312 hearts and 198 moons. Estimate, and then decide if she has enough.',
  steps: ['Round each to the nearest hundred: 300, 300 and 200.', 'Add: 300 + 300 + 200 = 800.', '800 is a lot less than 900, so she does not have enough.', 'Check: 287 + 312 + 198 = 797. ✓'], a: 'No, she has about 800',
  said: 'Quin adds 412 + 389 and gets 701. He says it is right, because it is a big number.', fix: 'Estimate: 400 + 400 = 800. 701 is not close to 800, so look again. He forgot a new hundred. The answer is 801.',
  go: [['Is 603 − 298 closer to 300 or 400?', '300 (it is 305)'], ['About how much more is 879 than 412, to the nearest hundred?', 'About 500'], ['Both numbers are rounded UP before you add. Is the estimate more or less than the real sum?', 'More']] });
D('unit', { why: 'The bottom number tells how many equal parts make a whole. More parts means that each part must be smaller. That is why 1⁄8 is less than 1⁄3, even though 8 is more than 3.',
  q: 'A ribbon is cut into 6 equal parts. Rae uses 1 part for a bow and 3 parts for a gift. What fraction of the ribbon is left? Is that more or less than what she used?',
  steps: ['Each part is 1⁄6 of the ribbon.', 'She used 1 + 3 = 4 parts, or 4⁄6.', '6 − 4 = 2 parts are left, or 2⁄6.', '2 parts is less than 4 parts, so less is left than she used.'], a: '2⁄6 of the ribbon is left. She used 4⁄6, so less is left than she used.',
  said: 'Sam cuts a square into 4 parts that are not the same size. He says that each part is 1⁄4.', fix: 'The parts must have the same size. If one part is larger, it is more than 1⁄4 of the square.',
  go: [['How many 1⁄8s are in a whole pizza?', '8'], ['Which is the largest: 1⁄6, 1⁄2, 1⁄4 or 1⁄8?', '1⁄2'], ['3 friends each eat 1⁄8 of a pie. What fraction is left?', '5⁄8']] });
D('equal', { why: 'Two parts can have different shapes and still have the same area. If you can cut one part and move the pieces to cover the other, they are equal.',
  q: 'A rectangle has an area of 24 squares. You cut it into 4 equal parts. Then you cut one of those parts in half. What is the area of the smallest piece?',
  steps: ['Each of the 4 equal parts is 24 ÷ 4 = 6 squares.', 'Cut one part in half: 6 ÷ 2 = 3 squares.', 'The smallest piece has an area of 3 squares.', 'It is 1⁄8 of the rectangle, because 8 × 3 = 24.'], a: '3 squares, or 1⁄8 of the rectangle',
  said: 'Tia cuts a square into 4 triangles. Ty cuts the same size square into 4 strips. Tia says, "My fourths are bigger, because triangles are wide."', fix: 'Both squares are the same size, and both have 4 equal parts. Each part is 1⁄4 of the same square, so they are equal.',
  go: [['A shape has 6 equal parts. The area of 1 part is 5 squares. What is the area of the shape?', '30 squares'], ['A circle is cut into 8 equal parts. How many parts make half?', '4'], ['3 equal parts of a garden cover 21 square feet. What is the area of 1 part?', '7 square feet']] });
D('nline', { why: 'A fraction is a number, so it has its own place on the line. The bottom number tells how many equal jumps get you from 0 to 1. The top number tells how many jumps you take.',
  q: 'A number line goes from 0 to 2. Each whole is cut into 4 equal parts. Point A is at the 3rd mark after 0. Point B is 4 marks after A. What number is at B?',
  steps: ['Each mark is 1⁄4.', 'Point A is at 3⁄4.', 'Go 4 more marks: 3 + 4 = 7 marks.', 'B is at 7⁄4. That is past 1, because 1 is 4⁄4.'], a: '7⁄4',
  said: 'Uma counts the marks from 0 to 1, with 0 and 1 too. She counts 5 marks and says, "These are fifths."', fix: 'Count the spaces, not the marks. 5 marks make 4 spaces, so the parts are fourths.',
  go: [['Which fraction is halfway between 0 and 1⁄2?', '1⁄4'], ['How many jumps of 1⁄3 take you from 0 to 3?', '9'], ['Is 5⁄6 closer to 1⁄2 or to 1?', '1 (it is 1⁄6 away)']] });
D('equiv', { why: 'If you cut every part of a pizza in half, you have two times as many parts. But you did not get any more pizza. So 1⁄2 and 2⁄4 are the same amount.',
  q: 'Vic ate 2⁄3 of a small pizza. Wes ate 4⁄6 of a pizza of the same size. Xia ate 5⁄8 of a pizza of the same size. Which two ate the same amount?',
  steps: ['Cut each third in half. 2⁄3 becomes 4⁄6.', 'So Vic and Wes ate the same amount.', 'For Xia, look at what is left. She left 3⁄8. The others left 1⁄3.', '3⁄8 is not the same as 1⁄3, because 3⁄9 is 1⁄3. So Xia ate a different amount.'], a: 'Vic and Wes',
  said: 'Yan says, "1⁄2 = 2⁄3, because I added 1 to the top and 1 to the bottom."', fix: 'Adding the same number changes the amount. You must multiply the top and the bottom by the same number: 1⁄2 = 2⁄4 = 3⁄6.',
  go: [['What number is missing? 3⁄4 = ▢⁄8', '6'], ['How many sixths are equal to 1⁄3?', '2'], ['Which one is not equal to 1⁄2: 3⁄6, 4⁄8, 2⁄6 or 2⁄4?', '2⁄6']] });
D('cmpf', { why: 'If the parts are the same size, more parts is more. If you have the same number of parts, bigger parts is more. So look first at what is the same.',
  q: 'Put these in order from least to greatest: 3⁄8, 3⁄4, 1⁄8, 7⁄8.',
  steps: ['Three of them are eighths. 1⁄8 is less than 3⁄8, and 3⁄8 is less than 7⁄8.', 'Now find a place for 3⁄4. Fourths are bigger than eighths, so 3⁄4 is more than 3⁄8.', '3⁄4 is 1⁄4 away from a whole. 7⁄8 is only 1⁄8 away.', 'So 7⁄8 is the greatest.'], a: '1⁄8, 3⁄8, 3⁄4, 7⁄8',
  said: 'Zed says that 2⁄6 is more than 2⁄3, because 6 is more than 3.', fix: 'Both have 2 parts. Thirds are bigger than sixths, because the whole is cut into fewer parts. So 2⁄3 is more.',
  go: [['What whole number can go in the box? 2⁄6 < ▢⁄6 < 4⁄6', '3'], ['Is 5⁄8 more or less than a half? How do you know?', 'More, because half is 4⁄8'], ['Amy ate 3⁄4 of her cookie and Bo ate 3⁄4 of his. Bo ate more. How?', 'His cookie was bigger']] });
D('whole', { why: 'A fraction bar can mean "shared into." 8⁄4 means that you have 8 fourths. Every 4 fourths make a whole, so 8 fourths make 2 wholes.',
  q: 'A baker cuts pies into sixths. She has 3 whole pies and sells 13 pieces. How many pieces are left? How many whole pies is that, and how many more sixths?',
  steps: ['3 pies make 3 × 6 = 18 pieces, or 18⁄6.', 'Take away what she sold: 18 − 13 = 5 pieces.', '5 pieces is 5⁄6 of a pie.', 'That is less than 6⁄6, so there is no whole pie left.'], a: '5 pieces are left. That is 0 whole pies and 5 sixths of a pie.',
  said: 'Cy says that 4⁄1 is 1⁄4.', fix: '4⁄1 means 4 wholes, because each part is a whole thing. It is 4. The fraction 1⁄4 is a small part of one whole.',
  go: [['Write 4 as a fraction with 3 on the bottom.', '12⁄3'], ['Which is greater, 9⁄3 or 8⁄2?', '8⁄2 (4 is more than 3)'], ['How many halves are in 5 apples?', '10']] });
D('area', { why: 'Area is how many squares cover a shape. A rectangle has rows of squares, and each row is the same. So you can multiply the rows by the squares in each row.',
  q: 'A yard is 9 feet by 7 feet. A sandbox that is 4 feet by 3 feet is in the yard. The rest is grass. What is the area of the grass?',
  steps: ['Area of the yard: 9 × 7 = 63 square feet.', 'Area of the sandbox: 4 × 3 = 12 square feet.', 'Take the sandbox away: 63 − 12 = 51.', 'The grass covers 51 square feet.'], a: '51 square feet',
  said: 'Dot finds the area of a 6 by 5 rectangle: 6 + 5 + 6 + 5 = 22.', fix: 'Dot found the distance around it. That is the perimeter. The area is 6 × 5 = 30 square units.',
  go: [['A rectangle has an area of 42 square inches. One side is 6 inches. How long is the other side?', '7 inches'], ['An L shape is made from a 5 by 2 rectangle and a 3 by 3 square. What is its area?', '19 square units'], ['How many different rectangles with whole number sides have an area of 12?', '3 (1 × 12, 2 × 6 and 3 × 4)']] });
D('perim', { why: 'Perimeter is a length. It is the walk around the outside. Two shapes can have the same walk around but hold different amounts inside.',
  q: 'Ed has 24 feet of fence for a garden with 4 sides and square corners. He wants it 8 feet long. How wide will it be? What if he makes a square?',
  steps: ['Two sides are 8 feet: 8 + 8 = 16 feet.', '24 − 16 = 8 feet are left for the other two sides.', 'Each one is 8 ÷ 2 = 4 feet, so it is 4 feet wide.', 'For a square, share the fence by 4: 24 ÷ 4 = 6 feet on each side.'], a: 'If the garden is 8 feet long, it will be 4 feet wide. If Ed makes a square instead, each side will be 6 feet.',
  said: 'Fay sees a rectangle with 7 and 3 on two of its sides. She says that the perimeter is 10.', fix: 'A rectangle has 4 sides. Two are 7, and two are 3. So it is 7 + 3 + 7 + 3 = 20.',
  go: [['A triangle has three equal sides and a perimeter of 27 cm. How long is each side?', '9 cm'], ['Which has the larger area: a 5 by 5 square or an 8 by 2 rectangle?', 'The square (25 is more than 16). Both have a perimeter of 20.'], ['Two 3-inch squares are put side by side. What is the perimeter of the new shape?', '18 inches']] });
D('time', { why: 'An hour has 60 minutes, not 100. So you cannot always subtract times like other numbers. It is easier to jump to the next hour, and then jump again.',
  q: 'Gil has practice from 4:35 to 6:10. The first 25 minutes are for running. How many minutes are left for the game?',
  steps: ['Jump from 4:35 to 5:00. That is 25 minutes.', 'Jump from 5:00 to 6:00 is 60 minutes, and to 6:10 is 10 more.', 'All of practice: 25 + 60 + 10 = 95 minutes.', 'Take away the running: 95 − 25 = 70 minutes.'], a: '70 minutes',
  said: 'Hal says that from 2:50 to 3:10 is 60 minutes, because 310 − 250 = 60.', fix: 'Times are not regular numbers. From 2:50 to 3:00 is 10 minutes, and to 3:10 is 10 more. That is 20 minutes.',
  go: [['A cake must bake for 45 minutes and be done at 5:15. When should it go in?', '4:30'], ['A movie starts at 1:40 and is 1 hour 35 minutes long. When does it end?', '3:15'], ['Ivy reads for 20 minutes each day, Monday to Friday. How long is that in hours and minutes?', '1 hour 40 minutes']] });
D('liquid', { why: 'A liter is a large unit, and a milliliter is a tiny one. There are 1,000 milliliters in 1 liter. You pick the unit so that the number is easy to use.',
  q: 'A tank holds 40 liters. It has 12 liters in it. Jo pours in 3 buckets that hold 6 liters each. How many more liters will fill the tank?',
  steps: ['Jo pours in 3 × 6 = 18 liters.', 'Now the tank has 12 + 18 = 30 liters.', 'The tank holds 40, so 40 − 30 = 10.', '10 more liters will fill it.'], a: '10 liters',
  said: 'Kim says, "A bathtub holds 200 milliliters."', fix: '200 milliliters is only a small glass of water. A bathtub holds about 200 LITERS.',
  go: [['4 cups hold the same amount. Together they hold 800 milliliters. How much does 1 cup hold?', '200 milliliters'], ['A jug has 9 liters. 2 liters are used each day. After how many days is there 1 liter left?', '4'], ['Which is more, 1 liter or 900 milliliters?', '1 liter']] });
D('mass', { why: 'Mass tells how much matter is in a thing. A big thing can have a small mass. A beach ball is bigger than a brick, but the brick has more mass.',
  q: 'A box of 5 oranges has a mass of 950 grams. The empty box has a mass of 200 grams. All of the oranges are the same. What is the mass of 1 orange?',
  steps: ['Take away the box: 950 − 200 = 750 grams.', 'The 5 oranges have a mass of 750 grams.', 'Share it by 5. 75 tens ÷ 5 is 15 tens, or 150.', '1 orange has a mass of 150 grams.'], a: '150 grams',
  said: 'Leo says, "This feather is 5 kilograms, because it is long."', fix: 'Long does not mean heavy. 5 kilograms is about as much as 5 big books. A feather is about 1 gram or less.',
  go: [['A scale is flat. One side has 3 cans. The other side has 900 grams. All of the cans are the same. What is the mass of 1 can?', '300 grams'], ['A dog is 14 kilograms. A cat is 9 kilograms less. What is their mass together?', '19 kilograms'], ['Which is more, 2 kilograms or 1,500 grams?', '2 kilograms (it is 2,000 grams)']] });
D('meas', { why: 'A ruler is a number line. The length is how far it is from one end to the other. So you can start at any mark, if you subtract the start.',
  q: 'At 7 a.m. it is 48°F. By noon it is 17 degrees warmer. By 8 p.m. it is 9 degrees cooler than at noon. What is the temperature at 8 p.m.?',
  steps: ['At noon: 48 + 17 = 65°F.', 'Cooler means less, so subtract.', 'At 8 p.m.: 65 − 9 = 56°F.', 'It is still warmer than at 7 a.m. ✓'], a: '56°F',
  said: 'Mo puts a pencil next to a ruler. It goes from the 2 to the 7. He says that it is 7 inches long.', fix: 'The pencil does not start at 0. Subtract the start: 7 − 2 = 5 inches.',
  go: [['A ribbon goes from 1 1⁄2 to 4 1⁄2 on a ruler. How long is it?', '3 inches'], ['How many 1⁄4-inch marks are there from 0 to 2 inches, if you do not count 0?', '8'], ['It was 71°F, and it fell 4 degrees each hour. What was it after 5 hours?', '51°F']] });
D('graphs', { why: 'A scale lets a small graph show large numbers. If each line is 5, then a bar that ends between two lines is not one of the numbers on the side. You must work it out.',
  q: 'In a picture graph, each book is 4 books that were read. Class A has 6 pictures. Class B has 3 and a half pictures. How many more books did Class A read?',
  steps: ['Class A: 6 × 4 = 24 books.', 'Class B: 3 × 4 = 12, and half of a picture is 2 more. That is 14 books.', 'Subtract: 24 − 14 = 10.', 'Class A read 10 more books.'], a: '10 books',
  said: 'Nia sees 5 stars for red and 3 stars for blue. Each star is 10 votes. She says, "Red has 2 more votes."', fix: 'Red has 2 more STARS. Each star is 10 votes, so red has 2 × 10 = 20 more votes.',
  go: [['Votes are 15, 25, 40 and 30. What is the largest number you could count by, so that every bar ends on a line?', '5'], ['Each picture is 8 kids. How many kids are 2 and a half pictures?', '20'], ['A bar ends halfway between 20 and 30. What number does it show?', '25']] });
D('lineplot', { why: 'Each X is one thing you measured. The numbers on the bottom are the sizes. So a tall stack does not mean a large thing. It means that many things are that size.',
  q: 'A line plot shows ribbons: 2 X marks at 1⁄2 inch, 4 at 1 inch and 3 at 1 1⁄2 inches. How many ribbons are 1 inch or longer? If you put the 1⁄2-inch ribbons end to end, how long are they?',
  steps: ['1 inch or longer means 1 and 1 1⁄2 inches.', 'Count the X marks: 4 + 3 = 7 ribbons.', 'The two 1⁄2-inch ribbons are 1⁄2 + 1⁄2.', 'That is 1 inch.'], a: '7 ribbons are 1 inch or longer. The 1⁄2-inch ribbons are 1 inch long end to end.',
  said: 'Ollie looks at the tallest stack, above 3, and says, "3 is the longest pencil."', fix: 'The tallest stack is the size that comes up most often. The longest pencil is the last number to the right that has an X.',
  go: [['A line plot has 3 X marks at 4 and 5 X marks at 6. How many things were measured?', '8'], ['Two more bugs are measured. Both are 2 inches. What changes on the line plot?', 'The stack above 2 gets 2 more X marks'], ['There are 12 X marks, and a half of them are at 5. How many are not at 5?', '6']] });
D('quad', { why: 'Each name has rules. A shape can follow the rules for more than one name, so it can have more than one name. A square follows them all.',
  q: 'I have 4 sides. My opposite sides are the same length. My corners are all square. My sides are not all the same. What am I, and what other names do I have?',
  steps: ['4 sides makes me a quadrilateral.', 'Square corners and equal opposite sides make me a rectangle.', 'My sides are not all the same, so I am not a square or a rhombus.', 'A rectangle has two pairs of parallel sides, so I am a parallelogram too.'], a: 'A rectangle. Also a quadrilateral and a parallelogram.',
  said: 'Pia says, "This shape is turned on its corner, so it is a diamond and not a square."', fix: 'Turning a shape does not change it. If it has 4 equal sides and 4 square corners, it is still a square.',
  go: [['Can a rhombus have square corners? What is it then?', 'Yes. Then it is a square.'], ['Which has only one pair of parallel sides: a trapezoid, a rectangle or a rhombus?', 'A trapezoid'], ['True or false: every rectangle is a square.', 'False. The sides of a square must all be equal.']] });
D('lines', { why: 'A line of symmetry is like a mirror. Each point on one side has a partner on the other side, just as far from the line.',
  q: 'You fold a paper in half and cut out a shape from the fold. When you open it, it looks like a letter T. Where was the fold? How many lines of symmetry does the T have?',
  steps: ['The two sides must match. The left side of a T matches the right side.', 'So the fold was straight down the middle.', 'Try to fold it across. The top has a bar, and the bottom does not.', 'So there is only 1 line of symmetry.'], a: 'The fold was down the middle of the T. The T has 1 line of symmetry.',
  said: 'Quin says that a line from corner to corner is a line of symmetry for a long rectangle.', fix: 'Fold a sheet of paper from corner to corner. The edges do not match. A long rectangle has only 2 lines: across, and up and down.',
  go: [['How many lines of symmetry does a triangle with 3 equal sides have?', '3'], ['Which of these letters has 2 lines of symmetry: A, H, B or L?', 'H'], ['Two lines both cross a third line at square corners. What are the two lines?', 'Parallel']] });
D('pat', { why: 'Even numbers make pairs with none left over. An odd number always has 1 left over. Two odd numbers have 2 left over, and those two make a pair. So odd + odd is even.',
  q: 'A pattern starts at 6. The rule is "add 7." Will the number 50 be in the pattern? Which numbers in the pattern are even?',
  steps: ['Write the pattern: 6, 13, 20, 27, 34, 41, 48, 55.', '50 is not there. It goes from 48 to 55.', 'The even numbers are 6, 20, 34 and 48.', 'They go odd, even, odd, even, because adding an odd number changes it every time.'], a: 'No, 50 is not in the pattern. Every other number is even: 6, 20, 34, 48.',
  said: 'Ray says that 15 is a multiple of 4, because 4 × 4 is close to 15.', fix: 'Close is not enough. The multiples of 4 are 4, 8, 12 and 16. 15 is not one of them.',
  go: [['What is the rule? 3, 6, 12, 24', 'Multiply by 2'], ['What number less than 40 is a multiple of 5 and of 7?', '35'], ['An even number times an odd number: is it even or odd?', 'Even']] });
D('fracset', { why: 'When a group is the whole, the bottom number shares the group into equal parts. Each part can hold more than one thing. 1⁄3 of 12 is one of 3 equal parts, and each part has 4 things.',
  q: 'A class has 24 kids. 3⁄8 of them play soccer. 1⁄4 of them play chess. Nobody does both. How many kids do neither?',
  steps: ['1⁄8 of 24 is 24 ÷ 8 = 3, so 3⁄8 is 3 × 3 = 9 kids.', '1⁄4 of 24 is 24 ÷ 4 = 6 kids.', '9 + 6 = 15 kids do one of them.', '24 − 15 = 9 kids do neither.'], a: '9 kids',
  said: 'Sue has 10 beads, and 1⁄2 are red. Tom has 6 beads, and 1⁄2 are red. Sue says that they have the same number of red beads.', fix: 'The fraction is the same, but the groups are not. Half of 10 is 5, and half of 6 is 3.',
  go: [['2⁄3 of a group is 8. How many are in the group?', '12'], ['What fraction of the letters in BANANA are A?', '3⁄6, or 1⁄2'], ['Which is more, 1⁄4 of 20 or 1⁄3 of 12?', '1⁄4 of 20 (5 is more than 4)']] });
})();
