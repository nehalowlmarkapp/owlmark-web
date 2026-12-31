/* Grade 7 math lessons, rewritten the way an experienced teacher explains (Nehal, 2026-12-31: "Lessons and Owlmark study notes should be
   like written by an experienced teacher or professor"). Topic by topic: the opening says what the idea means, the first example is a real
   situation that uses the key word, every number says what it is, and the answer is a full sentence.
   T(topic, main part, part 2, part 3) changes only the fields that are given. Pictures and steps that are not named here stay.
   Loaded after every file that makes grade 7 lessons (note-m7-think.js is the last). Holds no questions. */
{
const L = window.OWL_LESSONS['7'], LIVE = ['pct', 'propr', 'prop', 'propw', 'units', 'urate', 'conv', 'scale', 'ops', 'word', 'expr', 'eq', 'ineq', 'angles'];
const T = (id, ...parts) => {
  if (!L[id]) throw new Error('teach-7: no lesson ' + id);
  if (!LIVE.includes(id)) return;   // rewritten, but still waiting for the three-page flow
  const o = L[id] = { ...L[id], ...parts[0] };
  if (parts.length > 1){ const old = o.parts || []; if (old.length > parts.length - 1 || parts.slice(old.length + 1).some(p => !p.title)) throw new Error('teach-7: parts of ' + id); o.parts = parts.slice(1).map((p, i) => ({ ...old[i], ...p })); }   // a new lesson of a topic needs a title
};
const w = (title, q, steps, a, careful, x = {}) => ({ title, q, steps: steps.split(' | '), a, ...(careful ? { careful } : {}), ...x });

/* ---------- Number and operations ---------- */
T('ops', {
  emoji: '🌡️', title: 'Add and subtract',
  about: 'Fractions and decimals follow the same sign rules as whole numbers. If the signs are the same, add the sizes. If they are different, subtract the sizes and keep the sign of the larger one. To subtract a number, add its opposite.',
  hook: 'A rational number is any number you can write as a fraction. So 3, −2, 0.5 and −3/4 are all rational. Here is the good news: fractions and decimals follow the same sign rules as whole numbers. The sign only tells you on which side of 0 the number is. Think of a thermometer. Adding a positive number takes you up, and adding a negative number takes you down.',
  pic: null, ask: 'In the evening, a thermometer shows −6.5 °C. By midnight, the temperature rises by 2.75 degrees. What does the thermometer show then?',
  fig: { k: 'card', t: 'Thermometer', s: '', rows: [['In the evening', '−6.5 °C'], ['Change', '+2.75 degrees'], ['At midnight', '? °C']] },
  cap: 'The temperature starts below 0 and goes up.',
  bridge: 'For Mina’s account, taking a fee away became an addition: −84.50 + 35. The thermometer below shows one more sum of two numbers with different signs.',
  steps: ['A rise is added: −6.5 + 2.75.', 'The signs are different, so subtract the sizes: 6.5 − 2.75 = 3.75.', 'Keep the sign of the larger size. 6.5 is larger, and it is negative. So the sum is −3.75.', 'Ask if it makes sense. The temperature goes up, but 2.75 degrees are not enough to get to 0. ✓'],
  ans: 'At midnight, the thermometer shows −3.75 °C.',
  watch: [
    w('subtract a negative number', 'Mina’s account is at −$84.50, so she owes the bank money. By mistake, the bank had charged her a fee of $35, and now it takes this fee away again. What is her balance then?',
      'The fee was a change of −35. Taking it away means that you subtract −35: −84.50 − (−35). | Subtracting a number is the same as adding its opposite: −84.50 + 35. | The signs are different, so subtract the sizes: 84.50 − 35 = 49.50. | 84.50 is the larger size, and it is negative. So the balance is −49.50.',
      'Mina’s balance is −$49.50. She still owes the bank money, but $35 less than before.', 'Do not think that two minus signs always give a plus at the end. Here they turn the subtraction into an addition, and the answer is still negative.'),
    w('with fractions', 'A water tank loses 3/4 of an inch on Monday and 5/8 of an inch on Tuesday. What is the change in the water level in the two days?',
      'A loss is negative, so add −3/4 and −5/8. | Write both fractions in eighths: −6/8 + (−5/8). | The signs are the same, so add the sizes and keep the minus sign: 6/8 + 5/8 = 11/8. | Write it as a mixed number: −11/8 = −1 3/8.',
      'The change is −1 3/8 inches, so the water level is 1 3/8 inches lower.', 'Do not add the bottom numbers. First write both fractions with the same bottom number, and then add only the tops.')],
  turn: [
    { q: 'A diver is at −18.5 meters. The diver goes up 7.25 meters. What is the new position?', a: '−11.25 meters',
      why: 'Step 1: Up means plus: −18.5 + 7.25.\nStep 2: The signs are different, so subtract the sizes: 18.5 − 7.25 = 11.25.\nStep 3: 18.5 is the larger size, and it is negative. So the new position is −11.25 meters.',
      wrong: [['11.25 meters', 'The size is right. Is the diver above or below the water?'], ['−25.75 meters', 'You went down. The diver goes up.'], ['25.75 meters', 'You added the two sizes. From −18.5, go up toward 0.']] },
    { q: 'Calculate −2 1/2 − (−3/4).', a: '−1 3/4',
      why: 'Step 1: Subtracting −3/4 is the same as adding 3/4: −2 1/2 + 3/4.\nStep 2: Write both in fourths: −10/4 + 3/4 = −7/4.\nStep 3: −7/4 = −1 3/4.',
      wrong: [['−3 1/4', 'You went down by 3/4. What is subtracting a negative number the same as?'], ['1 3/4', 'The size is right. Which number has the larger size?'], ['3 1/4', 'You added the two sizes. The signs are different after you write it as an addition.']] }],
  lead: 'Multiplying and dividing have a sign rule of their own. It is shorter, and it comes next.',
  tip: 'To subtract a number, add its opposite. Then you need only the rule for adding.' }, {
  emoji: '✖️', title: 'Multiply and divide',
  about: 'For × and ÷, look at the signs first. Same signs give a positive answer, and different signs give a negative answer. Then work with the sizes.',
  hook: 'Why is 4 × (−3) negative? It means −3 four times: −3 − 3 − 3 − 3 = −12. And why is −4 × (−3) positive? It is the opposite of 4 × (−3), and the opposite of −12 is 12. So the rule for × and ÷ is short: same signs give a positive answer, and different signs give a negative answer.',
  pic: null, ask: 'A family pays $14.99 a month for a movie app. What is the change in the family’s money after 12 months?',
  fig: { k: 'card', t: 'Movie app', s: 'Paid from the account', rows: [['Each month', '−$14.99'], ['After 12 months', '?']] },
  cap: 'Each payment is a negative change, because money goes out.',
  bridge: 'For the submarine, you divided a negative number. Here you multiply one: the same payment goes out 12 times.',
  steps: ['Money that goes out is negative, so one payment is −14.99.', 'It happens 12 times: 12 × (−14.99).', 'Decide the sign first. The signs are different, so the product is negative.', 'Multiply the sizes: 12 × 14.99 = 179.88. So the change is −179.88.'],
  ans: 'After 12 months, the change is −$179.88. The family has $179.88 less.',
  watch: [
    w('divide to find one part', 'A small submarine goes from −15.5 meters to −64.25 meters in 7.5 minutes, always at the same speed. What is the change in its position in one minute?',
      'Find the change in the position: end minus start is −64.25 − (−15.5) = −64.25 + 15.5 = −48.75 meters. | Divide by the time: −48.75 ÷ 7.5. The signs are different, so the quotient is negative. | Divide the sizes: 48.75 ÷ 7.5 = 6.5.',
      'The position changes by −6.5 meters in one minute. The submarine goes down 6.5 meters each minute.', 'Do not forget the sign at the end. The size 6.5 is right, but +6.5 would mean that the submarine goes up.'),
    w('two negative fractions', 'Calculate −3 3/4 ÷ (−5/8).',
      'The signs are the same, so the quotient is positive. | Write the mixed number as one fraction: 3 3/4 = 15/4. | Multiply by the reciprocal of 5/8: 15/4 × 8/5 = 120/20 = 6.',
      '−3 3/4 ÷ (−5/8) = 6', 'Do not turn the first fraction upside down. Only the number that you divide by changes: 5/8 becomes 8/5.')],
  turn: [
    { q: 'In a quiz, each wrong answer changes the score by −2.5 points. Leo has 14 wrong answers. What is the change in his score?', a: '−35 points',
      why: 'Step 1: The change happens 14 times: 14 × (−2.5).\nStep 2: The signs are different, so the product is negative.\nStep 3: 14 × 2.5 = 35, so the change is −35 points.',
      wrong: [['35 points', 'The size is right. Does Leo win or lose these points?'], ['−16.5 points', 'You added 14 and 2.5. Each of the 14 answers costs 2.5 points.'], ['−28 points', 'You used 2 points for each answer. It is 2.5.']] },
    { q: 'Calculate −7.2 ÷ (−0.16).', a: '45',
      why: 'Step 1: The signs are the same, so the quotient is positive.\nStep 2: Multiply both numbers by 100 to get whole numbers: 720 ÷ 16 = 45.\nStep 3: −7.2 ÷ (−0.16) = 45.',
      wrong: [['−45', 'The size is right. What is the sign if both signs are the same?'], ['4.5', 'Check the decimal point: 4.5 × 0.16 is only 0.72.'], ['1.152', 'You multiplied. How many times does 0.16 fit into 7.2?']] }],
  lead: 'Now you know the rules for +, −, × and ÷. In the next lesson, you use several of them in one problem.',
  tip: 'First decide the sign. Then work with the sizes.' }, {
  emoji: '🧊', title: 'Several operations',
  about: 'When a problem has several operations, the order matters. Work inside parentheses and absolute value bars first, then exponents, then × and ÷, and at the end + and −.',
  hook: 'Many problems need more than one operation. Then the order matters: first parentheses and absolute value bars, then exponents, then × and ÷, and at the end + and −. The absolute value of a number is its distance from 0, so it is never negative: |−5| = 5, because −5 is 5 steps away from 0.',
  pic: null, ask: 'A lab keeps samples in a freezer. The samples are safe as long as it is not warmer than −12 °C. The power goes out. Are the samples still safe after 4 hours?',
  fig: { k: 'card', t: 'Freezer 2', s: 'Limit: −12 °C', rows: [['When the power goes out', '−18.5 °C'], ['Change each hour', '+2.25 degrees'], ['After 4 hours', '? °C']] },
  cap: 'First find the change in 4 hours. Then add it to the start.',
  bridge: 'For the store, you put several changes together. The freezer below works the same way: find the change in 4 hours, and then add it to the start.',
  steps: ['Find the change in 4 hours: 4 × 2.25 = 9 degrees.', 'Add it to the start: −18.5 + 9. The signs are different, so subtract the sizes: 18.5 − 9 = 9.5. The larger size is negative, so the freezer is at −9.5 °C.', 'Compare it with the limit. On a thermometer, −9.5 is above −12, so −9.5 °C is warmer.'],
  ans: 'No, the samples are not safe. After 4 hours, the freezer is at −9.5 °C, and that is warmer than the limit of −12 °C.',
  watch: [
    w('many operations in one line', 'What is the value of −15 + 4 × |2.5 − 9|?',
      'The absolute value bars work like parentheses, so go inside them first: 2.5 − 9 = −6.5. | The absolute value is the distance from 0: |−6.5| = 6.5. | Multiply before you add: 4 × 6.5 = 26. | Now add: −15 + 26 = 11.',
      '−15 + 4 × |2.5 − 9| = 11', 'Do not start with −15 + 4. The 4 belongs to the product after it, so the product comes first.'),
    w('profit and loss', 'A store loses $1,250.50 in each of the first 3 months of the year. In the next 5 months, it has a profit of $2,180.25 each month. What is the total after these 8 months?',
      'The losses are negative: 3 × (−1,250.50) = −3,751.50. | The profits are positive: 5 × 2,180.25 = 10,901.25. | Add the two parts: −3,751.50 + 10,901.25. The signs are different, so subtract the sizes: 10,901.25 − 3,751.50 = 7,149.75. | The larger size is positive, so the total is positive.',
      'After 8 months, the store has a total profit of $7,149.75.', 'Do not add −1,250.50 and 2,180.25 first. The losses are for 3 months, and the profits are for 5 months.')],
  turn: [
    { q: 'A plane flies at 31,500 feet. It goes down 1,850 feet each minute for 6 minutes, and then up 700 feet. How high is it now?', a: '21,100 feet',
      why: 'Step 1: The change in 6 minutes is 6 × (−1,850) = −11,100 feet.\nStep 2: Add it to the start: 31,500 − 11,100 = 20,400 feet.\nStep 3: Then the plane goes up: 20,400 + 700 = 21,100 feet.',
      wrong: [['19,700 feet', 'You subtracted the 700 feet. At the end, the plane goes up.'], ['30,350 feet', 'You counted the 1,850 feet only once. The plane goes down for 6 minutes.'], ['20,400 feet', 'That is the height after the 6 minutes. What happens then?']] },
    { q: 'What is the value of 6 − 3 × (−4.5 + 2)?', a: '13.5',
      why: 'Step 1: Work inside the parentheses first: −4.5 + 2 = −2.5.\nStep 2: Multiply: −3 × (−2.5) = 7.5.\nStep 3: Add: 6 + 7.5 = 13.5.',
      wrong: [['−7.5', 'You subtracted 3 from 6 first. Multiply before you subtract.'], ['−1.5', 'Check the sign: −3 × (−2.5) has two equal signs.'], ['25.5', 'Check the parentheses: −4.5 + 2 is −2.5, not −6.5.']] }],
  tip: 'Write one line for each step, and take the sign of every number with you.' });

T('conv', {
  emoji: '🔁', title: 'One amount, three forms',
  about: 'A fraction, a decimal and a percent can all name the same amount. The fraction bar means divide, and percent means “out of 100”. With these two facts, you can go from any form to any other.',
  hook: 'A fraction, a decimal and a percent can all name the same amount. We choose the form that fits the job. A tape measure shows 5/8, a calculator wants 0.625, and a sign in a store says 62.5%. Two facts take you from one form to another: the fraction bar means divide, and percent means “out of 100”.',
  pic: null, ask: 'A customer asks for 1 5/8 pounds of turkey. The scale in the store shows decimals. Which number should it show?',
  fig: { k: 'card', t: 'Turkey', s: 'The same weight in two forms', rows: [['The customer says', '1 5/8 pounds'], ['The scale shows', '? pounds']] },
  cap: 'The weight stays the same. Only the way you write it changes.',
  bridge: 'For the cash back, you changed a percent to a decimal. A scale shows decimals, too, but the customer asks for a mixed number. So now you change a fraction to a decimal.',
  steps: ['The whole number stays the same: 1 pound.', 'Change the fraction 5/8. The fraction bar means divide: 5 ÷ 8 = 0.625.', 'Put the two parts together: 1 + 0.625 = 1.625.', 'Ask if it makes sense. 5/8 is a little more than half, and 0.625 is a little more than 0.5. ✓'],
  ans: 'The scale should show 1.625 pounds.',
  watch: [
    w('percent to decimal', 'A credit card pays 1.5% cash back. The Rivera family spends $4,860 with this card in three months. How much cash back does the family get?',
      'You need the percent as a decimal. Percent means “out of 100”, so divide by 100: 1.5 ÷ 100 = 0.015. | Multiply by the money that the family spends: 0.015 × $4,860 = $72.90. | Check the size. 1% of $4,860 is $48.60, and 1.5% is one and a half times as much. ✓',
      'The Rivera family gets $72.90 cash back.', 'Do not type 1.5 into the calculator. 1.5 is 150%, and then the cash back would be more than the family spends.'),
    w('decimal to fraction', 'A computer plan says that a board is 2.375 inches wide. A carpenter’s tape measure shows eighths of an inch. Which mark does the carpenter need?',
      'The whole number stays the same: 2 inches. | Read the decimal by its places: 0.375 is 375 thousandths, or 375/1,000. | Simplify. Divide the top and the bottom by 125: 375/1,000 = 3/8. | Check with a division: 3 ÷ 8 = 0.375. ✓',
      'The carpenter needs the mark for 2 3/8 inches.', 'Do not write 0.375 as 3/75. The last digit stands in the thousandths place, so the bottom number is 1,000.')],
  turn: [
    { q: 'A bank pays 4.5% interest a year. How much interest does it pay for $2,600 in one year?', a: '$117',
      why: 'Step 1: Write the percent as a decimal: 4.5 ÷ 100 = 0.045.\nStep 2: Multiply by the money: 0.045 × $2,600 = $117.\nStep 3: The bank pays $117 in one year.',
      wrong: [['$1,170', 'You used 0.45, and that is 45%. What is 4.5 ÷ 100?'], ['$11,700', 'You used 4.5, and that is 450%. Percent means “out of 100”.'], ['$104', 'That is the interest for 4%. Half a percent is missing.']] },
    { q: 'A drill bit is 0.875 inch wide. Which fraction is on its box?', a: '7/8 inch',
      why: 'Step 1: 0.875 is 875 thousandths, or 875/1,000.\nStep 2: Divide the top and the bottom by 125: 875/1,000 = 7/8.\nStep 3: The box says 7/8 inch.',
      wrong: [['8/7 inch', '8/7 is more than 1 inch, and 0.875 is less than 1.'], ['3/4 inch', '3 ÷ 4 = 0.75. That is close, but it is not 0.875.'], ['5/8 inch', '5 ÷ 8 = 0.625. That is too narrow.']] }],
  lead: 'Some fractions give a decimal that never ends. In the next lesson, you compare numbers even when that happens.',
  tip: 'Two facts do all the work: the fraction bar means divide, and percent means “out of 100”.' }, {
  emoji: '🏀', title: 'Compare and order',
  about: 'Numbers in different forms are hard to compare. Write all of them as decimals with the same number of places. Some decimals end, and some repeat forever, such as 0.8333...',
  hook: 'Which is more, 5/6 or 83%? In different forms, it is hard to tell. So write both as decimals. Sometimes the division never ends: 5 ÷ 6 = 0.8333..., and the 3 repeats forever. We write a bar over the digit that repeats: 0.83̅. To compare, three or four places are usually enough.',
  pic: null, ask: 'A coach picks one player for the free throws. Who has the best record this season?',
  fig: { k: 'card', t: 'Free throws', s: 'Part of the shots that went in', rows: [['Ana', '35 of 42'], ['Bo', '0.8'], ['Cam', '83%']] },
  cap: 'The records are in three forms. Change all of them to decimals.',
  bridge: 'For the batteries, you changed every number to a decimal and compared the places. The next example does the same with the records of three basketball players.',
  steps: ['Ana made 35 of 42 shots. That is 35/42, and 35 ÷ 42 = 0.8333... The 3 repeats forever.', 'Bo’s record is a decimal already. Write it with three places: 0.800.', 'Cam’s 83% means 83 out of 100, so it is 0.830.', 'Compare the three decimals: 0.833 is more than 0.830, and 0.830 is more than 0.800.'],
  ans: 'Ana has the best record. She made about 83.3% of her free throws, compared to 83% for Cam and 80% for Bo.',
  watch: [
    w('put them in order', 'Three phones show how full their batteries are: 5/11, 45.4% and 0.45. Put them in order, from the least full to the most full.',
      'Write each one as a decimal. 5 ÷ 11 = 0.4545..., and the digits 45 repeat. | 45.4% is 45.4 ÷ 100 = 0.454. | Give each decimal four places: 0.4545, 0.4540 and 0.4500. | Compare: 0.4500 is the smallest, then comes 0.4540, and 0.4545 is the largest.',
      'From the least full to the most full, the order is 0.45, 45.4%, 5/11.', 'Do not stop after two places. All three numbers start with 0.45, so you must look at the next places.'),
    w('does it end?', 'A measuring program accepts only decimals that end. Which of these two lengths can you type exactly: 9/24 foot or 5/12 foot?',
      'Simplify first: 9/24 = 3/8. The fraction 5/12 is already in lowest terms. | Look at the prime factors of the bottom numbers. 8 = 2 × 2 × 2, and 12 = 2 × 2 × 3. | A decimal ends if the bottom number has only 2s and 5s as prime factors. 8 has only 2s, but 12 has a 3. | Check with a division: 3 ÷ 8 = 0.375, and 5 ÷ 12 = 0.41666...',
      'You can type 9/24 foot exactly, because it is 0.375. 5/12 foot repeats forever.', 'Do not decide before you simplify. 24 has a 3 in it, but in lowest terms the 3 is gone.')],
  turn: [
    { q: 'Four classes sold tickets for a show. Which class sold the greatest part of its tickets? Class 1: 5/6. Class 2: 0.83. Class 3: 83.5%. Class 4: 4/5.', a: 'Class 3, with 83.5%',
      why: 'Step 1: Write all of them as decimals with four places.\nStep 2: Class 1: 0.8333. Class 2: 0.8300. Class 3: 0.8350. Class 4: 0.8000.\nStep 3: 0.8350 is the greatest, so Class 3 sold the greatest part of its tickets.',
      wrong: [['Class 1, with 5/6', '5 ÷ 6 = 0.8333... Is there a larger decimal?'], ['Class 2, with 0.83', '0.83 is 0.8300. Compare the third place with the other classes.'], ['Class 4, with 4/5', '4 ÷ 5 = 0.8. Is there a larger decimal?']] },
    { q: 'Which of these fractions has a decimal that repeats?', a: '5/12',
      why: 'Step 1: Simplify first: 6/15 = 2/5. The others are in lowest terms.\nStep 2: 5, 20 = 2 × 2 × 5 and 16 = 2 × 2 × 2 × 2 have only 2s and 5s, so these decimals end.\nStep 3: 12 = 2 × 2 × 3 has a 3, so 5/12 = 0.41666... repeats.',
      wrong: [['6/15', 'Simplify first: 6/15 = 2/5. Does 2 ÷ 5 end?'], ['7/20', '20 = 2 × 2 × 5. It has only 2s and 5s, so the decimal ends.'], ['9/16', '16 = 2 × 2 × 2 × 2. It has only 2s, so the decimal ends.']] }],
  tip: 'To compare, write every number as a decimal and give all of them the same number of places.' });

T('word', {
  emoji: '🏦', title: 'From the story to the signs',
  about: 'Many real amounts can be below 0: a bank balance, a temperature, a place under the ground. In a word problem, you first decide which amounts are positive and which are negative. Then you write one expression and calculate.',
  hook: 'A story does not tell you the signs. You have to find them. Ask one question about every number: does it bring the amount up or down? Money that comes in, a rise and a profit are positive. Money that goes out, a drop and a loss are negative. When you have the signs, the rest is adding and multiplying that you already know.',
  pic: null, ask: 'At 7 a.m., the temperature is −12.5 °F. At 2 p.m., it is 19 °F. By how many degrees did the temperature change?',
  fig: { k: 'card', t: 'Weather station', s: 'One day in January', rows: [['7 a.m.', '−12.5 °F'], ['2 p.m.', '19 °F'], ['Change', '? degrees']] },
  cap: 'You know the start and the end. You are looking for the change.',
  bridge: 'Leo’s balance started above 0 and ended below it. The temperature below does the opposite. This time, you know the start and the end, and you look for the change.',
  steps: ['A change is always the end minus the start. The end is 19, and the start is −12.5: 19 − (−12.5).', 'Subtracting a negative number is the same as adding: 19 + 12.5 = 31.5.', 'Decide what the sign means. The change is positive, so it got warmer.', 'Check it on a thermometer: it is 12.5 degrees up to 0, and then 19 more. That makes 31.5. ✓'],
  ans: 'The temperature rose by 31.5 degrees.',
  watch: [
    w('money goes out', 'Leo has $84.50 in his bank account. On Monday, he pays $61.75 for sneakers with his card. On Tuesday, he pays $39.99 for a game. His bank lets the account go below $0. What is his balance now?',
      'Leo spends money, so both payments are negative: −61.75 and −39.99. | Put the two payments together: −61.75 + (−39.99) = −101.74. | Add them to the start: 84.50 + (−101.74). The signs are different, so subtract the sizes: 101.74 − 84.50 = 17.24. | 101.74 is the larger size, and it is negative. So the balance is −17.24.',
      'Leo’s balance is −$17.24. He owes the bank $17.24, because he spent more than he had.', 'Do not stop at “−17.24”. Say what the minus sign means in the story. Here it means that Leo owes money.'),
    w('the same change again and again', 'A drill for a water well starts 3.5 feet above the ground. It goes down 14.25 feet each hour. Where is the tip of the drill after 6 hours?',
      'The ground is at 0, so the start is 3.5. | Going down is negative, so each hour is a change of −14.25 feet. | The same change happens 6 times: 6 × (−14.25) = −85.5. | Add it to the start: 3.5 + (−85.5) = −82.',
      'After 6 hours, the tip of the drill is at −82 feet. That is 82 feet below the ground.', 'Do not forget the start. The drill moves 85.5 feet, but the first 3.5 feet are above the ground.')],
  turn: [
    { q: 'A bike shop makes a profit of $1,840 in March and a loss of $2,315 in April. What is the total for the two months?', a: '−$475',
      why: 'Step 1: A profit is positive, and a loss is negative: 1,840 + (−2,315).\nStep 2: The signs are different, so subtract the sizes: 2,315 − 1,840 = 475.\nStep 3: The loss is the larger size, so the total is −$475. The shop lost $475 in the two months.',
      wrong: [['$475', 'The size is right. Which is larger, the profit or the loss?'], ['$4,155', 'You added the two sizes. A loss is negative.'], ['−$4,155', 'You counted both months as a loss. March was a profit.']] },
    { q: 'A walk-in freezer is at 3.5 °C when it is turned on. The temperature drops 2.25 degrees each hour. What is the temperature after 6 hours?', a: '−10 °C',
      why: 'Step 1: The change in 6 hours is 6 × (−2.25) = −13.5 degrees.\nStep 2: Add it to the start: 3.5 + (−13.5) = −10.\nStep 3: So the temperature is −10 °C after 6 hours.',
      wrong: [['−13.5 °C', 'That is the change in 6 hours. The freezer starts at 3.5 °C.'], ['1.25 °C', 'You used only one hour. It drops 2.25 degrees in EACH hour.'], ['17 °C', 'You went up. The temperature drops.']] }],
  lead: 'Now you can turn a story into signs. In the next lesson, the answer is not only a number. You use the number to decide something.',
  tip: 'Before you calculate, ask: “Will my answer be above 0 or below 0?” At the end, check if it is.' }, {
  emoji: '⚖️', title: 'Several steps and a decision',
  about: 'Real problems have several steps, and they often end with a decision. Find the amount first, compare it with the limit, and then answer the question in words.',
  hook: 'Can she pay for it? Is there enough water? Did the store make money? A question like this needs a number first and a decision after it. So work in two parts. First find the amount, one step at a time. Then compare it with the limit in the story, and say what it means.',
  pic: null, ask: 'Dana’s bank charges a fee when the balance is below $0. On Friday, Dana also wants to buy a jacket for $75. Can she pay for it without going below $0?',
  fig: { k: 'card', t: 'Dana’s account', s: 'Balance on Monday: $142.75', rows: [['Groceries', '−$96.30'], ['Paycheck', '+$210.00'], ['Electric bill', '−$187.60'], ['Balance on Friday', '?']] },
  cap: 'Start with Monday’s balance, and go down the card line by line.',
  bridge: 'For the water tank, there was a limit of 150 gallons. For Dana’s account, the limit is $0. Find the balance first, and then compare.',
  steps: ['Take away the groceries: 142.75 − 96.30 = 46.45 dollars.', 'Add the paycheck: 46.45 + 210 = 256.45 dollars.', 'Take away the electric bill: 256.45 − 187.60 = 68.85 dollars. This is the balance on Friday.', 'Now decide. The jacket costs $75, and 68.85 − 75 = −6.15. That is below 0.'],
  ans: 'No, Dana cannot buy the jacket on Friday. She has only $68.85, so she is $6.15 short.',
  watch: [
    w('stop before the limit', 'A water tank on a farm holds 1,200 gallons, and it is 5/8 full. The farm uses 86.5 gallons each day. At least 150 gallons must stay in the tank in case of a fire. For how many full days is there enough water?',
      'Find the water in the tank: 5/8 of 1,200 is 1,200 ÷ 8 × 5 = 750 gallons. | Find how much the farm may use: 750 − 150 = 600 gallons. | Divide by the water for one day: 600 ÷ 86.5 is about 6.9. | Only full days count, so there is enough for 6 days.',
      'There is enough water for 6 full days. On the seventh day, the tank would go below 150 gallons.', 'Do not round 6.9 up to 7. On the seventh day, the farm would need water that must stay in the tank.'),
    w('an average with losses', 'A small store writes down its result for each month: −$1,245.50, −$318.25, $960 and $2,173.75. What is the average (mean) result for one month?',
      'Add the two losses: −1,245.50 + (−318.25) = −1,563.75. | Add the two profits: 960 + 2,173.75 = 3,133.75. | Put both together: −1,563.75 + 3,133.75 = 1,570. | Divide by the 4 months: 1,570 ÷ 4 = 392.50.',
      'On average, the store makes a profit of $392.50 a month, even though two of the months were losses.', 'Do not leave out the minus signs. Without them, the two losses would count as profits.')],
  turn: [
    { q: 'A fuel tank holds 640 gallons, and it is 3/4 full. A generator uses 52.5 gallons each day. At least 100 gallons must stay in the tank. For how many full days is there enough fuel?', a: '7 days',
      why: 'Step 1: The tank has 640 ÷ 4 × 3 = 480 gallons.\nStep 2: The generator may use 480 − 100 = 380 gallons.\nStep 3: 380 ÷ 52.5 is about 7.2.\nStep 4: Only full days count, so there is enough fuel for 7 days.',
      wrong: [['8 days', 'Check it: 8 × 52.5 = 420 gallons. May the generator use that much?'], ['9 days', 'You forgot the 100 gallons that must stay in the tank.'], ['10 days', 'You started with a full tank. It is only 3/4 full.']] },
    { q: 'At midnight on five days, a thermometer shows −6.5 °C, −2 °C, 3.5 °C, −8 °C and 0.5 °C. What is the average (mean) temperature?', a: '−2.5 °C',
      why: 'Step 1: Add the numbers below 0: −6.5 + (−2) + (−8) = −16.5.\nStep 2: Add the numbers above 0: 3.5 + 0.5 = 4.\nStep 3: Put both together: −16.5 + 4 = −12.5.\nStep 4: Divide by 5: −12.5 ÷ 5 = −2.5. The average is −2.5 °C.',
      wrong: [['2.5 °C', 'The size is right. Is the sum positive or negative?'], ['−4.1 °C', 'You counted all five temperatures as negative. Two of them are above 0.'], ['−2 °C', 'That is the median, the middle number. For the mean, add all five and divide.']] }],
  tip: 'Read the question again at the end. Does your answer say yes or no, how many full days, or how much money?' });

T('exp', {
  hook: 'An exponent is a short way to write repeated multiplication: 2³ means 2 × 2 × 2. The exponent only counts how many times the base is used as a factor. Each law on this page is just a quick way of counting factors, so you never have to learn it by heart without knowing why it works.',
  bridge: 'The tablet problem used two laws: you added exponents to multiply, and you subtracted them to divide. The box below shows both laws again and one more, and the steps explain why they work.',
  watch: [
    w('', 'Computers count in powers of 2. A school has 2⁵ tablets, and each one has 2³⁵ bytes of free space. One photo takes about 2²² bytes. How many photos fit on all of the tablets together? Write the answer as a power of 2.',
      'Find the free space on all of the tablets: 2⁵ tablets times 2³⁵ bytes. | 2⁵ has 5 factors of 2, and 2³⁵ has 35 more. Together there are 5 + 35 = 40 factors: 2⁴⁰ bytes. | “How many fit” means divide by the size of one photo: 2⁴⁰ ÷ 2²². | 22 factors on the bottom cancel 22 factors on the top: 40 − 22 = 18. That leaves 2¹⁸.',
      'About 2¹⁸ photos fit on the tablets. That is 262,144 photos.', 'Do not multiply the bases. 2⁵ × 2³⁵ is not 4⁴⁰. You only count factors of 2, so the base stays 2.'),
    w('a power of a power', 'Simplify (2³)².',
      'The exponent 2 outside says: use 2³ as a factor two times. So (2³)² = 2³ × 2³. | Count the factors of 2: 3 + 3 = 6. That is the same as 3 × 2. | (2³)² = 2⁶ = 64.',
      '(2³)² = 2⁶ = 64', 'Do not add the exponents here. You add them in 2³ × 2², but you multiply them in (2³)². If you forget which is which, write out the factors.')],
  ex: { q: 'A shipping box is a cube. Each edge is 4² inches long, so its volume is (4²)³ cubic inches. Which power of 4 is equal to that?', a: '4⁶', why: 'Step 1: The exponent 3 outside says: use 4² as a factor three times. (4²)³ = 4² × 4² × 4².\nStep 2: Count the factors of 4: 2 + 2 + 2 = 6, or 3 × 2 = 6.\nStep 3: So the volume is 4⁶ cubic inches.\nWhy not 4⁵? You add exponents only when you multiply two powers, as in 4² × 4³.' },
  wrong: ['4⁵', '12²', '64⁶'],
  tip: 'Not sure which rule to use? Write the powers out with small numbers and count the factors.' });

T('roots', {
  hook: 'To find the area of a square room, you multiply the side by itself. A square root goes the other way: you know the area, and you want the side. The square root of 81 is 9, because a square with sides of 9 has an area of 81.',
  bridge: 'You knew the area of the court and went back to its side. That is a square root. The steps show what the sign √ means and which squares are worth knowing by heart.',
  watch: [
    w('', 'A school paints a square game court. It covers 256 square feet. The coach wants tape along all four sides, and one roll of tape is 60 feet long. Is one roll enough?',
      'The court is a square, so side × side = 256. The side is √256. | Try numbers: 15 × 15 = 225 is too small, and 16 × 16 = 256 fits. So each side is 16 feet long. | Tape goes around the court: 4 × 16 = 64 feet. | Compare with the roll: 64 feet is more than 60 feet.',
      'No, one roll is not enough. The coach needs 64 feet of tape, and that is 4 feet more than one roll has.', 'Do not divide 256 by 4 to get the side. That works when you know the distance around, but 256 is the area.'),
    w('between two whole numbers', 'A square garden has an area of 150 square yards. Between which two whole numbers is the length of its side?',
      '150 is not a perfect square, so look for the perfect squares next to it. | 12 × 12 = 144 is just below 150, and 13 × 13 = 169 is above it. | So √150 is between 12 and 13. It is close to 12, because 150 is much closer to 144.',
      'The side is between 12 and 13 yards long, just a little more than 12.')],
  ex: { q: 'A square patio has an area of 225 square feet. How long is one side?', a: '15 feet', why: 'Step 1: The patio is a square, so side × side = 225.\nStep 2: 15 × 15 = 225, so √225 = 15.\nStep 3: One side of the patio is 15 feet long.\nWhy not 56.25 feet? That is 225 ÷ 4. You divide by 4 only when you know the distance around.' },
  wrong: ['56.25 feet', '112.5 feet', '25 feet'],
  tip: 'Check a square root by multiplying it by itself. You must get the number under the √ sign.' });

T('abs', {
  hook: 'Absolute value answers one question: how far is this number from 0? If you walk 5 blocks east or 5 blocks west, you have walked 5 blocks both times. In the same way |5| = 5 and |−5| = 5. A distance is never negative, so an absolute value is never negative.',
  bridge: 'The drone and the diver were on opposite sides of 0, and you needed the distance of each one from 0. The number line shows the same idea with −5 and 5, and the steps tell you what the bars | | mean.',
  watch: [
    w('', 'A drone hovers 35 feet above a lake. Right below it, a diver is at −48 feet. How far apart are the drone and the diver?',
      'The surface of the water is 0. | The diver is |−48| = 48 feet from the surface. | The drone is |35| = 35 feet from the surface. | They are on opposite sides of 0, so add the two distances: 48 + 35 = 83.',
      'The drone and the diver are 83 feet apart.', 'Do not subtract 48 − 35. That works only when both are on the same side of 0.'),
    w('on the same side of 0', 'The floor of a cave is at −310 feet. A ledge in the cave is at −125 feet. A climber goes from the floor to the ledge. How far up does the climber go?',
      'Both places are below 0. The floor is 310 feet down, and the ledge is 125 feet down. | They are on the same side of 0, so subtract the distances: 310 − 125 = 185. | Check: −310 + 185 = −125. ✓',
      'The climber goes up 185 feet.')],
  ex: { q: 'One winter morning it was 27 degrees below zero in a town in Minnesota. That is −27°F. How many degrees is that away from 0°F?', a: '27 degrees', why: 'Step 1: “How far away from 0” asks for the absolute value: |−27|.\nStep 2: −27 is 27 steps from 0, so |−27| = 27.\nStep 3: The temperature is 27 degrees away from 0°F.\nWhy not −27? A distance has no minus sign. The minus sign only tells on which side of 0 it is.' },
  wrong: ['−27 degrees', '0 degrees', '54 degrees'],
  tip: 'Different sides of 0: add the distances. Same side of 0: subtract them.' });

T('primef', {
  hook: 'Every whole number greater than 1 is either prime or built from primes by multiplying. That gives two useful tools. The greatest common factor (GCF) is the biggest number that divides both numbers. The least common multiple (LCM) is the smallest number that both of them divide into.',
  bridge: 'For the cookout you needed the LCM, the first number on both lists of multiples. Its partner is the GCF, the greatest number on both lists of factors. The box below shows the factors of 12 and 18, and the steps use these numbers for both.',
  watch: [
    w('', 'Veggie dogs come in packs of 10, and buns come in packs of 8. For a cookout, Mr. Hall wants the same number of dogs and buns, with none left over. What is the fewest of each that he can buy? How many packs of each is that?',
      'The number of dogs is a multiple of 10, and the number of buns is a multiple of 8. So you need a multiple of both: the LCM. | Multiples of 10: 10, 20, 30, 40. | Multiples of 8: 8, 16, 24, 32, 40. | 40 is the first number on both lists. | Packs of dogs: 40 ÷ 10 = 4. Packs of buns: 40 ÷ 8 = 5.',
      'Mr. Hall needs at least 40 dogs and 40 buns. That is 4 packs of dogs and 5 packs of buns.', 'Do not use the GCF. The GCF of 10 and 8 is 2, but nobody can buy only 2 buns out of a pack of 8. When two things grow until they match, use the LCM.'),
    w('when you split things up', 'For a charity run, the student council has 84 granola bars and 126 bottles of water. They pack bags that are all the same, and they use everything. What is the greatest number of bags? What is in each one?',
      'The number of bags must divide both 84 and 126. The greatest one is the GCF. | Factors of 84: 1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42, 84. | 84 does not divide 126, but 42 does: 126 ÷ 42 = 3. So the GCF is 42. | In each bag: 84 ÷ 42 = 2 granola bars and 126 ÷ 42 = 3 bottles.',
      'They can pack 42 bags, each with 2 granola bars and 3 bottles of water.')],
  ex: { q: 'A florist has 48 roses and 72 tulips. She wants to make as many equal bunches as possible and use every flower. How many bunches can she make?', a: '24', why: 'Step 1: She splits flowers into equal bunches, so the number of bunches must divide both 48 and 72. The greatest one is the GCF.\nStep 2: 24 divides both: 48 ÷ 24 = 2 and 72 ÷ 24 = 3. No larger number does.\nStep 3: She can make 24 bunches, each with 2 roses and 3 tulips.\nWhy not 12? With 12 bunches she uses every flower, too, but she can make more.' },
  wrong: ['12', '144', '120'],
  tip: 'Splitting into equal groups? Use the GCF. Waiting for two things to match? Use the LCM.' });

T('sci', {
  hook: 'Scientists work with numbers like 150,000,000 kilometers, the distance to the Sun. All those zeros are easy to miscount. Scientific notation writes the number as a number from 1 up to 10, times a power of 10: 1.5 × 10⁸. The exponent tells you at a glance how big the number is.',
  bridge: 'In the screw problem, the numbers were already in scientific notation. The box below shows how a very large and a very small number get there. The steps start with that, and then they show how to calculate.',
  watch: [
    w('', 'A company made 4.8 × 10⁹ screws last year. It sells them in boxes of 1.5 × 10³ screws. How many boxes did it fill?',
      'You want to know how many boxes fit in the total, so divide: (4.8 × 10⁹) ÷ (1.5 × 10³). | Divide the front numbers: 4.8 ÷ 1.5 = 3.2. | Divide the powers of 10. Three factors of 10 cancel, so subtract the exponents: 9 − 3 = 6. | The result is 3.2 × 10⁶.',
      'The company filled 3.2 × 10⁶ boxes. That is 3,200,000 boxes.', 'Do not divide the exponents. Divide the front numbers, but subtract the exponents: 9 − 3 = 6, not 9 ÷ 3 = 3.'),
    w('when the front number gets too big', 'A printer makes 6.5 × 10⁵ dots each second. How many dots does it make in 4 × 10² seconds?',
      'Multiply the front numbers: 6.5 × 4 = 26. | Add the exponents: 10⁵ × 10² = 10⁷. | 26 × 10⁷ is the right amount, but the front number must be less than 10. | Write 26 as 2.6 × 10. That gives one more factor of 10: 2.6 × 10⁸.',
      'The printer makes 2.6 × 10⁸ dots.')],
  ex: { q: 'A stadium has 82,500 seats. Which is this number in scientific notation?', a: '8.25 × 10⁴', why: 'Step 1: The front number must be at least 1 and less than 10, so it is 8.25.\nStep 2: The decimal point moves 4 places from 82,500 to 8.25, so the exponent is 4.\nStep 3: 82,500 = 8.25 × 10⁴.\nWhy not 82.5 × 10³? It is the same amount, but 82.5 is not less than 10.' },
  wrong: ['82.5 × 10³', '8.25 × 10³', '0.825 × 10⁵'],
  tip: 'Large numbers have positive exponents. Numbers between 0 and 1 have negative exponents.' }, {
  hook: '“How many times as large?” is a division question. The Sun is about 1.5 × 10⁸ km from us, and the Moon is about 3.8 × 10⁵ km. Subtracting would tell how much farther the Sun is. Dividing tells how many times as far: about 400 times.',
  watch: [
    w('', 'About 8 × 10⁹ people live on Earth. A city has about 2 × 10⁶ people. How many times as large as the city is the population of Earth?',
      '“How many times as large” means divide: (8 × 10⁹) ÷ (2 × 10⁶). | Front numbers: 8 ÷ 2 = 4. | Powers of 10: subtract the exponents, 9 − 6 = 3. | 4 × 10³ = 4,000.',
      'The population of Earth is about 4,000 times as large as the population of the city.', 'Do not divide the exponents. 10⁹ ÷ 10⁶ means 9 factors of 10 over 6 factors of 10, and 3 are left.'),
    w('when the front number gets too small', 'A phone can store 2 × 10¹⁰ bytes of music. One song uses 5 × 10⁶ bytes. How many songs fit?',
      'Divide the front numbers: 2 ÷ 5 = 0.4. | Subtract the exponents: 10 − 6 = 4. That gives 0.4 × 10⁴. | 0.4 is less than 1, so move one factor of 10 over: 0.4 × 10⁴ = 4 × 10³.',
      'About 4 × 10³ songs fit. That is 4,000 songs.')],
  ex: { q: 'One star is 9 × 10⁸ miles wide. A planet is 3 × 10⁴ miles wide. How many times as wide as the planet is the star?', a: '3 × 10⁴ times', why: 'Step 1: “How many times as wide” means divide: (9 × 10⁸) ÷ (3 × 10⁴).\nStep 2: Front numbers: 9 ÷ 3 = 3. Exponents: 8 − 4 = 4.\nStep 3: The star is 3 × 10⁴ = 30,000 times as wide as the planet.\nWhy not 3 × 10²? That comes from 8 ÷ 4. The exponents are subtracted.' },
  wrong: ['3 × 10² times', '6 × 10⁴ times', '3 × 10¹² times'],
  tip: 'Say the answer in words too: 10³ is “thousands”, and 10⁶ is “millions”. Then you can hear if it makes sense.' });

/* ---------- Expressions and equations ---------- */
T('expr', {
  emoji: '🧮', title: 'Combine like terms',
  about: 'Two expressions are equivalent if they have the same value for every number you put in for x. To make an expression short, put the like terms together: x-terms with x-terms, and numbers with numbers.',
  hook: 'Two expressions are equivalent if they have the same value for every number you put in for x. To simplify means to write the shortest one. You can put 4x and 3x together, because both count x’s: that makes 7x. You cannot put 4x and 3 together, because 3 is only a number. Terms that you can put together are called like terms.',
  pic: null, ask: 'A soccer team orders jerseys two times. Every jersey costs x dollars. Which expression shows the price of both orders together?',
  fig: { k: 'card', t: 'Team orders', s: 'Each jersey: x dollars', rows: [['First order', '4 jerseys + $30 shipping'], ['Second order', '3 jerseys + $18 shipping'], ['Both together', '?']] },
  cap: 'You do not know the price of a jersey yet, so call it x.',
  bridge: 'For the gym passes, you subtracted one expression from another. For these two orders, you add. Look for the like terms again.',
  steps: ['Write each order with x: the first one costs 4x + 30, and the second one costs 3x + 18.', 'Put the x-terms together. 4 jerseys and 3 jerseys are 7 jerseys: 4x + 3x = 7x.', 'Put the numbers together: 30 + 18 = 48.', 'Test it with a real price. If a jersey costs $45, the orders cost 4 × 45 + 30 = 210 and 3 × 45 + 18 = 153. Together, that is 363. And 7 × 45 + 48 = 363. ✓'],
  ans: 'Both orders together cost 7x + 48 dollars.',
  watch: [
    w('subtract an expression', 'At a gym, x is the price of one month in dollars. The adult yearly pass costs 12x − 40 dollars, because you get $40 off. The student yearly pass costs 10x + 15 dollars, because a student pays for only 10 months and for a $15 card. How much more does the adult pass cost?',
      '“How much more” means that you subtract the whole student price: (12x − 40) − (10x + 15). | You take away both parts of the student price, so both signs change: 12x − 40 − 10x − 15. | Put the x-terms together: 12x − 10x = 2x. | Put the numbers together: −40 − 15 = −55.',
      'The adult pass costs 2x − 55 dollars more than the student pass.', 'Do not write −40 + 15. The parentheses mean that you take away 10x and also take away 15.'),
    w('decimals and a double minus', 'Simplify (−3.5x + 8) − (1.25x − 12).',
      'Take away both terms of the second expression. Taking away −12 is the same as adding 12: −3.5x + 8 − 1.25x + 12. | Put the x-terms together: −3.5x − 1.25x = −4.75x. | Put the numbers together: 8 + 12 = 20.',
      '(−3.5x + 8) − (1.25x − 12) = −4.75x + 20', 'Do not change only the first sign. The minus sign in front of the parentheses changes every sign inside.')],
  turn: [
    { q: 'Phone plan A costs 35x + 60 dollars for x months, and plan B costs 28x + 95 dollars. Which expression shows how much more plan A costs than plan B?', a: '7x − 35',
      why: 'Step 1: “How much more” means that you subtract the whole plan B: 35x + 60 − 28x − 95.\nStep 2: Put the x-terms together: 35x − 28x = 7x.\nStep 3: Put the numbers together: 60 − 95 = −35.\nStep 4: Plan A costs 7x − 35 dollars more.',
      wrong: [['7x + 155', 'You took away 28x, but you added the 95. Take away both terms.'], ['7x + 35', 'Check the sign: 60 − 95.'], ['63x + 155', 'You added the two plans. “How much more” means that you subtract.']] },
    { q: 'Simplify (2.5x − 6) − (4x − 1.5).', a: '−1.5x − 4.5',
      why: 'Step 1: Take away both terms: 2.5x − 6 − 4x + 1.5.\nStep 2: Put the x-terms together: 2.5x − 4x = −1.5x.\nStep 3: Put the numbers together: −6 + 1.5 = −4.5.\nStep 4: The result is −1.5x − 4.5.',
      wrong: [['−1.5x − 7.5', 'What is taking away −1.5 the same as?'], ['1.5x − 4.5', 'Check the sign: 2.5 − 4.'], ['6.5x − 7.5', 'You added the two expressions. There is a minus sign between them.']] }],
  lead: 'Now you can put like terms together. In the next lesson, a number stands in front of the parentheses.',
  tip: 'Test your answer. Put the same number for x into the first expression and into yours. The two values must match.' }, {
  emoji: '📦', title: 'Multiply out and factor',
  about: 'A number in front of parentheses multiplies every term inside. That is the distributive property. Factoring goes the other way: you take out a number that all of the terms have in common.',
  hook: 'Think of 24 students who each get the same package: a shirt and a print. All 24 pay for a shirt, and all 24 pay for a print. So the number in front of the parentheses multiplies every term inside, not only the first one. This is called the distributive property. If you go back the other way, you factor.',
  pic: null, ask: 'Each of 24 students buys a shirt for x dollars and a print for $4.50. Which expression without parentheses shows the whole bill?',
  fig: { k: 'card', t: 'Class order', s: '24 students', rows: [['Shirt, each', 'x dollars'], ['Print, each', '$4.50'], ['Whole bill', '24(x + 4.50)']] },
  cap: 'One student pays x + 4.50 dollars. There are 24 of them.',
  bridge: 'In the last problem, the −6 multiplied both terms. In this class order, the number in front tells how many students pay.',
  steps: ['The bill is 24 times what one student pays: 24(x + 4.50).', 'All 24 students pay for a shirt: 24 × x = 24x.', 'All 24 students pay for a print: 24 × 4.50 = 108.', 'Write both parts: 24x + 108. Test it with a shirt for $10: 24 × 14.50 = 348, and 240 + 108 = 348. ✓'],
  ans: 'The whole bill is 24x + 108 dollars.',
  watch: [
    w('a negative number in front', 'Write −6(2.5x − 4) + 9x in simplest form.',
      'Multiply the first term: −6 × 2.5x = −15x. | Multiply the second term, and take its sign with it: −6 × (−4) = 24. | Now the expression is −15x + 24 + 9x. | Put the x-terms together: −15x + 9x = −6x.',
      '−6(2.5x − 4) + 9x = −6x + 24', 'Do not write −15x − 24. Two negative numbers have a positive product, so −6 × (−4) is +24.'),
    w('factoring goes the other way', 'A coach orders the same gear for each of 12 players. The bill is 24x + 36 dollars, where x is the price of one pair of socks. What does each player get?',
      'Each player gets the same, so write the bill as 12 times something. | Divide both terms by 12: 24x ÷ 12 = 2x, and 36 ÷ 12 = 3. | Write the 12 in front: 12(2x + 3). | Multiply out to check: 12 × 2x = 24x, and 12 × 3 = 36. ✓',
      'The bill is 12(2x + 3) dollars. Each player gets two pairs of socks and something else for $3.', 'Do not divide only the first term. The 12 players share both parts of the bill.')],
  turn: [
    { q: 'Simplify −4(1.5x − 7) + 10x.', a: '4x + 28',
      why: 'Step 1: Multiply both terms by −4: −4 × 1.5x = −6x, and −4 × (−7) = 28.\nStep 2: Now the expression is −6x + 28 + 10x.\nStep 3: Put the x-terms together: −6x + 10x = 4x. The result is 4x + 28.',
      wrong: [['4x − 28', 'Check the sign: −4 × (−7).'], ['4x − 7', 'The −4 multiplies the second term, too.'], ['−16x + 28', 'Check the x-terms: −6x + 10x.']] },
    { q: 'Eight friends go to a climbing gym together. The bill is 56x + 72 dollars, where x is the price of one hour. Everybody pays the same. Which expression shows the bill in 8 equal parts?', a: '8(7x + 9)',
      why: 'Step 1: Divide both terms by 8: 56x ÷ 8 = 7x, and 72 ÷ 8 = 9.\nStep 2: Write the 8 in front: 8(7x + 9).\nStep 3: So each friend pays for 7 hours, and $9 more, for example for shoes.',
      wrong: [['8(7x + 72)', 'You divided only the first term by 8.'], ['4(14x + 18)', 'This has the right value, but it shows 4 equal parts. There are 8 friends.'], ['128x', '56x and 72 are not like terms, so they stay apart.']] }],
  tip: 'The number in front of the parentheses visits every term inside. If you factor, multiply out again to check.' });

T('eq', {
  emoji: '⚖️', title: 'Undo two steps',
  about: 'An equation says that two amounts are equal. To find x, undo what was done to it, the last step first. Do the same thing to both sides, so that they stay equal.',
  hook: 'An equation is like a scale that balances: the left side is worth as much as the right side. You want x to stand alone. So you take away everything around it, and you do the same thing to both sides, so that the scale stays level. Undo the last step first. In the morning, you put on your socks and then your shoes. In the evening, the shoes come off first.',
  pic: null, ask: 'Eight crates of the same kind stand on a wooden pallet. The pallet weighs 85 pounds. Together, everything weighs 1,045 pounds. How much does one crate weigh?',
  fig: { k: 'card', t: 'Truck scale', s: 'All crates weigh the same', rows: [['Pallet', '85 pounds'], ['8 crates', '8x'], ['=Together', '1,045 pounds']] },
  cap: 'x is the weight of one crate. The scale shows 8x + 85 = 1,045.',
  bridge: 'For the climbing gym, you took away the fee for joining first. Here you take away the pallet first. The two steps are the same.',
  steps: ['Look at what was done to x: it was multiplied by 8, and then 85 was added. The 85 came last, so undo it first.', 'Take away 85 from both sides: 8x = 960. The 8 crates weigh 960 pounds without the pallet.', 'Now undo the 8. Divide both sides by 8: x = 120.', 'Put it back in to check: 8 × 120 = 960, and 960 + 85 = 1,045. ✓'],
  ans: 'One crate weighs 120 pounds.',
  watch: [
    w('a fee that you pay once', 'A climbing gym charges $45 once to join. After that, each class costs $18.50. Dana has paid $211.50 in all. How many classes did she take?',
      'Let c be the number of classes. The classes cost 18.50c dollars, and joining cost $45: 18.50c + 45 = 211.50. | Take away the $45 from both sides: 18.50c = 166.50. This is what Dana paid for classes only. | Divide both sides by the price of one class, 18.50: c = 9. | Check it: 9 × 18.50 = 166.50, and 166.50 + 45 = 211.50. ✓',
      'Dana took 9 classes.', 'Do not divide $211.50 by $18.50 first. A part of the money was for joining, not for classes.'),
    w('with parentheses', 'Three friends go to the movies. Each one buys a ticket and popcorn for $8.75. Together, they pay $69.75. What does one ticket cost?',
      'Let x be the price of one ticket. Each friend pays x + 8.75, so all three pay 3(x + 8.75) = 69.75. | Divide both sides by 3: x + 8.75 = 23.25. This is what one friend pays. | Take away the popcorn from both sides: x = 14.50. | Check it: 14.50 + 8.75 = 23.25, and 3 × 23.25 = 69.75. ✓',
      'One movie ticket costs $14.50.', 'Do not take away only one popcorn from the $69.75. There are three of them in it.')],
  turn: [
    { q: 'Ben joins a swim club. He pays $60 once and $12.50 for each visit. So far, he has paid $247.50. How many visits is that?', a: '15 visits',
      why: 'Step 1: Let v be the number of visits: 12.50v + 60 = 247.50.\nStep 2: Take away the $60: 12.50v = 187.50.\nStep 3: Divide by 12.50: v = 15. So Ben has paid for 15 visits.',
      wrong: [['19.8 visits', 'You divided the whole $247.50 by $12.50. What part of it is not for visits?'], ['24.6 visits', 'You added the $60. It is already a part of the $247.50.'], ['3.4 visits', 'You divided by $72.50. The $60 is paid only once.']] },
    { q: 'Solve 4(x + 12.5) = 74.', a: 'x = 6',
      why: 'Step 1: Divide both sides by 4: x + 12.5 = 18.5.\nStep 2: Take away 12.5 from both sides: x = 6.\nStep 3: Check it: 6 + 12.5 = 18.5, and 4 × 18.5 = 74.',
      wrong: [['x = 15.375', 'You took away 12.5 before you divided. First undo the 4 in front of the parentheses.'], ['x = 31', 'You added 12.5. To undo an addition, subtract.'], ['x = 18.5', 'That is x + 12.5. One step is missing.']] }],
  lead: 'Now you can solve the equation. In the next lesson, you get only a story or a price card, and you write the equation yourself.',
  tip: 'Put your answer back into the first equation. If both sides match, you know that you are right.' }, {
  emoji: '🎳', title: 'From a story to an equation',
  about: 'Many costs have two parts. One part is paid once, and the other part is paid again for each hour, each mile or each game. The second part is multiplied by the unknown number.',
  hook: 'Many real costs have two parts. One part you pay once, like the shoes at a bowling alley. The other part you pay again and again, for every game, every hour or every mile. Look for the words “each”, “every” and “per”. They tell you which number is multiplied by the unknown.',
  pic: null, ask: 'Lee goes bowling and pays $34.50 in all. The card shows the prices. How many games did Lee play?',
  fig: { k: 'card', t: 'Bowling alley', s: 'Prices for one person', rows: [['Shoes, once', '$5.50'], ['Each game', '$7.25'], ['=Lee paid', '$34.50']] },
  cap: 'The $5.50 is paid once. The $7.25 is paid again for every game.',
  bridge: 'A plumber’s bill has a part you pay once and a part that grows. So does an evening at a bowling alley.',
  steps: ['Say what the letter stands for: g is the number of games.', 'Each game costs $7.25, so g games cost 7.25g dollars. The shoes cost $5.50 once. Together: 7.25g + 5.50 = 34.50.', 'Take away the shoes from both sides: 7.25g = 29. Lee paid $29 for games.', 'Divide by the price of one game: 29 ÷ 7.25 = 4, so g = 4.'],
  ans: 'Lee played 4 games.',
  watch: [
    w('a price for each hour', 'A plumber charges $95 to come to the house. Then she charges $110 for every hour of work. The bill is $397.50. How long did she work?',
      'Let h be the number of hours. The $95 is paid once, and the $110 is paid for each hour: 110h + 95 = 397.50. | Take away the $95 from both sides: 110h = 302.50. This is the money for her time. | Divide by 110: h = 2.75. | 0.75 of an hour is 0.75 × 60 = 45 minutes.',
      'The plumber worked 2.75 hours. That is 2 hours and 45 minutes.', 'Do not divide the bill by $205, the two prices together. You pay the $95 only once, no matter how long she stays.'),
    w('an amount that goes down', 'Mia had $150 on a gift card. She uses it to pay for music, and that costs $17.99 a month. Now $42.06 is left. How many months has she paid for?',
      'Let m be the number of months. She started with $150 and loses $17.99 each month: 150 − 17.99m = 42.06. | Take away 150 from both sides: −17.99m = −107.94. | Divide both sides by −17.99: m = 6. | Check it: 6 × 17.99 = 107.94, and 150 − 107.94 = 42.06. ✓',
      'Mia has paid for 6 months.', 'Do not lose the minus sign in front of 17.99m. It says that the money on the card gets less.')],
  turn: [
    { q: 'An electrician charges $85 to come to the house and $96 for each hour of work. The bill is $325. How long did the work take?', a: '2.5 hours',
      why: 'Step 1: Let h be the number of hours: 96h + 85 = 325.\nStep 2: Take away the $85: 96h = 240.\nStep 3: Divide by 96: h = 2.5. The work took 2.5 hours.',
      wrong: [['3.4 hours', 'You divided the whole bill by 96. What part of it is not for the hours?'], ['1.8 hours', 'You divided by 181, the two prices together. The $85 is paid only once.'], ['4.3 hours', 'You added the $85. It is already a part of the bill.']] },
    { q: 'A pool has 2,400 gallons of water in it. A pump takes out 135 gallons each hour. Now 1,050 gallons are left. For how many hours has the pump been on?', a: '10 hours',
      why: 'Step 1: Let h be the number of hours: 2,400 − 135h = 1,050.\nStep 2: Find how much water is gone: 2,400 − 1,050 = 1,350, so 135h = 1,350.\nStep 3: Divide by 135: h = 10. The pump has been on for 10 hours.',
      wrong: [['7.8 hours', 'You divided the water that is LEFT by 135. How much water is gone?'], ['17.8 hours', 'That would empty the whole pool. How much water is still in it?'], ['25.6 hours', 'You added the two amounts of water. How much is gone?']] }],
  tip: 'First write down what the letter stands for. Then you know what your answer means at the end.' });

T('ineq', {
  emoji: '🎡', title: 'Find all of the answers',
  about: 'An inequality has many answers, not only one. “At most” means this number or less (≤), and “at least” means this number or more (≥). You solve it with the same steps as an equation.',
  hook: 'An equation usually has one answer. An inequality has many. If an elevator may carry at most 2,500 pounds, then 2,500 pounds are fine, and so is everything below. “At most” and “no more than” mean ≤. “At least” means ≥. The line under the sign says that the number itself is allowed, too. You solve an inequality with the same steps as an equation.',
  pic: null, ask: 'Jo has $50 for the fair. The sign shows the prices. How many rides can Jo take at most?',
  fig: { k: 'card', t: 'County fair', s: 'Jo has $50.00', rows: [['Entrance, once', '$12.00'], ['Each ride', '$4.75'], ['Rides', 'at most ?']] },
  cap: 'The entrance and the rides together may cost at most $50.',
  bridge: 'In the elevator, the weight had a limit. At the fair, money is the limit. The steps are the same.',
  steps: ['Say what the letter stands for: r is the number of rides. The rides cost 4.75r dollars.', 'The entrance and the rides may cost at most $50: 4.75r + 12 ≤ 50.', 'Take away the 12 from both sides: 4.75r ≤ 38.', 'Divide both sides by 4.75: r ≤ 8. This number is positive, so the sign stays as it is.', 'Check it: 8 rides cost 8 × 4.75 + 12 = 50. ✓ With 9 rides, it would be $54.75, and that is too much.'],
  ans: 'Jo can take at most 8 rides.',
  watch: [
    w('at most', 'A freight elevator may carry at most 2,500 pounds. A worker who weighs 185 pounds rides up with boxes of 42.5 pounds each. How many boxes can go with the worker?',
      'Let b be the number of boxes. The boxes and the worker together may weigh at most 2,500 pounds: 42.5b + 185 ≤ 2,500. | Take away the worker from both sides: 42.5b ≤ 2,315. | Divide both sides by 42.5: b ≤ 54.5 (rounded). | Only whole boxes count, and 55 boxes would be too heavy. So round down to 54.',
      'At most 54 boxes can go up with the worker.', 'Do not forget the worker. If you divide 2,500 by 42.5, you get 58 boxes, and then the elevator is too heavy.'),
    w('at least', 'Ken wants to buy a bike for $600. He has $85 and saves $35 each week. After how many weeks does he have enough money?',
      'Let w be the number of weeks. He needs at least $600: 85 + 35w ≥ 600. | Take away 85 from both sides: 35w ≥ 515. | Divide both sides by 35: w ≥ 14.7 (rounded). | After 14 weeks, he has only $575. So round up to 15.',
      'Ken has enough money after 15 weeks.', 'Do not always round down. “At most” means round down, and “at least” means round up.')],
  turn: [
    { q: 'A small elevator may carry at most 1,000 pounds. Two movers weigh 365 pounds together. Each box weighs 42.5 pounds. How many boxes can go up with the two movers?', a: '14 boxes',
      why: 'Step 1: Let b be the number of boxes: 42.5b + 365 ≤ 1,000.\nStep 2: Take away the movers: 42.5b ≤ 635.\nStep 3: Divide by 42.5: b ≤ 14.9 (rounded).\nStep 4: Only whole boxes count, so at most 14 boxes can go up.',
      wrong: [['15 boxes', 'Check it: 15 × 42.5 + 365 = 1,002.5 pounds. Is that allowed?'], ['23 boxes', 'You forgot the two movers.'], ['32 boxes', 'You added the movers to the limit. They take away some of the room.']] },
    { q: 'Mia wants to earn at least $450 for a trip. She already has $120, and she gets $18 an hour for babysitting. How many full hours must she work?', a: '19 hours',
      why: 'Step 1: Let h be the number of hours: 18h + 120 ≥ 450.\nStep 2: Take away the $120: 18h ≥ 330.\nStep 3: Divide by 18: h ≥ 18.3 (rounded).\nStep 4: With 18 hours, she has only $444. So she must work 19 hours.',
      wrong: [['18 hours', 'Check it: 18 × 18 + 120 = 444. Is that at least $450?'], ['25 hours', 'You forgot the $120 that she already has.'], ['32 hours', 'You added the $120 to the goal. She already has this money.']] }],
  lead: 'So far, you divided by positive numbers, and the sign stayed. The next lesson shows what happens with a negative number.',
  tip: 'Test your answer: try the last number that works and the next one. One must fit, and the other must not.' }, {
  emoji: '🔄', title: 'When the sign turns around',
  about: 'If you multiply or divide both sides of an inequality by a negative number, the sign turns around. An open circle on the number line means that the number itself is not an answer.',
  hook: 'Start with something that is true: 2 < 5. Multiply both sides by −1, and you get −2 and −5. Which one is less now? −5 is, because it is farther to the left. So 2 < 5 turns into −2 > −5. This happens every time you multiply or divide both sides by a negative number: the sign turns around.',
  pic: null, ask: 'Solve −4x + 10 < 34. Which numbers are answers?',
  fig: { k: 'zline', from: -10, to: 2, ray: { x: -6, dir: '>', closed: false } },
  cap: 'This picture shows all of the answers. The steps show how you find them.',
  bridge: 'For the tank, the sign turned around because you divided by −175. Here it happens again, and a picture shows the answers.',
  steps: ['Take away 10 from both sides: −4x < 24. You only subtracted, so the sign stays.', 'Divide both sides by −4. It is negative, so < turns into >: x > −6.', 'Draw it. −6 itself is not an answer, so the circle at −6 is open. The larger numbers are answers, so the arrow goes to the right.', 'Test a number on the arrow, such as 0: −4 × 0 + 10 = 10, and 10 < 34 is true. ✓'],
  ans: 'All numbers greater than −6 are answers: x > −6.',
  watch: [
    w('an amount that goes down', 'A water tank for horses has 2,500 gallons in it. The horses drink 175 gallons a day. The farmer always wants at least 750 gallons in the tank. For how many days can she wait before she fills it again?',
      'After d days, 2,500 − 175d gallons are left. That must be at least 750: 2,500 − 175d ≥ 750. | Take away 2,500 from both sides: −175d ≥ −1,750. | Divide both sides by −175. It is negative, so ≥ turns into ≤: d ≤ 10. | Check it: after 10 days, 2,500 − 1,750 = 750 gallons are left. After 11 days, there are only 575. ✓',
      'She can wait at most 10 days.', 'Do not forget to turn the sign around. d ≥ 10 would mean that there is enough water only after day 10, and that makes no sense.'),
    w('below the water', 'A small submarine is at −120 feet. It goes down 45 feet each minute. It must not go below −750 feet. For how many minutes can it go down?',
      'After m minutes, the submarine is at −120 − 45m. That must not be less than −750: −120 − 45m ≥ −750. | Add 120 to both sides: −45m ≥ −630. | Divide both sides by −45. It is negative, so ≥ turns into ≤: m ≤ 14.',
      'The submarine can go down for at most 14 minutes.', 'Do not turn the sign around when you add 120. Only multiplying or dividing by a negative number turns it around.')],
  turn: [
    { q: 'Ava has $200 on a gift card. Lunch costs her $14.50 a week. She wants to keep at least $40 on the card. For how many weeks can she buy lunch?', a: '11 weeks',
      why: 'Step 1: Let w be the number of weeks: 200 − 14.50w ≥ 40.\nStep 2: Take away 200: −14.50w ≥ −160.\nStep 3: Divide by −14.50, and turn the sign around: w ≤ 11.03 (rounded).\nStep 4: So she can buy lunch for 11 weeks.',
      wrong: [['12 weeks', 'Check it: 200 − 12 × 14.50 = 26. Is that at least $40?'], ['13 weeks', 'You forgot the $40 that she wants to keep.'], ['16 weeks', 'You added the $40 to the $200. She wants to keep $40 of it.']] },
    { q: 'Solve −5x − 8 ≥ 27.', a: 'x ≤ −7',
      why: 'Step 1: Add 8 to both sides: −5x ≥ 35.\nStep 2: Divide by −5, and turn the sign around: x ≤ −7.\nStep 3: Test −10: −5 × (−10) − 8 = 42, and 42 ≥ 27 is true.',
      wrong: [['x ≥ −7', 'You divided by a negative number. What happens to the sign?'], ['x ≤ 7', 'Check the sign of the number: 35 ÷ (−5).'], ['x ≤ −3.8', 'You subtracted 8. What undoes the − 8?']] }],
  tip: 'Test one easy number, such as 0, in the first inequality. It shows at once if your sign points the right way.' });

T('twovar', {
  hook: 'In many situations, one amount depends on another. The longer you rent a bike, the more you pay. The hours are the independent variable: you choose them. The cost is the dependent variable: it follows from the hours. A table, a graph and an equation can all show the same rule.',
  pic: null, fig: { k: 'fgr', xl: 'Hours', yl: 'Cost ($)', xm: 3, ym: 50, xs: 1, ys: 5, ln: [[[0, 5], [3, 50]]], dots: [[0, 5], [1, 20], [2, 35], [3, 50]] },
  cap: 'Renting a bike. The line starts at $5, for the helmet. Then it goes up $15 for each hour.',
  bridge: 'The pool problem started with a table. This time you start with a graph. It shows what a shop charges for a bike and a helmet, and the steps turn it into an equation.',
  steps: ['Ask which amount depends on the other. The cost depends on the hours. So the hours, h, are the independent variable, and the cost, c, is the dependent variable.', 'Read the first dot. At 0 hours the cost is already $5. That is the helmet, and you pay for it once.', 'Read the next dots: $20, $35 and $50. The cost goes up $15 for every hour.', 'Write both parts as one rule: c = 15h + 5.', 'Check it with the last dot. For 3 hours, 15 × 3 + 5 = 50. ✓'],
  watch: [
    w('from a table to an equation', 'A heater warms a swimming pool. After 1, 2 and 3 hours, the water is 63.5°F, 65°F and 66.5°F. Write an equation for the temperature t after h hours. How warm will the water be after 8 hours if it goes on like this?',
      'From one hour to the next, the temperature goes up 1.5 degrees. So the equation has 1.5h. | Test it at hour 1: 1.5 × 1 = 1.5, but the water was 63.5°F. The difference is 62, so t = 1.5h + 62. The water was 62°F at the start. | Test another hour. Hour 3: 1.5 × 3 + 62 = 66.5. ✓ | Hour 8: 1.5 × 8 + 62 = 74.',
      'The equation is t = 1.5h + 62. After 8 hours the water will be 74°F.', 'Do not test only one row. t = 63.5h works for hour 1, but for hour 2 it gives 127°F.'),
    w('using the equation', 'A bike and a helmet cost c = 15h + 5 dollars for h hours. Ty has $72.50. For how many hours can he rent them?',
      'The $72.50 is the cost, so put it in for c: 72.50 = 15h + 5. | Take away the $5 for the helmet: 67.50 = 15h. | Divide by $15 an hour: h = 4.5.',
      'Ty can rent the bike and the helmet for 4.5 hours.')],
  ex: { q: 'A taxi costs $4.50 to start, plus $3.25 for each mile, m. Which equation gives the cost, c?', a: 'c = 3.25m + 4.50', why: 'Step 1: The cost depends on the miles, so c stands alone on one side.\nStep 2: The $3.25 is paid for each mile, so it is multiplied by m.\nStep 3: The $4.50 is paid once, so it is added: c = 3.25m + 4.50.\nWhy not c = 7.75m? Then you would pay the start fee again for every mile.' },
  wrong: ['c = 4.50m + 3.25', 'c = 7.75m', 'm = 3.25c + 4.50'],
  tip: 'Finish the sentence “The ... depends on the ...”. The second word is the independent variable, and it goes on the x-axis.' });

T('slope', {
  hook: 'Slope is a rate of change. It tells how much y changes when x goes up by 1. On a graph of distance and time, the slope is the speed. On a graph of money and weeks, it is how much you save each week. A steeper line means a faster change.',
  bridge: 'The candle’s line went down, so its slope was negative. The line in the picture goes up. The steps show how to count the slope between the two points A and B.',
  steps: ['Slope is rise ÷ run, or (change in y) ÷ (change in x).', 'Go from A(0, −1) to B(2, 3). The rise is 3 − (−1) = 4, and the run is 2 − 0 = 2.', 'Divide: 4 ÷ 2 = 2. When x goes up by 1, y goes up by 2.', 'The line goes up to the right, so the slope is positive. A line that goes down to the right has a negative slope, and a flat line has a slope of 0.', 'The line crosses the y-axis at −1. With the slope 2, its equation is y = 2x − 1.'],
  watch: [
    w('', 'A candle is 8.5 inches tall after it has burned for 1 hour. After 4 hours it is 6.25 inches tall. The graph of its height is a line. What is the slope, and what does it mean?',
      'The two points are (1, 8.5) and (4, 6.25): hours first, then height. | Change in height: 6.25 − 8.5 = −2.25. The candle lost 2.25 inches. | Change in time: 4 − 1 = 3 hours. | Slope = −2.25 ÷ 3 = −0.75.',
      'The slope is −0.75. The candle gets 0.75 inch shorter every hour.', 'Keep the same order on the top and on the bottom. If you start with the second point for y, start with it for x, too.'),
    w('from an equation', 'A pool is being filled. Its depth in inches after x hours is y = 1.5x + 6. What do the 1.5 and the 6 tell you?',
      'In y = mx + b, m is the slope, and b is the value of y when x = 0. | m = 1.5: the depth goes up 1.5 inches each hour. | b = 6: the water was already 6 inches deep at the start.',
      'The slope 1.5 means that the water rises 1.5 inches an hour. The 6 means that the pool had 6 inches of water at the start.')],
  ex: { q: 'A graph shows how far Kay has cycled. It has hours on the x-axis and miles on the y-axis, and it goes through (0, 0) and (2.5, 30). What is the slope of the line?', a: '12', why: 'Step 1: The rise is 30 − 0 = 30 miles, and the run is 2.5 − 0 = 2.5 hours.\nStep 2: Slope = rise ÷ run = 30 ÷ 2.5 = 12.\nStep 3: It means that Kay cycles 12 miles every hour.\nWhy not 75? That is 30 × 2.5. A rate “per hour” comes from dividing.' },
  wrong: ['75', '27.5', 'about 0.08'],
  tip: 'Say the slope with its units: “12 miles per hour”. Then you know what the number means.' });

/* ---------- Ratios, proportions and percents ---------- */
T('prop', {
  title: 'Write and solve a proportion',
  about: 'A proportion is an equation that says two ratios are equal. You use it when you know one pair of numbers, such as 3 cups of mix for 14 pancakes, and want the missing number in another pair with the same ratio.',
  hook: 'A recipe keeps its taste if you make everything twice, or 25 times. The ratio of rice to people stays the same. A proportion is an equation that says two ratios are equal. If you know three of the four numbers, you can find the fourth.',
  pic: null, ask: 'A school cooks rice for 150 people. How many cups of rice does it need?',
  fig: { k: 'card', t: 'Rice', s: 'From the back of the bag', rows: [['2 cups of rice', 'serves 6 people'], ['? cups of rice', 'serves 150 people']] },
  cap: 'Both lines have the same ratio of cups to people.',
  bridge: 'With the pancakes, you multiplied both numbers by 25. The rice below works in the same way. The steps show how to write the proportion and how to solve it.',
  steps: ['Choose an order, for example cups over people, and keep it on both sides: 2/6 = c/150.', 'Compare the two numbers you know that belong together. 150 ÷ 6 = 25, so there are 25 times as many people.', 'Then the school needs 25 times as much rice: 2 × 25 = 50.', 'Ask if it makes sense. More people need more rice, and 50 cups is more than 2 cups. ✓'],
  ans: 'The school needs 50 cups of rice for 150 people.',
  watch: [
    w('make it many times', 'A bag of pancake mix says that 3 cups of mix make 14 pancakes. A school wants to serve 350 pancakes at a breakfast. How many cups of mix does it need?',
      'Write both ratios in the same order, cups over pancakes: 3/14 = x/350. | Compare the pancakes: 350 ÷ 14 = 25, so the school makes the recipe 25 times. | It needs 25 times as much mix: 3 × 25 = 75. | Check: 75/350 simplifies to 3/14. ✓',
      'The school needs 75 cups of pancake mix.', 'Do not change the order. If the cups are on top on the left, they must be on top on the right.'),
    w('first find the amount for one', 'A painter used 5 gallons of paint for 1,875 square feet of wall. How many gallons does the painter need for 3,000 square feet?',
      'Here 3,000 ÷ 1,875 is not a whole number, so find the amount for ONE gallon first. | One gallon covers 1,875 ÷ 5 = 375 square feet. | Now find how many times 375 fits into 3,000: 3,000 ÷ 375 = 8. | Check: a larger wall needs more paint, and 8 is more than 5. ✓',
      'The painter needs 8 gallons of paint for 3,000 square feet.', 'Do not add the same number to both parts. The wall is 1,125 square feet larger, but the paint does not grow by 1,125 gallons.')],
  turn: [
    { q: 'A label says, "Mix 4 ounces of plant food with 5 gallons of water." A gardener fills a tank with 60 gallons of water. How many ounces of plant food does the gardener need?', a: '48 ounces',
      why: 'Step 1: Write both ratios in the same order, ounces over gallons: 4/5 = x/60.\nStep 2: Compare the gallons: 60 ÷ 5 = 12, so there is 12 times as much water.\nStep 3: The gardener needs 12 times as much plant food: 4 × 12 = 48 ounces.',
      wrong: [['59 ounces', 'You added 55 to both numbers. Compare by dividing: how many times does 5 fit into 60?'], ['75 ounces', 'The order changed. On the left, the ounces are on top. Where must they be on the right?'], ['12 ounces', 'That is how many times as much water there is. Now use it for the 4 ounces.']] },
    { q: 'A phone uses 18% of its battery for 4 hours of music. At this rate, how much of the battery does it use for 7 hours of music?', a: '31.5%',
      why: 'Step 1: 7 ÷ 4 is not a whole number, so find the amount for one hour first: 18 ÷ 4 = 4.5. The phone uses 4.5% in one hour.\nStep 2: For 7 hours, multiply: 7 × 4.5 = 31.5.\nStep 3: The phone uses 31.5% of its battery for 7 hours of music.',
      wrong: [['21%', 'You added 3 for the 3 extra hours. How much does the phone use in EACH hour?'], ['4.5%', 'That is the amount for one hour. The question asks about 7 hours.'], ['36%', 'That is the amount for 8 hours. The question asks about 7 hours.']] }],
  lead: 'You can now solve a proportion with "how many times as much" or with the amount for one. The next lesson shows a way that works with any numbers.',
  tip: 'Before you compute, decide if the answer must be larger or smaller than the number you know. More people need more rice.' }, {
  emoji: '✖️', title: 'Multiply across',
  hook: 'Sometimes the numbers in a proportion do not fit together well. Then you can multiply across the equal sign. In a true proportion, both products are the same: 3/5 = 12/20, and 3 × 20 = 60, and 5 × 12 = 60. These two products are called cross products.',
  pic: null, ask: 'A truck used 9 gallons of gas for the first 207 miles of a trip. How many gallons does it need for the whole trip?',
  fig: { k: 'card', t: 'Trip log', s: 'White truck', rows: [['207 miles', '9 gallons'], ['621 miles (whole trip)', '? gallons']], h: ['Distance', 'Gas'] },
  cap: 'The truck uses gas at the same rate for the whole trip.',
  bridge: 'In the example, the cross products helped you find one missing number. The trip log below works the same way, with larger numbers.',
  steps: ['Write both ratios in the same order, gallons over miles: 9/207 = x/621.', 'Multiply across the equal sign: 207 × x = 9 × 621.', 'Work out the product you know: 9 × 621 = 5,589. So 207x = 5,589.', 'Divide both sides by 207: x = 5,589 ÷ 207 = 27.'],
  ans: 'The truck needs 27 gallons of gas for the whole trip of 621 miles.',
  watch: [
    w('decimals', 'A pharmacy mixes a syrup. It uses 2.5 grams of sugar for every 40 milliliters of water. How many grams of sugar does it use for 300 milliliters of water?',
      'Write the proportion, grams over milliliters: 2.5/40 = x/300. | Multiply across: 40 × x = 2.5 × 300 = 750. | Divide both sides by 40: x = 750 ÷ 40 = 18.75. | Check: 300 milliliters is much more than 40, and 18.75 is much more than 2.5. ✓',
      'The pharmacy uses 18.75 grams of sugar for 300 milliliters of water.', 'Do not multiply the two top numbers. Multiply the top of one side by the bottom of the other side.'),
    w('compare, then decide', 'A 40-pound bag of grass seed covers 6,400 square feet. A sports field has 57,600 square feet. The school has 350 pounds of seed. Is that enough?',
      'Write the proportion, pounds over square feet: 40/6,400 = x/57,600. | Multiply across: 6,400 × x = 40 × 57,600 = 2,304,000. | Divide by 6,400: x = 360. So the field needs 360 pounds. | Compare with what the school has: 360 − 350 = 10.',
      'No, it is not enough. The field needs 360 pounds of seed, and the school has only 350. It needs 10 more pounds.', 'Do not stop at 360. The question asks if the seed is enough, so compare 360 with 350.')],
  turn: [
    { q: 'Solve the proportion: 4.5/12 = x/20', a: 'x = 7.5',
      why: 'Step 1: Multiply across the equal sign: 12 × x = 4.5 × 20.\nStep 2: The right side is 90, so 12x = 90.\nStep 3: Divide both sides by 12: x = 90 ÷ 12 = 7.5.',
      wrong: [['x = 12.5', 'You added 8 to both numbers. Multiply across the equal sign instead.'], ['x = 90', 'That is 4.5 × 20. One step is missing: what is x if 12 times x is 90?'], ['x = 2.7', 'You multiplied 4.5 by 12. Which number stands across from 4.5?']] },
    { q: 'A machine wraps 260 candy bars in 8 minutes. A store orders 1,500 candy bars, and the truck leaves in 45 minutes. Will the order be ready in time?', a: 'No, the machine needs about 46 minutes.',
      why: 'Step 1: Write the proportion, minutes over candy bars: 8/260 = x/1,500.\nStep 2: Multiply across: 260 × x = 8 × 1,500 = 12,000.\nStep 3: Divide by 260: x is about 46.2 minutes.\nStep 4: The truck leaves in 45 minutes, so the order will not be ready in time.',
      wrong: [['Yes, the machine needs about 32 minutes.', '260 ÷ 8 = 32.5 is the number of candy bars in one minute. How many minutes do 1,500 bars take?'], ['Yes, the machine needs exactly 45 minutes.', '45 minutes is when the truck leaves. How long does the machine need?'], ['No, the machine needs about 188 minutes.', 'You divided 1,500 by 8. How many candy bars does the machine wrap in one minute?']] }],
  lead: 'You now have three ways: how many times as much, the amount for one, and multiplying across. Choose the one that fits the numbers best.',
  tip: 'Draw a big X over the equal sign. The two numbers on each line of the X are multiplied.' });

T('propr', {
  title: 'Tables and equations',
  about: 'Two amounts are proportional if one is always the same number times the other, like the price of gas and the gallons you buy. This number is called the constant of proportionality. You can see it in a table, in an equation and on a graph.',
  hook: 'Two amounts are proportional if one is always the same number times the other. If every gallon of gas costs the same, the price and the gallons are proportional. The number you multiply by is called the constant of proportionality, k.',
  pic: null, ask: 'Here is what three drivers paid at the same gas station. Is the cost proportional to the gallons? If it is, what is the equation?',
  fig: { k: 'xy', hx: 'Gallons (x)', hy: 'Cost $ (y)', x: [2, 5, 12], y: ['6.30', '15.75', '37.80'] },
  cap: 'Three drivers at one gas station',
  bridge: 'Hours and pay were proportional. Now look at a table from a gas station. The steps show how to test it, and how the table and the equation belong together.',
  steps: ['Divide the cost by the gallons in every column: 6.30 ÷ 2 = 3.15, 15.75 ÷ 5 = 3.15 and 37.80 ÷ 12 = 3.15.', 'It is the same number every time, so the cost is proportional to the gallons, and k = 3.15.', 'The number k is also the unit rate. It means that one gallon costs $3.15.', 'Write the equation y = kx. Here it is y = 3.15x.'],
  ans: 'Yes, the cost is proportional to the gallons. The equation is y = 3.15x, because every gallon costs $3.15.',
  watch: [
    w('a table', 'Nora’s pay slips say: 4 hours, $58.00. 6.5 hours, $94.25. 9 hours, $130.50. Is her pay proportional to her hours? If it is, write an equation.',
      'Divide the pay by the hours on every slip. | 58.00 ÷ 4 = 14.50, 94.25 ÷ 6.5 = 14.50 and 130.50 ÷ 9 = 14.50. | It is 14.50 every time, so the pay is proportional to the hours. | 14.50 is the constant of proportionality. It is what she earns in one hour, so the equation is y = 14.50x.',
      'Yes, her pay is proportional to her hours. The equation is y = 14.50x, where x is the hours and y is the pay in dollars.', 'Do not check only two slips. They can match by luck, and the third one can break the pattern.'),
    w('a starting fee breaks it', 'A taxi charges $4.50 to start and $3.25 for each mile. Is the cost proportional to the miles?',
      'Find some costs: 1 mile costs $7.75, and 2 miles cost $11.00. | Divide the cost by the miles: 7.75 ÷ 1 = 7.75, but 11.00 ÷ 2 = 5.50. | The results are different. | The reason is the $4.50: you pay it even for 0 miles.',
      'No, the cost is not proportional to the miles, because every ride has a $4.50 starting fee.', 'Do not say yes just because every mile costs the same. Always ask if something is paid before the first mile.')],
  turn: [
    { q: 'A machine fills bottles. After 4 minutes it has filled 1,480 bottles, after 7 minutes 2,590 bottles, and after 12 minutes 4,440 bottles. Which equation gives the number of bottles, y, after x minutes?', a: 'y = 370x',
      why: 'Step 1: Divide the bottles by the minutes: 1,480 ÷ 4 = 370, 2,590 ÷ 7 = 370 and 4,440 ÷ 12 = 370.\nStep 2: It is 370 every time, so the bottles are proportional to the minutes, and k = 370.\nStep 3: The equation is y = 370x. The machine fills 370 bottles in one minute.',
      wrong: [['y = 1,480x', '1,480 bottles belong to 4 minutes. How many does the machine fill in ONE minute?'], ['x = 370y', 'The letters are switched. After one minute, which letter should be 370?'], ['y = x + 1,476', 'This fits only the first pair. Try 7 minutes: does it give 2,590?']] },
    { q: 'A gym charges $25 to join and then $18 for every month. Is the total cost proportional to the months?', a: 'No, because you pay $25 to join.',
      why: 'Step 1: After 1 month, the total is $25 + $18 = $43. After 2 months, it is $25 + $36 = $61.\nStep 2: Divide the cost by the months: 43 ÷ 1 = 43, but 61 ÷ 2 = 30.50.\nStep 3: The results are different, so the cost is not proportional to the months. The reason is the $25 that you pay to join.',
      wrong: [['Yes, because every month costs $18.', 'Every month does cost the same. But is something paid before the first month?'], ['Yes, because the cost goes up every month.', 'Many things go up and are not proportional. Divide the cost by the months after 1 month and after 2 months.'], ['No, because $18 is less than $25.', 'The answer is no, but the size of the two prices does not matter. What do you pay for 0 months?']] }],
  lead: 'You can now test a table and a story. In the next lesson, you test a graph.',
  tip: 'Ask what happens at 0. If 0 of one amount does not give 0 of the other, they are not proportional.' }, {
  emoji: '📈',
  hook: 'You can see a proportional relationship on a graph. It is a straight line, and it goes through (0, 0), because 0 of one amount gives 0 of the other. The point where x = 1 is the most useful one: its height is the unit rate.',
  pic: null, ask: 'The graph shows how far a hiker has walked. Is the distance proportional to the time, and how fast does the hiker walk?',
  fig: { k: 'fgr', xl: 'Hours', yl: 'Miles', xm: 4, ym: 12, xs: 1, ys: 1, ln: [[[0, 0], [4, 10]]], dots: [[0, 0], [1, 2.5], [2, 5], [4, 10]] },
  cap: 'A hiker’s trip',
  bridge: 'The cyclist’s line went through (0, 0), but the line of the savings jar did not. The graph below shows a hiker. The steps tell you what to look for on any graph.',
  steps: ['Is the line straight? Yes. All the dots lie on one line.', 'Does it go through (0, 0)? Yes. In 0 hours the hiker walks 0 miles. So the distance is proportional to the time.', 'Find the dot where x = 1. Its height is 2.5. That is the unit rate, the miles for one hour.', 'If the graph has no easy dot at x = 1, use another one and divide y by x: at (4, 10), 10 ÷ 4 = 2.5.'],
  ans: 'Yes, the distance is proportional to the time. The hiker walks 2.5 miles per hour, and the point (1, 2.5) shows it.',
  watch: [
    w('read the unit rate', 'A graph shows how far a cyclist has gone. It is a straight line from (0, 0) to (2.5, 35), with hours on the x-axis and miles on the y-axis. How fast does the cyclist ride?',
      'The line is straight and goes through (0, 0), so the distance is proportional to the time. | Speed is the miles for ONE hour: 35 ÷ 2.5 = 14. | On the graph, the point with x = 1 has a height of 14.',
      'The cyclist rides 14 miles per hour. The point (1, 14) on the line shows it.', 'Do not read 35 as the speed. The point (2.5, 35) means 35 miles in 2.5 hours, not in one hour.'),
    w('straight, but not proportional', 'Another graph shows the dollars in a savings jar after x weeks. It is a straight line through (0, 45), (1, 70) and (2, 95). Is the money proportional to the weeks?',
      'Look at x = 0. The line starts at 45, not at 0. | So there were $45 in the jar before the first week. | Dividing shows it, too: 70 ÷ 1 = 70, but 95 ÷ 2 = 47.5. The results are not equal.',
      'No. Even though the line is straight, the money is not proportional to the weeks, because the line does not go through (0, 0).', 'Do not stop when you see a straight line. Look at the point where x is 0, too.')],
  turn: [
    { q: 'A graph shows the water from a kitchen faucet, with minutes on the x-axis and gallons on the y-axis. It is a straight line through (0, 0) and (4, 8.8). How many gallons does the faucet give in one minute?', a: '2.2 gallons',
      why: 'Step 1: The line is straight and goes through (0, 0), so the gallons are proportional to the minutes.\nStep 2: Divide the gallons by the minutes: 8.8 ÷ 4 = 2.2.\nStep 3: So the faucet gives 2.2 gallons in one minute. The point (1, 2.2) is on the line.',
      wrong: [['4.8 gallons', 'You subtracted 4 from 8.8. To find the gallons for one minute, share the 8.8 gallons equally among the 4 minutes.'], ['about 0.45 gallon', 'You divided the minutes by the gallons. Which number tells the water?'], ['35.2 gallons', 'You multiplied. In one minute there is less water than in 4 minutes.']] },
    { q: 'A graph shows the cost of a school trip, with students on the x-axis and dollars on the y-axis. It is a straight line through (0, 150), (10, 400) and (20, 650). Is the cost proportional to the number of students?', a: 'No, because the line starts at $150.',
      why: 'Step 1: Look at x = 0. The line starts at (0, 150), not at (0, 0).\nStep 2: So the trip costs $150 even before the first student signs up. It may be the price of the bus.\nStep 3: Dividing shows it, too: 400 ÷ 10 = 40, but 650 ÷ 20 = 32.50. So the cost is not proportional to the number of students.',
      wrong: [['Yes, because the line is straight.', 'A straight line is only half of the test. Where does this line start?'], ['Yes, because every student adds $25.', 'Every student does add $25. But what does the trip cost with 0 students?'], ['No, because the cost goes up too fast.', 'The answer is no, but it does not matter how fast the cost goes up. Look at the point where x is 0.']] }],
  lead: 'A proportional relationship can be a table, an equation or a graph. In all three, look for the same number: the amount for one.',
  tip: 'Put your finger on x = 1 and go up to the line. The height you read is the unit rate.' });

T('propw', {
  emoji: '🛒',
  title: 'Go through the amount for one',
  about: 'Many everyday problems have a rate that stays the same: a price per pound, miles per hour, cups per batch. Find the amount for one first. Then you can multiply to get any other amount.',
  hook: 'Many everyday problems have a rate that stays the same: a price per pound, miles per hour, cups per batch. One idea solves them all. Find the amount for ONE, and then multiply. If you know what 1 pound costs, you know the price of any number of pounds.',
  pic: null, ask: 'A family buys 3 pounds of ground turkey for $17.97. What would 7 pounds cost at the same price per pound?',
  fig: { k: 'card', t: 'Ground turkey', s: 'Same price for every pound', rows: [['3 pounds', '$17.97'], ['1 pound', '?'], ['7 pounds', '?']] },
  cap: 'Go from 3 pounds to 1 pound, and then from 1 pound to 7 pounds.',
  bridge: 'For the almonds, you found the price of one pound at each store. The next example uses the same idea to go from the price of 3 pounds of ground turkey to the price of 7 pounds.',
  steps: ['You know the price of 3 pounds, and you want the price of 7 pounds. Go through ONE pound.', 'Divide to get the price of one pound: $17.97 ÷ 3 = $5.99. This is the unit rate.', 'Multiply by the pounds you want: 7 × $5.99 = $41.93.', 'Ask if it makes sense. 7 pounds is more than twice 3 pounds, and $41.93 is more than twice $17.97. ✓'],
  ans: '7 pounds of ground turkey would cost $41.93.',
  watch: [
    w('compare two stores', 'Two stores sell the same almonds. At Green Market, 3 pounds cost $20.25. At City Foods, 5 pounds cost $32.50. Mr. Ortiz needs 8 pounds. How much does he save if he goes to the cheaper store?',
      'Find the price of one pound at Green Market: $20.25 ÷ 3 = $6.75. | Find the price of one pound at City Foods: $32.50 ÷ 5 = $6.50. That is cheaper. | The difference is $6.75 − $6.50 = $0.25 for each pound. | For 8 pounds: 8 × $0.25 = $2.00.',
      'Mr. Ortiz saves $2.00 at City Foods. There he pays $52.00 instead of $54.00 at Green Market.', 'Do not compare $20.25 with $32.50. Those are prices for different amounts.'),
    w('with fractions', 'A recipe uses 3/4 cup of sugar for 2 batches of cookies. For a bake sale, a class wants to make 5 batches. How much sugar does it need?',
      'Find the sugar for one batch: 3/4 ÷ 2 = 3/8 cup. | Five batches need 5 × 3/8 = 15/8 cups. | Write it as a mixed number. 8/8 is one whole cup, and 7/8 is left, so 15/8 = 1 7/8.',
      'The class needs 1 7/8 cups of sugar for 5 batches.', 'Do not multiply 3/4 by 5. The 3/4 cup is for two batches, not for one.')],
  turn: [
    { q: 'A plane flies 1,380 miles in 3 hours. At this speed, how far does it fly in 7 hours?', a: '3,220 miles',
      why: 'Step 1: Find the miles for one hour: 1,380 ÷ 3 = 460.\nStep 2: Multiply by 7 hours: 7 × 460 = 3,220.\nStep 3: The plane flies 3,220 miles in 7 hours.',
      wrong: [['1,384 miles', 'You added the 4 extra hours to the miles. How far does the plane fly in ONE hour?'], ['460 miles', 'That is the distance for one hour. The question asks about 7 hours.'], ['9,660 miles', 'The 1,380 miles are for 3 hours, not for one.']] },
    { q: 'A painter uses 2 1/2 gallons of paint for 4 rooms of the same size. How much paint do 10 rooms need?', a: '6 1/4 gallons',
      why: 'Step 1: Find the paint for one room: 2 1/2 ÷ 4 = 2.5 ÷ 4 = 0.625 gallon.\nStep 2: Multiply by 10 rooms: 10 × 0.625 = 6.25.\nStep 3: 6.25 is 6 1/4, so 10 rooms need 6 1/4 gallons of paint.',
      wrong: [['8 1/2 gallons', 'You added 6 for the 6 extra rooms. Does one room need a whole gallon?'], ['25 gallons', 'The 2 1/2 gallons are for 4 rooms, not for one.'], ['5 gallons', 'That is the paint for 8 rooms. The question asks about 10.']] }],
  lead: 'You can now go through one to any amount. In the next lesson, the problem has a second part: a limit, or something that you can buy only as a whole.',
  tip: 'Write the unit next to every number: dollars per pound, cups per batch. The units tell you what to divide by.' }, {
  emoji: '🧭', title: 'Problems with a second step',
  hook: 'Real problems often do not end with the proportion. You may have to compare the result with a limit, keep something back, or buy whole cans and boxes. So solve in two parts. First find the amount you need. Then go back to the question and ask what it wants to know.',
  pic: null, ask: 'A driver starts a trip of 420 miles with a full tank. Can the car make the trip without a stop for gas?',
  fig: { k: 'card', t: 'Car notes', s: 'Blue van', rows: [['Last trip', '195 miles, 7.5 gallons'], ['Tank when full', '18 gallons'], ['Next trip', '420 miles']] },
  cap: 'The last trip tells you how much gas the van uses.',
  bridge: 'In the example, you had to round up to whole cans. The van below has a different second step. This time, you compare the result with a limit.',
  steps: ['The last trip gives the rate. One gallon takes the van 195 ÷ 7.5 = 26 miles.', 'Find how far a full tank goes: 18 × 26 = 468 miles.', 'Go back to the question. The trip is 420 miles, and 468 is more than 420.', 'So the gas is enough, and there is some left for 468 − 420 = 48 more miles.'],
  ans: 'Yes, the van can make the trip without a stop. A full tank is enough for 468 miles, and the trip is only 420 miles.',
  watch: [
    w('round up to whole cans', 'A school paints a gym wall that is 84 feet long and 20 feet high. One can of paint covers 350 square feet and costs $32. How much does the paint cost?',
      'Find the area of the wall: 84 × 20 = 1,680 square feet. | Find the cans: 1,680 ÷ 350 = 4.8. | The store sells only whole cans, so the school must buy 5 cans. | 5 cans cost 5 × $32 = $160.',
      'The paint costs $160. The school needs 4.8 cans, but it can buy only whole cans, so it pays for 5.', 'Do not multiply $32 by 4.8. You cannot buy a part of a can.'),
    w('something must stay', 'A boat uses 45 gallons of fuel in 6 hours. Its tank holds 150 gallons, but 30 gallons must always stay in the tank. For how many hours can the boat go out?',
      'Find the fuel for one hour: 45 ÷ 6 = 7.5 gallons. | The boat may not use all of the fuel: 150 − 30 = 120 gallons. | Find how many hours 120 gallons last: 120 ÷ 7.5 = 16.',
      'The boat can go out for 16 hours, because it may use only 120 of the 150 gallons.', 'Do not divide 150 by 7.5. Then the boat would come back with an empty tank.')],
  turn: [
    { q: 'A school takes 340 students on a trip. A bus has 48 seats and costs $575 for the day. How much do the buses cost?', a: '$4,600',
      why: 'Step 1: Find the number of buses: 340 ÷ 48 is about 7.1.\nStep 2: 7 buses have only 7 × 48 = 336 seats, so 4 students would have no seat. The school needs 8 buses.\nStep 3: 8 buses cost 8 × $575 = $4,600.',
      wrong: [['$4,025', 'That is the price of 7 buses. How many seats do 7 buses have?'], ['$575', 'That is the price of one bus.'], ['$27,600', 'You multiplied $575 by the 48 seats. You pay for each bus, not for each seat.']] },
    { q: 'A phone uses 24% of its battery in 3 hours. It is at 100% now. A warning comes at 20%. After how many hours does the warning come?', a: '10 hours',
      why: 'Step 1: Find how much the phone uses in one hour: 24 ÷ 3 = 8%.\nStep 2: The warning comes at 20%, so the phone can use 100 − 20 = 80% before that.\nStep 3: 80 ÷ 8 = 10, so the warning comes after 10 hours.',
      wrong: [['12.5 hours', 'That is when the battery is empty. The warning comes earlier.'], ['2.5 hours', 'That is how long the last 20% lasts. How long does it take to get DOWN to 20%?'], ['8 hours', 'The 8 is the percent that the phone uses in one hour.']] }],
  lead: 'Before you choose an answer, read the question once more. Did it ask for the amount, for the rest, for the cost, or for a yes or no?',
  tip: 'Put a line under the words "at least", "must stay", "whole" and "enough". They tell you what the second step is.' });

T('pct', {
  title: 'Discount, tax and tip', pic: null, cap: null,
  about: 'This skill is about percents of money. A discount makes a price smaller, and a sales tax or a tip makes it larger. A percent change compares a new number with the one it started from. Simple interest is money that is paid for using someone else’s money.',
  hook: 'Percent means “out of 100”. A discount, a sales tax and a tip are all a percent of some price. A discount makes the price smaller. Tax and tips make it larger.',
  bridge: 'Ari’s game had a discount and then a tax. A store receipt shows the same two steps, one under the other. Follow the receipt for a hoodie from the top to the bottom.',
  ask: 'A hoodie costs $54. Today it is 25% off, and the store adds 8% sales tax to the sale price. How much do you pay?',
  fig: { k: 'card', t: 'Receipt', s: 'One hoodie', rows: [['Regular price', '$54.00'], ['Discount', '25% off'], ['Sale price', '?'], ['Sales tax', '8% of the sale price'], ['=You pay', '?']] },
  steps: ['Ask: a percent of what? The discount is 25% of the regular price, $54.', 'Write the percent as a decimal and multiply: 0.25 × $54 = $13.50.', 'A discount comes off the price: $54.00 − $13.50 = $40.50. This is the sale price.', 'The tax is 8% of what the hoodie costs now, and that is $40.50: 0.08 × $40.50 = $3.24.', 'Tax is added: $40.50 + $3.24 = $43.74.'],
  ans: 'You pay $43.74 for the hoodie. The sale took $13.50 off, and the tax added $3.24.',
  watch: [
    w('sale first, then tax', 'A video game costs $69.99. This week it is 20% off. The store adds 7% sales tax to the sale price. How much does Ari pay at the register?',
      'Find the discount: 20% of $69.99 is 0.20 × $69.99 = $13.998. Round to cents: $14.00. | Take it off to get the sale price: $69.99 − $14.00 = $55.99. | Find the tax. It is 7% of the sale price: 0.07 × $55.99 ≈ $3.92. | Tax is added: $55.99 + $3.92 = $59.91. | Check: the answer is less than $69.99, because 20% off is more than 7% tax. ✓',
      'Ari pays $59.91 at the register.', 'Do not just take 20 − 7 = 13% off. The two percents belong to different prices: the 20% to $69.99, and the 7% to $55.99.'),
    w('a bill with a tip', 'Four friends eat together at a restaurant. The food costs $92. They leave an 18% tip and share the total equally. How much does each friend pay?',
      'Find the tip: 18% of $92 is 0.18 × $92 = $16.56. | A tip is added: $92.00 + $16.56 = $108.56. | Share it among 4 friends: $108.56 ÷ 4 = $27.14.',
      'Each friend pays $27.14, and $4.14 of that is the tip.', 'Do not add $18 for the tip. The tip is 18 percent of the food, and that is $16.56.')],
  turn: [
    { q: 'A pair of jeans costs $64. Today it is 30% off, and the store adds 6% sales tax to the sale price. How much do you pay?', a: '$47.49',
      why: 'Step 1: The discount is 30% of $64: 0.30 × $64 = $19.20.\nStep 2: The sale price is $64.00 − $19.20 = $44.80.\nStep 3: The tax is 6% of $44.80: 0.06 × $44.80 ≈ $2.69.\nStep 4: Tax is added: $44.80 + $2.69 = $47.49. So you pay $47.49 for the jeans.',
      wrong: [['$48.64', 'You took 6% of $64 for the tax. The store adds the tax to the sale price. How much is that?'], ['$44.80', 'That is the sale price. One more thing is added at the register.'], ['$42.11', 'You found the tax, but you took it away. Does a tax make the price smaller or larger?']] },
    { q: 'Three cousins eat pizza at a restaurant. The food costs $57. They leave a 20% tip and share the total equally. How much does each cousin pay?', a: '$22.80',
      why: 'Step 1: The tip is 20% of $57: 0.20 × $57 = $11.40.\nStep 2: A tip is added: $57.00 + $11.40 = $68.40.\nStep 3: Share it among 3 cousins: $68.40 ÷ 3 = $22.80. So each cousin pays $22.80.',
      wrong: [['$19.00', 'You shared only the food. The cousins also leave a tip.'], ['$25.67', 'You added $20 for the tip, but it is 20 percent. How much is 20% of $57?'], ['$15.20', 'You took the tip away from the food. Is a tip added or taken away?']] }],
  lead: 'You can now find a percent of a price and add it or take it away. In the next lesson, you know both prices and look for the percent.',
  tip: 'A faster way: 20% off means that you still pay 80%. So an $85 jacket costs 0.80 × $85 = $68, in one step.' }, {
  title: 'Percent increase and decrease', pic: null, cap: null,
  hook: 'A price that rises $10 is big news for a $20 T-shirt and almost nothing for a $900 laptop. Percent change shows this: it compares the change with the amount you started from. That is why you always divide by the original amount.',
  ask: 'A bus pass cost $64 a month last year. This year it costs $80. What is the percent increase?',
  fig: { k: 'card', t: 'Bus pass', s: 'One month', rows: [['Last year', '$64.00'], ['This year', '$80.00'], ['Change', '?'], ['=Percent increase', '?']] },
  steps: ['Find the change: $80 − $64 = $16.', 'Find the original amount. That is where the price started: $64.', 'Divide the change by the original amount: 16 ÷ 64 = 0.25.', 'Write it as a percent: 0.25 × 100% = 25%. In one line: percent change = (change ÷ original amount) × 100%.'],
  ans: 'The price of the bus pass went up, from $64 to $80. That is a 25% increase.',
  watch: [
    w('a decrease', 'A pair of running shoes cost $120 last month. Now it costs $87. What is the percent decrease?',
      'Find the change: $120 − $87 = $33. | The original price is $120, so divide by it: 33 ÷ 120 = 0.275. | Write it as a percent: 0.275 = 27.5%.',
      'The price of the shoes went down 27.5%, from $120 to $87.', 'Do not divide by $87. That is the new price, and percent change looks back to where the price started.'),
    w('which one grew faster?', 'Ten years ago, 8,460 people lived in Oakville. Today there are 9,729. In the same years, Riverton grew from 41,200 people to 45,320. Which town grew by the greater percent?',
      'Oakville: the change is 9,729 − 8,460 = 1,269 people. Compare it with the start: 1,269 ÷ 8,460 = 0.15 = 15%. | Riverton: the change is 45,320 − 41,200 = 4,120 people. Compare it with the start: 4,120 ÷ 41,200 = 0.10 = 10%. | Compare the percents: 15% is greater than 10%.',
      'Oakville grew by the greater percent: 15% compared to 10% for Riverton, even though Riverton got more new people.', 'Do not choose Riverton just because 4,120 people are more than 1,269. For its size, Riverton grew less.')],
  turn: [
    { q: 'A phone cost $640 in spring. Now it costs $544. What is the percent decrease?', a: '15%',
      why: 'Step 1: The change is $640 − $544 = $96.\nStep 2: The price started at $640, so divide by it: 96 ÷ 640 = 0.15.\nStep 3: 0.15 = 15%. So the price of the phone went down 15%.',
      wrong: [['about 17.6%', 'You divided by $544, the new price. Where did the price start?'], ['96%', 'The price went down 96 dollars, not 96 percent. Compare the $96 with the original price.'], ['85%', 'That is what is left of the old price. The question asks how much it went down.']] },
    { q: 'Video A went from 1,240 views to 1,612 views in one day. Video B went from 15,800 views to 18,960 views. Which video grew by the greater percent?', a: 'Video A: 30% compared to 20%',
      why: 'Step 1: Video A: 1,612 − 1,240 = 372 more views, and 372 ÷ 1,240 = 0.30 = 30%.\nStep 2: Video B: 18,960 − 15,800 = 3,160 more views, and 3,160 ÷ 15,800 = 0.20 = 20%.\nStep 3: 30% is greater than 20%. So Video A grew by the greater percent, even though Video B got more new views.',
      wrong: [['Video B, because 3,160 is more than 372', 'You compared the new views. Now compare each change with the views that the video had at the start.'], ['Video A: about 23% compared to about 17%', 'It is Video A, but check your percents. You divided by the new numbers. Where did each video start?'], ['Video B: 120% compared to 30%', 'For Video B, you divided all of the views by the old views. Divide only the change.']] }],
  lead: 'Percent change compares a change with the start. In the next lesson, money in a bank grows by a percent every year.',
  tip: 'Up 25% and then down 25% does not bring you back. The second percent is a percent of a larger amount.' }, {
  title: 'Simple interest', pic: null, cap: null,
  hook: 'Interest is money that is paid for using someone else’s money. When you save, the bank pays you interest. When you borrow, you pay it. With simple interest, the amount is the same every year, because it is always a percent of the money at the start. That starting money is called the principal.',
  ask: 'Someone puts $1,250 into a savings account that pays 4% simple interest a year. How much money is in the account after 3 years?',
  fig: { k: 'card', t: 'Savings account', s: '4% simple interest a year', rows: [['Money at the start (principal)', '$1,250.00'], ['Interest in year 1', '?'], ['Interest in year 2', 'the same'], ['Interest in year 3', 'the same'], ['=In the account after 3 years', '?']] },
  steps: ['Find the interest for one year: 4% of $1,250 is 0.04 × $1,250 = $50.', 'Simple interest is the same every year. For 3 years, it is 3 × $50 = $150.', 'As a formula: interest = principal × rate × years, or I = P × r × t. Here, 1,250 × 0.04 × 3 = 150.', 'Read what is asked. The interest is $150, but the question asks for all the money in the account: $1,250 + $150 = $1,400.'],
  ans: 'After 3 years, $1,400 is in the account: the $1,250 from the start and $150 of interest.',
  watch: [
    w('saving for a goal', 'Nia puts $650 into a savings account that pays 3.5% simple interest a year. She wants a bike that costs $780. Does she have enough in the account after 5 years?',
      'Interest for one year: 3.5% of $650 is 0.035 × $650 = $22.75. | For 5 years: 5 × $22.75 = $113.75. | In the account she has her own money and the interest: $650 + $113.75 = $763.75. | Compare: $763.75 is less than $780.',
      'No. After 5 years Nia has $763.75, so she is $16.25 short.', 'Do not write 3.5% as 0.35. That would give $227.50 of interest a year, and no savings account pays that much. 3.5% is 0.035.'),
    w('for part of a year', 'Mr. Bell borrows $4,800 for a new roof at 6.5% simple interest a year. He pays it back after 9 months. How much interest does he owe?',
      'The rate is for a year, so write the time in years: 9 months is 9/12 = 0.75 year. | Interest for a whole year: 0.065 × $4,800 = $312. | For 0.75 of a year: 0.75 × $312 = $234.',
      'Mr. Bell owes $234 in interest, on top of the $4,800 that he borrowed.', 'Do not multiply by 9. The 6.5% is for a whole year, and 9 months are less than a year.')],
  turn: [
    { q: 'Omar puts $1,640 into a savings account that pays 4.5% simple interest a year. How much money is in the account after 3 years?', a: '$1,861.40',
      why: 'Step 1: One year brings 4.5% of $1,640: 0.045 × $1,640 = $73.80.\nStep 2: Three years bring 3 × $73.80 = $221.40.\nStep 3: Add the money from the start: $1,640.00 + $221.40 = $1,861.40. So $1,861.40 is in the account after 3 years.',
      wrong: [['$221.40', 'That is only the interest. What else is in the account?'], ['$1,713.80', 'You added the interest for one year. How many years does Omar save?'], ['$3,854.00', 'You multiplied by 0.45, and that is 45%. How do you write 4.5% as a decimal?']] },
    { q: 'Ms. Kim borrows $3,600 at 7% simple interest a year. She pays it back after 8 months. How much interest does she owe?', a: '$168.00',
      why: 'Step 1: The interest for a whole year is 7% of $3,600: 0.07 × $3,600 = $252.\nStep 2: 8 months are 8/12 = 2/3 of a year.\nStep 3: 2/3 of $252 is $252 ÷ 3 × 2 = $168. So Ms. Kim owes $168 in interest.',
      wrong: [['$252.00', 'That is the interest for a whole year. What part of a year are 8 months?'], ['$2,016.00', 'You multiplied by 8, as if she paid 7% every month. The 7% is for a whole year.'], ['$201.60', 'You used 0.8 year. A year has 12 months, so 8 months are 8/12 of a year.']] }],
  lead: 'Discounts, tax, tips, percent change and interest all start with the same question: a percent of what?',
  tip: 'Read the last line of the problem again. Does it ask for the interest only, or for all the money in the account?' });

T('units', {
  title: 'Multiply or divide?',
  about: 'The same length can be 1 mile or about 1.6 kilometers. Only the size of the unit changes. A smaller unit gives a larger number, so you multiply. A larger unit gives a smaller number, so you divide.',
  hook: 'The same length can be 1 mile or about 1.6 kilometers. The length does not change, only the size of the unit. Think of filling a bucket. With a small cup, you need many cups. With a big cup, you need only a few. Units work the same way: a smaller unit gives a larger number, and a larger unit gives a smaller number.',
  pic: null, ask: 'An airline allows 23 kilograms for each suitcase. A scale at home shows pounds. What is the limit in pounds?',
  fig: { k: 'card', t: 'Suitcase limit', s: '1 kilogram is about 2.2 pounds', rows: [['In kilograms', '23'], ['In pounds', '?']] },
  cap: 'The suitcase stays the same. Only the unit changes.',
  bridge: 'For the race, you changed kilometers to miles. The next example goes from a larger unit to a smaller one: from kilograms to pounds.',
  steps: ['Find the fact that has both of your units: 1 kilogram is about 2.2 pounds.', 'Ask which unit is smaller. A pound is lighter than a kilogram, so you need more pounds. The number must be larger than 23.', 'To get a larger number, multiply: 23 × 2.2 = 50.6.', 'Ask if it makes sense. A kilogram is a little more than 2 pounds, so 23 kilograms must be a little more than 46 pounds. ✓'],
  ans: 'The limit is about 50.6 pounds. A suitcase of 50 pounds is allowed.',
  watch: [
    w('to a larger unit', 'Nora signs up for a 10-kilometer race. Her training plan is in miles. About how many miles is the race? Use 1 mile ≈ 1.6 kilometers.',
      'Ask which unit is larger. A mile is longer than a kilometer, so you need fewer miles. The number must be smaller than 10. | Find how many times 1.6 kilometers fit into 10 kilometers. “How many fit” means divide: 10 ÷ 1.6 = 6.25. | Check the size: 6.25 is smaller than 10. ✓',
      'The race is about 6.25 miles long.', 'Do not multiply. That gives 16 miles, but a mile is longer than a kilometer, so the number of miles must be smaller than 10.'),
    w('will it fit?', 'A kitchen has a space of 30 inches for a new fridge. An online store says that its fridge is 74.5 centimeters wide. Does it fit? Use 1 inch = 2.54 centimeters.',
      'The space is in inches, and the fridge is in centimeters. Change one of them, for example the space. | A centimeter is shorter than an inch, so you need more of them. Multiply: 30 × 2.54 = 76.2 centimeters. | Now both widths have the same unit. Compare: 74.5 is less than 76.2. | Find the space that is left: 76.2 − 74.5 = 1.7 centimeters.',
      'Yes, the fridge fits, because it is 74.5 centimeters wide and the space is 76.2 centimeters wide. There are 1.7 centimeters left.', 'Do not compare 30 with 74.5. The number 74.5 looks larger only because a centimeter is a smaller unit.')],
  turn: [
    { q: 'A bike tour is 96 kilometers long. 1 mile is about 1.6 kilometers. About how many miles is the tour?', a: '60 miles',
      why: 'Step 1: A mile is longer than a kilometer, so the number of miles is smaller than 96.\nStep 2: Find how many times 1.6 fits into 96: 96 ÷ 1.6 = 60.\nStep 3: The tour is about 60 miles long.',
      wrong: [['153.6 miles', 'You multiplied. A mile is longer than a kilometer, so do you need more miles or fewer?'], ['94.4 miles', 'You subtracted 1.6. How many times does 1.6 fit into 96?'], ['6 miles', 'Check the decimal point: 6 miles are not even 10 kilometers.']] },
    { q: 'A sofa is 90 inches long. The wall in the living room is 230 centimeters long. Does the sofa fit along the wall? Use 1 inch = 2.54 centimeters.', a: 'Yes, and 1.4 centimeters are left.',
      why: 'Step 1: Change the length of the sofa to centimeters: 90 × 2.54 = 228.6.\nStep 2: Compare with the wall: 228.6 is less than 230.\nStep 3: 230 − 228.6 = 1.4, so the sofa fits, and 1.4 centimeters are left.',
      wrong: [['Yes, and 140 centimeters are left.', 'You subtracted inches from centimeters. Change one of them first.'], ['No, it is 1.4 centimeters too long.', 'The difference is right. But which is longer, 228.6 or 230?'], ['Yes, and 194.6 centimeters are left.', 'You divided 90 by 2.54. A centimeter is shorter than an inch, so do you need more or fewer?']] }],
  lead: 'A speed has two units, and so has an area. In the next lesson, you change both.',
  tip: 'First ask, “Will my number get larger or smaller?” A smaller unit means multiply. A larger unit means divide.' }, {
  emoji: '🦌', title: 'Speeds and areas',
  about: 'A speed such as 30 miles per hour has two units: a distance and a time. A square foot has two units as well: a length and a width. To change such a measure, change one unit at a time.',
  hook: 'Some measures are made of two units. A speed of 30 miles per hour has a distance and a time. A square foot has a length and a width, and both are 1 foot. When you change such a measure, change one unit first and then the other. Then you always know what your number means.',
  pic: null, ask: 'A deer runs 30 miles per hour. How many feet does it run in one second?',
  fig: { k: 'card', t: 'A running deer', s: '1 mile is 5,280 feet', rows: [['In 1 hour', '30 miles'], ['In 1 hour', '? feet'], ['In 1 second', '? feet']] },
  cap: 'First change the miles to feet. Then change the hour to seconds.',
  bridge: 'For the wind, you went from one second to one hour. For the deer, you go the other way, from one hour to one second.',
  steps: ['Change the distance first. Each mile is 5,280 feet: 30 × 5,280 = 158,400. The deer runs 158,400 feet in one hour.', 'Now change the time. One hour is 60 minutes, and each minute is 60 seconds: 60 × 60 = 3,600 seconds.', 'The deer runs 158,400 feet in 3,600 seconds. Divide to get the feet for one second: 158,400 ÷ 3,600 = 44.', 'Ask if it makes sense. In one second, the deer covers about the length of a school bus. That is fast, but it is possible. ✓'],
  ans: 'The deer runs 44 feet in one second.',
  watch: [
    w('from seconds to hours', 'A weather station measures a wind of 25 meters per second. The news reports the wind in kilometers per hour. Which number belongs in the news?',
      'Change the time first. One hour has 60 × 60 = 3,600 seconds. | In one second, the wind moves 25 meters. In one hour, it moves 3,600 × 25 = 90,000 meters. | Change the distance. One kilometer is 1,000 meters: 90,000 ÷ 1,000 = 90 kilometers.',
      'The news reports a wind of 90 kilometers per hour.', 'Do not stop after the first unit. The number 90,000 is right, but it means meters per hour, not kilometers per hour.'),
    w('square units', 'A patio is 18 feet long and 12 feet wide. A store sells outdoor carpet for $38 a square yard. How much does the carpet for the whole patio cost? 1 yard is 3 feet.',
      'Find the area of the patio: 18 × 12 = 216 square feet. | Find how many square feet are in one square yard. It is 3 feet long and 3 feet wide: 3 × 3 = 9 square feet. | A square yard is larger than a square foot, so divide: 216 ÷ 9 = 24 square yards. | Multiply by the price: 24 × $38 = $912.',
      'The carpet costs $912, because the patio needs 24 square yards at $38 each.', 'Do not divide 216 by 3. A yard is 3 feet, but a square yard is 9 square feet: 3 rows with 3 in each row.')],
  turn: [
    { q: 'A cheetah runs 30 meters per second for a short time. How many kilometers per hour is that?', a: '108 kilometers per hour',
      why: 'Step 1: One hour has 3,600 seconds: 3,600 × 30 = 108,000 meters in one hour.\nStep 2: One kilometer is 1,000 meters: 108,000 ÷ 1,000 = 108.\nStep 3: The cheetah runs 108 kilometers per hour.',
      wrong: [['1.8 kilometers per hour', 'You used 60 seconds. That is the distance in one MINUTE.'], ['108,000 kilometers per hour', 'That is the number of METERS in one hour. How many kilometers are that?'], ['30 kilometers per hour', 'Both units change. How many meters does the cheetah run in 3,600 seconds?']] },
    { q: 'A stage is 27 feet long and 10 feet wide. A floor cover costs $14 a square yard. How much does the cover for the whole stage cost?', a: '$420',
      why: 'Step 1: The area is 27 × 10 = 270 square feet.\nStep 2: One square yard is 3 × 3 = 9 square feet: 270 ÷ 9 = 30 square yards.\nStep 3: 30 × $14 = $420. The cover costs $420.',
      wrong: [['$1,260', 'You divided by 3. How many square feet are in one SQUARE yard?'], ['$3,780', 'You used the price for each square FOOT. It is for each square yard.'], ['$30', '30 is the number of square yards. Now multiply by the price.']] }],
  tip: 'Change one unit at a time, and write the unit next to every number. For square units, change the length and the width.' });

T('urate', {
  emoji: '🚶', title: 'Find the amount for one',
  about: 'A unit rate tells how much you get for ONE: miles in one hour, dollars for one pound. When the amounts are fractions, the idea does not change. Divide by the amount that should become 1.',
  hook: 'A unit rate tells how much you get for ONE: miles in one hour, dollars for one pound. When the amounts are fractions, the idea does not change. If you walk 3/4 of a mile in a quarter of an hour, you walk four times as far in a whole hour, because four quarters make one hour.',
  pic: null, ask: 'Mia walks to school. She walks 3/4 mile in 1/4 hour. What is her speed in miles per hour?',
  fig: { k: 'card', t: 'Walk to school', s: 'Always the same speed', rows: [['In 1/4 hour', '3/4 mile'], ['In 1 hour', '? miles']] },
  cap: 'You know the miles for a quarter of an hour. You want the miles for one hour.',
  bridge: 'For the pool, you divided by the hours to find how much the hose fills in one hour. Mia’s walk to school works the same way. Divide the miles by the hours.',
  steps: ['“Miles per hour” means the miles for ONE hour. So divide the miles by the hours: 3/4 ÷ 1/4.', 'A quarter of an hour fits into one hour 4 times. That is why dividing by 1/4 is the same as multiplying by 4.', 'Multiply: 3/4 × 4 = 12/4 = 3.', 'Ask if it makes sense. A whole hour is longer than a quarter of an hour, so Mia must get farther than 3/4 mile. ✓'],
  ans: 'Mia walks 3 miles per hour.',
  watch: [
    w('is it enough?', 'A garden hose fills 2/3 of a small pool in 1/4 hour. The owner has half an hour before the guests come. Will the pool be full in time?',
      'Find how much the hose fills in ONE hour. Divide the pool by the hours: 2/3 ÷ 1/4. | Dividing by 1/4 is the same as multiplying by 4: 2/3 × 4 = 8/3. That is 2 2/3 pools in one hour. | In half an hour, the hose fills half as much: 8/3 ÷ 2 = 4/3. | 4/3 is 1 1/3, and that is more than 1 whole pool.',
      'Yes, the pool will be full in time, because the hose can fill 1 1/3 pools of this size in half an hour.', 'Do not turn both fractions upside down. Only the fraction that you divide by changes. The 2/3 stays as it is.'),
    w('with a mixed number', 'A drone takes photos of a farm. It flies 10 1/2 miles in 3/8 hour. How many miles per hour is that?',
      'Write the mixed number as one fraction: 10 1/2 = 21/2. | “Miles per hour” means miles ÷ hours: 21/2 ÷ 3/8. | Multiply by the reciprocal of 3/8: 21/2 × 8/3 = 168/6 = 28. | Check the size. 3/8 hour is less than half an hour, so in one hour the drone must get more than twice as far as 10 1/2 miles. ✓',
      'The drone flies 28 miles per hour.', 'Do not divide the 10 and the 1/2 one after the other. Change the mixed number to a fraction first.')],
  turn: [
    { q: 'A painter finishes 5/6 of a room in 2/3 hour. At this speed, how many rooms does the painter paint in one hour?', a: '1 1/4 rooms',
      why: 'Step 1: You want the rooms for one hour, so divide the rooms by the hours: 5/6 ÷ 2/3.\nStep 2: Multiply by the reciprocal of 2/3: 5/6 × 3/2 = 15/12 = 1 1/4.\nStep 3: The painter paints 1 1/4 rooms in one hour.',
      wrong: [['5/9 of a room', 'You multiplied by 2/3. In a whole hour, the painter must paint more than in 2/3 hour.'], ['4/5 of a room', 'You divided the hours by the rooms. That is the time for one room.'], ['1 1/2 rooms', 'You added the two fractions. For the amount in one hour, divide.']] },
    { q: 'A ferry goes 13 1/2 miles in 3/4 hour. How many miles per hour is that?', a: '18 miles per hour',
      why: 'Step 1: Write the mixed number as one fraction: 13 1/2 = 27/2.\nStep 2: Divide the miles by the hours: 27/2 ÷ 3/4 = 27/2 × 4/3 = 108/6 = 18.\nStep 3: The ferry goes 18 miles per hour.',
      wrong: [['10 1/8 miles per hour', 'You multiplied by 3/4. In a whole hour, the ferry must get farther than 13 1/2 miles.'], ['54 miles per hour', 'You multiplied by 4 but did not divide by 3. The 13 1/2 miles are for THREE quarter hours.'], ['12 3/4 miles per hour', 'You subtracted. Miles and hours are different units, so divide.']] }],
  lead: 'Now you can find the amount for one. In the next lesson, you use it to compare prices and to plan the time for a job.',
  tip: 'The unit after the word “per” is the one you divide by. Miles per hour: miles ÷ hours.' }, {
  emoji: '🧀', title: 'Compare and plan',
  about: 'A price for 3/4 pound and a price for 1 1/2 pounds cannot be compared right away. Find the price of ONE pound for each. The same idea tells you how long a whole job will take.',
  hook: 'Which is the better price, $8.25 for 3/4 pound or $15.00 for 1 1/2 pounds? You cannot tell yet, because the weights are different. Find the price of ONE pound for each piece. Then you compare two prices for the same weight, and the answer is easy to see.',
  pic: null, ask: 'Two pieces of the same cheese are in the store. Which piece has the lower price per pound?',
  fig: { k: 'card', t: 'Cheese', s: '', rows: [['Small piece', '3/4 pound', '$8.25'], ['Large piece', '1 1/2 pounds', '$15.00']], h: ['Piece', 'Weight', 'Price'] },
  cap: 'The weights are different. Find the price of one pound for each piece.',
  bridge: 'For the trail, you found the time for one whole job. The cheese below uses the same idea with prices: find the price of one pound for each piece, and then compare.',
  steps: ['“Dollars per pound” means dollars ÷ pounds. For the small piece: $8.25 ÷ 3/4.', 'Multiply by the reciprocal of 3/4: $8.25 × 4/3 = $33 ÷ 3 = $11.00 for one pound.', 'Do the same for the large piece. Its weight is 1.5 pounds: $15.00 ÷ 1.5 = $10.00 for one pound.', 'Compare: $11.00 − $10.00 = $1.00.'],
  ans: 'The large piece has the lower price per pound. One pound costs $10.00, compared to $11.00 for the small piece.',
  watch: [
    w('who is faster?', 'Two swimmers train in a lake. Kai swims 3/5 mile in 1/4 hour. Nora swims 1 1/2 miles in 2/3 hour. Who is faster, and by how much?',
      'The times are different, so find the miles in ONE hour for each swimmer. | Kai: 3/5 ÷ 1/4 = 3/5 × 4 = 12/5. As a decimal, that is 2.4 miles per hour. | Nora: 1 1/2 ÷ 2/3 = 3/2 × 3/2 = 9/4. As a decimal, that is 2.25 miles per hour. | Compare: 2.4 − 2.25 = 0.15.',
      'Kai is faster. Kai swims 2.4 miles per hour, and Nora swims 2.25 miles per hour, so the difference is 0.15 mile per hour.', 'Do not choose Nora only because 1 1/2 miles is the longer distance. She also needed more time.'),
    w('how long does it take?', 'A team repairs a hiking trail. In 3 1/2 days, it finishes 2/5 of the trail. At this speed, how many days does the whole trail take?',
      'This time, ONE means one whole trail. So divide the days by the part of the trail: 3 1/2 ÷ 2/5. | Write the mixed number as one fraction: 3 1/2 = 7/2. | Multiply by the reciprocal of 2/5: 7/2 × 5/2 = 35/4 = 8 3/4. | Check the size. 2/5 is less than half of the trail, so the whole trail must take more than 7 days. ✓',
      'The whole trail takes 8 3/4 days.', 'Do not divide 2/5 by 3 1/2 here. That tells you the part of the trail for one day, not the days for the whole trail.')],
  turn: [
    { q: 'Rice costs $5.25 for 1 3/4 pounds at Store A. At Store B, it costs $2.10 for 3/4 pound. Which store has the lower price per pound?', a: 'Store B, with $2.80 for one pound',
      why: 'Step 1: Store A: $5.25 ÷ 1.75 = $3.00 for one pound.\nStep 2: Store B: $2.10 ÷ 0.75 = $2.80 for one pound.\nStep 3: $2.80 is less than $3.00, so Store B has the lower price per pound.',
      wrong: [['Store A, with $3.00 for one pound', 'That is the right price for Store A. How much does one pound cost at Store B?'], ['Store B, with $2.10 for one pound', '$2.10 is the price of 3/4 pound. How much does a whole pound cost?'], ['They have the same price per pound.', 'Divide the dollars by the pounds for each store.']] },
    { q: 'A printer needs 4 1/2 minutes for 3/8 of a large poster. At this speed, how many minutes does the whole poster take?', a: '12 minutes',
      why: 'Step 1: ONE means one whole poster, so divide the minutes by the part of the poster: 4 1/2 ÷ 3/8.\nStep 2: 9/2 × 8/3 = 72/6 = 12.\nStep 3: The whole poster takes 12 minutes.',
      wrong: [['1 11/16 minutes', 'You multiplied by 3/8. The whole poster must take longer than 4 1/2 minutes.'], ['36 minutes', 'You multiplied by 8 but did not divide by 3. The 4 1/2 minutes are for THREE eighths.'], ['4 7/8 minutes', 'You added the two numbers. How long does ONE eighth of the poster take?']] }],
  tip: 'Before you divide, say what ONE means: one hour, one pound or one whole job. Then divide by the number that belongs to it.' });

T('fin', {
  hook: 'Money problems use the math you already know, with some new words. Simple interest is always a percent of the money you started with. Compound interest is a percent of all the money that is there now, so you also earn interest on earlier interest. That is why savings grow a little faster every year.',
  pic: null, cap: 'Both accounts start with $1,000 and pay 4% a year.',
  bridge: 'Kim’s bank paid compound interest. To see the difference, put two savings accounts next to each other. One pays simple interest, and the other pays compound interest.',
  fig: { k: 'card', cards: [{ t: 'Simple interest', rows: [['Start', '$1,000.00'], ['After year 1', '$1,040.00'], ['=After year 2', '$1,080.00']] }, { t: 'Compound interest', rows: [['Start', '$1,000.00'], ['After year 1', '$1,040.00'], ['=After year 2', '$1,081.60']] }] },
  steps: ['Year 1 is the same in both accounts: 4% of $1,000 is $40, so both have $1,040.', 'In year 2, simple interest is again 4% of the first $1,000. That is $40 more: $1,080.', 'In year 2, compound interest is 4% of all the money that is there, $1,040. That is $41.60 more: $1,081.60. The extra $1.60 is interest on the first $40.', 'A shorter way for compound interest: multiply by 1.04 once for every year. $1,000 × 1.04 × 1.04 = $1,081.60.', 'Another money word is net worth. It is what you own (assets) minus what you owe (liabilities).'],
  watch: [
    w('two years of compound interest', 'Kim saves $2,500. The bank pays 4.2% interest, compounded once a year. How much does she have after 2 years? How much more is that than with simple interest?',
      'Year 1: 4.2% of $2,500 is 0.042 × $2,500 = $105, so she has $2,605. | Year 2: now the 4.2% is taken from $2,605. That is $109.41, so she has $2,714.41. | With simple interest, both years pay $105: $2,500 + $210 = $2,710. | The difference: $2,714.41 − $2,710 = $4.41.',
      'Kim has $2,714.41 after 2 years. That is $4.41 more than with simple interest.', 'Do not add $105 twice. In year 2 she also earns interest on the first $105.'),
    w('net worth', 'Ray has a car worth $8,400 and $1,275 in the bank. He still owes $5,150 on his car loan and $380 on his credit card. What is his net worth?',
      'Assets are what he owns: $8,400 + $1,275 = $9,675. | Liabilities are what he owes: $5,150 + $380 = $5,530. | Net worth is assets minus liabilities: $9,675 − $5,530 = $4,145.',
      'Ray has a net worth of $4,145.')],
  ex: { q: 'How much simple interest does $1,850 earn at 3.5% a year in 4 years?', a: '$259', why: 'Step 1: One year brings 3.5% of $1,850: 0.035 × $1,850 = $64.75.\nStep 2: Simple interest is the same every year, so four years bring 4 × $64.75 = $259.\nWhy not $2,109? That is the $1,850 and the interest together. The question asks only for the interest.' },
  wrong: ['$64.75', '$2,109', '$2,590'],
  tip: 'Make two columns: “owns” and “owes”. Put every amount in one of them before you add.' });

T('wcap', {
  hook: 'To measure the same thing with a smaller unit, you need more of them. 2.5 kilograms is 2,500 grams, because a gram is tiny. So when you change to a smaller unit you multiply, and when you change to a larger unit you divide.',
  bridge: 'For the shelf, you needed the fact that 12 inches make a foot. The box below lists the facts you use most often. The steps show how to use them in both directions.',
  steps: ['Find the fact that has both of your units. A newborn baby weighs 7 1/2 pounds, and the nurse writes ounces: 1 lb = 16 oz.', 'An ounce is smaller than a pound, so you need more of them. Multiply: 7.5 × 16 = 120 ounces.', 'The other way, divide. A hallway is 450 centimeters long. 1 m = 100 cm, so it is 450 ÷ 100 = 4.5 meters long.', 'Metric facts are always 10, 100 or 1,000, so the digits stay the same and only move. For feet, pounds and gallons, you need the number from the box.'],
  watch: [
    w('', 'A shelf is 45 inches long. The store cuts boards only in whole feet and inches. How should you write the length for the store?',
      '1 foot = 12 inches. A foot is larger than an inch, so there will be fewer feet: divide by 12. | 12 × 3 = 36 inches, so there are 3 full feet. | 45 − 36 = 9 inches are left. | As a fraction of a foot, that is 9/12 = 3/4. So 45 inches is also 3 3/4 feet.',
      'You should write 3 feet 9 inches. That is the same as 3 3/4 feet.', 'Do not read 45 ÷ 12 = 3.75 as 3 feet 75 inches. It means 3 feet and 0.75 of a foot.'),
    w('metric units', 'A science teacher has 2.5 liters of vinegar. Each group needs 175 milliliters, and there are 15 groups. Is there enough vinegar for all of them?',
      'The units must match. 1 liter = 1,000 milliliters, so 2.5 liters = 2.5 × 1,000 = 2,500 milliliters. | Find what all the groups need: 15 × 175 = 2,625 milliliters. | Compare: 2,625 is more than 2,500.',
      'No, the teacher is 125 milliliters short. The groups need 2,625 milliliters, but there are only 2,500.')],
  ex: { q: 'A puppy weighs 2.75 kilograms. The vet needs the weight in grams. What should the vet write?', a: '2,750 grams', why: 'Step 1: 1 kilogram = 1,000 grams.\nStep 2: A gram is smaller than a kilogram, so you need more of them. Multiply: 2.75 × 1,000 = 2,750.\nStep 3: The vet should write 2,750 grams.\nWhy not 275 grams? That is only 100 times 2.75. There are 1,000 grams in a kilogram.' },
  wrong: ['275 grams', '27.5 grams', '0.00275 grams'],
  tip: 'Smaller unit, bigger number. If you change to a smaller unit and your number gets smaller, you used the wrong operation.' });

/* ---------- Geometry ---------- */
T('area', {
  hook: 'You already know the area of a rectangle: base times height. The other shapes come from it. Cut a slanted end off a parallelogram, move it to the other side, and you have a rectangle. A trapezoid has two different bases, so you use the length that is halfway between them. Shapes that look complicated can be cut into simple ones.',
  pic: null, fig: { k: 'quad', type: 'trap', b1: 14.5, b2: 9.5, h: 6, unit: 'ft' },
  cap: 'A wooden deck. The bases are the two parallel sides, and the height is the distance between them.',
  bridge: 'The garden was a trapezoid, and so is the deck in the picture. The steps go through its area slowly, and then they show what to do with other shapes.',
  steps: ['Find the bases. They are the two parallel sides, 14.5 feet and 9.5 feet.', 'Find the length halfway between them: (14.5 + 9.5) ÷ 2 = 24 ÷ 2 = 12 feet. A rectangle this long would cover just as much.', 'Multiply by the height, 6 feet: 12 × 6 = 72. The deck has an area of 72 square feet.', 'In a parallelogram, both bases are equal, so its area is simply base × height.', 'If a shape has no formula, cut it into rectangles, triangles and trapezoids. Find each area, and then add them.'],
  watch: [
    w('', 'A garden has the shape of a trapezoid. The two parallel sides are 26 feet and 18 feet long, and they are 15.5 feet apart. One bag of soil covers 12 square feet. How many bags must the gardener buy?',
      'The parallel sides are the bases, 26 and 18. The distance between them, 15.5, is the height. | Find the length halfway between the bases: (26 + 18) ÷ 2 = 22 feet. | Multiply by the height: 22 × 15.5 = 341 square feet. | Each bag covers 12 square feet: 341 ÷ 12 ≈ 28.4 bags. A store sells only whole bags, so 28 are not enough.',
      'The gardener must buy 29 bags of soil for the 341 square feet.', 'Do not forget to divide by 2. Then you get 682 square feet. That is more than a full rectangle of 26 by 15.5 feet, which has only 403.'),
    w('a shape made of two shapes', 'The front of a shed is a rectangle 10 feet wide and 7.5 feet high, with a triangle on top. The triangle is 10 feet wide and 4 feet high. How many square feet must be painted?',
      'Cut the front into two shapes you know. | Rectangle: 10 × 7.5 = 75 square feet. | Triangle: 1/2 × 10 × 4 = 20 square feet. | Add them: 75 + 20 = 95.',
      '95 square feet must be painted.')],
  ex: { q: 'A slanted parking space has the shape of a parallelogram. Its base is 10.5 feet, and its height is 18 feet. How much ground does it cover?', a: '189 square feet', why: 'Step 1: The ground it covers is the area. For a parallelogram, that is base × height.\nStep 2: 10.5 × 18 = 189. The space covers 189 square feet.\nWhy not 94.5? You take half for a triangle. A parallelogram can be turned into a full rectangle.' },
  wrong: ['94.5 square feet', '28.5 square feet', '57 square feet'],
  tip: 'The height always makes a right angle with the base. A slanted side is never the height.' });

T('circle', {
  hook: 'Measure around any circle, and divide by the distance across it. You always get the same number, a bit more than 3. We call it π (pi), about 3.14. So the distance around a circle, its circumference, is π times the diameter.',
  pic: null, fig: { k: 'circ', v: 4.5, show: 'r', unit: 'in' },
  cap: 'A paper plate. The line from the center to the edge is the radius.',
  bridge: 'The wheel asked for the distance around, and the sprinkler asked for the space inside. The paper plate in the picture shows both, and the steps help you keep them apart.',
  steps: ['Read the picture. The radius goes from the center to the edge: 4.5 inches. The diameter goes all the way across, so it is 2 × 4.5 = 9 inches.', 'The distance around is the circumference: π × diameter = 3.14 × 9 = 28.26 inches.', 'The space inside is the area: π × r × r = 3.14 × 4.5 × 4.5 ≈ 63.6 square inches.', 'Look at the units. A distance is in inches, and an area is in square inches.'],
  watch: [
    w('', 'A bike wheel is 26 inches across. About how many feet does the bike go when the wheel turns 50 times? Use 3.14 for π.',
      'In one turn, the bike moves as far as the distance around the wheel. That is the circumference. | 26 inches across is the diameter: 3.14 × 26 = 81.64 inches. | 50 turns: 50 × 81.64 = 4,082 inches. | There are 12 inches in a foot: 4,082 ÷ 12 ≈ 340 feet.',
      'The bike goes about 340 feet.', 'Do not use the area. Area tells how much space is inside the wheel. A distance around something is its circumference.'),
    w('around or inside?', 'A lawn sprinkler turns in a full circle and sprays water 15 feet far. How many square feet of grass get wet? Use 3.14 for π.',
      'Square feet fill the inside, so you need the area: π × r × r. | The water goes from the center to the edge, so 15 feet is the radius. | 15 × 15 = 225, and 3.14 × 225 = 706.5.',
      'About 706.5 square feet of grass get wet.')],
  ex: { q: 'A round swimming pool is 18 feet across. A family wants to put a rope of lights all the way around it. How long must the rope be? Use 3.14 for π.', a: '56.52 feet', why: 'Step 1: “All the way around” asks for the circumference: π × diameter.\nStep 2: 18 feet across is the diameter: 3.14 × 18 = 56.52. The rope must be 56.52 feet long.\nWhy not 254.34? That is 3.14 × 9 × 9, the area. It tells how much space the water covers.' },
  wrong: ['254.34 feet', '28.26 feet', '113.04 feet'],
  tip: 'Around the edge: use the diameter. Inside: use the radius times itself.' }, {
  hook: 'Why is the area of a circle π × r × r? Cut the circle into many thin slices and lay them side by side, points up and points down. They form a shape close to a rectangle. Its height is r, and its length is half of the circumference, which is π × r. So the area is π × r × r.',
  pic: ['9 inches across → radius 4.5 inches', 'A = π × r × r', 'A = 3.14 × 4.5 × 4.5', 'A ≈ 63.6 square inches'],
  cap: 'The area of a paper plate that is 9 inches across.',
  bridge: 'For the pizzas, you first had to turn “inches across” into a radius. The box below does this for a paper plate, line by line.',
  steps: ['The problem says 9 inches across. That is the diameter. The radius is half of it: 9 ÷ 2 = 4.5 inches.', 'Multiply the radius by itself: 4.5 × 4.5 = 20.25.', 'Multiply by π: 3.14 × 20.25 ≈ 63.6.', 'Area is counted in squares, so write square inches. The plate has an area of about 63.6 square inches.'],
  watch: [
    w('', 'A small pizza is 10 inches across and costs $12.99. A large one is 16 inches across and costs $21.99. Which one gives you more pizza for each dollar? Use 3.14 for π.',
      'Small: the radius is 5 inches. The area is 3.14 × 25 = 78.5 square inches. | Large: the radius is 8 inches. The area is 3.14 × 64 = 200.96 square inches. | Small, for each dollar: 78.5 ÷ 12.99 ≈ 6.0 square inches. | Large, for each dollar: 200.96 ÷ 21.99 ≈ 9.1 square inches.',
      'The large pizza gives you more for each dollar: about 9.1 square inches, compared to about 6.0 for the small one.', 'Do not use the distance across instead of the radius. With 10 instead of 5, the area comes out 4 times too large.'),
    w('half of a circle', 'A window above a door is a half circle with a radius of 1.75 feet. How much glass does it need? Use 3.14 for π.',
      'Find the whole circle first: 1.75 × 1.75 = 3.0625, and 3.14 × 3.0625 ≈ 9.62 square feet. | The window is half of it: 9.62 ÷ 2 = 4.81.',
      'The window needs about 4.81 square feet of glass.')],
  ex: { q: 'A round rug is 8 feet across. How much floor does it cover? Use 3.14 for π.', a: '50.24 square feet', why: 'Step 1: The floor it covers is the area: π × r × r.\nStep 2: 8 feet across is the diameter, so the radius is 4 feet, and 4 × 4 = 16.\nStep 3: 3.14 × 16 = 50.24. The rug covers 50.24 square feet.\nWhy not 200.96? That is 3.14 × 8 × 8. It uses the diameter instead of the radius.' },
  wrong: ['200.96 square feet', '25.12 square feet', '12.56 square feet'],
  tip: 'r² means r × r. For r = 6 that is 36, not 12.' });

T('scale', {
  emoji: '🗺️', title: 'From paper to real life and back',
  about: 'A map or a floor plan is a small copy of something large. The scale tells you what one unit on the paper stands for in real life. From paper to real life, multiply. From real life to paper, divide.',
  hook: 'A map or a floor plan is a small copy of something large. Every length was made smaller in the same way, so the shape stays true. The scale tells you what one unit on the paper stands for in real life. With it, you can find the real size of anything on the paper, and you can also draw something large on a small sheet.',
  pic: null, ask: 'On a road map, 1 inch stands for 25 miles. A road is 3.5 inches long on the map. How long is the real road?',
  fig: { k: 'card', t: 'Road map', s: 'Scale: 1 inch = 25 miles', rows: [['On the map', '3.5 inches'], ['In real life', '? miles']] },
  cap: 'You know the length on the map. You want the length in real life.',
  bridge: 'For the two towns, you went from real life to the map. This time you go the other way: from a road on the map to the real road.',
  steps: ['Read the scale: 1 inch on the map stands for 25 miles.', 'You go from the map to real life, so the number gets larger. Multiply: 3.5 × 25 = 87.5.', 'Check it in parts. 3 inches stand for 75 miles, and half an inch stands for 12.5 miles: 75 + 12.5 = 87.5. ✓'],
  ans: 'The real road is 87.5 miles long.',
  watch: [
    w('from real life to the map', 'On a map, 1 inch stands for 25 miles. Two cities are 210 miles apart. How far apart are they on the map?',
      'You go from real life to the map, so the number gets smaller. | Find how many times 25 miles fit into 210 miles: 210 ÷ 25 = 8.4. | Each time takes 1 inch on the map, so the distance is 8.4 inches. | Check the size: 8 inches stand for 200 miles, and 210 miles is a little more. ✓',
      'The cities are 8.4 inches apart on the map.', 'Do not multiply 210 by 25. That gives 5,250 inches, and no map is that long.'),
    w('a scale that does not start with 1', 'On the plan of a park, 3/4 inch stands for 30 feet. A path is 5 1/4 inches long on the plan. How long is the real path?',
      'The scale is about 3/4 inch, not about 1 inch. So find how many times 3/4 inch fits into 5 1/4 inches. | Write 5 1/4 as 21/4: 21/4 ÷ 3/4 = 21/3 = 7. It fits 7 times. | Each time stands for 30 feet: 7 × 30 = 210.',
      'The real path is 210 feet long.', 'Do not multiply 5 1/4 by 30. The 30 feet belong to 3/4 inch, not to a whole inch.')],
  turn: [
    { q: 'A model of a tower uses 1 inch for every 40 feet. The real tower is 1,050 feet high. How high is the model?', a: '26.25 inches',
      why: 'Step 1: You go from real life to the model, so divide.\nStep 2: Find how many times 40 feet fit into 1,050 feet: 1,050 ÷ 40 = 26.25.\nStep 3: The model is 26.25 inches high.',
      wrong: [['42,000 inches', 'You multiplied. The model must be much smaller than the tower.'], ['1,010 inches', 'You subtracted. How many times do 40 feet fit into 1,050 feet?'], ['26 inches', '26 inches stand for 1,040 feet. What about the other 10 feet?']] },
    { q: 'On a map, 1/2 inch stands for 15 miles. A river is 4 1/2 inches long on the map. How long is the real river?', a: '135 miles',
      why: 'Step 1: Find how many half inches are in 4 1/2 inches: 4 1/2 ÷ 1/2 = 9.\nStep 2: Each half inch stands for 15 miles: 9 × 15 = 135.\nStep 3: The real river is 135 miles long.',
      wrong: [['67.5 miles', 'You used 15 miles for each whole inch. The 15 miles belong to HALF an inch.'], ['60 miles', 'That is for 4 half inches, or 2 inches. How many half inches are in 4 1/2 inches?'], ['19.5 miles', 'You added. How many half inches are in 4 1/2 inches?']] }],
  lead: 'A scale is for lengths. In the next lesson, you see what happens with an area, and how to change to a new scale.',
  tip: 'From paper to real life, multiply. From real life to paper, divide. Then ask if the size makes sense.' }, {
  emoji: '📐', title: 'Areas and new scales',
  about: 'A scale tells you what a length stands for. To find a real area, change the length and the width first, and then multiply. To change to a new scale, go through the real size.',
  hook: 'A scale is for lengths. If 1 inch stands for 4 feet, then a square of 1 inch by 1 inch stands for 4 feet by 4 feet. That is 16 square feet, not 4. So do not use the scale on an area. First find the real length and the real width. Then find the area.',
  pic: null, ask: 'How many square feet of carpet does this bedroom need?',
  fig: { k: 'card', t: 'Bedroom on the plan', s: 'Scale: 1 inch = 4 feet', rows: [['Length', '3.5 inches'], ['Width', '2.75 inches'], ['Real area', '? square feet']] },
  cap: 'First find the real length and the real width.',
  bridge: 'For the stage, you went through the real lengths. Do the same with this bedroom: find the real length and the real width before you find the area.',
  steps: ['Find the real length. Each inch stands for 4 feet: 3.5 × 4 = 14 feet.', 'Find the real width: 2.75 × 4 = 11 feet.', 'Now find the area of the real room: 14 × 11 = 154 square feet.', 'Ask if it makes sense. A bedroom of 14 feet by 11 feet is a normal size. ✓'],
  ans: 'The bedroom needs 154 square feet of carpet.',
  watch: [
    w('a new scale', 'A designer has a drawing of a stage with the scale 1 inch = 6 feet. On it, the stage is 5 inches long and 3 inches wide. The designer makes a new drawing with the scale 1 inch = 4 feet. What size is the stage on the new drawing?',
      'Go through the real stage. The real length is 5 × 6 = 30 feet, and the real width is 3 × 6 = 18 feet. | On the new drawing, every 4 feet become 1 inch. The length is 30 ÷ 4 = 7.5 inches. | The width is 18 ÷ 4 = 4.5 inches. | Check the size: now 1 inch stands for fewer feet, so the drawing must get larger. ✓',
      'On the new drawing, the stage is 7.5 inches long and 4.5 inches wide.', 'Do not subtract 2 inches because 6 − 4 = 2. A new scale multiplies all of the lengths by the same number.'),
    w('what does it cost?', 'On the plan of a playground, 2 centimeters stand for 5 meters. The playground is 16 centimeters long and 12 centimeters wide on the plan. A soft floor costs $38 for each square meter. How much does the floor cost?',
      'Find what 1 centimeter stands for: 5 ÷ 2 = 2.5 meters. | Find the real lengths: 16 × 2.5 = 40 meters, and 12 × 2.5 = 30 meters. | Find the real area: 40 × 30 = 1,200 square meters. | Multiply by the price: 1,200 × $38 = $45,600.',
      'The soft floor for the playground costs $45,600.', 'Do not find the area on the plan first and multiply it by 2.5. The length and the width both change, so you would have to multiply by 2.5 two times.')],
  turn: [
    { q: 'On a floor plan, 1 inch stands for 6 feet. A hall is 4.5 inches long and 1.5 inches wide on the plan. How many square feet does the real hall have?', a: '243 square feet',
      why: 'Step 1: The real length is 4.5 × 6 = 27 feet.\nStep 2: The real width is 1.5 × 6 = 9 feet.\nStep 3: The real area is 27 × 9 = 243 square feet.',
      wrong: [['40.5 square feet', 'You found the area on the plan and multiplied by 6 only once. The length AND the width change.'], ['36 square feet', 'You added the two real lengths. The area is length × width.'], ['6.75 square feet', 'That is the area on the plan, in square inches.']] },
    { q: 'A drawing of a boat has the scale 1 inch = 8 feet. On it, the boat is 6 inches long. How long is the boat on a new drawing with the scale 1 inch = 5 feet?', a: '9.6 inches',
      why: 'Step 1: The real boat is 6 × 8 = 48 feet long.\nStep 2: On the new drawing, every 5 feet become 1 inch: 48 ÷ 5 = 9.6.\nStep 3: The boat is 9.6 inches long on the new drawing.',
      wrong: [['3.75 inches', 'You went the wrong way. Now 1 inch stands for fewer feet, so the drawing gets larger.'], ['9 inches', 'You added 3 inches because 8 − 5 = 3. Go through the real boat.'], ['48 inches', 'That is the length of the real boat, in FEET. How long is it on the new drawing?']] }],
  tip: 'Always go through the real lengths. From them, you can find an area, a price or a new drawing.' });

T('prism', {
  hook: 'Volume and surface area answer two different questions about a box. Volume tells how much fits inside, counted in small cubes. Surface area tells how much paper covers the outside, counted in small squares. So volume multiplies three lengths, and surface area adds the areas of the faces.',
  pic: null, fig: { k: 'box3', l: 12, w: 7.5, h: 5, unit: 'in' },
  cap: 'A shoe box: 12 inches long, 7.5 inches wide and 5 inches high.',
  bridge: 'The gift box asked how much paper covers the outside. The garden bed asked how much soil fits inside. The steps answer both questions for the shoe box in the picture.',
  steps: ['How much fits inside? That is volume, length × width × height: 12 × 7.5 × 5 = 450 cubic inches.', 'How much covers the outside? That is surface area. A box has three pairs of equal faces.', 'Top and bottom: 12 × 7.5 = 90 each, so 180 together. Front and back: 12 × 5 = 60 each, so 120 together. The two ends: 7.5 × 5 = 37.5 each, so 75 together.', 'Add them: 180 + 120 + 75 = 375 square inches.', 'Look at the units. Volume is in cubic inches, and surface area is in square inches.'],
  watch: [
    w('', 'A gift box is 14 inches long, 10 inches wide and 4.5 inches high. You have a sheet of wrapping paper that is 24 inches by 20 inches. Does the sheet have enough paper to cover the box?',
      'Covering the outside means surface area. A box has three pairs of equal faces. | Top and bottom: 14 × 10 = 140 each, 280 together. | Front and back: 14 × 4.5 = 63 each, 126 together. | Left and right: 10 × 4.5 = 45 each, 90 together. | Add: 280 + 126 + 90 = 496 square inches. | The sheet has 24 × 20 = 480 square inches.',
      'No. The box has a surface area of 496 square inches, but the sheet has only 480.', '14 × 10 × 4.5 = 630 is the volume. It tells how much fits inside, and it says nothing about paper.'),
    w('volume with a fraction', 'A garden bed is 8 feet long, 4 feet wide and 7/8 foot deep. Soil comes in bags of 1 1/2 cubic feet. How many bags do you need to fill it?',
      'Filling means volume: 8 × 4 = 32, and 32 × 7/8 = 28 cubic feet. | Divide by the size of a bag: 28 ÷ 1 1/2 = 28 × 2/3 ≈ 18.7. | 18 bags are not enough, so round up.',
      'You need 19 bags of soil to fill the garden bed.')],
  ex: { q: 'A fish tank is 24 inches long, 12 inches wide and 16 inches high. How much water fills it to the top?', a: '4,608 cubic inches', why: 'Step 1: Filling means volume: length × width × height.\nStep 2: 24 × 12 = 288, and 288 × 16 = 4,608. It takes 4,608 cubic inches of water.\nWhy not 1,728? That is the surface area. It tells how much glass covers the outside if there is a lid.' },
  wrong: ['1,728 cubic inches', '288 cubic inches', '52 cubic inches'],
  tip: 'Listen for the verb. Fill, pour and hold ask for volume. Cover, wrap and paint ask for surface area.' }, {
  hook: 'Imagine that you cut a cereal box along some edges and press it flat. The flat shape is called a net. It shows every face of the box at once, so you cannot forget one. The surface area is the area of the whole net.',
  pic: ['Shoe box: 12 × 7.5 × 5 inches', 'top + bottom: 2 × (12 × 7.5) = 180', 'front + back: 2 × (12 × 5) = 120', 'two ends: 2 × (7.5 × 5) = 75', 'all six faces: 375 square inches'],
  cap: 'Three pairs of equal faces.',
  bridge: 'The storage bin had five faces, because it had no lid. A closed box has six, and they come in pairs. The box below lists the pairs for a shoe box.',
  steps: ['Find the three different faces. For the shoe box they are 12 × 7.5 = 90, 12 × 5 = 60 and 7.5 × 5 = 37.5 square inches.', 'Every face has an equal one on the other side of the box, so double each area: 180, 120 and 75.', 'Add all six faces: 180 + 120 + 75 = 375 square inches.', 'Read the story again. Is a lid missing? Does nobody paint the bottom? Then leave out that face.'],
  watch: [
    w('', 'A storage bin without a lid is 18 inches long, 12 inches wide and 10 inches high. How much cardboard is it made of?',
      'Draw the net. Without the lid there are only 5 faces. | Bottom: 18 × 12 = 216. | Front and back: 2 × (18 × 10) = 360. | Left and right: 2 × (12 × 10) = 240. | Add: 216 + 360 + 240 = 816.',
      'The bin is made of 816 square inches of cardboard.', 'Read the story before you use a formula. The formula for a closed box would count a lid that is not there.'),
    w('a cube', 'A wooden seat is a cube with edges of 1.5 feet. One can of spray paint covers 10 square feet. How many cans do you need to paint the whole cube?',
      'Every face is a square: 1.5 × 1.5 = 2.25 square feet. | A cube has 6 faces: 6 × 2.25 = 13.5 square feet. | 13.5 ÷ 10 = 1.35, and you cannot buy a part of a can.',
      'You need 2 cans of paint for the 13.5 square feet.')],
  ex: { q: 'A closed box is 9 inches long, 4 inches wide and 2.5 inches high. What is its surface area?', a: '137 square inches', why: 'Step 1: Find the three different faces: 9 × 4 = 36, 9 × 2.5 = 22.5 and 4 × 2.5 = 10.\nStep 2: Add them: 36 + 22.5 + 10 = 68.5.\nStep 3: Every face has an equal one across from it: 2 × 68.5 = 137 square inches.\nWhy not 90? That is 9 × 4 × 2.5, the volume.' },
  wrong: ['68.5 square inches', '90 square inches', '72 square inches'],
  tip: 'Write the area on each part of the net as you go. Then count that you have six numbers.' });

T('cyl', {
  hook: 'A soup can is a cylinder: two equal circles with a curved side between them. Peel off the label and lay it flat. It is a rectangle! One side is the height of the can, and the other is the distance around the circle. That is all you need for the surface area. For the volume, think of a stack of circles: the area of one circle times the height.',
  pic: null, fig: { k: 'cyl', r: 1.5, h: 4.5, unit: 'in' },
  cap: 'A soup can with a radius of 1.5 inches and a height of 4.5 inches.',
  bridge: 'You found how much a bottle holds, and how much paper a label needs. The steps find both for the soup can in the picture, and then its whole surface.',
  steps: ['Start with the circle at the bottom: 3.14 × 1.5 × 1.5 = 7.065 square inches.', 'Volume: multiply the circle by the height, 4.5 inches. 7.065 × 4.5 ≈ 31.8 cubic inches of soup.', 'The label is a rectangle. Its length is the distance around the can, 2 × 3.14 × 1.5 = 9.42 inches, and its height is 4.5 inches: 9.42 × 4.5 = 42.39 square inches.', 'The whole surface is the label and two circles: 42.39 + 7.065 + 7.065 = 56.52 square inches.'],
  watch: [
    w('', 'A tall water bottle has a radius of 1.5 inches and a height of 8 inches. A short one has a radius of 2 inches and a height of 5.5 inches. Both are cylinders. Which one holds more? Use 3.14 for π.',
      'Holding water means volume: the area of the circle times the height. | Tall bottle: 3.14 × 1.5 × 1.5 = 7.065 square inches, and 7.065 × 8 = 56.52 cubic inches. | Short bottle: 3.14 × 2 × 2 = 12.56 square inches, and 12.56 × 5.5 = 69.08 cubic inches.',
      'The short bottle holds more: 69.08 cubic inches, compared to 56.52 for the tall one.', 'Do not choose the tall bottle just because it looks bigger. The radius is multiplied by itself, so it matters more than the height.'),
    w('the label', 'A paint can has a radius of 3.25 inches and a height of 7.5 inches. How much paper is in a label that goes once around the can? Use 3.14 for π.',
      'Flat, the label is a rectangle. | Its length is the distance around the can: 2 × 3.14 × 3.25 = 20.41 inches. | Its height is 7.5 inches: 20.41 × 7.5 ≈ 153.1.',
      'The label has about 153.1 square inches of paper.')],
  ex: { q: 'The floor of a round pool has an area of 254 square feet. The water is 3.5 feet deep. How much water is in the pool?', a: '889 cubic feet', why: 'Step 1: The water has the shape of a cylinder. Its volume is the area of the circle times the height.\nStep 2: The area is already given, 254 square feet: 254 × 3.5 = 889. There are 889 cubic feet of water.\nWhy not 889 square feet? Square feet measure a flat surface. Water fills a space, so you count cubes.' },
  wrong: ['257.5 cubic feet', '889 square feet', '1,778 cubic feet'],
  tip: 'Total surface area is the label and two circles. A label alone is only the curved side.' });

T('solid', {
  hook: 'A prism has the same shape from bottom to top, so its volume is the area of the base times the height. A pyramid gets thinner and ends in a point. If you fill a pyramid with sand and pour it into a prism with the same base and height, you must do it exactly 3 times. So a pyramid holds one third of the prism.',
  pic: ['base: 4.5 × 4.5 = 20.25 square inches', 'prism: 20.25 × 8 = 162 cubic inches', 'pyramid: 162 ÷ 3 = 54 cubic inches'],
  cap: 'A prism and a pyramid with the same base and the same height, 8 inches.',
  bridge: 'The tent was a prism, and the candle was a pyramid. The box below puts the candle next to a prism of the same size, so that you can see where the one third comes from.',
  steps: ['Find the base first. In a prism, it is the face that has a matching twin. In a pyramid, it is the face across from the point. Here it is a square with an area of 20.25 square inches.', 'Multiply the base by the height. That is the prism: 20.25 × 8 = 162 cubic inches.', 'For the pyramid, take one third of it: 162 ÷ 3 = 54 cubic inches.', 'If a problem asks for surface area, open the solid into its net and add the area of every face.', '“Lateral area” means only the sides. “Total surface area” also counts the base or the two bases.'],
  watch: [
    w('a tent', 'A tent has the shape of a triangular prism. The front is a triangle 6 feet wide and 4.5 feet high. The tent is 7.5 feet long. How much space is inside?',
      'The base is the face that has a matching twin: the triangle at the front and at the back. | Its area is 1/2 × 6 × 4.5 = 13.5 square feet. | Multiply by the length of the tent: 13.5 × 7.5 = 101.25.',
      'There are 101.25 cubic feet of space in the tent.', 'Do not take the floor of the tent as the base. The base of a prism is not always at the bottom. Here it is the triangle.'),
    w('a pyramid', 'A candle is a pyramid with a square bottom, 4.5 inches on each side, and a height of 8 inches. How much wax is in it?',
      'The area of the bottom is 4.5 × 4.5 = 20.25 square inches. | A prism of this size has 20.25 × 8 = 162 cubic inches. | The pyramid has one third of it: 162 ÷ 3 = 54.',
      'The candle has 54 cubic inches of wax.')],
  ex: { q: 'A chocolate box is a triangular prism. Each end is a triangle 5.5 centimeters wide and 4.8 centimeters high. The box is 21 centimeters long. What is its volume?', a: '277.2 cubic cm', why: 'Step 1: The base is the triangle: 1/2 × 5.5 × 4.8 = 13.2 square centimeters.\nStep 2: Multiply by the length: 13.2 × 21 = 277.2 cubic centimeters.\nWhy not 554.4? That forgets the 1/2. A triangle is half of a rectangle.' },
  wrong: ['554.4 cubic cm', '92.4 cubic cm', '31.3 cubic cm'],
  tip: 'Does it end in a point? Then take one third.' });

T('tri', {
  hook: 'Try to make a triangle with sticks of 3, 4 and 9 inches. The two short sticks are too short to meet above the long one. That is the whole rule: two sides together must be longer than the third side. The angles have a rule, too. They always add up to 180°.',
  bridge: 'Jo tested which fence pieces can close a triangle. The box below shows the test for two sets of sticks. One set works, and the other does not.',
  steps: ['Add the two shorter sides. For 4, 6 and 9 that is 4 + 6 = 10. It is more than 9, so the sides meet and make a triangle.', 'For 3, 4 and 9 it is 3 + 4 = 7. That is less than 9, so the two short sides do not reach each other.', 'If the sum is exactly the longest side, the sides lie flat. That is not a triangle either.', 'Three side lengths that work make exactly one triangle.', 'Angles are different. Three angles that add up to 180° make many triangles, with the same shape and any size.'],
  watch: [
    w('', 'Jo has two fence pieces for a triangle-shaped garden. One is 8.5 feet long, and the other is 14 feet long. A store sells pieces of 5, 9, 16 and 24 feet. Which ones can be the third side?',
      'The third side must be shorter than the other two together: 8.5 + 14 = 22.5. So 24 feet is too long. | It must also be longer than their difference: 14 − 8.5 = 5.5. So 5 feet is too short. | The third side is more than 5.5 feet and less than 22.5 feet. 9 and 16 are between them.',
      'The pieces of 9 feet and 16 feet can be the third side.', 'Do not check only if a piece is too long. A piece can also be too short: 5 + 8.5 = 13.5, and that does not reach 14.'),
    w('one triangle or many?', 'A worker is told to cut a triangle with angles of 30°, 60° and 90°. Is that enough to know exactly which triangle to cut?',
      '30 + 60 + 90 = 180, so such a triangle exists. | No side length is given. A small triangle and a very large one can both have these angles.',
      'No, because many triangles have these angles. The worker needs at least one side length, too.')],
  ex: { q: 'Ben builds a triangle-shaped frame from three strips of wood. Which lengths, in inches, can he use?', a: '6.5, 8, 13', why: 'Step 1: Add the two shorter strips and compare the sum with the longest one.\nStep 2: 6.5 + 8 = 14.5, and that is more than 13. So these strips make a triangle.\nWhy not 5, 8, 13? 5 + 8 is exactly 13, so the strips lie flat on each other.' },
  wrong: ['5, 8, 13', '4.5, 6, 12', '7, 7, 15'],
  tip: 'You only need one test: add the two shorter sides, and compare the sum with the longest side.' }, {
  hook: 'Cut a block of cheese and look at the new flat face. That face is called a cross section. Its shape depends on the solid and on the way you cut. A cut parallel to the base shows the shape of the base. A cut straight down can show something else.',
  bridge: 'One pyramid gave two different shapes, a square and a triangle. The picture shows the second cut, straight down through the top. The steps help you find the shape of any cut.',
  steps: ['Look at the picture and count the flat faces that the cut goes through. It goes through two sloped faces and the base. That is three.', 'Each flat face gives the slice one straight edge. Three edges make a triangle.', 'A cut parallel to the base has the same shape as the base. In a prism it has the same size, too. In a pyramid it is smaller.', 'In a round solid, such as a cylinder or a cone, a cut parallel to the base is a circle.'],
  watch: [
    w('', 'A loaf of bread is 9 inches long, 4.5 inches wide and 4 inches high. Each slice is cut parallel to its ends. What shape is a slice, and what is its area?',
      'The slices are parallel to the ends, so each slice has the shape of an end. | The end is a rectangle 4.5 inches wide and 4 inches high. | Its area is 4.5 × 4 = 18 square inches.',
      'Each slice is a rectangle with an area of 18 square inches.', 'Do not use the length of the loaf, 9 inches. It only tells how many slices you can cut.'),
    w('two cuts through one pyramid', 'A pyramid has a square base. Ana cuts it parallel to the base. Luis cuts another one straight down through the top point. What shape does each of them see?',
      'Ana’s cut is parallel to the base and goes through all four sloped faces, so it has four edges. It is a square, but smaller than the base. | Luis’s cut goes through two sloped faces and the base. That makes three edges.',
      'Ana sees a small square, and Luis sees a triangle.')],
  ex: { q: 'A baker rolls cookie dough into a long cylinder. Then she cuts slices parallel to the ends. What shape is each slice?', a: 'Circle', why: 'Step 1: The ends of a cylinder are circles.\nStep 2: A cut parallel to the ends has the same shape as the ends, so each slice is a circle.\nWhy not a rectangle? You would see a rectangle if she cut the roll the long way, from one end to the other.' },
  wrong: ['Rectangle', 'Triangle', 'Square'],
  tip: 'Count the faces that the knife goes through. Each flat face gives the slice one straight edge.' });

T('angles', {
  emoji: '✂️', title: 'Which angles go together?',
  about: 'Angles that make a corner add up to 90° (complementary). Angles that make a straight line add up to 180° (supplementary). When two lines cross, the angles across from each other are equal (vertical angles).',
  hook: 'Often you know one angle, and you can find the others without measuring. A square corner has 90°. If two angles fill it, they are called complementary. A straight line has 180°. If two angles fill it, they are called supplementary. And when two straight lines cross, like the blades of scissors, the angles across from each other are equal. They are called vertical angles.',
  pic: null, ask: 'Two streets cross at an angle of 64°. How large is the angle next to it?',
  fig: { k: 'xang', deg: 64, lab1: '64°', lab2: '?', ask: 's' },
  cap: 'The 64° angle and the angle with the question mark lie next to each other on one straight street.',
  bridge: 'The two pieces of wood filled a corner, so they made 90°. Two crossing streets are different: here, two angles share a straight line, and that is 180°.',
  steps: ['Ask how the two angles belong together. They lie side by side on a straight line, so they are supplementary.', 'Two angles on a straight line add up to 180°.', 'Subtract the angle that you know: 180 − 64 = 116.', 'Look at the other two angles, too. Each one is across from an angle that you know, so they are 64° and 116°.', 'Check it: 64 + 116 + 64 + 116 = 360, one full turn. ✓'],
  ans: 'The angle next to the 64° angle is 116°.',
  watch: [
    w('a corner', 'A carpenter fills the square corner of a window with two pieces of wood. One piece is cut at 33.5°. At what angle must the other piece be cut?',
      'The two pieces fill a square corner, so their angles are complementary. | Complementary angles add up to 90°. | Subtract the angle that you know: 90 − 33.5 = 56.5. | Check it: 33.5 + 56.5 = 90. ✓',
      'The other piece must be cut at 56.5°.', 'Do not use 180° here. The two pieces fill a corner, not a straight line.'),
    w('two lines that cross', 'The legs of a folding chair cross like an X. The angle at the top of the X is 82°. How large are the angle at the bottom and the two angles at the sides?',
      'The top and the bottom are across from each other. They are vertical angles, so they are equal: the bottom angle is 82°, too. | A side angle lies next to the top angle on a straight leg. Together, they make 180°. | Subtract: 180 − 82 = 98. | The two side angles are across from each other, so both of them are 98°.',
      'The angle at the bottom is 82°, and each of the two side angles is 98°.', 'Do not think that all four angles are equal. Only the angles ACROSS from each other are equal.')],
  turn: [
    { q: 'A garden path meets a straight fence. On one side, the angle between the path and the fence is 57.5°. How large is the angle on the other side of the path?', a: '122.5°',
      why: 'Step 1: The two angles lie next to each other on the straight fence, so they are supplementary.\nStep 2: Supplementary angles add up to 180°.\nStep 3: 180 − 57.5 = 122.5, so the other angle is 122.5°.',
      wrong: [['32.5°', 'You used 90°. Does the fence make a corner or a straight line?'], ['57.5°', 'Only angles across from each other are always equal. These two are side by side.'], ['302.5°', 'You used a full turn, 360°. A straight line has less.']] },
    { q: 'Two paths cross in a park. One of the four angles is 38°. What are the sizes of the other three angles?', a: '38°, 142° and 142°',
      why: 'Step 1: The angle across from the 38° angle is equal to it: 38°.\nStep 2: An angle next to it makes a straight line with it: 180 − 38 = 142.\nStep 3: The two angles next to it are across from each other, so both are 142°.',
      wrong: [['38°, 52° and 52°', 'You used 90° for the angles side by side. The paths are straight lines.'], ['142°, 142° and 142°', 'One of the three angles is across from the 38° angle. What do you know about it?'], ['38°, 38° and 38°', 'Angles next to each other make 180° together. Do 38° and 38° do that?']] }],
  lead: 'So far, one angle was always given. In the next lesson, both angles have an x in them, and you write an equation.',
  tip: 'C comes before S, and 90 comes before 180. So complementary is 90°, and supplementary is 180°.' }, {
  emoji: '📐', title: 'Write an equation for angles',
  about: 'If angles are written with an x, first name the pair. The name gives you the equation: the sum is 90°, the sum is 180°, or the two angles are equal.',
  hook: 'Sometimes a drawing gives no plain numbers, only expressions such as (2x + 14)°. Then the pair of angles tells you which equation to write. Do they make a corner? Their sum is 90. Do they make a straight line? Their sum is 180. Are they across from each other? Then put an equal sign between them. After that, it is an equation like any other.',
  pic: null, ask: 'Two lines cross. How large is each of the two marked angles?',
  fig: { k: 'xang', deg: 56, lab1: '(3x + 5)°', lab2: '(4x − 12)°', ask: 'v', r2: 70 },
  cap: 'The two marked angles are across from each other.',
  bridge: 'The two parts of the ramp made 180° together. In this picture, the angles are across from each other, so they are equal.',
  steps: ['Name the pair. The marked angles are across from each other, so they are vertical angles, and they are equal.', 'Write the equation: 3x + 5 = 4x − 12.', 'Subtract 3x from both sides: 5 = x − 12. Add 12 to both sides: 17 = x.', 'x is not the angle yet. Put 17 into the first expression: 3 × 17 + 5 = 56.', 'Check it with the second expression: 4 × 17 − 12 = 56. ✓'],
  ans: 'Each of the two marked angles is 56°.',
  watch: [
    w('a straight line', 'A loading ramp leans on the flat ground. The angle under the ramp is x°. The angle on the other side of the ramp, down to the ground in front of it, is (11x + 6)°. How steep is the ramp?',
      'The two angles lie next to each other on the straight ground, so they add up to 180°. | Write the equation: x + 11x + 6 = 180. | Put like terms together: 12x + 6 = 180. | Subtract 6, and then divide by 12: 12x = 174, so x = 14.5. | Check it: 11 × 14.5 + 6 = 165.5, and 14.5 + 165.5 = 180. ✓',
      'The ramp makes an angle of 14.5° with the ground.', 'Do not set the two angles equal. They are side by side, so you add them.'),
    w('all the way around', 'The hub of a wind turbine has three blades with three equal angles between them. A worker marks one of these angles as (4x − 10)°. What is x?',
      'All the way around a point, there are 360°. | The three angles are equal: 360 ÷ 3 = 120 degrees each. | Write the equation: 4x − 10 = 120. | Add 10, and then divide by 4: 4x = 130, so x = 32.5.',
      'x is 32.5, and each angle between the blades is 120°.', 'Do not use 180°. The blades go all the way around the middle, and that is 360°.')],
  turn: [
    { q: 'Two angles are supplementary. One is (5x + 8)°, and the other one is (3x + 12)°. How large is the larger angle?', a: '108°',
      why: 'Step 1: Supplementary angles add up to 180°: 5x + 8 + 3x + 12 = 180.\nStep 2: Put like terms together: 8x + 20 = 180.\nStep 3: Subtract 20 and divide by 8: x = 20.\nStep 4: The angles are 5 × 20 + 8 = 108 and 3 × 20 + 12 = 72, so the larger one is 108°.',
      wrong: [['20°', 'That is x. Put it into both expressions.'], ['72°', 'That is the smaller angle.'], ['51.75°', 'You used 90°. Supplementary angles make a straight line.']] },
    { q: 'An angle and its complement are in the ratio 2 to 3. How large is the smaller angle?', a: '36°',
      why: 'Step 1: Complementary angles add up to 90°.\nStep 2: The ratio 2 to 3 means 2 + 3 = 5 equal parts: 2x + 3x = 90.\nStep 3: 5x = 90, so x = 18.\nStep 4: The smaller angle has 2 parts: 2 × 18 = 36, so it is 36°.',
      wrong: [['18°', 'That is one part. The smaller angle has 2 parts.'], ['54°', 'That is the larger angle, with 3 parts.'], ['72°', 'You used 180°. Complementary angles make a corner.']] }],
  tip: 'Read the last sentence of the question again. Does it ask for x, or for the angle?' });

T('tsum', {
  hook: 'Draw any triangle on paper, tear off its three corners and put them side by side. They always make a straight line. So the three angles of every triangle add up to 180°, whether it is tiny or huge. If you know two angles, you can always find the third.',
  pic: ['A triangle has angles of 48°, 77° and ?', '48° + 77° = 125°', '180° − 125° = 55°'],
  cap: 'All three angles share 180°. Take away what you know, and the rest is the third angle.',
  bridge: 'In the roof problem, two angles were equal. Most triangles are not like that. The box below shows a triangle with three different angles.',
  steps: ['Write down the total. All three angles together make 180°.', 'Add the angles that you know: 48° + 77° = 125°.', 'Take that away from 180°: 180° − 125° = 55°. This is the third angle.', 'A right triangle already has one angle of 90°. So its other two angles add up to 90°.', 'If two sides of a triangle are equal, the two angles across from them are equal, too.'],
  watch: [
    w('', 'The end of a roof has the shape of a triangle with two equal sides. The angle at the top is 108°. What angle does each side of the roof make with the attic floor?',
      'The two sides are equal, so the two angles at the floor are equal, too. | All three angles add up to 180°. The two floor angles share what is left: 180° − 108° = 72°. | Each one gets half: 72° ÷ 2 = 36°. | Check: 108 + 36 + 36 = 180. ✓',
      'Each side of the roof makes an angle of 36° with the attic floor.', 'Do not answer 72°. That is both floor angles together, so divide by 2 to get one of them.'),
    w('with an equation', 'The angles of a triangle are x°, (x + 15)° and (2x + 5)°. How large is each one?',
      'Together they are 180°: x + x + 15 + 2x + 5 = 180. | Put like terms together: 4x + 20 = 180. | 4x = 160, so x = 40. | The angles are 40°, 40 + 15 = 55° and 2 × 40 + 5 = 85°. | Check: 40 + 55 + 85 = 180. ✓',
      'The angles are 40°, 55° and 85°.')],
  ex: { q: 'The sail of a boat is a right triangle. One of its other angles is 37.5°. How large is the third angle?', a: '52.5°', why: 'Step 1: A right triangle has one angle of 90°.\nStep 2: Add the two angles you know: 90° + 37.5° = 127.5°.\nStep 3: 180° − 127.5° = 52.5°. The third angle is 52.5°.\nWhy not 142.5°? That is 180° − 37.5°. It forgets the right angle.' },
  wrong: ['142.5°', '127.5°', '62.5°'],
  tip: 'Check at the end: do all three angles add up to 180°?' });

T('trans', {
  hook: 'You can move a shape without changing it. A translation slides it, a reflection flips it over a line, and a rotation turns it around a point. Think of a paper triangle on a table. It lands in a new place, but its sides and angles stay the same, so the two triangles are congruent.',
  bridge: 'The wall in the game was flipped over the x-axis. The picture shows the same kind of flip. The solid triangle is the old one, and the dashed triangle is the new one.',
  steps: ['Start with one corner of the solid triangle, (4, 1). It is 1 unit above the x-axis.', 'Flip it. It lands just as far below the x-axis, at (4, −1). x stays, and y changes its sign.', 'Do the same with the other corners: (1, 1) goes to (1, −1), and (1, 3) goes to (1, −3).', 'Other moves have their own rules. Over the y-axis, x changes its sign. A half turn around the origin changes both signs. A slide adds to x (right) or to y (up).', 'Compare the two triangles. They have the same sides and the same angles, so they are congruent.'],
  watch: [
    w('', 'In a video game, a wall has corners at A(1, 2), B(4, 2) and C(4, 5). The program flips the wall over the x-axis. Then it slides it 3 units to the left. Where does corner C end up?',
      'Flipping over the x-axis moves a point to the other side of the x-axis, just as far away. x stays, and y changes its sign: C(4, 5) goes to (4, −5). | Sliding left makes x smaller: 4 − 3 = 1, and y stays. | So C lands at (1, −5).',
      'Corner C ends up at (1, −5).', 'The line is called the x-axis, but x does not change. Over the x-axis, y is the one that changes its sign.'),
    w('a half turn', 'Point P(2, 5) turns 180° around the origin. Where does it land?',
      'A half turn takes the point to the opposite side of the origin, just as far away. | Right becomes left: 2 becomes −2. Up becomes down: 5 becomes −5.',
      'P lands at (−2, −5).')],
  ex: { q: 'A character in a game stands at (−1, 4). It moves 3 units to the right and 6 units down. Where is it now?', a: '(2, −2)', why: 'Step 1: Right makes x larger: −1 + 3 = 2.\nStep 2: Down makes y smaller: 4 − 6 = −2.\nStep 3: The character is at (2, −2).\nWhy not (2, 10)? That goes 6 units up, not down.' },
  wrong: ['(2, 10)', '(−4, −2)', '(−7, 7)'],
  tip: 'Make a quick sketch. The four parts of the grid tell you which signs your answer must have.' });

T('sim', {
  hook: 'Two shapes are similar if one is an exact enlargement of the other. The angles are the same, and every side is multiplied by the same number, the scale factor. That lets you measure things you cannot reach: the sun makes similar triangles with a person, a tree and their shadows.',
  pic: ['Person: 5.5 ft tall → shadow 4 ft', 'Tree: ? ft tall → shadow 26 ft', '26 ÷ 4 = 6.5', '5.5 × 6.5 = 35.75 ft'],
  cap: 'The two triangles are similar, so all sides grow by the same scale factor.',
  bridge: 'Lena’s shadow helped you find the height of a flagpole. The same idea works for a tree. The box below has all the numbers, and the steps explain what each line means.',
  steps: ['Find a pair of matching sides where you know both lengths. Here they are the shadows, 4 feet and 26 feet.', 'Divide the new one by the old one to get the scale factor: 26 ÷ 4 = 6.5. The tree’s triangle is 6.5 times as large.', 'Multiply the side you know by the same factor: 5.5 × 6.5 = 35.75. The tree is 35.75 feet tall.', 'Check with ratios. 5.5 ÷ 4 = 1.375, and 35.75 ÷ 26 = 1.375, too. ✓', 'The angles do not grow. In similar shapes, matching angles are equal.'],
  watch: [
    w('', 'Lena is 5 feet tall, and her shadow is 4 feet long. At the same time, a flagpole has a shadow of 22 feet. How tall is the flagpole?',
      'The sun shines at the same angle on both, so the two triangles are similar. | Compare the shadows: 22 ÷ 4 = 5.5. The flagpole’s triangle is 5.5 times as large. | The height grows by the same factor: 5 × 5.5 = 27.5. | Check with ratios: 5/4 = 1.25, and 27.5/22 = 1.25. ✓',
      'The flagpole is 27.5 feet tall.', 'Do not add instead of multiplying. The shadow is 18 feet longer, but the pole is not 18 feet taller than Lena.'),
    w('match the sides', 'Triangle ABC is similar to triangle DEF. AB is 4 cm, DE is 10 cm and BC is 6.5 cm. How long is EF?',
      'The letters tell you which sides match: AB goes with DE, and BC goes with EF. | Scale factor: 10 ÷ 4 = 2.5. | EF = 6.5 × 2.5 = 16.25.',
      'EF is 16.25 centimeters long.')],
  ex: { q: 'A photo is 4 inches wide and 6 inches high. Mia prints a similar one that is 14 inches wide. How high is it?', a: '21 inches', why: 'Step 1: The widths match: 14 ÷ 4 = 3.5. The new photo is 3.5 times as wide.\nStep 2: The height grows by the same factor: 6 × 3.5 = 21. The new photo is 21 inches high.\nWhy not 16 inches? That adds 10 to both sides, and then the picture would look stretched.' },
  wrong: ['16 inches', '9.3 inches', '24 inches'],
  tip: 'Write matching sides under each other before you divide. The order of the letters shows you the pairs.' });

T('dil', {
  emoji: '🔍',
  hook: 'A dilation makes a shape larger or smaller and keeps its form, like zooming in on a photo. Every distance from the center is multiplied by the same number, the scale factor. More than 1 makes the shape larger. Between 0 and 1 makes it smaller. The new shape is similar to the old one.',
  pic: null, fig: { k: 'qplane', n: 5, poly: [[2, 2], [5, 2], [2, 4]], poly2: [[1, 1], [2.5, 1], [1, 2]] },
  cap: 'The dashed triangle is the solid one after a dilation from the origin with a scale factor of 1/2.',
  bridge: 'The logo became half as large. The picture shows what that looks like. The solid triangle is the old one, and the dashed triangle is the new one.',
  steps: ['Take a corner of the solid triangle, (5, 2), and multiply both numbers by the scale factor, 1/2. It goes to (2.5, 1).', 'Do the same with the others: (2, 2) goes to (1, 1), and (2, 4) goes to (1, 2).', 'Compare the sides. The bottom of the solid triangle is 5 − 2 = 3 units long. The bottom of the dashed one is 2.5 − 1 = 1.5 units. That is half, too.', 'The angles did not change, so the two triangles have the same shape. They are similar.'],
  watch: [
    w('', 'A designer draws a logo with corners at A(2, 1), B(6, 1) and C(6, 4). She dilates it from the origin with a scale factor of 1/2. Where are the new corners?',
      'From the origin, multiply both coordinates of each corner by 1/2. | A(2, 1) goes to (1, 0.5). | B(6, 1) goes to (3, 0.5). | C(6, 4) goes to (3, 2). | Check a side: AB was 6 − 2 = 4 units long, and now it is 3 − 1 = 2. It is half as long. ✓',
      'The new corners are (1, 0.5), (3, 0.5) and (3, 2).', 'Do not take 1/2 away from every coordinate. That would only slide the logo. A dilation multiplies.'),
    w('find the scale factor', 'A dilation from the origin moves (8, 6) to (6, 4.5). What is the scale factor?',
      'Divide the new number by the old one: 6 ÷ 8 = 0.75. | Test it with the other coordinate: 6 × 0.75 = 4.5. ✓ | It is less than 1, so the shape becomes smaller.',
      'The scale factor is 0.75, or 3/4.')],
  ex: { q: 'A dilation from the origin moves the point (4, 6) to (10, 15). What is the scale factor?', a: '2.5', why: 'Step 1: Divide the new number by the old one: 10 ÷ 4 = 2.5.\nStep 2: Test the other coordinate: 6 × 2.5 = 15. ✓ The scale factor is 2.5.\nWhy not 0.4? That is 4 ÷ 10. A scale factor below 1 would make the shape smaller, but here it grew.' },
  wrong: ['0.4', '6', '9'],
  tip: 'New ÷ old gives the scale factor. Check it with both coordinates.' });

T('volps', {
  hook: 'Pour water from a cone into a cylinder with the same base and height. You need exactly 3 cones to fill the cylinder. So a cone holds one third of the cylinder around it, and a pyramid holds one third of its prism. A sphere has its own formula: V = 4/3 × π × r³.',
  bridge: 'The paper cone held one third of what its height promised. The steps show where the one third comes in, with the cone in the picture.',
  steps: ['Find the area of the round base: π × 3 × 3 = 9π square centimeters.', 'Multiply by the height, 7 centimeters. That is a full cylinder: 9π × 7 = 63π cubic centimeters.', 'The cone is one third of it: 63π ÷ 3 = 21π cubic centimeters.', 'A pyramid works the same way. Multiply the area of its base by the height, and take one third.', 'A ball has no base. Use V = 4/3 × π × r³.'],
  watch: [
    w('', 'A shop sells lemonade in two paper cups. One is a cone with a radius of 1.5 inches and a height of 5 inches. The other is a cylinder with the same radius and a height of 2 inches. Which one holds more?',
      'The area of the circle is the same for both: π × 1.5 × 1.5 = 2.25π square inches. | Cone: 2.25π × 5 = 11.25π, and one third of that is 3.75π cubic inches. | Cylinder: 2.25π × 2 = 4.5π cubic inches. | 4.5π is more than 3.75π.',
      'The cylinder holds more: 4.5π cubic inches, compared to 3.75π for the cone.', 'Do not choose the cone just because it is more than twice as high. A cone holds only one third of a cylinder with the same height.'),
    w('a ball', 'A beach ball is 18 inches across. How much air is in it? Leave π in your answer.',
      '18 inches across means that the radius is 9 inches. | r³ = 9 × 9 × 9 = 729. | 4/3 × 729 = 972.',
      'The ball holds 972π cubic inches of air.')],
  ex: { q: 'A paper cone for popcorn has a radius of 2.5 inches and a height of 6 inches. What is its volume in terms of π?', a: '12.5π cubic inches', why: 'Step 1: The round opening has an area of π × 2.5 × 2.5 = 6.25π square inches.\nStep 2: A cylinder of this height has 6.25π × 6 = 37.5π cubic inches.\nStep 3: The cone holds one third of it: 37.5π ÷ 3 = 12.5π cubic inches.\nWhy not 37.5π? That is the cylinder. You need three cones to fill it.' },
  wrong: ['37.5π cubic inches', '18.75π cubic inches', '5π cubic inches'],
  tip: 'Use the height that goes straight up from the base, never the slanted side.' });

/* ---------- Data and probability ---------- */
T('stats', {
  hook: 'When you compare two groups, one number is not enough. The center (mean or median) tells what is typical. The spread (range, IQR or MAD) tells how much the values differ from each other. Two teams can have the same typical score, but one of them can be much harder to predict.',
  bridge: 'The two buses had almost the same median, but very different spreads. The two basketball teams in the box are another pair like that. The steps show how to compare them.',
  steps: ['Find the center. The scores are in order, so the median is the one in the middle: 45 for Team A and 45 for Team B.', 'Find the spread. The range is the highest score minus the lowest: 47 − 40 = 7 for Team A, and 60 − 30 = 30 for Team B.', 'Say what it means. Both teams usually score about 45 points. But Team A is much steadier, because its scores differ by only 7 points, compared to 30 for Team B.', 'Is one value far away from all the others? Then use the median and the IQR, because an outlier pulls the mean and the range.'],
  watch: [
    w('', 'Two buses take Ivy to school. Bus A took 18, 20, 21, 22 and 24 minutes on five days. Bus B took 12, 15, 20, 28 and 35 minutes. Ivy must never be late. Which bus should she take?',
      'Find the medians, the middle values: Bus A 21 minutes, Bus B 20 minutes. They are almost the same. | Find the ranges: Bus A 24 − 18 = 6 minutes, Bus B 35 − 12 = 23 minutes. | Bus B is sometimes very fast and sometimes very slow. Bus A is nearly always the same.',
      'Ivy should take Bus A. Even though both buses usually need about 20 minutes, the times of Bus A differ by only 6 minutes, compared to 23 for Bus B.', 'Do not look only at the medians. Then Bus B seems better by one minute, but the spread tells the important part.'),
    w('one value that is far away', 'The ages at a birthday table are 11, 12, 12, 13, 14 and 60. Which number describes a typical age better, the mean or the median?',
      'Mean: the sum is 122, and 122 ÷ 6 ≈ 20.3. Nobody at the table is close to 20. | Median: halfway between the two middle values, 12 and 13, so 12.5. | The 60 is an outlier. It pulls the mean up, but it hardly moves the median.',
      'The median, 12.5, describes a typical age better than the mean of about 20.3.')],
  ex: { q: 'Seven houses on a street were sold for about $320,000 each. Then a mansion on the same street was sold for $2,400,000. Which measure hardly changes?', a: 'the median', why: 'Step 1: The mansion is an outlier, far away from the other prices.\nStep 2: The median is in the middle of the ordered list. One more price at the end hardly moves the middle.\nWhy not the mean? It adds up all the prices, so the $2,400,000 pulls it far up.' },
  wrong: ['the mean', 'the range', 'the total of all prices'],
  tip: 'First ask what is typical. Then ask how much it changes. Good answers use both.' });

T('sample', {
  hook: 'Asking all 1,240 students in a school takes too long, so you ask a small part of them, a sample. If the sample is random, every student has the same chance to be asked, and the sample looks like the whole school. If you ask only your friends, it looks like your friends.',
  pic: ['Sample: 12 of 40 students like soccer', '12 ÷ 40 = 0.30 = 30%', 'School of 850: 0.30 × 850 = 255'],
  cap: 'The percent in the sample is used for the whole school.',
  bridge: 'The cafeteria asked 80 students to plan for 1,240. The box below shows a smaller survey, about sports. The steps show how to go from a sample to a whole school.',
  steps: ['Name the two groups. The sample is the 40 students who were asked. The population is the whole school, 850 students.', 'Ask if the sample is fair. It is, if the 40 students were picked at random, so that everyone had the same chance.', 'Find the percent in the sample: 12 ÷ 40 = 0.30 = 30%.', 'Use the same percent for the whole school: 0.30 × 850 = 255. About 255 students in the school like soccer.'],
  watch: [
    w('', 'A school has 1,240 students. The cafeteria asks 80 students, chosen at random from the school list, and 22 of them want a lunch without meat. About how many lunches without meat should it cook?',
      'Check the sample first. It is random, so it can stand for the whole school. | Find the part in the sample: 22 ÷ 80 = 0.275, or 27.5%. | Use the same part for everyone: 0.275 × 1,240 = 341.',
      'The cafeteria should cook about 341 lunches without meat.', 'Do not think that 341 is exact. Another random sample may give 310 or 370, so the cafeteria should cook a few extra.'),
    w('is the sample fair?', 'To find out if the town wants a new skate park, Max asks 40 people at the skate shop. 36 of them say yes. Can he say that 90% of the town wants the park?',
      'The population is the whole town. | People at a skate shop like skating more than most people do. | Others in the town had no chance to be asked, so the sample is biased.',
      'No, because his sample is biased. He should ask people who are picked at random from the whole town.')],
  ex: { q: 'A principal wants to know what lunch the 850 students of her school like best. Which sample is the fairest?', a: '50 students picked at random from the school list', why: 'Step 1: In a fair sample, every student has the same chance to be asked.\nStep 2: The school list has every student on it, and the 50 are picked at random. So this sample is fair.\nWhy not the first 50 in the pizza line? They already chose pizza, and all other students have no chance to be asked.' },
  wrong: ['the first 50 students in the pizza line', '50 students from the soccer teams', 'the 50 students who live closest to the school'],
  tip: 'Ask: “Who could not be in this sample?” If you find a whole group, the sample is not fair.' });

T('graphs', {
  hook: 'Each kind of graph answers one kind of question. A circle graph shows how a whole is split into parts. A line graph shows how something changes over time. Bars compare separate groups. Choose the graph that lets a reader see the answer without computing.',
  pic: null, fig: { k: 'pie', title: 'How Maya spends $240 a month', parts: [['Savings', 50], ['Food', 25], ['Games', 25]] },
  cap: 'Maya earns $240 a month by walking dogs. The whole circle stands for the $240.',
  bridge: 'In the family’s circle graph, one slice was given in percent and the other in degrees. Maya’s circle graph is simpler. The steps show how percents, dollars and degrees belong together.',
  steps: ['The whole circle is 100%, and here that is $240. Check the slices: 50% + 25% + 25% = 100%.', 'For the dollars, take the percent of the whole. Savings: 0.50 × $240 = $120. Food: 0.25 × $240 = $60.', 'For the size of a slice, take the percent of 360°. Savings: 0.50 × 360° = 180°, half of the circle. Food: 0.25 × 360° = 90°, a quarter of it.', 'Other questions need other graphs. Change over time: a line graph. Separate groups: a bar graph. Numbers in equal intervals: a histogram.'],
  watch: [
    w('', 'A family spends $5,400 a month. In their circle graph, the slice for rent is 36%, and the slice for food is 54° wide. How many dollars go to rent, and how many go to food?',
      'Rent is 36% of the whole: 0.36 × $5,400 = $1,944. | Food is given in degrees. The whole circle has 360°, so the slice is 54 ÷ 360 = 0.15 of it. | 0.15 × $5,400 = $810.',
      'Each month, the family spends $1,944 on rent and $810 on food.', 'Do not read 54° as 54%. The slice is 54 of 360 degrees, and that is only 15% of the circle.'),
    w('choose the graph', 'Zoe measured the temperature every hour from 8 a.m. to 6 p.m. She wants to show when it rose the fastest. Which graph should she use?',
      'She wants to show a change over time. | On a line graph, the steepest part is where the temperature rose the fastest. | A circle graph cannot show this, because the temperatures are not parts of a whole.',
      'Zoe should use a line graph.')],
  ex: { q: 'A class measures a sunflower every Monday for 10 weeks. Which graph best shows how the plant grew?', a: 'line graph', why: 'Step 1: The height is measured again and again, so the question is about change over time.\nStep 2: A line graph shows change over time. You see at once when the plant grew fast.\nWhy not a circle graph? The ten heights are not parts of one whole.' },
  wrong: ['circle graph', 'histogram', 'box plot'],
  tip: 'Parts of a whole: circle graph. Change over time: line graph. Separate groups: bar graph. Numbers in intervals: histogram.' });

T('prob', {
  hook: 'Probability is a number from 0 to 1 that tells how likely something is. 0 means it cannot happen, 1 means it must happen, and 1/2 means both ways are equally likely. If all outcomes are equally likely, you count: the outcomes you want, out of all the outcomes there are.',
  bridge: 'The wheels had equal parts, and you counted the parts you wanted. A bag of marbles works the same way. The picture shows a bag with 3 red and 2 blue marbles.',
  steps: ['Count all the marbles that you could pick: 5.', 'Count the ones you want. 3 of them are red.', 'Divide: P(red) = 3/5 = 0.6. You read P(red) as “the probability of red”.', 'Use it to predict. If you pick 200 times and always put the marble back, expect 3/5 × 200 = 120 reds.', '3/5 comes from reasoning, so it is the theoretical probability. If you really pick and get 7 reds in 10 tries, 7/10 is the experimental probability.'],
  watch: [
    w('', 'A school fair has a wheel with 8 equal parts, and 3 of them win a prize. The fair expects 240 spins. Each prize costs $2.75. About how much money should it plan for prizes?',
      '3 of 8 equal parts win, so the probability of a prize is 3/8. | In 240 spins, expect 3/8 × 240 = 90 prizes. | Each prize costs $2.75: 90 × $2.75 = $247.50.',
      'The fair should plan about $247.50 for prizes, because it can expect about 90 winners.', 'Do not think that there will be exactly 90 winners. There may be 83 or 97. The more spins, the closer the part of winners comes to 3/8.'),
    w('what really happened', 'Another wheel has 4 equal parts, and one of them is red. In 200 spins it stopped on red 78 times. Would you say that the wheel is fair?',
      'By reasoning, red should come up 1/4 of the time: 1/4 × 200 = 50 times. | It came up 78 times. That is 78 ÷ 200 = 39%, and 25% was expected. | A small difference is normal. After 200 spins, a difference this large is a strong sign.',
      'Probably not. Red came up 39% of the time, compared to the 25% that a fair wheel should give.')],
  ex: { q: 'A bag has 8 green, 12 yellow and 5 red marbles. You pick one without looking. What is the probability that it is green?', a: '8/25', why: 'Step 1: Count all the marbles: 8 + 12 + 5 = 25.\nStep 2: 8 of them are green, so P(green) = 8/25.\nWhy not 8/17? That compares green with the other marbles. You need all of them, and the green ones are in the bag, too.' },
  wrong: ['8/17', '1/3', '17/25'],
  tip: 'Your answer can never be more than 1 or less than 0. If it is, you divided the wrong way around.' }, {
  hook: 'Sometimes you care about two things that happen together, like a coin and a number cube. Each side of the coin can come with each of the 6 numbers. That gives 2 × 6 = 12 pairs, and each pair is equally likely. A list or a table makes sure that you miss none.',
  bridge: 'You listed the pairs of a spinner and a coin. The box below does it for a coin and a number cube. H1 means heads on the coin and a 1 on the cube.',
  steps: ['Count each part. The coin has 2 results, and the cube has 6.', 'Multiply to know how many pairs there are: 2 × 6 = 12. Then you can check your list.', 'Write the list in order: first all pairs with heads, and then all pairs with tails.', 'Find the pairs you want. Heads and a 6 is only H6.', 'Divide by all the pairs: 1 of 12, so the probability is 1/12.'],
  watch: [
    w('', 'You win a game if you spin blue AND flip heads. The spinner has three equal parts: red, blue and green. What is the probability that you win?',
      'Every color can come with heads or tails: 3 × 2 = 6 pairs. | List them: red-H, red-T, blue-H, blue-T, green-H, green-T. | Only one of the 6 pairs wins: blue-H.',
      'The probability that you win is 1/6.', 'There are not 3 + 2 = 5 pairs. Each color makes two pairs, so you multiply.'),
    w('at least one', 'You flip two coins. What is the probability of at least one head?',
      'List the pairs: HH, HT, TH, TT. | “At least one” means one or two heads: HH, HT and TH. | That is 3 of the 4 pairs. | A shortcut: the only pair without a head is TT, so 1 − 1/4 = 3/4.',
      'The probability of at least one head is 3/4.')],
  ex: { q: 'A store gives away a phone case. The computer picks one of 5 colors and one of 3 sizes at random. What is the probability that you get a blue case in the largest size?', a: '1/15', why: 'Step 1: Every color can come with every size: 5 × 3 = 15 pairs.\nStep 2: Only one pair is blue and the largest size.\nStep 3: The probability is 1/15.\nWhy not 1/8? That adds 5 + 3. Each color comes in 3 sizes, so you multiply.' },
  wrong: ['1/8', '1/5', '2/15'],
  tip: '“At least one” is often easier backward: find the probability of none, and subtract it from 1.' });

T('comp', {
  hook: 'A compound event is made of two or more simple events, like a coin flip and a spin. To find its probability, you must see every result that can happen. A table is good for two events. A tree works for three or more. Then count, just as you do with one event.',
  bridge: 'The sandwiches and drinks were a compound event, and so are a coin and a spinner. The table in the picture shows every result, one in each box.',
  steps: ['The rows are the 2 sides of the coin. The columns are the 3 colors of the spinner.', 'Count the boxes: 2 × 3 = 6. All of them are equally likely.', 'Find the boxes you want. “Heads and blue” is one box, so its probability is 1/6.', 'You can also multiply the two chances: 1/2 × 1/3 = 1/6. This works because the coin does not change what the spinner does.'],
  watch: [
    w('', 'A lunch box is packed at random. It gets one of 5 sandwiches and one of 6 drinks. One of the sandwiches is turkey, and one of the drinks is milk. What is the probability that you get turkey with milk?',
      'Each sandwich can come with each drink: 5 × 6 = 30 different lunches. | Only one of them is turkey with milk. | So the probability is 1/30. | Check by multiplying the chances: 1/5 × 1/6 = 1/30. ✓',
      'The probability of turkey with milk is 1/30.', 'Do not add 1/5 + 1/6. It is harder to get both than to get just one, so the answer must be smaller than 1/5 and smaller than 1/6.'),
    w('more than one good result', 'You roll two number cubes. What is the probability that the sum is 4?',
      'There are 6 × 6 = 36 pairs. | A sum of 4 comes from 1 and 3, from 2 and 2, and from 3 and 1. That is 3 pairs. | 3/36 = 1/12.',
      'The probability of a sum of 4 is 1/12.', '1 and 3 counts twice. Think of one red cube and one blue cube: then 1 and 3 is a different pair than 3 and 1.')],
  ex: { q: 'You flip a coin and roll a number cube. What is the probability of tails and an even number?', a: '1/4', why: 'Step 1: There are 2 × 6 = 12 pairs.\nStep 2: Tails can come with 2, 4 or 6. That makes 3 pairs.\nStep 3: 3/12 = 1/4.\nWhy not 1/2? Half of the numbers are even, but you also need tails.' },
  wrong: ['1/2', '1/12', '3/8'],
  tip: 'Write down one complete result, like “turkey, milk”. Then you know what you are counting.' });

T('simul', {
  bridge: 'Theo used 4 digits as his model, because his chance was 1 out of 4. A chance of 60% needs another model. The box below shows it for a basketball player who makes 60% of her shots.',
  hook: 'Some questions are hard to answer by counting, and it would take too long to watch the real thing. A simulation is a model that has the same chances. If a player makes 60% of her shots, let 6 of the 10 digits mean “she scores”. Then random digits can play a hundred games for you in a few minutes.',
  watch: [
    w('', 'A cereal box has a toy inside 1 time out of 4. Theo wants to know how likely he is to get at least one toy in 3 boxes. He lets the digits 1, 2, 3 and 4 stand for boxes, where 1 means a toy, and skips all other digits. In 40 trials of 3 digits, 23 trials had at least one 1. What is his estimate?',
      'Check the model first. 1 of 4 digits means a toy, so the chance is 1/4. It fits. | One trial is 3 digits, because he buys 3 boxes. | A success is a trial with at least one 1. There were 23. | Divide by the number of trials: 23 ÷ 40 = 0.575.',
      'Theo estimates that he gets at least one toy about 58% of the time.', 'Do not divide by the 120 digits. Each trial answers the question once, so divide by the 40 trials.'),
    w('plan it yourself', 'The chance of rain is 1/6 on each of the next 5 days. How can you simulate the 5 days with a number cube?',
      'A number cube has 6 equal results, and one of them must mean rain. Let 1 mean rain. | 2, 3, 4, 5 and 6 mean dry. | There are 5 days, so one trial is 5 rolls.',
      'Roll the cube 5 times for each trial. A 1 means rain, and any other number means a dry day.')],
  tip: 'Before you start, finish two sentences: “One trial is ...” and “It is a success if ...”.' });
}
