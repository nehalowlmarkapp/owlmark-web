// Grade 4 math, new questions of Dec 31, 2026 (part 3): factors, common factors, patterns, equal fractions, comparing fractions.
// Original questions. No clips needed (grade 4).
window.OWL_MATH_LV('4', 'g4wc-', ({ lv, tbl }) => {
  const card = (t, s, rows, h) => ({ fig: { k: 'card', t, s, rows, ...(h ? { h } : {}) } });
  const F = ['factors', 'AR.3.1', '', 'Why look for pairs? Factors always come in twos that multiply to the number.'];
  const G = ['gcf', 'OWN.4.gcf', 'whole', 'Why list the factors? The largest number that is in both lists is the greatest common factor.'];
  const N = ['pat', 'AR.3.2', '', 'Why look at the rule? The same thing happens from each number to the next one.'];
  const E = ['equiv', 'FR.1.3', '', 'Why divide the top and the bottom by the same number? The pieces are put together into larger ones, and the amount stays the same.'];
  const C = ['cmpf', 'FR.1.4', '', 'Why look at the size of the pieces? You can compare two fractions only if you know how large their pieces are.'];

  lv(F, 2, 'A band has 64 players. They want to march in equal rows. Which number of players in a row is possible?', ['8', ['6', '6 × 10 is 60, and 4 players are left over.'], ['10', '64 does not end in 0.'], ['12', '12 × 5 is 60, and 4 players are left over.']],
    'The number of players in a row must be a factor of 64. | 8 × 8 = 64, with nobody left over. | So 8 players in a row is possible.',
    { hint: 'Which number divides 64 with nothing left over?' });
  lv(F, 3, 'Hot dogs come in packs of 10, and buns come in packs of 8. A family wants the same number of each, with nothing left over. What is the smallest number of hot dogs that they can buy?', ['40', ['80', '80 works, too, but there is a smaller number.'], ['18', 'You added 10 and 8.'], ['20', '20 is not a multiple of 8.']],
    'The number must be a multiple of 10 and also of 8. | Multiples of 10: 10, 20, 30, 40. | 40 is the first one that is also a multiple of 8: 5 × 8 = 40. | They buy 40 hot dogs, which is 4 packs, and 5 packs of buns.',
    { hint: 'Count by tens. Which number is the first one that you also say when you count by eights?' });
  lv(F, 4, 'Look at the lockers. Ty has a locker with a prime number. Whose locker can it be?', ['Locker 67', ['Locker 57', '3 × 19 is 57.'], ['Locker 63', '7 × 9 is 63.'], ['Locker 65', 'It ends in 5, so 5 is a factor.']],
    'Test each number on the list. | 57 = 3 × 19, 63 = 7 × 9 and 65 = 5 × 13 are composite. | 67 cannot be divided by 2, 3, 5 or 7, so it is prime. It can be locker 67.',
    { hint: 'Test each number with 2, 3, 5 and 7.', ...card('Free lockers', 'Hall B', [['First row', '57 and 63'], ['Second row', '65 and 67']]) });

  lv(G, 3, 'A baker has 48 chocolate cookies and 64 sugar cookies. All boxes must be the same, and no cookie may be left over. What is the greatest number of boxes?', ['16', ['8', '8 boxes work, but she can fill more.'], ['112', 'You added the cookies.'], ['24', '24 divides 48, but not 64.']],
    'The number of boxes must divide 48 and 64. | Factors of 48, from the largest: 48, 24, 16. | 48 and 24 do not divide 64, but 16 does. | The greatest number is 16 boxes, with 3 chocolate cookies and 4 sugar cookies in each.',
    { hint: 'Write the factors of 48. Test them with 64, beginning with the largest.' });

  lv(N, 2, 'A phone plan costs $30 in the first month and $5 more each month after that. How much does it cost in the fourth month?', ['$45', ['$50', 'This is the fifth month. The first month is $30.'], ['$20', 'You counted only 4 × 5. The plan starts at $30.'], ['$35', 'This is the second month.']],
    'The first month costs $30. The rule is “add 5.” | Second month: $35. Third month: $40. | Fourth month: 40 + 5 = 45. It costs $45.',
    { hint: 'Write the price of each month. The first one is $30.' });
  lv(N, 3, 'A theater has more seats in each row than in the row before. How many seats does row 8 have?', ['39', ['42', 'Row 1 has no extra seats. So there are only 7 steps of 3.'], ['27', 'This is row 4. Go on to row 8.'], ['24', 'You counted only the extra seats. Row 1 has 18.']],
    'From 18 to 21 and from 21 to 24, there are 3 more seats each time. | From row 1 to row 8 there are 7 steps: 7 × 3 = 21. | 18 + 21 = 39. Row 8 has 39 seats.',
    { hint: 'How many seats are added each time? How many steps are there from row 1 to row 8?', ...card('Star Theater', 'Seats in each row', [['Row 1', '18'], ['Row 2', '21'], ['Row 3', '24']]) });

  lv(E, 2, 'A gas gauge shows that a tank is 4/8 full. Which fraction says the same?', ['1/2', ['1/4', 'Divide both numbers by the same number. 8 ÷ 4 is 2.'], ['4/4', '4/4 is a full tank.'], ['8/4', 'You turned the fraction around. 8/4 is 2 full tanks.']],
    '4 is half of 8. | Divide the top and the bottom by 4: 4 ÷ 4 = 1, and 8 ÷ 4 = 2. | 4/8 = 1/2, so the tank is half full.',
    { hint: 'How many eighths are a full tank? How much is 4 of them?' });
  lv(E, 3, 'A class voted for a trip. Which place got 1/3 of the votes?', ['the zoo', ['the beach', '12 of 24 is 1/2.'], ['the museum', '4 of 24 is 1/6.'], ['none of them', 'Find 1/3 of 24. Is it on the card?']],
    'Count all votes: 12 + 8 + 4 = 24. | The zoo got 8 of 24 votes. Divide both numbers by 8: 8/24 = 1/3. | So it is the zoo.',
    { hint: 'How many votes are there in all? What is 1/3 of them?', ...card('Our trip', 'Votes', [['Beach', '12'], ['Zoo', '8'], ['Museum', '4']]) });

  lv(C, 2, 'Two trails have the same length. Mo has walked 5/6 of his trail, and Lu has walked 5/8 of hers. Who has walked farther?', ['Mo, because sixths are larger than eighths', ['Lu, because 8 is more than 6', 'With more pieces, each piece is smaller.'], ['Both have walked the same, because 5 = 5', 'They have the same number of pieces, but not pieces of the same size.'], ['You cannot tell.', 'The trails have the same length, so you can compare.']],
    'Both have walked 5 pieces of their trail. | A trail in 6 pieces has larger pieces than a trail in 8 pieces. | 5 larger pieces are more, so Mo has walked farther.',
    { hint: 'Both fractions have the same top number. Whose pieces are larger?' });
  lv(C, 3, 'A carpenter needs a drill bit that is larger than 1/4 inch but smaller than 1/2 inch. Which one fits?', ['3/8 inch', ['1/8 inch', '1/4 is 2/8, so 1/8 is too small.'], ['5/8 inch', '1/2 is 4/8, so 5/8 is too large.'], ['3/4 inch', '3/4 is more than 1/2.']],
    'Change both limits to eighths: 1/4 = 2/8, and 1/2 = 4/8. | The size must be between 2/8 and 4/8. | That is 3/8 inch.',
    { hint: 'Write 1/4 and 1/2 as eighths.' });
});
