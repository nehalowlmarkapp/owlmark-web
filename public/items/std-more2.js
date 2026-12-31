/* More questions for the thinnest math topics that only some states teach (2026-12-30): each of these topics had 14 to 24 questions. The
   topics themselves, their states and their sources are in std-more.js and std-borrow.js. All questions are Owlmark's own.
   Loaded after std-borrow.js and before std-own.js. */
{
const BK = window.OWL_BANK, TP = window.OWL_TOPICS;
const more = (g, id, pre) => {
  const t = TP[g].find(x => x.id === id), B = BK[g]; if (!t) throw new Error(`std-more2.js: grade ${g} has no topic ${id}`);
  const code = t.codes.find(c => c.startsWith('OWN.')) || t.codes[0], old = B.items.find(it => it.align && it.align['FL-BEST'] === code); let n = 0;
  if (!old) throw new Error(`std-more2.js: no older question in ${g}.${id}`);
  const put = o => B.items.push({ id: `${pre}-${String(++n).padStart(3, '0')}`, cat: old.cat, align: { 'FL-BEST': code }, practice: true, ...o });
  const spread = ch => { const c = ch.map(String); if (B.shuffle) return [c, 0]; const r = c.shift(), a = n % (c.length + 1); c.splice(a, 0, r); return [c, a]; };
  return { mc: (diff, stem, ch, why, x = {}) => { const [choices, answer] = spread(ch); put({ type: 'mc', diff, stem, choices, answer, why, ...x }); },
    en: (diff, stem, answer, unit, why, x = {}) => put({ type: 'entry', diff, stem, answer, unit, why, ...x }),
    mu: (diff, stem, choices, answer, why, x = {}) => put({ type: 'multi', diff, stem, choices, answer, why, ...x }),
    two: (diff, setup, a, b, why, x = {}) => put({ type: 'ebsr', points: 2, diff, stem: setup + ' This question has two parts. Answer Part A, then Part B.', parts: [a, b].map(([stem, ch], j) => { const c = ch.slice(1), at = (n + j + 1) % ch.length; c.splice(at, 0, ch[0]); return { type: 'mc', stem, choices: c.map(String), answer: at, fixed: true }; }), why, ...x }),
    tbl: (h, rows) => ({ fig: { k: 'tbl', h, rows } }) };
};

/* ---------- grade 3: two-digit numbers times one digit (Texas, Oklahoma, Minnesota) ---------- */
{ const { mc, en, mu, two, tbl } = more('3', 'two', 'm3w');
mc(3, 'A theater has 4 rows with 28 seats in each row. On Friday, 15 seats were empty. How many seats were full?', ['97', '112', '127', '43'],
  'Step 1: Find how many seats there are in all before you take away the empty ones.\nStep 2: 4 × 20 = 80 and 4 × 8 = 32. 80 + 32 = 112 seats.\nStep 3: 112 − 15 = 97.\nStep 4: 97 seats were full.\nWhy not 112? That is all of the seats, and 15 of them were empty.');
en(3, 'Ms. Ito buys 3 boxes of crayons with 64 crayons each and 2 boxes with 24 crayons each. How many crayons does she buy?', 240, 'crayons',
  'Step 1: The boxes have two sizes. Work out each size on its own.\nStep 2: 3 × 64: 3 × 60 = 180 and 3 × 4 = 12. That is 192.\nStep 3: 2 × 24 = 48.\nStep 4: 192 + 48 = 240 crayons.\nWhy not add 3 + 2 boxes first? The boxes do not hold the same number of crayons.');
mc(3, 'Kai says 6 × 37 = 1842. He wrote 6 × 3 = 18 and 6 × 7 = 42 next to each other. What is the right product?', ['222', '1842', '60', '182'],
  'Step 1: The 3 in 37 stands for 3 tens. What is 6 × 30?\nStep 2: 6 × 30 = 180, and 6 × 7 = 42.\nStep 3: Add the two parts: 180 + 42 = 222.\nStep 4: The right product is 222.\nHow can you see that 1842 is too big? 6 × 40 is only 240.');
mc(3, 'Which product is greater than 300?', ['7 × 46', '6 × 48', '5 × 59', '4 × 72'],
  'Step 1: Find each product by splitting the two-digit number into tens and ones.\nStep 2: 7 × 46: 280 + 42 = 322.\nStep 3: 6 × 48 = 288. 5 × 59 = 295. 4 × 72 = 288.\nStep 4: Only 7 × 46 is greater than 300.\nWhy not choose the biggest two-digit number? The other factor matters just as much.');
en(4, 'A number times 8 is 272. What is the number?', 34, '',
  'Step 1: Think of tens first. How many tens times 8 come close to 272?\nStep 2: 8 × 30 = 240. That leaves 272 − 240 = 32.\nStep 3: 8 × 4 = 32.\nStep 4: 30 + 4 = 34, so the number is 34.\nHow can you check? 8 × 34 = 240 + 32 = 272.');
two(3, 'A bakery makes 45 rolls in each tray. It bakes 6 trays in the morning and 3 trays in the afternoon.',
  ['How many rolls does it bake in all?', ['405', '270', '360', '54']], ['How many more rolls does it bake in the morning than in the afternoon?', ['135', '270', '45', '3']],
  'Step 1: All trays hold 45 rolls, so you can count trays first.\nStep 2: Part A: 6 + 3 = 9 trays. 9 × 45: 360 + 45 = 405 rolls.\nStep 3: Part B: 6 − 3 = 3 more trays in the morning.\nStep 4: 3 × 45 = 120 + 15 = 135 more rolls.\nWhy does this work? The same number of rolls is on every tray.');
mc(2, 'Which shows a correct way to find 5 × 83?', ['5 × 80 + 5 × 3', '5 × 8 + 5 × 3', '5 × 80 + 3', '50 × 80 + 5 × 3'],
  'Step 1: Split 83 into tens and ones, and then ask how many groups of each part there are.\nStep 2: 83 = 80 + 3.\nStep 3: 5 groups of 83 are 5 groups of 80 and 5 groups of 3.\nStep 4: So 5 × 80 + 5 × 3 is correct. It is 400 + 15 = 415.\nWhy not 5 × 80 + 3? Then 4 of the 5 groups lose their 3.');
mu(3, 'Which TWO have the same product as 6 × 24?', ['3 × 48', '4 × 28', '9 × 16', '5 × 25', '8 × 14'], [0, 2],
  'Step 1: Find 6 × 24 first. Then find the other products.\nStep 2: 6 × 24 = 120 + 24 = 144.\nStep 3: 3 × 48 = 120 + 24 = 144, and 9 × 16 = 90 + 54 = 144.\nStep 4: 4 × 28 = 112, 5 × 25 = 125 and 8 × 14 = 112. So 3 × 48 and 9 × 16 are the two.\nWhy does 3 × 48 match? Half as many groups that are twice as big give the same total.');
en(3, 'A school has 9 classes with 26 students each. Buses take all of the students to the zoo. Five buses can hold 48 students each. How many seats are empty?', 6, 'seats',
  'Step 1: Find the number of students and the number of seats. Then compare them.\nStep 2: Students: 9 × 26 = 180 + 54 = 234.\nStep 3: Seats: 5 × 48 = 200 + 40 = 240.\nStep 4: 240 − 234 = 6 seats are empty.\nWhy two products? The classes and the buses are different kinds of groups.');
mc(3, 'The table shows how many stickers are in each pack. Zoe wants at least 200 stickers. Which choice gives her enough?', ['4 star packs', '5 heart packs', '6 moon packs', '3 star packs and 1 moon pack'],
  'Step 1: Find the number of stickers for each choice and compare it with 200.\nStep 2: 4 star packs: 4 × 52 = 208. That is enough.\nStep 3: 5 heart packs: 5 × 38 = 190. 6 moon packs: 6 × 29 = 174.\nStep 4: 3 × 52 + 29 = 156 + 29 = 185. So only 4 star packs are enough.\nWhat does "at least 200" mean? 200 or more.', tbl(['Pack', 'Stickers'], [['star', '52'], ['heart', '38'], ['moon', '29']]));
mc(4, 'The digits 2, 5 and 7 are used one time each to make a two-digit number times a one-digit number. Which way makes the greatest product?', ['52 × 7', '72 × 5', '75 × 2', '57 × 2'],
  'Step 1: Work out each product. Do not guess from the biggest two-digit number.\nStep 2: 52 × 7 = 350 + 14 = 364.\nStep 3: 72 × 5 = 350 + 10 = 360. 75 × 2 = 150. 57 × 2 = 114.\nStep 4: 364 is the greatest, so 52 × 7 is the best way.\nWhy does it beat 72 × 5? The tens part is 350 both times. The ones part is 14 for one and 10 for the other.');
en(3, 'Eli reads 35 pages each day for 7 days. His book has 300 pages. How many pages are left?', 55, 'pages',
  'Step 1: First find how many pages he has read. Then compare with the whole book.\nStep 2: 7 × 35: 7 × 30 = 210 and 7 × 5 = 35. That is 245 pages.\nStep 3: 300 − 245 = 55.\nStep 4: 55 pages are left.\nWhy is 245 not the answer? It tells how many pages he has read already.');
}

/* ---------- grade 3: polygons and solid shapes (Texas, Virginia, Oklahoma, Minnesota) ---------- */
{ const { mc, en, mu, two, tbl } = more('3', 'poly', 'm3t');
en(2, 'Ana makes one pentagon and two hexagons with straws. Each side is one straw. How many straws does she use?', 17, 'straws',
  'Step 1: The name of each shape tells how many sides it has.\nStep 2: A pentagon has 5 sides. A hexagon has 6 sides.\nStep 3: Two hexagons need 6 + 6 = 12 straws.\nStep 4: 5 + 12 = 17 straws.\nWhy count sides and not corners? A straw is a side. The corners are where the straws meet.');
mc(3, 'Raj has a paper hexagon. He makes one straight cut from one corner to the corner straight across. Which two shapes does he get?', ['2 quadrilaterals', '2 triangles', '2 pentagons', '1 triangle and 1 pentagon'],
  'Step 1: Sketch a hexagon and draw the cut. Then count the sides of each half.\nStep 2: A hexagon has 6 sides. The cut leaves 3 of them on each half.\nStep 3: The cut is a new side for both halves. 3 + 1 = 4 sides.\nStep 4: A shape with 4 sides is a quadrilateral, so he gets 2 quadrilaterals.\nWhy is the cut counted two times? Each half has its own edge along the cut.');
mc(2, 'Which solid has exactly 1 flat face and 1 point?', ['a cone', 'a cylinder', 'a sphere', 'a square pyramid'],
  'Step 1: Picture each solid standing on a table. Look for a point at the top.\nStep 2: A cylinder has 2 flat faces and no point. A sphere has no flat face.\nStep 3: A square pyramid has a point, but it has 5 flat faces.\nStep 4: A cone has one flat circle and one point.\nWhere have you seen one? A party hat has this shape.');
two(3, 'Look at a box in the shape of a rectangular prism.', ['How many faces does it have?', ['6', '4', '8', '12']], ['Ben paints the top and all of the sides, but not the bottom. How many faces does he paint?', ['5', '4', '6', '3']],
  'Step 1: Count the faces in groups: top and bottom first, and then the faces around the side.\nStep 2: Part A: the top, the bottom and 4 around the side make 6 faces.\nStep 3: Part B: he leaves out only the bottom.\nStep 4: 6 − 1 = 5 faces are painted.\nWhy not 4? The top is painted, too.');
mc(3, 'Two solids have the same number of vertices. Which two are they?', ['a cube and a rectangular prism', 'a cube and a square pyramid', 'a triangular prism and a square pyramid', 'a cone and a triangular prism'],
  'Step 1: A vertex is a corner where edges meet. Count the corners of each solid.\nStep 2: A cube has 8, and a rectangular prism has 8.\nStep 3: A square pyramid has 5, and a triangular prism has 6. A cone has 1 point.\nStep 4: So the cube and the rectangular prism have the same number.\nWhy are they alike? A cube is a special rectangular prism. All of its faces are squares.');
mu(3, 'Which TWO shapes are polygons?', ['a closed shape with 5 straight sides', 'a circle', 'a shape with 3 straight sides that is not closed', 'a rectangle', 'a heart'], [0, 3],
  'Step 1: A polygon must pass two tests: it is closed, and all of its sides are straight.\nStep 2: A closed shape with 5 straight sides passes both tests. So does a rectangle.\nStep 3: A circle and a heart have curved lines.\nStep 4: The shape that is not closed has a gap. So the closed shape with 5 straight sides and the rectangle are polygons.\nWhy must it be closed? A polygon has an inside, and an open shape does not.');
en(3, 'Tia makes a triangular prism with toothpicks for the edges. How many toothpicks does she need?', 9, 'toothpicks',
  'Step 1: Count the edges in three groups: the front triangle, the back triangle and the edges that join them.\nStep 2: The front triangle has 3 edges, and the back triangle has 3 edges.\nStep 3: 3 more edges join the corners of the two triangles.\nStep 4: 3 + 3 + 3 = 9 toothpicks.\nWhy 3 edges in the middle? Each corner in front is joined to one corner in back.');
mc(3, 'The table shows how many of each shape are in a box. How many sides do all of the shapes have together?', ['30', '7', '24', '16'],
  'Step 1: Find the number of sides of one shape in each row. Then multiply by how many there are.\nStep 2: 4 triangles: 4 × 3 = 12 sides. 2 pentagons: 2 × 5 = 10 sides.\nStep 3: 1 octagon has 8 sides.\nStep 4: 12 + 10 + 8 = 30 sides.\nWhy not 7? That is the number of shapes, not of sides.', tbl(['Shape', 'How many'], [['triangle', '4'], ['pentagon', '2'], ['octagon', '1']]));
mc(3, 'Sam looks at a solid from the top and sees a circle. He looks at it from the side and sees a rectangle. What is the solid?', ['a cylinder', 'a sphere', 'a cone', 'a rectangular prism'],
  'Step 1: Test each solid with both views. It must match both of them.\nStep 2: A sphere looks like a circle from every side. A rectangular prism never looks like a circle.\nStep 3: A cone looks like a triangle from the side.\nStep 4: A cylinder looks like a circle from the top and like a rectangle from the side.\nWhat can you try at home? Look at a can from above and then from the side.');
mc(4, 'Lee puts 2 cubes of the same size together, face to face. How many faces does the new solid have?', ['6', '12', '10', '8'],
  'Step 1: Put two number cubes together, or draw them. Look only at the outside.\nStep 2: The two faces that touch are hidden now.\nStep 3: The two tops make one long flat face. The same is true for the fronts, the backs and the bottoms.\nStep 4: With the two ends, that makes 4 + 2 = 6 faces. The new solid is a rectangular prism.\nWhy not 10? 10 small squares are on the outside, but some of them join into one face.');
}

/* ---------- grade 3: money ---------- */
{ const { mc, en, mu, two, tbl } = more('3', 'coins', 'm3d');
mc(3, 'Gus has 3 quarters and 4 nickels. He wants to buy two bouncy balls for 45¢ each. How much money will he have left?', ['5¢', '50¢', '15¢', '45¢'],
  'Step 1: Find how much money he has, and find what two balls cost.\nStep 2: 3 quarters are 75¢, and 4 nickels are 20¢. That is 95¢.\nStep 3: Two balls cost 45¢ + 45¢ = 90¢.\nStep 4: 95 − 90 = 5, so he will have 5¢ left.\nWhy not 50¢? That is what is left if he buys only one ball.');
en(3, 'A bag of apples costs $3.15. Mom pays with a $5 bill. How many quarters are in her change if she gets 1 dollar bill, 1 dime and the rest in quarters?', 3, 'quarters',
  'Step 1: Find the change first. Then take away the dollar bill and the dime.\nStep 2: $5.00 − $3.15 = $1.85.\nStep 3: $1.85 − $1.00 = 85¢, and 85¢ − 10¢ = 75¢.\nStep 4: 75¢ is 3 quarters.\nHow can you check? $1.00 + 10¢ + 75¢ = $1.85, and $3.15 + $1.85 = $5.00.');
mc(2, 'Which amount is the greatest?', ['7 quarters', '1 dollar bill and 6 dimes', '30 nickels', '165 pennies'],
  'Step 1: Change every amount to cents.\nStep 2: 7 quarters: 4 quarters are 100¢, and 3 more are 75¢. That is 175¢.\nStep 3: 1 dollar and 6 dimes are 160¢. 30 nickels are 150¢. 165 pennies are 165¢.\nStep 4: 175¢ is the most, so 7 quarters is the greatest.\nWhy change to cents? You can only compare amounts that are in the same unit.');
two(3, 'Ivy sells lemonade for 35¢ a cup. She sells 4 cups.', ['How much money does she take in?', ['$1.40', '$1.20', '$0.39', '$1.45']], ['She had 60¢ before she started. How much does she have now?', ['$2.00', '$1.40', '$0.80', '$1.80']],
  'Step 1: Four cups are four equal groups of 35¢.\nStep 2: Part A: 4 × 30 = 120 and 4 × 5 = 20. That is 140¢, or $1.40.\nStep 3: Part B: Add what she had before: 140¢ + 60¢ = 200¢.\nStep 4: 200¢ is $2.00.\nWhy write 140¢ as $1.40? 100 cents make one dollar, and 40 cents are left.');
mu(3, 'A snack costs 55¢. Which TWO groups of coins are enough to pay for it?', ['2 quarters and 1 nickel', '5 dimes and 4 pennies', '1 quarter and 3 dimes', '1 quarter and 5 nickels', '4 dimes and 2 nickels'], [0, 2],
  'Step 1: Find the value of each group and compare it with 55¢.\nStep 2: 2 quarters and 1 nickel are 55¢. 1 quarter and 3 dimes are 55¢, too.\nStep 3: 5 dimes and 4 pennies are 54¢. 1 quarter and 5 nickels are 50¢. 4 dimes and 2 nickels are 50¢.\nStep 4: So 2 quarters and 1 nickel, and 1 quarter and 3 dimes, are enough.\nWhy is 54¢ not enough? Even 1¢ too little does not pay the price.');
en(4, 'Kit has 9 coins. They are all dimes and nickels, and they are worth 65¢. How many dimes does Kit have?', 4, 'dimes',
  'Step 1: Start with 9 nickels and see how far you are from 65¢.\nStep 2: 9 nickels are 45¢. That is 20¢ too little.\nStep 3: Each time you change a nickel into a dime, you get 5¢ more. 20 ÷ 5 = 4 changes.\nStep 4: Kit has 4 dimes and 5 nickels.\nCheck it: 40¢ + 25¢ = 65¢, and 4 + 5 = 9 coins.');
mc(3, 'The table shows what Bo saved. He wants to buy a kite for $4.00. How much more does he need?', ['$0.55', '$3.45', '$0.65', '$1.55'],
  'Step 1: Add all of the money in the table first.\nStep 2: Monday 5 quarters are $1.25. Tuesday is $1.00. Wednesday 12 dimes are $1.20.\nStep 3: $1.25 + $1.00 + $1.20 = $3.45.\nStep 4: $4.00 − $3.45 = $0.55, so he needs $0.55 more.\nWhy not $3.45? That is what he has already.', tbl(['Day', 'Saved'], [['Monday', '5 quarters'], ['Tuesday', '1 dollar bill'], ['Wednesday', '12 dimes']]));
mc(3, 'Una paid for a card with 1 dollar bill and got 2 dimes and 3 pennies back. Then she bought a stamp for 73¢. How much did she spend on both?', ['$1.50', '$0.96', '$1.73', '$1.46'],
  'Step 1: Find the price of the card from the change she got.\nStep 2: The change is 23¢. 100¢ − 23¢ = 77¢ for the card.\nStep 3: 77¢ + 73¢ = 150¢.\nStep 4: She spent $1.50 on both.\nWhy not $1.73? The card did not cost a whole dollar. She got some of it back.');
}

/* ---------- grade 4: greatest common factor (Virginia) ---------- */
{ const { mc, en, mu, two } = more('4', 'gcf', 'm4g');
en(2, 'What is the greatest common factor of 24 and 36?', 12, '',
  'Step 1: List the factors of the smaller number. Then test them, from the greatest down, in the other number.\nStep 2: Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.\nStep 3: 24 does not go into 36 evenly. 12 does: 36 ÷ 12 = 3.\nStep 4: The greatest common factor is 12.\nWhy not 6? 6 is a common factor, but it is not the greatest one.');
mc(3, 'A coach has 18 bats and 30 balls. The coach makes equal bags with nothing left over. What is the greatest number of bags the coach can make?', ['6', '3', '9', '2'],
  'Step 1: The number of bags must go evenly into both 18 and 30.\nStep 2: Factors of 18: 1, 2, 3, 6, 9, 18.\nStep 3: Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30.\nStep 4: The greatest number in both lists is 6, so the coach can make 6 bags.\nWhat is in each bag? 3 bats and 5 balls.');
mc(3, 'Two numbers have a greatest common factor of 7. Which could be the two numbers?', ['21 and 28', '14 and 28', '7 and 15', '21 and 42'],
  'Step 1: Both numbers must have 7 as a factor, and no greater number may go into both.\nStep 2: 21 = 7 × 3 and 28 = 7 × 4. 3 and 4 share no factor except 1.\nStep 3: 14 and 28 share 14. 21 and 42 share 21. 15 does not have 7 as a factor.\nStep 4: So the numbers could be 21 and 28.\nWhy is it not enough that 7 goes into both? It has to be the greatest one.');
mu(3, 'Which TWO numbers are common factors of 40 and 60?', ['10', '8', '20', '30', '12'], [0, 2],
  'Step 1: A common factor goes evenly into both numbers. Test each choice two times.\nStep 2: 40 ÷ 10 = 4 and 60 ÷ 10 = 6. 40 ÷ 20 = 2 and 60 ÷ 20 = 3.\nStep 3: 8 goes into 40 but not into 60. 30 and 12 go into 60 but not into 40.\nStep 4: The common factors in the list are 10 and 20.\nWhich one is the greatest common factor? It is 20.');
two(3, 'Mr. Cole has a ribbon that is 32 inches long and one that is 48 inches long. He cuts both into pieces that are all the same length, as long as possible, with nothing left over.',
  ['How long is each piece?', ['16 inches', '8 inches', '4 inches', '24 inches']], ['How many pieces does he get in all?', ['5', '10', '2', '3']],
  'Step 1: The length of a piece must go evenly into 32 and into 48. He wants the longest one.\nStep 2: Part A: Factors of 32: 1, 2, 4, 8, 16, 32. 32 does not go into 48, but 16 does.\nStep 3: Each piece is 16 inches long.\nStep 4: Part B: 32 ÷ 16 = 2 and 48 ÷ 16 = 3. 2 + 3 = 5 pieces.\nWhy not 8 inches? 8 works, but the pieces would not be as long as possible.');
mc(2, 'Which pair of numbers has 1 as its greatest common factor?', ['9 and 16', '9 and 15', '10 and 16', '14 and 21'],
  'Step 1: Look for a number greater than 1 that goes into both numbers of a pair.\nStep 2: 9 and 15 share 3. 10 and 16 share 2. 14 and 21 share 7.\nStep 3: Factors of 9: 1, 3, 9. Factors of 16: 1, 2, 4, 8, 16.\nStep 4: Only 1 is in both lists, so the pair is 9 and 16.\nAre 9 and 16 prime? No. Two numbers can share only 1 even if neither is prime.');
en(3, 'What is the greatest number that goes evenly into 12, 20 and 28?', 4, '',
  'Step 1: Start with the factors of the smallest number, and test them in the other two.\nStep 2: Factors of 12, from the greatest: 12, 6, 4, 3, 2, 1.\nStep 3: 12, 6 and 3 do not go into 20. 4 does: 20 ÷ 4 = 5.\nStep 4: 4 goes into 28, too: 28 ÷ 4 = 7. So the number is 4.\nWhy begin with the smallest number? No factor can be greater than 12.');
mc(3, 'Pia says, "The greatest common factor of 15 and 45 is 5, because both end in 5." Which is true?', ['It is 15, because 15 goes evenly into 45.', 'She is right, because 5 goes evenly into both.', 'It is 3, because 3 is less than 5.', 'It is 45, because 45 is the greater number.'],
  'Step 1: Test the smaller number itself. Does it go into the other number?\nStep 2: 45 ÷ 15 = 3, so 15 goes evenly into 45.\nStep 3: 15 goes into itself, too. No factor of 15 is greater than 15.\nStep 4: So it is 15, because 15 goes evenly into 45.\nWhat did Pia find? She found a common factor, 5, but not the greatest one.');
}

/* ---------- grade 5: surface area of boxes (Minnesota) ---------- */
{ const { mc, en, mu, two, tbl } = more('5', 'sa', 'm5a');
en(2, 'A cube has edges that are 6 centimeters long. What is its surface area?', 216, 'square centimeters',
  'Step 1: Surface area is the area of all the faces together. How many faces does a cube have, and what shape are they?\nStep 2: One face: 6 × 6 = 36 square centimeters.\nStep 3: There are 6 equal faces: 6 × 36 = 216.\nStep 4: The surface area is 216 square centimeters.\nWhy is it square centimeters and not cubic? You are covering faces, not filling the cube.');
mc(3, 'A gift box is 10 inches long, 8 inches wide and 3 inches high. How much paper covers it with no overlap?', ['268 square inches', '134 square inches', '240 square inches', '214 square inches'],
  'Step 1: The faces come in three pairs. Find the area of one face in each pair.\nStep 2: Top: 10 × 8 = 80. Front: 10 × 3 = 30. Side: 8 × 3 = 24.\nStep 3: 80 + 30 + 24 = 134. Each face has a twin, so double it.\nStep 4: 2 × 134 = 268 square inches.\nWhat is 240? 10 × 8 × 3 is the volume. It tells how much fits inside.');
two(4, 'A toy chest is 4 feet long, 2 feet wide and 2 feet high. Dana paints the outside, but not the bottom.', ['What is the area of the bottom?', ['8 square feet', '4 square feet', '16 square feet', '6 square feet']], ['How many square feet does Dana paint?', ['32', '40', '24', '16']],
  'Step 1: Find the area of all 6 faces. Then take away the one that is not painted.\nStep 2: Part A: The bottom is 4 × 2 = 8 square feet.\nStep 3: Top and bottom: 16. Front and back: 2 × 4 × 2 = 16. Two sides: 2 × 2 × 2 = 8. That is 40 in all.\nStep 4: Part B: 40 − 8 = 32 square feet.\nWhy not 40? The bottom stays unpainted.');
mc(3, 'Two boxes both have a volume of 64 cubic inches. Box A is 4 by 4 by 4. Box B is 8 by 4 by 2. Which needs less cardboard?', ['Box A, by 16 square inches', 'Box B, by 16 square inches', 'Box A, by 8 square inches', 'They need the same amount.'],
  'Step 1: The volumes are equal, but cardboard covers faces. Find each surface area.\nStep 2: Box A: 6 × 16 = 96 square inches.\nStep 3: Box B: 2 × (8 × 4 + 8 × 2 + 4 × 2) = 2 × (32 + 16 + 8) = 112 square inches.\nStep 4: 112 − 96 = 16, so Box A needs less, by 16 square inches.\nWhy? A box that is closer to a cube has less surface for the same space inside.');
en(3, 'The surface area of a cube is 150 square inches. How many inches long is each edge?', 5, 'inches',
  'Step 1: Go backward. All 6 faces are equal, so find the area of one face first.\nStep 2: 150 ÷ 6 = 25 square inches.\nStep 3: Which number times itself is 25? 5 × 5 = 25.\nStep 4: Each edge is 5 inches long.\nCheck it: 6 × 5 × 5 = 150.');
mu(3, 'A box is 5 cm by 4 cm by 3 cm. Which THREE numbers are areas of its faces, in square centimeters?', ['20', '15', '12', '9', '60'], [0, 1, 2],
  'Step 1: A face is a rectangle that uses two of the three measures.\nStep 2: 5 × 4 = 20. 5 × 3 = 15. 4 × 3 = 12.\nStep 3: 9 would need 3 × 3, and the box has only one measure of 3.\nStep 4: 60 is the volume. So the face areas are 20, 15 and 12.\nHow many faces have each area? Two of each.');
mc(3, 'The table shows the areas of three faces of a box that touch at one corner. What is the surface area of the box?', ['94 square feet', '47 square feet', '60 square feet', '74 square feet'],
  'Step 1: Three faces that meet at a corner are all different. Where is the twin of each one?\nStep 2: The twins are on the opposite sides, so each area counts two times.\nStep 3: 20 + 15 + 12 = 47.\nStep 4: 2 × 47 = 94 square feet.\nWhy not 47? That is only half of the box.', tbl(['Face', 'Area'], [['top', '20 square feet'], ['front', '15 square feet'], ['side', '12 square feet']]));
mc(4, 'Each edge of a 2-inch cube is made 2 times as long. What happens to its surface area?', ['It becomes 4 times as large.', 'It becomes 2 times as large.', 'It becomes 8 times as large.', 'It becomes 6 times as large.'],
  'Step 1: Find the surface area before and after, and compare them.\nStep 2: Before: 6 × 2 × 2 = 24 square inches.\nStep 3: After: the edges are 4 inches. 6 × 4 × 4 = 96 square inches.\nStep 4: 96 ÷ 24 = 4, so it becomes 4 times as large.\nWhy 4 and not 2? Each face gets 2 times as long and 2 times as wide.');
en(3, 'A fish tank is 30 inches long, 12 inches wide and 16 inches high. It has no top. How many square inches of glass does it need?', 1704, 'square inches',
  'Step 1: Count the faces that are there: the bottom, the front, the back and 2 sides.\nStep 2: Bottom: 30 × 12 = 360.\nStep 3: Front and back: 2 × 30 × 16 = 960. Two sides: 2 × 12 × 16 = 384.\nStep 4: 360 + 960 + 384 = 1,704 square inches.\nWhy is the 360 not doubled? The tank has a bottom, but it has no top.');
}

/* ---------- grades 5, 6 and 7: missing angles in a triangle ---------- */
[['5', 'm5t'], ['6', 'm6t'], ['7', 'm7t']].forEach(([g, pre]) => { const { mc, en, mu, two, tbl } = more(g, 'tsum', pre);
mc(2, 'Which three angles can be the angles of a triangle?', ['35°, 65° and 80°', '40°, 60° and 90°', '30°, 30° and 60°', '50°, 70° and 80°'],
  'Step 1: The three angles of every triangle have the same sum. Add each group and look for it.\nStep 2: The sum must be 180°.\nStep 3: 40 + 60 + 90 = 190. 30 + 30 + 60 = 120. 50 + 70 + 80 = 200.\nStep 4: 35 + 65 + 80 = 180, so 35°, 65° and 80° can be the angles.\nWhy only one? If the sum is not 180°, the three sides do not close.');
en(2, 'A right triangle has an angle of 37°. How many degrees is the third angle?', 53, 'degrees',
  'Step 1: The name of the triangle gives you a second angle.\nStep 2: A right triangle has a right angle, which is 90°.\nStep 3: 90 + 37 = 127.\nStep 4: 180 − 127 = 53, so the third angle is 53°.\nWhat is a faster way? The two small angles of a right triangle add up to 90°, and 90 − 37 = 53.');
en(3, 'A triangle has two equal angles. The third angle is 44°. How many degrees is each of the equal angles?', 68, 'degrees',
  'Step 1: Take the angle you know away from the sum. What is left belongs to the two equal angles.\nStep 2: 180 − 44 = 136.\nStep 3: 136 ÷ 2 = 68.\nStep 4: Each equal angle is 68°.\nCheck it: 68 + 68 + 44 = 180.');
mc(3, 'Two angles of a triangle are 25° and 40°. What kind of triangle is it?', ['obtuse, because one angle is more than 90°', 'acute, because all angles are less than 90°', 'right, because one angle is exactly 90°', 'It has two equal angles of 40°.'],
  'Step 1: Find the third angle before you name the triangle.\nStep 2: 25 + 40 = 65, and 180 − 65 = 115.\nStep 3: 115° is more than 90°, so it is an obtuse angle.\nStep 4: The triangle is obtuse, because one angle is more than 90°.\nWhy is it wrong to look only at 25° and 40°? Every triangle has at least two acute angles, so they do not decide its name.');
two(3, 'In a triangle, the first angle is 50°. The second angle is 20° more than the first angle.', ['What is the measure of the second angle?', ['70°', '30°', '20°', '110°']], ['What is the measure of the third angle?', ['60°', '110°', '70°', '130°']],
  'Step 1: Work out the second angle first. You need it for the third one.\nStep 2: Part A: 50 + 20 = 70, so the second angle is 70°.\nStep 3: 50 + 70 = 120.\nStep 4: Part B: 180 − 120 = 60, so the third angle is 60°.\nWhy not 110°? 180 − 70 = 110 takes away only one of the two angles.');
mu(3, 'A triangle has an angle of 100°. Which TWO could be its other two angles?', ['30° and 50°', '40° and 60°', '45° and 45°', '15° and 65°', '20° and 80°'], [0, 3],
  'Step 1: How many degrees are left for the other two angles together?\nStep 2: 180 − 100 = 80.\nStep 3: 30 + 50 = 80, and 15 + 65 = 80.\nStep 4: 40 + 60 = 100, 45 + 45 = 90 and 20 + 80 = 100. So the two pairs are 30° and 50°, and 15° and 65°.\nWhy can no other angle be 80°? Then nothing would be left for the third one.');
mc(4, 'A square is cut in half along the line from one corner to the opposite corner. What are the angles of each triangle?', ['45°, 45° and 90°', '60°, 60° and 60°', '30°, 60° and 90°', '45°, 90° and 90°'],
  'Step 1: Which angle of the square is not cut? What happens to the two corners on the line?\nStep 2: One corner of the square stays whole: 90°.\nStep 3: The line cuts the other two corners in half: 90 ÷ 2 = 45.\nStep 4: The angles are 45°, 45° and 90°.\nCheck it: 45 + 45 + 90 = 180.');
en(4, 'The second angle of a triangle is 2 times the first angle. The third angle is 3 times the first angle. How many degrees is the first angle?', 30, 'degrees',
  'Step 1: Think of the first angle as 1 part. How many parts are there in all?\nStep 2: 1 + 2 + 3 = 6 parts.\nStep 3: 6 parts are 180°, so 1 part is 180 ÷ 6 = 30.\nStep 4: The first angle is 30°.\nCheck it: 30 + 60 + 90 = 180. It is a right triangle.');
mc(3, 'Max measures the angles of a triangle and writes the results in the table. He made a mistake with one angle. Which correction could be right?', ['Angle C is 65°.', 'Angle A is 65°.', 'Angle B is 55°.', 'Angle C is 85°.'],
  'Step 1: Add his three angles and see how far the sum is from 180°.\nStep 2: 48 + 67 + 75 = 190. That is 10° too many.\nStep 3: So one angle must be 10° less: A would be 38°, B would be 57° or C would be 65°.\nStep 4: The only one of these in the choices is "Angle C is 65°."\nCheck it: 48 + 67 + 65 = 180.', tbl(['Angle', 'Size'], [['A', '48°'], ['B', '67°'], ['C', '75°']]));
});

/* ---------- grade 6: angles inside polygons (Indiana, Minnesota) ---------- */
{ const { mc, en, mu, two, tbl } = more('6', 'inang', 'm6p');
en(2, 'Three angles of a quadrilateral are 80°, 95° and 110°. How many degrees is the fourth angle?', 75, 'degrees',
  'Step 1: What is the sum of the angles of a quadrilateral? Cut it into two triangles to see it.\nStep 2: Two triangles: 2 × 180° = 360°.\nStep 3: 80 + 95 + 110 = 285.\nStep 4: 360 − 285 = 75, so the fourth angle is 75°.\nWhy two triangles? One line from corner to corner splits any quadrilateral into two of them.');
mc(3, 'What is the sum of the angles inside a hexagon?', ['720°', '1,080°', '540°', '360°'],
  'Step 1: Pick one corner and draw lines from it to the other corners. Count the triangles.\nStep 2: A hexagon has 6 sides, and the lines make 4 triangles.\nStep 3: 4 × 180° = 720°.\nStep 4: The sum is 720°.\nWhy 4 and not 6? The number of triangles is always 2 less than the number of sides.');
en(3, 'All five angles of a pentagon are equal. How many degrees is each angle?', 108, 'degrees',
  'Step 1: Find the sum of all five angles. Then share it equally.\nStep 2: A pentagon splits into 3 triangles: 3 × 180 = 540.\nStep 3: 540 ÷ 5 = 108.\nStep 4: Each angle is 108°.\nWhy not divide 360 by 5? 360° is the sum for a quadrilateral.');
two(3, 'A quadrilateral has two angles of 90°. The other two angles are equal to each other.', ['What is the measure of each of the other angles?', ['90°', '45°', '180°', '60°']], ['Which shape could it be?', ['a rectangle', 'a triangle', 'a pentagon', 'a shape with an obtuse angle']],
  'Step 1: Take the two right angles away from the sum of the angles of a quadrilateral.\nStep 2: 360 − 90 − 90 = 180.\nStep 3: Part A: Two equal angles share 180°, so each is 90°.\nStep 4: Part B: With four angles of 90°, it could be a rectangle.\nWhy not a triangle or a pentagon? They do not have 4 angles.');
mc(3, 'The angles inside a polygon add up to 900°. How many sides does it have?', ['7', '5', '6', '9'],
  'Step 1: Each triangle inside the polygon gives 180°. How many triangles are there?\nStep 2: 900 ÷ 180 = 5 triangles.\nStep 3: The number of sides is 2 more than the number of triangles: 5 + 2 = 7.\nStep 4: The polygon has 7 sides.\nWhy not 5? 5 is the number of triangles, not of sides.');
mu(3, 'Which TWO sets of angles can belong to a quadrilateral?', ['70°, 80°, 100° and 110°', '90°, 90°, 90° and 80°', '60°, 60°, 120° and 120°', '45°, 45°, 90° and 100°', '100°, 100°, 100° and 100°'], [0, 2],
  'Step 1: Add the four angles in each set. Which sum are you looking for?\nStep 2: The sum must be 360°.\nStep 3: 70 + 80 + 100 + 110 = 360, and 60 + 60 + 120 + 120 = 360.\nStep 4: The others add up to 350°, 280° and 400°. So the first two sums belong to 70°, 80°, 100° and 110°, and to 60°, 60°, 120° and 120°.\nWhat shape could have 60°, 60°, 120° and 120°? A parallelogram.');
en(4, 'In a quadrilateral, one angle is 60°. The other three angles are equal. How many degrees is each of them?', 100, 'degrees',
  'Step 1: How many degrees are left for the three equal angles?\nStep 2: 360 − 60 = 300.\nStep 3: 300 ÷ 3 = 100.\nStep 4: Each of them is 100°.\nCheck it: 60 + 100 + 100 + 100 = 360.');
mc(4, 'How much does the sum of the angles grow each time a polygon gets one more side?', ['by 180°', 'by 360°', 'by 90°', 'It stays the same.'],
  'Step 1: Compare a triangle, a quadrilateral and a pentagon.\nStep 2: The sums are 180°, 360° and 540°.\nStep 3: 360 − 180 = 180, and 540 − 360 = 180.\nStep 4: The sum grows by 180° each time.\nWhy? One more side means one more triangle inside.');
mc(3, 'The table shows four angles of a pentagon. What is the measure of the fifth angle?', ['95°', '85°', '105°', '275°'],
  'Step 1: Start with the sum for a pentagon, which splits into 3 triangles.\nStep 2: 3 × 180 = 540.\nStep 3: 120 + 100 + 130 + 95 = 445.\nStep 4: 540 − 445 = 95, so the fifth angle is 95°.\nWhy can it be equal to another angle? Nothing says that all five must be different.', tbl(['Angle', 'Size'], [['A', '120°'], ['B', '100°'], ['C', '130°'], ['D', '95°']]));
}

/* ---------- grade 7: perfect squares and square roots (Virginia, Indiana) ---------- */
{ const { mc, en, mu, two, tbl } = more('7', 'roots', 'm7s');
mc(3, 'What is √144 + √81 − √16?', ['17', '14.5', '25', '209'],
  'Step 1: Find each square root on its own before you add or subtract.\nStep 2: √144 = 12, √81 = 9 and √16 = 4.\nStep 3: 12 + 9 − 4 = 17.\nStep 4: The answer is 17.\nWhy not √(144 + 81 − 16)? You may not put numbers together under one root sign when you add or subtract.');
en(3, 'What is √(17² − 15²)?', 8, '',
  'Step 1: Work under the root sign first. Do the squares and then the subtraction.\nStep 2: 17² = 289 and 15² = 225.\nStep 3: 289 − 225 = 64.\nStep 4: √64 = 8.\nWhy not 17 − 15 = 2? The root of a difference is not the difference of the roots.');
mc(3, 'A square field has an area of 3,600 square yards. Ned walks around it 2 times. How far does he walk?', ['480 yards', '240 yards', '120 yards', '7,200 yards'],
  'Step 1: Find one side from the area. Then find the distance around the field.\nStep 2: 60 × 60 = 3,600, so a side is 60 yards.\nStep 3: Once around: 4 × 60 = 240 yards.\nStep 4: Two times around: 2 × 240 = 480 yards.\nWhy not 7,200? That doubles the area. A walk is measured in yards, not in square yards.');
two(4, 'The square of a whole number is between 200 and 300, and the number is even.', ['What is the number?', ['16', '15', '17', '14']], ['What is its square?', ['256', '225', '289', '196']],
  'Step 1: List the squares between 200 and 300.\nStep 2: 15² = 225, 16² = 256 and 17² = 289. 14² = 196 is too small, and 18² = 324 is too large.\nStep 3: Part A: Of 15, 16 and 17, only 16 is even.\nStep 4: Part B: Its square is 256.\nWhy list the squares first? It turns a long search into three numbers.');
en(3, 'Square A has an area of 49 square inches. Square B has an area of 400 square inches. How many times as long as a side of square A is a side of square B? Round to the nearest whole number.', 3, 'times',
  'Step 1: Find the side of each square before you compare.\nStep 2: √49 = 7 inches, and √400 = 20 inches.\nStep 3: 20 ÷ 7 is about 2.86.\nStep 4: To the nearest whole number, it is 3 times as long.\nWhy not 400 ÷ 49, which is about 8? That compares the areas, not the sides.');
mu(3, 'Which THREE numbers are perfect squares?', ['1', '196', '361', '280', '150'], [0, 1, 2],
  'Step 1: For each number, look for a whole number that gives it when you square it.\nStep 2: 1² = 1. 14² = 196. 19² = 361.\nStep 3: 280 is between 16² = 256 and 17² = 289. 150 is between 12² = 144 and 13² = 169.\nStep 4: So 1, 196 and 361 are perfect squares.\nWhy can no perfect square end in 0 unless it ends in 00? A number that ends in 0 has a square that ends in 00.');
mc(3, 'If x² = 289 and x is positive, what is x + √x² ?', ['34', '17', '306', '578'],
  'Step 1: Find x first. Which positive number has the square 289?\nStep 2: 17 × 17 = 289, so x = 17.\nStep 3: √x² is √289, which is 17 again.\nStep 4: 17 + 17 = 34.\nWhy is √x² the same as x here? The square root undoes the square when x is positive.');
mc(4, 'The area of a square is made 9 times as large. What happens to the length of its sides?', ['It becomes 3 times as long.', 'It becomes 9 times as long.', 'It becomes 81 times as long.', 'It becomes 4.5 times as long.'],
  'Step 1: Try it with a small square, such as one with sides of 2 feet.\nStep 2: Its area is 4 square feet. 9 times that is 36 square feet.\nStep 3: √36 = 6, so the new side is 6 feet.\nStep 4: 6 ÷ 2 = 3, so it becomes 3 times as long.\nWhy? √9 = 3. The square grows 3 times in each direction, and 3 × 3 = 9.');
en(4, 'The sum of the first 5 odd numbers, 1 + 3 + 5 + 7 + 9, is a perfect square. What is the square root of the sum of the first 12 odd numbers?', 12, '',
  'Step 1: Look for a pattern with small sums: 1, then 1 + 3, then 1 + 3 + 5.\nStep 2: The sums are 1, 4 and 9. These are 1², 2² and 3².\nStep 3: The sum of the first 5 odd numbers is 25 = 5². So the sum of the first 12 is 12² = 144.\nStep 4: √144 = 12.\nWhy does the pattern work? Each new odd number adds one more row and one more column to a square of dots.');
mc(3, 'The table shows the areas of three square rugs. How much longer is a side of the largest rug than a side of the smallest rug?', ['5 feet', '95 feet', '3 feet', '19 feet'],
  'Step 1: The question asks about sides, so change each area to a side first.\nStep 2: √144 = 12 feet for the largest rug.\nStep 3: √49 = 7 feet for the smallest rug.\nStep 4: 12 − 7 = 5 feet.\nWhy not 95? 144 − 49 = 95 compares the areas.', tbl(['Rug', 'Area'], [['red', '49 square feet'], ['blue', '100 square feet'], ['green', '144 square feet']]));
}
}
