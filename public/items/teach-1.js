/* Grade 1 math lessons in three short pages (the idea, watch me, your turn), written the way an experienced teacher explains (Nehal, 2026-12-31).
   Loaded after teach-2.js. The text is read aloud: very short sentences. Changed text needs new clips. Holds no questions. */
{
const L = window.OWL_LESSONS['1'];
const T = (id, ...parts) => {
  if (!L[id]) throw new Error('teach-1: no lesson ' + id);
  const old = L[id].parts || [], o = L[id] = { ...L[id], ...parts[0] };
  if (old.length > parts.length - 1 || parts.slice(old.length + 1).some(p => !p.title)) throw new Error('teach-1: parts of ' + id);
  if (parts.length > 1) o.parts = parts.slice(1).map((p, i) => ({ ...old[i], ...p }));
};
const w = (title, q, steps, a, careful, x = {}) => ({ title, q, steps: steps.split(' | '), a, ...(careful ? { careful } : {}), ...x });

T('count', {
  emoji: '🖍️', title: 'Count past 100', re: 'after|before|count|missing|between|write|says',
  about: 'After 100 comes 101, and then 102. The numbers go on the same way up to 120 and more.',
  hook: 'You can count to 100. But what comes then? The numbers do not stop! Think of a big box of crayons. You count 98, 99, 100. Then you start again with the ones: 101, 102, 103. Say “one hundred” first. Then say the small number.',
  pic: null, ask: 'Which number is missing?', fig: { k: 'path', v: [107, 108, 109, null, 111] }, cap: 'Each number is 1 more than the one before.',
  bridge: 'You counted on by ones. You can count back, too.',
  steps: ['Look at 109. It ends with a 9.', 'After 9 ones, a new ten starts.', 'So now there is 1 ten and there are 0 ones: 110.'],
  ans: 'The missing number is 110.',
  watch: [
    w('count back', 'Nia counts back: 103, 102, 101. What are the next two numbers?', 'Count back means 1 less each time. | 1 less than 101 is 100. | 1 less than 100 is 99.', 'The next two numbers are 100 and 99.', 'Do not jump from 101 to 99. Say 100, too.'),
    w('write the number', 'Max has one hundred fourteen beads. How does he write that number?', 'One hundred is 100. So the first digit is 1. | Fourteen is 14. Write 14 after the 1. | That makes 114.', 'Max writes 114.', 'Do not write 10014. That is a much larger number.')],
  turn: [
    { q: 'What number comes right after 119?', a: '120', why: 'Step 1: 119 ends with a 9.\nStep 2: After 9 ones, a new ten starts.\nStep 3: So 120 comes next.', wrong: [['110', 'That comes right after 109.'], ['118', 'That comes right before 119.'], ['200', 'That is too far. Go just 1 more.']] },
    { q: 'Liv counts her steps: 96, 97, 98, 99. Which number does she say next?', a: '100', why: 'Step 1: 99 is 9 tens and 9 ones.\nStep 2: 1 more makes 10 tens.\nStep 3: 10 tens is 100.', wrong: [['90', 'That is less than 99. She counts on.'], ['910', 'After 9 tens come 10 tens. What number is that?'], ['101', 'You left out one number.']] }],
  lead: 'Count by ones, and it takes a long time. Next, you learn to skip!', tip: 'After a 9, a new ten starts.' }, {
  emoji: '🧦', title: 'Skip counting', re: 'by 2s|by 5s|by 10s|skip|twos|fives|tens|jump|each time',
  about: 'Skip counting is a fast way to count. Count by 2s, by 5s or by 10s.',
  hook: 'How many socks are there? You can count 1, 2, 3, 4. But socks come in pairs! So count 2, 4, 6, 8. That is skip counting. You can count by 5s and by 10s, too.',
  pic: null, ask: 'How many fingers are on these hands?', fig: { k: 'crew', rows: [['🖐️', 6]] }, cap: 'Each hand has 5 fingers.',
  bridge: 'You counted fingers by 5s. Now look at a row of numbers. First find the jump.',
  steps: ['There are 5 fingers on each hand. So count by 5s.', 'Say one number for each hand: 5, 10, 15, 20, 25, 30.'],
  ans: 'There are 30 fingers on 6 hands.',
  watch: [
    w('find the jump', 'Which number is missing? 30, 40, 50, ☐, 70', 'From 30 to 40 is 10 more. | From 40 to 50 is 10 more, too. So each jump is 10. | 10 more than 50 is 60.', 'The missing number is 60.', 'Do not write 51. Each jump is 10, not 1.'),
    w('start at any number', 'Ty has 14 stamps. He gets 2 more each day. How many stamps does he have after 3 days?', 'Start at 14. Make one jump of 2 for each day. | After day 1 he has 16. After day 2 he has 18. | After day 3 he has 20.', 'Ty has 20 stamps after 3 days.', 'Do not say 14 for day 1. He has 14 before the first day.')],
  turn: [
    { q: 'There are 7 bikes. Each bike has 2 wheels. How many wheels is that?', a: '14', why: 'Step 1: Each bike has 2 wheels. So count by 2s.\nStep 2: Say one number for each bike: 2, 4, 6, 8, 10, 12, 14.\nStep 3: That is 14 wheels.', wrong: [['9', 'You added 7 and 2. Count by 2s, one time for each bike.'], ['7', 'That is how many bikes there are.'], ['12', 'You counted 6 bikes. Count one more.']] },
    { q: 'Which number is missing? 65, 70, 75, ☐, 85', a: '80', why: 'Step 1: From 65 to 70 is 5 more.\nStep 2: So each jump is 5.\nStep 3: 5 more than 75 is 80.', wrong: [['76', 'Each jump is 5, not 1.'], ['90', 'That comes after 85.'], ['78', 'That is only 3 more than 75.']] }],
  tip: 'First find the jump. Then keep jumping.' });

T('pv', {
  emoji: '🧱', title: 'Tens and ones', re: 'tens and|digit|worth|blocks|what number|how many tens|bundle|packs',
  about: 'A two-digit number has tens and ones. The first digit tells the tens. The second digit tells the ones.',
  hook: 'Look at a big pile of straws. How many are there? Put 10 straws in each bundle. Then count the bundles and the single straws. The bundles are tens. The single straws are ones. Now two digits tell you the whole number!',
  pic: null, ask: 'How many straws are there?', fig: { k: 'blocks', h: 0, t: 3, o: 8 }, cap: 'A long block is a bundle of 10 straws. A small block is 1 straw.',
  bridge: 'You counted bundles of straws. Now count bags of apples.',
  steps: ['Count the long blocks. 3 tens is 30.', 'Count the small blocks. There are 8 ones.', 'Put them together: 30 + 8 = 38.'],
  ans: 'There are 38 straws.',
  watch: [
    w('no ones', 'A farmer has 5 bags. There are 10 apples in each bag. How many apples is that?', '5 bags is 5 tens. Write a 5. | There are no single apples. So write a 0 for the ones.', 'That is 50 apples.', 'Do not write 5. The 0 shows that the 5 is tens.'),
    w('the place matters', 'Ann has 27 stickers. Bo has 72 stickers. Do they have the same number?', '27 is 2 tens and 7 ones. | 72 is 7 tens and 2 ones. | 7 tens is more than 2 tens.', 'No. Bo has 72 stickers, and Ann has only 27.', 'Do not look only at the digits. Look at their places.')],
  turn: [
    { q: 'A box has 6 packs of 10 markers and 4 single markers. How many markers is that?', a: '64', why: 'Step 1: 6 packs is 6 tens: 60.\nStep 2: There are 4 single markers.\nStep 3: 60 + 4 = 64.', wrong: [['46', 'The 6 is packs of 10. It is the tens.'], ['10', 'You added 6 and 4. But each pack has 10 markers.'], ['604', 'There is room for only one digit in each place.']] },
    { q: 'What is the 8 worth in 83?', a: '80', why: 'Step 1: The 8 is the first digit. It tells the tens.\nStep 2: 8 tens is 80.', wrong: [['8', 'The 8 is tens, not ones.'], ['3', 'That is the other digit.'], ['83', 'That is the whole number. Look at just the 8.']] }],
  lead: 'What if you have more than 9 ones? Then you make a new ten!', tip: 'Tens first, then ones.' }, {
  emoji: '🪙', title: 'Make a new ten', re: '\\b1\\d ones|trade|another way|same as|ten apart|more ones',
  about: '10 ones make 1 ten. So 3 tens and 15 ones is the same as 4 tens and 5 ones.',
  hook: 'You have 10 pennies. You can trade them for 1 dime. You still have the same money. Ones work like this, too. 10 ones are the same as 1 ten. So when you have many ones, make a new ten!',
  pic: null, ask: 'Which number do these blocks show?', fig: { k: 'blocks', h: 0, t: 3, o: 15 }, cap: 'There are 3 long blocks and 15 small blocks.',
  bridge: 'You made a new ten with blocks. A baker can do the same with muffins.',
  steps: ['Take 10 of the 15 ones. They make a new ten.', 'Now there are 4 tens.', '5 ones are left.'],
  ans: 'The blocks show 45.',
  watch: [
    w('more than 9 ones', 'A baker has 2 boxes of 10 muffins and 13 single muffins. How many muffins does she have?', '13 is 1 ten and 3 ones. | 2 tens and 1 more ten is 3 tens. | 3 tens and 3 ones is 33.', 'The baker has 33 muffins.', 'Do not write 213. Make a new ten first.'),
    w('break up a ten', 'Jay has 4 dimes and 2 pennies. He trades 1 dime for 10 pennies. What does he have now?', 'He gives 1 dime away. So 3 dimes are left. | He gets 10 pennies. Now he has 12 pennies. | 3 dimes and 12 pennies is still 42 cents.', 'Jay has 3 dimes and 12 pennies. That is still 42 cents.', 'Do not think that he has more money now. He only has more coins.')],
  turn: [
    { q: 'Which number is the same as 5 tens and 11 ones?', a: '61', why: 'Step 1: 11 ones is 1 ten and 1 one.\nStep 2: 5 tens and 1 more ten is 6 tens.\nStep 3: 6 tens and 1 one is 61.', wrong: [['511', 'There is room for only one digit in each place.'], ['51', 'You left out the new ten.'], ['16', 'You added 5 and 11. But the 5 is tens.']] },
    { q: 'Which one is the same as 36?', a: '2 tens and 16 ones', why: 'Step 1: 16 ones is 1 ten and 6 ones.\nStep 2: 2 tens and 1 more ten is 3 tens.\nStep 3: 3 tens and 6 ones is 36.', wrong: [['3 tens and 16 ones', 'That is one ten too many.'], ['6 tens and 3 ones', 'That is 63. Look at the places.'], ['2 tens and 6 ones', 'That is only 26.']] }],
  tip: '10 ones? Make a ten!' });

T('cmp', {
  emoji: '🏆', title: 'Which number is greater?', re: 'greater|greatest|most|fewer|less|more',
  about: 'To compare two numbers, look at the tens first. If the tens are the same, look at the ones.',
  hook: 'Ana has 28 shells. Max has 31 shells. Ana says, “I have an 8. So I have more!” Is she right? No! Look at the tens first. Max has 3 tens, and Ana has only 2 tens. Max has more shells.',
  pic: null, ask: 'Which team has the most points?', fig: { k: 'tbl', h: ['Team', 'Points'], rows: [['Bears', '64'], ['Lions', '46'], ['Owls', '61']] }, cap: 'Three teams and their points.',
  bridge: 'You found the most points. Now find out who has fewer.',
  steps: ['Look at the tens: 6, 4 and 6. So it is not the Lions.', 'The Bears and the Owls both have 6 tens. Look at the ones.', '4 ones is more than 1 one. So 64 is more than 61.'],
  ans: 'The Bears have the most points. They have 64.',
  watch: [
    w('who has fewer?', 'Joy reads 52 pages. Sam reads 48 pages. Who reads fewer pages?', '52 has 5 tens. 48 has 4 tens. | 4 tens is less than 5 tens. | So 48 is less than 52.', 'Sam reads fewer pages. He reads 48, and Joy reads 52.', 'Do not look at the 2 and the 8 first. Look at the tens first.'),
    w('a number past 100', 'A jar has 97 beans. A bag has 104 beans. Which one has more beans?', '97 is less than 100. | 104 is 100 and 4 more. | So 104 is more than 97.', 'The bag has more beans. It has 104, and the jar has 97.', 'Do not pick 97 because of the 9. You say 97 before 100 when you count.')],
  turn: [
    { q: 'Which number is the greatest?', a: '80', why: 'Step 1: Look at the tens: 8 tens, 7 tens, 5 tens and no tens.\nStep 2: 8 tens is the most.\nStep 3: So 80 is the greatest.', wrong: [['79', 'It has 7 tens. One number has more tens.'], ['58', 'It has only 5 tens.'], ['9', 'It has no tens.']] },
    { q: 'Uma has 35 cards. Which number is less than 35?', a: '29', why: 'Step 1: 35 has 3 tens.\nStep 2: 29 has only 2 tens.\nStep 3: So 29 is less than 35.', wrong: [['53', 'It has 5 tens. That is more.'], ['36', 'You say 36 right after 35. So it is more.'], ['35', 'That is the same number.']] }],
  lead: 'You can tell which number is greater. Next, show it with a sign.', tip: 'Look at the tens first.' }, {
  emoji: '🐊', title: 'Signs and order', re: 'sign|<|>|order|least to|between|which is true|in the space|goes in',
  about: 'The open side of < and > is next to the greater number. The sign = means that both are the same.',
  hook: 'Think of a hungry alligator. It opens its mouth for the bigger meal. The signs < and > work like that. The open side is next to the greater number. The point is next to the smaller number. And = means that both are the same.',
  pic: null, ask: 'Which sign goes in the box? 58 ☐ 85', fig: { k: 'tbl', h: ['Number', 'Tens', 'Ones'], rows: [['58', '5', '8'], ['85', '8', '5']] }, cap: 'The digits are the same. But the places are not.',
  bridge: 'You compared two numbers. Now put three numbers in order.',
  steps: ['58 has 5 tens. 85 has 8 tens.', 'So 85 is greater. The open side goes next to 85.', 'Write 58 < 85.'],
  ans: 'The sign is <. You say, “58 is less than 85.”',
  watch: [
    w('three numbers', 'Three trains have the numbers 42, 24 and 40. Put them in order. Start with the least.', '24 has only 2 tens. So it is the least. | 42 and 40 both have 4 tens. Look at the ones. | 0 ones is less than 2 ones. So 40 comes next.', 'The order is 24, 40, 42.', 'Do not stop after the first number. Compare the other two, as well.'),
    w('a number in between', 'Ben thinks of a number. It is more than 66 and less than 69. It is not 67. What is the number?', 'Count on from 66: 67, 68, 69. | 67 and 68 are in between. | It is not 67. So it is 68.', 'Ben thinks of 68.', 'Do not say 69. The number must be less than 69.')],
  turn: [
    { q: 'Which sign goes in the box? 91 ☐ 89', a: '>', why: 'Step 1: 91 has 9 tens, and 89 has 8 tens.\nStep 2: So 91 is greater.\nStep 3: The open side goes next to 91: 91 > 89.', wrong: [['<', 'This sign says that 91 is less. Look at the tens.'], ['=', 'The two numbers are not the same.'], ['+', 'This sign is for adding. You want to compare.']] },
    { q: 'Which list goes from least to greatest?', a: '15, 50, 51', why: 'Step 1: 15 has only 1 ten. It comes first.\nStep 2: 50 and 51 both have 5 tens. Look at the ones.\nStep 3: 50 comes before 51.', wrong: [['51, 50, 15', 'This list goes from greatest to least.'], ['15, 51, 50', 'Look at the ones of 51 and 50.'], ['50, 51, 15', '15 has only 1 ten. It must come first.']] }],
  tip: 'The open side is next to the greater number.' });

T('pat', {
  emoji: '🥁', title: 'Patterns',
  about: 'A pattern follows a rule. Some patterns repeat. In others, each number changes by the same amount.',
  hook: 'Clap, clap, stomp. Clap, clap, stomp. You know what comes next! The same part comes again and again. That is a pattern. Numbers can make a pattern, too. Then each number changes by the same amount.',
  pic: null, ask: 'Which color comes next?', fig: { k: 'crew', mix: ['🔴', '🔵', '🔵', '🔴', '🔵', '🔵', '🔴', '🔵'] }, cap: 'Say the colors from left to right.',
  bridge: 'This pattern has colors. The next one has numbers.',
  steps: ['Find the part that comes again: red, blue, blue.', 'Look at the end: red, blue.', 'One blue is still missing.'],
  ans: 'Blue comes next.',
  watch: [
    w('numbers go up', 'Kim builds towers. They have 2, 5, 8 and 11 blocks. How many blocks does the next tower have?', 'From 2 to 5 is 3 more. | From 5 to 8 is 3 more, too. So the rule is: add 3. | 11 + 3 = 14.', 'The next tower has 14 blocks.', 'Do not say 12. Each tower gets 3 more blocks, not 1.'),
    w('numbers go down', 'A baker has 20 rolls. She sells 5 rolls each hour. So she has 20, then 15, then 10. How many rolls does she have next?', 'The numbers go down. | Each number is 5 less than the one before. | 5 less than 10 is 5.', 'Next, she has 5 rolls.', 'Do not add. The baker sells rolls, so there are fewer.')],
  turn: [
    { q: 'What comes next? star, star, moon, star, star, ?', a: 'moon', why: 'Step 1: The part that comes again is star, star, moon.\nStep 2: At the end there are two stars.\nStep 3: After two stars comes a moon.', wrong: [['star', 'Two stars are there already. What comes after two stars?'], ['sun', 'There is no sun in this pattern.'], ['two moons', 'Only one moon comes each time.']] },
    { q: 'Which number is missing? 4, 8, 12, ☐, 20', a: '16', why: 'Step 1: From 4 to 8 is 4 more.\nStep 2: From 8 to 12 is 4 more, too.\nStep 3: 12 + 4 = 16.', wrong: [['13', 'Each number is 4 more, not 1 more.'], ['14', 'That is only 2 more than 12.'], ['18', 'That is 6 more than 12. Each jump is the same.']] }],
  tip: 'Find the rule. Then use it again.' });

T('facts', {
  emoji: '🥚', title: 'Add with a ten', re: '\\+|add|in all|double|make a ten|altogether|total',
  about: 'To add numbers like 8 and 6, fill up to 10 first. Then add what is left. You can also use a double.',
  hook: 'You have 9 grapes. Mom gives you 4 more. You can count all of them. But there is a faster way! Fill up to 10 first. Then add what is left. It is easy to add to 10.',
  pic: null, ask: 'How many eggs are in both boxes?', fig: { k: 'ten', a: 8, b: 6, two: 1 }, cap: 'One dot is one egg. The first box has 2 empty spots.',
  bridge: 'You made a ten with eggs. Now do it without a picture.',
  steps: ['The first box has 8 eggs. It needs 2 more to make 10.', 'Take 2 from the 6. Now 4 are left.', '10 + 4 = 14.'],
  ans: 'There are 14 eggs in both boxes.',
  watch: [
    w('make a ten', 'Ty has 7 toy cars. He gets 5 more. How many toy cars does he have now?', '7 needs 3 more to make 10. | Take 3 from the 5. Now 2 are left. | 10 + 2 = 12.', 'Ty has 12 toy cars now.', 'Do not add all 5 to the ten. You used 3 of them already.'),
    w('use a double', '8 ducks swim in a pond. 9 more ducks come. How many ducks are in the pond now?', '8 + 8 is a double. It is 16. | 9 is 1 more than 8. | So 8 + 9 is 1 more than 16. That is 17.', '17 ducks are in the pond now.', 'Do not stop at 16. There is 1 more duck.')],
  turn: [
    { q: 'A box has 9 red balls and 7 blue balls. How many balls is that?', a: '16', why: 'Step 1: 9 needs 1 more to make 10.\nStep 2: Take 1 from the 7. Now 6 are left.\nStep 3: 10 + 6 = 16.', wrong: [['15', 'Take just 1 from the 7. How many are left?'], ['17', 'You used 1 of the 7 already. Do not add it again.'], ['2', 'You took away. Put the balls together.']] },
    { q: 'Which one is the same as 5 + 6?', a: '5 + 5, and 1 more', why: 'Step 1: 5 + 5 is a double. It is 10.\nStep 2: 6 is 1 more than 5.\nStep 3: So 5 + 6 is 10 and 1 more.', wrong: [['5 + 5, and 2 more', '6 is only 1 more than 5.'], ['6 + 6, and 1 more', '5 is less than 6. So it must be 1 less.'], ['10 + 6', 'That is 16. It is too much.']] }],
  lead: 'You can add fast now. Next, use adding to take away.', tip: 'Fill up the ten first.' }, {
  emoji: '🦆', title: 'Take away', re: '−|subtract|take away|left|fewer|family|helps|goes with',
  about: 'Taking away finds a missing part. To find 12 − 5, ask: 5 and how many more make 12?',
  hook: 'Taking away can look hard. But you know how to add! And adding can help you. Think of a number with two parts. You know the whole. You know one part. What is the other part? Taking away tells you.',
  pic: null, ask: 'There are 12 kids. 5 kids sit down. How many kids still stand?', fig: { k: 'bond', w: 12, a: 5, b: null }, cap: 'The whole is 12. One part is 5. The other part is missing.',
  bridge: 'You used adding to take away. You can also stop at 10 on the way.',
  steps: ['Ask: 5 and how many more make 12?', '5 and 5 more make 10. Then 2 more make 12.', '5 + 2 = 7. So 12 − 5 = 7.'],
  ans: '7 kids still stand.',
  watch: [
    w('stop at 10', 'A jar has 15 cookies. The kids eat 7. How many cookies are left?', 'Take away 5 first: 15 − 5 = 10. | 7 is 5 and 2. So take away 2 more. | 10 − 2 = 8.', '8 cookies are left.', 'Do not stop at 10. You still have to take away 2 more.'),
    w('a fact family', 'You know that 8 + 3 = 11. Which two take-away facts do you know now?', '11 is the whole. 8 and 3 are the parts. | Take 3 away, and 8 are left: 11 − 3 = 8. | Take 8 away, and 3 are left: 11 − 8 = 3.', 'You know 11 − 3 = 8 and 11 − 8 = 3.', 'Do not write 8 − 11. Start with the whole.')],
  turn: [
    { q: 'There are 13 birds on a roof. 4 fly away. How many birds are left?', a: '9', why: 'Step 1: Take away 3 first: 13 − 3 = 10.\nStep 2: Take away 1 more.\nStep 3: 10 − 1 = 9.', wrong: [['17', 'You added. But the birds fly away.'], ['10', 'You took away only 3. Take away 1 more.'], ['8', 'You took away 5. Take away just 4.']] },
    { q: 'Which fact helps you to find 14 − 9?', a: '9 + 5 = 14', why: 'Step 1: 14 is the whole. 9 is one part.\nStep 2: Ask: 9 and how many more make 14?\nStep 3: 9 + 5 = 14. So 14 − 9 = 5.', wrong: [['14 + 9 = 23', '14 is the whole. Here it is only a part.'], ['9 − 5 = 4', 'The whole is 14. It is not in this fact.'], ['9 + 9 = 18', 'The whole is 14, not 18.']] }],
  tip: 'Think of adding to take away.' });

T('more', {
  emoji: '🔟', title: '10 more, 10 less',
  about: 'For 10 more or 10 less, only the tens change. The ones stay the same.',
  hook: 'Liv has 3 dimes and 4 pennies. That is 34 cents. She finds one more dime. Now she has 4 dimes and 4 pennies. That is 44 cents. Look at the pennies. They are still the same! Only the tens change.',
  pic: null, ask: 'Which number is 10 less than the blocks show?', fig: { k: 'blocks', h: 0, t: 6, o: 3 }, cap: 'The blocks show 63.',
  bridge: 'You took one ten away. Now add some tens.',
  steps: ['10 less means: take 1 long block away.', 'Then 5 tens are left.', 'The 3 ones stay the same. That makes 53.'],
  ans: '53 is 10 less than 63.',
  watch: [
    w('10 more, two times', 'There are 25 kids on a bus. At each stop, 10 more kids get on. How many kids are on the bus after 2 stops?', '25 has 2 tens and 5 ones. | After stop 1, there are 3 tens: 35. | After stop 2, there are 4 tens: 45.', 'There are 45 kids on the bus after 2 stops.', 'Do not add 2. At each stop, 10 kids get on.'),
    w('1 more or 10 more?', 'Ed and Ida have 49 stamps each. Ed gets 1 more. Ida gets 10 more. How many stamps do they have now?', 'Ed gets only 1 stamp. 1 more than 49 is 50. | Ida gets 10 stamps. 4 tens become 5 tens. | The 9 ones stay the same. So Ida has 59.', 'Ed has 50 stamps, and Ida has 59 stamps.', 'Do not mix up 1 more and 10 more.')],
  turn: [
    { q: 'What number is 10 more than 58?', a: '68', why: 'Step 1: 58 has 5 tens and 8 ones.\nStep 2: One more ten makes 6 tens.\nStep 3: The 8 ones stay the same: 68.', wrong: [['59', 'That is 1 more.'], ['48', 'That is 10 less.'], ['60', 'The ones stay the same. Keep the 8.']] },
    { q: 'A shop has 90 lamps. It sells 10 of them. How many lamps are left?', a: '80', why: 'Step 1: 90 is 9 tens.\nStep 2: Take 1 ten away. 8 tens are left.\nStep 3: 8 tens is 80.', wrong: [['100', 'That is 10 more. The shop sells lamps.'], ['89', 'That is 1 less.'], ['10', 'That is how many lamps the shop sells.']] }],
  tip: 'Change the tens. Keep the ones.' });

T('addsub2', {
  emoji: '🧮', title: 'Add tens and ones', re: '\\d[1-9] \\+ |\\+ \\d+|more|in all|altogether',
  about: 'Add tens to tens and ones to ones. If there are 10 ones or more, make a new ten.',
  hook: 'You have 2 bags of 10 marbles and 4 single marbles. A friend gives you 3 more marbles. Do you need a new bag? No! Just put the single marbles together. Tens go with tens. Ones go with ones.',
  pic: null, ask: 'There are 36 kids in the gym. 8 more kids come in. How many kids are in the gym now?', fig: { k: 'blocks', h: 0, t: 3, o: 6 }, cap: 'The blocks show the 36 kids who are there first.',
  bridge: 'The ones made a new ten here. In the next example, they do not.',
  steps: ['Add the ones: 6 + 8 = 14.', '14 is 1 new ten and 4 ones.', '3 tens and 1 new ten is 4 tens. That makes 44.'],
  ans: 'There are 44 kids in the gym now.',
  watch: [
    w('no new ten', 'One tree has 43 apples. Another tree has 25 apples. How many apples is that in all?', 'Add the tens: 40 + 20 = 60. | Add the ones: 3 + 5 = 8. | 60 + 8 = 68.', 'That is 68 apples in all.', 'Do not add a ten to a one. The 2 tens go with the 4 tens.'),
    w('how far is it?', 'Mia has 57 cents. She wants to have 60 cents. How many more cents does she need?', 'Start at 57. Count on to 60. | 58, 59, 60. That is 3 more. | So 57 + 3 = 60.', 'Mia needs 3 more cents.', 'Do not add 57 and 60. Find out how far it is.')],
  turn: [
    { q: 'A class has 24 books. It gets 5 more. How many books does the class have now?', a: '29', why: 'Step 1: Add the ones: 4 + 5 = 9.\nStep 2: The 2 tens stay the same.\nStep 3: 20 + 9 = 29.', wrong: [['74', 'The 5 is ones, not tens.'], ['19', 'You took away. The class gets more books.'], ['30', '4 ones and 5 ones do not make a new ten.']] },
    { q: '48 + 6 = ?', a: '54', why: 'Step 1: Add the ones: 8 + 6 = 14.\nStep 2: 14 is 1 new ten and 4 ones.\nStep 3: 4 tens and 1 new ten is 5 tens: 54.', wrong: [['44', 'You left out the new ten.'], ['108', 'The 6 is ones, not tens.'], ['53', 'Count on again: 8 and 6 more.']] }],
  lead: 'You can add tens and ones. Next, add and take away only tens.', tip: 'Tens with tens. Ones with ones.' }, {
  emoji: '📦', title: 'Adding and subtracting tens', re: '\\d0 [+−] \\d0|[+−] \\d0\\b|dimes|tens',
  about: '30 + 20 works like 3 + 2. 3 tens and 2 tens is 5 tens.',
  hook: 'You know that 3 + 2 = 5. So you know 30 + 20, too! 3 tens and 2 tens is 5 tens. That is 50. Tens work just like ones. Say the word “tens” after each number.',
  pic: null, ask: 'A box has 70 crayons. The class takes 40 crayons out. How many crayons are left?', fig: { k: 'blocks', h: 0, t: 7, o: 0 }, cap: 'Each long block is 10 crayons.',
  bridge: 'Here you had only tens. Now there are some ones, too.',
  steps: ['70 is 7 tens. 40 is 4 tens.', 'Take 4 tens away from 7 tens. 3 tens are left.', '3 tens is 30.'],
  ans: '30 crayons are left in the box.',
  watch: [
    w('tens and some ones', 'Ali has 52 cents. He finds 3 dimes. How much money does he have now?', '3 dimes is 3 tens. That is 30 cents. | 5 tens and 3 tens is 8 tens. | The 2 ones stay the same. That makes 82.', 'Ali has 82 cents now.', 'Do not add only 3. Each dime is 10 cents.'),
    w('two steps', 'A farmer has 60 eggs. She sells 20 eggs. Then the hens lay 10 more. How many eggs does she have now?', 'Take away: 6 tens and 2 tens less is 4 tens. | Add 1 more ten. That is 5 tens. | 5 tens is 50.', 'The farmer has 50 eggs now.', 'Do not take the last 10 away. The hens lay more eggs.')],
  turn: [
    { q: '40 + 50 = ?', a: '90', why: 'Step 1: 40 is 4 tens. 50 is 5 tens.\nStep 2: 4 tens and 5 tens is 9 tens.\nStep 3: 9 tens is 90.', wrong: [['9', 'These are tens, not ones.'], ['10', 'You took away. The sign + means add.'], ['45', 'Add the tens. Do not just write the 4 and the 5.']] },
    { q: 'Zoe has 80 beads. She uses 50 beads for a ring. How many beads are left?', a: '30', why: 'Step 1: 80 is 8 tens. 50 is 5 tens.\nStep 2: Take 5 tens away from 8 tens. 3 tens are left.\nStep 3: 3 tens is 30.', wrong: [['3', 'These are tens, not ones.'], ['130', 'You added. But Zoe uses the beads.'], ['75', '50 is 5 tens, not 5 ones.']] }],
  tip: 'Say “tens” after each number.' });

T('three', {
  emoji: '🎲', title: 'Add three numbers',
  about: 'You can add three numbers in any order. Look for two that make 10, or look for a double.',
  hook: 'You have 4 blue cars, 7 red cars and 6 green cars. Do you have to add them in this order? No! You can start with any two numbers. So look for two that make 10. Here 4 and 6 make 10. Now the last step is easy.',
  pic: null, ask: 'How many animals are there?', fig: { k: 'crew', rows: [['🐟', 8], ['🐢', 5], ['🐸', 2]] }, cap: 'There are fish, turtles and frogs.',
  bridge: 'You looked for a ten. Sometimes you find a double.',
  steps: ['Count each kind: 8 fish, 5 turtles and 2 frogs.', 'Look for a ten: 8 + 2 = 10.', 'Add the turtles: 10 + 5 = 15.'],
  ans: 'There are 15 animals.',
  watch: [
    w('use a double', 'Ann picks 6 plums, 6 pears and 5 apples. How many pieces of fruit is that?', '6 + 6 is a double. It is 12. | Now add the apples: 12 + 5. | 12 + 5 = 17.', 'That is 17 pieces of fruit.', 'Do not leave a number out. Cross out each number when you use it.'),
    w('a number is missing', 'Three boxes have 18 toys in all. Box 1 has 9 toys. Box 2 has 1 toy. How many toys are in box 3?', 'Add the two boxes that you know: 9 + 1 = 10. | 10 and how many more make 18? | 10 + 8 = 18.', 'There are 8 toys in box 3.', 'Do not add the 18. It is all of the toys.')],
  turn: [
    { q: '7 + 6 + 3 = ?', a: '16', why: 'Step 1: Look for a ten: 7 + 3 = 10.\nStep 2: Add the 6.\nStep 3: 10 + 6 = 16.', wrong: [['13', 'You added only 7 and 6. Add the 3, too.'], ['10', 'That is 7 and 3. Add the 6, too.'], ['15', '7 and 3 make 10. How much is 10 and 6 more?']] },
    { q: 'Ben has 5 red pens, 5 blue pens and 8 green pens. How many pens does he have?', a: '18', why: 'Step 1: 5 + 5 is a double. It is 10.\nStep 2: Add the green pens.\nStep 3: 10 + 8 = 18.', wrong: [['10', 'Those are only the red and the blue pens.'], ['13', 'You used only one 5. There are two.'], ['8', 'Those are only the green pens.']] }],
  tip: 'Look for a ten or a double first.' });

T('word', {
  emoji: '📖', title: 'What happens in the story?', re: 'now|left|at first|first|away|gets|finds|came|come|gave|eats|ate',
  about: 'Ask what happens in the story. When things come together, add. When things go away, take away.',
  hook: 'Some stories have numbers in them. Read the story two times. Then ask: What happens? Do things come together? Then you add. Do things go away? Then you take away. Draw a picture if you are not sure.',
  pic: null, ask: 'How many birds are in the tree now?', fig: { k: 'card', t: 'Birds in a tree', s: '', rows: [['At first', '14'], ['Fly away', '6'], ['Come back', '2']] }, cap: 'The card tells the story of the birds.',
  bridge: 'The card told you how it starts. In the next story, you know only the end.',
  steps: ['6 birds fly away. So take away: 14 − 6 = 8.', '2 birds come back. So add: 8 + 2 = 10.'],
  ans: 'There are 10 birds in the tree now.',
  watch: [
    w('the start is missing', 'Nan had some stickers. She gave 4 away. Now she has 9. How many stickers did she have at first?', 'Nan gave 4 stickers away. 9 are left. | Put them back together: 9 + 4. | 9 + 4 = 13.', 'Nan had 13 stickers at first.', 'Do not take away. Nan had more at first, not fewer.'),
    w('how many came?', '8 kids play at the park. Some more kids come. Now there are 15 kids. How many kids came?', 'Start at 8. Go on to 15. | 8 and 2 more make 10. Then 5 more make 15. | 2 + 5 = 7.', '7 more kids came.', 'Do not add 8 and 15. 15 is all of the kids.')],
  turn: [
    { q: 'Kai has 11 grapes. He eats 5. How many grapes are left?', a: '6', why: 'Step 1: Kai eats some grapes. So take away.\nStep 2: 11 − 5 = 6.\nStep 3: 6 grapes are left.', wrong: [['16', 'You added. But Kai eats the grapes.'], ['5', 'That is how many he eats.'], ['7', 'Count back again from 11.']] },
    { q: 'Ivy had some pens. She got 3 more. Now she has 12. How many pens did she have at first?', a: '9', why: 'Step 1: 12 is all of the pens. 3 of them are new.\nStep 2: Take the new pens away: 12 − 3 = 9.\nStep 3: Ivy had 9 pens at first.', wrong: [['15', 'You added. But she had fewer pens at first.'], ['3', 'That is how many new pens she got.'], ['12', 'That is how many she has now.']] }],
  lead: 'Some stories tell about two people. Who has more? That comes next.', tip: 'Ask: What happens? What do I need to find?' }, {
  emoji: '🍎', title: 'How many more? Comparing stories', re: 'more than|fewer|how many more|how many fewer',
  about: 'To find how many more, match the two groups and count what has no partner. You can also take away.',
  hook: 'Jo has some toy cars. Max has some, too. Who has more? Put the cars in two rows. Match one car with one car. Some cars have no partner. Those are the “more.” You can also take away to find out.',
  pic: null, ask: 'How many more apples than pears are there?', fig: { k: 'crew', rows: [['🍎', 9], ['🍐', 5]] }, cap: 'Each pear looks for an apple.',
  bridge: 'You found out how many more there are. In the next story, you know that already.',
  steps: ['There are 9 apples and 5 pears.', 'Match each pear with an apple. That uses 5 apples.', '9 − 5 = 4. So 4 apples have no partner.'],
  ans: 'There are 4 more apples than pears.',
  watch: [
    w('7 more than', 'Sam has 6 books. Ana has 7 more books than Sam. How many books does Ana have?', 'Ana has more books than Sam. | Start with 6. Add 7 more. | 6 + 7 = 13.', 'Ana has 13 books.', 'Do not say 7. That is only how many more she has.'),
    w('two steps', 'Ty has 11 cards. Lea has 4 fewer cards than Ty. How many cards do they have together?', 'Lea has fewer cards: 11 − 4 = 7. | Together means add: 11 + 7. | 11 + 7 = 18.', 'They have 18 cards together.', 'Do not stop at 7. Those are only the cards that Lea has.')],
  turn: [
    { q: 'There are 13 cats and 8 dogs. How many more cats than dogs are there?', a: '5', why: 'Step 1: Match each dog with a cat.\nStep 2: Take away: 13 − 8 = 5.\nStep 3: There are 5 more cats than dogs.', wrong: [['21', 'You added. Find how many cats have no partner.'], ['13', 'That is how many cats there are.'], ['8', 'That is how many dogs there are.']] },
    { q: 'Pam has 10 shells. Kit has 3 fewer shells than Pam. How many shells does Kit have?', a: '7', why: 'Step 1: Kit has fewer shells. So take away.\nStep 2: 10 − 3 = 7.\nStep 3: Kit has 7 shells.', wrong: [['13', 'That is 3 more. Kit has fewer.'], ['3', 'That is only how many fewer Kit has.'], ['10', 'That is how many Pam has.']] }],
  tip: 'Make two rows and match them.' });

T('eq', {
  emoji: '⚖️', title: 'Both sides are the same',
  about: 'The equal sign means “the same as.” Both sides of it must be worth the same.',
  hook: 'Look at a seesaw. It is level when both sides weigh the same. The equal sign is like a level seesaw. It means “the same as.” So 3 + 4 = 7 is true. And 7 = 3 + 4 is true, too!',
  pic: null, ask: 'Which number goes in the box?', fig: { k: 'tbl', h: ['Left side', 'Right side'], rows: [['9 + 2', '☐ + 5']] }, cap: 'Both sides must be the same.',
  bridge: 'You made both sides the same. Now find out if they are the same.',
  steps: ['Find the side that you know: 9 + 2 = 11.', 'The other side must be 11, too.', '6 + 5 = 11. So the number is 6.'],
  ans: '6 goes in the box.',
  watch: [
    w('true or not true?', 'Pia writes 8 + 5 = 10 + 3. Is that true?', 'The left side is 8 + 5. That is 13. | The right side is 10 + 3. That is 13, too.', 'Yes, it is true. Both sides are 13.', 'Do not stop at the 10. Add the 3, too.'),
    w('a number is missing', 'Which number goes in the box? 16 − ☐ = 9', '16 is the whole. 9 are left. | Ask: 9 and how many more make 16? | 9 + 7 = 16. So the number is 7.', '7 goes in the box, because 16 − 7 = 9.', 'Do not add 16 and 9. The sign says to take away.')],
  turn: [
    { q: 'Which number goes in the box? 4 + 8 = 10 + ☐', a: '2', why: 'Step 1: The left side is 4 + 8 = 12.\nStep 2: The right side must be 12, too.\nStep 3: 10 + 2 = 12.', wrong: [['12', 'That is the whole side. The 10 is a part of it.'], ['8', '10 + 8 is 18. That is too much.'], ['22', 'You added all of the numbers.']] },
    { q: 'Which one is true?', a: '6 = 9 − 3', why: 'Step 1: Find both sides each time.\nStep 2: 9 − 3 is 6.\nStep 3: Both sides are 6. So 6 = 9 − 3 is true.', wrong: [['7 + 2 = 8', '7 + 2 is 9, not 8.'], ['5 + 5 = 5', '5 + 5 is 10, not 5.'], ['4 + 3 = 3 + 5', 'The left side is 7. The right side is 8.']] }],
  tip: 'Find both sides. Are they the same?' });

T('frac', {
  emoji: '🍪', title: 'Halves and fourths',
  about: 'Halves are 2 equal parts. Fourths are 4 equal parts. Equal parts are the same size.',
  hook: 'You share a cookie with a friend. You break it in two. One piece is big, and one is small. Is that fair? No! Both pieces must be the same size. Then each piece is a half. With 4 equal pieces, each piece is a fourth.',
  pic: null, ask: 'How much of this bar is colored?', fig: { k: 'strip', d: 4, s: 1 }, cap: 'All of the parts are the same size.',
  bridge: 'You found one fourth of a bar. Now find out which is bigger: a half or a fourth.',
  steps: ['Count all of the parts. There are 4 equal parts.', 'So each part is one fourth.', 'Only 1 part has color.'],
  ans: 'One fourth of the bar is colored.',
  watch: [
    w('which pieces are bigger?', 'Ana and Leo each have a sandwich. The sandwiches are the same size. Ana cuts hers in halves. Leo cuts his in fourths. Whose pieces are bigger?', 'Halves are 2 equal pieces. | Fourths are 4 equal pieces. | Fewer pieces means bigger pieces.', 'Ana’s pieces are bigger, because she cut her sandwich in only 2 pieces.', 'Do not think that fourths are bigger because 4 is more than 2. More pieces means smaller pieces.'),
    w('two of the fourths', 'A pan of cornbread is cut in fourths. Dad eats 2 pieces. How much of the cornbread does he eat?', 'The cornbread has 4 equal pieces. | Dad eats 2 pieces. 2 pieces are left. | He eats just as much as he leaves.', 'Dad eats one half of the cornbread.', 'Do not say only “2.” Tell how much of the whole pan it is.')],
  turn: [
    { q: '4 kids share a pizza. Each kid gets the same. What does each kid get?', a: 'one fourth', why: 'Step 1: 4 kids need 4 equal pieces.\nStep 2: 1 of 4 equal pieces is one fourth.\nStep 3: So each kid gets one fourth.', wrong: [['one half', 'Halves are for 2 kids. Here are 4 kids.'], ['the whole pizza', 'The kids share it. So no one gets all of it.'], ['two halves', 'Two halves make the whole pizza.']] },
    { q: 'How many halves make one whole apple?', a: '2', why: 'Step 1: A half is 1 of 2 equal parts.\nStep 2: Put both parts back together.\nStep 3: 2 halves make one whole apple.', wrong: [['1', 'One half is only a part of the apple.'], ['4', '4 fourths make a whole. But these are halves.'], ['3', 'That is more than one apple.']] }],
  tip: 'Halves: 2 equal parts. Fourths: 4 equal parts.' });

T('time', {
  emoji: '⏰', title: 'Read the hour', re: ':00|o’clock|hour|hand',
  about: 'The short hand tells the hour. The long hand tells the minutes. When the long hand is on the 12, a new hour starts.',
  hook: 'A clock has two hands. The short hand is slow. It tells the hour. The long hand is fast. It goes all the way around in one hour. When it points straight up at the 12, a new hour starts.',
  pic: null, ask: 'What time is it?', fig: { k: 'clock', h: 4, m: 0 }, cap: 'Look at the short hand first.',
  bridge: 'You can read the hour. Now find out what time it is some hours later.',
  steps: ['The short hand is on the 4. So the hour is 4.', 'The long hand is on the 12. So a new hour starts.', 'Write 4:00. Say “4 o’clock.”'],
  ans: 'It is 4:00.',
  watch: [
    w('3 hours later', 'It is 10:00. Dad comes home in 3 hours. What time is it then?', '1 hour later it is 11:00. | 2 hours later it is 12:00. | After 12 comes 1. So 3 hours later it is 1:00.', 'Dad comes home at 1:00.', 'Do not say 13:00. After 12, the clock starts again at 1.'),
    w('which hand is it?', 'Bo looks at this clock. He says, “It is 12 o’clock.” Is he right?', 'The short hand tells the hour. It is on the 9. | The long hand is on the 12. So a new hour starts. | That is 9 o’clock.', 'No. It is 9:00, not 12:00.', 'Do not read the long hand as the hour. The short hand tells the hour.', { fig: { k: 'clock', h: 9, m: 0 } })],
  turn: [
    { q: 'The short hand is on the 7. The long hand is on the 12. What time is it?', a: '7:00', why: 'Step 1: The short hand tells the hour. It is 7.\nStep 2: The long hand is on the 12. So a new hour starts.\nStep 3: It is 7:00.', wrong: [['12:07', 'The short hand tells the hour. It is on the 7.'], ['7:30', 'At half past, the long hand is on the 6.'], ['12:00', 'At 12:00, the short hand is on the 12.']] },
    { q: 'Art starts at 2:00. It takes 1 hour. When does art end?', a: '3:00', why: 'Step 1: Art starts at 2:00.\nStep 2: 1 hour later, the short hand is on the next number.\nStep 3: After 2 comes 3. So art ends at 3:00.', wrong: [['1:00', 'That is before art starts.'], ['2:00', 'That is when art starts.'], ['2:30', 'That is only half an hour later.']] }],
  lead: 'Sometimes the long hand is on the 6. What time is it then?', tip: 'Short hand: hours. Long hand: minutes.' }, {
  emoji: '🕣', title: 'Half past the hour', re: 'half|:30|thirty',
  about: 'When the long hand is on the 6, half of the hour is over. That is 30 minutes. We say “half past.”',
  hook: 'The long hand starts at the 12. It goes down and down. Now it is on the 6. It went half of the way around! So half of the hour is over. That is 30 minutes. We say “half past.”',
  pic: null, ask: 'What time is it?', fig: { k: 'clock', h: 8, m: 30 }, cap: 'The short hand is between two numbers.',
  bridge: 'You read a clock at half past. Now find the time half an hour later.',
  steps: ['The long hand is on the 6. So it is half past.', 'The short hand is between 8 and 9. It went past the 8.', 'It is not 9 yet. So the hour is 8.'],
  ans: 'It is 8:30. You can say “half past 8.”',
  watch: [
    w('half an hour later', 'Mom puts a pizza in the oven at 5:00. It bakes for half an hour. When is it ready?', 'Half an hour is 30 minutes. | At 5:00 the long hand is on the 12. It goes down to the 6. | 30 minutes after 5:00 is 5:30.', 'The pizza is ready at 5:30.', 'Do not say 6:00. That is a whole hour later.'),
    w('how long is it?', 'Kim gets to the bus stop at 7:00. The bus comes at 7:30. How long does Kim wait?', 'At 7:00 the long hand is on the 12. | At 7:30 it is on the 6. | That is half of the way around the clock.', 'Kim waits half an hour. That is 30 minutes.', 'Do not say 1 hour. In 1 hour, the long hand goes all the way around.')],
  turn: [
    { q: 'The long hand is on the 6. The short hand is between 3 and 4. What time is it?', a: '3:30', why: 'Step 1: The long hand is on the 6. So it is half past.\nStep 2: The short hand went past the 3. It is not 4 yet.\nStep 3: It is 3:30.', wrong: [['4:30', 'The short hand is not at the 4 yet.'], ['6:30', 'The long hand is on the 6. It tells the minutes.'], ['3:00', 'At 3:00, the long hand is on the 12.']] },
    { q: 'Which time is half past 12?', a: '12:30', why: 'Step 1: Half past means half an hour after the hour.\nStep 2: Half an hour is 30 minutes.\nStep 3: 30 minutes after 12:00 is 12:30.', wrong: [['12:00', 'That is 12 o’clock.'], ['11:30', 'That is before 12:00.'], ['1:30', 'That is half past 1.']] }],
  tip: 'Is the long hand on the 6? Then it is half past.' });

T('money', {
  emoji: '🪙', title: 'Know your coins', re: 'which coin|worth|dime|nickel|penny|pennies',
  about: 'A penny is 1 cent. A nickel is 5 cents. A dime is 10 cents. A quarter is 25 cents.',
  hook: 'Each coin is worth some cents. A penny is 1 cent. A nickel is 5 cents. A dime is 10 cents, and a quarter is 25 cents. Look! The dime is the smallest coin. But it is worth more than a nickel.',
  pic: null, ask: 'How much money is this?', fig: { k: 'coins', list: ['d', 'd', 'd', 'p', 'p'] }, cap: 'There are 3 dimes and 2 pennies.',
  bridge: 'You counted dimes by 10s. Now count nickels by 5s.',
  steps: ['A dime is 10 cents. Count by 10s: 10, 20, 30.', 'A penny is 1 cent. Go on by 1s: 31, 32.'],
  ans: 'This is 32 cents. You can write 32¢.',
  watch: [
    w('count nickels', 'Tia has 6 nickels. How much money does she have?', 'A nickel is 5 cents. So count by 5s. | Say one number for each nickel: 5, 10, 15, 20, 25, 30.', 'Tia has 30 cents.', 'Do not say 6 cents. 6 is how many coins she has.'),
    w('more coins or more money?', 'Al has 3 nickels. Bea has 2 dimes. Who has more money?', '3 nickels: 5, 10, 15. Al has 15 cents. | 2 dimes: 10, 20. Bea has 20 cents. | 20 is more than 15.', 'Bea has more money. She has 20 cents, and Al has 15 cents.', 'Do not count only the coins. Count what they are worth.')],
  turn: [
    { q: 'Which coin is worth 25 cents?', a: 'a quarter', why: 'Step 1: A penny is 1 cent, and a nickel is 5 cents.\nStep 2: A dime is 10 cents.\nStep 3: A quarter is 25 cents.', wrong: [['a dime', 'A dime is 10 cents.'], ['a nickel', 'A nickel is 5 cents.'], ['a penny', 'A penny is 1 cent.']] },
    { q: 'Gus has 4 dimes and 3 pennies. How much money is that?', a: '43¢', why: 'Step 1: Count the dimes by 10s: 10, 20, 30, 40.\nStep 2: Go on with the pennies: 41, 42, 43.\nStep 3: That is 43¢.', wrong: [['7¢', 'You counted the coins. Count what they are worth.'], ['34¢', 'He has 4 dimes and 3 pennies. Look at which is which.'], ['23¢', 'A dime is 10 cents, not 5 cents.']] }],
  lead: 'You know the coins. Next, count many kinds of coins at one time.', tip: 'A small coin can be worth a lot.' }, {
  emoji: '🐷', title: 'Counting mixed coins', re: 'quarter|nickel|dime|penny|pennies|¢',
  about: 'To count many coins, start with the coins that are worth the most. Then go on with the others.',
  hook: 'You open your piggy bank. Out fall many coins! Put the same kinds together. Start with the coins that are worth the most. Then go on with the next kind. The pennies come last.',
  pic: null, ask: 'How much money fell out?', fig: { k: 'coins', list: ['n', 'p', 'q', 'd', 'p'] }, cap: 'The coins are mixed up.',
  bridge: 'You counted mixed coins. Now find out if the money is enough.',
  steps: ['Start with the quarter: 25.', 'Add the dime: 35. Add the nickel: 40.', 'Add the pennies: 41, 42.'],
  ans: '42 cents fell out.',
  watch: [
    w('is it enough?', 'At the school fair, a sticker costs 30 cents. Ron has 2 dimes, 1 nickel and 3 pennies. Can he buy the sticker?', 'Count the dimes: 10, 20. | Add the nickel: 25. Add the pennies: 26, 27, 28. | 28 is less than 30.', 'No. Ron has 28 cents. He needs 2 more cents.', 'Do not count each coin as 1. Say what it is worth.'),
    w('trade coins', 'Fay has 2 nickels and 5 pennies. She wants to trade them for fewer coins. Which coins can she get?', '2 nickels are 10 cents. That is 1 dime. | 5 pennies are 5 cents. That is 1 nickel. | 10 + 5 = 15 cents. It is still the same money.', 'She can get 1 dime and 1 nickel.', 'Do not say 1 quarter. That is 25 cents.')],
  turn: [
    { q: 'How much money is 1 quarter, 2 dimes and 1 penny?', a: '46¢', why: 'Step 1: Start with the quarter: 25.\nStep 2: Add the dimes: 35, 45.\nStep 3: Add the penny: 46.', wrong: [['4¢', 'You counted the coins. Count what they are worth.'], ['36¢', 'There are 2 dimes. Count both.'], ['45¢', 'Count the penny, too.']] },
    { q: 'Which coins make 30 cents?', a: '2 dimes and 2 nickels', why: 'Step 1: Count each choice.\nStep 2: 2 dimes are 20 cents. 2 nickels are 10 cents.\nStep 3: 20 + 10 = 30 cents.', wrong: [['1 quarter and 1 penny', 'That is only 26 cents.'], ['2 dimes and 1 nickel', 'That is only 25 cents.'], ['3 nickels', 'That is only 15 cents.']] }],
  tip: 'Start with the coin that is worth the most.' });

T('len', {
  emoji: '📎', title: 'Measure with cubes, clips and rulers', re: 'how long|gap|clips long|cubes long|measure|inch|ruler',
  about: 'To measure a thing, put units of the same size next to it, end to end. Then count them.',
  hook: 'How long is your shoe? You can find out with paper clips. Put the clips in a line next to the shoe. Start at one end. Leave no gaps. All of the clips must be the same size. Then count them!',
  pic: null, ask: 'How many cubes long are the marker and the pen together?', fig: { k: 'cubes', rows: [['Marker', 7], ['Pen', 5]] }, cap: 'The cubes touch. There are no gaps.',
  bridge: 'These cubes had no gaps. See what happens when there are gaps.',
  steps: ['Count the cubes under the marker. There are 7.', 'Count the cubes under the pen. There are 5.', 'Put them together: 7 + 5 = 12.'],
  ans: 'Together they are 12 cubes long.',
  watch: [
    w('the gaps', 'Ed puts 5 clips next to a pencil. There is a gap between the clips. He says, “The pencil is 5 clips long.” Is he right?', 'Look at the gaps. There is no clip in them. | More clips fit in the gaps. | So the pencil is longer than 5 clips.', 'No. The pencil is longer than 5 clips.', 'Do not leave gaps. Put the clips end to end.'),
    w('use a ruler', 'How long is the key?', 'The key starts at 0. | It ends at 3. | From one number to the next is 1 inch.', 'The key is 3 inches long.', 'Do not start at the 1. Start at the 0.', { fig: { k: 'ruler', name: 'key', a: 0, b: 3, to: 5, q: 1 } })],
  turn: [
    { q: '6 blue blocks and 5 red blocks are in one line. The line is as long as a rope. All of the blocks are the same size. How long is the rope?', a: '11 blocks', why: 'Step 1: The line has blue blocks and red blocks.\nStep 2: Count all of them: 6 + 5 = 11.\nStep 3: The rope is 11 blocks long.', wrong: [['6 blocks', 'Count the red blocks, too.'], ['5 blocks', 'Count the blue blocks, too.'], ['1 block', 'You took away. All of the blocks are in one line.']] },
    { q: 'How do you put clips next to a pen to measure it?', a: 'End to end, with no gaps', why: 'Step 1: The clips must cover the pen from one end to the other.\nStep 2: So there can be no gaps.\nStep 3: Put them end to end.', wrong: [['With a gap after each clip', 'Then you do not count all of the pen.'], ['One clip on top of the next clip', 'Then you count some parts two times.'], ['First small clips, and then big clips', 'All of the clips must be the same size.']] }],
  lead: 'You can measure one thing. Next, compare two or three things.', tip: 'Start at the end. Leave no gaps.' }, {
  emoji: '🥄', title: 'Longer and shorter', re: 'longer|shorter|longest|shortest|order|tall|compare|end to end',
  about: 'To compare two things, put them next to each other. Both must start at the same line.',
  hook: 'Which is longer, a spoon or a fork? Put them next to each other. Both must start at the same line. Now look at the other end. The one that goes farther is longer.',
  pic: null, ask: 'How much longer is the brush than the comb?', fig: { k: 'cubes', rows: [['Brush', 9], ['Comb', 6]] }, cap: 'Both start at the same line.',
  bridge: 'You saw the brush and the comb in one picture. What can you do with no picture?',
  steps: ['Count the cubes. The brush is 9, and the comb is 6.', 'How much longer? Take away: 9 − 6 = 3.'],
  ans: 'The brush is 3 cubes longer than the comb.',
  watch: [
    w('a rope helps', 'The bench is longer than the rope. The rope is longer than the table. Which is longer, the bench or the table?', 'Draw a line for the rope. | The bench is longer than the rope. Draw a longer line. | The table is shorter than the rope. Draw a shorter line.', 'The bench is longer than the table.', 'Do not guess. Draw three lines and look.'),
    w('put them in order', 'Three worms are 5 inches, 9 inches and 3 inches long. Put them in order. Start with the shortest.', '3 is the least. So the 3-inch worm is the shortest. | 5 comes next. | 9 is the greatest. So the 9-inch worm is the longest.', 'The order is 3 inches, 5 inches, 9 inches.', 'Do not start with the longest. Read which one comes first.')],
  turn: [
    { q: 'A red ribbon is 12 cubes long. A blue ribbon is 8 cubes long. How much longer is the red ribbon?', a: '4 cubes', why: 'Step 1: Compare 12 and 8.\nStep 2: 12 − 8 = 4.\nStep 3: The red ribbon is 4 cubes longer.', wrong: [['20 cubes', 'You added. Find how much longer it is.'], ['12 cubes', 'That is how long the red ribbon is.'], ['8 cubes', 'That is how long the blue ribbon is.']] },
    { q: 'A tree is taller than a house. The house is taller than a car. Which is the shortest?', a: 'the car', why: 'Step 1: Draw the house.\nStep 2: The tree is taller. The car is shorter.\nStep 3: So the car is the shortest.', wrong: [['the tree', 'The tree is the tallest.'], ['the house', 'The house is taller than the car.'], ['They are the same', 'One of them is taller than the others.']] }],
  tip: 'Start at the same line. Then compare.' });

T('shapes', {
  emoji: '🔷', title: 'Sides and corners', re: 'side|corner|triangle|square|rectangle|hexagon|circle|together|cut',
  about: 'The sides and the corners tell you which shape it is. The color and the size do not matter.',
  hook: 'What makes a triangle a triangle? It has 3 straight sides and 3 corners. It can be red or blue. It can be big or small. You can even turn it upside down. It is still a triangle!',
  pic: null, ask: 'How many sides does this shape have?', fig: { k: 'shapes', list: ['hexagon'], labels: [''] }, cap: 'All of the sides are straight.',
  bridge: 'You counted the sides of a shape. Now find a shape with clues.',
  steps: ['Put your finger on one side.', 'Count each side one time: 1, 2, 3, 4, 5, 6.', 'A shape with 6 straight sides is a hexagon.'],
  ans: 'It has 6 sides. It is a hexagon.',
  watch: [
    w('use the clues', 'A shape has 4 sides. All of its sides are the same length. It has 4 square corners. What shape is it?', 'It has 4 sides. So it is not a triangle. | All of the sides are the same length. | It has 4 square corners, too. So it is a square.', 'The shape is a square.', 'Do not stop after the first clue. Use all of the clues.'),
    w('put shapes together', 'Ken puts a triangle on top of a square. They touch along one side. It looks like a house. How many sides are on the outside of the house?', 'The square has 4 sides. One is hidden now. So 3 are on the outside. | The triangle has 3 sides. One is hidden now. So 2 are on the outside. | 3 + 2 = 5.', 'There are 5 sides on the outside of the house.', 'Do not count the two sides that touch. They are inside now.')],
  turn: [
    { q: 'Which shape has no straight sides and no corners?', a: 'a circle', why: 'Step 1: A triangle, a square and a hexagon have straight sides.\nStep 2: A circle is round.\nStep 3: So the circle has no straight sides and no corners.', wrong: [['a triangle', 'A triangle has 3 sides and 3 corners.'], ['a square', 'A square has 4 sides and 4 corners.'], ['a hexagon', 'A hexagon has 6 sides and 6 corners.']] },
    { q: 'A shape has 4 square corners. Two sides are long, and two sides are short. What shape is it?', a: 'a rectangle', why: 'Step 1: It has 4 sides and 4 square corners.\nStep 2: The sides are not all the same length.\nStep 3: So it is a rectangle.', wrong: [['a square', 'All sides of a square are the same length.'], ['a triangle', 'A triangle has only 3 corners.'], ['a hexagon', 'A hexagon has 6 sides.']] }],
  lead: 'These shapes are flat. Next come shapes that you can hold.', tip: 'Count the sides. Count the corners.' }, {
  emoji: '🥫', title: 'Solid shapes', re: 'cube|cone|cylinder|sphere|solid|ball|can |box|prism|roll',
  about: 'A ball is a sphere. A can is a cylinder. A box is a rectangular prism. A party hat is a cone.',
  hook: 'Look around your home. A ball is a sphere. A can is a cylinder. A box is a rectangular prism. A party hat is a cone. You can hold all of these in your hand. They are solid shapes.',
  pic: null, ask: 'Which two of these can roll?', fig: { k: 'crew', mix: ['🥫', '⚽', '📦'] }, cap: 'You see a can, a ball and a box.',
  bridge: 'You found two shapes that roll. But what do you need for a tower?',
  steps: ['A can is round on its side. It can roll.', 'A ball is round all over. It can roll.', 'A box has only flat sides. It cannot roll.'],
  ans: 'The can and the ball can roll.',
  watch: [
    w('roll or stack?', 'Ben builds a tower. Which shape is better for the bottom, a cube or a sphere?', 'A sphere is round all over. It rolls away. | A cube has 6 flat sides. | It stays where Ben puts it.', 'The cube is better, because it has flat sides.', 'Do not look only at the size. Look for flat sides.'),
    w('use the clues', 'A solid shape has one flat circle and one point. What shape is it?', 'A sphere has no flat circle. | A cylinder has two flat circles and no point. | A cone has one flat circle and one point.', 'The shape is a cone.', 'Do not mix up a cone and a cylinder. A cylinder has no point.')],
  turn: [
    { q: 'Which thing has the shape of a cylinder?', a: 'a can of soup', why: 'Step 1: A cylinder has two flat circles and a round side.\nStep 2: A can has a flat circle on the top and on the bottom.\nStep 3: So a can of soup is a cylinder.', wrong: [['a ball', 'A ball is round all over. It is a sphere.'], ['a party hat', 'A party hat has a point. It is a cone.'], ['a shoe box', 'A shoe box has only flat sides.']] },
    { q: 'Which solid shape has no flat side?', a: 'a sphere', why: 'Step 1: Think of a real thing for each shape.\nStep 2: A cube, a cone and a cylinder can stand on a flat side.\nStep 3: A sphere is round all over, like a ball.', wrong: [['a cube', 'A cube has 6 flat sides.'], ['a cone', 'A cone has one flat circle.'], ['a cylinder', 'A cylinder has two flat circles.']] }],
  tip: 'Ask: Is it flat? Is it round? Does it have a point?' });

T('data', {
  emoji: '📊', title: 'Read a graph',
  about: 'A graph shows how many there are of each kind. Read the title, and then count each row.',
  hook: 'Your class votes for a pet. Each kid picks one. You can write down all of the votes. But a graph is easier to read! Each kind of pet has its own row. Count the pictures in a row. Then you know how many kids picked that pet.',
  pic: null, ask: 'How many more kids picked dogs than fish?', fig: { k: 'picto', title: 'Pets we like', rows: [['Dogs', 8], ['Cats', 6], ['Fish', 3]], per: 1, unit: 'kids' }, cap: 'Each picture is 1 kid.',
  bridge: 'You counted pictures in rows. You can also count with marks.',
  steps: ['Count the row for dogs. There are 8.', 'Count the row for fish. There are 3.', 'How many more? Take away: 8 − 3 = 5.'],
  ans: '5 more kids picked dogs than fish.',
  watch: [
    w('tally marks', 'Ava counts cars. She makes one mark for each car. She has 2 groups of 5 marks and 3 more marks. How many cars does she count?', 'Count the groups by 5s: 5, 10. | Go on with the other marks: 11, 12, 13.', 'Ava counts 13 cars.', 'Do not count a group as 1. A group is 5 cars.'),
    w('add every row', 'How many kids voted in all?', 'In all means: add the three numbers. | Look for a ten: 7 + 3 = 10. | Add the 5: 10 + 5 = 15.', '15 kids voted in all.', 'Do not stop after two rows. Add every row.', { fig: { k: 'tbl', h: ['Snack', 'Kids'], rows: [['Apples', '7'], ['Nuts', '5'], ['Cheese', '3']] } })],
  turn: [
    { q: 'A graph shows 9 red cars, 4 blue cars and 6 green cars. Which color has the fewest?', a: 'blue', why: 'Step 1: The fewest means the smallest number.\nStep 2: 4 is less than 6 and less than 9.\nStep 3: So blue has the fewest.', wrong: [['red', 'Red has the most.'], ['green', '6 is more than 4.'], ['They are the same', 'The three numbers are not the same.']] },
    { q: 'A graph shows 10 sunny days and 6 rainy days. How many more sunny days than rainy days are there?', a: '4', why: 'Step 1: How many more means: take away.\nStep 2: 10 − 6 = 4.\nStep 3: There are 4 more sunny days.', wrong: [['16', 'You added. Find how many more there are.'], ['10', 'That is how many sunny days there are.'], ['6', 'That is how many rainy days there are.']] }],
  tip: 'Read the title first. Then count each row.' });
}
