/* Owlmark: second pass of page-1 steps that use the picture's own numbers (Nick 2026-12-17: the Grade 6
   unit rate page explained the rule but never worked the $2.00 ÷ 4 shown in the picture). Same rule as
   lessons-steps-num.js: each step = the general rule + the numbers from this page's picture or caption.
   H = hook lines rewritten so the opening example matches the picture. Loaded after lessons-steps-num.js. */
(function () {
  var S = {
    '2|add100|1': [
      'Start with the ones: 52 − 27 needs 7 ones taken from 2 ones. 2 is less than 7, so there are not enough.',
      'Trade 1 ten for 10 ones: 5 tens and 2 ones become 4 tens and 12 ones.',
      'Subtract the ones: 12 − 7 = 5. Subtract the tens: 4 − 2 = 2 tens. The answer is 25.',
      'Check by adding: 25 + 27 = 52, the number we started with.'],
    '2|add1000|0': [
      'Line up hundreds, tens and ones: 248 on top, 135 under it.',
      'Start with the ones: 8 + 5 = 13. That is 10 or more, so write 3 and carry 1 ten.',
      'Then the tens: 4 + 3 + 1 carried = 8 tens. Write 8.',
      'Then the hundreds: 2 + 1 = 3. The answer is 383.'],
    '2|money|1': [
      'Find what you paid and what it cost: you paid $1, which is 100¢. The toy costs 65¢.',
      'Count up from the cost to what you paid: start at 65¢.',
      'Use easy jumps: 65 to 70 is 5¢. Then 70 to 100 by 10s: 80, 90, 100 is 30¢.',
      'Add your jumps: 5¢ + 30¢ = 35¢. Your change is 35¢.'],
    '3|time|1': [
      'Read the hour: the short hand has passed the 4 but not the 5, so the hour is 4.',
      'Count the long hand by 5s from the 12 to the last number it passed, the 7: 5, 10, 15, 20, 25, 30, 35.',
      'Count on the little marks by 1s: 2 marks past the 7, so 36, 37.',
      'Write hour:minutes: 4:37.'],
    '4|div|1': [
      'Pick an easy multiple of the divisor: for 936 ÷ 4, take 200 groups of 4, which is 4 × 200 = 800.',
      'Subtract it and write how many groups you took: 936 − 800 = 136 left, and 200 groups so far.',
      'Repeat with what is left: 4 × 30 = 120, and 136 − 120 = 16. Then 4 × 4 = 16, and 16 − 16 = 0.',
      'Add up the groups: 200 + 30 + 4 = 234. Nothing is left, so 936 ÷ 4 = 234 with no remainder.'],
    '4|dec|1': [
      'Tenths become hundredths by multiplying top and bottom by 10: 5/10 = 50/100, like 5 dimes = 50 pennies. On the grid, 1 row is 1/10 = 10/100.',
      'To add tenths and hundredths, change the tenths to hundredths first: 2/10 + 4/100 becomes 20/100 + 4/100.',
      'Add the hundredths: 20 + 4 = 24, so 24/100.',
      'Write the answer as a fraction or a decimal: 24/100 = 0.24.'],
    '4|dec|2': [
      'Find the place named: in 3.47, the 4 is in the tenths place (first after the point) and the 7 is in the hundredths place (second).',
      'One tenth more: add 1 to the tenths digit, 4 + 1 = 5, so 3.47 becomes 3.57. One hundredth more: 7 + 1 = 8, so 3.48.',
      'One tenth less: 4 − 1 = 3, so 3.37. If a digit goes past 9 or below 0, regroup: one hundredth more than 3.49 is 3.50.',
      'Read your new number aloud to check: 3.57 is "three and fifty-seven hundredths", 10 hundredths more than 3.47.'],
    '4|addf|0': [
      'When the bottom numbers are the same, the pieces are the same size: 3/8 and 2/8 are both eighths.',
      'Add the tops (the number of pieces) and keep the bottom (the size of each piece): 3 + 2 = 5, so 3/8 + 2/8 = 5/8.',
      'For mixed numbers, add the wholes, then add the fractions: 1 3/8 + 2 2/8 = 3 5/8.',
      'If the fraction part is 1 or more, trade it for a whole: 5/4 = 4/4 + 1/4 = 1 1/4.'],
    '4|addf|1': [
      'Add the whole numbers: 2 3/6 + 2 5/6 starts with 2 + 2 = 4.',
      'Add the fractions: 3/6 + 5/6 = 8/6. So far that is 4 8/6.',
      'Adding: 8/6 is 1 or more, so trade 6/6 for 1 whole: 8/6 = 1 2/6. Then 4 + 1 2/6 = 5 2/6.',
      'Subtracting: if the top fraction is too small, trade 1 whole first. For 5 1/4 − 2 3/4, 5 1/4 becomes 4 5/4, and 4 5/4 − 2 3/4 = 2 2/4.'],
    '4|angles|0': [
      'An angle is made by two rays that start at the same point, the vertex. The pizza tip is the vertex.',
      'A square corner is a right angle: 90°. Less than 90° is acute, so the 60° slice is acute. Between 90° and 180° is obtuse. A straight line is 180°.',
      'To measure, put the protractor\'s center on the vertex and line up 0 with one ray. Read where the other ray crosses, on the scale that starts at 0: here 60°.',
      'A full turn is 360°, so 6 slices of 60° fill a whole pizza: 6 × 60° = 360°. Angles side by side add: 30° + 60° = 90°.'],
    '4|conv|0': [
      'Big unit to small unit: multiply. 1 foot = 12 inches, so 5 feet = 5 × 12 = 60 inches. Small units fit more times, so the number gets bigger.',
      'Small unit to big unit: divide. 36 inches = 36 ÷ 12 = 3 feet. Big units fit fewer times, so the number gets smaller.',
      'Use the fact that links the two units: 1 yard = 3 feet, so 4 yards = 4 × 3 = 12 feet.',
      'For mixed units, change the big part, then add the small part: 3 pounds 4 ounces = 3 × 16 + 4 = 48 + 4 = 52 ounces.'],
    '4|timemoney|0': [
      'For elapsed time, start at the start time: 2:45. Jump the whole hours first: 2:45 + 1 hour = 3:45.',
      'Jump to the next full hour: 3:45 to 4:00 is 15 minutes. That leaves 50 − 15 = 35 minutes. Remember, an hour has 60 minutes, not 100.',
      'Jump the leftover minutes: 4:00 + 35 minutes = 4:35. The movie ends at 4:35.',
      'For change, count up from the price: a $3.75 snack paid with $5 is $3.75 → $4.00 (25¢) → $5.00 ($1). Add the jumps: $1.25 change.'],
    '5|pv|1': [
      'Name the places after the point in 0.347: 3 is tenths, 4 is hundredths, 7 is thousandths.',
      'Each place is 10 times smaller than the one to its left: 3 tenths = 0.3, 4 hundredths = 0.04, 7 thousandths = 0.007. Together 0.3 + 0.04 + 0.007 = 0.347.',
      'To compare, line up the points and add zeros so every number has 3 places: 0.35 becomes 0.350.',
      'Compare digits from left to right: 0.347 and 0.350 tie in tenths (3); in hundredths 4 < 5, so 0.347 < 0.35.'],
    '5|decmd|0': [
      'Times 10, 100 or 1,000: every digit moves 1, 2 or 3 places to the left. 3.6 × 10 = 36.',
      'Divided by 10, 100 or 1,000: every digit moves 1, 2 or 3 places to the right. 3.6 ÷ 10 = 0.36.',
      'Decimal × number: ignore the point and multiply, 36 × 7 = 252. 3.6 has 1 decimal place, so the answer has 1: 3.6 × 7 = 25.2.',
      'Estimate to check: 3.6 is about 4, and 4 × 7 = 28, so 25.2 makes sense (2.52 or 252 would not).'],
    '5|decmd|2': [
      'Dividing by a whole number: think in tenths. 4.2 is 42 tenths, and 42 tenths ÷ 3 = 14 tenths.',
      'Write it as a decimal, keeping the point straight above: 14 tenths = 1.4. Each rope piece is 1.4 m.',
      'Dividing by a decimal: multiply both numbers by 10 until the divisor is whole. 1.5 ÷ 0.5 = 15 ÷ 5 = 3.',
      'Check by multiplying back: 1.4 × 3 = 4.2. ✔'],
    '5|multf|1': [
      'Break the mixed number apart: 2 1/4 = 2 + 1/4.',
      'Multiply the whole part: 2 × 4 = 8.',
      'Multiply the fraction part: 1/4 × 4 = 4/4 = 1.',
      'Add the parts: 8 + 1 = 9. The rug is 2 1/4 × 4 = 9 square feet, because the area of a rectangle is length × width, even with fractions.'],
    '5|ooo|0': [
      'Do what is inside parentheses first: (8 + 4) × 3 = 12 × 3 = 36.',
      'With no parentheses, multiply and divide first, left to right: 8 + 4 × 3 starts with 4 × 3 = 12.',
      'Then add and subtract, left to right: 8 + 12 = 20. So 8 + 4 × 3 = 20, not 36.',
      'To write an expression from words, "3 times the sum of 4 and 5" is 3 × (4 + 5) = 3 × 9 = 27.'],
    '6|abs|0': [
      'The bars | | mean "how far from 0?": |−5| asks how far −5 is from 0.',
      'Count the steps from 0 to the number, ignoring the side: −5 is 5 steps left of 0, and 5 is 5 steps right. So |−5| = 5 and |5| = 5.',
      'Distance is never negative, so an absolute value is never negative: |−5| is 5, not −5.',
      'To find the distance between a negative and a positive number, add their distances from 0: from −5 to 5 is 5 + 5 = 10.'],
    '6|int|0': [
      'Adding a positive number moves right on the number line: −4 + 6 starts at −4 and moves 6 steps right, landing on 2.',
      'Different signs: subtract the sizes and use the sign of the number farther from 0. 6 − 4 = 2, and 6 is farther from 0, so −4 + 6 = 2.',
      'Same signs: add the sizes and keep the sign. −3 + (−5) = −8.',
      'To subtract, add the opposite: 3 − 8 = 3 + (−8) = −5.'],
    '6|rate|0': [
      'A unit rate tells how much for 1: here, the price of 1 apple.',
      'Find it by dividing the total by the number of units: $2.00 ÷ 4 apples = $0.50 per apple.',
      'Use the unit rate to find any amount by multiplying: 6 apples cost 6 × $0.50 = $3.00.',
      'Converting units works the same way: 1 foot = 12 inches, so 3 feet = 3 × 12 = 36 inches. Smaller to bigger, divide: 36 ÷ 12 = 3 feet.'],
    '6|equiv|0': [
      'Distribute: a(b + c) = ab + ac. In 2(x + 3), multiply 2 by each term inside: 2 · x = 2x and 2 · 3 = 6.',
      'So 2(x + 3) = 2x + 6. Like terms have the same variable part: 2x and 5x are like terms; 2x and 6 are not.',
      'Combine like terms by adding their numbers: 2x + 6 + 5x = 7x + 6.',
      'Check with a number: put x = 1 into both. 2(1 + 3) = 2 × 4 = 8, and 2(1) + 6 = 8. They match, so they are equivalent.'],
    '7|ops|0': [
      'Adding, different signs: subtract the sizes and take the sign of the larger size. −2.5 + 4: 4 − 2.5 = 1.5, and 4 is larger, so the answer is 1.5.',
      'Subtracting: add the opposite. 2 − (−3.5) = 2 + 3.5 = 5.5.',
      'Multiplying or dividing: same signs → positive, different signs → negative. −1/2 × 3/4 = −3/8 (different signs). −6 ÷ (−0.5) = 12 (same signs).',
      'Order of operations still holds: −2 × (3 + 1) = −2 × 4 = −8.'],
    '7|expr|0': [
      'Distribute the minus sign in front of (x − 5): it changes every sign inside, so −(x − 5) = −x + 5.',
      'Now (4x + 3) − (x − 5) = 4x + 3 − x + 5. Group like terms: 4x − x and 3 + 5.',
      'Combine: 4x − x = 3x, and 3 + 5 = 8. The answer is 3x + 8.',
      'Check with x = 1: (4 + 3) − (1 − 5) = 7 − (−4) = 11, and 3(1) + 8 = 11. ✔'],
    '7|propr|0': [
      'Proportional means y ÷ x is the same every time: 1 song costs $1.50, 2 songs cost $3.00, and 3.00 ÷ 2 = 1.5. So k = 1.5.',
      'The equation is y = kx: y = 1.5x.',
      'The graph is a straight line through (0, 0): 0 songs cost $0.',
      'k is the unit rate: $1.50 for 1 song. Then 10 songs cost 1.5 × 10 = $15.'],
    '7|pct|0': [
      'Change the percent to a decimal: 25% = 0.25.',
      'Multiply by the amount to find the part: 0.25 × $40 = $10. That is the discount.',
      'Discounts are subtracted: $40 − $10 = $30 sale price. Tax, tip and markup are added: 8% tax on $30 is 0.08 × 30 = $2.40, so $32.40.',
      'Percent change = (change ÷ original) × 100: $40 to $30 is (10 ÷ 40) × 100 = 25% decrease.'],
    '7|pct|1': [
      'Find the change: new − original. $40 → $50 is 50 − 40 = $10.',
      'Divide the change by the original amount: 10 ÷ 40 = 0.25.',
      'Multiply by 100 to get a percent: 0.25 × 100 = 25%.',
      'It went up, so it is a 25% increase. Going back from $50 to $40 is 10 ÷ 50 = 0.2 = a 20% decrease, because the original is now $50.'],
    '7|units|0': [
      'Find the conversion fact: 1 mile ≈ 1.6 km.',
      'Going from the "1" side to the other side, multiply: 3 miles ≈ 3 × 1.6 = 4.8 km.',
      'Going the other way, divide: a 5K race is 5 km ≈ 5 ÷ 1.6 ≈ 3.1 miles.',
      'Check the size: 1 inch is more than 1 cm, so inches → cm gives a bigger number: 10 inches = 10 × 2.54 = 25.4 cm.'],
    '7|area|0': [
      'Parallelogram: area = base × height. Base 8 ft and height 4 ft: 8 × 4 = 32 square feet.',
      'Trapezoid: area = [(base 1 + base 2) ÷ 2] × height. Bases 10 and 6: (10 + 6) ÷ 2 = 8.',
      'Then times the height 4: 8 × 4 = 32 square feet. A rhombus works like a parallelogram (base × height).',
      'Composite shape: split it into rectangles, triangles and trapezoids, find each area, then add the pieces.'],
    '7|circle|0': [
      'The radius goes from the center to the edge: 5 cm. The diameter goes all the way across: d = 2r = 2 × 5 = 10 cm.',
      'Circumference (distance around) = π × d = 3.14 × 10 = 31.4 cm.',
      'Area (space inside) = π × r × r = 3.14 × 5 × 5 = 3.14 × 25 = 78.5 square cm.',
      'Use 3.14 for π unless the problem says otherwise, and write cm for distance around, square cm for area.'],
    '7|circle|1': [
      'Start with the formula: A = π × r × r.',
      'Find the radius, half the diameter: diameter 10 cm → radius 10 ÷ 2 = 5 cm.',
      'Square the radius, then multiply by 3.14: 5 × 5 = 25, and 3.14 × 25 = 78.5.',
      'Write square units: 78.5 square cm.'],
    '7|cyl|0': [
      'Volume = area of the circle base × height. The base: 3.14 × 3 × 3 = 28.26 square cm.',
      'Times the height 10 cm: 28.26 × 10 = 282.6 cubic cm.',
      'Unroll the label: it is a rectangle as long as the circumference, 2 × 3.14 × 3 = 18.84 cm, and as tall as the can, 10 cm. Its area is 18.84 × 10 = 188.4 square cm.',
      'Surface area = 2 circles + the rectangle: 28.26 + 28.26 + 188.4 = 244.92 square cm.'],
    '8|irr|0': [
      'Rational numbers can be written as fractions: their decimals stop or repeat, like 1/4 = 0.25.',
      'Irrational numbers like √2 and π have decimals that never stop or repeat. √39 is one too, because 39 is not a perfect square.',
      'To estimate √39, find the perfect squares just below and above 39: 6² = 36 and 7² = 49. So √39 is between 6 and 7.',
      '39 is 3 away from 36 but 10 away from 49, so √39 is closer to 6: about 6.2.'],
    '8|exp|0': [
      'Count down the powers of 2: 2³ = 8, 2² = 4, 2¹ = 2. Each step down divides by 2.',
      'One more step: 2 ÷ 2 = 1, so 2⁰ = 1. Any nonzero number to the 0 power is 1.',
      'Keep going: 1 ÷ 2 = 1/2, so 2⁻¹ = 1/2, and 2⁻² = 1/2² = 1/4. A negative exponent means one over the positive power.',
      'A negative exponent does NOT make the number negative: 2⁻² is 1/4, not −4. The same laws still work: 2³ × 2⁻² = 2¹ = 2.'],
    '8|sci|1': [
      'Write both numbers in scientific notation: 6 × 10⁸ and 2 × 10³.',
      'Divide the front numbers: 6 ÷ 2 = 3.',
      'Divide the powers of 10 by subtracting exponents: 10⁸ ÷ 10³ = 10⁸⁻³ = 10⁵.',
      'Put them together: 3 × 10⁵. The front number 3 is from 1 to less than 10, so it is already in scientific notation.'],
    '8|roots|0': [
      'x² = p: take the square root of both sides. x² = 49, so x = √49 or x = −√49.',
      'Check both: 7 × 7 = 49 and (−7) × (−7) = 49. So x = ±7.',
      'x³ = q has just one answer, with the same sign as q: x³ = −27 gives x = −3, because (−3) × (−3) × (−3) = −27.',
      'If p is not a perfect square, leave it as a root: x² = 10 gives x = ±√10.'],
    '8|slope|0': [
      'Slope = rise ÷ run = (change in y) ÷ (change in x).',
      'From A(0, −1) to B(2, 3): rise = 3 − (−1) = 4, run = 2 − 0 = 2.',
      'Slope = 4 ÷ 2 = 2. It goes up to the right, so the slope is positive. Down to the right is negative; flat is 0.',
      'Here the line crosses the y-axis at −1, so y = 2x − 1. A line through (0, 0) is proportional, and its slope is the constant of proportionality.'],
    '8|angles|0': [
      'Vertical angles (across from each other) are equal: one is 60°, so the one across is 60° too.',
      'Angles side by side on a line are supplementary, adding to 180°: 180° − 60° = 120°. So the other two angles are 120° each.',
      'A triangle\'s inside angles add to 180°: with 60° and 70°, the third is 180° − 60° − 70° = 50°.',
      'Any polygon: angle sum = (number of sides − 2) × 180°. A hexagon: (6 − 2) × 180° = 720°.'],
    // Third pass (2026-12-17): figure lessons and opening lines checked against the picture.
    '2|shapes|0': [
      'Count the sides and corners of each shape in the picture: the triangle has 3 sides and 3 corners.',
      'The rhombus has 4 sides, so it is a quadrilateral. The pentagon has 5 sides and the hexagon has 6.',
      'A line of symmetry folds a shape into two halves that match exactly. Fold the triangle down the middle and both halves match.',
      'Solid shapes have faces, corners and edges: a cube has 6 flat faces, 8 corners and 12 edges.'],
    '5|area|0': [
      'Perimeter = length + width + length + width, in plain units: 4 + 2 + 4 + 2 = 12 m. That is how far the ant walks around the garden.',
      'A shortcut: perimeter = 2 × (length + width) = 2 × (4 + 2) = 2 × 6 = 12 m.',
      'Area = length × width, in square units: 4 × 2 = 8 square meters. That is the space inside for the flowers.',
      'Decimals and fractions work the same way: a garden 3.5 m long and 2 m wide has area 3.5 × 2 = 7 square meters and perimeter 3.5 + 2 + 3.5 + 2 = 11 m.'],
    '5|shapes|0': [
      'Quadrilaterals have 4 sides. A parallelogram has 2 pairs of parallel sides. A trapezoid, like the last shape in the picture, has only 1 pair.',
      'A rectangle is a parallelogram with 4 right angles. A rhombus is a parallelogram with 4 equal sides. A square has both, so the square in the picture is also a rectangle, a rhombus and a parallelogram.',
      'Triangles by sides: equilateral (3 equal), isosceles (at least 2 equal), scalene (none equal). By angles: right (one 90°), acute (all less than 90°), obtuse (one more than 90°).',
      '3D solids: count faces (flat sides), edges (where faces meet) and vertices (corners). A cube has 6 faces, 12 edges and 8 vertices.'],
    '8|trans|0': [
      'Reflection across the x-axis: (x, y) → (x, −y). Keep x, flip the sign of y. The solid triangle has corners (1, 1), (4, 1) and (1, 3).',
      'Flip each corner: (1, 1) → (1, −1), (4, 1) → (4, −1), (1, 3) → (1, −3). Those are the corners of the dashed triangle.',
      'Other moves: a translation (slide) adds to x for right/left and to y for up/down: 2 right and 1 up sends (1, 1) to (3, 2). Across the y-axis: (x, y) → (−x, y). Rotation 180°: (x, y) → (−x, −y).',
      'These moves keep the same size and shape (congruent): both triangles are 3 units wide and 2 units tall.'],
    '6|ineq|0': [
      'Symbols: < less than, > greater than, ≤ less than or equal to, ≥ greater than or equal to.',
      '"At least" means ≥ and "at most" or "no more than" means ≤: "at least 3 tickets" is x ≥ 3.',
      'A closed circle means the number is included, an open circle means it is not: 3 tickets is enough, so the circle at 3 is closed.',
      'Shade toward the numbers that make it true: right for > and ≥. So 3, 4, 5 and up work. Check: 5 ≥ 3 is true, 1 ≥ 3 is false.']
  };
  var H = {
    '6|rate|0': '4 apples cost $2.00. How much is ONE apple? The price of one is a unit rate: how much for 1.',
    '5|decmd|0': 'Multiplying or dividing a decimal by 10 just slides the digits. Then whole-number multiplying does the rest.',
    '5|round|0': 'Which is greatest: 0.5, 0.45 or 0.405? More digits does not mean a bigger number. Line up the places, then compare like whole numbers.',
    '5|area|0': 'A garden is 4 m long and 2 m wide. How far is it around, and how much space is inside? Perimeter and area work the same with whole numbers, decimals and fractions.',
    '6|fdp|0': 'You made 3 out of 4 free throws. That is 3/4, or 0.75, or 75%. Fractions, decimals and percents are three ways to say the same amount.',
    '6|ineq|0': '"You need at least 3 tickets to ride." 3 tickets works, and so do 4, 5 or more. Inequalities describe many answers at once.',
    '8|eq|1': 'Solve and see what is left. x = 4 means one solution. 6 = 6 means every number works. 2 = 9 means none work.'
  };
  var all = window.OWL_LESSONS || {};
  var pick = function (k) { var p = k.split('|'), L = all[p[0]] && all[p[0]][p[1]], i = +p[2]; if (!L) return null; return i ? (L.parts || [])[i - 1] : L; };
  Object.keys(S).forEach(function (k) { var T = pick(k); if (T) T.steps = S[k]; });
  Object.keys(H).forEach(function (k) { var T = pick(k); if (T) T.hook = H[k]; });
  var r = pick('6|rate|0'); if (r) r.emoji = '🍎';
  // The picture of this lesson now starts with the story the steps solve.
  var e = pick('6|eq|1'); if (e && e.pic && !/15/.test(e.pic[0])) e.pic = ['"some money, then $15 more, now $42" → m + 15 = 42'].concat(e.pic);
})();
