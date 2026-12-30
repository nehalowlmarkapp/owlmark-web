/* ===== Math reference sheets, state by state (grades 3 to 8) =====
   The sheet a child can open during a math test is the one the child's own state gives: the same facts, in our own
   layout. States whose sheet is set in their own file: TX, GA, OH, IN, CO, IA, MO, MS, NE, MT, OK. Florida uses the
   sheet built into app.js. This file sets the rest.
     math.ref(g)    rows of the sheet for grade g ([] = the state gives no sheet in that grade)
     math.refG      grades that get a sheet whose exact facts we could not read: the general sheet is shown there, and
                    it says that the state's own may look different
     math.refSay    a sentence of its own instead of "with the same facts as ..." (text, or a function of the grade)
   Checked 2026-12-30 in these official documents:
     MA  2026 released grade 5 to 8 math tests (the sheet is printed in each).   RI  RICAS resource center: a sheet for all
         students in grades 5 to 8; RICAS is the MCAS test, so the facts are the same.
     NY  Educator Guide to the 2026 Grades 3-8 Mathematics Tests (grades 5 to 8).
     LA  LEAP 2025 Grades 5-HS Mathematics Reference Sheets.   IL  IAR Math Reference Sheets, grades 5 to 8.   DC  DC CAPE Grade 8
         Math Reference Sheet (the same facts as Illinois).   NJ  a sheet in grades 5 to 8; its facts could not be read in full.
     MD  MCAP reference sheets, grades 4 to 8 (February 2024).   TN  TCAP Math Reference Sheets, grades 5 to 8.
     PA  PSSA scoring guidelines and formula sheets 2025-26, grades 4 to 8.   SC  SC READY reference sheets, grades 4 to 8.
     VA  Middle School Mathematics Formula Sheet for the 2023 standards (grades 6 to 8).   KS  KAP resource sheets, grades 4 to 8.
     AK  AK STAR formula sheets, grades 5 to 8.   AL  state reference sheets for grade 5 and grades 6 to 8; grade 4 gets one too
         (ACAP administration manual), but we could not read it.
     ME  the state's Mathematics Reference Sheet, one for all grades, and the Maine Through Year administration guide.
     MN  MCA formula sheets, grades 5 to 8.   WY  WY-TOPP math reference sheets 2026 (grade 4, grades 5 and 6, grades 7 and 8).
     ND  Spring 2026 ND A+ manual: sheets in grades 4 to 8.
   Not found: AR (the general sheet stays, with its sentence). In Maryland and Pennsylvania, grades 6 to 8, the formulas are pictures:
     we could read which shapes and topics the sheet names, and wrote the formulas for those ourselves.
   No sheet for math:
     NM  NM-MSSA questions and answers ("there are no reference sheets").   UT  RISE math one-pager ("No reference sheets are provided").
     AZ  AASA administration directions ("Math reference sheets are not permitted").
     CA  Smarter Balanced list of tools (none for math); the other states that give the same test (CT DE HI ID NV SD WA) and Oregon
         use the same list, and rooms must cover charts with formulas.
     MI  M-STEP directions for grades 6 and 7: no sheet among the materials, formulas on the walls are covered.
     NC  2025-26 EOG guide and test specifications: only graph paper, scratch paper and a pencil.
     NH  NH SAS accessibility guide, and VT  VTCAP test coordinator manual 2024-25: no sheet among the tools for all students.
     KY  Spring 2026 KSA administration manual: no math sheet in the materials or tools (writing has one).
     WV  2025-26 participation guidelines: no sheet among the math tools of the state test (only the SAT shows formulas).
     WI  2025-26 Forward accessibility guide: no sheet among the tools for all students. */
{
const T = window.OWL_STATE.tests;
const set = (s, ref, note, say) => { const m = T[s] && T[s].math; if (!m) return; m.ref = g => ref(+g) || []; if (note) m.refNote = note; if (say) m.refSay = say; };
const c = (a, b) => [a, b];
/* the facts, by kind */
const cap = [c('1 cup', '8 fluid ounces'), c('1 pint', '2 cups'), c('1 quart', '2 pints'), c('1 gallon', '4 quarts')], cm3 = c('1 liter', '1,000 cubic centimeters');
const wt = [c('1 pound', '16 ounces'), c('1 ton', '2,000 pounds')], mile = [c('1 mile', '5,280 feet'), c('1 mile', '1,760 yards')];
const tri = c('Triangle', 'A = ½bh'), par = c('Parallelogram', 'A = bh'), trap = c('Trapezoid', 'A = ½h(b₁ + b₂)'), circ = [c('Circle', 'A = πr²'), c('Circumference of a circle', 'C = 2πr or C = πd')];
const box = c('Right rectangular prism', 'V = lwh or V = Bh'), prism = c('Any prism', 'V = Bh (B = area of the base)'), cyl = c('Cylinder', 'V = πr²h'), cone = c('Cone', 'V = ⅓πr²h'), ball = c('Sphere', 'V = 4⁄3πr³');
const pyth = ['Right triangles', [c('Pythagorean theorem', 'a² + b² = c²')]];
const L = 'Length', V = 'Liquid volume', W = 'Weight and mass';
/* the sheet of the shared 17 conversions (LA, IL, DC, MD and, with "about", MA and RI) */
const five = [[L, mile], [W, wt], [V, [...cap, cm3]]];
const six = a => [[L, [c('1 inch', '2.54 centimeters'), c('1 meter', `${a}39.37 inches`), ...mile, c('1 mile', `${a}1.609 kilometers`), c('1 kilometer', `${a}0.62 mile`)]],
  [W, [wt[0], c('1 pound', `${a}0.454 kilogram`), c('1 kilogram', `${a}2.2 pounds`), wt[1]]], [V, [...cap, c('1 gallon', `${a}3.785 liters`), c('1 liter', `${a}0.264 gallon`), cm3]]];
const shared = g => g === 5 ? [['Volume', [box]], ...five] : g === 6 ? [['Area', [tri]], ['Volume', [box]], ...six('')]
  : g === 7 ? [['Area and circumference', [tri, par, ...circ]], ['Volume', [prism]], ...six('')]
  : g === 8 ? [['Area and circumference', [tri, par, ...circ]], ['Volume', [prism, cyl, cone, ball]], pyth, ...six('')] : [];
set('LA', shared, 'the LEAP reference sheet for this grade');
set('IL', shared, 'the IAR reference sheet for this grade');
set('DC', shared, 'the DC CAPE reference sheet for this grade');
set('NJ', shared, '', 'New Jersey gives a reference sheet in grades 5 to 8. The one on test day may look a little different');
/* Massachusetts and Rhode Island */
const sq = c('Square', 'A = s²'), rect = c('Rectangle', 'A = lw or A = bh'), cube = c('Cube', 'V = s³');
const mcas = g => g === 5 ? [['Area', [c('Square', 'A = s × s'), c('Rectangle', 'A = b × h or A = l × w')]], ['Volume', [c('Right rectangular prism', 'V = l × w × h or V = B × h')]], [L, mile], [W, wt], [V, cap]]
  : g === 6 ? [['Area', [sq, rect, par, tri]], ['Volume', [box]], ...six('about ')]
  : g === 7 ? [['Area and circumference', [sq, rect, par, tri, trap, ...circ]], ['Volume', [cube, prism]], ['Surface area', [c('Right rectangular prism', 'SA = 2(lw) + 2(hw) + 2(lh)')]], ...six('about ')]
  : g === 8 ? [['Area and circumference', [sq, rect, par, tri, trap, ...circ]], ['Volume', [cube, prism, cyl, cone, ball]], pyth, ...six('about ')] : [];
set('MA', mcas, 'the MCAS reference sheet for this grade');
set('RI', mcas, 'the RICAS reference sheet for this grade');
/* Maryland */
const faces = ['Surface area', [c('Any prism', 'add the areas of all the faces')]];
set('MD', g => g === 4 ? [['Time', [c('1 hour', '60 minutes'), c('1 minute', '60 seconds')]], [L, [c('1 foot', '12 inches'), c('1 kilometer', '1,000 meters'), c('1 meter', '100 centimeters')]], [W, [wt[0], c('1 kilogram', '1,000 grams')]], [V, [c('1 liter', '1,000 milliliters')]]]
  : g === 5 ? [['Volume', [c('Right rectangular prism', 'V = l × w × h or V = B × h')]], ...five]
  : g === 6 ? [['Area', [sq, c('Rectangle', 'A = lw'), par, tri]], ['Volume', [box, cube, prism]], faces, ...six('')]
  : g === 7 ? [['Area and circumference', [c('Rectangle', 'A = lw'), par, tri, trap, ...circ]], ['Volume', [box, prism]], faces, ...six('')]
  : g === 8 ? [['Area and circumference', [c('Rectangle', 'A = lw'), par, tri, trap, ...circ]], ['Volume', [box, prism, cyl, cone, ball]], faces, pyth,
      ['Lines', [c('Slope', 'm = (y₂ − y₁) ÷ (x₂ − x₁)'), c('Slope-intercept form', 'y = mx + b'), c('Standard form', 'Ax + By = C')]], ...six('')] : [], 'the MCAP reference sheet for this grade', g => +g >= 6 ? 'It covers the same topics as the MCAP reference sheet for this grade' : '');
/* New York */
const nyL = [c('1 yard', '3 feet'), mile[0]];
const nyX = ['Between systems', [c('1 inch', '2.54 centimeters'), c('1 meter', '39.37 inches'), c('1 mile', '1.609 kilometers'), c('1 kilometer', '0.6214 mile'), c('1 gallon', '3.785 liters'), c('1 liter', '0.2642 gallon'), c('1 pound', '0.454 kilogram'), c('1 kilogram', '2.2 pounds')]];
const nyC = [[L, nyL], [W, wt], [V, cap]];
set('NY', g => g === 5 ? [['Volume', [box]], [L, [nyL[0], ...mile]], [W, [...wt, c('1 kilogram', '1,000 grams')]], [V, [...cap, c('1 liter', '1,000 milliliters')]]]
  : g === 6 ? [['Area', [tri]], ['Volume', [box]], [L, nyL], [W, [...wt, c('1 kilogram', '1,000 grams')]], [V, [...cap, c('1 liter', '1,000 milliliters')]]]
  : g === 7 ? [['Area and circumference', [tri, par, trap, ...circ]], ['Volume', [prism]], ['Money', [c('Simple interest', 'I = prt')]], ...nyC, nyX]
  : g === 8 ? [['Area and circumference', [tri, par, trap, ...circ]], ['Volume', [prism, cyl, cone, ball]], pyth, ...nyC, nyX] : [], 'New York’s math reference sheet for this grade');
/* Tennessee */
const metL = [c('1 centimeter', '10 millimeters'), c('1 meter', '100 centimeters'), c('1 kilometer', '1,000 meters')], cusL = [c('1 foot', '12 inches'), c('1 yard', '3 feet')];
const tnC = [[L, [...cusL, ...mile, ...metL]], [W, [...wt, c('1 gram', '1,000 milligrams'), c('1 kilogram', '1,000 grams')]], [V, [...cap, c('1 liter', '1,000 milliliters')]], ['Time', [c('1 minute', '60 seconds'), c('1 hour', '60 minutes'), c('1 hour', '3,600 seconds')]]];
set('TN', g => g === 5 ? tnC : g === 6 ? [['Area', [tri]], ...tnC]
  : g === 7 ? [['Area', [par, trap, tri]], ['Volume', [cube, box]], ['Surface area', [c('Cube', 'SA = 6s²'), c('Right rectangular prism', 'SA = 2(lw + lh + hw)')]], ...tnC]
  : g === 8 ? [['Area', [par, trap, tri]], ['Volume', [cone, cyl, prism, ball]], ...tnC] : [], 'the TCAP reference sheet for this grade');
/* Pennsylvania: conversions in grades 4 and 5, formulas from grade 4 */
const paT = [c('1 year', '12 months'), c('1 year', '52 weeks'), c('1 year', '365 days'), c('1 week', '7 days'), c('1 day', '24 hours'), c('1 hour', '60 minutes'), c('1 minute', '60 seconds')];
set('PA', g => g === 4 ? [['Rectangle', [c('Perimeter', 'P = 2l + 2w'), c('Area', 'A = l × w')]], [L, [...cusL, c('1 meter', '100 centimeters'), c('1 kilometer', '1,000 meters')]], [W, [wt[0], c('1 kilogram', '1,000 grams')]], [V, [...cap.slice(1), c('1 liter', '1,000 milliliters')]], ['Time', paT]]
  : g === 5 ? [['Volume', [c('Right rectangular prism', 'V = l × w × h'), c('Cube', 'V = s × s × s')]], [L, [...cusL, ...mile, ...metL]], [W, [...wt, c('1 gram', '1,000 milligrams'), c('1 kilogram', '1,000 grams')]], [V, [...cap, c('1 liter', '1,000 milliliters')]], ['Time', [c('1 century', '10 decades'), c('1 decade', '10 years'), ...paT]]]
  : g === 6 ? [['Area', [c('Rectangle', 'A = lw'), sq, par, tri, trap]], ['Volume', [c('Right rectangular prism', 'V = lwh'), cube]], ['Surface area', [c('Right rectangular prism', 'SA = 2lw + 2lh + 2wh'), c('Cube', 'SA = 6s²'), c('Triangular prism', 'add the areas of the 2 triangles and the 3 rectangles')]]]
  : g === 7 ? [['Area and circumference', [tri, sq, c('Rectangle', 'A = lw'), trap, par, ...circ]], ['Volume', [c('Right rectangular prism', 'V = lwh'), cube, c('Triangular prism', 'V = ½bhw'), prism]], ['Surface area', [c('Right rectangular prism', 'SA = 2lw + 2lh + 2wh'), c('Cube', 'SA = 6s²'), c('Triangular prism', 'SA = bh + aw + bw + cw'), c('Any prism', 'SA = Ph + 2B')]], ['Money', [c('Simple interest', 'I = Prt')]]]
  : g === 8 ? [['Exponents', [c('Same base, multiply', 'aᵐ · aⁿ = aᵐ⁺ⁿ'), c('Same base, divide', 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ'), c('Power of a power', '(aᵐ)ⁿ = aᵐⁿ'), c('Negative exponent', 'a⁻ⁿ = 1/aⁿ')]], ['Lines', [c('Slope', 'm = (y₂ − y₁) ÷ (x₂ − x₁)'), c('Slope-intercept form', 'y = mx + b')]],
      pyth, ['Distance between two points', [c('Distance', 'd = √((x₂ − x₁)² + (y₂ − y₁)²)')]], ['Volume', [cone, cyl, ball]]] : [], 'the PSSA formula sheet for this grade', g => +g >= 6 ? 'It covers the same topics as the PSSA formula sheet for this grade' : '');
/* South Carolina */
const scM = [c('1 centimeter', '10 millimeters'), c('1 meter', '100 centimeters'), c('1 kilometer', '1,000 meters')], scV = [c('1 centiliter', '10 milliliters'), c('1 liter', '100 centiliters'), c('1 kiloliter', '1,000 liters')], scW = [c('1 centigram', '10 milligrams'), c('1 gram', '100 centigrams'), c('1 kilogram', '1,000 grams')];
const scT = ['Time', [c('1 minute', '60 seconds'), c('1 hour', '60 minutes')]];
set('SC', g => g === 4 ? [[L, cusL], [V, cap], ['Weight', [wt[0]]]] : g === 5 ? [[L, [...cusL, ...scM]], [V, [...cap, ...scV]], [W, [wt[0], ...scW]], scT]
  : g === 6 || g === 7 ? [[L, [...cusL, mile[0], ...scM]], [V, [...cap, ...scV]], [W, [...wt, ...scW]], scT, ...(g === 7 ? [['Between systems (about)', [c('1 inch', '2.54 centimeters'), c('1 mile', '1.609 kilometers'), c('1 quart', '0.946 liter'), c('1 teaspoon', '4.929 milliliters'), c('1 pound', '0.454 kilogram'), c('1 mile per hour', '1.609 kilometers per hour')]]] : [])]
  : g === 8 ? [['Volume', [cone, cyl, ball]], pyth] : [], 'the SC READY reference sheet for this grade');
/* Virginia: one sheet for middle school */
set('VA', g => g >= 6 ? [['Perimeter and area', [c('Rectangle', 'P = 2l + 2w and A = lw'), c('Square', 'P = 4s and A = s²'), par, tri, trap, ...circ]], pyth, ['Volume', [c('Right rectangular prism', 'V = lwh'), prism, cyl, cone, c('Pyramid', 'V = ⅓Bh'), ball]],
  ['Surface area', [c('Right rectangular prism', 'SA = 2lw + 2lh + 2wh'), c('Any prism', 'SA = hp + 2B (p = perimeter of the base)'), c('Cylinder', 'SA = 2πr² + 2πrh'), c('Cone', 'SA = πr² + πrl (l = slant height)'), c('Sphere', 'SA = 4πr²')]], ['Pi', [c('π', 'about 3.14 or 22/7')]]] : [], 'Virginia’s Middle School Mathematics Formula Sheet');
/* Kansas */
const ksT = [c('1 hour', '60 minutes'), c('1 minute', '60 seconds')], ks = [[L, [mile[0], ...cusL, ...metL]], [W, [...wt, c('1 kilogram', '1,000 grams')]], [V, [...cap, c('1 liter', '1,000 milliliters')]], ['Time', [c('1 week', '7 days'), c('1 day', '24 hours'), ...ksT]]];
const ksA = [par, c('Rectangle', 'A = lw'), sq, tri], ksS = 'SA = 2B + Ph (P = perimeter of the base)';
set('KS', g => g === 4 ? [['Rectangle', [c('Perimeter', 'P = 2 × (l + w)'), c('Area', 'A = l × w')]], [L, [mile[0], ...cusL, c('1 meter', '100 centimeters'), c('1 kilometer', '1,000 meters')]], [W, [wt[0], c('1 kilogram', '1,000 grams')]], [V, [...cap.slice(1), c('1 liter', '1,000 milliliters')]], ['Time', ksT]]
  : g === 5 ? [['Area', [c('Rectangle', 'A = l × w')]], ['Volume', [c('Right rectangular prism', 'V = l × w × h or V = B × h')]], ...ks]
  : g === 6 ? [['Area', ksA], ['Volume', [box, cube]], ...ks]
  : g === 7 ? [['Area and circumference', [...ksA, trap, ...circ]], ['Volume', [cube, prism, c('Cylinder', 'V = Bh')]], ['Surface area', [c('Prism or cylinder', ksS)]], ...ks]
  : g === 8 ? [['Area and circumference', [...ksA, trap, ...circ]], ['Volume', [cube, prism, c('Cylinder', 'V = Bh'), c('Cone or pyramid', 'V = ⅓Bh'), ball]], ['Surface area', [c('Prism or cylinder', ksS), c('Cone or pyramid', 'SA = B + ½Pl (l = slant height)'), c('Sphere', 'SA = 4πr²')]],
      pyth, ['Lines', [c('Slope', 'm = (y₂ − y₁) ÷ (x₂ − x₁)'), c('Slope-intercept form', 'y = mx + b')]], ['Part of a circle', [c('Arc length', 's = 2πr × (angle ÷ 360)'), c('Area of a sector', 'A = πr² × (angle ÷ 360)')]], ...ks] : [], 'the KAP resource sheet for this grade');
/* Alaska */
const ak = [[L, mile], [V, [...cap, c('1 milliliter', '1 cubic centimeter')]], ['Weight', wt]];
set('AK', g => g === 5 ? [['Volume', [c('Right rectangular prism', 'V = l × w × h or V = B × h')]], ...ak] : g === 6 ? [['Area', [tri]], ['Volume', [box]], ...ak]
  : g === 7 ? [['Area and circumference', [tri, par, ...circ]], ['Volume', [prism]], ...ak] : g === 8 ? [['Area and circumference', [tri, par, ...circ]], ['Volume', [prism, cyl, cone, ball]], pyth, ...ak] : [], 'the AK STAR formula sheet for this grade');
/* Alabama */
const alC = [[L, [...cusL, mile[0], c('1 centimeter', '10 millimeters'), c('1 meter', '100 centimeters'), c('1 meter', '1,000 millimeters'), c('1 kilometer', '1,000 meters')]], [V, [...cap, c('1 liter', '1,000 milliliters'), cm3]], [W, [...wt, c('1 gram', '1,000 milligrams'), c('1 kilogram', '1,000 grams')]]];
set('AL', g => g === 4 ? [['Rectangle', [c('Perimeter', 'P = 2l + 2w'), c('Area', 'A = l × w')]], [L, [...cusL, c('1 meter', '100 centimeters'), c('1 kilometer', '1,000 meters')]], [V, [...cap.slice(1), c('1 liter', '1,000 milliliters')]], [W, [wt[0], c('1 kilogram', '1,000 grams')]], ['Time', ksT]]
  : g === 5 ? [['Rectangle', [c('Perimeter', 'P = 2l + 2w or P = 2(l + w)'), c('Area', 'A = l × w')]], ['Volume', [c('Right rectangular prism', 'V = l × w × h or V = B × h')]], ...alC]
  : g >= 6 ? [['Area and circumference', [tri, trap, par, c('Rectangle', 'A = lw'), sq, ...circ]], ['Volume', [c('Right rectangular prism', 'V = lwh'), prism, cyl, c('Pyramid', 'V = ⅓Bh'), cone, ball]], ['Surface area', [c('Right rectangular prism', 'SA = 2(wh + lh + lw)'), c('Cylinder', 'SA = 2πrh + 2πr²')]],
      ['Angles and right triangles', [c('Angles inside a polygon with n sides', '180° × (n − 2)'), pyth[1][0]]], ['Lines', [c('Slope', '(y₂ − y₁) ÷ (x₂ − x₁)'), c('Slope-intercept form', 'y = mx + b'), c('Point-slope form', 'y − y₁ = m(x − x₁)'), c('Standard form', 'Ax + By = C')]], ['Money and distance', [c('Simple interest', 'principal × rate × time'), c('Distance', 'rate × time')]], ...alC] : [],
  'Alabama’s math reference sheet for this grade', g => +g === 4 ? 'Alabama gives a sheet in this grade. The one on test day may look a little different' : '');
/* Maine: one sheet for every grade. Its high school parts (sine, cosine, tangent, standard deviation) are left out. */
set('ME', g => [['Perimeter and circumference', [c('Perimeter', 'add the lengths of all the sides'), circ[1]]], ['Area', [tri, rect, circ[0]]], ['Volume', [box, c('Any right prism', 'V = Bh (B = area of the base)'), cyl, cone, ball, c('Pyramid', 'V = ⅓Bh')]], ['Surface area', [c('Any solid', 'add the areas of all the faces and curved parts')]],
  pyth, ['Lines', [c('Slope', 'm = (y₂ − y₁) ÷ (x₂ − x₁)'), c('Equation of a line', 'y = mx + b')]], ['Data', [c('Mean', 'add all the values, then divide by how many there are'), c('Interquartile range (IQR)', 'Q3 − Q1')]]],
  '', g => +g < 8 ? 'Maine gives the same sheet to every grade, so parts of it are for older students' : 'It has the same formulas as Maine’s sheet for this grade');
/* Minnesota */
const lines = [c('Slope', 'm = (y₂ − y₁) ÷ (x₂ − x₁)'), c('Slope-intercept form', 'y = mx + b'), c('Point-slope form', 'y − y₁ = m(x − x₁)'), c('Standard form', 'Ax + By = C')];
set('MN', g => g === 5 ? [['Area', [c('Rectangle or parallelogram', 'A = b × h'), c('Triangle', 'A = ½ × b × h')]]]
  : g === 6 ? [['Area', [c('Rectangle or parallelogram', 'A = bh'), tri, trap]], ['Volume', [prism]], ['Angles', [c('Sum of the angles in a shape with n sides', 's = 180(n − 2)')]]]
  : g === 7 ? [['Circles', [circ[0], c('Circumference', 'C = πd')]], ['Prisms and cylinders', [c('Surface area', 'SA = ph + 2B (p = perimeter of the base, B = area of the base)'), c('Volume', 'V = Bh (B = area of the base)')]]]
  : g === 8 ? [pyth, ['Lines and points', [c('Distance formula', 'd = √((x₂ − x₁)² + (y₂ − y₁)²)'), ...lines]], ['Sequences', [c('Arithmetic sequence', 'f(x) = mx + b'), c('Geometric sequence', 'f(x) = a(b)ˣ')]]] : [], 'the MCA formula sheet for this grade');
/* Wyoming */
const wyL = [c('1 yard', '3 feet'), c('1 foot', '12 inches')], wySix = six('').map(([h, r]) => [h, h === L ? [...r, ...wyL] : r]);
set('WY', g => g === 4 ? [['Area', [c('Rectangle', 'A = l × w')]], [L, [...mile, ...wyL]], [W, wt], [V, [...cap, cm3]]]
  : g === 5 || g === 6 ? [['Area', [tri]], ['Volume', [c('Right rectangular prism', 'V = B × h or V = l × w × h')]], ...wySix]
  : g >= 7 ? [['Area and circumference', [tri, par, ...circ]], ['Volume', [prism, cyl, ball, cone]], ...wySix] : [], 'the WY-TOPP reference sheet for this grade');
/* A sheet is given, but we could not read its exact facts: the general sheet, in these grades only. */
for (const [s, gs] of [['ND', [4, 5, 6, 7, 8]]]) if (T[s] && T[s].math) T[s].math.refG = gs;
/* No sheet in math. */
for (const s of ['NM', 'UT', 'AZ', 'CA', 'CT', 'DE', 'HI', 'ID', 'NV', 'SD', 'WA', 'OR', 'KY', 'MI', 'NC', 'NH', 'VT', 'WI', 'WV']) if (T[s] && T[s].math) T[s].math.ref = () => [];
}
