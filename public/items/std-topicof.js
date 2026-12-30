/* Questions that had no practice topic (review of 2026-12-30: Nehal asked whether practice and full tests are aligned).
   About 450 questions were on tests only: state-only grade 7 geometry and data for Texas, Oklahoma and New Mexico, the strongest grade 3
   questions (their wording did not pass the topic's text filter), state-only science, and some grade 1 phonics. A child who missed one on a
   full test got no "practice this skill" link, and topic practice never used the question.
   it.tp = the topic a question belongs to (read first by OWL_TOPICS.match in topics.js). it.tst = stays on tests only, because topic practice
   already holds a copy of the same question (std-tx-fin.js, reading-wr.js). Holds no questions. Loaded after std-borrow.js, before std-own.js. */
window.OWL_HEAR = 'AL AZ CA CT DE DC HI ID IN MI MO NV NH OR SD VT WA WV WY'; // states whose reading test has a listening part; the same list is in std-own.js, because this file is not sent to the browser
if (!window.OWL_DATA){ // on the published site the marks come with the questions (tools/build-site.cjs)
const BK = window.OWL_BANK, TP = window.OWL_TOPICS, POOL = (window.OWL_STATE || {}).items || {}, miss = window.OWL_TP_MISS = [];
const txt = i => [i.stem, i.text, ...(i.choices || []), ...(i.parts || []).flatMap(p => [p.stem, ...(p.choices || [])])].join(' ');
const set = (key, i, tp, tst) => { if (!TP[key].some(t => t.id === tp)) throw new Error(`std-topicof.js: no topic ${tp} in ${key} (${i.id})`); i.tp = tp; if (tst) i.tst = 1; };

// Topic practice gets its own copy (as reading-wr.js does), the question of the test only a mark.
const done = new Set(), copy = (key, i, tp) => { set(key, i, tp, 1); const id = 'tl-' + i.id, k = key + id; if (done.has(k)) return; done.add(k);
  BK[key].items.push({ ...i, id, tst: undefined, practice: true, topicOnly: true, ...(tp === 'hear' ? {} : { wk: 1 }), align: { ...i.align, 'FL-BEST': `OWN.${key}.${tp}` } }); };

/* 0. Three reading topics that only some states test: listening, and in grade 3 the word sounds and word reading of Alabama's and Maryland's tests. */
const L = window.OWL_LESSONS, T = o => ({ ...o, txt: true }), add = (key, id, name, only, les) => { if (!les) throw new Error('std-topicof.js: no lesson for ' + id); TP[key].push({ id, name, codes: [`OWN.${key}.${id}`], only }); (L[key] = L[key] || {})[id] = les; };
const hear35 = T({ emoji: '🎧', hook: 'On a listening test you hear a story, a talk or a set of directions. You can play it again. Good listeners make a picture in their mind and write down a few words.',
  pic: ['You hear: "Plant the seeds one inch deep. Water them every morning."', '↳ who or what: seeds', '↳ how: one inch deep', '↳ when: every morning'], cap: 'Write a few words, not whole sentences.',
  steps: ['Read the question before you listen, so you know what to listen for. In the card, you want to know what to do with the seeds.', 'Listen one time to the whole passage. Ask: what is it mostly about? The card is about planting seeds.', 'Listen again and write down short notes: who, what, when, how. The card shows three short notes.', 'Choose the answer that the speaker really said, or that two details show together.'],
  watch: [{ q: 'You hear: "The bus leaves at 8. Bring a lunch and a rain jacket. Leave your phone at home." What should you bring?', steps: ['The question asks what to bring.', 'Listen for the word "bring": a lunch and a rain jacket.', 'The phone stays at home, so it is not on the list.', 'You should bring a lunch and a rain jacket.'], a: 'a lunch and a rain jacket', careful: 'A word that you heard can still be a wrong answer. You heard "phone", but the speaker said to leave it at home.' },
    { title: 'the main idea', q: 'You hear: "Beavers cut trees with their teeth. They drag the wood to the water. Soon a dam holds the stream back." What is this mostly about?', steps: ['Every sentence tells about beavers.', 'The teeth, the wood and the water are all part of one job.', 'The job is building a dam.', 'It is mostly about how beavers build a dam.'], a: 'how beavers build a dam' }],
  ex: { q: 'You hear: "At first Mia held the rope tightly. Then she let go with one hand and waved." How does Mia change?', a: 'She becomes less afraid.', why: 'At first she holds on tightly. That shows that she is afraid.\nThen she waves with one hand. That shows that she feels safe.\nTwo details show the change.\nWhy? A speaker often shows a feeling with actions and does not name it.' }, wrong: ['She becomes angry.', 'She gets tired.', 'She loses the rope.'],
  tip: 'If you miss a part, do not guess. Play it again.' });
const hear68 = T({ ...hear35, hook: 'Listening questions ask for the main idea, the supporting details, and how well a speaker backs up a claim. You can play the audio again, so use the first time for the big idea and the second time for details.',
  pic: ['You hear: "Our town should plant more trees. Streets with trees were 6 degrees cooler in last summer\'s study."', '↳ claim: plant more trees', '↳ evidence: 6 degrees cooler, from a study', '↳ purpose: to persuade'], cap: 'Claim, evidence, purpose.',
  steps: ['Read the questions first, so you know what to listen for. In the card, the talk is about trees in a town.', 'Listen once for the purpose: does the speaker inform, persuade, or tell a story? In the card, "should" shows that the speaker wants to persuade.', 'Listen again and note the claim and its evidence in a few words. In the card, the evidence is the study: 6 degrees cooler.', 'Judge the evidence: is it a fact that fits the claim, or only a feeling? A study with a number is stronger than "Everybody loves trees."'],
  watch: [{ q: 'You hear: "Skipping breakfast is a mistake. In our class survey, 14 of the 20 students who skipped it felt tired by ten o\'clock. And honestly, pancakes are great." Which detail supports the claim best?', steps: ['The claim: skipping breakfast is a mistake.', 'The survey gives a number that fits the claim.', '"Pancakes are great" is an opinion about food and proves nothing about being tired.', 'The survey result supports the claim best.'], a: 'the survey result: 14 of 20 felt tired', careful: 'A funny or friendly detail is easy to remember, but it may not support the claim.' },
    { title: 'what a speaker implies', q: 'You hear: "The old bridge has carried this town for ninety years. Next month, for the first time, it will be quiet." What does the speaker suggest?', steps: ['The bridge was always in use.', '"For the first time, it will be quiet" means that no one will cross it.', 'The speaker does not say "closed", but the two details show it.', 'The bridge will close next month.'], a: 'The bridge will close next month.' }],
  ex: { q: 'You hear: "I have tried many study apps. This one is the best, because I say so." What is the problem with the argument?', a: 'It gives no evidence for the claim.', why: 'The claim is that the app is the best.\n"Because I say so" is not a fact, a number or an example.\nSo the claim has no evidence.\nWhy does it matter? Listeners can only check a claim if the speaker gives reasons.' }, wrong: ['It has too many facts.', 'It never makes a claim.', 'It is about the wrong app.'],
  tip: 'Write C for the claim and E for each piece of evidence while you listen.' });
for (const g of [3, 4, 5, 6, 7, 8]) add('R' + g, 'hear', 'Listening to a passage', window.OWL_HEAR, g < 6 ? hear35 : hear68);
add('R3', 'psnd', 'Changing the sounds in a word', 'AL', L.R1.snd);
add('R3', 'wread', 'Vowel patterns, word parts and quick word reading', 'AL MD', L.R2.dec);

/* 1. Shared questions, by id. */
const BY = {
  3: { facts: 'g3t-0019..27', area: 'g3t-0037..45 g3k-0012..14 g3d-0022..24 g3z-0034..37 g3u-0001..2 g3n-0010 g3j-0039 g3j-0044 g3y-0030 g3c-0001..2 g3aa-0009', unk: 'g3v-0025..32 g3bb-0006',
    perim: 'g3k-0015..17 g3z-0040 g3u-0011..12 g3j-0040 g3y-0029', multi: 'g3z-0003 g3u-0006 g3j-0001 g3y-0035 g3l-0001..2', mult: 'g3z-0004..5 g3m-0131', div: 'g3z-0007..9 g3z-0011..12 g3u-0005',
    liquid: '3gen-unitlm-03 3gen-unitlm-08 g3i-0013', props: 'g3aa-0002 g3bb-0012' },
  5: { multi: 'g5y-0001..2' },
  RK: { parts: 'rKl-0006' },
  R1: { snd: 'r1r-0001..4', digraph: 'r1r-0006 r1k-0009 r1l-0006', dec: 'r1r-0007..11 r1l-0009..10', vowels: 'r1l-0001..3 r1p-0001..2', parts: 'r1l-0008', endings: 'r1l-0012' }
};
for (const [key, m] of Object.entries(BY)) for (const [tp, ids] of Object.entries(m)) for (const r of ids.split(' ')){
  const [a, to] = r.split('..'), k = a.lastIndexOf('-') + 1, lo = +a.slice(k), hi = to ? +to : lo;
  const l = BK[key].items.filter(i => i.id.slice(0, k) === a.slice(0, k) && +i.id.slice(k) >= lo && +i.id.slice(k) <= hi && !TP[key].some(t => TP.match(t, i)));
  if (!l.length) throw new Error('std-topicof.js: nothing left to mark for ' + r); l.forEach(i => set(key, i, tp)); }

/* 2. State science, by the state's own code. */
const SCI = {
  S3: [[/^3\.ESS2\.2/, 'wcycle'], [/^3\.ESS2\.1/, 'spheres']],
  S4: [[/^4\.LS2/, 'webs'], [/ETS/, 'inquiry']],
  S5: [[/^4\.7$/, 'ocean'], [/^4\.8$/, 'sheds'], [/^4\.4b/, 'eco']],
  S6: [[/^6\.LS2\.4/, 'biomes'], [/^6\.LS2\.1/, 'popul']],
  S7: [[/^7\.LS3/, 'genes']],
  S8: [[/^6\.8$/, 'sheds'], [/^3\.4\.6-8\.D|^LS\.8$/, 'impact'], [/^6\.6$/, 'mixsol'], [/^6\.4$/, 'climate'], [/^PS\.3$/, 'ptable'], [/^PS\.8$/, 'machines'], [/^PS\.9$/, 'circuits'], [/ETS/, 'engineer']]
};
for (const [key, rules] of Object.entries(SCI)) for (const i of BK[key].items){
  const c = (i.align || {})['FL-BEST'] || ''; if (TP[key].some(t => TP.match(t, i))) continue;
  const r = rules.find(([re]) => re.test(c)); if (!r) { miss.push(key + ' ' + i.id + ' ' + c); continue; }
  set(key, i, TP[key].some(t => t.id === r[1]) ? r[1] : 'land'); }

/* 3. Grade 7 geometry and data of Texas, Oklahoma and New Mexico. */
const geo = t => /circumference|circle|round |radius|diameter|wheel|Wi-Fi|sprinkler/i.test(t) && !/circle graph/.test(t);
const G7 = {
  'TX-7': [[/^7\.9\((A|D)\)/, 'solid', 1], [/^7\.13/, 'fin', 1], [/^7\.(9\(B\)|5\(B\))/, 'circle'], [/^7\.9\(C\)/, 'area'], [/^7\.5\(A\)/, 'sim'], [/^7\.5\(C\)/, t => /similar|shadow/.test(t) ? 'sim' : 'scale'],
    [/^7\.11\(C\)/, 'angles'], [/^7\.4\(E\)/, 'units'], [/^7\.6\(G\)/, 'graphs'], [/^7\.12\(A\)/, 'stats'], [/^7\.12/, 'sample'], [/^7\.6/, 'prob'], [/^7\.4/, 'prop']],
  'OK-7': [[/^7\.GM\.1/, 'prism'], [/^7\.GM\.2/, 'area'], [/^7\.GM\.3\.1/, 'wcap'], [/^7\.GM\.3/, 'circle'], [/^7\.GM\.4\.1/, t => /dilat/i.test(t) ? 'dil' : 'sim'], [/^7\.GM\.4\.2/, t => /similar|shadow/.test(t) ? 'sim' : 'scale'],
    [/^7\.GM\.4\.3/, 'trans'], [/^7\.D\.1\.1/, 'stats'], [/^7\.D\.1\.2/, 'graphs'], [/^7\.D\.2/, 'prob']],
  'NM-7': [[/^7\.G\.A\.1/, 'scale'], [/^7\.G\.A\.[23]/, 'tri'], [/^7\.G\.B\.4/, 'circle'], [/^7\.G\.B\.5/, 'angles'], [/^7\.G\.B\.6/, t => /prism|net |tent|trough|box|tank/i.test(t) ? 'prism' : 'area'], [/^7\.SP\.A/, 'sample'], [/^7\.SP\.B/, 'stats'], [/^7\.SP\.C/, 'prob']]
};
for (const [k, rules] of Object.entries(G7)) for (const i of POOL[k] || []){ if (i.type === 'write') continue;
  const c = i.align.TEKS || i.align.OAS || i.align.CCSS || '', r = rules.find(([re]) => re.test(c)); if (!r) { miss.push(k + ' ' + i.id + ' ' + c); continue; }
  set('7', i, typeof r[1] === 'function' ? r[1](txt(i)) : r[1], r[2]); }

/* 4. Texas money questions of the other grades: topic practice has its own copies. */
for (const g of [3, 4, 5, 6, 8]) for (const i of POOL['TX-' + g] || []) if (/^(3\.9|4\.10|5\.10|6\.14|8\.12)/.test((i.align || {}).TEKS || '')) set(String(g), i, 'fin', 1);

/* 5. Writing, research and listening parts of reading tests. */
for (const g of [3, 4, 5, 6, 7, 8]) for (const p of ['W', 'LR', 'RX', 'WS', 'EW']) for (const i of POOL[`${p}-R${g}`] || []){
  if (i.type === 'write') continue; const c = (i.align || {}).CCSS || '';
  if (/^SL/.test(c)) copy('R' + g, i, 'hear');
  else if (i.cat === 'research' || p === 'RX') set('R' + g, i, 'research', 1);
  else if (i.cat === 'write') set('R' + g, i, 'revise', 1);
  else if (/^L\.\d\.1/.test(c)) set('R' + g, i, 'gram'); else if (/^L\.\d\.2/.test(c)) set('R' + g, i, 'punct'); else if (/^L\.\d\.4/.test(c)) set('R' + g, i, 'ctx'); else if (/^L\.\d\.3/.test(c)) set('R' + g, i, 'revise');
  else miss.push(`${p}-R${g} ${i.id} ${c} ${i.cat}`); }
for (const [k, pool] of Object.entries(POOL)){ if (!/^(AL|MD|TN|IN|MI)-R[23]$/.test(k)) continue; const key = k.slice(3);
  for (const i of pool){ if (i.type === 'write') continue; const c = (i.align || {}).CCSS || '';
    const t = key === 'R3' ? (/^RF\.1/.test(c) ? 'psnd' : 'wread') : /^RF/.test(c) ? 'dec' : /^L\.2\.2/.test(c) ? (/spell/i.test(txt(i)) ? 'spell' : 'caps') : /^L\.2\.1/.test(c) ? 'gram' : '';
    if (t && key === 'R3') copy(key, i, t); else if (t) set(key, i, t); else miss.push(k + ' ' + i.id + ' ' + c); } }
}
