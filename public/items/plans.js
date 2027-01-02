/* Owlmark weekly practice plans: 36 weeks per grade (a 180-day school year), one theme a week, three short practice days.
   Day 1 and day 2 are topic sets; day 3 is a spiral review of an earlier topic, a quick sample test,
   or (weeks 3, 15 and 32, ahead of the fall, winter and spring FAST windows) a full-length practice test.
   P.schedule moves a full test out of a light (holiday) week to the next normal week.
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

/* School calendar. Plan weeks follow real calendar weeks (Monday to Sunday) from the day the plan starts.
   Break weeks (Thanksgiving week, winter break) pause the plan. Light weeks ask for one short set:
   weeks with a Monday or Friday federal holiday (a three-day weekend), Halloween week and
   The weeks before Thanksgiving and before winter break are full weeks (Nick). Spring break dates vary by district, so parents can skip a week. */
const DAY = 864e5, ymd = d => d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate();
const nthMon = (y, m, n) => { const d = new Date(y, m, 1); d.setDate(1 + ((8 - d.getDay()) % 7) + 7 * (n - 1)); return d; };
const lastMon = (y, m) => { const d = new Date(y, m + 1, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
const monday = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
/* Family breaks (homeschool switch only): P.off = [['2027-06-07', '2027-08-15'], ...], set by the app, else empty. A week is off when three
   or more of its weekdays are, and then the plan waits like it does for winter break, so no plan week is lost. */
P.off = [];
const offKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
P.isOff = t => { const k = offKey(new Date(t)); return P.off.some(([a, b]) => a <= k && k <= b); };
function weekKind(mon){
  if (P.off.length && [0, 1, 2, 3, 4].filter(i => P.isOff(addD(mon, i))).length >= 3) return { kind: 'break', why: 'Family break' };
  const sun = addD(mon, 6), y = mon.getFullYear(), ys = [y - 1, y, y + 1], inW = d => ymd(d) >= ymd(mon) && ymd(d) <= ymd(sun);
  for (const yy of ys){
    const tg = new Date(yy, 10, 1); tg.setDate(1 + ((11 - tg.getDay()) % 7) + 21); // 4th Thursday of November
    if (inW(tg)) return { kind: 'break', why: 'Thanksgiving break' };
    for (let d = new Date(yy, 11, 24); ymd(d) <= ymd(new Date(yy + 1, 0, 1)); d = addD(d, 1)) if (inW(d)) return { kind: 'break', why: 'Winter break' };
  }
  for (const yy of ys){
    const tg = new Date(yy, 10, 1); tg.setDate(1 + ((11 - tg.getDay()) % 7) + 21);
    const hw = new Date(yy, 9, 31), hwk = hw.getDay() === 0 || hw.getDay() === 6 ? addD(monday(hw), 0) : monday(hw); if (ymd(hwk) === ymd(mon)) return { kind: 'light', why: 'Halloween week' };
    const vet = new Date(yy, 10, 11);
    const hol = [[nthMon(yy, 8, 1), 'Labor Day'], [nthMon(yy, 0, 3), 'Martin Luther King Jr. Day'], [nthMon(yy, 1, 3), "Presidents' Day"], [lastMon(yy, 4), 'Memorial Day']];
    if (vet.getDay() === 1 || vet.getDay() === 5) hol.push([vet, 'Veterans Day']);
    for (const [d, n] of hol) if (inW(d)) return { kind: 'light', why: `${n} weekend` };
  }
  return { kind: 'normal' };
}
// Calendar weeks from the plan start: [{ mon, n (plan week, null on breaks), kind, why }]
P.calendar = (start, weeks) => { const out = []; let mon = monday(start), n = 0;
  while (n < weeks && out.length < weeks + 20 + (P.off.length ? 60 : 0)){ const k = weekKind(mon); if (k.kind !== 'break') n++; out.push({ mon: +mon, n: k.kind === 'break' ? null : n, ...k }); mon = addD(mon, 7); }
  return out; };
// School year start: the Monday of the week with August 10 (Florida and most US districts start mid-August).
// Plans are anchored here, so a family that starts in December lands on the current week of the school year.
P.schoolStart = (now = Date.now()) => { const d = new Date(now), y = d.getFullYear(), s = y => monday(new Date(y, 7, 10)); return +(+d >= +s(y) ? s(y) : s(y - 1)); };
P.today = (start, weeks, now = Date.now()) => { const c = P.calendar(start, weeks), m = +monday(now); return c.find(x => x.mon === m) || (m < c[0].mon ? c[0] : c[c.length - 1]); };
// Plan weeks with their calendar dates. A full test that lands in a light week swaps with the next normal week's day 3.
P.schedule = (pl, start) => {
  const cal = P.calendar(start, pl.weeks.length), weeks = pl.weeks.map(w => ({ ...w, days: w.days.slice(), kind: 'normal' }));
  cal.forEach(c => { if (c.n) Object.assign(weeks[c.n - 1], { mon: c.mon, kind: c.kind, why: c.why }); });
  weeks.forEach((w, i) => { if (w.kind === 'light' && w.days[2].test === 'full'){
    const j = weeks.findIndex((x, k) => k > i && x.kind === 'normal' && !x.days[2].test);
    if (j >= 0) [w.days[2], weeks[j].days[2]] = [weeks[j].days[2], w.days[2]]; } });
  return { weeks, cal };
};
// This week's plan week. On a break week, brk names the break and n is the next plan week.
P.current = (start, weeks, now = Date.now()) => { const c = P.calendar(start, weeks), t = P.today(start, weeks, now), m = monday(now);
  if (P.off.length && +m > c[c.length - 1].mon && weekKind(m).why === 'Family break') return { n: weeks, brk: 'Family break' }; // a summer break after the last plan week
  return t.n ? { n: t.n } : { n: (c.find(x => x.mon > t.mon && x.n) || { n: weeks }).n, brk: t.why }; };
// The Monday after this break, with breaks in a row taken together.
P.back = (now = Date.now()) => { let m = addD(monday(now), 7); for (let i = 0; i < 60 && weekKind(m).kind === 'break'; i++) m = addD(m, 7); return +m; };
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
  ['Multiplication and division facts', ['facts'], 1], ['Place value to 1,000,000', ['pv'], 1], ['Comparing and rounding', ['round'], 1], ['Multiplication', ['mult'], 2], ['Division', ['div'], 2], ['Estimating', ['est'], 1],
  ['Multi-step word problems', ['multi'], 2], ['Equations', ['eq'], 1], ['Factors and multiples', ['factors'], 2], ['Patterns', ['pat'], 1], ['Equivalent fractions', ['equiv'], 2],
  ['Comparing fractions', ['cmpf'], 1], ['Adding and subtracting fractions', ['addf'], 2], ['Multiplying fractions', ['multf'], 2], ['Decimals', ['dec'], 2],
  ['Angles', ['angles'], 2], ['Area and perimeter', ['area'], 2], ['Measurement conversions', ['conv'], 2], ['Time and money', ['timemoney'], 1], ['Data and stem-and-leaf plots', ['data'], 2]
]);
P['5'] = P.build([
  ['Decimal place value', ['pv'], 2], ['Comparing and rounding decimals', ['round'], 2], ['Multiplication', ['mult'], 1], ['Division', ['div'], 2],
  ['Adding and subtracting decimals', ['decas'], 2], ['Multiplying and dividing decimals', ['decmd'], 2], ['Fractions as division', ['fdiv1'], 1],
  ['Adding and subtracting fractions', ['addf'], 2], ['Multiplying fractions', ['multf'], 2], ['Dividing fractions', ['divf'], 2], ['Multi-step word problems', ['multi'], 2],
  ['Expressions and equations', ['ooo'], 3], ['Patterns', ['pat'], 1], ['Volume', ['vol'], 2], ['Area and perimeter', ['area'], 1], ['Shapes and solids', ['shapes'], 1],
  ['Coordinate plane', ['coord'], 2], ['Conversions', ['conv'], 1], ['Money', ['money'], 1], ['Line graphs and data', ['data'], 2]
]);
}
