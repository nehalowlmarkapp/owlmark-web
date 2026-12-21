/* "Explain your reasoning" math questions for full-length tests in states whose math test has written (constructed-response)
   questions, such as Colorado, New York, Pennsylvania, Massachusetts and Louisiana (prof.explain = how many per test, set
   in items/state-plat.js). The child types an answer; it is not scored by the app. The parent report shows the answer
   with a checklist and a sample strong answer, the same way reading essays are shown. Three kinds, like the reasoning
   and modeling tasks on those tests: find and fix a mistake, decide if a claim is true and justify it, and solve a
   multi-step problem while showing each step. All wording and numbers are our own. ids g3w-, g4w-, ...
   These never appear in topic sets or quick samples (explain: true keeps them out of the normal pools).
   Self-check: OWL_BANK._mathExplain.bad must be []. Loaded after m-tasks.js. */
{
const BANK = window.OWL_BANK;
const report = { added: {}, bad: [] }, N = {};
const LEN = 'Write 2 to 4 sentences. Show the math you used.';
function X(g, cat, stem, rubric, model){
  const key = String(g), id = `g${g}w-${String(N[g] = (N[g] || 0) + 1).padStart(4, '0')}`;
  if (!BANK[key] || !BANK[key].cats || !(cat in BANK[key].cats)){ report.bad.push(id + ': unknown category ' + cat); return; }
  if (rubric.length < 3 || model.length < 60) report.bad.push(id + ': needs a 3-line checklist and a full sample answer');
  BANK[key].items.push({ id, cat, type: 'write', explain: true, diff: 3, stem, rubric, model, len: LEN });
  report.added[key] = (report.added[key] || 0) + 1;
}
const each = (rows, f) => rows.forEach(r => f(...r));
const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');

/* ---------- Grade 3 ---------- */
each([[7, 8, 49, 5, 'Maya'], [6, 9, 36, 16, 'Theo']], (a, b, sq, add, who) => X(3, 'mult',
  `${who} says that ${a} × ${b} = ${sq + add}. ${who} explains, "I know ${a === 7 ? '7 × 7' : '6 × 6'} = ${sq}, so I added ${add} more." Explain the mistake in ${who}'s thinking. Then find the correct product and show how you know.`,
  [`Says what went wrong: ${b - a} more group${b - a > 1 ? 's' : ''} of ${a} ${b - a > 1 ? 'are' : 'is'} needed, not ${add} more.`, `Shows the correct work: ${sq} + ${(b - a) * a} = ${a * b}.`, `Gives the correct product, ${a * b}.`],
  `${who} started with a fact that is true, ${a} × ${a} = ${sq}. But ${a} × ${b} means ${b} groups of ${a}, which is ${b - a} more group${b - a > 1 ? 's' : ''} of ${a} than ${a} × ${a}. So ${who} should add ${(b - a) * a}, not ${add}: ${sq} + ${(b - a) * a} = ${a * b}. The correct product is ${a * b}.`));
each([[4, 3, 'pizza', 'Dan'], [8, 6, 'granola bar', 'Rosa']], (big, small, th, who) => X(3, 'frac',
  `${who} says that 1/${big} of a ${th} is more than 1/${small} of the same ${th}, because ${big} is greater than ${small}. Is ${who} correct? Explain your thinking. You may describe a drawing.`,
  [`Says ${who} is not correct.`, `Explains that cutting a whole into more equal pieces makes each piece smaller.`, `Compares the two fractions correctly: 1/${big} < 1/${small}.`],
  `${who} is not correct. The bottom number tells how many equal pieces the ${th} is cut into. If the same ${th} is cut into ${big} equal pieces, each piece is smaller than if it is cut into ${small} equal pieces. So 1/${big} is less than 1/${small}. A drawing of two same-size ${th}s, one cut into ${big} pieces and one cut into ${small}, shows that the 1/${small} piece is bigger.`));
each([[6, 4, 8, 3, 'Ria'], [9, 2, 6, 3, 'Ben']], (l1, w1, l2, w2, who) => X(3, 'geo',
  `Rectangle A is ${l1} units long and ${w1} units wide. Rectangle B is ${l2} units long and ${w2} units wide. ${who} says, "The rectangles have the same area, so they must have the same perimeter." Is ${who} correct? Show your work for both area and perimeter.`,
  [`Finds both areas: ${l1} × ${w1} = ${l1 * w1} and ${l2} × ${w2} = ${l2 * w2} square units.`, `Finds both perimeters: ${2 * (l1 + w1)} units and ${2 * (l2 + w2)} units.`, `Says ${who} is not correct, because the perimeters are different even though the areas are equal.`],
  `${who} is not correct. The areas are the same: ${l1} × ${w1} = ${l1 * w1} square units and ${l2} × ${w2} = ${l2 * w2} square units. But the perimeters are different. Rectangle A: ${l1} + ${w1} + ${l1} + ${w1} = ${2 * (l1 + w1)} units. Rectangle B: ${l2} + ${w2} + ${l2} + ${w2} = ${2 * (l2 + w2)} units. Area measures the space inside and perimeter measures the distance around, so they do not have to match.`));
each([[5, 6, 4, 'tables', 'students', 'are absent'], [7, 4, 9, 'shelves', 'books', 'are checked out']], (g, n, out, grp, th, gone) => X(3, 'mult',
  `A room has ${g} ${grp} with ${n} ${th} at each one. Today, ${out} ${th} ${gone}. How many ${th} are in the room today? Explain each step you used and tell why you chose that operation.`,
  [`Multiplies to find the total: ${g} × ${n} = ${g * n}.`, `Subtracts the ones that are gone: ${g * n} − ${out} = ${g * n - out}.`, `Explains why: equal groups mean multiply, and taking some away means subtract.`],
  `First I multiplied, because there are ${g} equal groups of ${n}: ${g} × ${n} = ${g * n} ${th}. Then I subtracted, because ${out} ${th} ${gone}: ${g * n} − ${out} = ${g * n - out}. There are ${g * n - out} ${th} in the room today.`));
each([[348, 300, 400, 350], [762, 700, 800, 750]], (n, lo, hi, mid) => X(3, 'add',
  `A student needs to round ${n} to the nearest hundred. Explain how to decide whether ${n} rounds to ${lo} or to ${hi}. Use the halfway number in your explanation.`,
  [`Names the two hundreds ${n} is between: ${lo} and ${hi}.`, `Uses the halfway number, ${mid}, and compares ${n} with it.`, `Gives the correct rounded number, ${n < mid ? lo : hi}.`],
  `${n} is between ${lo} and ${hi}. The number halfway between them is ${mid}. ${n} is ${n < mid ? 'less' : 'greater'} than ${mid}, so it is closer to ${n < mid ? lo : hi}. ${n} rounds to ${n < mid ? lo : hi}. I can check: ${n} is ${Math.abs(n - (n < mid ? lo : hi))} away from ${n < mid ? lo : hi} but ${Math.abs(n - (n < mid ? hi : lo))} away from ${n < mid ? hi : lo}.`));
each([[32, 8, 4], [54, 6, 9]], (t, d, q) => X(3, 'mult',
  `Look at this equation: ${t} ÷ ? = ${d}. Explain how a multiplication fact can help you find the missing number. Then write the missing number and check your answer.`,
  [`Connects division to multiplication: ${d} × ? = ${t}.`, `Finds the missing number, ${q}.`, `Checks: ${t} ÷ ${q} = ${d} or ${d} × ${q} = ${t}.`],
  `Division and multiplication are partners. ${t} ÷ ? = ${d} asks the same thing as ${d} × ? = ${t}. I know ${d} × ${q} = ${t}, so the missing number is ${q}. Check: ${t} ÷ ${q} = ${d}.`));

/* ---------- Grade 4 ---------- */
each([[3, 8, 5, 12, 24, 9, 10], [2, 3, 5, 9, 9, 6, 5]], (a, b, c, d, cd, na, nc) => X(4, 'fd',
  `Which is greater, ${a}/${b} or ${c}/${d}? Explain how you know. Use equivalent fractions with the same denominator in your explanation.`,
  [`Renames both fractions with a common denominator (${na}/${cd} and ${nc}/${cd}).`, `Compares the numerators correctly.`, `States the answer: ${na > nc ? `${a}/${b}` : `${c}/${d}`} is greater.`],
  `I renamed both fractions so the pieces are the same size. ${a}/${b} = ${na}/${cd} and ${c}/${d} = ${nc}/${cd}. Now I can compare the top numbers: ${Math.max(na, nc)} is more than ${Math.min(na, nc)}. So ${na > nc ? `${a}/${b}` : `${c}/${d}`} is greater than ${na > nc ? `${c}/${d}` : `${a}/${b}`}.`));
each([[36, 24, 'Sam'], [47, 32, 'Ivy']], (a, b, who) => { const o = b % 10, t = Math.floor(b / 10); X(4, 'whole',
  `${who} multiplies ${a} × ${b} this way: "${a} × ${o} = ${a * o} and ${a} × ${t} = ${a * t}. Then ${a * o} + ${a * t} = ${a * o + a * t}." Explain ${who}'s mistake. Then find the correct product.`,
  [`Says the ${t} in ${b} stands for ${t * 10} (${t} tens), not ${t}.`, `Shows the correct partial products: ${a * o} and ${a * t * 10}.`, `Gives the correct product, ${a * b}.`],
  `${who} forgot that the ${t} in ${b} is in the tens place, so it means ${t * 10}. The second partial product should be ${a} × ${t * 10} = ${a * t * 10}, not ${a * t}. The correct work is ${a * o} + ${a * t * 10} = ${a * b}. I can check with an estimate: ${Math.round(a / 10) * 10} × ${Math.round(b / 10) * 10} = ${Math.round(a / 10) * 10 * Math.round(b / 10) * 10}, which is close to ${a * b}.`); });
each([[50, 8, 'students', 'vans', 'Kim'], [75, 9, 'players', 'buses', 'Leo']], (t, g, th, v, who) => { const q = Math.floor(t / g), r = t % g; X(4, 'whole',
  `${t} ${th} are going on a trip. Each of the ${v} holds ${g} ${th}. ${who} divides and says, "${t} ÷ ${g} = ${q} with ${r} left over, so we need ${q} ${v}." Is ${who} correct? Explain what the remainder means in this problem.`,
  [`Says ${who} is not correct.`, `Explains that the ${r} left-over ${th} still need a ride.`, `Gives the correct number of ${v}, ${q + 1}.`],
  `${who} is not correct. ${t} ÷ ${g} = ${q} with a remainder of ${r}. That means ${q} ${v} are full and ${r} ${th} are left without a seat. Those ${r} ${th} need one more of the ${v}, so the group needs ${q + 1} ${v}.`); });
each([[0.5, 0.45, 5, 45, 'Jo'], [0.7, 0.68, 7, 68, 'Max']], (a, b, da, db, who) => X(4, 'fd',
  `${who} says that ${b} is greater than ${a} because ${db} is greater than ${da}. Is ${who} correct? Explain using place value or money.`,
  [`Says ${who} is not correct.`, `Rewrites ${a} as ${a.toFixed(2)} (or compares tenths: ${da} tenths and ${Math.floor(db / 10)} tenths).`, `States the correct comparison: ${a} > ${b}.`],
  `${who} is not correct. ${a} is the same as ${a.toFixed(2)}, which is ${da * 10} hundredths. ${b} is ${db} hundredths. Since ${da * 10} hundredths is more than ${db} hundredths, ${a} is greater than ${b}. With money, ${a.toFixed(2)} is ${da * 10} cents and ${b} is ${db} cents.`));
each([[65, 180, 'a straight line'], [38, 90, 'a right angle']], (a, whole, th) => X(4, 'geo',
  `Two angles together make ${th}, which measures ${whole}°. One of the angles measures ${a}°. Explain how to find the measure of the other angle, and tell whether that angle is acute, right or obtuse.`,
  [`Subtracts from ${whole}°: ${whole} − ${a} = ${whole - a}.`, `Gives the measure, ${whole - a}°.`, `Names the angle type correctly: ${whole - a < 90 ? 'acute' : whole - a === 90 ? 'right' : 'obtuse'}.`],
  `The two angles add up to ${whole}°, so I subtract the angle I know: ${whole}° − ${a}° = ${whole - a}°. The other angle measures ${whole - a}°. It is ${whole - a < 90 ? 'an acute angle because it is less than 90°' : 'an obtuse angle because it is greater than 90° and less than 180°'}.`));
each([[3, 6, 50, 51], [4, 5, 62, 64]], (s, k, n, yes) => { const t = [s, s + k, s + 2 * k, s + 3 * k]; X(4, 'whole',
  `A pattern starts at ${s} and follows the rule "add ${k}": ${t.join(', ')}, ... Will the number ${n} be in this pattern? Explain how you know without writing out every number.`,
  [`Notices what the terms have in common (each is ${s} more than a multiple of ${k}${k === 6 ? ', and every term is odd' : ''}).`, `Tests ${n} against that idea.`, `Concludes correctly that ${n} is not in the pattern.`],
  `Every number in the pattern is ${s} more than a multiple of ${k}, because the pattern starts at ${s} and keeps adding ${k}. If I take ${s} away from ${n}, I get ${n - s}, and ${n - s} is not a multiple of ${k} (${k} × ${Math.floor((n - s) / k)} = ${k * Math.floor((n - s) / k)} and ${k} × ${Math.floor((n - s) / k) + 1} = ${k * (Math.floor((n - s) / k) + 1)}). So ${n} is not in the pattern. The nearby number ${yes} is in the pattern.`); });

/* ---------- Grade 5 ---------- */
each([[3, 4, 12], [5, 8, 24]], (a, b, n) => X(5, 'fd',
  `Without multiplying first, decide whether ${a}/${b} × ${n} is greater than, less than or equal to ${n}. Explain your reasoning. Then multiply to check.`,
  [`Says the product is less than ${n}.`, `Explains why: ${a}/${b} is less than 1, so the product is only part of ${n}.`, `Checks by multiplying: ${a}/${b} × ${n} = ${a * n / b}.`],
  `The product is less than ${n}. Multiplying by a fraction less than 1 gives only part of the number, and ${a}/${b} is less than 1. To check: ${n} ÷ ${b} = ${n / b}, and ${n / b} × ${a} = ${a * n / b}. ${a * n / b} is less than ${n}, so my reasoning was right.`));
each([[0.4, 0.3, 1.2, 'Eli'], [0.6, 0.2, 1.2, 'Nora']], (a, b, wrong, who) => X(5, 'fd',
  `${who} says that ${a} × ${b} = ${wrong}. Explain why ${who}'s answer cannot be correct, without multiplying. Then find the correct product.`,
  [`Reasons about size: both factors are less than 1, so the product must be less than each factor.`, `Says ${wrong} is too large.`, `Gives the correct product, ${+(a * b).toFixed(2)}.`],
  `${a} and ${b} are both less than 1. Taking ${a} of a number less than 1 gives an even smaller number, so the product must be less than ${b}. ${wrong} is greater than 1, so it cannot be right. The correct product is ${+(a * b).toFixed(2)}, because ${a * 10} tenths × ${b * 10} tenths = ${a * 10 * b * 10} hundredths.`));
each([[4, 5, 6, 3, 8, 5], [2, 9, 5, 3, 6, 4]], (a, b, c, d, e, f) => X(5, 'geo',
  `Box A is ${a} inches by ${b} inches by ${c} inches. Box B is ${d} inches by ${e} inches by ${f} inches. A student says the boxes hold the same amount because both have the same volume. Is the student correct? Show your work.`,
  [`Finds the volume of Box A: ${a} × ${b} × ${c} = ${a * b * c} cubic inches.`, `Finds the volume of Box B: ${d} × ${e} × ${f} = ${d * e * f} cubic inches.`, `Concludes correctly that the volumes are ${a * b * c === d * e * f ? 'equal' : 'not equal'}.`],
  `Volume = length × width × height. Box A: ${a} × ${b} × ${c} = ${a * b * c} cubic inches. Box B: ${d} × ${e} × ${f} = ${d * e * f} cubic inches. ${a * b * c === d * e * f ? 'The student is correct. The boxes have different shapes but the same volume.' : `The student is not correct. Box ${a * b * c > d * e * f ? 'A' : 'B'} holds ${Math.abs(a * b * c - d * e * f)} cubic inches more.`}`));
each([[20, 4, 2, 3, 'Ty'], [30, 5, 1, 4, 'Zoe']], (a, b, c, d, who) => X(5, 'alg',
  `${who} finds the value of ${a} − ${b} × (${c} + ${d}) and gets ${(a - b) * (c + d)}. Explain the mistake ${who} made. Then find the correct value and show each step.`,
  [`Says ${who} subtracted before multiplying.`, `Shows the correct order: parentheses, then multiply, then subtract.`, `Gives the correct value, ${a - b * (c + d)}.`],
  `${who} did the parentheses first, which is right: ${c} + ${d} = ${c + d}. But then ${who} subtracted ${a} − ${b} before multiplying. Multiplication comes before subtraction. The correct steps are ${b} × ${c + d} = ${b * (c + d)}, and then ${a} − ${b * (c + d)} = ${a - b * (c + d)}.`));
each([[1, 2, 1, 3, 'Ana'], [1, 4, 2, 3, 'Luis']], (a, b, c, d, who) => X(5, 'fd',
  `${who} adds ${a}/${b} + ${c}/${d} and gets ${a + c}/${b + d}. Explain why ${who}'s answer does not make sense. Then find the correct sum.`,
  [`Explains that the answer ${a + c}/${b + d} is less than one of the numbers being added (or that the pieces are different sizes).`, `Renames with a common denominator: ${a * d}/${b * d} and ${c * b}/${b * d}.`, `Gives the correct sum, ${a * d + c * b}/${b * d}.`],
  `${who} added the top numbers and the bottom numbers, but that does not work because the pieces are different sizes. The answer ${a + c}/${b + d} is even smaller than ${c * b > a * d ? `${c}/${d}` : `${a}/${b}`}, so it cannot be the sum. I rename the fractions: ${a}/${b} = ${a * d}/${b * d} and ${c}/${d} = ${c * b}/${b * d}. Then ${a * d}/${b * d} + ${c * b}/${b * d} = ${a * d + c * b}/${b * d}.`));
each([[7, 4, 'rope', 'meters'], [9, 5, 'ribbon', 'feet']], (t, n, th, u) => X(5, 'fd',
  `A ${th} that is ${t} ${u} long is cut into ${n} equal pieces. Write the length of each piece as a fraction and as a decimal. Explain how a division problem can be written as a fraction.`,
  [`Writes the fraction ${t}/${n} (or ${Math.floor(t / n)} ${t % n}/${n}).`, `Writes the decimal ${t / n}.`, `Explains that ${t} ÷ ${n} means ${t} shared into ${n} equal parts, which is ${t}/${n}.`],
  `Each piece is ${t} ÷ ${n} ${u} long. A fraction is another way to write division, so ${t} ÷ ${n} = ${t}/${n}, which is ${Math.floor(t / n)} ${t % n}/${n} ${u}. As a decimal, ${t} ÷ ${n} = ${t / n} ${u}. Both name the same length.`));

/* ---------- Grade 6 ---------- */
each([[2, 3, 3, 5, 'juice', 'water'], [3, 4, 5, 8, 'blue paint', 'white paint']], (a, b, c, d, x, y) => X(6, 'ar',
  `Mix A uses ${a} cups of ${x} for every ${b} cups of ${y}. Mix B uses ${c} cups of ${x} for every ${d} cups of ${y}. Which mix has more ${x} compared with ${y}? Explain how you compared the ratios.`,
  [`Rewrites the ratios so they can be compared (same amount of ${y}, unit rates or decimals).`, `Compares correctly: ${a}/${b} ${a / b > c / d ? '>' : '<'} ${c}/${d}.`, `Names the correct mix: Mix ${a / b > c / d ? 'A' : 'B'}.`],
  `I made the amount of ${y} the same in both mixes. Mix A: ${a} to ${b} is the same as ${a * d} to ${b * d}. Mix B: ${c} to ${d} is the same as ${c * b} to ${d * b}. With ${b * d} cups of ${y}, Mix A has ${a * d} cups of ${x} and Mix B has ${c * b} cups. So Mix ${a * d > c * b ? 'A' : 'B'} has more ${x} compared with ${y}.`));
each([[-7, -3, 'Tom'], [-12, -5, 'Ada']], (a, b, who) => X(6, 'nso',
  `${who} says that ${a} is greater than ${b} because ${-a} is greater than ${-b}. Is ${who} correct? Explain using a number line or a real-world example such as temperature.`,
  [`Says ${who} is not correct.`, `Uses a number line (farther left is less) or a real-world example correctly.`, `Writes the correct comparison: ${a} < ${b}.`],
  `${who} is not correct. On a number line, numbers get smaller as you move left. ${a} is to the left of ${b}, so ${a} is less than ${b}. With temperature, ${a} degrees is colder than ${b} degrees. The correct comparison is ${a} < ${b}.`));
each([[3, 5, 26], [4, 7, 39]], (m, b, t) => X(6, 'ar',
  `Solve the equation ${m}x + ${b} = ${t}. Explain each step, and then check your solution by putting it back into the equation.`,
  [`Subtracts ${b} from both sides: ${m}x = ${t - b}.`, `Divides both sides by ${m}: x = ${(t - b) / m}.`, `Checks: ${m} × ${(t - b) / m} + ${b} = ${t}.`],
  `First I subtract ${b} from both sides to undo the addition: ${m}x = ${t - b}. Then I divide both sides by ${m} to undo the multiplication: x = ${(t - b) / m}. Check: ${m} × ${(t - b) / m} + ${b} = ${t - b} + ${b} = ${t}, so the solution is correct.`));
each([[25, 80, 'Lia'], [40, 15, 'Ravi']], (p, n, who) => X(6, 'ar',
  `${who} says that ${p}% of ${n} and ${n}% of ${p} are different amounts. Is ${who} correct? Show your work for both and explain what you notice.`,
  [`Finds ${p}% of ${n} = ${p * n / 100}.`, `Finds ${n}% of ${p} = ${p * n / 100}.`, `Says ${who} is not correct and explains that both are ${p} × ${n} ÷ 100.`],
  `${who} is not correct. ${p}% of ${n} is ${p / 100} × ${n} = ${p * n / 100}. ${n}% of ${p} is ${n / 100} × ${p} = ${p * n / 100}. They are equal, because both are ${p} × ${n} ÷ 100, and the order of multiplying does not change the product.`));
each([[10, 6, 'Kai'], [14, 9, 'Mei']], (b, h, who) => X(6, 'gdp',
  `A triangle has a base of ${b} cm and a height of ${h} cm. ${who} says the area is ${b * h} square cm. Explain ${who}'s mistake and find the correct area. Tell why the formula for a triangle has 1/2 in it.`,
  [`Says ${who} found the area of a rectangle (forgot the 1/2).`, `Gives the correct area, ${b * h / 2} square cm.`, `Explains that a triangle is half of a rectangle (or parallelogram) with the same base and height.`],
  `${who} multiplied base × height, which gives the area of a rectangle that is ${b} cm by ${h} cm. A triangle with the same base and height covers exactly half of that rectangle. So the area is 1/2 × ${b} × ${h} = ${b * h / 2} square cm.`));
each([[[70, 72, 75, 78, 100], 'quiz scores'], [[4, 5, 5, 6, 30], 'minutes late']], (v, th) => { const s = v.reduce((a, b) => a + b, 0); X(6, 'gdp',
  `Here is a set of ${th}: ${v.join(', ')}. Find the mean and the median. Which one describes a typical value in this data set better? Explain why.`,
  [`Finds the mean, ${s / 5}.`, `Finds the median, ${v[2]}.`, `Chooses the median and explains that the one very large value pulls the mean up.`],
  `The mean is (${v.join(' + ')}) ÷ 5 = ${s} ÷ 5 = ${s / 5}. The median is the middle value, ${v[2]}. The median describes the data better. Four of the five values are close to ${v[2]}, but the one very large value, ${v[4]}, pulls the mean up to ${s / 5}.`); });

/* ---------- Grade 7 ---------- */
each([[2, 5, 4, 10, 6, 15, 2, 5, 4, 9, 6, 13], [3, 12, 5, 20, 8, 32, 3, 10, 5, 14, 8, 20]], (...t) => X(7, 'prop',
  `Table A has the (x, y) pairs (${t[0]}, ${t[1]}), (${t[2]}, ${t[3]}) and (${t[4]}, ${t[5]}). Table B has the pairs (${t[6]}, ${t[7]}), (${t[8]}, ${t[9]}) and (${t[10]}, ${t[11]}). Which table shows a proportional relationship? Explain how you tested each table.`,
  [`Tests each pair by dividing y by x (or checks for a constant multiplier).`, `Shows Table A has the same ratio every time (${t[1] / t[0]}).`, `Shows Table B does not, and names Table A as proportional.`],
  `A relationship is proportional when y ÷ x is the same for every pair. Table A: ${t[1]} ÷ ${t[0]} = ${t[1] / t[0]}, ${t[3]} ÷ ${t[2]} = ${t[3] / t[2]}, ${t[5]} ÷ ${t[4]} = ${t[5] / t[4]}. The ratio is always ${t[1] / t[0]}, so Table A is proportional. Table B: ${t[7]} ÷ ${t[6]} = ${+(t[7] / t[6]).toFixed(2)} but ${t[9]} ÷ ${t[8]} = ${+(t[9] / t[8]).toFixed(2)}. The ratios are different, so Table B is not proportional.`));
each([[50, 20, 'Pia'], [80, 25, 'Gus']], (p, r, who) => { const down = p * (1 - r / 100), up = down * (1 + r / 100); X(7, 'prop',
  `A $${p} item is marked down ${r}%. Later, the sale price is raised by ${r}%. ${who} says the item is back to $${p}. Is ${who} correct? Show your work and explain.`,
  [`Finds the sale price: $${p} − ${r}% of $${p} = $${down}.`, `Finds the new price: $${down} + ${r}% of $${down} = $${up}.`, `Says ${who} is not correct and explains that the second percent is taken of a smaller amount.`],
  `${who} is not correct. ${r}% of $${p} is $${p * r / 100}, so the sale price is $${down}. Then ${r}% of $${down} is $${down * r / 100}, so the new price is $${up}. That is less than $${p}. The increase is ${r}% of a smaller number, so it adds back less than what was taken off.`); });
each([[-3, -5, 'Dev'], [-6, -9, 'Uma']], (a, b, who) => X(7, 'nsa',
  `${who} says that ${a} − (${b}) = ${a + b}. Explain the mistake. Then find the correct answer and explain why subtracting a negative number works the way it does.`,
  [`Says ${who} added a negative instead of subtracting it (or treated the problem as ${a} + (${b})).`, `Rewrites as addition of the opposite: ${a} + ${-b}.`, `Gives the correct answer, ${a - b}.`],
  `${who} found ${a} + (${b}), which is ${a + b}. But subtracting a number is the same as adding its opposite. The opposite of ${b} is ${-b}, so ${a} − (${b}) = ${a} + ${-b} = ${a - b}. On a number line, subtracting a negative moves to the right.`));
each([[2, 3, 11, 4], [3, 5, 20, 5]], (m, b, t, x) => X(7, 'nsa',
  `Solve the inequality ${m}x + ${b} > ${t}. Explain each step. Then explain whether x = ${x} is a solution.`,
  [`Subtracts ${b}: ${m}x > ${t - b}.`, `Divides by ${m}: x > ${(t - b) / m}.`, `Says x = ${x} is not a solution, because ${x} is not greater than ${(t - b) / m} (it makes the two sides equal).`],
  `Subtract ${b} from both sides: ${m}x > ${t - b}. Divide both sides by ${m}: x > ${(t - b) / m}. The value x = ${x} is not a solution. If x = ${x}, then ${m} × ${x} + ${b} = ${m * x + b}, which is equal to ${t}, not greater than ${t}. Only numbers greater than ${(t - b) / m} work.`));
each([[3, 'Nia'], [5, 'Cal']], (r, who) => X(7, 'geo',
  `${who} says, "If I double the radius of a circle, the area doubles too." Test the claim with a circle of radius ${r} and a circle of radius ${2 * r}. Leave your areas in terms of π. Is ${who} correct? Explain.`,
  [`Finds the first area: π × ${r}² = ${r * r}π.`, `Finds the second area: π × ${2 * r}² = ${4 * r * r}π.`, `Says ${who} is not correct: the area is 4 times as large, because the radius is squared.`],
  `Area = π × radius². With radius ${r}, the area is ${r * r}π. With radius ${2 * r}, the area is ${4 * r * r}π. ${4 * r * r}π ÷ ${r * r}π = 4, so the area is 4 times as large, not 2 times. ${who} is not correct. Doubling the radius multiplies the area by 2 × 2 because the radius is used twice in the formula.`));
each([['coin', 'heads', 'tails', 4, '1/2'], ['number cube', 'a 6', 'a different number', 3, '1/6']], (th, got, other, n, p) => X(7, 'dp',
  `A fair ${th} is ${th === 'coin' ? 'flipped' : 'rolled'} ${n} times and shows ${got} every time. A student says the next ${th === 'coin' ? 'flip' : 'roll'} is now more likely to show ${other}, to "even things out." Is the student correct? Explain using probability.`,
  [`Says the student is not correct.`, `Explains that each ${th === 'coin' ? 'flip' : 'roll'} is independent: past results do not change the next one.`, `States the probability of ${got} on the next ${th === 'coin' ? 'flip' : 'roll'}: ${p}.`],
  `The student is not correct. The ${th} has no memory, so each ${th === 'coin' ? 'flip' : 'roll'} is a new event. The probability of ${got} on the next ${th === 'coin' ? 'flip' : 'roll'} is still ${p}, the same as before. Over a very large number of tries the results get close to the expected share, but no single try is "due."`));

/* ---------- Grade 8 ---------- */
each([[2, 30, 5, 75, 'hours worked', 'dollars earned'], [3, 12, 7, 28, 'minutes', 'gallons in a tank']], (x1, y1, x2, y2, xn, yn) => { const m = (y2 - y1) / (x2 - x1); X(8, 'lin',
  `A line passes through the points (${x1}, ${y1}) and (${x2}, ${y2}), where x is ${xn} and y is ${yn}. Find the slope of the line. Then explain what the slope means in this situation.`,
  [`Uses change in y over change in x: (${y2} − ${y1}) ÷ (${x2} − ${x1}).`, `Gives the slope, ${m}.`, `Explains the meaning as a rate: ${m} ${yn} for each 1 of the ${xn}.`],
  `Slope = change in y ÷ change in x = (${y2} − ${y1}) ÷ (${x2} − ${x1}) = ${y2 - y1} ÷ ${x2 - x1} = ${m}. In this situation the slope is a rate of change: y goes up by ${m} (${yn}) each time x goes up by 1 (${xn}).`); });
each([['(1, 4), (2, 6), (3, 8), (2, 9)', 2, 6, 9], ['(0, 5), (3, 7), (5, 7), (3, 2)', 3, 7, 2]], (pairs, x, ya, yb) => X(8, 'lin',
  `Look at this set of ordered pairs: ${pairs}. Does the set represent a function? Explain how you know. If it is not a function, tell which pair could be removed to make it one.`,
  [`Says the set is not a function.`, `Explains that the input ${x} has two different outputs (${ya} and ${yb}).`, `Names a pair to remove: (${x}, ${ya}) or (${x}, ${yb}).`],
  `The set is not a function. In a function, each input (x-value) has exactly one output (y-value). Here the input ${x} is paired with both ${ya} and ${yb}. If either (${x}, ${ya}) or (${x}, ${yb}) is removed, every input has only one output, and the set is a function.`));
each([[6, 8, 11], [7, 24, 25]], (a, b, c) => { const yes = a * a + b * b === c * c; X(8, 'geo',
  `A triangle has side lengths of ${a}, ${b} and ${c} units. Is it a right triangle? Explain how you know, and show your work.`,
  [`Uses the converse of the Pythagorean Theorem with ${c} as the longest side.`, `Computes ${a}² + ${b}² = ${a * a + b * b} and ${c}² = ${c * c}.`, `Concludes correctly: it is ${yes ? '' : 'not '}a right triangle.`],
  `If a triangle is a right triangle, the squares of the two shorter sides add up to the square of the longest side. ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}. ${c}² = ${c * c}. ${yes ? `The two values are equal, so the triangle is a right triangle.` : `${a * a + b * b} is not equal to ${c * c}, so the triangle is not a right triangle.`}`); });
each([[2, 3, 4, 'Ian'], [5, 2, 6, 'Bea']], (base, m, n, who) => X(8, 'nsp',
  `${who} simplifies ${base}${sup(m)} × ${base}${sup(n)} and writes ${base}${sup(m * n)}. Explain the mistake. Then write the correct answer as a single power of ${base}, and show why the rule works by writing out the factors.`,
  [`Says the exponents should be added, not multiplied.`, `Writes the correct power: ${base}${sup(m + n)}.`, `Shows the factors: ${m} factors of ${base} times ${n} factors of ${base} is ${m + n} factors of ${base}.`],
  `${who} multiplied the exponents, but when powers with the same base are multiplied, the exponents are added. ${base}${sup(m)} means ${Array(m).fill(base).join(' × ')} and ${base}${sup(n)} means ${Array(n).fill(base).join(' × ')}. Together that is ${m + n} factors of ${base}, so ${base}${sup(m)} × ${base}${sup(n)} = ${base}${sup(m + n)}.`));
each([[2, 1, -3], [3, 4, -2]], (m, b1, b2) => { const s = v => v < 0 ? `− ${-v}` : `+ ${v}`; X(8, 'alg',
  `Look at this system of equations: y = ${m}x ${s(b1)} and y = ${m}x ${s(b2)}. How many solutions does the system have? Explain how you can tell without graphing, and describe what the graph would look like.`,
  [`Says the system has no solution.`, `Explains that the slopes are the same (${m}) and the y-intercepts are different.`, `Describes the graph as two parallel lines that never cross.`],
  `The system has no solution. Both lines have a slope of ${m}, but their y-intercepts are different (${b1} and ${b2}). Lines with the same slope and different y-intercepts are parallel, so they never cross. A solution is a point on both lines, and there is no such point. Also, ${m}x ${s(b1)} can never equal ${m}x ${s(b2)}, because that would mean ${b1} = ${b2}.`); });
each([[50, 7, 8], [30, 5, 6]], (n, lo, hi) => X(8, 'nsp',
  `Without a calculator, find the two whole numbers that √${n} is between. Explain your reasoning, and tell which of the two whole numbers √${n} is closer to.`,
  [`Uses perfect squares: ${lo}² = ${lo * lo} and ${hi}² = ${hi * hi}.`, `Says √${n} is between ${lo} and ${hi}.`, `Says it is closer to ${n - lo * lo < hi * hi - n ? lo : hi}, because ${n} is closer to ${n - lo * lo < hi * hi - n ? lo * lo : hi * hi}.`],
  `I look for perfect squares near ${n}. ${lo}² = ${lo * lo} and ${hi}² = ${hi * hi}. Since ${n} is between ${lo * lo} and ${hi * hi}, √${n} is between ${lo} and ${hi}. ${n} is ${n - lo * lo} away from ${lo * lo} and ${hi * hi - n} away from ${hi * hi}, so √${n} is closer to ${n - lo * lo < hi * hi - n ? lo : hi}.`));

if (report.bad.length) console.warn('m-explain.js:', report.bad);
Object.defineProperty(BANK, '_mathExplain', { value: report, enumerable: false });
}
