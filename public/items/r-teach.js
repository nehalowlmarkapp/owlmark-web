/* Owlmark reading explanations, written the way a good teacher explains (Nick, 2026-12-16):
   assume the child has not learned the skill yet, so every explanation first shows HOW to answer this kind of
   question, step by step, then gives the reason for this answer on a last line that starts with "Why".
   The steps are Owlmark's own teaching language for each skill. The item's own explanation becomes the Why line.
   The app shows the steps as a numbered list (why lines separated by \n). Loaded after every reading bank file. */
{
const BANK = window.OWL_BANK;
// [test, steps]. test is a RegExp on the question, or a function (item, skill code) => boolean. First match wins.
const S = (re, steps) => [re, steps];
const code = (...k) => (it, c) => k.includes(c);
const tag = (...t) => it => t.includes(it.tag);
const RULES = [
  // Sounds in words (K-1)
  S(/rhyme/i, ['Say the word out loud and listen to how it ends.', 'Say each answer the same way. Rhyming words end with the same sound, like cat and hat.', 'Pick the one whose ending sound matches.']),
  S(/begins? with the same (two )?sounds?/i, ['Say the word slowly and listen to the very first sound.', 'Say each answer and listen to its first sound.', 'Pick the word that starts with the same sound.']),
  S(/ends? with the same sound/i, ['Say the word slowly and listen to the very last sound.', 'Say each answer and listen to its last sound.', 'Pick the word that ends with the same sound.']),
  S(/middle sound|same vowel sound/i, ['Stretch the word out slowly, like c... a... t.', 'Listen for the vowel sound in the middle.', 'Stretch each answer the same way and pick the one with the same middle sound.']),
  S(/how many (parts|syllables|sounds)/i, ['Say the word slowly.', 'Clap (or tap) each time you hear a new part.', 'Count your claps. That number is the answer.']),
  S(/put these word parts together/i, ['Say the first part, then the second part.', 'Now say them together, a little faster each time.', 'The word you hear is the answer.']),
  S(/now say it without/i, ['Say the whole word.', 'Now say it again, but leave out the part the question tells you to drop.', 'The part that is left is the answer.']),
  S(/which letter makes the (first|last) sound/i, ['Say the word slowly and listen for the sound the question asks about.', 'Make that sound by itself.', 'Think of the letter that makes that sound.']),
  S(/capital letter for/i, ['Look at the small (lowercase) letter.', 'Think of the same letter in its big (capital) form.', 'Find the choice that is the same letter, only bigger.']),
  S(/letter, not a word/i, ['A letter is one symbol, like t.', 'A word is made of letters put together, like top.', 'Find the choice that is only one letter.']),
  S(/^(find|read) the word|picture shows the word/i, ['Look at the first letter of each choice.', 'Then check the middle letters and the last letter, one at a time.', 'Only one choice has every letter in the same order.']),
  S(/begins with the letters/i, ['Look at the first two letters of each word.', 'Two letters like sh, ch, th and wh work together to make one sound.', 'Pick the word that starts with the two letters the question names.']),
  S(/letter e to the end|long [aeiou]|long vowel/i, ['A long vowel says its own name, like a in cake.', 'An e at the end of a short word is silent, but it makes the vowel before it say its name.', 'Say each choice and listen for the long vowel sound.']),
  S(/spelled correctly/i, ['Say the word slowly and listen to each sound.', 'Think about which letters spell each sound. Vowel teams like ai, ee and oa work together.', 'Look closely at each choice, letter by letter, and pick the one that looks right.']),
  // Word meanings
  S(/opposite/i, ['Think about what the word means.', 'An opposite means the reverse, like hot and cold or up and down.', 'Pick the word that means the reverse.']),
  S(/same as|almost the same/i, ['Think about what the word means.', 'Words that mean almost the same thing are called synonyms, like big and large.', 'Try each choice in place of the word. The right one keeps the meaning the same.']),
  S(/does not belong|belongs with|go together|which one is a|which word fits/i, ['Think about what each word names.', 'Find the group most of the words fit in, like fruits or animals.', 'Pick the word that fits (or does not fit) the group, as the question asks.']),
  S(/more than one/i, ['Most words add -s to mean more than one: one cat, two cats.', 'Words that end in s, x, ch or sh add -es: one box, two boxes.', 'Some words change: one child, two children; one mouse, two mice.']),
  S(/names a feeling/i, ['A feeling word tells how someone feels inside, like happy, sad or scared.', 'Read each choice and ask: Can a person feel this?', 'Things you can touch (table) and actions (run) are not feelings.']),
  S(/already did it|right now|tomorrow|yesterday|when did/i, ['Look for a time word (yesterday, right now, tomorrow) or the ending on the action word.', 'Yesterday means it already happened (often -ed). Right now means it is happening (-ing). Tomorrow means it will happen (will).', 'Pick the verb that matches the time word.']),
  S(/^what does the word \S+ mean\?|prefix|suffix|root/i, ['Split the word into parts: the prefix (beginning), the base word or root, and the suffix (ending).', 'Think about what each part means. For example, re- means again and -less means without.', 'Put the meanings together, then check that they make sense.']),
  S(/homophone|^which word correctly finishes the sentence|^which word finishes the sentence correctly/i, ['Read the sentence and think about what it needs to mean.', 'Some words sound the same but are spelled differently and mean different things (to, too, two).', 'Try each choice in the blank. Pick the one whose meaning fits.']),
  S(/strongest|weakest/i, ['Think about how strong each word is. Some words mean almost the same thing but are stronger, like warm, hot and scorching.', 'Put the words in order from weakest to strongest.', 'Pick the word at the end the question asks for.']),
  S(/what does \S+ mean in this sentence/i, ['Some words have more than one meaning, like bat (an animal or a stick for baseball).', 'Read the whole sentence and look at the other words for clues.', 'Pick the meaning that makes sense in this sentence.']),
  // Conventions
  S(/best completes the sentence/i, ['Read the whole sentence and think about what it is saying.', 'Look for clue words that tell you what kind of word fits.', 'Try each choice in the blank. Pick the one that makes the most sense.']),
  S(/kind of sentence/i, ['Look at the end mark first: a question mark means a question, an exclamation point usually shows strong feeling.', 'If it tells someone to do something, it is a command. If it just tells something, it is a statement.', 'Pick the kind that matches.']),
  S(/complete subject/i, ['Ask: Who or what is this sentence about? That whole group of words is the complete subject.', 'It usually comes before the action word.', 'Include every word that describes who or what, like "The tall giraffe."']),
  S(/complete predicate/i, ['Find the action word (verb).', 'The complete predicate is the verb plus all the words after it that tell about the action.', 'It tells what the subject does or is.']),
  S(/preposition/i, ['A preposition shows where or when something is, like under, over, after or between.', 'Look for the word that answers "Where?" or "When?" with a noun after it.', 'Check that the word is not a naming word or an action word.']),
  S(/helping verb/i, ['Find the main action word (verb).', 'Look at the small verb right before it, like is, was, have, will or can.', 'That small verb helps the main verb, so it is the helping verb.']),
  S(/abstract noun/i, ['A noun names a person, place, thing or idea.', 'An abstract noun names something you cannot see or touch, like a feeling (joy) or an idea (freedom).', 'Find the word that names a feeling, quality or idea.']),
  S(/relative pronoun/i, ['Who is for people. Whose shows that something belongs to someone.', 'Which adds extra facts about a thing. That tells exactly which thing you mean.', 'Try each choice in the blank and pick the one that fits.']),
  S(/complete sentence|run-on/i, ['A complete sentence needs a subject (who or what) and a predicate (what they did), and it must be a whole thought.', 'A run-on is two complete sentences stuck together with no period or joining word.', 'Read each choice and check it for both parts.']),
  S(/tense shift|verb tense/i, ['Find the time each action happens: past, present or future.', 'When two actions happen at the same time, their verbs should be in the same tense.', 'Pick the choice where the verbs match the time.']),
  S(/contraction/i, ['A contraction joins two words into one shorter word, like do not to don\'t.', 'An apostrophe (\') takes the place of the missing letters.', 'Find the choice with the apostrophe where the letters were taken out.']),
  S(/belongs? to/i, ['To show that something belongs to one person, add \'s: the dog\'s bowl.', 'If the owner is plural and ends in s, add only an apostrophe: the girls\' bikes.', 'If the plural does not end in s, add \'s: the children\'s coats.']),
  S(/group of/i, ['Some nouns name a whole group, like a flock of birds.', 'Think about the animals or things the question names.', 'Pick the group word that goes with them.']),
  S(/take the place of/i, ['A pronoun is a short word that takes the place of a noun, like he, she, it, we or they.', 'Ask: Is the noun one person, more than one, or a thing?', 'Pick the pronoun that matches.']),
  S(/finish(es)? the sentence|completes the sentence|word or words/i, ['Read the sentence with each choice in the blank.', 'Check the grammar rule: Who is doing it? Is it one or more than one? When does it happen?', 'Pick the choice that is correct for every part of the sentence.']),
  S(/mark goes at the end/i, ['Read the sentence and decide what it does.', 'A telling sentence ends with a period (.). An asking sentence ends with a question mark (?). A sentence with strong feeling ends with an exclamation point (!).', 'Pick the mark that matches.']),
  S(/written|capital letters|commas|punctuated|quotation marks|date|greeting|title/i, ['Read each choice slowly, one at a time.', 'Check the rules: a capital letter to start the sentence and for names, places, days, months and holidays; the right end mark; commas and quotation marks in the right places.', 'Cross out each choice that has a mistake. The one left is correct.']),
  S(/\bopinion\b|tells a fact/i, ['A fact can be checked and proved true, like "Cows give milk."', 'An opinion tells what someone thinks or feels. Clue words: best, cutest, favorite, boring, fun.', 'Read each choice and ask, "Could I prove this?"']),
  S(/figurative|simile|metaphor|personification|hyperbole|idiom|what does the author want you to understand|what does ".+" mean\?/i, ['Find the words and read the whole sentence around them.', 'Ask: Is the author comparing two things (simile or metaphor), giving human actions to something that is not human (personification), stretching the truth (hyperbole), or using a saying (idiom)?', 'Think about what the author really means, not the exact words.']),
  S(/most likely mean/i, ['Find the word and reread the whole sentence, plus the sentences around it.', 'Look for clues: a definition, an example, a word that means the same, or a word that means the opposite.', 'Try each answer in place of the word. The right one makes sense in the sentence.']),
  // Reading passages, by Florida B.E.S.T. skill
  S(code('R.1.1'), ['Find the part of the story the question is about and reread it.', 'Ask yourself: What do the characters say, do and feel here? What is happening, and where?', 'Pick the answer that the story\'s own words support.']),
  S(code('R.1.2'), ['Think about the main character\'s problem at the start.', 'Look at how the problem is solved and what the character learns or how they change.', 'The theme or lesson is the big idea that could fit many stories, not one small detail.']),
  S(code('R.1.3'), ['Find who is telling the story. I and we mean a character is telling it; he, she and they mean an outside narrator.', 'Ask: What does this character or narrator think or feel?', 'Pick the answer that matches the words they use.']),
  S(code('R.1.4'), ['Look at how the poem or text is built: stanzas (groups of lines), rhyme, repeated words or line breaks.', 'Ask: What does that part add to the meaning or the sound?', 'Pick the answer that explains its job in the text.']),
  S(code('R.2.1'), ['Look at the text features: headings, bold words, captions, pictures, diagrams or a timeline.', 'Ask: How is the information organized? In time order, cause and effect, compare and contrast, or problem and solution?', 'Pick the answer that matches what the author really did.']),
  S(code('R.2.2'), ['Ask: What is the whole text, or this part, mostly about?', 'Check the paragraphs. The central idea is the point most of the details support.', 'Skip answers that are only one small detail or are not in the text.']),
  S(code('R.2.3'), ['Ask: Why did the author write this? To teach facts, to convince you, or to tell a story?', 'Look for clue words. Facts and numbers teach. Words like should, must and best try to convince you.', 'Pick the answer that fits the whole text.']),
  S(code('R.2.4'), ['Find what the author wants you to believe. That is the claim or opinion.', 'Look for the reasons and facts the author gives to support it.', 'Remember: a fact can be checked; an opinion tells what someone thinks.']),
  S(code('R.3.1'), ['Find the words in the text and read the sentences around them.', 'Ask: Is the author comparing things, giving human actions to something that is not human, or stretching the truth to make a point?', 'Think about what the author really means and why the words were chosen.']),
  S(code('R.3.2'), ['A good summary or retelling tells the most important events or ideas, in order, in a few sentences.', 'It leaves out small details and opinions.', 'Check that it covers the beginning, middle and end, or all the main points.']),
  S(code('R.3.3'), ['Read what each text says about the same topic or event.', 'Ask: How are they alike? How are they different?', 'Pick the answer that is true for the texts the question names.']),
  S(code('V.1.3'), ['Find the word in the text and reread the whole sentence, plus the sentences around it.', 'Look for clues: a definition, an example, a word that means the same, or a word that means the opposite.', 'Try each answer in place of the word. The right one makes sense.']),
  S(code('V.1.2'), ['Split the word into parts: prefix, base word and suffix.', 'Think about what each part means.', 'Put the meanings together and check that it fits the sentence.']),
  S(code('F.1.2', 'F.1.3', 'F.1.4', 'F.1.1'), ['Say the word slowly and listen to each sound.', 'Look at the letters and think about the sounds they make.', 'Check each choice the same way.']),
  S(code('C.3.1'), ['Read each choice slowly.', 'Check the grammar and punctuation rules you know.', 'Pick the choice with no mistakes.'])
];

// Grades 6-8 passage questions: the same idea, taught at middle school depth (checked first for R6-R8).
const RULES68 = [
  S(code('R.1.1'), ['Find the part of the story the question names and reread it.', 'Ask: What does the setting (time, place, conditions) force the characters to do? How do the characters\' choices push the plot forward?', 'Trace cause and effect: this happened, so the character did that, which led to the next event.', 'Pick the answer the text\'s own words prove.']),
  S(code('R.1.2'), ['Track the main character: the problem at the start, the turning point and what they understand at the end.', 'Write the theme as a full sentence about life, like "A small habit can change a life." One word (habit) is a topic, not a theme.', 'When a question asks for two themes, look for a second lesson from another character or conflict.', 'Check each choice against details from the beginning, middle and end.']),
  // A question about one character's perspective (not about who narrates): steps about that character, not "this narrator".
  S((it, c) => c === 'R.1.3' && !/narrat|point of view|telling the story|told by|first.person|third.person/i.test(it.stem), ['Find the parts of the story where this character speaks or acts.', 'Ask what this character knows, feels and wants at that moment. Use their own words, actions and thoughts, not what other characters say about them.', 'Compare with another character in the same scene. Authors show different perspectives by giving each person different worries, words and reactions.', 'Choose the answer the text itself shows. Check it against one line you can point to.']),
  S(code('R.1.3'), ['Name who is telling the story: a character (I, we) or an outside narrator (he, she, they). Note any change in narrator.', 'Ask what this narrator knows, feels and wants. Compare their words with their actions; when they do not match, the narrator may be unreliable.', 'For different characters, notice how each one talks and acts. That is how the author makes each perspective different.', 'Pick the answer that explains what the point of view lets the reader know, or not know.']),
  S(code('R.1.4'), ['Name the form or structure: haiku, ballad, sonnet, ode, elegy, free verse, a list, numbered steps, stanzas or one-line stanzas.', 'Notice sound and pictures: rhyme, repetition, line breaks, sound words (crack, drip) and imagery.', 'Ask: What does this choice add to the meaning or the mood of the poem?', 'Pick the answer that connects the poet\'s choice to the meaning, not just one that names it.']),
  S(code('R.2.1'), ['Find the section, heading, opening or feature the question names.', 'Ask: What is this part\'s job? Does it set up a problem, explain a process, give background, show cause and effect or call the reader to act?', 'Connect it to the whole text: how does this part help the author\'s purpose?', 'Pick the answer that explains the job, not just what the part says.']),
  S(code('R.2.2'), ['Read the headings and the first and last paragraphs.', 'A central idea is a point the whole text keeps building. Many texts at this level have two, like a discovery and the struggle behind it.', 'Check: do several paragraphs support this idea, or only one sentence?', 'Skip answers that are one detail, too narrow or not in the text.']),
  S(code('R.2.3'), ['Decide the purpose: to inform, to persuade, to honor or to entertain.', 'Look at how the author gets there: word choice (diction), sentence length and shape (syntax), appeals to trust, feelings or logic, and figurative language.', 'Ask: Why this word or this sentence here? What does it make the reader think or feel?', 'Pick the answer that links the author\'s choice to the purpose.']),
  S(code('R.2.4'), ['Find the claim: the one thing the author wants you to believe or do.', 'List the reasons and the evidence for each. Name the type of reasoning: facts and data, expert sources, examples, cause and effect, comparison or personal story.', 'Judge it: Is the evidence specific and trustworthy? Is a reason only an opinion ("everyone knows")? Does the author answer the other side?', 'Strong evidence is specific, from a named source and connected to the claim.']),
  S(code('R.3.1'), ['Find the words and reread the sentences around them.', 'Name the device: simile, metaphor, personification, hyperbole, idiom, allusion (a reference to a known story) or symbol (an object that stands for a bigger idea).', 'Ask: What does it really mean here, and what feeling (tone) does it create?', 'Pick the answer that explains both the meaning and its effect.']),
  S(code('R.3.3'), ['Read both texts. Write one sentence about what each says about the topic.', 'Ask how they are alike and how they differ: the author\'s time period, perspective, purpose, or the character types (archetypes) they use.', 'Look for the same detail used in both texts and how each author uses it.', 'Pick the answer that is true for both texts as the question asks.']),
  S(code('R.3.4'), ['Find the words the question names.', 'Ethos builds trust (experience, experts). Pathos stirs feelings. Logos uses facts and logic.', 'Devices include rhetorical questions, repetition, parallel structure, hyperbole and contrast.', 'Ask: How does this help the speaker persuade the audience?']),
  S(code('V.1.2'), ['Find the root, prefix or suffix inside the word.', 'Recall what that part means (micro = small, graph = write, -ist = one who).', 'Put the meanings together, then check that your meaning fits the sentence in the text.']),
  S(code('V.1.3'), ['Find the word and reread the whole sentence and the ones around it.', 'Look for clues: a definition, an example, a contrast word (but, instead) or the tone of the passage.', 'Decide whether the word has a positive, negative or neutral feeling (connotation).', 'Try each answer in place of the word. The right one keeps the meaning.'])
];
// Step 1 built from this question's own passage (Nick, 2026-12-16: a hint must be step 1 of the solution, not a
// generic tip). It names the title, the headings, the paragraph or stanza, the word, or the character to look at.
const CAP_STOP = new Set('The A An And But Then When What Where Why How Who She He They We I It Its In On At For So If As Now One Two Three After Before Every Each All Some This That There These Those Her His Their Our My Your Yes No Not Just Still Even Once Soon Later Today Mr Mrs Ms Dr Grandma Grandpa Mom Dad Mama Papa Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July August September October November December Earth Florida America United States By From To With Of Do Did Does Can Could Would Should Will Maybe Because Most Many More Only Also Here Out Up Oh Well Hi Hello Look See Like Let Come Go Get'.split(' '));
// Capital words that are not a character's name on their own: "where English speaks" is no help. "Aunt Rosa" is a name.
const NOT_WHO = new Set('English Spanish Aunt Uncle Locker Room Street Avenue Lake Creek River Bridge Crossing Tree Mondays Tuesdays Wednesdays Thursdays Fridays Saturdays Sundays'.split(' '));
const KIN = /^(Aunt|Uncle|Grandpa|Grandma|Grandfather|Grandmother|Mama|Papa|Cousin|Coach|Captain|Miss) [A-Z]/;
const notName = n => KIN.test(n) ? CAP_STOP.has(n.split(' ')[1]) : n.split(' ').some(w => CAP_STOP.has(w) || NOT_WHO.has(w));
const clip = (s, n = 7) => { const w = String(s).replace(/^#+\s*/, '').replace(/\s+/g, ' ').trim().split(' '); return w.slice(0, n).join(' ').replace(/[,;:]$/, '') + (w.length > n ? '...' : ''); };
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
function psgFacts(P){
  const body = [], heads = [];
  for (const q of P.paras || []){ if (/^##/.test(q)) heads.push(q.replace(/^#+\s*/, '')); else body.push(q); }
  const cnt = {}; for (const q of body) for (const m of q.matchAll(/(^|[^.!?"'“]\s)([A-Z][a-z]{2,})\b/g)) if (!CAP_STOP.has(m[2]) && !NOT_WHO.has(m[2])) cnt[m[2]] = (cnt[m[2]] || 0) + 1;
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]), hero = top[0] && top[0][1] >= 3 && (!top[1] || top[0][1] >= 1.5 * top[1][1]) ? top[0] : null;
  // A story told with I and me is about the one who tells it, even when another name comes up more often ("Uncle Ray").
  const own = hero && !P.pair && (body.join(' ').replace(/["\u201c][^"\u201d]*["\u201d]/g, ' ').match(/\b(I|me|my)\b/g) || []).length >= 4;
  return { body, heads: [...new Set(heads)], hero: own ? (P.poem ? 'the speaker' : 'the narrator') : hero ? hero[0] : '' };
}
// The word or phrase the question quotes (its first six words).
const qwOf = s => ((/(?:word|phrase|words) "([^"]{2,40})"/i.exec(s) || /"([^"]{2,60})"/.exec(s.replace(/^Part [AB]:\s*/, '').replace(/^(Read|In) (Text \d, |the (?:poem|story|text|article|play|fable) )?"[^"]+"[.,]?\s*/, '')) || [])[1] || '').replace(/[.,!?;:]+$/, '').split(' ').slice(0, 6).join(' ');
function firstStep(it, P){
  const s = String(it.stem).replace(/<[^>]+>/g, ''), c = String(it.align && it.align['FL-BEST'] || '');
  const pm = /paragraphs? (\d+)(?: and (\d+))?/i.exec(s), sm = /stanza (\d+)/i.exec(s), unit = P && P.poem ? 'stanza' : 'paragraph';
  const F = P ? psgFacts(P) : { body: [], heads: [], hero: '' }, T = P && P.title ? `"${P.title}"` : 'the text';
  // Two texts side by side: a quoted phrase sits in one of them, so the step names that text only.
  const homeOf = q => { let h = ''; for (const p of P.paras){ if (/^## /.test(p)) h = p.slice(3); else if (p.toLowerCase().includes(q.toLowerCase())) return h; } return ''; };
  const named = P && P.pair ? P.paras.filter(p => /^## /.test(p)).map(p => p.slice(3)).filter(h => s.toLowerCase().includes(h.replace(/^Text \d: /, '').toLowerCase())) : [];
  const TITLED = named.length === 1 && named[0].replace(/^Text \d: /, '').toLowerCase() === qwOf(s).toLowerCase() ? named[0] : '';
  const starts = n => P && !P.pair && F.body[n - 1] ? ` (it starts "${clip(F.body[n - 1], 6).replace(/["“”]/g, '').replace(/[.,;:]+$/, '')}")` : '';
  const qw = qwOf(s);
  if (pm) return `Go back to paragraph${pm[2] ? 's ' + pm[1] + ' and ' + pm[2] : ' ' + pm[1] + starts(+pm[1])} and reread ${pm[2] ? 'them' : 'it'} carefully${qw ? `. Find "${qw}" and read the whole sentence around it` : ''}.`;
  if (sm) return `Go back to stanza ${sm[1]}${starts(+sm[1])} and reread it${qw ? `. Find "${qw}" in it` : ''}.`;
  if (!P) return null;
  // Where in the text is this question about? Match the question's words against the headings and paragraphs.
  const STOPW = /^(what|which|that|this|with|from|have|does|they|their|there|about|would|could|should|text|article|story|poem|passage|author|reader|paragraph|sentence|according|detail|details|best|most|mostly|reason|explain|explains|show|shows|support|supports|part|both|because|these|those|when|where|while|after|before|into|than|then|also|only|more|other|some|many|much|very|being|been|were|will|your|read)$/;
  const kw = [...new Set((s.replace(/"[^"]*"\s*$/, '').toLowerCase().match(/[a-z]{4,}/g) || []).filter(w => !STOPW.test(w) && !String(P.title).toLowerCase().includes(w)).map(w => w.replace(/(ing|ed|es|s)$/, '')))];
  const score = t => { const l = t.toLowerCase(); return kw.filter(w => w.length >= 3 && l.includes(w)).length; };
  // The paragraphs that the explanation itself points to: named by number, or quoted (12 letters or more). A word match that
  // lands somewhere else would send the reader to the wrong place, so the explanation's own paragraph wins.
  const W = String(it.why || ''), cited = new Set();
  if (!P.pair && !P.poem){
    for (const m of W.matchAll(/paragraphs? (\d+)/gi)) if (F.body[+m[1] - 1]) cited.add(+m[1] - 1);
    if (!cited.size){ const flat = t => String(t).toLowerCase().replace(/<[^>]+>/g, '').replace(/[“”"]/g, '').replace(/[’]/g, "'");
      for (const m of W.matchAll(/["“]([^"“”]{12,})["”]/g)) for (const bit of flat(m[1]).split(/\.\.\.|…/)){ const t = bit.trim().replace(/[.,!?;:]+$/, ''); if (t.length < 12) continue; const at = F.body.findIndex(q => flat(q).includes(t)); if (at >= 0) cited.add(at); } }
  }
  const secOf = []; { let h = ''; for (const q of P.paras || []) if (/^##/.test(q)) h = q.replace(/^#+\s*/, ''); else secOf.push(h); }
  const where = () => { if (!kw.length) return '';
    const hs = F.heads.map(h => [h, score(h)]).sort((a, b) => b[1] - a[1]); if (hs[0] && hs[0][1] >= 1 && F.heads.length >= 2 && (!hs[1] || hs[1][1] < hs[0][1]) && (!cited.size || [...cited].some(i => secOf[i] === hs[0][0]))) return `Look at the section "${hs[0][0]}" in ${T} and reread it`;
    const ps = F.body.map((q, i) => [i, score(q)]).sort((a, b) => b[1] - a[1]); const hit = ps[0] && ps[0][1] >= 2 && (!ps[1] || ps[1][1] < ps[0][1]);
    if (!P.pair && cited.size && ps[0] && !cited.has(ps[0][0]) && (hit || /^ELA\.[4-8]/.test(String(it.align && it.align['FL-BEST'] || '')))) return cited.size === 1 ? `Go back to ${unit} ${[...cited][0] + 1}${starts([...cited][0] + 1)} in ${T} and reread it` : ''; if (!P.pair && ps[0] && ps[0][1] >= 2 && (!ps[1] || ps[1][1] < ps[0][1])) return `Go back to ${unit} ${ps[0][0] + 1}${starts(ps[0][0] + 1)} in ${T} and reread it`;
    return ''; };
  if (TITLED){ // the quoted words are one text's own title: read that text, not a phrase in it
    const q2 = (/begins, "([^"]{2,60})"/.exec(s) || [])[1];
    return q2 ? `Find "${q2.replace(/[.,!?;:]+$/, '')}" in "${TITLED}". Read the lines after it, and picture what is happening.` : `Reread "${TITLED}"${/second stanza/i.test(s) ? ', and stop at the second stanza. Say in your own words what it asks or tells' : ' and look for the part the question names'}.`;
  }
  if (qw && /V\.1\.3|R\.3\.1|mean|word|phrase/i.test(c + ' ' + s)){
    const at = F.body.findIndex(q => q.toLowerCase().includes(qw.toLowerCase()));
    return `Find "${qw}" in ${(P.pair && homeOf(qw) && `"${homeOf(qw)}"`) || T}${at >= 0 && !P.pair ? `. It is in ${unit} ${at + 1}` : ''}. Read the whole sentence it is in, and the sentence after it, and look for clue words.`;
  }
  const only = /appears? only in Text (\d)|only in Text (\d)/i.exec(s);
  if (only){ const other = (only[1] || only[2]) === '1' ? 2 : 1; return `Check each choice against Text ${other} first. Cross out any detail that you find there.`; }
  if (/part a|which (sentence|detail|evidence|line|lines|quotation|quote)|best supports?|supports? (the|your) answer|shows that|evidence/i.test(s) && /part b|supports?|evidence|shows/i.test(s))
    return /part b/i.test(s) ? `Look at your answer to Part A. Then find the sentence in ${T} that proves it best: it should say the same idea in the text's own words.`
      : `Say the idea the question names in your own words. Then find the sentences in ${T} that prove it best: they should say the same idea in the text's own words.`;
  if ((/R\.3\.3/.test(c) || /both (texts|poems|passages|stories|authors|narrators)|two (texts|poems|passages)/i.test(s)) && !(/central idea|main idea|mostly about/i.test(s) && !P.pair))
    return F.heads.length >= 2 ? `Read "${F.heads[0]}" and "${F.heads[1]}" again. Write down one thing each text says about the same topic, then ask how they are alike and how they differ.` : `Find what each text says about the same topic. Name one way they are alike and one way they differ before you look at the choices.`;
  // A poem with no named character has no "character's problem": send the reader to its first and last stanza.
  if (P.poem && !F.hero && !/character|speaker/i.test(s) && (/theme|lesson|moral|message|mostly about/i.test(s) || /R\.1\.2/.test(c)))
    { const h = F.heads.find(x => s.includes(x)); if (h || F.heads.length < 2) return `Reread the first and the last ${unit} of ${h ? `"${h}"` : T}. Ask: What idea does the whole poem keep coming back to?`; }
  if (/theme|lesson|moral|message/i.test(s) || /R\.1\.2/.test(c))
    return `Find ${F.hero ? F.hero + "'s" : "the main character's"} problem at the start of ${T}, then reread the last ${unit}. Ask: What does ${F.hero || 'the character'} learn or understand at the end?`;
  if (/summar|retell/i.test(s) || /R\.3\.2/.test(c))
    return `Name the most important event or idea from the beginning, the middle and the end of ${T}. A summary needs all three, without small details.`;
  if (/central idea|main idea|mostly about|key idea/i.test(s))
    return F.heads.length >= 2 && !/R\.3\.3/.test(c) ? `Read the title, ${T}, and the headings: ${list(F.heads.slice(0, 4).map(h => `"${h}"`))}. Ask: What do all of these parts have in common?`
      : `Reread the first and the last ${unit} of ${T}. Ask: What idea does the whole text keep coming back to?`;
  if (/point of view|narrat|who is telling|feel|think about|trait|describe[sd]? .*character|kind of person|chang|affect|want|[Ww]hy (does|did) [A-Z]/.test(s) || /point of view/i.test(s) || /R\.1\.3/.test(c)){
    // The character the question is about: a name in the question itself (not a title in quotes, not the first word of a
    // sentence), preferring the one written with 's ("Mateo's perspective"); else a role ("the mother's"); else the main character.
    const s2 = s.replace(/"[^"]*"/g, ' ').replace(/\b(Mrs?|Ms|Dr)\.\s+/g, '$1~').replace(/(^|[.?!:]\s+)[A-Z][a-z]+/g, ' ');
    const cands = [...s2.matchAll(/((?:Mrs?|Ms|Dr)~)?\b([A-Z][a-z]{2,}(?: [A-Z][a-z]{2,})?)('s)?/g)].filter(m => !notName(m[2]) && !/^(Text|Part|Paragraph|Stanza|Line)\b/.test(m[2]));
    const pk = cands.find(m => m[3]) || cands[0], nm = pk ? (pk[1] || '').replace('~', '. ') + pk[2] : '';
    const role = (/\bthe ((?:grand)?(?:mother|father)|narrator|speaker|teacher|children|boy|girl|sister|brother|coach|author)'s? (?:perspective|point of view|feelings?|view|thoughts?|attitude)/i.exec(s) || [])[1];
    // "How does the setting affect ...?" is about the place and the time, not about how one person speaks.
    if (/\bsetting\b(?! (down|up|off|out)\b)/i.test(s) && !role) return `Find the words in ${T} that tell where and when the story happens. Ask: What does this place or time make the characters do or feel?`;
    // No name in the question, but it is about the one who tells the story ("How does the narrator change?") or the child in it.
    const teller = !role && !nm && (/\bthe (narrator|speaker|child|writer)(?='|\s|\?)/i.exec(s) || [])[1];
    const who = role || teller ? 'the ' + (role || teller).toLowerCase() : nm || (/"/.test(s) ? '' : F.hero);
    if (/point of view|who is telling|narrator (is|of)|told by/i.test(s) && !/feel|think|change/i.test(s)) return `Look at who is telling ${T}. Words like I, me and we mean a character tells it; he, she and they mean an outside narrator.`;
    // Only when the question really is about a person: "How does the haiku form affect the meaning?" is not.
    if (nm || role || /point of view|perspective|narrat|character|feel|trait|kind of person|\b(he|she|they)\b/i.test(s)) return `Find the parts of ${T} where ${who || 'the character'} ${who === 'the children' ? 'speak or act' : 'speaks or acts'}. Ask: What do ${who ? who + "'s" : 'the character\'s'} words and actions show?`;
  }
  if (/purpose|why (does|did) the author|author (wrote|includes?|uses?|begins?|ends?|adds?)|in order to/i.test(s) || (/R\.2\.3/.test(c) && !/R\.2\.2/.test(c))){
    // A question about one part ("Why does the author include Jefferson's comment...?") points to that part, not the title.
    const at = qw ? F.body.findIndex(q => q.toLowerCase().includes(qw.toLowerCase())) : -1;
    if (at >= 0 && !P.pair) return `Find "${qw}" in ${unit} ${at + 1} of ${T} and reread the sentences around it. Ask: What does this part add to the author's point?`;
    const w1 = /include|use|begin|end|add|mention|describe/i.test(s) && where(); if (w1) return `${w1}. Ask: What does this part add to the author's point?`;
  }
  if (/purpose|why (does|did) the author|author (wrote|includes?|uses?|begins?|ends?|adds?)|in order to/i.test(s) || (/R\.2\.3/.test(c) && !/R\.2\.2/.test(c)))
    return `Ask: What does the author of ${T} want readers to know, feel or do? Check the title and the last ${unit} for clues.`;
  if (/claim|argument|convince|persuade|counterclaim|position/i.test(s))
    return `Find the sentence in ${T} where the author says what they want you to believe. It is often in the first or the last ${unit}.`;
  if (/organiz|structure|heading|text feature|caption|diagram|sidebar|section/i.test(s))
    return F.heads.length >= 2 ? `Look at the headings in ${T}: ${list(F.heads.slice(0, 4).map(h => `"${h}"`))}. Ask: How do they organize the information?` : `Look at how each ${unit} of ${T} begins. Ask: Do they tell steps in order, causes and effects, a comparison, or a problem and its solution?`;
  if (/R\.1\.4|stanza|line|rhyme|repeat/i.test(c + ' ' + s) && P.poem)
    return `Read ${T} out loud, one stanza at a time. Listen for rhyme, repeated words and where each line breaks.`;
  const w0 = where(); if (w0) return `${w0}. Look for the words that answer the question.`;
  if (/first|after|before|then|end|beginning|happen/i.test(s) && F.hero)
    return `Find the event the question names in ${T}, then reread what happens right before it and right after it.`;
  return `Go back to ${T} and find the part the question is about. Reread it before you look at the choices.`;
}
// A paired passage (psg is a list): the text the question names, or both texts with their titles as headings.
const psgOf = (b, it) => { if (!it.psg || !b.passages) return null; if (!Array.isArray(it.psg)) return b.passages[it.psg] || null;
  const ps = it.psg.map(k => b.passages[k]).filter(Boolean); if (!ps.length) return null;
  const m = /Text (\d)/.exec(it.stem); if (m && ps[+m[1] - 1] && !/Text \d\b.*Text \d\b/.test(it.stem)) return ps[+m[1] - 1];
  return { title: ps.map(x => x.title).join('" and "'), poem: ps.every(x => x.poem), paras: ps.flatMap(x => ['## ' + x.title, ...x.paras.filter(q => !/^##/.test(q))]), pair: true }; };
// Steps by question type, checked before the skill code (weekly review 2026-12-20): a detail question coded as
// central idea, an evidence question, or a "why this part" question coded as rhetoric got another skill's steps.
const TYPE_RULES = [
  S((it, c) => /only in Text \d/i.test(it.stem),
    ['Check each choice against the other text first. Cross out any detail that you find there.', 'Look at the choices that are left. Find the one that the text in the question does tell about.', 'Reread that part of the text to be sure the detail is really there.']),
  S((it, c) => /best support|support the (idea|claim)|which (two )?(details?|sentences?|evidence)|shows? that|proves?/i.test(it.stem) && !/central idea|main idea|theme/i.test(it.stem),
    ['Say the idea the question names in your own words.', 'Find the sentences in the text that prove that idea. They should say the same idea in the text\'s own words.', 'Skip details that are only about the same topic but do not prove the idea.']),
  S((it, c) => c === 'R.3.4' && !/appeal|ethos|pathos|logos|persua|convinc|rhetorical|device|audience/i.test(it.stem),
    ['Find the part the question names and reread it, with the sentences before and after it.', 'Ask: What does this part do? Does it add a feeling, make a point stronger, create a pause or a shift, or give an example?', 'Connect it to the speaker\'s purpose: how does this part help the whole text?', 'Pick the answer that names that job.']),
  S((it, c) => c === 'R.2.2' && !/central|main idea|mostly about|summar|key idea|most important/i.test(it.stem),
    ['Find the part of the text the question is about and reread it.', 'Read the choices. The right one may say the same thing in different words than the text.', 'Pick the answer the text\'s own words support. Skip answers that are not in the text.'])
];
let n = 0;
for (const key of ['RK', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8']){ const b = BANK[key]; if (!b) continue; const ms = /^R[678]$/.test(key);
  for (const it of b.items){
    if (!it.why || /\n/.test(it.why)) continue;
    const c = String(it.align && it.align['FL-BEST'] || '').split('.').slice(2).join('.');
    // Question patterns (word skills, grammar) apply to questions without a passage; passage questions go by skill code.
    const rule = (it.psg && TYPE_RULES.find(([t]) => t(it, c))) || (ms && it.psg && RULES68.find(([t]) => t(it, c))) || RULES.find(([t]) => typeof t === 'function' ? t(it, c) : !it.psg && t.test(it.stem)); if (!rule) continue;
    const pre = firstStep(it, psgOf(b, it)), steps = pre ? [pre, ...rule[1].slice(1)] : rule[1];
    it.why = steps.join('\n') + '\nWhy this answer? ' + it.why; n++;
  }
}
Object.defineProperty(BANK, "_readingTaught", { value: n, enumerable: false }); // not a bank: keep it out of Object.keys(BANK)
}
