/* Grade 8 math, "The Pythagorean theorem in 3-D, and types of triangles": questions in the way agreed with Nehal on 2026-12-31.
   Real sizes from the US, a hint of its own, a note for every usual mistake, and steps in full sentences. */
window.OWL_MATH_LV('8', 'g8pd-', ({ lv }) => {
  const P = ['pyth3', 'OWN.8.pyth3', 'geo', 'Why compare the squares? They tell you how wide the angle across from the longest side is.'];
  const card = (t, s, rows) => ({ k: 'card', t, s, rows });
  // ---------- Level 1 ----------
  lv(P, 1, 'What do you call a triangle with one angle of more than 90°?', ['an obtuse triangle', ['an acute triangle', 'In an acute triangle, all of the angles are less than 90°.'], ['a right triangle', 'In a right triangle, one angle is exactly 90°.'], ['an equilateral triangle', 'In an equilateral triangle, all of the angles are 60°.']], 'All of the angles are less than 90°: the triangle is acute. | One angle is exactly 90°: it is a right triangle. | One angle is more than 90°: it is obtuse. || Why can there be only one such angle? The three angles add up to 180°, so two angles of more than 90° would be too much.',
    { hint: 'Is this angle narrower or wider than a square corner?' });
  // ---------- Level 3 ----------
  lv(P, 3, 'An airline has a rule for ski bags. The card shows the size of the box in which Mara wants to send her skis. How long can the skis be if they lean from corner to corner?', ['about 74.4 inches', ['about 72.4 inches', 'You left out one of the three measurements.'], ['97 inches', 'You added the three measurements. Square them first.'], ['72 inches', 'That is only the length of the box. The skis can lean.']], 'The longest line goes from one corner to the opposite one. You need all three measurements. | 72² + 8² + 17² = 5,184 + 64 + 289 = 5,537. | √5,537 ≈ 74.4, so the skis can be about 74.4 inches long. || Why is that hardly more than 72? The other two sides are very short compared to the length.',
    { hint: 'Which three numbers do you have to square and add?', fig: card('Ski box', 'inside', [['Length', '72 inches'], ['Width', '8 inches'], ['Height', '17 inches'], ['Weight limit', '50 pounds']]) });
});
