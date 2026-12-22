/* More questions for nine grade 3-5 benchmarks that had only one to four test questions (added 2026-12-22).
   Found in the difficulty check against Florida's 2025 released grade 5 test: three of the benchmarks students found
   hardest there (true or false equations, volume with unit cubes, composing decimals: 25 to 31 percent correct) were
   among our thinnest. Each benchmark below gets easy, medium and hard questions. All wording and numbers are
   Owlmark's own. ids g3n-, g4n-, g5n-. Loaded after m-explain.js. */
{
const BANK = window.OWL_BANK;
const add = (g, list) => BANK[String(g)].items.push(...list);
const M = (id, cat, code, diff, stem, choices, why) => ({ id, cat, type: 'mc', diff, align: { 'FL-BEST': code }, stem, choices, answer: 0, why });
const E = (id, cat, code, diff, stem, answer, unit, why) => ({ id, cat, type: 'entry', diff, align: { 'FL-BEST': code }, stem, answer, unit, why });
const S = (id, cat, code, diff, stem, choices, answer, why) => ({ id, cat, type: 'multi', diff, align: { 'FL-BEST': code }, stem, choices, answer, why });

/* ---------- Grade 3 ---------- */
add(3, [
  // MA.3.AR.2.2: is a multiplication or division equation true or false?
  M('g3n-0001', 'mult', 'MA.3.AR.2.2', 1, 'Is this equation true or false? 4 × 6 = 24', ['True, because 4 × 6 is 24', 'False, because 4 × 6 is 10', 'False, because 4 × 6 is 46', 'True, because 4 + 6 is 24'],
    'Work out the left side by itself.\n4 × 6 means 4 groups of 6: 6 + 6 + 6 + 6 = 24.\nThe left side is 24 and the right side is 24, so the equation is true.\nWhy? An equation is true only when both sides have the same value.'),
  M('g3n-0002', 'mult', 'MA.3.AR.2.2', 2, 'Is this equation true or false? 5 × 4 = 2 × 10', ['True, because both sides equal 20', 'False, because the numbers on each side are different', 'False, because the left side equals 9', 'True, because both sides equal 12'],
    'Work out each side by itself before you compare.\nLeft side: 5 × 4 = 20.\nRight side: 2 × 10 = 20.\nBoth sides equal 20, so the equation is true.\nWhy? The equal sign means "has the same value as." It does not mean "the answer comes next."'),
  M('g3n-0003', 'mult', 'MA.3.AR.2.2', 2, 'Is this equation true or false? 18 ÷ 3 = 3 × 3', ['False, because the left side equals 6 and the right side equals 9', 'True, because both sides equal 6', 'True, because both sides equal 9', 'False, because the left side equals 15 and the right side equals 6'],
    'Work out each side by itself before you compare.\nLeft side: 18 ÷ 3 = 6.\nRight side: 3 × 3 = 9.\n6 is not the same as 9, so the equation is false.\nWhy? An equation is true only when both sides have the same value.'),
  S('g3n-0004', 'mult', 'MA.3.AR.2.2', 3, 'Select all of the equations that are true.', ['6 × 4 = 3 × 8', '24 ÷ 6 = 2 × 3', '7 × 5 = 30 + 5', '32 ÷ 4 = 4 × 2', '9 × 2 = 20 ÷ 2'], [0, 2, 3],
    'Work out both sides of each equation, one at a time.\n6 × 4 = 24 and 3 × 8 = 24. True.\n24 ÷ 6 = 4 but 2 × 3 = 6. False.\n7 × 5 = 35 and 30 + 5 = 35. True.\n32 ÷ 4 = 8 and 4 × 2 = 8. True.\n9 × 2 = 18 but 20 ÷ 2 = 10. False.\nWhy? Each equation has to be tested by itself. Three of the five have equal sides.'),
  M('g3n-0005', 'mult', 'MA.3.AR.2.2', 3, 'Kayla says that 42 ÷ 7 = 2 × 4 is a true equation. Which statement is correct?', ['Kayla is wrong, because 42 ÷ 7 = 6 and 2 × 4 = 8.', 'Kayla is right, because both sides equal 6.', 'Kayla is right, because both sides equal 8.', 'Kayla is wrong, because 42 ÷ 7 = 7 and 2 × 4 = 8.'],
    'Work out each side by itself.\nLeft side: 42 ÷ 7 = 6, because 7 × 6 = 42.\nRight side: 2 × 4 = 8.\n6 and 8 are different, so the equation is false and Kayla is wrong.\nWhy? To show an equation is false, give the value of each side.'),
  E('g3n-0006', 'mult', 'MA.3.AR.2.2', 2, 'What number makes this equation true? 3 × 8 = 6 × ?', 4, '',
    'Find the value of the side that has no missing number.\n3 × 8 = 24.\nNow ask: 6 times what number equals 24? 6 × 4 = 24.\nThe missing number is 4.\nWhy? Both sides must have the same value, so the right side must also equal 24.'),
  // MA.3.GR.2.1: area by covering with unit squares and counting
  E('g3n-0007', 'geo', 'MA.3.GR.2.1', 1, 'Ben covers a rectangle with square tiles. Each tile is 1 square unit. The tiles fit in 3 rows of 5 with no gaps and no overlaps. What is the area of the rectangle?', 15, 'square units',
    'Area is the number of unit squares that cover a shape.\nThere are 3 rows with 5 squares in each row: 5 + 5 + 5 = 15.\nThe area is 15 square units.\nWhy? Each tile covers 1 square unit, so counting the tiles gives the area.'),
  M('g3n-0008', 'geo', 'MA.3.GR.2.1', 2, 'Rosa wants to find the area of her desk top by covering it with square sticky notes. Which rule must she follow?', ['The notes must cover the desk with no gaps and no overlaps.', 'The notes must overlap a little so none fall off.', 'The notes must be different sizes.', 'The notes must cover only the edges of the desk.'],
    'Think about what area measures.\nArea is how much flat space a shape covers.\nIf there are gaps, some space is not counted. If notes overlap, some space is counted twice.\nSo the notes must cover the desk with no gaps and no overlaps.\nWhy? A measurement is fair only when every part is counted exactly once.'),
  E('g3n-0009', 'geo', 'MA.3.GR.2.1', 2, 'A shape drawn on grid paper covers 12 whole squares in its top part and 8 whole squares in its bottom part. Each square is 1 square unit. What is the area of the whole shape?', 20, 'square units',
    'Area is the total number of unit squares covered.\nAdd the two parts: 12 + 8 = 20.\nThe area is 20 square units.\nWhy? The area of a whole shape is the sum of the areas of its parts.'),
  M('g3n-0010', 'geo', 'MA.3.GR.2.1', 3, 'Shape A is covered by 4 rows of 4 unit squares. Shape B is covered by 2 rows of 9 unit squares. Which statement is true?', ['Shape B has the greater area, by 2 square units.', 'Shape A has the greater area, by 2 square units.', 'The shapes have the same area.', 'Shape B has the greater area, by 5 square units.'],
    'Find the area of each shape by counting its unit squares.\nShape A: 4 rows of 4 is 4 + 4 + 4 + 4 = 16 square units.\nShape B: 2 rows of 9 is 9 + 9 = 18 square units.\n18 − 16 = 2, so Shape B is greater by 2 square units.\nWhy? Shapes can look different and still be compared by counting the squares that cover them.'),
  M('g3n-0011', 'geo', 'MA.3.GR.2.1', 3, 'Dev covered a rectangle with 10 unit squares, but two of the squares overlapped each other completely. What is true about the area of the rectangle?', ['It is less than 10 square units.', 'It is exactly 10 square units.', 'It is more than 10 square units.', 'It cannot be measured with squares.'],
    'Think about what an overlap does to the count.\nTwo squares that sit on top of each other cover only the space of one square.\nSo 10 squares cover the space of only 9, and the area is less than 10 square units.\nWhy? Area counts covered space once. Overlapping squares make the count too high.')
]);

/* ---------- Grade 4 ---------- */
add(4, [
  // MA.4.AR.2.1: true or false equations with the four operations
  M('g4n-0001', 'whole', 'MA.4.AR.2.1', 1, 'Is this equation true or false? 45 + 15 = 6 × 10', ['True, because both sides equal 60', 'False, because one side adds and the other multiplies', 'False, because the left side equals 50', 'True, because both sides equal 16'],
    'Work out each side by itself before you compare.\nLeft side: 45 + 15 = 60.\nRight side: 6 × 10 = 60.\nBoth sides equal 60, so the equation is true.\nWhy? An equation is true only when both sides have the same value.'),
  M('g4n-0002', 'whole', 'MA.4.AR.2.1', 2, 'Is this equation true or false? 96 ÷ 8 = 4 × 4', ['False, because the left side equals 12 and the right side equals 16', 'True, because both sides equal 12', 'True, because both sides equal 16', 'False, because the left side equals 16 and the right side equals 8'],
    'Work out each side by itself before you compare.\nLeft side: 96 ÷ 8 = 12.\nRight side: 4 × 4 = 16.\n12 is not the same as 16, so the equation is false.\nWhy? The equal sign means both sides have the same value.'),
  S('g4n-0003', 'whole', 'MA.4.AR.2.1', 3, 'Select all of the equations that are true.', ['7 × 12 = 100 − 16', '250 + 150 = 8 × 50', '81 ÷ 9 = 54 ÷ 9', '15 × 4 = 120 ÷ 2', '300 − 125 = 7 × 26'], [0, 1, 3],
    'Work out both sides of each equation, one at a time.\n7 × 12 = 84 and 100 − 16 = 84. True.\n250 + 150 = 400 and 8 × 50 = 400. True.\n81 ÷ 9 = 9 but 54 ÷ 9 = 6. False.\n15 × 4 = 60 and 120 ÷ 2 = 60. True.\n300 − 125 = 175 but 7 × 26 = 182. False.\nWhy? Each equation has to be tested by itself.'),
  E('g4n-0004', 'whole', 'MA.4.AR.2.1', 2, 'What number makes this equation true? 9 × 8 = ? + 22', 50, '',
    'Find the value of the side that has no missing number.\n9 × 8 = 72.\nNow ask: what number plus 22 equals 72? 72 − 22 = 50.\nThe missing number is 50.\nWhy? Both sides must have the same value, so the right side must also equal 72.'),
  M('g4n-0005', 'whole', 'MA.4.AR.2.1', 3, 'Omar says the equation 144 ÷ 12 = 3 × 5 − 3 is true. Which statement is correct?', ['Omar is right, because both sides equal 12.', 'Omar is wrong, because the left side equals 12 and the right side equals 6.', 'Omar is right, because both sides equal 15.', 'Omar is wrong, because the left side equals 14 and the right side equals 12.'],
    'Work out each side by itself.\nLeft side: 144 ÷ 12 = 12.\nRight side: multiply first, 3 × 5 = 15, then subtract, 15 − 3 = 12.\nBoth sides equal 12, so the equation is true and Omar is right.\nWhy? Multiplication is done before subtraction, so the right side is 15 − 3, not 3 × 2.'),
  // MA.4.FR.2.1: decompose a fraction into a sum of fractions with the same denominator
  M('g4n-0006', 'fd', 'MA.4.FR.2.1', 1, 'Which shows a way to break apart 4/6?', ['1/6 + 3/6', '1/3 + 3/3', '2/6 + 2/3', '4/3 + 4/3'],
    'Keep the size of the pieces (the denominator) the same.\nThe pieces are sixths. You need 4 of them in all.\n1 sixth + 3 sixths = 4 sixths, so 1/6 + 3/6 = 4/6.\nWhy? Breaking apart a fraction changes how the pieces are grouped. It does not change their size.'),
  S('g4n-0007', 'fd', 'MA.4.FR.2.1', 2, 'Select all of the ways to break apart 7/8.', ['3/8 + 4/8', '1/8 + 2/8 + 4/8', '7/4 + 7/4', '5/8 + 3/8', '6/8 + 1/8'], [0, 1, 4],
    'Add the numerators in each choice and keep the denominator 8.\n3 + 4 = 7. Yes.\n1 + 2 + 4 = 7. Yes.\n7/4 + 7/4 uses fourths, and the total is far more than 7/8. No.\n5 + 3 = 8, which makes 8/8, not 7/8. No.\n6 + 1 = 7. Yes.\nWhy? A sum of eighths equals 7/8 only when the numerators add up to 7.'),
  M('g4n-0008', 'fd', 'MA.4.FR.2.1', 2, 'Which sum is equal to 1 2/5?', ['5/5 + 2/5', '1/5 + 2/5', '5/5 + 5/5 + 2/5', '1/5 + 1/5 + 2/5'],
    'Change the whole number into fifths first.\n1 whole is 5/5.\nSo 1 2/5 = 5/5 + 2/5.\nWhy? A mixed number is a whole plus a fraction, and the whole can be written with the same denominator.'),
  E('g4n-0009', 'fd', 'MA.4.FR.2.1', 2, 'What number makes this equation true? 9/10 = 2/10 + 4/10 + ?/10', 3, '',
    'Only the numerators are added. The denominator stays 10.\n2 + 4 = 6.\n9 − 6 = 3, so the missing numerator is 3.\nCheck: 2/10 + 4/10 + 3/10 = 9/10.\nWhy? Tenths added to tenths give tenths, so the numerators must add up to 9.'),
  M('g4n-0010', 'fd', 'MA.4.FR.2.1', 3, 'Lena breaks apart 2 1/4 into a sum of fourths. Which sum is correct?', ['4/4 + 4/4 + 1/4', '2/4 + 1/4', '4/4 + 1/4', '2/4 + 2/4 + 1/4'],
    'Change each whole into fourths first.\n1 whole is 4/4, so 2 wholes are 4/4 + 4/4.\nAdd the extra fourth: 4/4 + 4/4 + 1/4 = 9/4, which is 2 1/4.\nWhy? Every whole equals 4 fourths, so 2 wholes and 1 fourth make 9 fourths in all.'),
  // MA.4.GR.1.2: estimate and measure angles in whole-number degrees
  M('g4n-0011', 'geo', 'MA.4.GR.1.2', 1, 'An angle is a little smaller than a right angle. Which is the best estimate of its measure?', ['80°', '10°', '100°', '170°'],
    'Use a right angle as your benchmark.\nA right angle measures 90°.\n"A little smaller" means a little less than 90°, and 80° is the only choice close to and below 90°.\nWhy? Benchmarks like 90° and 180° make it easy to estimate before you measure.'),
  M('g4n-0012', 'geo', 'MA.4.GR.1.2', 2, 'An angle opens wider than a right angle but not as wide as a straight line. Which could be its measure?', ['125°', '90°', '45°', '180°'],
    'Use two benchmarks: a right angle and a straight angle.\nA right angle is 90° and a straight angle is 180°.\nThe angle is between them, and 125° is the only choice between 90° and 180°.\nWhy? An angle between 90° and 180° is called obtuse.'),
  E('g4n-0013', 'geo', 'MA.4.GR.1.2', 2, 'One ray of an angle lines up with 0° on a protractor. The other ray crosses the scale exactly halfway between 40° and 50°. What is the measure of the angle?', 45, 'degrees',
    'Read the scale where the second ray crosses it.\nHalfway between 40 and 50 is 45.\nThe angle measures 45°.\nWhy? When one ray is on 0°, the number the other ray points to is the measure of the angle.'),
  E('g4n-0014', 'geo', 'MA.4.GR.1.2', 3, 'One ray of an angle crosses a protractor at 20°. The other ray crosses the same scale at 95°. What is the measure of the angle?', 75, 'degrees',
    'Neither ray is on 0°, so you cannot just read one number.\nFind the distance between the two readings: 95 − 20 = 75.\nThe angle measures 75°.\nWhy? An angle\'s measure is the amount of turn between its two rays.'),
  M('g4n-0015', 'geo', 'MA.4.GR.1.2', 3, 'Tia measured an acute angle and wrote 150°. Her protractor has two rows of numbers. What most likely happened?', ['She read the wrong row of numbers. The angle is 30°.', 'She measured correctly. Acute angles can be 150°.', 'She should have added the two rows. The angle is 180°.', 'She held the protractor upside down. The angle is 15°.'],
    'Check the answer against what you know about acute angles.\nAn acute angle is less than 90°, so 150° cannot be right.\nA protractor\'s two rows always add to 180 at each mark, and 180 − 150 = 30.\nTia read the wrong row. The angle is 30°.\nWhy? Estimating first (acute, right or obtuse) catches a reading from the wrong scale.'),
  // MA.4.M.1.1: choose and use tools to measure
  M('g4n-0016', 'geo', 'MA.4.M.1.1', 1, 'Which tool is best for measuring how hot a cup of soup is?', ['a thermometer', 'a ruler', 'a balance scale', 'a measuring cup'],
    'Decide what is being measured.\n"How hot" is temperature.\nA thermometer measures temperature.\nWhy? Each tool measures one kind of attribute: length, weight or mass, volume, or temperature.'),
  M('g4n-0017', 'geo', 'MA.4.M.1.1', 2, 'Mr. Lee needs to measure the length of the school hallway. Which tool is the best choice?', ['a measuring tape', 'a 12-inch ruler', 'a kitchen scale', 'a 1-liter beaker'],
    'Decide what is being measured, then think about its size.\nThe hallway\'s length is a long distance.\nA measuring tape measures long lengths in one go. A 12-inch ruler would have to be moved many times.\nWhy? The best tool measures the right attribute and fits the size of the object.'),
  M('g4n-0018', 'geo', 'MA.4.M.1.1', 2, 'A pencil is lined up with the 0 mark on an inch ruler. Its tip ends halfway between the 5-inch mark and the 6-inch mark. How long is the pencil?', ['5 1/2 inches', '5 inches', '6 1/2 inches', '5 1/4 inches'],
    'Find the last whole inch the pencil passes, then look at the extra part.\nThe pencil passes 5 inches.\nHalfway to the next inch is 1/2 inch more.\nThe pencil is 5 1/2 inches long.\nWhy? The marks between whole inches show fractions of an inch.'),
  M('g4n-0019', 'geo', 'MA.4.M.1.1', 3, 'A ribbon starts at the 2-inch mark on a ruler and ends at the 7 1/2-inch mark. How long is the ribbon?', ['5 1/2 inches', '7 1/2 inches', '9 1/2 inches', '5 inches'],
    'The ribbon does not start at 0, so you cannot just read the end mark.\nFind the distance between the marks: 7 1/2 − 2 = 5 1/2.\nThe ribbon is 5 1/2 inches long.\nWhy? Length is the distance from one end to the other, wherever the object sits on the ruler.'),
  S('g4n-0020', 'geo', 'MA.4.M.1.1', 3, 'Select all of the measurements that could be made with a measuring cup marked in milliliters.', ['the amount of juice in a glass', 'the mass of an orange', 'the amount of water a vase holds', 'the height of a bottle', 'the amount of milk needed for a recipe'], [0, 2, 4],
    'Decide what a measuring cup measures.\nMilliliters measure liquid volume: how much a container holds.\nJuice in a glass, water in a vase and milk for a recipe are all liquid volumes.\nMass needs a scale, and height needs a ruler.\nWhy? A tool can measure only the attribute it was made for.')
]);

/* ---------- Grade 5 ---------- */
add(5, [
  // MA.5.NSO.1.3: compose and decompose decimals to the thousandths
  M('g5n-0001', 'whole', 'MA.5.NSO.1.3', 1, 'Which is another way to write 2.35?', ['2 ones + 3 tenths + 5 hundredths', '2 ones + 3 hundredths + 5 tenths', '2 tenths + 3 ones + 5 hundredths', '23 ones + 5 tenths'],
    'Name the place of each digit.\nThe 2 is in the ones place, the 3 is in the tenths place and the 5 is in the hundredths place.\nSo 2.35 = 2 ones + 3 tenths + 5 hundredths.\nWhy? Each digit\'s value comes from its place.'),
  M('g5n-0002', 'whole', 'MA.5.NSO.1.3', 2, 'Which is another way to write 4.27?', ['3 ones + 12 tenths + 7 hundredths', '4 ones + 27 tenths', '42 tenths + 7 thousandths', '4 ones + 2 hundredths + 7 tenths'],
    'Find the value of each choice.\n3 ones + 12 tenths + 7 hundredths = 3 + 1.2 + 0.07 = 4.27.\n4 ones + 27 tenths would be 4 + 2.7 = 6.7, which is too much.\nWhy? A number can be regrouped: 1 one can be traded for 10 tenths without changing the value.'),
  S('g5n-0003', 'whole', 'MA.5.NSO.1.3', 3, 'Select all of the expressions that represent 36.204.', ['36 ones + 204 thousandths', '3 tens + 6 ones + 2 tenths + 4 thousandths', '36 ones + 204 hundredths', '362 tenths + 4 thousandths', '3 tens + 62 tenths + 4 hundredths'], [0, 1, 3],
    'Find the value of each expression, one at a time.\n36 + 0.204 = 36.204. Yes.\n30 + 6 + 0.2 + 0.004 = 36.204. Yes.\n36 + 2.04 = 38.04. No.\n362 tenths is 36.2, and 36.2 + 0.004 = 36.204. Yes.\n30 + 6.2 + 0.04 = 36.24. No.\nWhy? Different groupings can name the same number, but only if the values add up exactly.'),
  E('g5n-0004', 'whole', 'MA.5.NSO.1.3', 2, 'What number is 5 ones + 14 tenths + 3 hundredths?', 6.43, '',
    'Write each part as a decimal.\n5 ones = 5. 14 tenths = 1.4. 3 hundredths = 0.03.\n5 + 1.4 + 0.03 = 6.43.\nWhy? 14 tenths is more than one whole, so it regroups into 1 one and 4 tenths.'),
  M('g5n-0005', 'whole', 'MA.5.NSO.1.3', 3, 'Which expression does NOT represent 7.106?', ['7 ones + 1 tenth + 6 hundredths', '7 ones + 106 thousandths', '71 tenths + 6 thousandths', '6 ones + 11 tenths + 6 thousandths'],
    'Find the value of each expression and look for the one that is different.\n7 + 0.1 + 0.06 = 7.16. That is not 7.106.\n7 + 0.106 = 7.106. 7.1 + 0.006 = 7.106. 6 + 1.1 + 0.006 = 7.106.\nWhy? The 6 in 7.106 is in the thousandths place, not the hundredths place.'),
  E('g5n-0006', 'whole', 'MA.5.NSO.1.3', 3, 'What number makes this equation true? 9.45 = 8 ones + ? tenths + 5 hundredths', 14, '',
    'Take away the parts you know.\n9.45 − 8 = 1.45, and 1.45 − 0.05 = 1.4.\n1.4 is 14 tenths.\nThe missing number is 14.\nWhy? One of the 9 ones was regrouped as 10 tenths, so there are 10 + 4 = 14 tenths.'),
  // MA.5.AR.2.3: true or false equations, with a reason
  M('g5n-0007', 'alg', 'MA.5.AR.2.3', 1, 'Is this equation true or false? 12 × 5 = 100 − 40', ['True, because both sides equal 60', 'False, because one side multiplies and the other subtracts', 'False, because the left side equals 17', 'True, because both sides equal 140'],
    'Work out each side by itself before you compare.\nLeft side: 12 × 5 = 60.\nRight side: 100 − 40 = 60.\nBoth sides equal 60, so the equation is true.\nWhy? An equation is true only when both sides have the same value.'),
  M('g5n-0008', 'alg', 'MA.5.AR.2.3', 2, 'Is this equation true or false? 3.5 + 2.5 = 2 × 3.5', ['False, because the left side equals 6 and the right side equals 7', 'True, because both sides equal 6', 'True, because both sides equal 7', 'False, because the left side equals 7 and the right side equals 5.5'],
    'Work out each side by itself before you compare.\nLeft side: 3.5 + 2.5 = 6.\nRight side: 2 × 3.5 = 7.\n6 is not the same as 7, so the equation is false.\nWhy? The equal sign means both sides have the same value.'),
  M('g5n-0009', 'alg', 'MA.5.AR.2.3', 3, 'Which statement explains whether 48 ÷ (2 + 6) = 48 ÷ 2 + 6 is true?', ['It is false, because the left side equals 6 and the right side equals 30.', 'It is true, because both sides use the same numbers.', 'It is true, because both sides equal 6.', 'It is false, because the left side equals 30 and the right side equals 6.'],
    'Work out each side, following the order of operations.\nLeft side: parentheses first, 2 + 6 = 8, then 48 ÷ 8 = 6.\nRight side: divide first, 48 ÷ 2 = 24, then 24 + 6 = 30.\n6 is not the same as 30, so the equation is false.\nWhy? Parentheses change which step is done first, so they can change the value.'),
  S('g5n-0010', 'alg', 'MA.5.AR.2.3', 3, 'Select all of the equations that are true.', ['6 × (4 + 5) = 6 × 4 + 6 × 5', '72 ÷ 8 + 1 = 72 ÷ 9', '1/2 + 1/2 = 4 × 1/4', '15 − 3 × 4 = 48', '0.6 + 0.4 = 10 × 0.1'], [0, 2, 4],
    'Work out both sides of each equation, one at a time.\n6 × 9 = 54 and 24 + 30 = 54. True.\n72 ÷ 8 + 1 = 10 but 72 ÷ 9 = 8. False.\n1/2 + 1/2 = 1 and 4 × 1/4 = 1. True.\n15 − 3 × 4 = 15 − 12 = 3, not 48. False.\n0.6 + 0.4 = 1 and 10 × 0.1 = 1. True.\nWhy? Each equation has to be tested by itself, using the order of operations.'),
  E('g5n-0011', 'alg', 'MA.5.AR.2.3', 2, 'What number makes this equation true? 8 × 25 = 500 − ?', 300, '',
    'Find the value of the side that has no missing number.\n8 × 25 = 200.\nNow ask: 500 minus what number equals 200? 500 − 200 = 300.\nThe missing number is 300.\nWhy? Both sides must have the same value, so the right side must also equal 200.'),
  M('g5n-0012', 'alg', 'MA.5.AR.2.3', 3, 'Without multiplying, how can you tell that 398 × 5 = 400 × 5 − 2 is false?', ['Taking 2 away from 400 before multiplying by 5 removes 2 × 5, not just 2.', 'Any equation with subtraction in it is false.', '398 is an even number.', 'The left side has two numbers and the right side has three.'],
    'Think of 398 as 400 − 2.\n398 × 5 = (400 − 2) × 5 = 400 × 5 − 2 × 5.\nSo the right side should subtract 10, not 2.\nThe equation is false.\nWhy? When a sum or difference is multiplied, every part of it is multiplied.'),
  // MA.5.GR.3.1: volume by packing with unit cubes and counting
  E('g5n-0013', 'geo', 'MA.5.GR.3.1', 1, 'A box is filled with unit cubes with no gaps. One layer has 6 cubes, and there are 3 layers. What is the volume of the box?', 18, 'cubic units',
    'Volume is the number of unit cubes that fill a solid.\nEach layer has 6 cubes and there are 3 layers: 6 + 6 + 6 = 18.\nThe volume is 18 cubic units.\nWhy? Counting the cubes layer by layer counts every cube exactly once.'),
  M('g5n-0014', 'geo', 'MA.5.GR.3.1', 2, 'Which describes the volume of a box?', ['the number of unit cubes needed to fill it with no gaps or overlaps', 'the number of unit squares needed to cover its bottom', 'the distance around its top edge', 'the number of faces it has'],
    'Think about what kind of space volume measures.\nVolume is the space inside a solid figure.\nIt is measured by filling the figure with unit cubes and counting them.\nWhy? Squares measure flat space (area). Cubes measure the space inside a solid (volume).'),
  E('g5n-0015', 'geo', 'MA.5.GR.3.1', 2, 'A rectangular prism is built from unit cubes. The bottom layer has 4 rows of 5 cubes. The prism is 2 layers tall. What is its volume?', 40, 'cubic units',
    'Count the cubes in one layer first.\nOne layer has 4 rows of 5 cubes: 4 × 5 = 20 cubes.\nThere are 2 layers: 20 + 20 = 40.\nThe volume is 40 cubic units.\nWhy? Every layer of a rectangular prism has the same number of cubes.'),
  M('g5n-0016', 'geo', 'MA.5.GR.3.1', 3, 'Prism A is 3 cubes long, 3 cubes wide and 3 cubes tall. Prism B is 2 cubes long, 2 cubes wide and 7 cubes tall. Which statement is true?', ['Prism B has the greater volume, by 1 cubic unit.', 'Prism A has the greater volume, by 1 cubic unit.', 'The prisms have the same volume.', 'Prism B has the greater volume, by 4 cubic units.'],
    'Count the cubes in each prism, one layer at a time.\nPrism A: one layer is 3 × 3 = 9 cubes, and 3 layers make 27 cubes.\nPrism B: one layer is 2 × 2 = 4 cubes, and 7 layers make 28 cubes.\n28 − 27 = 1, so Prism B is greater by 1 cubic unit.\nWhy? A taller prism does not always hold far more. The size of each layer matters too.'),
  E('g5n-0017', 'geo', 'MA.5.GR.3.1', 3, 'Mia is filling a box with unit cubes. The bottom layer holds 12 cubes, and the box is 4 layers tall. She has placed 30 cubes so far. How many more cubes does she need to fill the box?', 18, 'cubes',
    'Find how many cubes the full box holds.\n4 layers of 12 cubes: 12 × 4 = 48 cubes.\nSubtract the cubes already placed: 48 − 30 = 18.\nMia needs 18 more cubes.\nWhy? The volume tells how many cubes fit in all, so the rest is the volume minus what is there.'),
  M('g5n-0018', 'geo', 'MA.5.GR.3.1', 3, 'Jon packed a box with 24 unit cubes but left an empty space the size of 4 cubes. What is the volume of the box?', ['28 cubic units', '24 cubic units', '20 cubic units', '96 cubic units'],
    'Think about what the gap does to the count.\nThe 24 cubes do not fill the whole box. A space for 4 more cubes is empty.\n24 + 4 = 28, so the box holds 28 cubes.\nThe volume is 28 cubic units.\nWhy? Volume counts all the space inside, so gaps must be counted too.')
]);
}
