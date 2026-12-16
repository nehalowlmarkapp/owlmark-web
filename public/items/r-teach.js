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
  S(/kind of sentence/i, ['Look at the end mark first: a question mark means a question, an exclamation mark usually shows strong feeling.', 'If it tells someone to do something, it is a command. If it just tells something, it is a statement.', 'Pick the kind that matches.']),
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
  S(/mark goes at the end/i, ['Read the sentence and decide what it does.', 'A telling sentence ends with a period (.). An asking sentence ends with a question mark (?). A sentence with strong feeling ends with an exclamation mark (!).', 'Pick the mark that matches.']),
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
  S(code('R.1.2'), ['Track the main character: the problem at the start, the turning point and what they understand at the end.', 'Write the theme as a full sentence about life, like "Courage can come from anyone." One word (courage) is a topic, not a theme.', 'When a question asks for two themes, look for a second lesson from another character or conflict.', 'Check each choice against details from the beginning, middle and end.']),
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
const firstStep = it => { const p = /paragraphs? (\d+)(?: and (\d+))?/i.exec(it.stem); if (p) return `Go back to paragraph${p[2] ? 's ' + p[1] + ' and ' + p[2] : ' ' + p[1]} and reread it carefully.`;
  if (it.psg && /stanza (\d+)/i.test(it.stem)) return `Go back to stanza ${/stanza (\d+)/i.exec(it.stem)[1]} and reread it.`;
  return null; };
let n = 0;
for (const key of ['RK', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8']){ const b = BANK[key]; if (!b) continue; const ms = /^R[678]$/.test(key);
  for (const it of b.items){
    if (!it.why || /\n/.test(it.why)) continue;
    const c = String(it.align && it.align['FL-BEST'] || '').split('.').slice(2).join('.');
    // Question patterns (word skills, grammar) apply to questions without a passage; passage questions go by skill code.
    const rule = (ms && it.psg && RULES68.find(([t]) => t(it, c))) || RULES.find(([t]) => typeof t === 'function' ? t(it, c) : !it.psg && t.test(it.stem)); if (!rule) continue;
    const pre = firstStep(it), steps = pre ? [pre, ...rule[1].filter((s, i) => i > 0 || !/reread|find the part/i.test(s))] : rule[1];
    it.why = steps.join('\n') + '\nWhy this answer? ' + it.why; n++;
  }
}
Object.defineProperty(BANK, "_readingTaught", { value: n, enumerable: false }); // not a bank: keep it out of Object.keys(BANK)
}
