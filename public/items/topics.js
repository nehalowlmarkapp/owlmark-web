/* Owlmark topic practice sets. Each topic lists the Florida B.E.S.T. benchmarks it draws from;
   an optional pattern narrows a benchmark to the questions that fit the topic (for example,
   only liquid-volume questions from MA.3.M.1.2). Topic names are Owlmark's own. */
{
const T = (id, name, codes, re, not) => ({ id, name, codes, re, not });
// True when the stem has a + or − problem that needs regrouping in some place.
const regroups = s => { const m = s.replace(/,/g, '').match(/(\d+)\s*([+−])\s*(\d+)/); if (!m) return false;
  let a = +m[1], b = +m[3]; if (m[2] === '−' && a < b) [a, b] = [b, a];
  for (let carry = 0; a || b; a = Math.floor(a / 10), b = Math.floor(b / 10)){ const x = a % 10, y = b % 10;
    if (m[2] === '+'){ if (x + y + carry >= 10) return true; } else if (x - carry < y) return true; }
  return false; };
window.OWL_TOPICS = {
  K: [
    T('count', 'Counting objects', ['MA.K.NSO.1.1']),
    T('seq', 'Counting by 1s and 10s', ['MA.K.NSO.2.1']),
    T('cmp', 'Comparing numbers', ['MA.K.NSO.1.4']),
    T('ord', 'First, second, third', ['MA.K.NSO.1.3']),
    T('teen', 'Teen numbers: tens and ones', ['MA.K.NSO.2.2', 'MA.K.NSO.2.3']),
    T('facts', 'Adding and subtracting within 10', ['MA.K.NSO.3.1', 'MA.K.NSO.3.2']),
    T('word', 'Story problems', ['MA.K.AR.1.3']),
    T('ten', 'Making 10 and number partners', ['MA.K.AR.1.1', 'MA.K.AR.1.2', 'MA.K.AR.2.1']),
    T('shapes', 'Shapes', ['MA.K.GR.1.1', 'MA.K.GR.1.2', 'MA.K.GR.1.3', 'MA.K.GR.1.4']),
    T('meas', 'Measuring and comparing', ['MA.K.M.1.1', 'MA.K.M.1.2']),
    T('data', 'Graphs and data', ['MA.K.DP.1.1'])
  ],
  1: [
    T('count', 'Counting to 120 and skip counting', ['MA.1.NSO.1.1']),
    T('pv', 'Place value: tens and ones', ['MA.1.NSO.1.2', 'MA.1.NSO.1.3']),
    T('cmp', 'Comparing numbers', ['MA.1.NSO.1.4']),
    T('f10', 'Facts within 10', ['MA.1.NSO.2.1']),
    T('f20', 'Facts within 20', ['MA.1.NSO.2.2']),
    T('more', '10 more, 10 less', ['MA.1.NSO.2.3']),
    T('add2', 'Adding two-digit numbers', ['MA.1.NSO.2.4']),
    T('sub2', 'Subtracting tens and ones', ['MA.1.NSO.2.5']),
    T('three', 'Adding three numbers', ['MA.1.AR.1.1']),
    T('word', 'Word problems', ['MA.1.AR.1.2']),
    T('eq', 'Equations and missing numbers', ['MA.1.AR.2.1', 'MA.1.AR.2.2', 'MA.1.AR.2.3']),
    T('frac', 'Halves and fourths', ['MA.1.FR.1.1']),
    T('time', 'Telling time', ['MA.1.M.2.1']),
    T('money', 'Coins and money', ['MA.1.M.2.2', 'MA.1.M.2.3']),
    T('len', 'Measuring length', ['MA.1.M.1.1', 'MA.1.M.1.2']),
    T('shapes', 'Shapes', ['MA.1.GR.1.1', 'MA.1.GR.1.2', 'MA.1.GR.1.4']),
    T('data', 'Graphs and data', ['MA.1.DP.1.2'])
  ],
  2: [
    T('pv', 'Place value to 1,000', ['MA.2.NSO.1.1', 'MA.2.NSO.1.2']),
    T('cmp', 'Comparing and ordering numbers', ['MA.2.NSO.1.3']),
    T('round', 'Rounding to the nearest 10', ['MA.2.NSO.1.4']),
    T('facts', 'Fact fluency within 20', ['MA.2.NSO.2.1']),
    T('more', '10 and 100 more or less', ['MA.2.NSO.2.2']),
    T('add100', 'Adding and subtracting within 100', ['MA.2.NSO.2.3']),
    T('add1000', 'Adding and subtracting within 1,000', ['MA.2.NSO.2.4']),
    T('word', 'Word problems', ['MA.2.AR.1.1']),
    T('eq', 'Equations and missing numbers', ['MA.2.AR.2.1', 'MA.2.AR.2.2']),
    T('even', 'Even and odd numbers', ['MA.2.AR.3.1']),
    T('arrays', 'Equal groups and arrays', ['MA.2.AR.3.2']),
    T('frac', 'Halves, thirds and fourths', ['MA.2.FR.1.1', 'MA.2.FR.1.2']),
    T('len', 'Measuring length', ['MA.2.M.1.1', 'MA.2.M.1.2', 'MA.2.M.1.3']),
    T('time', 'Telling time', ['MA.2.M.2.1']),
    T('money', 'Money', ['MA.2.M.2.2']),
    T('shapes', 'Shapes and symmetry', ['MA.2.GR.1.1', 'MA.2.GR.1.2', 'MA.2.GR.1.3']),
    T('perim', 'Perimeter', ['MA.2.GR.2.1', 'MA.2.GR.2.2']),
    T('data', 'Bar graphs and data', ['MA.2.DP.1.2'])
  ],
  3: [
    T('mult', 'Multiplication', ['MA.3.NSO.2.4'], /×|in all|in each row|rows/, /÷|shared|each group\?/),
    T('div', 'Division', ['MA.3.NSO.2.4', 'MA.3.AR.2.3'], /÷|shared|teams|☐|each group/),
    T('facts', 'Fact fluency', ['MA.3.NSO.2.4'], /^(Multiply|Divide):/),
    T('props', 'Properties of operations', ['MA.3.AR.1.1']),
    T('multi', 'Multi-step word problems', ['MA.3.AR.1.2']),
    T('pv', 'Place value', ['MA.3.NSO.1.1', 'MA.3.NSO.1.2', 'MA.3.NSO.1.3']),
    T('round', 'Rounding to 10 and 100', ['MA.3.NSO.1.4']),
    T('x10', 'Multiplying by multiples of 10', ['MA.3.NSO.2.3']),
    T('add1000', 'Adding and subtracting within 1,000', ['MA.3.NSO.2.1'], /\b\d{3}\b|hundred/, /\d,\d{3}/),
    T('regroup', 'Regrouping', ['MA.3.NSO.2.1', 'MA.3.NSO.2.2'], { test: regroups }),
    T('unit', 'Unit fractions', ['MA.3.FR.1.1', 'MA.3.FR.1.2', 'MA.3.FR.1.3'], null, /area/),
    T('equiv', 'Equivalent fractions', ['MA.3.FR.2.2'], null, /whole number/),
    T('cmpf', 'Comparing fractions', ['MA.3.FR.2.1']),
    T('whole', 'Whole numbers as fractions', ['MA.3.FR.2.2', 'MA.3.FR.1.2'], /whole/),
    T('area', 'Area', ['MA.3.GR.2.1', 'MA.3.GR.2.2', 'MA.3.GR.2.4'], /area|square units?\b|each small square/i, /perimeter/),
    T('perim', 'Perimeter', ['MA.3.GR.2.3', 'MA.3.GR.2.4'], /perimeter/i),
    T('elapsed', 'Elapsed time', ['MA.3.M.2.2']),
    T('time', 'Telling time', ['MA.3.M.2.1']),
    T('liquid', 'Liquid volume', ['MA.3.M.1.1', 'MA.3.M.1.2'], /liter|milliliter|cup|jug|tank|pitcher/i, /gram|mass/i),
    T('mass', 'Mass', ['MA.3.M.1.1', 'MA.3.M.1.2'], /gram|mass/i),
    T('graphs', 'Scaled bar graphs and picture graphs', ['MA.3.DP.1.1', 'MA.3.DP.1.2'], null, /line plot/),
    T('lineplot', 'Line plots', ['MA.3.DP.1.1', 'MA.3.DP.1.2'], /line plot/),
    T('quad', 'Quadrilaterals', ['MA.3.GR.1.2']),
    T('equal', 'Equal-area shapes', ['MA.3.FR.1.1'], /area/),
    T('lines', 'Lines and symmetry', ['MA.3.GR.1.1', 'MA.3.GR.1.3']),
    T('pat', 'Even, odd, multiples and patterns', ['MA.3.AR.3.1', 'MA.3.AR.3.2', 'MA.3.AR.3.3'])
  ],
  4: [
    T('pv', 'Place value to 1,000,000', ['MA.4.NSO.1.1', 'MA.4.NSO.1.2']),
    T('round', 'Comparing and rounding', ['MA.4.NSO.1.3', 'MA.4.NSO.1.4']),
    T('mult', 'Multi-digit multiplication', ['MA.4.NSO.2.3']),
    T('div', 'Division', ['MA.4.NSO.2.4']),
    T('est', 'Estimating', ['MA.4.NSO.2.5']),
    T('multi', 'Multi-step word problems and remainders', ['MA.4.AR.1.1']),
    T('eq', 'Equations and unknowns', ['MA.4.AR.2.1', 'MA.4.AR.2.2']),
    T('factors', 'Factors, multiples and primes', ['MA.4.AR.3.1']),
    T('pat', 'Patterns', ['MA.4.AR.3.2']),
    T('equiv', 'Equivalent fractions', ['MA.4.FR.1.3']),
    T('cmpf', 'Comparing fractions', ['MA.4.FR.1.4']),
    T('dec', 'Decimals and fractions', ['MA.4.FR.1.1', 'MA.4.FR.1.2', 'MA.4.NSO.1.5', 'MA.4.NSO.2.6']),
    T('addf', 'Adding and subtracting fractions', ['MA.4.FR.2.1', 'MA.4.FR.2.2', 'MA.4.AR.1.2']),
    T('tenhund', 'Adding tenths and hundredths', ['MA.4.FR.2.3']),
    T('multf', 'Multiplying fractions by whole numbers', ['MA.4.FR.2.4', 'MA.4.AR.1.3']),
    T('angles', 'Angles', ['MA.4.GR.1.1', 'MA.4.GR.1.2', 'MA.4.GR.1.3']),
    T('area', 'Area and perimeter', ['MA.4.GR.2.1', 'MA.4.GR.2.2']),
    T('conv', 'Measurement conversions', ['MA.4.M.1.1', 'MA.4.M.1.2']),
    T('timemoney', 'Time and money', ['MA.4.M.2.1', 'MA.4.M.2.2']),
    T('data', 'Data and line plots', ['MA.4.DP.1.2', 'MA.4.DP.1.3'])
  ],
  5: [
    T('pv', 'Decimal place value', ['MA.5.NSO.1.1', 'MA.5.NSO.1.2', 'MA.5.NSO.1.3']),
    T('round', 'Comparing and rounding decimals', ['MA.5.NSO.1.4', 'MA.5.NSO.1.5']),
    T('mult', 'Multi-digit multiplication', ['MA.5.NSO.2.1']),
    T('div', 'Multi-digit division', ['MA.5.NSO.2.2']),
    T('decas', 'Adding and subtracting decimals', ['MA.5.NSO.2.3']),
    T('decmd', 'Multiplying and dividing decimals', ['MA.5.NSO.2.4', 'MA.5.NSO.2.5']),
    T('fdiv1', 'Fractions as division', ['MA.5.FR.1.1']),
    T('addf', 'Adding and subtracting fractions', ['MA.5.FR.2.1', 'MA.5.AR.1.2']),
    T('multf', 'Multiplying fractions', ['MA.5.FR.2.2', 'MA.5.FR.2.3']),
    T('divf', 'Dividing fractions', ['MA.5.FR.2.4']),
    T('multi', 'Multi-step word problems', ['MA.5.AR.1.1']),
    T('ooo', 'Expressions and order of operations', ['MA.5.AR.2.1', 'MA.5.AR.2.2', 'MA.5.AR.2.3']),
    T('eq', 'Equations', ['MA.5.AR.2.4']),
    T('pat', 'Patterns and rules', ['MA.5.AR.3.1', 'MA.5.AR.3.2']),
    T('vol', 'Volume', ['MA.5.GR.3.1', 'MA.5.GR.3.2', 'MA.5.GR.3.3']),
    T('area', 'Area and perimeter', ['MA.5.GR.2.1']),
    T('shapes', 'Shapes and solids', ['MA.5.GR.1.1', 'MA.5.GR.1.2']),
    T('coord', 'The coordinate plane', ['MA.5.GR.4.1', 'MA.5.GR.4.2']),
    T('conv', 'Measurement conversions', ['MA.5.M.1.1']),
    T('data', 'Mean, median and data', ['MA.5.DP.1.2'])
  ]
};
window.OWL_TOPICS.match = (t, it) => t.codes.includes(it.align && it.align['FL-BEST']) && (!t.re || t.re.test(it.stem)) && (!t.not || !t.not.test(it.stem));
}
