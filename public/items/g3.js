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
    why: "To round to the nearest hundred, find the two hundreds that 647 is between: 600 and 700.\nLook at the digit just to the right of the hundreds place, the tens digit: 4.\n4 is less than 5, so round down: 647 rounds to 600.\nWhy 5? 5 tens (650) is the halfway point between 600 and 700. 647 is below halfway, so it is closer to 600.",
    traps: { 1: "640 rounds to the nearest ten, and even then 647 rounds to 650.", 2: "650 is 647 rounded to the nearest ten, not hundred.", 3: "700 would need 5 or more tens. 647 only has 4 tens." }
  },
  {
    id: "g3m-0002", sample: true, skill: "owl.math.g3.add-multidigit", cat: "add", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.NSO.2.1" },
    stem: "Maya's class collected 1,286 cans on Monday and 958 cans on Tuesday. How many cans did they collect in all?",
    answer: 2244, unit: "cans",
    why: "\"In all\" means put both days together, so add: 1,286 + 958.\nLine up by place. Ones: 6 + 8 = 14. Write 4, carry 1 ten.\nTens: 8 + 5 + 1 = 14. Write 4, carry 1 hundred.\nHundreds: 2 + 9 + 1 = 12. Write 2, carry 1 thousand.\nThousands: 1 + 1 = 2. The total is 2,244 cans.\nWhy carry? Each place can only hold 0 to 9. 10 of one place make 1 of the next place."
  },
  {
    id: "g3m-0003", sample: true, skill: "owl.math.g3.number-forms", cat: "add", type: "multi", diff: 2,
    align: { "FL-BEST": "MA.3.NSO.1.1" },
    stem: "Select all of the ways to show the number 4,075.",
    choices: ["4,000 + 70 + 5", "four thousand seventy-five", "4,000 + 700 + 5", "40 hundreds + 7 tens + 5 ones", "four thousand seven hundred five"],
    answer: [0, 1, 3],
    why: "Break 4,075 into places: 4 thousands, 0 hundreds, 7 tens and 5 ones.\nA choice is right if its parts add up to 4,075. For example, 40 hundreds is the same as 4 thousands, because 10 hundreds make 1 thousand.\nA choice with 700 puts the 7 in the hundreds place. That makes 4,705, a different number.\nWhy does the 0 matter? It holds the hundreds place empty so the 7 stays in the tens place."
  },
  {
    id: "g3m-0004", sample: true, skill: "owl.math.g3.mult-facts-12", cat: "mult", type: "entry", diff: 1,
    align: { "FL-BEST": "MA.3.NSO.2.4" },
    stem: "A garden has 8 rows of tomato plants. There are 7 plants in each row. How many tomato plants are in the garden?",
    answer: 56, unit: "plants",
    why: "Every row has the same number of plants, so these are equal groups: 8 rows of 7.\nEqual groups mean multiply: 8 × 7.\nIf you don't know 8 × 7, split it: 8 × 5 = 40 and 8 × 2 = 16. Then 40 + 16 = 56.\nSo there are 56 tomato plants.\nWhy split? Facts with 5 and 2 are easier, and 5 + 2 = 7, so together they make 8 × 7."
  },
  {
    id: "g3m-0005", sample: true, skill: "owl.math.g3.two-step-word", cat: "add", type: "mc", diff: 3,
    align: { "FL-BEST": "MA.3.AR.1.2" },
    stem: "Leo buys 4 packs of stickers with 6 stickers in each pack. He gives 9 stickers to his sister. How many stickers does Leo have now?",
    choices: ["15", "19", "24", "33"], answer: 0,
    why: "Step 1: find how many stickers Leo buys. 4 packs of 6 is equal groups: 4 × 6 = 24 stickers.\nStep 2: he gives some away, so subtract: 24 − 9 = 15 stickers.\nLeo has 15 stickers left.\nWhy two steps? First find the total, then take away what he gave.",
    traps: { 1: "19 comes from adding 4 + 6 + 9. The packs need to be multiplied.", 2: "24 is only step 1. Leo still gives 9 away.", 3: "33 adds the 9 instead of taking it away." }
  },
  {
    id: "g3m-0006", sample: true, skill: "owl.math.g3.fraction-model", cat: "frac", type: "shade", diff: 1,
    align: { "FL-BEST": "MA.3.FR.1.2" },
    stem: "The rectangle is divided into 4 equal parts. Tap parts to shade exactly 3/4 of the rectangle.",
    parts: 4, answer: 3,
    why: "The bottom number, 4, tells how many equal parts make the whole. The rectangle has 4 parts.\nThe top number, 3, tells how many parts to shade.\nTap any 3 parts. 3/4 is 1/4 + 1/4 + 1/4.\nWhy any 3? The parts are equal, so any 3 of them cover the same amount."
  },
  {
    id: "g3m-0007", sample: true, skill: "owl.math.g3.compare-fractions", cat: "frac", type: "match", diff: 2,
    align: { "FL-BEST": "MA.3.FR.2.1" },
    stem: "Choose <, > or = to compare each pair of fractions.",
    rows: [["2/8", "2/3"], ["5/6", "3/6"], ["4/10", "4/5"]],
    answer: ["<", ">", "<"],
    why: "5/6 and 3/6 have the same bottom number, so the pieces are the same size. 5 pieces is more than 3 pieces: 5/6 > 3/6.\n2/8 and 2/3 have the same top number, so compare the piece size. Eighths are smaller than thirds: 2/8 < 2/3.\n4/10 and 4/5: tenths are smaller than fifths, so 4/10 < 4/5.\nWhy do bigger bottom numbers make smaller pieces? The whole is cut into more parts, so each part is smaller."
  },
  {
    id: "g3m-0008", sample: true, skill: "owl.math.g3.area-rectangle", cat: "mult", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.GR.2.2" },
    stem: "A rectangular rug is 6 feet long and 4 feet wide. What is the area of the rug?",
    fig: { k: "grid", w: 6, h: 4, lw: "6 feet", lh: "4 feet" },
    choices: ["10 square feet", "12 square feet", "20 square feet", "24 square feet"], answer: 3,
    why: "Area is how much space covers the inside, measured in square feet.\nFor a rectangle, multiply the length by the width: 6 × 4 = 24.\nThe rug's area is 24 square feet.\nWhy multiply? You can picture 4 rows with 6 one-foot squares in each row: 6 + 6 + 6 + 6 = 24.",
    traps: { 0: "10 adds the sides: 6 + 4. Area multiplies them.", 1: "12 is half of the area. Count all 4 rows of 6.", 2: "20 is the perimeter, the distance around: 6 + 4 + 6 + 4." }
  },
  {
    id: "g3m-0009", sample: true, skill: "owl.math.g3.read-pictograph", cat: "geo", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.DP.1.2" },
    stem: "The pictograph shows books read this month. Each star stands for 2 books. How many more books did Ana read than Ben?",
    fig: { k: "picto" }, answer: 4, unit: "books",
    why: "Check the key: each star stands for 2 books.\nAna has 5 stars: 5 × 2 = 10 books.\nBen has 3 stars: 3 × 2 = 6 books.\n\"How many more\" means subtract: 10 − 6 = 4 more books.\nWhy not 5 − 3 = 2? That counts stars, but each star is 2 books."
  },
  {
    id: "g3m-0010", sample: true, skill: "owl.math.g3.elapsed-time", cat: "geo", type: "entry", diff: 3,
    align: { "FL-BEST": "MA.3.M.2.2" },
    stem: "Soccer practice starts at 4:15 p.m. and ends at 5:05 p.m. How many minutes long is practice?",
    answer: 50, unit: "minutes",
    why: "Elapsed time is how much time passes from start to end. Count on from 4:15.\nFrom 4:15 to 5:00 (the next hour) is 45 minutes.\nFrom 5:00 to 5:05 is 5 more minutes.\nAdd the jumps: 45 + 5 = 50 minutes.\nWhy stop at 5:00? Whole hours are easy landmarks, so jumping there first makes counting simpler."
  },
  /* full-length test items */
  {
    id: "g3m-0011", skill: "owl.math.g3.compose-4digit", cat: "add", type: "entry", diff: 3,
    align: { "FL-BEST": "MA.3.NSO.1.2" },
    stem: "What number is made of 3 thousands, 14 hundreds, 6 tens and 2 ones?",
    answer: 4462, unit: "",
    why: "Find what each part is worth: 3 thousands = 3,000, 14 hundreds = 1,400, 6 tens = 60, 2 ones = 2.\nAdd the parts: 3,000 + 1,400 + 60 + 2 = 4,462.\nWhy not 31,462? 14 hundreds is more than 10 hundreds. 10 hundreds make 1 thousand, so 14 hundreds is 1 thousand and 4 hundreds."
  },
  {
    id: "g3m-0012", skill: "owl.math.g3.order-4digit", cat: "add", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.NSO.1.3" },
    stem: "Which list shows the numbers in order from least to greatest?",
    choices: ["5,309   5,390   5,093", "5,093   5,309   5,390", "5,390   5,309   5,093", "5,309   5,093   5,390"], answer: 1,
    why: "Compare numbers place by place, starting from the left.\nAll three have 5 thousands, so look at the hundreds. 5,093 has 0 hundreds, so it is the least.\n5,309 and 5,390 both have 3 hundreds, so look at the tens: 0 tens is less than 9 tens.\nOrder from least to greatest: 5,093, 5,309, 5,390.\nWhy start on the left? The leftmost digit is worth the most.",
    traps: { 2: "This list goes from greatest to least, the opposite order." }
  },
  {
    id: "g3m-0013", skill: "owl.math.g3.subtract-multidigit", cat: "add", type: "entry", diff: 3,
    align: { "FL-BEST": "MA.3.NSO.2.1" },
    stem: "A stadium has 3,000 seats. 1,458 seats are filled. How many seats are empty?",
    answer: 1542, unit: "seats",
    why: "Empty seats = all seats − filled seats: 3,000 − 1,458.\nSubtracting across zeros is tricky, so count up from 1,458 instead.\n1,458 + 42 = 1,500. Then 1,500 + 1,500 = 3,000.\nAdd the jumps: 42 + 1,500 = 1,542 empty seats.\nCheck: 1,458 + 1,542 = 3,000."
  },
  {
    id: "g3m-0014", skill: "owl.math.g3.even-odd", cat: "add", type: "multi", diff: 1,
    align: { "FL-BEST": "MA.3.AR.3.1" },
    stem: "Select all of the odd numbers.",
    choices: ["347", "580", "913", "1,000", "25"], answer: [0, 2, 4],
    why: "Only the ones digit decides if a number is odd or even.\nNumbers ending in 1, 3, 5, 7 or 9 are odd: 347, 913 and 25.\nNumbers ending in 0, 2, 4, 6 or 8 are even.\nWhy only the ones digit? Tens, hundreds and thousands can always be split into 2 equal groups, so only the ones can leave one left over."
  },
  {
    id: "g3m-0015", skill: "owl.math.g3.number-patterns", cat: "add", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.AR.3.3" },
    stem: "Look at the pattern: 7, 15, 23, 31, ... What is the next number?",
    answer: 39, unit: "",
    why: "Find the rule: 15 − 7 = 8 and 23 − 15 = 8. The rule is add 8.\nUse the rule on the last number: 31 + 8 = 39.\nWhy check two jumps? If two jumps match, the rule is real."
  },
  {
    id: "g3m-0016", skill: "owl.math.g3.mult-by-tens", cat: "mult", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.NSO.2.3" },
    stem: "A store has 6 boxes of crayons with 40 crayons in each box. How many crayons are there?",
    choices: ["24", "46", "240", "2,400"], answer: 2,
    why: "6 boxes with 40 in each is equal groups: 6 × 40.\n40 is 4 tens. So 6 × 40 is 6 × 4 tens = 24 tens.\n24 tens = 240 crayons.\nWhy the zero? Each ten is worth 10, so the answer is 10 times bigger than 6 × 4.",
    traps: { 0: "24 is 6 × 4. Each box has 40, not 4.", 1: "46 adds 6 + 40. Equal groups means multiply.", 3: "2,400 is 6 × 400, one zero too many." }
  },
  {
    id: "g3m-0017", skill: "owl.math.g3.divide-facts-12", cat: "mult", type: "entry", diff: 1,
    align: { "FL-BEST": "MA.3.NSO.2.4" },
    stem: "36 students line up in teams of 4. How many teams are there?",
    answer: 9, unit: "teams",
    why: "Making teams of 4 means splitting 36 into groups of 4: 36 ÷ 4.\nThink: 4 times what number makes 36? Skip-count by 4s: 4, 8, 12, 16, 20, 24, 28, 32, 36.\nThat is 9 jumps, so there are 9 teams.\nCheck: 9 × 4 = 36."
  },
  {
    id: "g3m-0018", skill: "owl.math.g3.distributive", cat: "mult", type: "mc", diff: 3,
    align: { "FL-BEST": "MA.3.AR.1.1" },
    stem: "Which expression has the same value as 7 × 8?",
    choices: ["(7 × 5) + (7 × 3)", "(7 × 5) + (8 × 3)", "7 × 5 + 3", "(7 + 5) × (7 + 3)"], answer: 0,
    why: "Split 8 into two easier numbers: 8 = 5 + 3.\nMultiply 7 by each part: 7 × 5 = 35 and 7 × 3 = 21.\nAdd the parts: 35 + 21 = 56, which is the same as 7 × 8.\nWhy does this work? 7 groups of 8 is the same as 7 groups of 5 plus 7 groups of 3 (distributive property).",
    traps: { 1: "Both parts must be multiplied by 7. This gives 35 + 24 = 59.", 2: "This only multiplies the 5 by 7 and adds 3, which is 38." }
  },
  {
    id: "g3m-0019", skill: "owl.math.g3.true-false-equations", cat: "mult", type: "multi", diff: 2,
    align: { "FL-BEST": "MA.3.AR.2.2" },
    stem: "Select all of the equations that are true.",
    choices: ["6 × 7 = 42", "54 ÷ 9 = 6", "8 × 4 = 36", "63 ÷ 7 = 8", "3 × 12 = 36"], answer: [0, 1, 4],
    why: "Check each equation one at a time.\n6 × 7 = 42: true. 54 ÷ 9 = 6: true, because 9 × 6 = 54. 3 × 12 = 36: true.\n8 × 4 is 32, not 36: false. 63 ÷ 7 is 9, not 8: false.\nWhy check with multiplication? A division fact is true only if its times fact is true."
  },
  {
    id: "g3m-0020", skill: "owl.math.g3.missing-factor", cat: "mult", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.AR.2.3" },
    stem: "What number makes this equation true?  9 × ☐ = 72",
    answer: 8, unit: "",
    why: "The box is a missing factor: 9 times what number makes 72?\nSkip-count by 9s: 9, 18, 27, 36, 45, 54, 63, 72. That is 8 jumps.\nSo the missing number is 8.\nCheck: 9 × 8 = 72."
  },
  {
    id: "g3m-0021", skill: "owl.math.g3.multiples", cat: "mult", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.AR.3.2" },
    stem: "Which number is a multiple of 6?",
    choices: ["34", "46", "54", "64"], answer: 2,
    why: "A multiple of 6 is a number you say when you skip-count by 6.\nCount by 6s: 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66.\n54 is on the list (6 × 9 = 54), so it is a multiple of 6.\n34, 46 and 64 are not on the list, so they are not multiples of 6."
  },
  {
    id: "g3m-0022", skill: "owl.math.g3.area-unit-squares", cat: "mult", type: "entry", diff: 1,
    align: { "FL-BEST": "MA.3.GR.2.1" },
    stem: "Each small square is 1 square unit. What is the area of the rectangle?",
    fig: { k: "grid", w: 5, h: 3 },
    answer: 15, unit: "square units",
    why: "Area is the number of unit squares that cover the shape.\nThe rectangle has 3 rows with 5 squares in each row.\nMultiply instead of counting one by one: 3 × 5 = 15 square units.\nWhy multiply? 5 + 5 + 5 = 15 too. Multiplying is a fast way to add equal rows."
  },
  {
    id: "g3m-0023", skill: "owl.math.g3.unit-fractions", cat: "frac", type: "mc", diff: 1,
    align: { "FL-BEST": "MA.3.FR.1.1" },
    stem: "A pizza is cut into 8 equal slices. Sam eats 1 slice. What fraction of the pizza did Sam eat?",
    choices: ["1/8", "8/1", "1/7", "7/8"], answer: 0,
    why: "The whole pizza has 8 equal slices. That is the bottom number: 8.\nSam ate 1 slice. That is the top number: 1.\nSo Sam ate 1/8 of the pizza.\nWhy must the slices be equal? Fractions only work when every part is the same size.",
    traps: { 2: "1/7 counts the slices left, 7, instead of all 8 equal parts.", 3: "7/8 is the part Sam did not eat." }
  },
  {
    id: "g3m-0024", skill: "owl.math.g3.fraction-model", cat: "frac", type: "shade", diff: 1,
    align: { "FL-BEST": "MA.3.FR.1.1" },
    stem: "The rectangle is divided into 6 equal parts. Tap parts to shade exactly 1/6 of the rectangle.",
    parts: 6, answer: 1,
    why: "1/6 means 1 of 6 equal parts.\nThe rectangle already has 6 equal parts.\nShade just 1 part.\nWhy only one? The top number, 1, tells how many parts to shade."
  },
  {
    id: "g3m-0025", skill: "owl.math.g3.unit-fraction-sums", cat: "frac", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.FR.1.2" },
    stem: "Which fraction is equal to 1/3 + 1/3 + 1/3 + 1/3?",
    choices: ["4/3", "4/12", "1/12", "3/4"], answer: 0,
    why: "Each piece is 1/3, one third.\nYou are adding 4 of those pieces: 1/3 + 1/3 + 1/3 + 1/3.\nCount the pieces: 4 thirds, written 4/3.\nWhy doesn't the bottom number change? The pieces are still thirds. Only how many you have changes.",
    traps: { 1: "4/12 adds the bottom numbers too. When you add thirds, you still have thirds." }
  },
  {
    id: "g3m-0026", skill: "owl.math.g3.fraction-forms", cat: "frac", type: "mc", diff: 1,
    align: { "FL-BEST": "MA.3.FR.1.3" },
    stem: "Which fraction is read as \"seven fourths\"?",
    choices: ["4/7", "7/4", "7/40", "70/4"], answer: 1,
    why: "A fraction name says how many parts, then what size.\n\"Seven\" tells how many parts: that goes on top, 7.\n\"Fourths\" tells the size: the whole is cut into 4 parts. That goes on the bottom, 4.\nSo \"seven fourths\" is 7/4."
  },
  {
    id: "g3m-0027", skill: "owl.math.g3.compare-fractions", cat: "frac", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.FR.2.1" },
    stem: "Which fraction is the greatest?",
    choices: ["3/8", "3/4", "3/6", "3/10"], answer: 1,
    why: "All the fractions have the same top number, 3, so each is 3 pieces.\nNow compare the piece sizes. The smaller the bottom number, the bigger each piece.\nFourths are the biggest pieces here, so 3/4 is the greatest.\nWhy? A whole cut into 4 pieces has bigger pieces than one cut into more pieces.",
    traps: { 3: "10 is the biggest bottom number, but that means the smallest pieces." }
  },
  {
    id: "g3m-0028", skill: "owl.math.g3.equivalent-fractions", cat: "frac", type: "multi", diff: 2,
    align: { "FL-BEST": "MA.3.FR.2.2" },
    stem: "Select all of the fractions that are equal to 1/2.",
    choices: ["2/4", "3/6", "2/3", "4/8", "1/4"], answer: [0, 1, 3],
    why: "A fraction equals 1/2 when the top number is exactly half of the bottom number.\n2/4: 2 is half of 4, so yes. 3/6: 3 is half of 6, so yes. 4/8: 4 is half of 8, so yes.\nWhy? Half of the parts is the same as half of the whole."
  },
  {
    id: "g3m-0029", skill: "owl.math.g3.compare-fractions", cat: "frac", type: "match", diff: 2,
    align: { "FL-BEST": "MA.3.FR.2.1" },
    stem: "Choose <, > or = to compare each pair of fractions.",
    rows: [["4/6", "2/6"], ["1/3", "1/2"], ["3/4", "3/12"]],
    answer: [">", "<", ">"],
    why: "4/6 and 2/6: the pieces are the same size, and 4 pieces is more than 2, so 4/6 > 2/6.\n1/3 and 1/2: thirds are smaller than halves, so 1/3 < 1/2.\n3/4 and 3/12: fourths are much bigger than twelfths, so 3/4 > 3/12.\nWhy? More pieces in a whole means each piece is smaller."
  },
  {
    id: "g3m-0030", skill: "owl.math.g3.tell-time", cat: "geo", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.M.2.1" },
    stem: "What time does the clock show?",
    fig: { k: "clock", h: 3, m: 40 },
    choices: ["3:40", "8:15", "4:40", "3:08"], answer: 0,
    why: "Read the short hand first: the hour hand. It is past the 3 but not yet at the 4, so the hour is 3.\nRead the long hand: the minute hand. It points to the 8. Each number is 5 minutes: 8 × 5 = 40 minutes.\nThe time is 3:40.\nWhy is the hour 3 and not 4? The short hand has not reached the 4 yet.",
    traps: { 1: "This mixes up the hands. The short hand shows the hour.", 2: "The hour hand is close to 4 but has not reached it yet, so it is still 3 o'clock hour.", 3: "The long hand on the 8 means 40 minutes, not 8 minutes." }
  },
  {
    id: "g3m-0031", skill: "owl.math.g3.quadrilaterals", cat: "geo", type: "multi", diff: 2,
    align: { "FL-BEST": "MA.3.GR.1.2" },
    stem: "Select all of the shapes that always have 4 right angles.",
    choices: ["Square", "Rectangle", "Rhombus", "Trapezoid", "Parallelogram"], answer: [0, 1],
    why: "A right angle is a square corner, like the corner of a sheet of paper.\nSquares and rectangles always have 4 right angles.\nA rhombus, trapezoid or parallelogram can have right angles, but they do not have to, so they are not always right.\nWhy \"always\"? The shape must have right angles every time, no matter how it is drawn."
  },
  {
    id: "g3m-0032", skill: "owl.math.g3.symmetry", cat: "geo", type: "mc", diff: 1,
    align: { "FL-BEST": "MA.3.GR.1.3" },
    stem: "Which capital letter has a line of symmetry?",
    choices: ["F", "G", "A", "J"], answer: 2,
    why: "A line of symmetry is a fold line where both halves match exactly.\nFold A straight down the middle: the left half lands right on the right half.\nF, G and J cannot be folded into matching halves, so they have no line of symmetry."
  },
  {
    id: "g3m-0033", skill: "owl.math.g3.perimeter", cat: "geo", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.GR.2.3" },
    stem: "A garden is a rectangle 9 meters long and 5 meters wide. What is the perimeter of the garden?",
    answer: 28, unit: "meters",
    why: "Perimeter is the distance all the way around the garden.\nA rectangle has 2 lengths of 9 meters and 2 widths of 5 meters.\nAdd all four sides: 9 + 5 + 9 + 5 = 28 meters.\nWhy not 45? 9 × 5 = 45 is the area, the space inside, not the distance around."
  },
  {
    id: "g3m-0034", skill: "owl.math.g3.composite-area", cat: "geo", type: "entry", diff: 3,
    align: { "FL-BEST": "MA.3.GR.2.4" },
    stem: "A patio is made of two rectangles that do not overlap. One is 4 feet by 3 feet. The other is 2 feet by 5 feet. What is the total area of the patio?",
    answer: 22, unit: "square feet",
    why: "The patio is made of two rectangles, so find the area of each one, then add.\nFirst rectangle: 4 × 3 = 12 square feet.\nSecond rectangle: 2 × 5 = 10 square feet.\nAdd the areas: 12 + 10 = 22 square feet.\nWhy add? The two parts don't overlap, so together they cover the whole patio."
  },
  {
    id: "g3m-0035", skill: "owl.math.g3.measurement-word", cat: "geo", type: "entry", diff: 2,
    align: { "FL-BEST": "MA.3.M.1.2" },
    stem: "A jug has 8 liters of water. Mia pours out 3 liters, then adds 2 liters. How many liters are in the jug now?",
    answer: 7, unit: "liters",
    why: "Start with 8 liters in the jug.\nMia pours out 3 liters, so subtract: 8 − 3 = 5 liters.\nThen she adds 2 liters, so add: 5 + 2 = 7 liters.\nWhy this order? Follow the story: first pour out, then add."
  },
  {
    id: "g3m-0036", skill: "owl.math.g3.lines-rays", cat: "geo", type: "mc", diff: 2,
    align: { "FL-BEST": "MA.3.GR.1.1" },
    stem: "Which of these describes a ray?",
    choices: ["Part of a line with two endpoints", "Part of a line with one endpoint that goes on forever in one direction", "A straight path with no endpoints that goes on forever both ways", "Two lines that never cross"], answer: 1,
    why: "A ray starts at one endpoint and goes on forever in one direction.\nThink of light from a flashlight: it starts at the flashlight and keeps going.\nA line segment stops at both ends, and a line goes on forever in both directions.",
    traps: { 0: "Two endpoints describes a line segment.", 2: "No endpoints describes a line.", 3: "Lines that never cross are parallel lines." }
  }
];

window.OWL_BANK = window.OWL_BANK || {};
window.OWL_BANK['3'] = {
  short: 'FAST Math', test: 'FAST Mathematics practice', style: 'fast', minutes: 80,
  about: 'Covers all four FAST Grade 3 math areas, with the same kinds of questions as test day. Have scratch paper ready. Calculators are not used in Grade 3.',
  cats: window.OWL_CATS, items: window.OWL_ITEMS
};
