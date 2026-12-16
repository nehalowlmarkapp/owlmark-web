/* Grades 6-8 math: topic practice sets, Common Core alignment and 36-week weekly plans.
   Loaded after topics.js, ccss.js and plans.js (it adds grades 6, 7 and 8 to OWL_TOPICS, OWL_CCSS and OWL_PLANS).
   Topic names, groupings and the weekly sequence are Owlmark's own. */
{
const T = (id, name, codes, re, not) => ({ id, name, codes, re, not });
Object.assign(window.OWL_TOPICS, {
  6: [
    T('rat', 'Integers and rational numbers on a number line', ['MA.6.NSO.1.1', 'MA.6.NSO.1.2']),
    T('abs', 'Absolute value', ['MA.6.NSO.1.3', 'MA.6.NSO.1.4']),
    T('int', 'Adding and subtracting integers', ['MA.6.NSO.4.1']),
    T('intmd', 'Multiplying and dividing integers', ['MA.6.NSO.4.2']),
    T('frmd', 'Multiplying and dividing fractions', ['MA.6.NSO.2.2']),
    T('decmd', 'Multiplying and dividing decimals', ['MA.6.NSO.2.1']),
    T('multi', 'Multi-step problems with fractions and decimals', ['MA.6.NSO.2.3']),
    T('gcf', 'GCF, LCM and prime factorization', ['MA.6.NSO.3.1', 'MA.6.NSO.3.2', 'MA.6.NSO.3.4']),
    T('exp', 'Exponents', ['MA.6.NSO.3.3']),
    T('fdp', 'Fractions, decimals and percents', ['MA.6.NSO.3.5']),
    T('ratio', 'Ratios and ratio tables', ['MA.6.AR.3.1', 'MA.6.AR.3.3']),
    T('rate', 'Unit rates and unit conversions', ['MA.6.AR.3.2', 'MA.6.AR.3.5']),
    T('pct', 'Percent problems', ['MA.6.AR.3.4']),
    T('expr', 'Writing and evaluating expressions', ['MA.6.AR.1.1', 'MA.6.AR.1.3']),
    T('equiv', 'Equivalent expressions', ['MA.6.AR.1.4']),
    T('eq', 'One-step equations', ['MA.6.AR.2.1', 'MA.6.AR.2.2', 'MA.6.AR.2.3', 'MA.6.AR.2.4']),
    T('ineq', 'Inequalities', ['MA.6.AR.1.2']),
    T('coord', 'The coordinate plane', ['MA.6.GR.1.1', 'MA.6.GR.1.2', 'MA.6.GR.1.3']),
    T('area', 'Area of triangles and other shapes', ['MA.6.GR.2.1', 'MA.6.GR.2.2']),
    T('vol', 'Volume and surface area', ['MA.6.GR.2.3', 'MA.6.GR.2.4']),
    T('stats', 'Mean, median, mode and range', ['MA.6.DP.1.1', 'MA.6.DP.1.2', 'MA.6.DP.1.6']),
    T('plots', 'Box plots, line plots and data shape', ['MA.6.DP.1.3', 'MA.6.DP.1.4', 'MA.6.DP.1.5'])
  ],
  7: [
    T('ops', 'Adding, subtracting, multiplying and dividing rational numbers', ['MA.7.NSO.2.1', 'MA.7.NSO.2.2']),
    T('conv', 'Fractions, decimals and percents', ['MA.7.NSO.1.2']),
    T('word', 'Rational number word problems', ['MA.7.NSO.2.3']),
    T('exp', 'Laws of exponents', ['MA.7.NSO.1.1']),
    T('expr', 'Equivalent linear expressions', ['MA.7.AR.1.1', 'MA.7.AR.1.2']),
    T('eq', 'Two-step equations', ['MA.7.AR.2.2']),
    T('ineq', 'Inequalities', ['MA.7.AR.2.1']),
    T('prop', 'Proportions', ['MA.7.AR.3.2']),
    T('propr', 'Proportional relationships', ['MA.7.AR.4.1', 'MA.7.AR.4.2', 'MA.7.AR.4.3', 'MA.7.AR.4.4']),
    T('propw', 'Proportional word problems', ['MA.7.AR.4.5']),
    T('pct', 'Percent problems: tax, tips, discounts and interest', ['MA.7.AR.3.1']),
    T('units', 'Converting between measurement systems', ['MA.7.AR.3.3']),
    T('area', 'Area of parallelograms, trapezoids and composite shapes', ['MA.7.GR.1.1', 'MA.7.GR.1.2']),
    T('circle', 'Circles: circumference and area', ['MA.7.GR.1.3', 'MA.7.GR.1.4']),
    T('scale', 'Scale drawings', ['MA.7.GR.1.5']),
    T('cyl', 'Cylinders: surface area and volume', ['MA.7.GR.2.1', 'MA.7.GR.2.2', 'MA.7.GR.2.3']),
    T('stats', 'Choosing measures and comparing data', ['MA.7.DP.1.1', 'MA.7.DP.1.2']),
    T('sample', 'Samples and predictions', ['MA.7.DP.1.3']),
    T('graphs', 'Circle graphs and choosing a graph', ['MA.7.DP.1.4', 'MA.7.DP.1.5']),
    T('prob', 'Probability', ['MA.7.DP.2.1', 'MA.7.DP.2.2', 'MA.7.DP.2.3', 'MA.7.DP.2.4'])
  ],
  8: [
    T('irr', 'Irrational numbers and square roots', ['MA.8.NSO.1.1', 'MA.8.NSO.1.2']),
    T('exp', 'Integer exponents', ['MA.8.NSO.1.3']),
    T('sci', 'Scientific notation', ['MA.8.NSO.1.4', 'MA.8.NSO.1.5', 'MA.8.NSO.1.6']),
    T('ooo', 'Order of operations with exponents and roots', ['MA.8.NSO.1.7']),
    T('prob', 'Probability of repeated events', ['MA.8.DP.2.1', 'MA.8.DP.2.2', 'MA.8.DP.2.3']),
    T('poly', 'Exponents with variables, multiplying and factoring', ['MA.8.AR.1.1', 'MA.8.AR.1.2', 'MA.8.AR.1.3']),
    T('eq', 'Multi-step equations', ['MA.8.AR.2.1']),
    T('ineq', 'Two-step inequalities', ['MA.8.AR.2.2']),
    T('roots', 'Solving x² = p and x³ = q', ['MA.8.AR.2.3']),
    T('slope', 'Slope and proportional relationships', ['MA.8.AR.3.1', 'MA.8.AR.3.2']),
    T('lineq', 'Slope-intercept form and graphing lines', ['MA.8.AR.3.3', 'MA.8.AR.3.4', 'MA.8.AR.3.5']),
    T('sys', 'Systems of linear equations', ['MA.8.AR.4.1', 'MA.8.AR.4.2', 'MA.8.AR.4.3']),
    T('func', 'Functions', ['MA.8.F.1.1', 'MA.8.F.1.2', 'MA.8.F.1.3']),
    T('scatter', 'Scatter plots and lines of fit', ['MA.8.DP.1.1', 'MA.8.DP.1.2', 'MA.8.DP.1.3']),
    T('pyth', 'The Pythagorean theorem', ['MA.8.GR.1.1', 'MA.8.GR.1.2', 'MA.8.GR.1.3']),
    T('angles', 'Angle relationships and triangle angles', ['MA.8.GR.1.4', 'MA.8.GR.1.5', 'MA.8.GR.1.6']),
    T('trans', 'Transformations', ['MA.8.GR.2.1', 'MA.8.GR.2.3']),
    T('sim', 'Dilations and similar triangles', ['MA.8.GR.2.2', 'MA.8.GR.2.4'])
  ]
});

const C = (cc, note) => ({ cc, note });
Object.assign(window.OWL_CCSS, {
  6: { rat: C(['6.NS.C.5', '6.NS.C.6a', '6.NS.C.6c', '6.NS.C.7a', '6.NS.C.7b']), abs: C(['6.NS.C.7c', '6.NS.C.7d']),
    int: C(['7.NS.A.1'], 'Common Core teaches adding and subtracting integers in grade 7.'), intmd: C(['7.NS.A.2'], 'Common Core teaches multiplying and dividing integers in grade 7.'),
    frmd: C(['6.NS.A.1'], 'Multiplying fractions is grade 5 in Common Core; dividing fractions is grade 6.'), decmd: C(['6.NS.B.3']), multi: C(['6.NS.A.1', '6.NS.B.3']),
    gcf: C(['6.NS.B.4'], 'Prime factorization is extra practice in Common Core.'), exp: C(['6.EE.A.1']), fdp: C(['6.RP.A.3c'], 'Repeating decimals are Common Core grade 7 (7.NS.A.2d).'),
    ratio: C(['6.RP.A.1', '6.RP.A.3a']), rate: C(['6.RP.A.2', '6.RP.A.3b', '6.RP.A.3d']), pct: C(['6.RP.A.3c']),
    expr: C(['6.EE.A.2a', '6.EE.A.2c']), equiv: C(['6.EE.A.3', '6.EE.A.4']), eq: C(['6.EE.B.5', '6.EE.B.7']), ineq: C(['6.EE.B.8']),
    coord: C(['6.NS.C.6b', '6.NS.C.8', '6.G.A.3']), area: C(['6.G.A.1']), vol: C(['6.G.A.2', '6.G.A.4']),
    stats: C(['6.SP.A.1', '6.SP.A.3', '6.SP.B.5c']), plots: C(['6.SP.A.2', '6.SP.B.4', '6.SP.B.5']) },
  7: { ops: C(['7.NS.A.1', '7.NS.A.2', '7.NS.A.3']), conv: C(['7.NS.A.2d']), word: C(['7.NS.A.3', '7.EE.B.3']),
    exp: C(['8.EE.A.1'], 'Common Core teaches the laws of exponents in grade 8.'), expr: C(['7.EE.A.1', '7.EE.A.2']), eq: C(['7.EE.B.4a']), ineq: C(['7.EE.B.4b']),
    prop: C(['7.RP.A.2c']), propr: C(['7.RP.A.2a', '7.RP.A.2b', '7.RP.A.2c', '7.RP.A.2d']), propw: C(['7.RP.A.2c', '7.RP.A.3']), pct: C(['7.RP.A.3']),
    units: C([], 'Converting between customary and metric units is extra practice in Common Core.'),
    area: C(['6.G.A.1', '7.G.B.6'], 'Common Core teaches parallelogram and trapezoid area in grade 6.'), circle: C(['7.G.B.4']), scale: C(['7.G.A.1']),
    cyl: C(['7.G.B.6', '8.G.C.9'], 'Common Core teaches cylinder volume in grade 8.'), stats: C(['7.SP.B.3', '7.SP.B.4']), sample: C(['7.SP.A.1', '7.SP.A.2']),
    graphs: C([], 'Circle graphs and choosing a graph are extra practice in Common Core.'), prob: C(['7.SP.C.5', '7.SP.C.6', '7.SP.C.7', '7.SP.C.8']) },
  8: { irr: C(['8.NS.A.1', '8.NS.A.2']), exp: C(['8.EE.A.1']), sci: C(['8.EE.A.3', '8.EE.A.4']), ooo: C(['8.EE.A.2']),
    prob: C(['7.SP.C.8'], 'Common Core teaches compound probability in grade 7.'), poly: C(['8.EE.A.1'], 'Multiplying and factoring expressions are Common Core high school algebra (A-SSE, A-APR).'),
    eq: C(['8.EE.C.7']), ineq: C(['7.EE.B.4b'], 'Common Core teaches two-step inequalities in grade 7.'), roots: C(['8.EE.A.2']), slope: C(['8.EE.B.5', '8.EE.B.6']),
    lineq: C(['8.EE.B.6', '8.F.B.4']), sys: C(['8.EE.C.8']), func: C(['8.F.A.1', '8.F.A.3', '8.F.B.5']), scatter: C(['8.SP.A.1', '8.SP.A.2', '8.SP.A.3']),
    pyth: C(['8.G.B.6', '8.G.B.7', '8.G.B.8']), angles: C(['8.G.A.5', '7.G.B.5']), trans: C(['8.G.A.1', '8.G.A.3']), sim: C(['8.G.A.3', '8.G.A.4', '8.G.A.5']) }
});

const P = window.OWL_PLANS;
P['6'] = P.build([
  ['Integers on the number line', ['rat'], 2], ['Absolute value', ['abs'], 1], ['Adding and subtracting integers', ['int'], 2], ['Multiplying and dividing integers', ['intmd'], 1],
  ['Multiplying and dividing fractions', ['frmd'], 2], ['Multiplying and dividing decimals', ['decmd'], 2], ['Multi-step problems', ['multi'], 1], ['GCF, LCM and prime factors', ['gcf'], 1],
  ['Exponents', ['exp'], 1], ['Fractions, decimals and percents', ['fdp'], 1], ['Ratios', ['ratio'], 2], ['Unit rates', ['rate'], 2], ['Percents', ['pct'], 2],
  ['Expressions', ['expr'], 1], ['Equivalent expressions', ['equiv'], 1], ['One-step equations', ['eq'], 2], ['Inequalities', ['ineq'], 1], ['The coordinate plane', ['coord'], 2],
  ['Area', ['area'], 2], ['Volume and surface area', ['vol'], 2], ['Mean, median and mode', ['stats'], 1], ['Box plots and data', ['plots'], 1]
]);
P['7'] = P.build([
  ['Operations with rational numbers', ['ops', 'conv'], 3], ['Rational number word problems', ['word'], 1], ['Laws of exponents', ['exp'], 1], ['Linear expressions', ['expr'], 2],
  ['Two-step equations', ['eq'], 2], ['Inequalities', ['ineq'], 2], ['Proportions', ['prop'], 2], ['Proportional relationships', ['propr', 'propw'], 3], ['Percents', ['pct'], 3],
  ['Converting units', ['units'], 1], ['Area', ['area'], 1], ['Circles', ['circle'], 2], ['Scale drawings', ['scale'], 1], ['Cylinders', ['cyl'], 2],
  ['Comparing data', ['stats'], 1], ['Samples and predictions', ['sample'], 1], ['Circle graphs', ['graphs'], 1], ['Probability', ['prob'], 3]
]);
P['8'] = P.build([
  ['Irrational numbers', ['irr'], 2], ['Integer exponents', ['exp'], 2], ['Scientific notation', ['sci'], 2], ['Order of operations', ['ooo'], 1], ['Multiplying and factoring', ['poly'], 2],
  ['Multi-step equations', ['eq'], 2], ['Inequalities', ['ineq'], 1], ['Square and cube roots', ['roots'], 1], ['Slope', ['slope'], 2], ['Graphing lines', ['lineq'], 3], ['Functions', ['func'], 2],
  ['Systems of equations', ['sys'], 3], ['Scatter plots', ['scatter'], 1], ['The Pythagorean theorem', ['pyth'], 3], ['Angles', ['angles'], 2], ['Transformations', ['trans'], 2],
  ['Similar triangles', ['sim'], 1], ['Probability', ['prob'], 1]
]);
}
