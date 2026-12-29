/* Owlmark reading topic practice sets and 36-week reading plans (K-8): themed units first, mixed review in the last weeks.
   Topics group Florida B.E.S.T. ELA benchmarks into skills a parent recognizes; an optional pattern narrows a
   benchmark to the questions that fit. Topic names and the week-by-week sequence are Owlmark's own.
   Loaded after topics.js and plans.js (same shapes as math). */
(() => {
const T = (id, name, codes, re, not, tags) => ({ id, name, codes, re, not, tags });
const TG = (id, name, codes, tags) => T(id, name, codes, null, null, tags); // practice-only questions carry a tag naming their topic
const TP = window.OWL_TOPICS = window.OWL_TOPICS || {};
const g35 = (g, author, roots, punct) => [
  T('story', 'Characters, plot and point of view', [`ELA.${g}.R.1.1`, `ELA.${g}.R.1.3`]),
  T('theme', 'Theme and comparing texts', [`ELA.${g}.R.1.2`, `ELA.${g}.R.3.3`]),
  T('poetry', 'Poetry and figurative language', [`ELA.${g}.R.1.4`, `ELA.${g}.R.3.1`]),
  TG('fig', g === 3 ? 'Similes, metaphors, personification and hyperbole' : 'Figurative language, idioms and adages', [`ELA.${g}.R.3.1`], ['fig']),
  T('main', 'Central idea and summarizing', [`ELA.${g}.R.2.2`, `ELA.${g}.R.3.2`]),
  T('struct', 'Text structure and features', [`ELA.${g}.R.2.1`]),
  T('author', author, [`ELA.${g}.R.2.3`, `ELA.${g}.R.2.4`]),
  TG('ctx', 'Context clues', [`ELA.${g}.V.1.3`], ['ctx']),
  { ...TG('words', 'Homophones, multiple meanings and shades of meaning', [`ELA.${g}.V.1.3`], ['wrd']), only: true },
  TG('roots', roots, [`ELA.${g}.V.1.2`], ['root']),
  TG('punct', punct, [`ELA.${g}.C.3.1`], ['punct']),
  TG('gram', 'Grammar and usage', [`ELA.${g}.C.3.1`], ['gram'])
];
TP.RK = [
  T('rhyme', 'Rhyming words', ['ELA.K.F.1.2'], /rhyme/i),
  T('sounds', 'Beginning, middle and ending sounds', ['ELA.K.F.1.2'], /begins with|ends with|middle sound/i),
  T('parts', 'Clapping word parts', ['ELA.K.F.1.2'], /parts|together|claps?\b/i),
  T('letters', 'Letters and their sounds', ['ELA.K.F.1.1', 'ELA.K.F.1.3'], /letter/i, null, ['let']),
  T('words', 'Reading short words', ['ELA.K.F.1.3'], null, /letter/i, ['dec']),
  { ...TG('snd', 'Counting and changing sounds', ['ELA.K.F.1.2'], ['snd']), only: true },
  { ...TG('spell', 'Spelling short words', ['ELA.K.F.1.3'], ['spell']), only: true },
  T('sight', 'Sight words', ['ELA.K.F.1.4']),
  T('meaning', 'Sorting words by meaning', ['ELA.K.V.1.3']),
  T('listen', 'Listening to stories and facts', ['ELA.K.R.1.1', 'ELA.K.R.2.2', 'ELA.K.R.2.4', 'ELA.K.R.3.1', 'ELA.K.R.3.2']),
  TG('fo', 'Facts and opinions', ['ELA.K.R.2.4'], ['fo']),
  TG('caps', 'Capital letters, periods and question marks', ['ELA.K.C.3.1'], ['punct'])
];
TP.R1 = [
  T('rhyme', 'Rhyming words', ['ELA.1.F.1.2'], /rhyme/i),
  T('vowels', 'Short vowel sounds', ['ELA.1.F.1.2', 'ELA.1.F.1.3'], /vowel sound/i),
  T('parts', 'Syllables and word parts', ['ELA.1.F.1.2'], /syllable|without|parts/i),
  T('digraph', 'Digraphs: sh, ch, th, wh', ['ELA.1.F.1.3'], /begins with the letters/i),
  T('longv', 'Silent e and long vowels', ['ELA.1.F.1.3'], /long|letter e/i),
  { ...TG('dec', 'Reading words and sentences', ['ELA.1.F.1.3'], ['dec']), only: true },
  { ...TG('snd', 'Counting and changing sounds', ['ELA.1.F.1.2'], ['snd']), only: true },
  { ...TG('spell', 'Spelling words you hear', ['ELA.1.F.1.3'], ['spell']), only: true },
  T('sight', 'Sight words', ['ELA.1.F.1.4']),
  T('endings', 'Word endings: -s, -ed, -ing', ['ELA.1.V.1.2']),
  T('opp', 'Opposites', ['ELA.1.V.1.3'], /opposite/i),
  T('group', 'Words that go together', ['ELA.1.V.1.3'], null, /opposite/i),
  T('story', 'Stories and poems', ['ELA.1.R.1.1', 'ELA.1.R.1.2', 'ELA.1.R.1.3', 'ELA.1.R.1.4', 'ELA.1.R.3.1', 'ELA.1.R.3.2']),
  T('info', 'Facts and text features', ['ELA.1.R.2.1', 'ELA.1.R.2.2', 'ELA.1.R.2.3']),
  TG('fo', 'Facts and opinions', ['ELA.1.R.2.4'], ['fo']),
  TG('caps', 'Capitals, end marks and commas', ['ELA.1.C.3.1'], ['punct']),
  TG('gram', 'Nouns, pronouns and verbs', ['ELA.1.C.3.1'], ['gram'])
];
TP.R2 = [
  T('syn', 'Synonyms', ['ELA.2.V.1.3'], /same as/i),
  T('ant', 'Antonyms', ['ELA.2.V.1.3'], /opposite/i),
  T('ctx', 'Context clues', ['ELA.2.V.1.3'], null, /same as|opposite/i, ['ctx']),
  T('afx', 'Prefixes and suffixes', ['ELA.2.V.1.2']),
  TG('vt', 'Vowel teams, r-controlled vowels and spelling', ['ELA.2.F.1.3'], ['vt']),
  { ...TG('dec', 'Reading longer words', ['ELA.2.F.1.3'], ['dec']), only: true },
  { ...TG('spell', 'Spelling words you hear', ['ELA.2.F.1.3'], ['spell']), only: true },
  T('story', 'Characters, setting and lessons', ['ELA.2.R.1.1', 'ELA.2.R.1.2', 'ELA.2.R.1.3']),
  T('poetry', 'Poems and describing words', ['ELA.2.R.1.4', 'ELA.2.R.3.1']),
  TG('fig', 'Similes and idioms', ['ELA.2.R.3.1'], ['fig']),
  T('info', 'Main idea and text features', ['ELA.2.R.2.1', 'ELA.2.R.2.2', 'ELA.2.R.3.3']),
  T('author', "Author's purpose and opinions", ['ELA.2.R.2.3', 'ELA.2.R.2.4', 'ELA.2.R.3.2']),
  TG('caps', 'Capitals, apostrophes and commas', ['ELA.2.C.3.1'], ['punct']),
  TG('gram', 'Irregular words, group nouns and pronouns', ['ELA.2.C.3.1'], ['gram'])
];
TP.R3 = g35(3, "Author's purpose, claims and evidence", 'Prefixes and suffixes', 'Capitals, commas and quotation marks');
TP.R4 = g35(4, "Author's perspective, claims and evidence", 'Prefixes, suffixes and Greek and Latin roots', 'Commas and quotation marks');
TP.R5 = g35(5, "Author's purpose, perspective and claims", 'Prefixes, suffixes and Greek and Latin roots', 'Commas and punctuation');

// Grades 6-8: FAST ELA Reading 6-8 benchmarks, named for parents. Wording changes by grade where the benchmark does.
const g68 = g => [
  T('story', { 6: 'Characters, plot and narrators', 7: 'Setting, plot and narrators you can trust (or not)', 8: "Characters, setting, plot and perspectives" }[g], [`ELA.${g}.R.1.1`, `ELA.${g}.R.1.3`]),
  T('theme', { 6: 'Theme and texts from different times', 7: "Themes and authors' perspectives", 8: 'Themes and archetypes' }[g], [`ELA.${g}.R.1.2`, `ELA.${g}.R.3.3`]),
  T('poetry', { 6: 'Poetry forms and figurative language', 7: 'Odes, sonnets, elegies and figurative language', 8: 'Poetry: structure, sound and imagery' }[g], [`ELA.${g}.R.1.4`, `ELA.${g}.R.3.1`]),
  TG('fig', { 6: 'Figurative language and tone', 7: 'Figurative language, tone and allusions', 8: 'Figurative language and symbols' }[g], [`ELA.${g}.R.3.1`], ['fig']),
  T('main', g === 6 ? 'Central idea and text structure' : 'Central ideas and text structure', [`ELA.${g}.R.2.2`, `ELA.${g}.R.2.1`]),
  T('author', { 6: "Author's purpose and arguments", 7: "Author's word choice and judging arguments", 8: "Author's appeals and judging arguments" }[g], [`ELA.${g}.R.2.3`, `ELA.${g}.R.2.4`]),
  TG('rhet', g === 6 ? 'Rhetorical appeals: ethos, pathos and logos' : 'Rhetorical appeals and devices', [`ELA.${g}.R.3.4`], ['rhet']),
  TG('ctx', 'Context clues and word meaning', [`ELA.${g}.V.1.3`], ['ctx']),
  { ...TG('words', 'Connotation, homophones and shades of meaning', [`ELA.${g}.V.1.3`], ['wrd']), only: true },
  TG('roots', 'Greek and Latin roots and affixes', [`ELA.${g}.V.1.2`], ['root']),
  TG('punct', g === 6 ? 'Commas and punctuation' : 'Commas, dashes and parentheses', [`ELA.${g}.C.3.1`], ['punct']),
  TG('gram', { 6: 'Grammar: pronouns, tense and sentences', 7: 'Grammar: sentence structure and modifiers', 8: 'Grammar: verbals, voice and mood' }[g], [`ELA.${g}.C.3.1`], ['gram'])
];
TP.R6 = g68(6); TP.R7 = g68(7); TP.R8 = g68(8);
if (!TP.match) TP.match = (t, it) => t.codes.includes(it.align && it.align['FL-BEST']) && (!t.re || t.re.test(it.stem)) && (!t.not || !t.not.test(it.stem));
// A tagged (practice-only) question belongs only to the topics that list its tag; untagged questions match by benchmark as before,
// except in topics marked only, which take tagged questions alone.
if (!TP.match.tagged){ const base = TP.match; TP.match = (t, it) => (it.tag ? !!(t.tags && t.tags.includes(it.tag)) : t.only !== true) && base(t, it); TP.match.tagged = true; }

const P = window.OWL_PLANS = window.OWL_PLANS || {};
if (!P.build) return;
P.RK = P.build([
  ['Rhyming words', ['rhyme', 'sight'], 3], ['Beginning sounds', ['sounds', 'letters'], 3], ['Letters and sounds', ['letters', 'sight'], 3],
  ['Clapping word parts', ['parts', 'sounds'], 2], ['Ending and middle sounds', ['sounds', 'words'], 3], ['Reading short words', ['words', 'spell'], 3],
  ['Writing sentences', ['caps', 'words'], 3], ['Sorting words', ['meaning', 'rhyme'], 2], ['Facts and opinions', ['fo', 'listen'], 2],
  ['Reading short words', ['words', 'snd'], 2], ['Listening to stories', ['listen', 'caps'], 3], ['Letters and words', ['letters', 'spell'], 2]
]);
P.R1 = P.build([
  ['Rhyming and syllables', ['rhyme', 'parts'], 2], ['Short vowel sounds', ['vowels', 'sight'], 3], ['Capitals and end marks', ['caps', 'vowels'], 2],
  ['Digraphs: sh, ch, th, wh', ['digraph', 'spell'], 3], ['Nouns, pronouns and verbs', ['gram', 'endings'], 3], ['Word endings', ['endings', 'snd'], 2],
  ['Silent e and long vowels', ['longv', 'spell'], 3], ['Opposites and word groups', ['opp', 'group'], 2], ['Facts and opinions', ['fo', 'info'], 2],
  ['Long and short vowels', ['longv', 'dec'], 2], ['Reading stories', ['story', 'dec'], 3], ['Reading for facts', ['info', 'longv'], 2]
]);
P.R2 = P.build([
  ['Stories and characters', ['story', 'syn'], 3], ['Vowel teams and spelling', ['vt', 'spell'], 3], ['Main idea and text features', ['info', 'ctx'], 3],
  ['Capitals and apostrophes', ['caps', 'spell'], 2], ['Poems, similes and idioms', ['poetry', 'fig'], 3], ["Author's purpose and opinions", ['author', 'ant'], 3],
  ['Irregular words and pronouns', ['gram', 'afx'], 3], ['Stories and lessons', ['story', 'ctx'], 3], ['Prefixes and suffixes', ['afx', 'dec'], 2],
  ['Reading to learn', ['info', 'author'], 3], ['Putting it all together', ['story', 'caps'], 2]
]);
const p35 = () => P.build([
  ['Characters and plot', ['story', 'ctx'], 3], ['Word relationships', ['words', 'gram'], 2], ['Central idea and summarizing', ['main', 'roots'], 3], ['Grammar and usage', ['gram', 'ctx'], 2],
  ['Poetry and figurative language', ['poetry', 'fig'], 3], ['Text structure and features', ['struct', 'punct'], 3], ['Theme and comparing texts', ['theme', 'roots'], 3],
  ["The author's choices", ['author', 'gram'], 3], ['Figurative language', ['fig', 'words'], 2], ['Commas and punctuation', ['punct', 'words'], 2],
  ['Putting it all together', ['author', 'theme'], 3], ['Informational reading review', ['main', 'struct'], 2]
]);
P.R3 = p35(); P.R4 = p35(); P.R5 = p35();
const p68 = () => P.build([
  ['Characters, plot and point of view', ['story', 'ctx'], 3], ['Grammar and usage', ['gram', 'words'], 2], ['Central ideas and structure', ['main', 'roots'], 3], ['Rhetorical appeals', ['rhet', 'gram'], 2],
  ['Poetry and figurative language', ['poetry', 'fig'], 3], ['Punctuation', ['punct', 'words'], 2], ['Theme and comparing texts', ['theme', 'roots'], 3],
  ["The author's choices and arguments", ['author', 'rhet'], 3], ['Figurative language', ['fig', 'ctx'], 2], ['Word meaning', ['words', 'punct'], 2],
  ['Putting it all together', ['author', 'theme'], 3], ['Informational reading review', ['main', 'story'], 3]
]);
P.R6 = p68(); P.R7 = p68(); P.R8 = p68();

})();
