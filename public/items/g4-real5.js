// Grade 4 math, new questions of Jan 1, 2027 (part 5): shapes, solids, area, area of a triangle, volume.
// Original questions. No clips needed (grade 4).
window.OWL_MATH_LV('4', 'g4we-', ({ lv, tbl }) => {
  const card = (t, s, rows, h) => ({ fig: { k: 'card', t, s, rows, ...(h ? { h } : {}) } });
  const H = ['shapes', 'MA.4.GR.9.1', 'geo', 'Why name the sides and angles? They tell exactly which shape it is, no matter how it is turned.'];
  const S = ['solid', 'OWN.4.solid', 'geo', 'Why count in an order? Count the bottom, the top and the sides one after the other, and you miss nothing.'];
  const A = ['area', 'GR.2.1', '', 'Why ask what the story needs? A fence goes around, and that is the perimeter. Grass or tiles cover, and that is the area.'];
  const T = ['triarea', 'OWN.4.triarea', 'geo', 'Why half? Two equal triangles make one rectangle or one parallelogram with the same base and height.'];
  const V = ['vol', 'OWN.4.vol', 'geo', 'Why multiply three numbers? One layer has rows of cubes, and there are layers on top of each other.'];

  lv(H, 2, 'A ladder has two long rails and many steps between them. Which words fit?', ['The two rails are parallel, and each step is perpendicular to them.', ['The two rails are perpendicular, and the steps are parallel to them.', 'Perpendicular lines meet. Do the two rails meet?'], ['Everything on the ladder is parallel.', 'The steps meet the rails in square corners.'], ['Nothing on the ladder is parallel.', 'The two rails run side by side and never meet.']],
    'The two rails run side by side and never meet, so they are parallel. | Each step meets the rails in a square corner. | So the steps are perpendicular to the rails.',
    { hint: 'Do the two rails ever meet? What kind of corner does a step make with a rail?' });
  lv(H, 3, 'A sign maker sorts four signs by their lines of symmetry. Which sign has the most?', ['the square sign', ['the rectangle sign', 'It has 2: down the middle and across the middle.'], ['the triangle sign', 'It has 3 when all of its sides are equal.'], ['the trapezoid sign', 'It has only 1 line, and only when both slanted sides are equal.']],
    'A square folds down the middle, across the middle and in 2 ways from corner to corner: 4 lines. | The triangle with equal sides has 3, the rectangle has 2, and the trapezoid has 1. | So the square sign has the most.',
    { hint: 'Count the folds for each shape. Do not forget the folds from corner to corner.', ...card('Signs', 'Shape', [['Sign 1', 'square'], ['Sign 2', 'triangle, all sides equal'], ['Sign 3', 'rectangle, 3 by 5 feet'], ['Sign 4', 'trapezoid, slanted sides equal']]) });

  lv(S, 3, 'Ava builds the edges of a kite box from wooden sticks. The box is a rectangular prism. She has 9 sticks. How many more does she need?', 3, 'A rectangular prism has 4 edges at the bottom, 4 at the top and 4 that go up. | 4 + 4 + 4 = 12 sticks. | 12 − 9 = 3. She needs 3 more sticks.',
    { u: 'sticks', wrong: [[12, 'This is how many sticks the whole box needs. She has 9 already.'], [1, 'You counted 10 edges. Count the bottom, the top and the ones that go up.']], hint: 'How many edges does the whole box have?' });

  lv(A, 3, 'Mr. Diaz puts new grass on his yard. Look at the plan. The house does not get any grass. How many square feet of grass does he need?', ['2,600', ['4,000', 'This is the whole yard. Take the house away.'], ['1,400', 'This is the house.'], ['5,400', 'You added the house. It gets no grass.']],
    'The whole yard: 80 × 50 = 4,000 square feet. | The house: 40 × 35 = 1,400 square feet. | 4,000 − 1,400 = 2,600 square feet of grass.',
    { hint: 'Find two areas. Which one do you take away?', ...card('Yard plan', 'In feet', [['Yard', '80 by 50'], ['House', '40 by 35']]) });
  lv(A, 4, 'A school puts a fence around a playground that is 120 feet long and 75 feet wide. The fence comes in rolls of 50 feet. How many rolls must the school buy?', ['8', ['7', '7 rolls are only 350 feet.'], ['4', 'You added only two sides of the playground.'], ['180', 'You used the area. A fence goes around.']],
    'Go around the playground: 120 + 75 + 120 + 75 = 390 feet. | 7 rolls are 7 × 50 = 350 feet, and this is not enough. | 8 rolls are 400 feet. | So the school must buy 8 rolls.',
    { hint: 'How far is it around the playground? Then think about rolls of 50 feet.' });

  lv(T, 3, 'A quilt is made of triangles. Look at the card. How much cloth is in 20 of these triangles?', ['480 square inches', ['960 square inches', 'You did not take half for the triangle.'], ['24 square inches', 'This is only one triangle.'], ['280 square inches', 'You added the base and the height.']],
    'One triangle: 8 × 6 = 48, and half of it is 24 square inches. | 20 triangles: 20 × 24 = 480. | There are 480 square inches of cloth in 20 triangles.',
    { hint: 'What is the area of one triangle?', ...card('Quilt piece', 'Triangle', [['Base', '8 inches'], ['Height', '6 inches'], ['Color', 'blue']]) });

  lv(V, 3, 'A store sells two coolers. Look at the sizes. How much more does the large cooler hold?', ['1,080 cubic inches', ['2,160 cubic inches', 'This is how much the large cooler holds.'], ['3,240 cubic inches', 'You added the two volumes. “How much more” asks for the difference.'], ['6 cubic inches', 'You compared only the lengths. Find both volumes.']],
    'Large: 18 × 10 = 180, and 180 × 12 = 2,160 cubic inches. | Small: 12 × 9 = 108, and 108 × 10 = 1,080 cubic inches. | 2,160 − 1,080 = 1,080. | The large cooler holds 1,080 cubic inches more.',
    { hint: 'Find the volume of each cooler: length times width times height.', ...card('Coolers', 'Inside, in inches', [['Large', '18 × 10 × 12'], ['Small', '12 × 9 × 10']]) });
});
