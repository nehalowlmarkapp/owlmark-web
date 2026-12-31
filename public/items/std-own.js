/* Math topic lists that follow a state's OWN standards (Nehal, 2026-12-30: "practice questions are also based on individual state's
   standards"). Holds no questions. Loaded after gap-plans.js and std-tx-fin.js, before _tidy.js.
   OWN['5~TX'] = the topics that the state teaches in that grade, in the order a family sees them. Every other topic of the grade stays
   open under "More topics". The 36-week plan of that state is made from the shared plan: a day with a topic that the state does not
   teach in this grade gets one that it does. No week is added or moved, so days that a child has checked off keep their place.
   The state's full-length test leaves the same topics out (found 2026-12-30: Texas grade 8 tests could ask about factoring, grade 4
   tests about fractions times whole numbers).

   TEXAS, read 2026-12-30: 19 TAC Chapter 111, Kindergarten to grade 2 (law.cornell.edu and regulations.justia.com copies of the code), and
   TEA's "Assessment Eligible TEKS" for grades 3 to 8. No revised K-8 math TEKS on TEA's implementation page for 2026-27 or later.
   Moved to "More topics" because Texas teaches them in another grade or not before high school:
   1 adding two-digit numbers (2.4B) · 2 skip-counting (1.5B), perimeter (3.7B) · 3 whole numbers as fractions, lines and symmetry (4.6A, B)
   4 facts (3.4F), factors and primes (5.4A), fractions times whole numbers (5.3I) · 5 fractions as division (6.2E), percents (6.4E)
   6 dividing whole numbers (5.3C) · 7 laws of exponents, equivalent expressions (6.7D), building triangles, cylinders (8.7A)
   8 exponent rules, order of operations with roots, repeated events (7.6), factoring, two-step inequalities (7.11A), x² = p, comparing
     functions, two-way tables. */
{
const OWN = window.OWL_MATH_OWN = {
  'K~TX': 'count seq cmp teen ten facts word shapes build meas coins data',
  '1~TX': 'count pv cmp more facts three word eq money shapes frac len time data',
  '2~TX': 'pv cmp more facts add100 add1000 word eq even arrays frac money shapes rows len time data',
  '3~TX': 'pv round addsub est mult two facts div unk props x10 multi coins unit fracset nline equiv cmpf poly quad area perim equal time liquid mass graphs lineplot pat fin',
  '4~TX': 'pv round dec addsub decas mult div est multi eq pat equiv cmpf addf area angles shapes conv timemoney data fin',
  '5~TX': 'pv round prime mult div decas decmd addf multf divf multi ooo pat vol area shapes coord conv money data fin',
  '6~TX': 'rat abs int intmd frmd decmd multi gcf exp fdp ratio rate pct expr equiv eq twovar ineq coord area tsum vol stats statq plots fin',
  '7~TX': 'ops conv word propr prop urate propw pct units sim eq ineq circle area scale angles solid prob comp simul sample stats graphs fin',
  '8~TX': 'irr sci slope lineq func eq sys scatter pyth volcs sa angles trans congr sim fin',

  // VIRGINIA, 2023 Mathematics Standards of Learning (doe.virginia.gov, grade documents and the full K-8 text), on the tests of 2026-27.
  'K~VA': 'count seq cmp pat teen facts ten word meas shapes build data',
  '1~VA': 'count pv cmp pat money frac facts eq word len shapes time data',
  '2~VA': 'skip pat pv cmp even frac money facts add100 word eq len time shapes data',
  '3~VA': 'pv round unit fracset cmpf coins addsub est mult div facts multi liquid mass meas area perim time poly graphs pat',
  '4~VA': 'pv round equiv cmpf dec addsub est mult div facts factors gcf multi addf multf decas conv timemoney area shapes solid lgr prob pat',
  '5~VA': 'pv round cmpf prime mult div multi addf gcf multf decas decmd ooo conv area tria vol ang tsum shapes data prob pat',
  '6~VA': 'fdp rat abs exp frmd multi int intmd circle area coord symm circgraph stats ratio rate eq ineq',
  '7~VA': 'sci conv roots ops word prop propr propw units prism cyl sim scale dil prob slope expr eq ineq',
  '8~VA': 'irr pct angles pyr trans pyth area prob box scatter expr func lineq slope eq ineq',

  // OKLAHOMA, 2022 Oklahoma Academic Standards for Mathematics (oklahoma.gov; grade 8 is Pre-Algebra).
  'K~OK': 'count seq cmp pat ten build shapes meas coins data',
  '1~OK': 'pv count more cmp pat facts word eq frac money shapes len time data',
  '2~OK': 'pv more even cmp pat facts add100 word eq arrays frac money shapes len time data',
  '3~OK': 'pv round addsub est mult facts div two unit fracset nline cmpf coins pat props unk poly ang perim meas area time graphs lineplot',
  '4~OK': 'pv round facts mult est multi div equiv cmpf addf dec timemoney pat eq shapes solid angles area vol conv data',
  '5~OK': 'pv round cmpf div multi addf decas pat coord ooo shapes vol ang conv data',
  '6~OK': 'rat int fdp exp gcf ratio rate pct frmd decmd multi coord twovar expr equiv eq ineq trans symm area pairs tsum stats prob',
  '7~OK': 'conv abs ops word propr propw prop pct eq ineq expr prism area circle wcap sim dil scale trans stats graphs prob',
  '8~OK': 'exp sci irr func lineq slope expr eq ineq pyth sa stats scatter prob',

  // NEBRASKA, 2022 College and Career Ready Standards for Mathematics (adopted text).
  'K~NE': 'count seq cmp teen ten facts word shapes build meas coins data',
  '1~NE': 'count pv cmp facts more addsub2 eq three word shapes frac len money time data',
  '2~NE': 'skip pv cmp facts add100 more add1000 word arrays even shapes rows frac len money time data',
  '3~NE': 'pv unit equiv nline whole cmpf addsub est unk multi props mult div facts x10 quad perim area liquid mass meas time graphs lineplot',
  '4~NE': 'pv round dec equiv cmpf addf multf factors addsub mult div est eq multi shapes angles conv area data',
  '5~NE': 'pv pow10 round cmpf fdiv1 multf divf addf decas mult div ooo shapes coord pat conv area vol data',
  '6~NE': 'gcf rat abs div decmd decas frmd exp ratio rate pct fdp coord expr equiv eq ineq area vol nets plots stats statq circgraph prob',
  '7~NE': 'ops word propr prop propw pct scale expr eq ineq angles area prism circle sample prob',
  '8~NE': 'irr sci exp roots eq slope angles trans congr sim pyth volcs scatter',

  // SOUTH CAROLINA, 2025 College- and Career-Ready Mathematics Standards, and the SC READY assessment specifications of September 2026.
  'K~SC': 'count seq cmp pat teen ten facts word shapes meas coins data',
  '1~SC': 'pv more count cmp pat frac eq word facts addsub2 len time money shapes data',
  '2~SC': 'pv more cmp pat frac add100 eq word facts even arrays len time money shapes data',
  '3~SC': 'pv round unit fracset whole equiv cmpf addsub mult div facts unk pat area perim coins time meas liquid ang lines graphs lineplot',
  '4~SC': 'pv round dec equiv cmpf addsub est compare mult div addf multf decas factors pat multi eq area timemoney shapes data',
  '5~SC': 'pv pow10 round cmpf mult div decas decmd addf multf divf gcf pat ooo area vol conv coord data prob',
  '6~SC': 'fdp rat abs twovar expr exp eq ineq ratio ratmodel rate equiv int intmd frmd decas decmd multi area vol nets pairs coord plots stats statq mad prob',
  '7~SC': 'conv propr prop propw pct eq ineq expr urate units exp ops word circle tri solid tsum sim scale angles stats prob comp simul',
  '8~SC': 'fdp irr func lineq slope compf eq ineq exp pyth pyth3 volcs angles congr sim trans scatter stats prob',

  // INDIANA, 2023 Academic Standards (in.gov/doe). A 2026 set takes over for teaching and tests in 2027-28: read it again then.
  'K~IN': 'count seq cmp pat teen facts ten word shapes meas data',
  '1~IN': 'count pv cmp pat facts eq word addsub2 shapes frac len time money data',
  '2~IN': 'skip pat pv even cmp word add100 add1000 shapes rows frac len time money data',
  '3~IN': 'pv unit nline equiv cmpf round addsub mult div facts pat quad lines equal liquid mass meas time coins area perim graphs',
  '4~IN': 'pv equiv cmpf dec round mult div compare factors multi addf pat shapes conv timemoney area data',
  '5~IN': 'cmpf fdiv1 pv pow10 round pct div multi addf multf divf decas decmd coord shapes conv area tria vol data',
  '6~IN': 'rat frmd decmd multi gcf equiv exp fdp rate ratio ratmodel twovar expr eq ineq coord abs tsum inang area vol plots stats statq',
  '7~IN': 'ops primef roots propr prop propw pct expr word eq ineq slope scale circle cyl prism sample stats prob',
  '8~IN': 'irr exp eq ineq func fmodel lineq slope compf sys trans sim volcs pyth scatter prob',

  // MINNESOTA: Kindergarten to grade 2 follow the 2022 standards; grades 3 to 8 the 2007 standards, which the MCA-III of spring 2027
  // still tests. The 2022 standards come to every grade, with the MCA-IV, in 2027-28: read grades 3 to 8 again then.
  'K~MN': 'count seq cmp pat teen ten facts word shapes build meas data',
  '1~MN': 'count pv cmp pat facts word addsub2 eq frac len money shapes data',
  '2~MN': 'pv cmp more add100 add1000 word facts eq frac arrays rows skip pat len money shapes data',
  '3~MN': 'pv round addsub mult div facts two unit fracset nline cmpf pat unk lines poly perim time meas coins graphs lineplot',
  '4~MN': 'facts mult est multi div equiv cmpf addf dec round pat eq shapes angles area data',
  '5~MN': 'div multi pv round cmpf addf decas pat coord ooo shapes tria vol sa data',
  '6~MN': 'fdp gcf ratio rate pct frmd decmd multi twovar expr equiv eq ineq area vol nets pairs tsum inang prob',
  '7~MN': 'conv ops word abs propr propw prop pct expr eq ineq circle cyl sim scale trans stats graphs prob',
  '8~MN': 'irr exp sci func slope lineq expr ooo roots eq ineq sys pyth scatter'
};
/* EVERY OTHER STATE AND DC (2026-12-30). Their standards grew out of the Common Core, so the list is the Common Core's own (CCL) with each
   state's changes (DIFF). Compared grade by grade, Kindergarten to grade 8, with the full text of each state's standards in the U.S. academic
   standards data set of 1EdTech and Learning Commons (CC BY 4.0, version 1.2.0, December 2025). Word for word the Common Core, or without a
   change that moves a skill to another grade: CO CT DE DC HI IL MI NV NH NJ NM OR VT WA. Read elsewhere, because they changed for 2026-27:
   Maryland (2025 standards, Kindergarten to grade 8 from 2026-27, crosswalks on msde.maryland.gov) and Montana (ARM 10.53.502 to 510 in
   force since July 1, 2026). NEW SETS THAT ARE COMING, read again then: Louisiana, Utah 2027-28, North Carolina 2028-29, Washington and South
   Dakota (2026 sets, not in use yet). Skills that these states name and that have no topic here yet:
   sequences (MA RI grade 7), radicals (UT 8), area of triangles in grade 4 (MD), time zones (AK), polygons in grade 3 (AL KY NY OH TN). */
const CCL = {
  K: 'count seq cmp teen facts word ten shapes build meas data',
  1: 'count pv cmp more facts word three eq addsub2 frac len time shapes data',
  2: 'pv skip cmp more facts add100 add1000 word eq even arrays rows frac len time money shapes data',
  3: 'mult div unk facts props x10 multi est round addsub pat unit nline equiv whole cmpf area perim time liquid mass quad equal graphs lineplot',
  4: 'pv round addsub mult div multi est eq factors pat equiv cmpf addf multf dec angles shapes area conv timemoney data',
  5: 'pv round mult div multi decas decmd fdiv1 addf multf divf ooo pat vol area shapes coord conv money data',
  6: 'ratio rate pct fdp frmd div decmd multi gcf rat abs coord exp expr equiv eq ineq twovar area vol stats plots',
  7: 'propr prop urate propw pct ops conv word expr eq ineq scale tri angles circle area prism stats sample prob',
  8: 'irr exp sci roots slope lineq eq sys func compf trans congr sim angles pyth volcs scatter twoway' };
const CCS = 'AL AK AZ AR CA CO CT DE DC GA HI ID IL IA KS KY LA ME MD MA MI MS MO MT NV NH NJ NM NY NC ND OH OR PA RI SD TN UT VT WA WV WI WY';
const but = no => CCS.split(' ').filter(s => !no.split(' ').includes(s)).join(' ');
// [grade, '+topic after another' or '-topics', states]
const DIFF = [
  ['K', '+pat cmp', 'AL AK GA ND NY TN'], [1, '+pat cmp', 'AL AK GA ND'], [2, '+pat skip', 'AL AK GA'], // repeating and growing patterns (2026-12-30)
  ['K', '+coins data', 'LA WV NY TN KY WY AR MO GA MT AK'],
  [1, '+money time', 'AL AK AR GA ID IA KY LA ME MD MA MS MO MT NY NC ND OH RI SD TN UT WV WY'],
  [2, '-rows', 'GA NC ND'], [2, '+perim len', 'AR'],
  [3, '+pv est', 'AR GA MD MO NY ND PA TN WV'], [3, '+coins time', 'AZ LA SD ND OH PA TN'], [3, '+lines quad', 'GA ND'], [3, '+ang quad', 'ND'],
  [3, '-equal', 'GA NC'], [3, '-round lineplot mass', 'NC'],
  [4, '+facts mult', 'MA RI WI ND'], [4, '-angles', 'KS'], [4, '-multf', 'GA'], [4, '-pat', 'MD'], [4, '-round', 'NC'],
  [5, '+prime div', 'AZ CA ND'], [5, '+cmpf addf', 'GA MO'], [5, '-decmd area', 'GA'], [5, '-fdiv1', 'MO ND'], [5, '-divf', 'ND'], [5, '-round', 'NC'],
  [6, '-twovar', 'AR GA ND'], [6, '-div', 'GA'], [6, '-abs', 'ND'], [6, '+int abs', 'MS NC'], [6, '+prob plots', 'NY'],
  [7, '-tri', 'AR GA KS MD'], [7, '-angles', 'KS MD'], [7, '+cyl prism', 'GA KS MD'], [7, '+volps prism', 'MD'], [7, '+twovar propr', 'AR'], [7, '+slope propr', 'GA'],
  [7, '+sim scale', 'OH'], [7, '+graphs sample', 'AR KY'], [7, '+abs ops', 'ND'], [7, '-stats', 'ND'], [7, '-sample', 'NY'],
  [8, '+ineq eq', 'AR GA MD MO NC ND TN'], [8, '+prob twoway', 'AZ AR MD'], [8, '+prob scatter', 'TN'], [8, '+ooo roots', 'ND'],
  [8, '-trans congr sim', 'GA KS MD'], [8, '-congr', 'TN'], [8, '-angles', 'AR GA'], [8, '-exp', 'KS'], [8, '-volcs', 'MD'], [8, '-twoway', 'GA KS KY NY TN'],
  // The Owl Notes that got a topic of their own on 2026-12-30 (note-m*-think.js). States by the wording of their standard in the same data set.
  [3, '+meas liquid', but('MO')],
  [3, '+fracset unit', 'AR GA MD'],
  [4, '+compare est', CCS],
  [4, '+triarea area', 'MD'],
  [5, '+pow10 pv', but('NC')],
  [6, '+decas frmd', CCS],
  [6, '+statq stats', CCS],
  [6, '+mad statq', 'AZ CA CO CT DE DC HI ID IL IA ME MD MI MO MT NV NH NJ NM ND OR SD UT VT WA WI'],
  [6, '+ratmodel ratio', but('AR GA KY MO NY NC PA WY')],
  [6, '+density rate', 'MA RI'],
  [6, '+nets vol', CCS],
  [6, '+circgraph plots', 'MA MO RI TN'],
  [7, '+simul prob', but('AR ND WY')],
  [7, '+comp prob', but('AZ AR GA MD TN')],
  [7, '+pcterr pct', but('GA KY MO NY NC ND PA WY')],
  [8, '+fmodel func', but('MO')],
  [8, '+drawtri angles', 'MD'],
  [8, '+pyth3 pyth', but('AL AR NC WY')],
  [8, '+judge scatter', 'MD'] ];
for (const s of CCS.split(' ')) for (const g of Object.keys(CCL)){
  let l = CCL[g].split(' ');
  for (const [dg, what, ss] of DIFF) if (String(dg) === g && ss.split(' ').includes(s)){
    const w = what.slice(1).split(' '); for (const t of w) if (what[0] === '-' || t === w[1]) if (!l.includes(t)) throw new Error(`std-own.js: ${g}~${s} has no ${t}`);
    if (what[0] === '-') l = l.filter(t => !w.includes(t)); else l.splice(l.indexOf(w[1]) + 1, 0, w[0]);
  }
  OWN[g + '~' + s] = l.join(' ');
}
const T = window.OWL_TOPICS, P = window.OWL_PLANS, S = window.OWL_SCI_LIST = window.OWL_SCI_LIST || {};
// FLORIDA has its own built-in test and plan. Its lists come from _gap.js; with the topics of 2026-12-30 they are written out here.
const FLA = {
  3: 'mult div unk facts props multi pv round x10 addsub est unit equiv cmpf nline whole area perim time liquid mass meas graphs lineplot quad equal lines pat',
  4: 'pv round facts mult div est compare multi eq factors pat equiv cmpf dec addf multf angles area conv timemoney data',
  5: 'pv round mult div decas decmd fdiv1 addf multf divf multi ooo pat vol area shapes coord conv money data pct',
  6: 'rat abs int intmd frmd decas decmd multi gcf exp fdp ratio rate pct expr equiv eq ineq coord area vol nets stats statq plots',
  7: 'ops conv word exp expr eq ineq prop propr propw pct pcterr units area circle scale cyl stats sample graphs prob simul',
  8: 'irr exp sci ooo prob poly eq ineq roots slope lineq sys func fmodel scatter pyth angles drawtri trans sim' }; // pcterr: a clarification of MA.7.AR.3.1; fmodel: MA.8.F.1.3 (read 2026-12-31)
for (const g in FLA) S[g + '~FL'] = FLA[g];
const nameOf = (g, id) => T[g].find(t => t.id === id).name;
/* READING (2026-12-30). The topics are Owlmark's own and wider than one standard, so a state's list is all of the grade's topics without the
   ones that its standards do not name in that grade (ROFF for every state but Florida, then RDIFF brings some back). Compared with the full
   text of each state's reading and language arts standards in the same open data set, and read elsewhere where that text is older: Georgia's
   standards of 2025-26 (cobbk12.org copies for K-2, 3-5 and 6-8) and South Dakota's of 2025 (doe.sd.gov). To read again when they start:
   Louisiana 2027-28, Ohio and Washington (2026 sets, no school year given yet), North Carolina. Maryland's revised pages for K-2 and grades 5-7 (marylandpublicschools.org) name the same skills as its older text.
   K facts and opinions · 1 rhyming (Kindergarten in most states), facts and opinions, opposites · 2 opposites, similes and idioms
   6 to 8 rhetorical appeals and devices (persuasive techniques in Virginia). */
const RALL = { K: 'rhyme sounds parts letters words snd spell sight meaning listen fo caps', // every topic of the grade, written out: on the published site some topics are added after this file runs
  1: 'rhyme vowels parts digraph longv dec snd spell sight endings opp group story info fo caps gram', 2: 'syn ant ctx afx vt dec spell story poetry fig info author caps gram' };
for (const g of '345') RALL[g] = 'story theme' + (g === '5' ? ' accounts' : '') + ' poetry fig main struct media author cite ctx words roots punct gram' + (g === '3' ? ' sent' : '') + ' revise essay narr research hear' + (g === '3' ? ' psnd wread' : '');
for (const g of '678') RALL[g] = 'story theme poetry fig main' + (g === '8' ? '' : ' ideas') + ' media author cite rhet ctx words roots punct gram revise essay narr research hear';
const ROFF = { K: 'fo', 1: 'rhyme fo opp', 2: 'ant fig', 3: 'hear psnd wread', 4: 'hear', 5: 'hear', 6: 'rhet hear', 7: 'rhet hear', 8: 'rhet hear' };
const HEAR = { hear: 'AL AZ CA CT DE DC HI ID IN MI MO NV NH OR SD VT WA WV WY' }; if (window.OWL_HEAR && window.OWL_HEAR !== HEAR.hear) throw new Error('std-own.js: the listening states differ from std-topicof.js'); // listening and word reading are practiced only where the state's own reading test has them (std-topicof.js)
const RDIFF = { K: { fo: 'GA NE' }, 1: { rhyme: 'AL AZ SC TX', fo: 'SC VA', opp: 'AL AZ GA ID IN KY OK VA' },
  2: { ant: 'AL AZ AR GA IN KY MO ND OK SD TX VA', fig: 'AL AR CO GA ME NE OK SC SD TN TX WV WI' }, 3: { ...HEAR, psnd: 'AL', wread: 'AL MD' }, 4: HEAR, 5: HEAR, 6: { rhet: 'SC FL', ...HEAR }, 7: { rhet: 'AL GA SC TX VA FL', ...HEAR }, 8: { rhet: 'AL GA OK SC TX VA FL', ...HEAR } };
const ROWN = window.OWL_READ_OWN = {};
for (const s of (CCS + ' IN MN NE OK SC TX VA FL').split(' ')) for (const g of Object.keys(ROFF)){ if (s === 'FL' && 'K12'.includes(g)) continue; // Florida's own list, without the parts that only other states test
  const no = ROFF[g].split(' ').filter(t => !((RDIFF[g][t] || '').split(' ').includes(s))).concat(g === 'K' && s === 'UT' ? 'rhyme' : []); // Utah starts with syllables, not rhymes
  if (!window.OWL_DATA && s === 'AL' && T['R' + g].map(t => t.id).join(' ') !== RALL[g]) throw new Error('std-own.js: RALL does not match the topics of R' + g);
  ROWN[`R${g}~${s}`] = RALL[g].split(' ').filter(t => !no.includes(t)).join(' ');
}
for (const [key, str] of [...Object.entries(OWN), ...Object.entries(ROWN)]){
  const [g, s] = key.split('~'), list = str.split(' ');
  if (window.OWL_DATA){ S[key] = str; continue; } // on the published site the topics and finished plans come with the page (tools/build-site.cjs)
  for (const id of list) if (!T[g].some(t => t.id === id)) throw new Error(`std-own.js: no topic ${id} in grade ${g} (${s})`);
  if (new Set(list).size !== list.length) throw new Error('std-own.js: a topic is listed twice in ' + key);
  S[key] = str;
  const base = P && (P[key] || P[g]); if (!base) continue;
  const pl = P[key] = { ...base, weeks: base.weeks.map(w => ({ ...w, days: w.days.map(d => ({ ...d })) })) }, on = id => list.includes(id), W = pl.weeks;
  const uses = {}; for (const w of W) for (const d of w.days) if (d.topic && !d.review) uses[d.topic] = (uses[d.topic] || 0) + 1;
  const free = []; W.forEach((w, i) => { if (w.days.some(d => d.topic && !d.review && !on(d.topic))) free.push(i); });
  const owed = list.filter(id => !uses[id]);
  // A topic with no day yet takes a whole week that is free now, the last free week first. Then the topics with the fewest days get the rest.
  const next = () => owed.length ? owed.pop() : list.slice().sort((a, b) => (uses[a] || 0) - (uses[b] || 0) || list.indexOf(a) - list.indexOf(b))[0];
  for (const i of free.reverse()){
    const id = next(), w = W[i]; let n = 0;
    for (const d of w.days) if (d.topic && !d.review && !on(d.topic)){ d.topic = id; n++; }
    uses[id] = (uses[id] || 0) + n; w.title = nameOf(g, w.days.find(d => d.topic && !d.review).topic);
  }
  // No free week left: the second day of the topic that has the most days.
  for (const id of owed.splice(0)){
    const most = Object.keys(uses).filter(on).sort((a, b) => uses[b] - uses[a])[0]; let i = W.length - 1;
    while (i >= 0 && !(W[i].days[1] && W[i].days[1].topic === most && !W[i].days[1].review)) i--;
    if (i >= 0){ W[i].days[1].topic = id; uses[most]--; uses[id] = 1; }
  }
  // A review day looks back at a topic that came before it.
  W.forEach((w, i) => w.days.forEach(d => { if (d.topic && d.review && !on(d.topic)){ let j = i - 1; const before = []; for (; j >= 0; j--) for (const x of W[j].days) if (x.topic && !x.review && !before.includes(x.topic)) before.push(x.topic); d.topic = before[Math.min(2, before.length - 1)] || w.days[0].topic; } }));
}

/* Full-length tests. A topic that the state does not teach in this grade stays off its test. A topic of std-more.js or std-borrow.js (its code
   starts with OWN) is on the test of the states that teach it, in the category of an older question of the same kind (LIKE), and on no
   other test. Questions without a topic stay as they were. */
const LIKE = { '3.meas': 'M.1.1', '3.fracset': 'FR.1.1', '4.compare': 'AR.2.2', '4.triarea': 'GR.2.1', '5.pow10': 'NSO.1.1',
  'K.coins': 'DP.1.1', 'K.pat': 'AR.1.1', '1.pat': 'AR.1.1', '2.pat': 'AR.1.1', '3.two': 'NSO.2.4', '3.coins': 'M.2.1', '3.poly': 'GR.1.2', '3.ang': 'GR.1.1', '4.decas': 'NSO.2.6', '4.gcf': 'AR.3.1', '4.lgr': 'DP.1.1', '4.prob': 'DP.1.1', '4.solid': 'GR.1.1', '4.vol': 'GR.2.1',
  '5.prime': 'NSO.2.1', '5.gcf': 'NSO.2.1', '5.cmpf': 'NSO.1.4', '5.ang': 'GR.1.1', '5.tsum': 'GR.1.1', '5.tria': 'GR.2.1', '5.sa': 'GR.3.1', '5.prob': 'DP.1.2',
  '6.circle': 'GR.2.1', '6.tsum': 'GR.2.1', '6.inang': 'GR.2.1', '6.pairs': 'GR.2.1', '6.symm': 'GR.2.1', '6.trans': 'GR.1.1', '6.prob': 'DP.1.1', '6.circgraph': 'DP.1.1', '6.decas': 'NSO.2.1', '6.statq': 'DP.1.1', '6.mad': 'DP.1.2', '6.ratmodel': 'AR.3.1', '6.density': 'AR.3.2', '6.nets': 'GR.2.4',
  '7.abs': 'NSO.2.1', '7.twovar': 'AR.4.2', '7.volps': 'GR.1.4', '7.comp': 'DP.2.3', '7.pcterr': 'AR.3.1', '7.simul': 'DP.2.4', '7.primef': 'NSO.1.2', '7.sci': 'NSO.1.2', '7.roots': 'NSO.1.2', '7.slope': 'AR.4.2', '7.prism': 'GR.1.4', '7.sim': 'GR.1.5', '7.wcap': 'GR.1.4', '7.dil': 'GR.1.5', '7.trans': 'GR.1.5', '7.tsum': 'GR.1.5',
  '8.pct': 'NSO.1.7', '8.fdp': 'NSO.1.2', '8.expr': 'AR.1.3', '8.area': 'GR.1.1', '8.sa': 'GR.1.1', '8.pyr': 'GR.1.1', '8.box': 'DP.1.1', '8.stats': 'DP.1.1', '8.fmodel': 'F.1.3', '8.drawtri': 'GR.1.3', '8.pyth3': 'GR.1.1', '8.judge': 'DP.1.3' };
const ST = window.OWL_STATE, own = it => { const c = (it.align && it.align['FL-BEST']) || ''; return c.startsWith('OWN.') ? c.slice(4) : ''; };
const off = window.OWL_OWN_OFF = (it, g, s) => { const l = OWN[g + '~' + s] || ROWN[g + '~' + s] || ((s === 'FL' || !s) && FLA[g]), t = l && (T[g] || []).find(t => T.match(t, it)); return !!t && !` ${l} `.includes(` ${t.id} `); }; // g is the bank: '5' math, 'R5' reading. asked for Kindergarten to grade 2, which have no state profile, and for Florida's built-in tests (since 2026-12-31: questions written after _gap.js could reach them)
if (ST && ST.profile){
  const base = ST.profile;
  ST.profile = (state, subj, grade, ...r) => {
    const p = base(state, subj, grade, ...r); if (!p || (subj !== 'math' && subj !== 'read')) return p;
    if (subj === 'read'){ const was = p.onTest, k = 'R' + grade; if (ROWN[k + '~' + state]) p.onTest = function(it, g){ return !off(it, k, state) && (was ? was.call(this, it, g) : !it.practice); }; return p; }
    const on = p.onTest, cat = p.cat, list = OWN[grade + '~' + state] || ''; // the profile is made new on every call (see _gap.js)
    p.onTest = function(it, g){ const k = own(it); if (k) return !it.dup && ` ${list} `.includes(` ${k.split('.')[1]} `); /* dup: a copy from the same grade (_note.js) */ return !(list && off(it, g, state)) && (on ? on.call(this, it, g) : !it.practice); };
    p.cat = function(it, g){ const k = own(it); return cat.call(this, k ? { ...it, ownTp: k.split('.')[1], align: { 'FL-BEST': `MA.${k.split('.')[0]}.${LIKE[k]}` } } : it, g); };
    return p;
  };
}
/* Questions written later for a skill of _gap.js carry its code but not its mark. They get it here, with the Common Core code, so that every
   state's test treats them like the first ones (2026-12-31). */
const GCC = { '8.paral': () => '8.G.A.5', '4.shapes': s => /symmetr|fold/i.test(s) ? '4.G.A.3' : '4.G.A.2', '7.tri': s => /slice|\bcuts?\b/i.test(s) && !/straw|stick|board|pole|pipe|fence/i.test(s) ? '7.G.A.3' : '7.G.A.2' };
for (const g in window.OWL_GAPS || {}) for (const it of ((window.OWL_BANK || {})[g] || {}).items || []){ const c = it.align && it.align['FL-BEST'], id = c && !it.gap && Object.keys(OWL_GAPS[g]).find(k => OWL_GAPS[g][k][0] === c); if (!id) continue;
  it.gap = id; if (!it.align.CCSS) it.align = { ...it.align, CCSS: GCC[g + '.' + id] ? GCC[g + '.' + id](String(it.stem)) : ((window.OWL_CCSS[g] || {})[id] || { cc: [] }).cc[0] }; }
for (const [k, n] of Object.entries(window.OWL_BORROW || {})) if (!LIKE[k.slice(4)]) throw new Error('std-own.js: LIKE has no ' + k);
}
