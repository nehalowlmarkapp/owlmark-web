/*
  Owlmark item bank sample: Grade 3 Math, 10 original items.
  Written for Owlmark. Not copied or adapted from any released or secure test item.

  Structure (state-agnostic, so the bank can be re-mapped):
  - skill: Owlmark's own skill id. Content is written against this, not against a state code.
  - align: one entry per state framework. Adding a state = adding a key here, no item rewrite.
  - cat: reporting category for the target test blueprint (FAST Grade 3 Math has four).
  - type: mc | multi | entry | match | shade, mirroring the computer-based item styles
    FAST describes (multiple choice, multiselect, equation editor, matching, fraction model).
  - diff: 1 easy, 2 medium, 3 hard (author's estimate until field data exists).

  B.E.S.T. codes and reporting categories checked on 2026-12-15 against FLDOE's
  Grade 3 B.E.S.T. benchmark list and FAST Mathematics Reporting Category Statements.
  sample: true marks the 10 items in the free sample. All items make the full-length test.
*/
window.OWL_CATS = {
  add: "Number sense and additive reasoning",
  mult: "Number sense and multiplicative reasoning",
  frac: "Fractional reasoning",
  geo: "Geometry, measurement and data"
};

window.OWL_ITEMS = [
  {
    id: "g3m-0001", sample: true, skill: "owl.math.g3.round-10-100", cat: "add", type: "mc", diff: 1,
    align: { "FL-BEST": "MA.3.NSO.1.4" },
    stem: "The school library has 647 books. What is 647 rounded to the nearest hundred?",
    choices: ["600", "640", "650", "700"], answer: 0,
    why: "Look at the tens digit. 647 has 4 tens, which is less than 5 tens, so it rounds down to 600.",
    traps: { 1: "640 rounds to the nearest ten, and even then 647 rounds to 650.", 2: "650 is 647 rounded to the nearest ten, not hundred.", 3: "700 would need 5 or more tens. 647 only has 4 tens." }
  },
  {
    id: "g3m-0002", sample: true, skill: "owl.math.g3.add-multidigit", cat: "add", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.NSO.2.1" },
    stem: "Maya's class collected 1,286 cans on Monday and 958 cans on Tuesday. How many cans did they collect in all?",
    answer: 2244, unit: "cans",
    why: "1,286 + 958: ones 6 + 8 = 14 (write 4, carry 1). Tens 8 + 5 + 1 = 14 (write 4, carry 1). Hundreds 2 + 9 + 1 = 12 (write 2, carry 1). Thousands 1 + 1 = 2. Total 2,244."
  },
  {
    id: "g3m-0003", sample: true, skill: "owl.math.g3.number-forms", cat: "add", type: "multi", diff: 2,
    align: { "FL-BEST": "MA.3.NSO.1.1" },
    stem: "Select all of the ways to show the number 4,075.",
    choices: ["4,000 + 70 + 5", "four thousand seventy-five", "4,000 + 700 + 5", "40 hundreds + 7 tens + 5 ones", "four thousand seven hundred five"],
    answer: [0, 1, 3],
    why: "4,075 has 4 thousands, 0 hundreds, 7 tens and 5 ones. 40 hundreds is the same as 4 thousands. The choices with 700 put the 7 in the hundreds place, which makes 4,705."
  },
  {
    id: "g3m-0004", sample: true, skill: "owl.math.g3.mult-facts-12", cat: "mult", type: "entry", diff: 1,
    align: { "FL-BEST": "MA.3.NSO.2.4" },
    stem: "A garden has 8 rows of tomato plants. There are 7 plants in each row. How many tomato plants are in the garden?",
    answer: 56, unit: "plants",
    why: "Equal rows means multiply: 8 × 7 = 56. One way to check: 8 × 5 = 40 and 8 × 2 = 16, and 40 + 16 = 56."
  },
  {
    id: "g3m-0005", sample: true, skill: "owl.math.g3.two-step-word", cat: "add", type: "mc", diff: 3,
    align: { "FL-BEST": "MA.3.AR.1.2" },
    stem: "Leo buys 4 packs of stickers with 6 stickers in each pack. He gives 9 stickers to his sister. How many stickers does Leo have now?",
    choices: ["15", "19", "24", "33"], answer: 0,
    why: "Step 1: 4 × 6 = 24 stickers. Step 2: 24 − 9 = 15 stickers left.",
    traps: { 1: "19 comes from adding 4 + 6 + 9. The packs need to be multiplied.", 2: "24 is only step 1. Leo still gives 9 away.", 3: "33 adds the 9 instead of taking it away." }
  },
  {
    id: "g3m-0006", sample: true, skill: "owl.math.g3.fraction-model", cat: "frac", type: "shade", diff: 1,
    align: { "FL-BEST": "MA.3.FR.1.2" },
    stem: "The rectangle is divided into 4 equal parts. Tap parts to shade exactly 3/4 of the rectangle.",
    parts: 4, answer: 3,
    why: "The bottom number, 4, tells how many equal parts make the whole. The top number, 3, tells how many parts to shade. 3/4 is 1/4 + 1/4 + 1/4."
  },
  {
    id: "g3m-0007", sample: true, skill: "owl.math.g3.compare-fractions", cat: "frac", type: "match", diff: 2,
    align: { "FL-BEST": "MA.3.FR.2.1" },
    stem: "Choose <, > or = to compare each pair of fractions.",
    rows: [["2/8", "2/3"], ["5/6", "3/6"], ["4/10", "4/5"]],
    answer: ["<", ">", "<"],
    why: "Same bottom number: compare the tops, so 5/6 > 3/6. Same top number: the bigger bottom number means smaller pieces, so 2/8 < 2/3 and 4/10 < 4/5."
  },
  {
    id: "g3m-0008", sample: true, skill: "owl.math.g3.area-rectangle", cat: "mult", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.GR.2.2" },
    stem: "A rectangular rug is 6 feet long and 4 feet wide. What is the area of the rug?",
    fig: { k: "grid", w: 6, h: 4, lw: "6 feet", lh: "4 feet" },
    choices: ["10 square feet", "12 square feet", "20 square feet", "24 square feet"], answer: 3,
    why: "Area of a rectangle is length × width: 6 × 4 = 24 square feet. You can also count the unit squares in the picture: 4 rows of 6.",
    traps: { 0: "10 adds the sides: 6 + 4. Area multiplies them.", 1: "12 is half of the area. Count all 4 rows of 6.", 2: "20 is the perimeter, the distance around: 6 + 4 + 6 + 4." }
  },
  {
    id: "g3m-0009", sample: true, skill: "owl.math.g3.read-pictograph", cat: "geo", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.DP.1.2" },
    stem: "The pictograph shows books read this month. Each star stands for 2 books. How many more books did Ana read than Ben?",
    fig: { k: "picto" }, answer: 4, unit: "books",
    why: "Ana has 5 stars: 5 × 2 = 10 books. Ben has 3 stars: 3 × 2 = 6 books. 10 − 6 = 4 more books. Counting stars alone (5 − 3 = 2) forgets that each star is 2 books."
  },
  {
    id: "g3m-0010", sample: true, skill: "owl.math.g3.elapsed-time", cat: "geo", type: "entry", diff: 3,
    align: { "FL-BEST": "MA.3.M.2.2" },
    stem: "Soccer practice starts at 4:15 p.m. and ends at 5:05 p.m. How many minutes long is practice?",
    answer: 50, unit: "minutes",
    why: "From 4:15 to 5:00 is 45 minutes. From 5:00 to 5:05 is 5 more minutes. 45 + 5 = 50 minutes."
  },
  /* full-length test items */
  {
    id: "g3m-0011", skill: "owl.math.g3.compose-4digit", cat: "add", type: "entry", diff: 3,
    align: { "FL-BEST": "MA.3.NSO.1.2" },
    stem: "What number is made of 3 thousands, 14 hundreds, 6 tens and 2 ones?",
    answer: 4462, unit: "",
    why: "14 hundreds is 1,400. So the number is 3,000 + 1,400 + 60 + 2 = 4,462. Watch out: writing the digits in a row (31,462) ignores that 14 hundreds regroups to 1 thousand 4 hundreds."
  },
  {
    id: "g3m-0012", skill: "owl.math.g3.order-4digit", cat: "add", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.NSO.1.3" },
    stem: "Which list shows the numbers in order from least to greatest?",
    choices: ["5,309   5,390   5,093", "5,093   5,309   5,390", "5,390   5,309   5,093", "5,309   5,093   5,390"], answer: 1,
    why: "All three have 5 thousands. Compare hundreds: 5,093 has 0 hundreds, so it is least. 5,309 and 5,390 both have 3 hundreds; compare tens: 0 tens is less than 9 tens. Order: 5,093, 5,309, 5,390.",
    traps: { 2: "This list goes from greatest to least, the opposite order." }
  },
  {
    id: "g3m-0013", skill: "owl.math.g3.subtract-multidigit", cat: "add", type: "entry", diff: 3,
    align: { "FL-BEST": "MA.3.NSO.2.1" },
    stem: "A stadium has 3,000 seats. 1,458 seats are filled. How many seats are empty?",
    answer: 1542, unit: "seats",
    why: "3,000 − 1,458 = 1,542. Subtracting across zeros is easier if you count up: 1,458 + 42 = 1,500, then + 1,500 = 3,000. 42 + 1,500 = 1,542."
  },
  {
    id: "g3m-0014", skill: "owl.math.g3.even-odd", cat: "add", type: "multi", diff: 1,
    align: { "FL-BEST": "MA.3.AR.3.1" },
    stem: "Select all of the odd numbers.",
    choices: ["347", "580", "913", "1,000", "25"], answer: [0, 2, 4],
    why: "Only the ones digit decides. Numbers ending in 1, 3, 5, 7 or 9 are odd: 347, 913 and 25. Numbers ending in 0, 2, 4, 6 or 8 are even."
  },
  {
    id: "g3m-0015", skill: "owl.math.g3.number-patterns", cat: "add", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.AR.3.3" },
    stem: "Look at the pattern: 7, 15, 23, 31, ... What is the next number?",
    answer: 39, unit: "",
    why: "Each number is 8 more than the one before (15 − 7 = 8). 31 + 8 = 39."
  },
  {
    id: "g3m-0016", skill: "owl.math.g3.mult-by-tens", cat: "mult", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.NSO.2.3" },
    stem: "A store has 6 boxes of crayons with 40 crayons in each box. How many crayons are there?",
    choices: ["24", "46", "240", "2,400"], answer: 2,
    why: "6 × 40 is 6 groups of 4 tens, which is 24 tens. 24 tens = 240.",
    traps: { 0: "24 is 6 × 4. Each box has 40, not 4.", 1: "46 adds 6 + 40. Equal groups means multiply.", 3: "2,400 is 6 × 400, one zero too many." }
  },
  {
    id: "g3m-0017", skill: "owl.math.g3.divide-facts-12", cat: "mult", type: "entry", diff: 1,
    align: { "FL-BEST": "MA.3.NSO.2.4" },
    stem: "36 students line up in teams of 4. How many teams are there?",
    answer: 9, unit: "teams",
    why: "36 ÷ 4 = 9, because 9 × 4 = 36."
  },
  {
    id: "g3m-0018", skill: "owl.math.g3.distributive", cat: "mult", type: "mc", diff: 3,
    align: { "FL-BEST": "MA.3.AR.1.1" },
    stem: "Which expression has the same value as 7 × 8?",
    choices: ["(7 × 5) + (7 × 3)", "(7 × 5) + (8 × 3)", "7 × 5 + 3", "(7 + 5) × (7 + 3)"], answer: 0,
    why: "Break 8 into 5 + 3 and multiply both parts by 7: (7 × 5) + (7 × 3) = 35 + 21 = 56, and 7 × 8 = 56.",
    traps: { 1: "Both parts must be multiplied by 7. This gives 35 + 24 = 59.", 2: "This only multiplies the 5 by 7 and adds 3, which is 38." }
  },
  {
    id: "g3m-0019", skill: "owl.math.g3.true-false-equations", cat: "mult", type: "multi", diff: 2,
    align: { "FL-BEST": "MA.3.AR.2.2" },
    stem: "Select all of the equations that are true.",
    choices: ["6 × 7 = 42", "54 ÷ 9 = 6", "8 × 4 = 36", "63 ÷ 7 = 8", "3 × 12 = 36"], answer: [0, 1, 4],
    why: "6 × 7 = 42, 54 ÷ 9 = 6 and 3 × 12 = 36 are true. 8 × 4 is 32, not 36. 63 ÷ 7 is 9, not 8."
  },
  {
    id: "g3m-0020", skill: "owl.math.g3.missing-factor", cat: "mult", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.AR.2.3" },
    stem: "What number makes this equation true?  9 × ☐ = 72",
    answer: 8, unit: "",
    why: "Think: 9 times what is 72? 72 ÷ 9 = 8, and 9 × 8 = 72."
  },
  {
    id: "g3m-0021", skill: "owl.math.g3.multiples", cat: "mult", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.AR.3.2" },
    stem: "Which number is a multiple of 6?",
    choices: ["34", "46", "54", "64"], answer: 2,
    why: "54 = 6 × 9, so 54 is a multiple of 6. Counting by 6s: 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66. 34, 46 and 64 are not on the list."
  },
  {
    id: "g3m-0022", skill: "owl.math.g3.area-unit-squares", cat: "mult", type: "entry", diff: 1,
    align: { "FL-BEST": "MA.3.GR.2.1" },
    stem: "Each small square is 1 square unit. What is the area of the rectangle?",
    fig: { k: "grid", w: 5, h: 3 },
    answer: 15, unit: "square units",
    why: "There are 3 rows of 5 squares. 5 + 5 + 5 = 15, or 3 × 5 = 15 square units."
  },
  {
    id: "g3m-0023", skill: "owl.math.g3.unit-fractions", cat: "frac", type: "mc", diff: 1,
    align: { "FL-BEST": "MA.3.FR.1.1" },
    stem: "A pizza is cut into 8 equal slices. Sam eats 1 slice. What fraction of the pizza did Sam eat?",
    choices: ["1/8", "8/1", "1/7", "7/8"], answer: 0,
    why: "The whole pizza has 8 equal parts, so the bottom number is 8. Sam ate 1 part, so the top number is 1: 1/8.",
    traps: { 2: "1/7 counts the slices left, 7, instead of all 8 equal parts.", 3: "7/8 is the part Sam did not eat." }
  },
  {
    id: "g3m-0024", skill: "owl.math.g3.fraction-model", cat: "frac", type: "shade", diff: 1,
    align: { "FL-BEST": "MA.3.FR.1.1" },
    stem: "The rectangle is divided into 6 equal parts. Tap parts to shade exactly 1/6 of the rectangle.",
    parts: 6, answer: 1,
    why: "1/6 means one of 6 equal parts. Shade just one part."
  },
  {
    id: "g3m-0025", skill: "owl.math.g3.unit-fraction-sums", cat: "frac", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.FR.1.2" },
    stem: "Which fraction is equal to 1/3 + 1/3 + 1/3 + 1/3?",
    choices: ["4/3", "4/12", "1/12", "3/4"], answer: 0,
    why: "You are adding four pieces that are each 1/3. Four thirds is written 4/3. The size of the pieces (thirds) does not change.",
    traps: { 1: "4/12 adds the bottom numbers too. When you add thirds, you still have thirds." }
  },
  {
    id: "g3m-0026", skill: "owl.math.g3.fraction-forms", cat: "frac", type: "mc", diff: 1,
    align: { "FL-BEST": "MA.3.FR.1.3" },
    stem: "Which fraction is read as \"seven fourths\"?",
    choices: ["4/7", "7/4", "7/40", "70/4"], answer: 1,
    why: "The number of parts (seven) goes on top. The size of the parts (fourths) goes on the bottom: 7/4."
  },
  {
    id: "g3m-0027", skill: "owl.math.g3.compare-fractions", cat: "frac", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.FR.2.1" },
    stem: "Which fraction is the greatest?",
    choices: ["3/8", "3/4", "3/6", "3/10"], answer: 1,
    why: "All the tops are 3, so each fraction is 3 pieces. Fourths are the biggest pieces of these, so 3/4 is greatest.",
    traps: { 3: "10 is the biggest bottom number, but that means the smallest pieces." }
  },
  {
    id: "g3m-0028", skill: "owl.math.g3.equivalent-fractions", cat: "frac", type: "multi", diff: 2,
    align: { "FL-BEST": "MA.3.FR.2.2" },
    stem: "Select all of the fractions that are equal to 1/2.",
    choices: ["2/4", "3/6", "2/3", "4/8", "1/4"], answer: [0, 1, 3],
    why: "A fraction equals 1/2 when the top is half of the bottom: 2 is half of 4, 3 is half of 6, 4 is half of 8."
  },
  {
    id: "g3m-0029", skill: "owl.math.g3.compare-fractions", cat: "frac", type: "match", diff: 2,
    align: { "FL-BEST": "MA.3.FR.2.1" },
    stem: "Choose <, > or = to compare each pair of fractions.",
    rows: [["4/6", "2/6"], ["1/3", "1/2"], ["3/4", "3/12"]],
    answer: [">", "<", ">"],
    why: "4/6 > 2/6: same size pieces, more of them. 1/3 < 1/2: thirds are smaller than halves. 3/4 > 3/12: fourths are much bigger than twelfths."
  },
  {
    id: "g3m-0030", skill: "owl.math.g3.tell-time", cat: "geo", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.M.2.1" },
    stem: "What time does the clock show?",
    fig: { k: "clock", h: 3, m: 40 },
    choices: ["3:40", "8:15", "4:40", "3:08"], answer: 0,
    why: "The short hand is past the 3 but not yet at the 4, so the hour is 3. The long hand points to the 8, and 8 × 5 = 40 minutes. The time is 3:40.",
    traps: { 1: "This mixes up the hands. The short hand shows the hour.", 2: "The hour hand is close to 4 but has not reached it yet, so it is still 3 o'clock hour.", 3: "The long hand on the 8 means 40 minutes, not 8 minutes." }
  },
  {
    id: "g3m-0031", skill: "owl.math.g3.quadrilaterals", cat: "geo", type: "multi", diff: 2,
    align: { "FL-BEST": "MA.3.GR.1.2" },
    stem: "Select all of the shapes that always have 4 right angles.",
    choices: ["Square", "Rectangle", "Rhombus", "Trapezoid", "Parallelogram"], answer: [0, 1],
    why: "Squares and rectangles always have 4 right angles. A rhombus, trapezoid or parallelogram can have right angles, but they do not have to."
  },
  {
    id: "g3m-0032", skill: "owl.math.g3.symmetry", cat: "geo", type: "mc", diff: 1,
    align: { "FL-BEST": "MA.3.GR.1.3" },
    stem: "Which capital letter has a line of symmetry?",
    choices: ["F", "G", "A", "J"], answer: 2,
    why: "A line straight down the middle of A makes two matching halves. F, G and J cannot be folded into matching halves."
  },
  {
    id: "g3m-0033", skill: "owl.math.g3.perimeter", cat: "geo", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.GR.2.3" },
    stem: "A garden is a rectangle 9 meters long and 5 meters wide. What is the perimeter of the garden?",
    answer: 28, unit: "meters",
    why: "Perimeter is the distance around: 9 + 5 + 9 + 5 = 28 meters. 45 would be the area, not the perimeter."
  },
  {
    id: "g3m-0034", skill: "owl.math.g3.composite-area", cat: "geo", type: "entry", diff: 3,
    align: { "FL-BEST": "MA.3.GR.2.4" },
    stem: "A patio is made of two rectangles that do not overlap. One is 4 feet by 3 feet. The other is 2 feet by 5 feet. What is the total area of the patio?",
    answer: 22, unit: "square feet",
    why: "Find each area, then add. 4 × 3 = 12 and 2 × 5 = 10. 12 + 10 = 22 square feet."
  },
  {
    id: "g3m-0035", skill: "owl.math.g3.measurement-word", cat: "geo", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.M.1.2" },
    stem: "A jug has 8 liters of water. Mia pours out 3 liters, then adds 2 liters. How many liters are in the jug now?",
    answer: 7, unit: "liters",
    why: "Step 1: 8 − 3 = 5 liters. Step 2: 5 + 2 = 7 liters."
  },
  {
    id: "g3m-0036", skill: "owl.math.g3.lines-rays", cat: "geo", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.GR.1.1" },
    stem: "Which of these describes a ray?",
    choices: ["Part of a line with two endpoints", "Part of a line with one endpoint that goes on forever in one direction", "A straight path with no endpoints that goes on forever both ways", "Two lines that never cross"], answer: 1,
    why: "A ray starts at one endpoint and goes on forever in one direction, like light from a flashlight.",
    traps: { 0: "Two endpoints describes a line segment.", 2: "No endpoints describes a line.", 3: "Lines that never cross are parallel lines." }
  }
];

window.OWL_BANK = window.OWL_BANK || {};
window.OWL_BANK['3'] = {
  short: 'FAST Math', test: 'FAST Mathematics practice', style: 'fast', minutes: 80,
  about: 'Covers all four FAST Grade 3 math areas, with the same kinds of questions as test day. Have scratch paper ready. Calculators are not used in Grade 3.',
  cats: window.OWL_CATS, items: window.OWL_ITEMS
};
