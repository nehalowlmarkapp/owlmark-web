/* Owlmark weekly practice plans: 36 weeks per grade (a 180-day school year), one theme a week, three short practice days.
   Day 1 and day 2 are topic sets; day 3 is a spiral review of an earlier topic, a quick sample test,
   or (weeks 3, 15 and 32, ahead of the fall, winter and spring FAST windows) a full-length practice test.
   Units: [theme shown to parents, topic ids from OWL_TOPICS, number of weeks]. Owlmark's own sequence. */
{
const P = window.OWL_PLANS = window.OWL_PLANS || {};
const FULL = [3, 15, 32], WEEKS = 36;
P.build = units => {
  const weeks = [], all = [...new Set(units.flatMap(u => u[1]))];
  for (const [title, ids, n] of units) for (let w = 0; w < n; w++) weeks.push({ title, days: [{ topic: ids[(2 * w) % ids.length] }, { topic: ids[(2 * w + 1) % ids.length] }] });
  for (let i = 0; weeks.length < WEEKS; i++) weeks.push({ title: 'Mixed review', days: [{ topic: all[(2 * i) % all.length] }, { topic: all[(2 * i + 1) % all.length] }] });
  weeks.length = WEEKS;
  weeks.forEach((wk, i) => { const n = i + 1;
    wk.days[2] = FULL.includes(n) ? { test: 'full' } : n % 4 === 0 ? { test: 'sample' } : { topic: i >= 3 ? weeks[i - 3].days[i % 2].topic : wk.days[0].topic, review: true }; });
  return { weeks };
};
P.K = P.build([
  ['Counting to 20', ['count', 'seq'], 4], ['Comparing numbers', ['cmp'], 3], ['Teen numbers', ['teen'], 2], ['Shapes', ['shapes'], 3],
  ['Adding and subtracting within 10', ['facts'], 4], ['Story problems', ['word', 'facts'], 3], ['Making 10', ['ten'], 3], ['Measuring', ['meas'], 2],
  ['Graphs and data', ['data'], 2], ['Counting to 100', ['seq', 'count'], 2]
]);
P['1'] = P.build([
  ['Counting to 120', ['count'], 2], ['Tens and ones', ['pv'], 2], ['Comparing numbers', ['cmp'], 2], ['Facts within 10', ['facts'], 2], ['Facts within 20', ['facts'], 3],
  ['Adding three numbers', ['three'], 2], ['Word problems', ['word'], 3], ['Equations', ['eq'], 2], ['10 more and 10 less', ['more'], 2], ['Adding two-digit numbers', ['addsub2'], 2],
  ['Subtracting tens', ['addsub2'], 2], ['Telling time', ['time'], 2], ['Money', ['money'], 2], ['Length', ['len'], 1], ['Halves and fourths', ['frac'], 1], ['Shapes', ['shapes'], 1], ['Graphs', ['data'], 1]
]);
P['2'] = P.build([
  ['Place value to 1,000', ['pv'], 3], ['Comparing numbers', ['cmp'], 2], ['Rounding', ['cmp'], 1], ['Fact fluency', ['facts'], 2], ['10 and 100 more or less', ['more'], 2],
  ['Adding and subtracting within 100', ['add100'], 2], ['Word problems', ['word'], 2], ['Equations', ['eq'], 2], ['Adding and subtracting within 1,000', ['add1000'], 3],
  ['Even and odd', ['even'], 1], ['Equal groups and arrays', ['arrays'], 2], ['Money', ['money'], 2], ['Telling time', ['time'], 2], ['Measuring length', ['len'], 2],
  ['Perimeter', ['perim'], 1], ['Shapes', ['shapes'], 1], ['Fractions', ['frac'], 1], ['Graphs', ['data'], 1]
]);
P['3'] = P.build([
  ['Place value', ['pv'], 2], ['Rounding and estimating', ['round', 'est'], 1], ['Adding and subtracting within 1,000', ['addsub'], 2],
  ['Multiplication', ['mult'], 2], ['Division', ['div'], 2], ['Fact fluency', ['facts'], 2], ['Properties of operations', ['props'], 1], ['Multiples of 10', ['x10'], 1],
  ['Multi-step word problems', ['multi'], 1], ['Patterns', ['pat'], 1], ['Area', ['area'], 2], ['Perimeter', ['perim'], 1], ['Unit fractions', ['unit'], 2],
  ['Equivalent fractions', ['equiv'], 1], ['Comparing and ordering fractions', ['cmpf'], 1], ['Fractions on a number line', ['nline'], 1], ['Whole numbers as fractions', ['whole'], 1], ['Time', ['time'], 1],
  ['Liquid volume', ['liquid'], 1], ['Mass', ['mass'], 1], ['Bar and picture graphs', ['graphs'], 1], ['Line plots', ['lineplot'], 1], ['Quadrilaterals', ['quad'], 1],
  ['Equal-area shapes', ['equal'], 1], ['Lines and symmetry', ['lines'], 1]
]);
P['4'] = P.build([
  ['Place value to 1,000,000', ['pv'], 1], ['Comparing and rounding', ['round'], 1], ['Multiplication', ['mult'], 2], ['Division', ['div'], 2], ['Estimating', ['est'], 1],
  ['Multi-step word problems', ['multi'], 2], ['Equations', ['eq'], 1], ['Factors and multiples', ['factors'], 2], ['Patterns', ['pat'], 1], ['Equivalent fractions', ['equiv'], 2],
  ['Comparing fractions', ['cmpf'], 1], ['Adding and subtracting fractions', ['addf'], 2], ['Multiplying fractions', ['multf'], 2], ['Decimals', ['dec'], 2],
  ['Tenths and hundredths', ['dec'], 1], ['Angles', ['angles'], 2], ['Area and perimeter', ['area'], 2], ['Measurement conversions', ['conv'], 2], ['Time and money', ['timemoney'], 1], ['Data', ['data'], 1]
]);
P['5'] = P.build([
  ['Decimal place value', ['pv'], 2], ['Comparing and rounding decimals', ['round'], 2], ['Multiplication', ['mult'], 1], ['Division', ['div'], 2],
  ['Adding and subtracting decimals', ['decas'], 2], ['Multiplying and dividing decimals', ['decmd'], 2], ['Fractions as division', ['fdiv1'], 1],
  ['Adding and subtracting fractions', ['addf'], 2], ['Multiplying fractions', ['multf'], 2], ['Dividing fractions', ['divf'], 2], ['Multi-step word problems', ['multi'], 2],
  ['Expressions', ['ooo'], 2], ['Equations', ['ooo'], 1], ['Patterns', ['pat'], 1], ['Volume', ['vol'], 2], ['Area and perimeter', ['area'], 1], ['Shapes and solids', ['shapes'], 1],
  ['Coordinate plane', ['coord'], 2], ['Conversions', ['conv'], 1], ['Data', ['data'], 1]
]);
}
