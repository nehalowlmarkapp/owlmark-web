/* Owlmark reading topic practice sets and 36-week reading plans (K-5): themed units first, mixed review in the last weeks.
   Topics group Florida B.E.S.T. ELA benchmarks into skills a parent recognizes; an optional pattern narrows a
   benchmark to the questions that fit. Topic names and the week-by-week sequence are Owlmark's own.
   Loaded after topics.js and plans.js (same shapes as math). */
(() => {
const T = (id, name, codes, re, not) => ({ id, name, codes, re, not });
const TP = window.OWL_TOPICS = window.OWL_TOPICS || {};
const g35 = (g, author) => [
  T('story', 'Characters, plot and point of view', [`ELA.${g}.R.1.1`, `ELA.${g}.R.1.3`]),
  T('theme', 'Theme and comparing texts', [`ELA.${g}.R.1.2`, `ELA.${g}.R.3.3`]),
  T('poetry', 'Poetry and figurative language', [`ELA.${g}.R.1.4`, `ELA.${g}.R.3.1`]),
  T('main', 'Central idea and summarizing', [`ELA.${g}.R.2.2`, `ELA.${g}.R.3.2`]),
  T('struct', 'Text structure and features', [`ELA.${g}.R.2.1`]),
  T('author', author, [`ELA.${g}.R.2.3`, `ELA.${g}.R.2.4`]),
  T('vocab', 'Context clues and word parts', [`ELA.${g}.V.1.2`, `ELA.${g}.V.1.3`])
];
TP.RK = [
  T('rhyme', 'Rhyming words', ['ELA.K.F.1.2'], /rhyme/i),
  T('sounds', 'Beginning, middle and ending sounds', ['ELA.K.F.1.2'], /begins with|ends with|middle sound/i),
  T('parts', 'Clapping word parts', ['ELA.K.F.1.2'], /parts|together/i),
  T('letters', 'Letters and their sounds', ['ELA.K.F.1.1', 'ELA.K.F.1.3'], /letter/i),
  T('words', 'Reading short words', ['ELA.K.F.1.3'], null, /letter/i),
  T('sight', 'Sight words', ['ELA.K.F.1.4']),
  T('meaning', 'Sorting words by meaning', ['ELA.K.V.1.3']),
  T('listen', 'Listening to stories and facts', ['ELA.K.R.1.1', 'ELA.K.R.2.2', 'ELA.K.R.2.4', 'ELA.K.R.3.1', 'ELA.K.R.3.2'])
];
TP.R1 = [
  T('rhyme', 'Rhyming words', ['ELA.1.F.1.2'], /rhyme/i),
  T('vowels', 'Short vowel sounds', ['ELA.1.F.1.2', 'ELA.1.F.1.3'], /vowel sound/i),
  T('parts', 'Syllables and word parts', ['ELA.1.F.1.2'], /syllable|without|parts/i),
  T('digraph', 'Digraphs: sh, ch, th, wh', ['ELA.1.F.1.3'], /begins with the letters/i),
  T('longv', 'Silent e and long vowels', ['ELA.1.F.1.3'], /long|letter e/i),
  T('sight', 'Sight words', ['ELA.1.F.1.4']),
  T('endings', 'Word endings: -s, -ed, -ing', ['ELA.1.V.1.2']),
  T('opp', 'Opposites', ['ELA.1.V.1.3'], /opposite/i),
  T('group', 'Words that go together', ['ELA.1.V.1.3'], null, /opposite/i),
  T('story', 'Stories and poems', ['ELA.1.R.1.1', 'ELA.1.R.1.2', 'ELA.1.R.1.3', 'ELA.1.R.1.4', 'ELA.1.R.3.1', 'ELA.1.R.3.2']),
  T('info', 'Facts and text features', ['ELA.1.R.2.1', 'ELA.1.R.2.2', 'ELA.1.R.2.3'])
];
TP.R2 = [
  T('syn', 'Synonyms', ['ELA.2.V.1.3'], /same as/i),
  T('ant', 'Antonyms', ['ELA.2.V.1.3'], /opposite/i),
  T('afx', 'Prefixes and suffixes', ['ELA.2.V.1.2']),
  T('story', 'Characters, setting and lessons', ['ELA.2.R.1.1', 'ELA.2.R.1.2', 'ELA.2.R.1.3']),
  T('poetry', 'Poems and describing words', ['ELA.2.R.1.4', 'ELA.2.R.3.1']),
  T('info', 'Main idea and text features', ['ELA.2.R.2.1', 'ELA.2.R.2.2', 'ELA.2.R.3.3']),
  T('author', "Author's purpose and opinions", ['ELA.2.R.2.3', 'ELA.2.R.2.4', 'ELA.2.R.3.2'])
];
TP.R3 = g35(3, "Author's purpose, claims and evidence");
TP.R4 = g35(4, "Author's perspective, claims and evidence");
TP.R5 = g35(5, "Author's purpose, perspective and claims");
if (!TP.match) TP.match = (t, it) => t.codes.includes(it.align && it.align['FL-BEST']) && (!t.re || t.re.test(it.stem)) && (!t.not || !t.not.test(it.stem));

const P = window.OWL_PLANS = window.OWL_PLANS || {};
if (!P.build) return;
P.RK = P.build([
  ['Rhyming words', ['rhyme', 'sight'], 3], ['Beginning sounds', ['sounds', 'letters'], 4], ['Letters and sounds', ['letters', 'sight'], 3],
  ['Clapping word parts', ['parts', 'sounds'], 2], ['Ending and middle sounds', ['sounds', 'words'], 3], ['Reading short words', ['words', 'sight'], 4],
  ['Sorting words', ['meaning', 'rhyme'], 3], ['Reading short words', ['words', 'parts'], 3], ['Listening to stories', ['listen', 'sounds'], 3], ['Letters and words', ['letters', 'listen'], 3]
]);
P.R1 = P.build([
  ['Rhyming and syllables', ['rhyme', 'parts'], 2], ['Short vowel sounds', ['vowels', 'sight'], 3], ['Digraphs: sh, ch, th, wh', ['digraph', 'sight'], 3],
  ['Word endings', ['endings', 'vowels'], 3], ['Silent e and long vowels', ['longv', 'sight'], 4], ['Opposites', ['opp', 'digraph'], 2],
  ['Words that go together', ['group', 'endings'], 2], ['Long and short vowels', ['longv', 'vowels'], 3], ['Sight words', ['sight', 'opp'], 2], ['Reading stories', ['story', 'endings'], 3], ['Reading for facts', ['info', 'longv'], 3]
]);
P.R2 = P.build([
  ['Stories and characters', ['story', 'syn'], 4], ['Main idea and text features', ['info', 'ant'], 4], ['Poems and describing words', ['poetry', 'afx'], 3],
  ["Author's purpose and opinions", ['author', 'syn'], 4], ['Stories and lessons', ['story', 'afx'], 4], ['Reading to learn', ['info', 'author'], 4],
  ['Prefixes and suffixes', ['afx', 'ant'], 4], ['Putting it all together', ['story', 'info'], 4]
]);
const p35 = () => P.build([
  ['Characters and plot', ['story', 'vocab'], 4], ['Central idea and summarizing', ['main', 'vocab'], 4], ['Poetry and figurative language', ['poetry', 'vocab'], 3],
  ['Text structure and features', ['struct', 'story'], 4], ['Theme and comparing texts', ['theme', 'main'], 4], ["The author's choices", ['author', 'struct'], 4],
  ['Putting it all together', ['story', 'author'], 3], ['Poetry and theme', ['poetry', 'theme'], 2], ['Informational reading review', ['main', 'struct'], 3]
]);
P.R3 = p35(); P.R4 = p35(); P.R5 = p35();
})();
