/* Reading-level pass (started 2026-12-22, Nick's go-ahead). A check against Florida's sample and released passages
   showed that our grade 5-8 passages read about a grade 5-6 level: sentences were short and vocabulary plain.
   This file replaces whole paragraphs with versions that keep every fact, event and paragraph number but use longer,
   more varied sentences and more exact words. Only paragraphs that no question quotes are replaced.
   LV[grade][passage key] = [[the first words of the old paragraph, the new paragraph], ...].
   Guard: if a paragraph is not found, or any sentence or quoted phrase used by a question or an explanation is no
   longer in the passage, that passage is put back as it was and listed in OWL_BANK._readingLevel.bad (must be []).
   Loaded LAST, after r-long.js. */
{
const BANK = window.OWL_BANK;
const LV = { 8: {
  map: [
    ['I found the map the summer I was thirteen', 'I found the map the summer I was thirteen, while I was rummaging through his desk for a roll of tape. Scattered across it in faded pencil were tiny notes that only someone who had lived there would bother to write: "fish here," "Mei\'s house," "best plums," "fell off bike (twice)."'],
    ['Some of the notes I couldn\'t read at all.', 'Some of the notes I could not decipher at all, because they were written in Chinese characters, small and hurried, the way a person writes something meant for no one but himself. Beside one of them was a miniature drawing of a dog with a curly tail.'],
    ['As he talked, he kept tapping a small square', 'As he talked, his finger kept returning to a small square near the edge of the map, which, he explained, was the house itself. His mother had kept chickens in the yard, and every morning it had been his responsibility to hunt for the eggs. "The hens hid them," he said, laughing. "I think they did it on purpose, to make me work."'],
    ['I waited. Outside, a car went by.', 'I waited while a car passed outside and, somewhere deeper in the house, a clock went on ticking. For a moment I wondered whether he intended to answer at all.']],
  north: [
    ['Then, one night in January, his neighbor', 'Then, one night in January, there was a knock at the door. It was his neighbor Mrs. Aguilar, who was seventy years old and who walked her two huskies every single day no matter the weather. "Get your coat," she said. "The real one. You need to see this."'],
    ['Kai complained the whole way up the hill', 'Kai complained the entire way up the hill behind the house, and with some justification. It was twenty-one below zero. Although he was wearing two pairs of gloves, his fingers ached. And then he looked up.'],
    ['The sky was moving. Ribbons of green light', 'The sky was moving. Ribbons of green light rippled across it, folding and unfolding like curtains stirred by a wind he could not feel, while a streak of pink flared along the edges and gradually faded. The entire sky seemed to breathe.']],
  solo: [
    ['For a week I floated.', 'For a week I floated. Then rehearsals began, and the floating came to an abrupt end. The solo was sixteen measures long, and measure eleven contained a high G that I could reach roughly half the time; the other half, it emerged as a squeak, like a door in need of oil. Every time it squeaked, the clarinets giggled.'],
    ['The clarinets weren\'t being mean, exactly.', 'The clarinets weren\'t being mean, exactly; it was simply funny, the way a hiccup in a silent room is funny. Still, each giggle made my face burn a little hotter, and by the end of the week I was dreading measure eleven before we had even reached measure one.']],
  library: [
    ['I know you have a hard job.', 'I understand that you have a difficult job. The budget is tight, and every dollar you commit to one service is a dollar that cannot be spent on another. I have not come to tell you that the numbers are easy; I have come to tell you what the numbers do not show.']],
  bridge: [
    ['Because of the damage, the inspectors also lowered', 'Because of the damage, the inspectors also lowered the bridge\'s weight limit. As a result, school buses and fire trucks, which are now too heavy to cross, must follow a detour along Route 9 that adds roughly ten minutes to every trip.'],
    ['The report also points out that the old bridge', 'The report also points out that the old bridge was engineered for the cars and trucks of the 1930s. Modern delivery trucks and buses are considerably heavier, and the original steel was never intended to bear such loads day after day.'],
    ['Others worry about the years of construction.', 'Others are concerned about the years of construction, and with good reason: a new bridge would take about two years to complete, and drivers would be forced to rely on the detour for that entire period. That is a genuine cost. Repairing the old bridge, however, would also close it for at least a year, and in fifteen years we would be confronting this same question again, at even higher prices.'],
    ['And a new bridge does not have to look plain.', 'Nor does a new bridge have to look plain. Its design could incorporate stone towers modeled on the originals, so that the new bridge would remind residents of the one their grandparents crossed.']],
  sibs: [
    ['The sign went up on a Saturday', 'The sign went up on a Saturday: FOR SALE, followed by a phone number and a cartoon of a smiling house. To Rosa, the house did not look as though it were smiling; it looked as though it were being sent away.'],
    ['Rosa had lived in the house her whole life.', 'Rosa had lived in the house for her entire life. Her height was recorded in pencil on the inside of the pantry door, a ladder of lines with dates beside them, the lowest of which was barely above the floor.'],
    ['Their mother said nothing.', 'Their mother said nothing. She was cutting a tortilla into smaller and smaller triangles, as she always did when exhaustion had overtaken her.'],
    ['Later, Rosa found her in the backyard', 'Later, Rosa found her in the backyard, standing beneath the mango tree that Rosa\'s father had planted the year Rosa was born. He had died when Rosa was six, and what she remembered of him was his laugh, his hands, and the smell of the mangoes he carried in every June, still warm from the sun.'],
    ['Rosa sat down next to him.', 'Rosa sat down beside him, and for a long while neither of them spoke. Then, together, they wrapped the glove in newspaper and placed it in the box marked KEEP.']],
  wall: [
    ['My grandfather built the seawall', 'My grandfather built the seawall behind his house the year my mother was born. He mixed the concrete by hand, poured it section by section and, while the last section was still wet, pressed his palm into it. The print remains there today, worn smooth by forty years of salt and spray.'],
    ['Some evenings we didn\'t talk at all.', 'Some evenings we did not talk at all. We simply watched the sun sink behind the mangroves on the far shore and listened to the mullet jumping, each one landing with a slap like a dropped book. Those quiet evenings, Grandpa insisted, were the best conversations of all.'],
    ['He sat in a lawn chair and gave directions', 'He supervised from a lawn chair, giving directions while I did the shoveling and stirring. "Not so much water," he said. "It should be like oatmeal, not soup." By the end of the first hour my arms ached, but he kept nodding, and each nod felt like a small prize.']],
  grad: [
    ['Middle school is also where you find out', 'Middle school is also where you discover who you are when circumstances become difficult. I saw it when our robotics team lost its first six matches and nevertheless kept showing up to practice. I saw it when the entire seventh grade collected food for families after the hurricane. I saw it every time one of you chose to sit down beside someone who was eating alone.'],
    ['None of those three things is a grade', 'None of those three qualities appears as a grade on a report card, and nobody will test you on them in June. Even so, they will matter more than any test you ever take.']],
  fire1: [
    ['Long ago, when the world was colder', 'Long ago, when the world was colder than it is now, a great wind swept through the valley and extinguished every fire in the village of Tal. Without fire, the people could not cook, and the winter nights grew perilous. According to the elders, only one fire still burned, far away on the summit of Ash Mountain, where an old woman tended it in a stone bowl.'],
    ['On the road she met three trials.', 'On the road she encountered three trials. The first was a river with no bridge, which she crossed by following the goats\' path upstream to the shallows. The second was a forest so dark that she could see nothing, which she passed through by keeping one hand on the cold stream and listening to its voice. The third was a storm at the mountain\'s foot, which she waited out beneath a ledge, singing the songs her mother had taught her in order to keep her courage.'],
    ['Mira walked for three days and three nights', 'For three days and three nights Mira walked, breathing on the ember whenever its glow began to fade. By the time she reached the village, its light had nearly vanished, yet it caught on the dry tinder, and the fires of Tal were lit once more.']],
  fire2: [
    ['Dani had been on the Westbrook robotics team', 'Dani had been a member of the Westbrook robotics team for two years, and in all that time she had never once touched the controller. Instead, she sorted bolts, charged batteries and took notes on a clipboard while Grant, a senior who had built the team practically by himself, drove the robot in every match.'],
    ['Then, the morning of the state qualifier', 'Then, on the morning of the state qualifier, Grant called from the emergency room with the news: a broken wrist, the result of a skateboarding accident. He would recover, but he would not be driving.'],
    ['In the first match, her hands shook', 'In the first match, her hands trembled so violently that she steered the robot into a wall. In the second, she dropped two game pieces. Afterward, in the hallway, she told Ms. Ocampo that someone else ought to be given a chance.'],
    ['Dani read. Pages of them.', 'Dani read page after page of them: which motors overheated, which turns the robot took too wide, which team strategies succeeded and which failed. By the time she finished, she understood what her coach was showing her. She did not need to drive like Grant. She needed to drive like someone who had been watching very carefully for two years.']],
  compass: [
    ['Elena didn\'t understand that at first.', 'At first, Elena did not understand what her grandmother meant. She set the compass on her nightstand and, for the most part, forgot about it.'],
    ['Elena got out of bed, took her violin', 'Elena got out of bed, lifted her violin from its case and played, very quietly, the piece she had been preparing for the audition. She played it three times, and by the third time, she knew.'],
    ['The next morning she told her friends', 'The next morning she told her friends that she would not be joining the dance team. They were disappointed, and for a few days things remained awkward between them. Then they came to her audition and sat in the front row, cheering a little too loudly.']],
  bags: [
    ['Last month, our class spent a Saturday morning', 'Last month, our class devoted a Saturday morning to cleaning a quarter mile of the canal bank. In three hours we filled eleven trash bags, and more than half of what we collected consisted of plastic bags or fragments of them. One snapping turtle we came across had a strip of plastic wound tightly around its front leg.'],
    ['Plastic bags cause problems on land too.', 'Plastic bags create problems on land as well. Because they tangle around the machinery at sorting centers, they are difficult to recycle alongside other plastics, and workers must halt the equipment and cut them free by hand. For that reason, most home recycling programs ask residents not to place plastic bags in their bins at all.'],
    ['Forgetting a bag now and then', 'Forgetting a bag now and then would hardly be a catastrophe, either. Most of us have, at least once, carried groceries to the car in our arms or in a cardboard box. A few such inconveniences are usually all it takes before a person begins keeping bags by the front door or in the car.']]
} };

const report = { changed: {}, bad: [] };
const strings = it => [it.stem, it.lead, it.why, ...(it.choices || []), ...(it.opts || []), ...(it.parts || []).flatMap(strings)].filter(s => typeof s === 'string');
// every sentence or quoted phrase a question uses: whole choices and click-a-sentence options, and anything inside quotation marks
function quotes(it){
  const out = [];
  for (const s of strings(it)){
    out.push(s.trim());
    for (const m of s.matchAll(/[“"]([^”"]{8,})[”"]/g)) out.push(m[1].replace(/[.,;:!?…]+$/, '').trim());
  }
  return out.filter(s => s.split(' ').length >= 3);
}
for (const g of Object.keys(LV)){
  const bank = BANK['R' + g]; if (!bank) continue;
  for (const [key, swaps] of Object.entries(LV[g])){
    const p = bank.passages[key]; if (!p){ report.bad.push(`R${g} ${key}: passage not found`); continue; }
    const old = p.paras.slice(), oldText = old.join('\n'); let ok = true;
    const next = old.slice();
    for (const [start, text] of swaps){
      const hits = next.map((x, i) => x.startsWith(start) ? i : -1).filter(i => i >= 0);
      if (hits.length !== 1){ report.bad.push(`R${g} ${key}: paragraph "${start}" found ${hits.length} times`); ok = false; break; }
      next[hits[0]] = text;
    }
    if (ok){
      const newText = next.join('\n');
      for (const it of bank.items) if ([].concat(it.psg || []).includes(key))
        for (const q of quotes(it)) if (oldText.includes(q) && !newText.includes(q)){ report.bad.push(`R${g} ${key}: ${it.id} uses "${q.slice(0, 60)}"`); ok = false; }
    }
    if (ok){ p.paras = next; report.changed['R' + g] = (report.changed['R' + g] || 0) + 1; }
  }
}
Object.defineProperty(BANK, '_readingLevel', { value: report, enumerable: false });
}
