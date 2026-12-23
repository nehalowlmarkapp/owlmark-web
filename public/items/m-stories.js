/* More different stories for the skills whose practice sets kept telling the same few stories with new numbers
   (added 2026-12-23 after beta testers counted repeats; Nick asked for new questions). Every question here is its own
   situation, so a set of 10 does not have to repeat one. Math: perimeter (grade 2), line plots and equal-area parts (3),
   patterns (4), area and perimeter, multi-step problems (5), multi-step decimals and fractions, volume (6), rational numbers, proportions,
   scale drawings, comparing data, samples (7). Reading: word parts (K) and syllables (1).
   All wording and numbers are Owlmark's own. ids fs2- to fs7-, fsK-, fsR1-. Loaded after m-thin.js. */
{
const BANK = window.OWL_BANK;
const set = (bank, pre, cat) => { let n = 0; const id = () => `${pre}-${String(++n).padStart(3, '0')}`, put = x => BANK[bank].items.push(x);
  return {
    M: (code, diff, stem, choices, why, x = {}) => put({ id: id(), cat, type: 'mc', diff, align: { 'FL-BEST': code }, stem, choices, answer: 0, why, ...x }),
    E: (code, diff, stem, answer, unit, why, x = {}) => put({ id: id(), cat, type: 'entry', diff, align: { 'FL-BEST': code }, stem, answer, unit, why, ...x }) }; };
const plot = (label, vals, cnt) => ({ fig: { k: 'lplot', label, vals, cnt } });

/* ---------- Grade 2: perimeter ---------- */
{ const { M, E } = set('2', 'fs2p', 'geo'), P = 'MA.2.GR.2.2', P1 = 'MA.2.GR.2.1';
E(P, 2, 'A ladybug walks along the edges of a book cover, all the way around one time. The cover is 9 inches long and 6 inches wide. How far does the ladybug walk?', 30, 'inches',
  'Walking all the way around the edge is the perimeter.\nThe cover has 4 sides: 9, 6, 9 and 6 inches.\n9 + 6 + 9 + 6 = 30 inches.\nWhy 4 sides? A rectangle has 2 long sides and 2 short sides, and the ladybug walks along every one.');
E(P, 1, 'A party flag is shaped like a triangle. Its sides are 8 inches, 8 inches and 5 inches. Grandma sews ribbon along every side. How much ribbon does she need?', 21, 'inches',
  'Ribbon along every side means find the perimeter.\n8 + 8 = 16, and 16 + 5 = 21.\nGrandma needs 21 inches of ribbon.\nWhy add 3 numbers? A triangle has 3 sides.');
E(P, 3, 'The distance around a triangle is 20 centimeters. One side is 7 centimeters and another side is 6 centimeters. How long is the third side?', 7, 'centimeters',
  'The 3 sides add up to 20 centimeters.\nAdd the two sides you know: 7 + 6 = 13.\nFind what is left: 20 − 13 = 7 centimeters.\nWhy subtract? You know the whole distance and two of its three parts.');
E(P, 3, 'Dad is building a pen for the dog. The sides of the pen are 10 feet, 6 feet, 10 feet and 6 feet. He has 30 feet of fence. How many more feet of fence does he need?', 2, 'feet',
  'Step 1: find the distance around the pen: 10 + 6 + 10 + 6 = 32 feet.\nStep 2: compare with the fence he has: 32 − 30 = 2 feet.\nWhy two steps? You need the whole perimeter before you can see how much is missing.');
E(P1, 2, 'A sticker has 5 sides. Every side is 4 centimeters long. What is the perimeter of the sticker?', 20, 'centimeters',
  'Add all 5 sides: 4 + 4 + 4 + 4 + 4.\nCount by fours: 4, 8, 12, 16, 20.\nThe perimeter is 20 centimeters.\nWhy? Perimeter is the total length of all the sides, and this shape has 5 of them.');
E(P, 2, 'Rosa puts tape around the edge of a square picture so it will not rip. Each side of the picture is 9 inches. How many inches of tape does she use?', 36, 'inches',
  'A square has 4 sides that are the same length.\n9 + 9 = 18, and 18 + 18 = 36.\nRosa uses 36 inches of tape.\nWhy is one number enough? All the sides of a square are equal, so knowing one side tells you the rest.');
M(P, 3, 'Which shape has the greatest perimeter?', ['a square with sides of 5 inches', 'a triangle with sides of 6, 6 and 6 inches', 'a rectangle that is 7 inches long and 2 inches wide', 'a triangle with sides of 4, 5 and 8 inches'],
  'Find the distance around each shape.\nSquare: 5 + 5 + 5 + 5 = 20.\nFirst triangle: 6 + 6 + 6 = 18.\nRectangle: 7 + 2 + 7 + 2 = 18.\nOther triangle: 4 + 5 + 8 = 17.\n20 is the greatest.\nWhy add first? A shape with one long side can still have a small perimeter.');
M(P, 3, 'Tom walks once around a sandbox that is 8 feet long and 3 feet wide. Nia walks once around a sandbox that is 6 feet long and 6 feet wide. Who walks farther?', ['Nia, by 2 feet', 'Tom, by 2 feet', 'Nia, by 1 foot', 'They walk the same distance.'],
  'Tom: 8 + 3 + 8 + 3 = 22 feet.\nNia: 6 + 6 + 6 + 6 = 24 feet.\n24 − 22 = 2, so Nia walks 2 feet farther.\nWhy not just compare 8 and 6? You walk along all 4 sides, not only the longest one.');
}

/* ---------- Grade 3: line plots ---------- */
{ const { M, E } = set('3', 'fs3l', 'geo'), D = 'MA.3.DP.1.2';
E(D, 1, 'Each X on this line plot is one pencil from the supply box. How many pencils were measured in all?', 13, 'pencils',
  'Each X stands for one pencil, so count every X.\n2 + 3 + 5 + 1 + 2 = 13.\nThere are 13 pencils.\nWhy not add the numbers on the line? Those are the lengths. The X\'s are the pencils.', plot('Pencil lengths (inches)', [3, 4, 5, 6, 7], [2, 3, 5, 1, 2]));
E(D, 3, 'The line plot shows how many goals each soccer player scored this season. How many goals did the players who scored 3 goals make altogether?', 15, 'goals',
  'Step 1: count the X\'s above 3. There are 5 players.\nStep 2: each of them scored 3 goals: 5 × 3 = 15.\nWhy multiply? There are 5 equal groups of 3 goals.', plot('Goals scored by each player', [0, 1, 2, 3, 4], [4, 3, 2, 5, 1]));
E(D, 1, 'A baker weighed every loaf of bread before the shop opened and made this line plot. Which weight, in pounds, was the most common?', 3, 'pounds',
  'The most common weight has the tallest stack of X\'s.\nThe tallest stack is above 3, with 6 X\'s.\nThe most common weight is 3 pounds.\nWhy the tallest stack? Each X is one loaf, so more X\'s means more loaves of that weight.', plot('Loaf weights (pounds)', [1, 2, 3, 4], [2, 4, 6, 3]));
E(D, 2, 'Jo planted beans and measured each sprout after two weeks. The line plot shows the heights. How many inches taller is the tallest sprout than the shortest one?', 6, 'inches',
  'The tallest sprout is the last number with an X: 8 inches.\nThe shortest sprout is the first number with an X: 2 inches.\n8 − 2 = 6 inches.\nWhy look at the ends? The numbers on the line go in order, so the smallest and largest are at the two ends.', plot('Sprout heights (inches)', [2, 3, 4, 5, 6, 7, 8], [1, 0, 3, 2, 4, 0, 1]));
E(D, 2, 'The science club raced snails and marked how far each one crawled on a line plot. One more snail then crawled 5 inches, and its X was added. How many X\'s are above 5 now?', 4, '',
  'Before the last snail, there were 3 X\'s above 5.\nOne more snail adds one more X: 3 + 1 = 4.\nWhy only one X? Each X stands for one snail.', plot('Distance crawled (inches), before the last snail', [3, 4, 5, 6], [2, 5, 3, 1]));
E(D, 2, 'A librarian asked students how many minutes they read last night and made a line plot. How many students read for less than 20 minutes?', 6, 'students',
  'Less than 20 means 10 and 15, but not 20.\n2 students read 10 minutes and 4 students read 15 minutes.\n2 + 4 = 6 students.\nWhy leave out 20? "Less than 20" does not include 20 itself.', plot('Minutes of reading', [10, 15, 20, 25, 30], [2, 4, 6, 3, 1]));
M(D, 2, 'The line plot shows how many pets each family on Oak Street has. Which statement is true?', ['More families have 1 pet than any other number of pets.', 'Four families have 4 pets.', 'Every family has at least 1 pet.', 'Three families have 1 pet.'],
  'Count the X\'s above each number.\n0 pets: 5. 1 pet: 6. 2 pets: 3. 3 pets: 1. 4 pets: none.\nThe tallest stack is above 1, so more families have 1 pet than any other number.\nWhy is "every family has a pet" wrong? There are 5 X\'s above 0.', plot('Pets in each family', [0, 1, 2, 3, 4], [5, 6, 3, 1, 0]));
E(D, 3, 'At Pine Lake, a fish shorter than 8 inches must go back in the water. The line plot shows all the fish Dee and her uncle caught. How many fish must go back?', 7, 'fish',
  'Shorter than 8 means 5, 6 and 7 inches.\n2 + 1 + 4 = 7 fish.\nWhy stop at 7? A fish that is exactly 8 inches is not shorter than 8.', plot('Fish lengths (inches)', [5, 6, 7, 8, 9, 10], [2, 1, 4, 3, 2, 1]));
E(D, 3, 'A post office worker weighed the boxes on a cart and made this line plot. Half of the 6-pound boxes were then loaded on a truck. How many 6-pound boxes are still on the cart?', 4, 'boxes',
  'Step 1: count the X\'s above 6. There are 8 boxes.\nStep 2: half of 8 is 4, so 4 boxes were loaded.\nStep 3: 8 − 4 = 4 boxes are still on the cart.\nWhy use only the X\'s above 6? The other X\'s are boxes with other weights.', plot('Box weights (pounds)', [4, 5, 6, 7], [3, 2, 8, 1]));
}

/* ---------- Grade 3: equal-area parts ---------- */
{ const { M, E } = set('3', 'fs3e', 'frac'), F = 'MA.3.FR.1.1';
M(F, 2, 'A baby quilt is made of 8 squares that are all the same size. Three squares have stars and the others are plain. What fraction of the area of the quilt is plain?', ['5/8', '3/8', '3/5', '1/8'],
  'The quilt has 8 equal parts, so each square is 1/8.\nPlain squares: 8 − 3 = 5.\nFive parts of 1/8 make 5/8.\nWhy not 3/8? That is the part with stars. The question asks about the plain part.');
M(F, 2, 'A pan of lasagna is cut into 6 equal pieces. The Diaz family eats 2 pieces at dinner and 1 piece the next day. What fraction of the lasagna have they eaten?', ['3/6', '2/6', '3/3', '1/6'],
  'Each piece is 1/6 of the pan.\nPieces eaten: 2 + 1 = 3.\nThree pieces of 1/6 make 3/6.\nWhy does the bottom number stay 6? The whole pan was cut into 6 equal pieces, no matter how many were eaten.');
M(F, 1, 'A window has 4 panes of glass that are the same size. Mr. Reed has washed every pane except one. What fraction of the area of the window is clean?', ['3/4', '1/4', '1/3', '4/4'],
  'Four equal panes means each pane is 1/4 of the window.\nAll but one is 4 − 1 = 3 panes.\n3 panes make 3/4.\nWhy not 1/4? One fourth is the part that is still dirty.');
M(F, 2, 'Jay folds a paper strip in half. Then he folds it in half again and opens it. What fraction of the area of the strip is one of the parts between the folds?', ['1/4', '1/2', '1/3', '2/4'],
  'The first fold makes 2 equal parts.\nThe second fold cuts each of those in half: 2 × 2 = 4 equal parts.\nOne of 4 equal parts is 1/4.\nWhy are the parts equal? Folding in half always makes two matching sides.');
M(F, 3, 'Two cards are the same size. Ann cuts hers in half from top to bottom. Bo cuts his in half from corner to corner. What is true about one piece of each card?', ['The pieces have the same area, because each one is 1/2 of the same size card.', 'Ann\'s piece has more area, because it is a rectangle.', 'Bo\'s piece has more area, because it has a longer side.', 'The pieces cannot be compared, because their shapes are different.'],
  'Both cards have the same area to start.\nEach card is cut into 2 equal parts, so every piece is 1/2 of a card.\nHalves of same-size cards have the same area.\nWhy does the shape not matter? Area is how much space a piece covers. Different shapes can cover the same amount.');
M(F, 3, 'Kim cuts a sandwich into 3 pieces. One piece is much bigger than the other two. Kim says that each piece is 1/3 of the area of the sandwich. Is she right?', ['No, because the pieces do not have equal areas.', 'Yes, because there are 3 pieces.', 'No, because a sandwich can only be cut into 2 or 4 pieces.', 'Yes, because the pieces add up to a whole sandwich.'],
  'To be thirds, the 3 pieces must be the same size.\nOne of Kim\'s pieces is much bigger, so the pieces are not thirds.\nWhy is counting the pieces not enough? A fraction names equal parts of a whole.');
E(F, 1, 'A farmer splits a field into strips with equal area. Each strip is 1/6 of the field. How many strips are there?', 6, 'strips',
  'One strip is 1/6 of the field.\nThe bottom number tells how many equal parts make the whole: 6.\nThere are 6 strips.\nWhy? Six parts of 1/6 make 6/6, which is one whole field.');
E(F, 2, 'Every tile covers 1/8 of the area of a small table. Ana has already put down 5 tiles. How many more tiles does she need to cover the whole table?', 3, 'tiles',
  'The whole table is 8/8, so it takes 8 tiles.\nAna has 5 down: 8 − 5 = 3 more tiles.\nWhy 8 tiles? Each one covers 1/8, and eight eighths make a whole.');
E(F, 3, 'Neighbors share a garden bed with an area of 12 square feet. They split it into 3 equal parts and grow tomatoes in 2 of them. How many square feet are used for tomatoes?', 8, 'square feet',
  'Step 1: find one part: 12 ÷ 3 = 4 square feet.\nStep 2: tomatoes fill 2 parts: 2 × 4 = 8 square feet.\nWhy divide first? The parts are equal, so sharing 12 into 3 groups gives the size of each part.');
}

/* ---------- Grade 4: patterns ---------- */
{ const { M, E } = set('4', 'fs4p', 'whole'), A = 'MA.4.AR.3.2';
E(A, 2, 'The front row of a theater has 14 seats. Each row behind it has 4 more seats than the row in front. How many seats are in row 6?', 34, 'seats',
  'The rule is add 4. Start at 14.\nRow 1: 14. Row 2: 18. Row 3: 22. Row 4: 26. Row 5: 30. Row 6: 34.\nWhy add 4 only five times? Row 1 is the start, and there are 5 steps from row 1 to row 6.');
E(A, 3, 'Mia has 3 long strips of paper. She cuts every strip in half, and then cuts every piece in half again. She keeps doing this. How many pieces does she have after 4 rounds of cutting?', 48, 'pieces',
  'Cutting every piece in half doubles the number of pieces, so the rule is multiply by 2.\nStart: 3. Round 1: 6. Round 2: 12. Round 3: 24. Round 4: 48.\nWhy multiply instead of adding 3 each time? Every piece makes 2 pieces, so the number added grows each round.');
E(A, 2, 'Omar has $100 on a lunch card. He spends $8 from it each week. How many dollars are on the card after 5 weeks?', 60, 'dollars',
  'The rule is subtract 8. Start at 100.\nAfter each week: 92, 84, 76, 68, 60.\nAfter 5 weeks there are $60 left.\nWhy? 5 weeks of $8 is 5 × 8 = 40, and 100 − 40 = 60.');
M(A, 3, 'A pattern starts at 5 and follows the rule "add 6." What is true about every number in the pattern?', ['Every number is odd.', 'Every number is even.', 'The numbers go odd, even, odd, even.', 'Every number ends in 5.'],
  'Write the first few numbers: 5, 11, 17, 23, 29.\nThey are all odd.\nWhy does it stay that way? 5 is odd, and adding an even number like 6 to an odd number always makes another odd number.');
M(A, 3, 'A pattern starts at 3 and follows the rule "add 7." Which number is NOT in the pattern?', ['28', '24', '31', '38'],
  'Write the pattern: 3, 10, 17, 24, 31, 38.\n24, 31 and 38 are there. 28 is not.\nWhy does 28 look right? It is a multiple of 7, but this pattern starts at 3, not at 0.');
E(A, 3, 'Leo makes a row of squares with toothpicks. Squares that touch share a side. One square takes 4 toothpicks, 2 squares take 7, and 3 squares take 10. How many toothpicks does a row of 6 squares take?', 19, 'toothpicks',
  'Look at the change: 4 to 7 is 3 more, and 7 to 10 is 3 more. The rule is add 3.\n4 squares: 13. 5 squares: 16. 6 squares: 19.\nWhy 3 and not 4? Each new square shares one side with the square before it, so it needs only 3 new toothpicks.');
M(A, 2, 'The first bus of the day stops at Elm Street at 7:10. After that, a bus comes every 15 minutes. When does the fourth bus come?', ['7:55', '8:10', '7:40', '8:00'],
  'The rule is add 15 minutes.\nBus 1: 7:10. Bus 2: 7:25. Bus 3: 7:40. Bus 4: 7:55.\nWhy not 8:10? That is the fifth bus. The first bus at 7:10 counts as number 1.');
E(A, 3, 'Pattern A starts at 0 and adds 3 each time. Pattern B starts at 0 and adds 6 each time. When Pattern A gets to 15, what number does Pattern B get to?', 30, '',
  'Pattern A: 0, 3, 6, 9, 12, 15. It takes 5 steps to reach 15.\nPattern B: 0, 6, 12, 18, 24, 30. After 5 steps it is at 30.\nWhy is it double? Pattern B goes up by twice as much on every step.');
}

/* ---------- Grade 5: area and perimeter ---------- */
{ const { M, E } = set('5', 'fs5a', 'geo'), A = 'MA.5.GR.2.1';
E(A, 3, 'A print shop charges $3 for each square foot of a poster. Lin orders a poster that is 4 feet long and 2.5 feet wide. How many dollars does it cost?', 30, 'dollars',
  'Step 1: find the area: 4 × 2.5 = 10 square feet.\nStep 2: each square foot costs $3: 10 × 3 = 30 dollars.\nWhy area? The price depends on how much paper is covered, not on the distance around it.');
E(A, 2, 'The screen of a music player is 5.5 inches tall and 2.5 inches wide. How many square inches of plastic film cover the screen exactly?', 13.75, 'square inches',
  'Covering the screen means find the area: 5.5 × 2.5.\n5.5 × 2 = 11 and 5.5 × 0.5 = 2.75.\n11 + 2.75 = 13.75 square inches.\nWhy split 2.5? Multiplying by 2 and by one half is easier than doing it all at once.');
E(A, 2, 'Mr. Cole lays brick edging all the way around a flower bed. The bed is a rectangle 6 1/2 feet long and 3 1/4 feet wide. How many feet of edging does he need? You can type a decimal.', 19.5, 'feet',
  'All the way around means find the perimeter.\nOne length and one width: 6 1/2 + 3 1/4 = 9 3/4 feet.\nDouble it: 9 3/4 + 9 3/4 = 19 1/2 feet, or 19.5.\nWhy double? A rectangle has 2 lengths and 2 widths.');
E(A, 3, 'A bedroom wall is 10 feet long and 8.5 feet high. It has one window that is 4.5 feet by 3 feet. How many square feet of the wall need paint? The window is not painted.', 71.5, 'square feet',
  'Step 1: the whole wall: 10 × 8.5 = 85 square feet.\nStep 2: the window: 4.5 × 3 = 13.5 square feet.\nStep 3: take away the window: 85 − 13.5 = 71.5 square feet.\nWhy subtract? The window is part of the wall\'s area but gets no paint.');
E(A, 3, 'The distance around a rectangular name tag is 21 centimeters. The tag is 6.5 centimeters long. How wide is it?', 4, 'centimeters',
  'Step 1: the two lengths use 6.5 + 6.5 = 13 centimeters.\nStep 2: the two widths share the rest: 21 − 13 = 8 centimeters.\nStep 3: each width is 8 ÷ 2 = 4 centimeters.\nWhy divide by 2? The two widths of a rectangle are equal.');
M(A, 3, 'A store sells two rugs. The striped rug is 6 feet by 4.5 feet. The dotted rug is 5 feet by 5.2 feet. Which rug covers more floor?', ['The striped rug, by 1 square foot', 'The dotted rug, by 1 square foot', 'The striped rug, by 0.3 square foot', 'They cover the same amount of floor.'],
  'Striped: 6 × 4.5 = 27 square feet.\nDotted: 5 × 5.2 = 26 square feet.\n27 − 26 = 1, so the striped rug covers 1 more square foot.\nWhy multiply instead of adding the sides? Covering a floor is about area.');
E(A, 3, 'A vet builds a rectangular run for dogs. It is 12.5 meters long and 4 meters wide, with a fence on all four sides. The fence costs $2 per meter. How many dollars does the fence cost?', 66, 'dollars',
  'Step 1: find the perimeter: 12.5 + 4 + 12.5 + 4 = 33 meters.\nStep 2: each meter costs $2: 33 × 2 = 66 dollars.\nWhy perimeter? A fence goes around the edge.');
E(A, 3, 'A sheet of paper is 11 inches long and 8.5 inches wide. Ty cuts a strip 1.5 inches wide off one of the long sides. What is the area of the sheet that is left?', 77, 'square inches',
  'Step 1: the long side stays 11 inches. The width gets smaller: 8.5 − 1.5 = 7 inches.\nStep 2: multiply: 11 × 7 = 77 square inches.\nWhy does the length stay the same? The strip was cut along the whole long side, so only the width changed.');
E(A, 3, 'A patio is a rectangle with an area of 18 square meters. It is 2.5 meters wide. How many meters long is it?', 7.2, 'meters',
  'Area = length × width, so 18 = length × 2.5.\nDivide to find the length: 18 ÷ 2.5 = 180 ÷ 25 = 7.2 meters.\nCheck: 7.2 × 2.5 = 18.\nWhy divide? You know the product and one factor, and division finds the other factor.');
}

/* ---------- Grade 5: multi-step word problems ---------- */
{ const { M, E } = set('5', 'fs5m', 'alg'), A = 'MA.5.AR.1.1';
E(A, 3, 'A ferry can carry 48 cars on each trip. By noon it has made 6 full trips, and 95 cars are still waiting in line. How many trips will the ferry make in all to take every car across?', 8, 'trips',
  'Step 1: the cars still waiting need 95 ÷ 48 = 1 remainder 47, so 2 more trips.\nStep 2: add the trips already made: 6 + 2 = 8 trips.\nWhy round up? The last 47 cars do not fill the ferry, but they still need a trip.');
E(A, 3, 'A museum guide leads 4 tours every weekday and 7 tours on each Saturday and each Sunday. Each tour has 15 visitors. How many visitors does the guide lead in one full week?', 510, 'visitors',
  'Step 1: weekday tours: 5 × 4 = 20.\nStep 2: weekend tours: 2 × 7 = 14.\nStep 3: all tours: 20 + 14 = 34.\nStep 4: visitors: 34 × 15 = 510.\nWhy find the tours first? Every tour has the same number of visitors, so you can multiply once at the end.');
E(A, 3, 'Beekeepers collect 384 ounces of honey. They keep 60 ounces for themselves and pour the rest into 12-ounce jars. They sell every jar for $9. How many dollars do they earn?', 243, 'dollars',
  'Step 1: honey to sell: 384 − 60 = 324 ounces.\nStep 2: jars: 324 ÷ 12 = 27.\nStep 3: money: 27 × 9 = 243 dollars.\nWhy subtract first? The honey they keep never goes into a jar.');
M(A, 3, 'A hotel has 14 floors with 26 rooms on each floor. Tonight 298 rooms are full, and 19 of the empty rooms are being painted. How many rooms can still be rented tonight?', ['47', '66', '85', '53'],
  'Step 1: all the rooms: 14 × 26 = 364.\nStep 2: empty rooms: 364 − 298 = 66.\nStep 3: take away the rooms being painted: 66 − 19 = 47.\nWhy not 66? That counts the rooms with wet paint, which nobody can rent.');
E(A, 3, 'Nora needs 900 points to win a prize. She has earned 75 points a day for 8 days. If she now earns 60 points a day, how many more days does she need?', 5, 'days',
  'Step 1: points so far: 8 × 75 = 600.\nStep 2: points still needed: 900 − 600 = 300.\nStep 3: days: 300 ÷ 60 = 5.\nWhy use 60 in the last step? That is how many points she earns each day from now on.');
M(A, 3, 'A farm has 3 fields with 128 apple trees each and 1 field with 96 pear trees. A storm knocks down 1 out of every 8 trees on the farm. How many trees are left?', ['420', '60', '336', '472'],
  'Step 1: apple trees: 3 × 128 = 384.\nStep 2: all the trees: 384 + 96 = 480.\nStep 3: trees knocked down: 480 ÷ 8 = 60.\nStep 4: trees left: 480 − 60 = 420.\nWhy is 60 not the answer? That is how many fell. The question asks how many are left.');
}

/* ---------- Grade 6: multi-step problems with fractions and decimals ---------- */
{ const { M, E } = set('6', 'fs6m', 'nso'), S = 'MA.6.NSO.2.3';
E(S, 2, 'Kim bikes the same loop every Saturday and every Sunday. It is 4.8 miles to the lake, 3.25 miles from the lake to the park, and 2.6 miles from the park to home. How many miles does she bike on a weekend?', 21.3, 'miles',
  'Step 1: add the parts of one loop: 4.8 + 3.25 + 2.6 = 10.65 miles.\nStep 2: she does it on 2 days: 10.65 × 2 = 21.3 miles.\nWhy line up the decimal points? Tenths must be added to tenths and hundredths to hundredths.');
E(S, 3, 'A jug holds 3 1/2 quarts of juice. Eight cups are filled with 3/8 quart each. How many quarts of juice are left in the jug? You can type a decimal or a fraction.', 0.5, 'quart',
  'Step 1: juice poured: 8 × 3/8 = 24/8 = 3 quarts.\nStep 2: juice left: 3 1/2 − 3 = 1/2 quart.\nWhy multiply first? You need the total amount poured before you can take it away.', { frac: true, shownAns: '1/2' });
M(S, 3, 'Painting one classroom wall takes 2/3 gallon of paint. A crew paints 5 walls like this and then uses 1/2 gallon on the doors. How many gallons does the crew use in all?', ['3 5/6', '3 1/3', '3 3/5', '5 5/6'],
  'Step 1: the walls: 5 × 2/3 = 10/3 = 3 1/3 gallons.\nStep 2: add the doors: 3 1/3 + 1/2 = 3 2/6 + 3/6 = 3 5/6 gallons.\nWhy change to sixths? Fractions can only be added when the parts are the same size.');
E(S, 2, 'A parking garage charges $2.50 for the first hour and $1.75 for each hour after that. How many dollars does it cost to park for 5 hours?', 9.5, 'dollars',
  'Step 1: after the first hour there are 4 more hours: 4 × 1.75 = 7 dollars.\nStep 2: add the first hour: 7 + 2.50 = 9.50 dollars.\nWhy 4 and not 5? The first hour has its own price.');
E(S, 3, 'Ravi makes trail mix with 1.2 pounds of nuts at $7.50 per pound and 0.8 pound of raisins at $4 per pound. How many dollars does the mix cost?', 12.2, 'dollars',
  'Step 1: nuts: 1.2 × 7.50 = 9 dollars.\nStep 2: raisins: 0.8 × 4 = 3.20 dollars.\nStep 3: add: 9 + 3.20 = 12.20 dollars.\nWhy multiply pounds by price? The price is for each pound.');
E(S, 3, 'A trail is 12 miles long. Hana walks 3/4 of it before lunch. She stops to rest every 1 1/2 miles, and her last stop is lunch. How many stops does she make, counting lunch?', 6, 'stops',
  'Step 1: distance before lunch: 3/4 × 12 = 9 miles.\nStep 2: count the 1 1/2-mile parts in 9 miles: 9 ÷ 1 1/2 = 9 ÷ 3/2 = 9 × 2/3 = 6.\nWhy divide? You are finding how many equal parts fit in 9 miles.');
E(S, 2, 'A bake sale earned $86.40. The class pays back $14.40 for ingredients and shares the rest equally among 4 clubs. How many dollars does each club get?', 18, 'dollars',
  'Step 1: take out the cost: 86.40 − 14.40 = 72 dollars.\nStep 2: share it: 72 ÷ 4 = 18 dollars.\nWhy subtract first? Only the money that is left gets shared.');
E(S, 3, 'An art teacher opens a 5-pound bag of clay. Six students each take 5/8 pound. How many pounds of clay are left? You can type a decimal or a fraction.', 1.25, 'pounds',
  'Step 1: clay used: 6 × 5/8 = 30/8 = 3 3/4 pounds.\nStep 2: clay left: 5 − 3 3/4 = 1 1/4 pounds, or 1.25.\nWhy multiply first? You need all the clay the students took before you can find what is left.', { frac: true, shownAns: '1 1/4' });
}

/* ---------- Grade 6: volume and surface area ---------- */
{ const { M, E } = set('6', 'fs6v', 'gdp'), V = 'MA.6.GR.2.3', A = 'MA.6.GR.2.4';
E(V, 1, 'A cereal box is 8 inches wide, 2.5 inches deep and 12 inches tall. How many cubic inches of cereal could it hold if it were completely full?', 240, 'cubic inches',
  'Volume = width × depth × height.\n8 × 2.5 = 20 square inches on the bottom.\n20 × 12 = 240 cubic inches.\nWhy multiply by the height? The box is like 12 layers, and each layer holds 20 cubic inches.');
E(V, 2, 'A wading pool is a rectangular prism 10 feet long, 6 feet wide and 4 feet deep. The lifeguard fills it halfway. How many cubic feet of water are in the pool?', 120, 'cubic feet',
  'Step 1: the full pool: 10 × 6 × 4 = 240 cubic feet.\nStep 2: half of that: 240 ÷ 2 = 120 cubic feet.\nAnother way: the water is only 2 feet deep, and 10 × 6 × 2 = 120.\nWhy do both ways match? Half the height gives half the volume.');
E(A, 3, 'Sam has 400 square inches of wrapping paper. A gift box is 10 inches long, 8 inches wide and 5 inches tall. If Sam covers the box with no overlap, how many square inches of paper are left?', 60, 'square inches',
  'Step 1: find the three different faces: 10 × 8 = 80, 10 × 5 = 50 and 8 × 5 = 40.\nStep 2: each face comes twice: 2 × (80 + 50 + 40) = 340 square inches.\nStep 3: paper left: 400 − 340 = 60 square inches.\nWhy surface area? Wrapping covers the outside of the box, not the inside space.');
E(V, 3, 'A jeweler packs tiny cube-shaped boxes into a tray that is 3 inches long, 2 inches wide and 2 inches tall. Each edge of a tiny box is 1/2 inch. How many tiny boxes fill the tray?', 96, 'boxes',
  'Two half-inch cubes fit along each inch.\nAlong the length: 3 × 2 = 6. Along the width: 2 × 2 = 4. Up the height: 2 × 2 = 4.\n6 × 4 × 4 = 96 boxes.\nWhy not 12? Twelve 1-inch cubes fit in the tray, and 8 tiny boxes fit in the space of each one.');
E(V, 2, 'A storage bin has a volume of 360 cubic inches. Its bottom is a rectangle 12 inches by 6 inches. How tall is the bin?', 5, 'inches',
  'Step 1: area of the bottom: 12 × 6 = 72 square inches.\nStep 2: 72 × height = 360, so height = 360 ÷ 72 = 5 inches.\nWhy divide? Volume is the bottom times the height, so division undoes it.');
E(A, 3, 'A wooden toy chest is 4 feet long, 2 feet wide and 3 feet tall. Tia paints the top and the four sides, but not the bottom. How many square feet does she paint?', 44, 'square feet',
  'Step 1: front and back: 2 × (4 × 3) = 24 square feet.\nStep 2: two ends: 2 × (2 × 3) = 12 square feet.\nStep 3: top: 4 × 2 = 8 square feet.\nStep 4: add: 24 + 12 + 8 = 44 square feet.\nWhy not use all 6 faces? The bottom is not painted.');
M(V, 3, 'A small crate is a cube. A large crate is a cube whose edges are twice as long. How many times as much does the large crate hold?', ['8 times', '2 times', '4 times', '6 times'],
  'Try edges of 1 foot and 2 feet.\nSmall: 1 × 1 × 1 = 1 cubic foot. Large: 2 × 2 × 2 = 8 cubic feet.\nThe large crate holds 8 times as much.\nWhy not 2 times? The length, the width and the height all double: 2 × 2 × 2 = 8.');
}

/* ---------- Grade 7: rational number word problems ---------- */
{ const { M, E } = set('7', 'fs7w', 'nsa'), R = 'MA.7.NSO.2.3';
E(R, 2, 'A diver is at −18.5 feet, compared with the surface of the water. She goes down another 12.25 feet to look at a reef and then comes up 20 feet. What is her position now, in feet? Use a negative sign if she is below the surface.', -10.75, 'feet',
  'Step 1: going down subtracts: −18.5 − 12.25 = −30.75.\nStep 2: coming up adds: −30.75 + 20 = −10.75 feet.\nWhy is the answer negative? She came up less than she had gone down, so she is still under water.');
E(R, 2, 'A share of a company went down $1.75 on Monday, up $3.20 on Tuesday and down $0.95 on Wednesday. What was the total change over the three days, in dollars?', 0.5, 'dollars',
  'Write the changes with signs: −1.75 + 3.20 + (−0.95).\nPut the two losses together: −1.75 − 0.95 = −2.70.\n3.20 − 2.70 = 0.50, so the share went up $0.50.\nWhy group the losses? One gain and one total loss are easier to compare.');
E(R, 3, 'In a quiz game, a right answer earns 4 points and a wrong answer loses 2.5 points. Marcus gets 8 right and 3 wrong. What is his score?', 24.5, 'points',
  'Step 1: right answers: 8 × 4 = 32.\nStep 2: wrong answers: 3 × (−2.5) = −7.5.\nStep 3: 32 + (−7.5) = 24.5 points.\nWhy is 3 × (−2.5) negative? It is three losses in a row.');
E(R, 2, 'A freezer is turned on when it is 68°F inside. Six hours later it is −4°F. If the temperature changed by the same amount every hour, what was the change each hour, in degrees? Use a negative sign for a drop.', -12, 'degrees',
  'Step 1: total change: −4 − 68 = −72 degrees.\nStep 2: share it over 6 hours: −72 ÷ 6 = −12 degrees each hour.\nWhy is the total 72 and not 64? From 68 down to 0 is 68 degrees, and from 0 down to −4 is 4 more.');
E(R, 3, 'A baker has 15 cups of flour. One batch of rolls uses 2 1/4 cups. After making as many full batches as possible, how many cups of flour are left? You can type a decimal or a fraction.', 1.5, 'cups',
  'Step 1: how many batches fit: 15 ÷ 2 1/4 = 15 ÷ 9/4 = 60/9, which is 6 full batches and a part.\nStep 2: flour used: 6 × 2 1/4 = 13 1/2 cups.\nStep 3: flour left: 15 − 13 1/2 = 1 1/2 cups.\nWhy not use the part of a batch? The question asks for full batches only.', { frac: true, shownAns: '1 1/2' });
E(R, 3, 'A drone is hovering 45.6 meters above a field. It drops 2/3 of the way to the ground to take a picture. How high is it now, in meters?', 15.2, 'meters',
  'Step 1: distance it drops: 2/3 × 45.6 = 91.2 ÷ 3 = 30.4 meters.\nStep 2: new height: 45.6 − 30.4 = 15.2 meters.\nQuick check: it has 1/3 of its height left, and 45.6 ÷ 3 = 15.2.\nWhy subtract? 30.4 is how far it dropped, not where it is.');
E(R, 2, 'Priya borrowed $84 from her aunt to buy a skateboard. She has made 5 payments of $12.60. How many dollars does she still owe?', 21, 'dollars',
  'Step 1: paid so far: 5 × 12.60 = 63 dollars.\nStep 2: still owed: 84 − 63 = 21 dollars.\nWhy multiply first? The payments are all equal, so 5 groups of 12.60 gives the total paid.');
E(R, 3, 'A roll of cable is 30 feet long. An electrician cuts 7 pieces that are each 3 3/4 feet long. How many feet of cable are left on the roll? You can type a decimal or a fraction.', 3.75, 'feet',
  'Step 1: cable used: 7 × 3 3/4 = 7 × 15/4 = 105/4 = 26 1/4 feet.\nStep 2: cable left: 30 − 26 1/4 = 3 3/4 feet.\nWhy does this mean one more piece fits exactly? 3 3/4 feet is the length of one piece, and 8 × 3 3/4 = 30.', { frac: true, shownAns: '3 3/4' });
}

/* ---------- Grade 7: proportional word problems ---------- */
{ const { M, E } = set('7', 'fs7r', 'prop'), P = 'MA.7.AR.4.5';
E(P, 2, 'At 4 p.m. a person who is 6 feet tall has a shadow 4 feet long. At the same time, a tree has a shadow 30 feet long. How many feet tall is the tree?', 45, 'feet',
  'Height and shadow grow together at the same rate.\nFor each foot of shadow there are 6 ÷ 4 = 1.5 feet of height.\nTree: 30 × 1.5 = 45 feet.\nWhy is the tree taller than its shadow? The person is also taller than their shadow, and the rate is the same.');
E(P, 2, 'Before a trip, Elena trades 50 U.S. dollars and gets 46 euros. At the same rate, how many euros would she get for 125 dollars?', 115, 'euros',
  'Find the euros for 1 dollar: 46 ÷ 50 = 0.92.\nFor 125 dollars: 125 × 0.92 = 115 euros.\nWhy find the rate for 1 first? Then you can multiply it by any number of dollars.');
E(P, 2, 'An office printer finishes 18 pages in 45 seconds. At that speed, how many seconds does it need for a 60-page report?', 150, 'seconds',
  'Time for one page: 45 ÷ 18 = 2.5 seconds.\nTime for 60 pages: 60 × 2.5 = 150 seconds.\nWhy divide 45 by 18 and not 18 by 45? The question asks for seconds, so you want seconds for each page.');
E(P, 2, 'The label on a bottle of plant food says to mix 3 tablespoons with every 2 gallons of water. How many tablespoons go into a 9-gallon tank?', 13.5, 'tablespoons',
  'For 1 gallon: 3 ÷ 2 = 1.5 tablespoons.\nFor 9 gallons: 9 × 1.5 = 13.5 tablespoons.\nWhy does this work? The mix must stay equally strong, so the ratio does not change.');
M(P, 3, 'A store sells the same rice in four sizes. Which size costs the least per ounce?', ['20 ounces for $6.60', '12 ounces for $4.20', '32 ounces for $11.20', '8 ounces for $3.04'],
  'Divide each price by the ounces.\n6.60 ÷ 20 = $0.33. 4.20 ÷ 12 = $0.35. 11.20 ÷ 32 = $0.35. 3.04 ÷ 8 = $0.38.\nThe 20-ounce bag costs the least per ounce.\nWhy not pick the biggest bag? Bigger is often cheaper per ounce, but not always. The unit price tells you.');
E(P, 3, 'A leaky faucet fills a 12-ounce cup in 5 hours. At that rate, how many ounces of water drip out in one whole day?', 57.6, 'ounces',
  'Step 1: ounces in one hour: 12 ÷ 5 = 2.4.\nStep 2: a day has 24 hours: 24 × 2.4 = 57.6 ounces.\nWhy change a day to hours? The rate is in ounces per hour, so the time must be in hours too.');
E(P, 3, 'One machine puts labels on 240 jars in 8 minutes. A factory runs 3 of these machines at the same time. How many jars do they label in 5 minutes?', 450, 'jars',
  'Step 1: one machine in one minute: 240 ÷ 8 = 30 jars.\nStep 2: one machine in 5 minutes: 30 × 5 = 150 jars.\nStep 3: three machines: 150 × 3 = 450 jars.\nWhy multiply twice? Both more time and more machines mean more jars.');
E(P, 2, 'A hiker burned 340 calories walking 4 miles of a flat trail. If she keeps the same pace, how many calories will she burn on the whole 6-mile trail?', 510, 'calories',
  'Calories for one mile: 340 ÷ 4 = 85.\nCalories for 6 miles: 85 × 6 = 510.\nAnother way: 6 miles is 1.5 times 4 miles, and 1.5 × 340 = 510.\nWhy are calories and miles proportional here? The pace and the flat trail stay the same.');
}

/* ---------- Grade 7: scale drawings ---------- */
{ const { M, E } = set('7', 'fs7s', 'geo'), C = 'MA.7.GR.1.5';
E(C, 3, 'A toy car is made with a scale of 1 to 24, so every inch on the toy is 24 inches on the real car. The toy is 7.5 inches long. How many FEET long is the real car?', 15, 'feet',
  'Step 1: real length in inches: 7.5 × 24 = 180 inches.\nStep 2: change to feet: 180 ÷ 12 = 15 feet.\nWhy the second step? The scale gives inches, but the question asks for feet.');
E(C, 2, 'On an architect\'s blueprint, every 1/4 inch stands for 1 foot. A hallway is 3 1/2 inches long on the blueprint. How many feet long is the real hallway?', 14, 'feet',
  'Count the 1/4-inch parts in 3 1/2 inches: 3 1/2 ÷ 1/4 = 14.\nEach part stands for 1 foot, so the hallway is 14 feet long.\nWhy is it 4 feet for each inch? There are 4 quarter inches in an inch.');
E(C, 2, 'A mapmaker uses 1 inch for every 4 miles. A lake is 18 miles long. How many inches long should the lake be on the map?', 4.5, 'inches',
  'Going from real to map means divide by the scale: 18 ÷ 4 = 4.5 inches.\nCheck: 4.5 × 4 = 18 miles.\nWhy divide this time? The drawing is smaller than the real lake.');
E(C, 2, 'A photo is 4 inches wide and 6 inches tall. Dana enlarges it for a poster that is 10 inches wide, keeping the same shape. How many inches tall is the poster?', 15, 'inches',
  'Step 1: find the scale factor: 10 ÷ 4 = 2.5.\nStep 2: use it on the height: 6 × 2.5 = 15 inches.\nWhy not add 6 inches to both sides? Adding the same amount would stretch the picture. A scale factor multiplies every length.');
E(C, 2, 'A sculptor makes a clay model that is 8 inches tall for a statue that will be 12 feet tall. How many feet of the statue does each inch of the model stand for?', 1.5, 'feet',
  'Divide the statue by the model: 12 ÷ 8 = 1.5.\nEach inch of the model stands for 1.5 feet.\nWhy divide by 8? The 12 feet are shared equally over the 8 inches.');
E(C, 3, 'A floor plan uses 1 centimeter for every 2 meters. The gym is 5 centimeters by 3 centimeters on the plan. What is the real area of the gym, in square meters?', 60, 'square meters',
  'Step 1: real sides: 5 × 2 = 10 meters and 3 × 2 = 6 meters.\nStep 2: real area: 10 × 6 = 60 square meters.\nWhy not 15 × 2 = 30? Both sides are doubled, so the area is 4 times the plan\'s 15, which is 60.');
E(C, 3, 'On one map, 1 inch stands for 10 miles, and a road is 6 inches long. On a second map, 1 inch stands for 15 miles. How many inches long is the same road on the second map?', 4, 'inches',
  'Step 1: the real road: 6 × 10 = 60 miles.\nStep 2: on the second map: 60 ÷ 15 = 4 inches.\nWhy is it shorter on the second map? Each inch covers more miles, so fewer inches are needed.');
M(C, 3, 'Ella redraws a logo so that every length is 3 times as long. What happens to the perimeter and the area of the logo?', ['The perimeter is 3 times as long, and the area is 9 times as large.', 'The perimeter and the area are both 3 times as large.', 'The perimeter is 9 times as long, and the area is 3 times as large.', 'The perimeter is 3 times as long, and the area is 6 times as large.'],
  'Try a 1 by 2 rectangle. Its perimeter is 6 and its area is 2.\nThree times as long: 3 by 6. Its perimeter is 18 and its area is 18.\n18 is 3 times 6, and 18 is 9 times 2.\nWhy 9 for the area? Both the length and the width are multiplied by 3, and 3 × 3 = 9.');
}

/* ---------- Grade 7: choosing measures and comparing data ---------- */
{ const { M, E } = set('7', 'fs7d', 'dp'), A = 'MA.7.DP.1.1', B = 'MA.7.DP.1.2';
M(A, 2, 'Five people work at a small shop. Four of them earn between $15 and $17 an hour, and the owner earns $90 an hour. Which measure gives the best picture of what a typical worker there earns?', ['the median, because the owner\'s pay is far from the others', 'the mean, because it uses everyone\'s pay', 'the range, because it uses the highest pay', 'the mean, because the owner\'s pay is far from the others'],
  'The owner\'s $90 is an outlier.\nIt pulls the mean well above what the other four earn.\nThe median is the middle value, so it stays between $15 and $17.\nWhy not the range? The range tells how spread out the pay is, not what is typical.');
M(B, 2, 'Two buses go to the same mall. The wait for each bus has a mean of 8 minutes. The range is 2 minutes for the Green bus and 15 minutes for the Red bus. What do the ranges show?', ['The wait for the Green bus is more predictable.', 'The wait for the Red bus is more predictable.', 'The Green bus is always faster than the Red bus.', 'Both waits are equally predictable, because the means are equal.'],
  'The means are equal, so look at the spread.\nA range of 2 minutes means the Green waits are all close together.\nA range of 15 minutes means the Red waits change a lot.\nWhy can the means match but the buses differ? The mean shows the center, not how far the values spread.');
E(A, 2, 'A weather station recorded this much rain, in inches, over five weeks: 2, 4, 4, 5, 10. How much greater is the mean than the median?', 1, 'inch',
  'Mean: 2 + 4 + 4 + 5 + 10 = 25, and 25 ÷ 5 = 5.\nMedian: the middle of the five values in order is 4.\n5 − 4 = 1 inch.\nWhy is the mean greater? The rainy week with 10 inches pulls it up.');
M(A, 3, 'The heights of five gymnasts, in inches, are 60, 61, 62, 63 and 64. Which measure of center describes the group well?', ['Either one, because the mean and the median are both 62.', 'Only the median, because there is an outlier.', 'Only the mean, because the median is much smaller.', 'Neither one, because the heights are all different.'],
  'Mean: 60 + 61 + 62 + 63 + 64 = 310, and 310 ÷ 5 = 62.\nMedian: the middle value is 62.\nThere is no outlier, and the two measures match, so either one works.\nWhy check for an outlier? That is when the mean and the median give different pictures.');
E(A, 3, 'A skater\'s first four scores were 8, 9, 9 and 10. Her fifth score was 4. What is the mean of all five scores?', 8, 'points',
  'Add all five: 8 + 9 + 9 + 10 + 4 = 40.\nDivide by 5: 40 ÷ 5 = 8.\nWhy did the mean drop from 9 to 8? One low score pulls the mean down, but the median is still 9.');
M(B, 3, 'The heights of the players on two volleyball teams were compared. Team A has a median of 70 inches, and Team B has a median of 74 inches. Both teams have an interquartile range of 4 inches. Which statement fits the data?', ['Players on Team B are typically 4 inches taller, and the heights on both teams are spread about the same.', 'Every player on Team B is taller than every player on Team A.', 'Team B\'s heights are more spread out, because its median is greater.', 'The teams have the same typical height, because both interquartile ranges are 4 inches.'],
  'Compare the centers: 74 − 70 = 4 inches, so Team B is typically taller.\nCompare the spreads: both interquartile ranges are 4 inches, so they are about the same.\nWhy is "every player" wrong? A median only tells about the middle, so some players on Team A may be taller than some on Team B.');
E(B, 3, 'A gardener counted the tomatoes on 7 plants: 3, 5, 6, 8, 9, 11, 14. What is the interquartile range?', 6, 'tomatoes',
  'The median is the 4th value, 8.\nLower half: 3, 5, 6. Its middle is 5.\nUpper half: 9, 11, 14. Its middle is 11.\nInterquartile range: 11 − 5 = 6.\nWhy leave out the ends? The interquartile range shows the spread of the middle half of the data.');
M(A, 3, 'An ad says, "The average price of our toys is $50!" The five toys cost $10, $12, $13, $15 and $200. Why could this ad mislead a shopper?', ['One very high price pulls up the mean, but the median price is only $13.', 'The mean was worked out wrong, because it should be $13.', 'The median price is $50, so most toys cost more than $50.', 'The ad should have used the range, which is $50.'],
  'Mean: 10 + 12 + 13 + 15 + 200 = 250, and 250 ÷ 5 = 50. The ad\'s number is correct.\nMedian: the middle price is $13.\nFour of the five toys cost $15 or less, so $50 is not a typical price.\nWhy does it matter which measure is used? With an outlier, the mean can be true and still give the wrong picture.');
}

/* ---------- Grade 7: samples and predictions ---------- */
{ const { M, E } = set('7', 'fs7p', 'dp'), S = 'MA.7.DP.1.3';
E(S, 2, 'A jar holds 800 jelly beans that have been mixed well. Theo scoops out 50 without looking, and 14 of them are red. About how many red jelly beans are in the whole jar?', 224, 'jelly beans',
  'Red part of the scoop: 14/50 = 0.28.\nUse the same part of the jar: 0.28 × 800 = 224.\nWhy does it matter that the jar was mixed? A mixed jar gives a random sample, so the scoop should look like the whole jar.');
E(S, 3, 'Two students asked random people in a town of 1,200 if they own a dog. In the first group, 12 of 30 people said yes. In the second group, 18 of 50 said yes. Put the two groups together to predict how many people in the town own a dog.', 450, 'people',
  'Step 1: put the samples together: 12 + 18 = 30 yes out of 30 + 50 = 80 people.\nStep 2: 30/80 = 0.375.\nStep 3: 0.375 × 1,200 = 450 people.\nWhy combine them? A larger random sample usually gives a better prediction.');
E(S, 3, 'Scientists put tags on 30 turtles in a lake. A month later they catch 40 turtles at random and see that 6 of them have tags. About how many turtles live in the lake?', 200, 'turtles',
  'In the sample, 6 out of 40 have tags: 6/40 = 0.15.\nSo about 0.15 of all the turtles have tags, and that is 30 turtles.\n30 ÷ 0.15 = 200 turtles.\nWhy divide? You know the part (30) and the fraction, and you need the whole.');
E(S, 3, 'A city asks 120 randomly chosen voters about a plan for a new pool. 66 say yes and the rest say no. If all 3,000 voters vote the same way, how many more yes votes than no votes will there be?', 300, 'votes',
  'Step 1: no answers in the sample: 120 − 66 = 54.\nStep 2: the difference in the sample: 66 − 54 = 12 out of 120, which is 12/120 = 0.1.\nStep 3: 0.1 × 3,000 = 300 votes.\nCheck: 1,650 yes and 1,350 no. The difference is 300.\nWhy can you use the difference? Every part of the sample grows by the same factor.');
E(S, 2, 'Jo\'s playlist has 350 songs. She plays 25 of them on shuffle, and 7 are jazz. Based on this, about how many songs on the playlist are jazz?', 98, 'songs',
  'The playlist is 350 ÷ 25 = 14 times as big as the sample.\n14 × 7 = 98 songs.\nWhy does shuffle help? It picks songs at random, so the sample is fair.');
M(S, 3, 'A farmer tests 200 seeds chosen at random, and 184 of them sprout. She needs about 4,600 plants. About how many seeds should she plant?', ['5,000', '4,600', '4,232', '4,784'],
  'Part that sprouts: 184/200 = 0.92.\n0.92 × seeds = 4,600, so seeds = 4,600 ÷ 0.92 = 5,000.\nWhy more seeds than plants? Some seeds will not sprout, so she must plant extra. 4,232 is what she would get from planting 4,600.');
E(S, 2, 'A camera at a bird feeder took pictures of 60 visits at random times. Cardinals made 15 of the visits, finches made 27, and sparrows made the rest. If the feeder gets 500 visits in a week, about how many are by sparrows?', 150, 'visits',
  'Step 1: sparrow visits in the sample: 60 − 15 − 27 = 18.\nStep 2: 18/60 = 0.3.\nStep 3: 0.3 × 500 = 150 visits.\nWhy subtract first? The sparrow count was not given, only that they made the rest of the visits.');
}

/* ---------- Reading: word parts (kindergarten) and syllables (grade 1) ---------- */
const word = (bank, pre, code, cc) => { let n = 0; return (diff, stem, choices, why) => BANK[bank].items.push({ id: `${pre}-${String(++n).padStart(3, '0')}`, cat: 'pa', type: 'mc', diff, align: { 'FL-BEST': code, CCSS: cc }, stem, choices, answer: 0, why }); };
{ const Q = word('RK', 'fsK', 'ELA.K.F.1.2', 'RF.K.2');
Q(1, 'Say each word slowly. Which word has just one clap?', ['sock', 'monkey', 'pencil', 'banana'], 'Say each word and clap for every part.\nSock has 1 clap. Mon-key has 2. Pen-cil has 2. Ba-nan-a has 3.\nWhy sock? You say it all at once, with one part.');
Q(2, 'Which animal name has three parts when you clap it?', ['elephant', 'zebra', 'pig', 'lion'], 'Clap each name.\nEl-e-phant has 3 claps. Ze-bra has 2. Li-on has 2. Pig has 1.\nWhy clap? Each clap is one word part, so your hands help you count.');
Q(1, 'Listen: p ... ig. Put the sounds together. What farm animal is it?', ['pig', 'wig', 'pin', 'dog'], 'Say the first sound: p.\nSay the rest: ig.\nPut them close together: p-ig, pig.\nWhy not wig? Wig starts with w, not p.');
Q(1, 'What two little words go together to make the big word cupcake?', ['cup and cake', 'cup and cape', 'cap and cake', 'cub and lake'], 'Say cupcake slowly: cup ... cake.\nYou hear two little words: cup and cake.\nWhy? Cupcake is made by putting two words together.');
Q(2, 'It is lunch time! Which food word has the most parts?', ['watermelon', 'apple', 'soup', 'carrot'], 'Clap each food word.\nWa-ter-mel-on has 4 claps. Ap-ple has 2. Car-rot has 2. Soup has 1.\nWhy is watermelon the answer? 4 is more than 2 and 1.');
Q(3, 'Which two words have the same number of claps?', ['puppy and kitten', 'puppy and dog', 'cat and kitten', 'fish and tiger'], 'Clap both words in each pair.\nPup-py has 2 and kit-ten has 2. They match.\nIn the other pairs, one word has 1 clap and the other has 2.\nWhy count both? The same number means the claps match.');
Q(2, 'A robot talks slowly. It says: hel ... i ... cop ... ter. Put the parts together. What does the robot see?', ['helicopter', 'hamburger', 'happy', 'computer'], 'Say the parts in order: hel, i, cop, ter.\nNow say them faster: helicopter.\nWhy keep the order? The parts only make the word when they stay in the same order.');
Q(3, 'Lily cuts the word monkey into its two parts. Which one is right?', ['mon ... key', 'm ... onkey', 'monk ... e ... y', 'mo ... n ... key'], 'Clap the word: mon, key.\nThere are 2 claps, so there are 2 parts.\nThe parts are mon and key.\nWhy not m ... onkey? The letter m is only one sound, not a whole clap.');
Q(2, 'Put sn and ake together to name me. I am long and I can hiss. What am I?', ['snake', 'cake', 'snack', 'snail'], 'Put sn and ake together: snake.\nA snake is long and it can hiss.\nWhy not snail? Snail starts with sn, but it does not end with ake.');
Q(2, 'Ben claps two times to say the name of his pet. Which pet could it be?', ['hamster', 'frog', 'butterfly', 'cat'], 'Clap each pet name.\nHam-ster has 2 claps. Frog has 1. Cat has 1. But-ter-fly has 3.\nWhy hamster? It is the only one with two claps.');
Q(1, 'Put rain and bow together. Which word do you make?', ['rainbow', 'raincoat', 'elbow', 'bowl'], 'Say rain. Say bow. Now say them together: rainbow.\nWhy not raincoat? It has rain in it, but the second part is coat.');
}
{ const Q = word('R1', 'fsR1', 'ELA.1.F.1.2', 'RF.1.2');
Q(1, 'Which word has the same number of syllables as the word rabbit?', ['pencil', 'cat', 'banana', 'school'], 'Clap rabbit: rab-bit. That is 2 syllables.\nPen-cil has 2. Cat has 1. School has 1. Ba-nan-a has 3.\nWhy pencil? It is the only choice with 2 syllables.');
Q(2, 'Which word has more syllables than the word table?', ['computer', 'chair', 'pillow', 'lamp'], 'Ta-ble has 2 syllables.\nCom-pu-ter has 3. Pil-low has 2. Chair and lamp have 1 each.\nWhy not pillow? It has the same number, not more.');
Q(2, 'Ben taps one time for each syllable in the name of his new puppy. He taps three times. Which name did he pick?', ['Coconut', 'Max', 'Daisy', 'Spot'], 'Tap each name.\nCo-co-nut has 3 taps. Dai-sy has 2. Max and Spot have 1 each.\nWhy Coconut? It is the only name with 3 syllables.');
Q(2, 'Look at this list: sun, tiger, grape, desk. Which word does not fit because it has two syllables?', ['tiger', 'sun', 'grape', 'desk'], 'Clap each word.\nSun, grape and desk have 1 clap each. Ti-ger has 2.\nWhy is grape only 1? The e at the end is silent, so you hear one vowel sound.');
Q(2, 'These parts are mixed up: ter, but, fly. Put them in order. What insect do they make?', ['butterfly', 'flybutter', 'dragonfly', 'butfly'], 'Try the parts in order: but, ter, fly.\nSay them together: butterfly.\nWhy not dragonfly? It ends with fly, but it does not have but and ter.');
Q(3, 'Which one shows the word picnic divided into syllables the right way?', ['pic-nic', 'p-icnic', 'picn-ic', 'pi-cnic'], 'Say it slowly: pic, nic.\nSplit the word between the two consonants in the middle, c and n.\nWhy? Each syllable then has its own vowel, and the parts are easy to say.');
Q(2, 'The word sunflower has three syllables. Take away the first one. What word is left?', ['flower', 'sun', 'flow', 'shower'], 'Clap sunflower: sun-flow-er. The first syllable is sun.\nTake away sun. Flower is left.\nWhy not sun? Sun is the syllable you took away.');
Q(3, 'Every syllable has one vowel sound. How many vowel sounds do you hear in the word robot?', ['2', '1', '3', '5'], 'Clap the word: ro-bot. That is 2 syllables.\nYou hear a long o in ro and a short o in bot.\nWhy does this match the claps? Each syllable has exactly one vowel sound.');
Q(3, 'Which word names something you can ride and has three syllables?', ['bicycle', 'bus', 'scooter', 'potato'], 'Clap the words.\nBi-cy-cle has 3. Bus has 1. Scoot-er has 2. Po-ta-to has 3, but you cannot ride it.\nWhy check two things? The answer must be something to ride AND have 3 syllables.');
Q(3, 'Leah says, "My puppy ran." How many syllables are in her whole sentence?', ['4', '3', '5', '2'], 'Clap the whole sentence: My, pup-py, ran.\n1 + 2 + 1 = 4 syllables.\nWhy not 3? There are 3 words, but puppy has 2 syllables.');
}
}
