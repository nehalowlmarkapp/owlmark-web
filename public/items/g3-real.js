// Grade 3 math, new questions of Jan 1, 2027 (part 1): place value, rounding, estimating, adding and subtracting, multiples of 10.
// Original questions. Grade 3 has recorded voice: after a change here, new clips are needed.
window.OWL_MATH_LV('3', 'g3wa-', ({ lv, tbl }) => {
  const card = (t, s, rows, h) => ({ fig: { k: 'card', t, s, rows, ...(h ? { h } : {}) } });
  const P = ['pv', 'NSO.1.1', '', 'Why look at the place? The same digit is worth more when it stands farther to the left.'];
  const R = ['round', 'NSO.1.4', '', 'Why look at the digit to the right? It tells which ten or hundred is closer. 5 or more goes up.'];
  const S = ['est', 'NSO.2.1', '', 'Why estimate? It tells you fast about how large the answer must be.'];
  const A = ['addsub', 'NSO.2.1', '', 'Why start with the ones? Ten ones make a new ten, so the ones can change the tens.'];
  const X = ['x10', 'NSO.2.3', '', 'Why think in tens? 30 is 3 tens, so a small fact does the work.'];

  lv(P, 3, 'A counter at the door of a museum shows 3,996. Then 10 more people come in. What does the counter show now?', ['4,006', ['3,906', '10 more people come in. So the number must be larger than 3,996.'], ['4,096', 'This is 100 more.'], ['3,997', 'This is only 1 more.']],
    '10 more means 1 ten more. | 3,996 has 9 tens. One more makes 10 tens, and that is 1 hundred. | Then there are 10 hundreds, and that is 1 thousand. | So the counter shows 4,006.',
    { hint: 'Count up 4 to get to 4,000. How many more people are left?' });
  lv(P, 3, 'Trucks that weigh more than 6,500 pounds must not use the bridge. Which truck may use the bridge?', ['the milk truck', ['the mail truck', '6,508 is 8 more than 6,500.'], ['the food truck', '6,580 is 80 more than 6,500.'], ['the sand truck', '7,100 has 7 thousands. That is too much.']],
    'The truck must weigh 6,500 pounds or less. | 7,100 has more thousands, so the sand truck is too heavy. | 6,508 and 6,580 are a little more than 6,500. | 6,480 is less than 6,500, so the milk truck may use the bridge.',
    { hint: 'Compare each number with 6,500. Start on the left.', ...card('Truck weights', 'Limit: 6,500 pounds', [['Mail truck', '6,508'], ['Milk truck', '6,480'], ['Food truck', '6,580'], ['Sand truck', '7,100']]) });

  lv(R, 2, 'A bike costs $187. Dad rounds the price to the nearest ten. What does he say?', ['about $190', ['about $180', '187 is 7 steps from 180, but only 3 steps from 190.'], ['about $200', 'This is the nearest hundred.'], ['about $185', '185 is not a ten.']],
    '187 is between 180 and 190. | It is 7 steps from 180 and 3 steps from 190. | So Dad says, “About $190.”', { hint: 'Which two tens is 187 between?' });
  lv(R, 3, 'A park sign says, “Duck Trail: 380 yards.” The park rounded the real length to the nearest ten. Which one can be the real length?', ['376 yards', ['386 yards', '386 rounds to 390.'], ['374 yards', '374 rounds to 370.'], ['390 yards', '390 is a ten already. It stays 390.']],
    'Numbers from 375 to 384 round to 380. | 376 is between 375 and 384. | So the real length can be 376 yards.', { hint: 'Round each number to the nearest ten. Which one gives 380?' });

  lv(S, 3, 'Mom has $150 for school clothes. She wants all three things on the list. Round each price to the nearest ten. Does she have enough money?', ['No, she needs about $160.', ['Yes, she needs about $140.', '38 is close to 40, and 52 is close to 50. Add again.'], ['Yes, she needs about $150.', '71 is close to 70. 40 + 50 + 70 is more than 150.'], ['No, she needs about $200.', 'Round to the nearest ten, not to the nearest hundred.']],
    '$38 is about $40, $52 is about $50, and $71 is about $70. | 40 + 50 + 70 = 160. | She has only $150, so it is not enough. | She needs about $160.',
    { hint: 'Round all three prices first. Then add.', ...card('School clothes', 'Money: $150', [['Backpack', '$38'], ['Shoes', '$52'], ['Jacket', '$71']]) });

  lv(A, 3, 'A family drives from home to the lake, from the lake to the city, and from the city back home. How many miles do they drive?', 720, 'Add the first two parts: 168 + 245 = 413 miles. | Add the last part: 413 + 307 = 720 miles. | The family drives 720 miles.',
    { u: 'miles', wrong: [[413, 'They drive back home, too. Add the last part.'], [710, 'You forgot a ten from a trade. Look at the ones again.'], [620, 'You forgot a hundred from a trade. Look at the tens again.']], hint: 'The trip has three parts. Add all of them.', ...card('Road trip', 'Miles', [['Home to the lake', '168'], ['Lake to the city', '245'], ['City to home', '307']]) });
  lv(A, 4, 'A plane has 312 seats. 278 tickets are sold, but 19 of these people do not come. How many seats are empty when the plane takes off?', 53, 'Find how many people are on the plane: 278 − 19 = 259. | The plane has 312 seats: 312 − 259 = 53. | So 53 seats are empty.',
    { u: 'seats', wrong: [[34, 'This is how many seats are not sold. The seats of the 19 people are empty, too.'], [15, 'The 19 people do not come. So there are more empty seats, not fewer.'], [259, 'This is how many people are on the plane.']], hint: 'How many people are on the plane?' });

  lv(X, 2, 'One roll has 90 stamps. The post office sells 4 rolls. How many stamps is that?', 360, '90 is 9 tens. | 4 × 9 tens = 36 tens. | 36 tens are 360, so it is 360 stamps.', { u: 'stamps', wrong: [[36, 'These are 36 tens, not 36 ones.'], [94, 'You added 4 and 90. There are 90 stamps on each roll.']], hint: '90 is 9 tens. Which fact helps you?' });
  lv(X, 3, 'A parking garage has 5 floors. Each floor has room for 60 cars. There are 270 cars in the garage now. How many more cars can park there?', 30, 'Find the room for all cars: 5 × 6 tens = 30 tens. That is 300 cars. | 270 cars are in the garage: 300 − 270 = 30. | So 30 more cars can park there.',
    { u: 'cars', wrong: [[300, 'This is the room for all cars. 270 cars are there already.'], [570, 'You added the 270 cars. They take up room, so subtract.']], hint: 'How many cars fit in the whole garage?' });
});
