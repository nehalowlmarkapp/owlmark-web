// Grade 4 math, new questions of Dec 31, 2026 (part 1): place value, rounding, adding and subtracting, facts, multiplying.
// Original questions. No clips needed (grade 4).
window.OWL_MATH_LV('4', 'g4wa-', ({ lv, tbl }) => {
  const card = (t, s, rows, h) => ({ fig: { k: 'card', t, s, rows, ...(h ? { h } : {}) } });
  const P = ['pv', 'NSO.1.1', '', 'Why look at the place? The same digit is worth 10 times as much one place to the left.'];
  const R = ['round', 'NSO.1.4', '', 'Why look at only one digit? The next digit to the right shows if the number is past halfway.'];
  const A = ['addsub', 'MA.4.NSO.9.1', 'whole', 'Why line up the ones? Only digits in the same place can be added or subtracted.'];
  const F = ['facts', 'NSO.2.1', '', 'Why use facts you know? You can build a hard fact from an easy one.'];
  const M = ['mult', 'MA.4.NSO.2.3', 'c', 'Why split the numbers? Small products are easy, and together they make the whole product.'];

  lv(P, 2, 'Read the card. Which digit is in the ten thousands place in the number of books?', ['6', ['8', 'The 8 is in the thousands place.'], ['2', 'The 2 is in the hundred thousands place.'], ['4', 'The 4 is in the hundreds place.']],
    'Start on the right: ones, tens, hundreds, thousands, ten thousands. | In 268,415, the 5 is ones, the 1 is tens, the 4 is hundreds, the 8 is thousands, and the 6 is ten thousands. | The digit in the ten thousands place is 6.',
    { hint: 'Count the places from the right. The ten thousands place is the fifth one.', ...card('City library', 'Facts for visitors', [['Books', '268,415'], ['Movies', '14,320'], ['Study rooms', '36']]) });
  lv(P, 3, 'A lottery prize is $500,000. A bank pays it in bundles of $10,000. How many bundles does the winner get?', ['50', ['5', '5 bundles are only $50,000.'], ['500', '500 bundles are 5 million dollars.'], ['10', '10 bundles are only $100,000.']],
    'Ask how many ten thousands are in 500,000. | 10 bundles of $10,000 are $100,000. | $500,000 is 5 times as much, so it takes 5 × 10 = 50 bundles. The winner gets 50 bundles.',
    { hint: 'How many bundles make $100,000?' });
  lv(P, 4, 'Mia reads the number on the card aloud: “Seventy thousand, five hundred six.” What did she read wrong?', ['She left out the 4 thousands: it is seventy-four thousand, five hundred six.', ['Nothing. She read it right.', 'Look at the thousands place. It is not 0.'], ['The number is seven hundred four thousand, five hundred six.', 'There are only five digits. The 7 is in the ten thousands place.'], ['The number is seventy-four thousand, fifty-six.', 'The 5 is in the hundreds place, so it is five hundred.']],
    'The card says 74,506. Read the part in front of the comma first: 74 is seventy-four, so it is seventy-four thousand. | Then read the part after the comma: 506 is five hundred six. | Mia said only “seventy thousand.” She left out the 4 thousands.',
    { hint: 'Read the digits in front of the comma as one number. What do you get?', ...card('Football game', 'Saturday', [['People at the game', '74,506'], ['Hot dogs sold', '21,380']]) });

  lv(R, 1, 'Which sign makes this true? 4,087 ▢ 4,807', ['<', ['>', 'Compare the hundreds: 0 hundreds or 8 hundreds?'], ['=', 'They have the same digits, but not in the same places.'], ['+', 'This sign does not compare two numbers.']],
    'Start on the left. Both numbers have 4 thousands. | Compare the hundreds: 0 is less than 8. | So 4,087 < 4,807.',
    { hint: 'The thousands are the same. Look at the hundreds.' });
  lv(R, 2, 'A family looks at used cars. Which car costs the least?', ['Blue car', ['Red car', 'Compare the hundreds. $18,945 is more than $18,495.'], ['White car', 'It has 9 thousands, and the others have only 8.'], ['Gray car', '$18,549 is $54 more than $18,495.']],
    'All prices begin with 1 ten thousand. Compare the thousands: the white car has 9, and the others have 8. | Now compare the hundreds: blue has 4, gray has 5, and red has 9. | The blue car has the fewest hundreds, so it costs the least: $18,495.',
    { hint: 'Compare place by place from the left. Where are the prices different?', ...card('Used cars', '', [['Red car', '$18,945'], ['Blue car', '$18,495'], ['White car', '$19,050'], ['Gray car', '$18,549']]) });
  lv(R, 2, 'A newspaper says that a town has “about 38,000 people.” It rounds to the nearest thousand. Which town can it be?', ['Mill Creek', ['Fox Hill', '37,460 is closer to 37,000.'], ['Bay Town', '38,512 is closer to 39,000.'], ['Stone City', '83,020 is about 83,000. The digits are switched.']],
    'Look at the hundreds digit in each number. | 37,460 goes down to 37,000. 38,512 goes up to 39,000. 83,020 goes down to 83,000. | 37,682 has a 6 in the hundreds place, so it goes up to 38,000. It is Mill Creek.',
    { hint: 'Round each number to the nearest thousand. Look at its hundreds digit.', ...card('Four towns', 'People', [['Fox Hill', '37,460'], ['Mill Creek', '37,682'], ['Bay Town', '38,512'], ['Stone City', '83,020']]) });
  lv(R, 3, 'A stadium sold 64,750 tickets. A reporter rounds this to the nearest ten thousand. Another one rounds it to the nearest thousand. How far apart are the two rounded numbers?', ['5,000', ['0', 'The two numbers are not the same: one is 60,000.'], ['4,000', 'To the nearest thousand, 64,750 goes up.'], ['750', 'Compare the two rounded numbers with each other.']],
    'To the nearest ten thousand: the thousands digit is 4, so 64,750 goes down to 60,000. | To the nearest thousand: the hundreds digit is 7, so it goes up to 65,000. | 65,000 − 60,000 = 5,000. They are 5,000 apart.',
    { hint: 'Round two times, each time from 64,750.' });

  lv(A, 1, 'What is 25,000 + 4,000?', ['29,000', ['65,000', 'The 4 means 4 thousands. Add it to the 5 thousands.'], ['25,400', 'You added 400, not 4,000.'], ['21,000', 'You subtracted.']],
    'Think in thousands: 25 thousands + 4 thousands. | 25 + 4 = 29, so it is 29 thousands, or 29,000.',
    { hint: 'How many thousands are in 25,000?' });
  lv(A, 2, 'How many miles did the family drive on this trip?', ['1,428 miles', ['1,418 miles', 'Subtract the tens again: 7 tens − 5 tens.'], ['51,964 miles', 'You added all of the numbers on the card.'], ['101,928 miles', 'You added. The trip is the difference.']],
    'The car counted the miles before the trip and after the trip. | The trip is the difference: 51,678 − 50,250. | 51,678 − 50,250 = 1,428. The family drove 1,428 miles.',
    { hint: 'The car had some miles before the trip. Which operation finds the new ones?', ...card('Our car', 'Mile counter', [['Before the trip', '50,250'], ['After the trip', '51,678']]) });
  lv(A, 3, 'A family buys a used car for $16,250. They pay $4,800 now and get $1,975 for their old car. How much do they still have to pay?', ['$9,475', ['$11,450', 'Take away the money for the old car, too.'], ['$14,275', 'Take away the $4,800 that they pay now, too.'], ['$13,425', 'The money for the old car helps them. Do not add it to what they still have to pay.']],
    'Two amounts make the rest smaller: the $4,800 that they pay now and the $1,975 for the old car. | Add them: 4,800 + 1,975 = 6,775. | Subtract: 16,250 − 6,775 = 9,475. They still have to pay $9,475.',
    { hint: 'Which two amounts are paid already? Add them first.' });

  lv(F, 2, 'Eggs come in boxes of 12. Which row of the table has a mistake?', ['9 boxes: 118 eggs', ['5 boxes: 60 eggs', '5 × 12 is 60. This row is right.'], ['7 boxes: 84 eggs', '7 × 12 is 84. This row is right.'], ['11 boxes: 132 eggs', '11 × 12 is 132. This row is right.']],
    'Multiply each number of boxes by 12. | 5 × 12 = 60, 7 × 12 = 84 and 11 × 12 = 132 are right. | 9 × 12 = 108, not 118. The row with 9 boxes has the mistake.',
    { hint: 'Use tens: 9 × 12 is 9 × 10 and 9 × 2 together.', ...card('Egg boxes', '12 eggs in each', [['5 boxes', '60'], ['7 boxes', '84'], ['9 boxes', '118'], ['11 boxes', '132']]) });
  lv(F, 3, 'A coach has 96 tennis balls. She fills cans with 3 balls each. Then she packs 8 cans in each box. How many boxes does she fill?', ['4', ['32', 'This is the number of cans.'], ['12', '96 ÷ 8 is 12. But there are 8 cans in a box, not 8 balls.'], ['24', 'This is the number of balls in one box.']],
    'First find the cans: 96 ÷ 3 = 32 cans. | Now pack them: 32 ÷ 8 = 4. | She fills 4 boxes.',
    { hint: 'How many cans does she fill?' });
  lv(F, 3, 'Chairs stand in 12 rows with 9 chairs each. The teacher wants the same number of chairs in 6 rows. How many chairs are in each row then?', ['18', ['108', 'This is the number of all chairs.'], ['15', 'You added 6. Find the number of all chairs first.'], ['54', 'This is 6 × 9. Then half of the chairs are missing.']],
    'All chairs: 12 × 9 = 108. | Share them by 6 rows: 108 ÷ 6 = 18. | There are 18 chairs in each row. This makes sense: half as many rows need twice as many chairs.',
    { hint: 'The number of all chairs does not change. How many are there?' });

  lv(M, 1, 'What is 40 × 20?', ['800', ['80', '4 × 2 is 8. Now count both zeros.'], ['60', 'You added.'], ['8,000', 'There are only two zeros, one in each number.']],
    '4 × 2 = 8. | There is one zero in 40 and one in 20, so write two zeros: 800.',
    { hint: 'Multiply 4 × 2 first. How many zeros come after it?' });
  lv(M, 2, 'A school orders 24 packs of paper. Each pack has 500 sheets. How many sheets is that?', ['12,000', ['1,200', '24 × 5 is 120. 500 has two zeros, so write both of them.'], ['120,000', 'You wrote one zero too many.'], ['10,000', 'This is 20 × 500. There are 4 more packs.']],
    '24 × 5 = 120. | 500 is 5 hundreds, so write two zeros after 120. | 24 × 500 = 12,000. The school gets 12,000 sheets.',
    { hint: 'What is 24 × 5?' });
  lv(M, 3, 'The school needs T-shirts for 46 students in the band. Look at the prices. How much do all of the shirts cost?', ['$644', ['$230', 'The 1 in 14 is worth 10. Multiply by 14, not by 1 and 4.'], ['$460', 'This is 46 × 10. Add 46 × 4.'], ['$828', 'This is the price for long sleeves.']],
    'The band needs 46 T-shirts, and each one costs $14. | Split 14: 46 × 10 = 460, and 46 × 4 = 184. | 460 + 184 = 644. The shirts cost $644.',
    { hint: 'Which price is for a T-shirt? Split it into 10 and the rest.', ...card('Print Shop', 'Each', [['T-shirt', '$14'], ['Long sleeves', '$18'], ['Cap', '$11']]) });
  lv(M, 4, 'A truck driver gets $37 an hour. She works 45 hours a week. Her rent is $1,450 a month, and one week’s pay must cover it. Does it?', ['Yes, she has $215 left.', ['No, she needs $1,117 more.', 'You lost a zero: 37 × 40 is 1,480, not 148.'], ['Yes, she has $30 left.', 'This is the pay for 40 hours. She works 5 hours more.'], ['No, she needs $1,265 more.', 'This is only 37 × 5 = 185. Add 37 × 40.']],
    'Find the pay for one week: 37 × 45. | 37 × 40 = 1,480, and 37 × 5 = 185. | 1,480 + 185 = 1,665 dollars. | 1,665 − 1,450 = 215. Yes, one week’s pay covers the rent, and she has $215 left.',
    { hint: 'How much does she get for 40 hours? How much for the other 5 hours?' });
});
