/* Delaware grade 4 social studies: civics, and early history to 1783. Bank key HD4. Loaded after hd.js.

   DESIGN. Delaware's grade 4 test covers the civics standards (C1 government, C2 ideals, C3 citizenship, C4 participation)
   and the history standards (H1 chronology, H2 sources, H3 interpretation, H4 content) for grades 4 and 5, with history from
   the first peoples of Delaware to the end of the American Revolution. All questions were written for Delaware. People and
   towns marked "made-up" are invented for practice.

   SOURCES CHECKED (read 2026-12-27):
   - Delaware Social Studies Standards, Civics and History (2018); a Delaware charter school's grade 4 outline (2023-24)
   - Nanticoke Indian Association, history page (homes, food, John Smith in 1608, powwow); Delaware DNREC, "Remembering
     Delaware's original inhabitants" (Lenape and Nanticoke, names, population loss, state recognition in 2016)
   - Delaware Division of Historical and Cultural Affairs: Swanendael (28 men, 1631, whale hunting, De Vries's return on
     December 5, 1632); Fort Christina (1638, fur trade, Dutch in 1655, English in 1664); New Castle Court House (1704
     assembly, June 15, 1776, Dover in 1777). De Vries's account of the tin coat of arms (Voyages; Wikipedia summary)
   - National Park Service: William Penn; Jamestown short history; Caesar Rodney statue (split vote, about 80 miles, storm)
   - Thomas McKean to John Adams, January 7, 1814 (Founders Online)
   - Boston Massacre: Massachusetts Historical Society; Captain Preston's account; trial witnesses (Ohio State University
     document set)
   - American Battlefield Trust: Boston Tea Party, Cooch's Bridge; U.S. Office of the Historian, Parliamentary taxation
   - University of Delaware: Black Americans in Delaware (1639, 1776 and 1790 facts); origin of the Blue Hen story
   - Constitution of the United States and the Bill of Rights (National Archives); Delaware General Assembly facts as in hd7.js */
{
const D = window.OWL_SSDE(4, s => s[0].toLowerCase()), { mc, multi, two, drag, drop, hot, grid, write, tbl, text, of } = D;
window.OWL_BANK.HD4 = {
  short: 'DeSSA Social Studies', test: 'DeSSA Social Studies practice', style: 'fast', minutes: 0, shuffle: true,
  about: 'Covers civics and early history: how government works, rights and responsibilities, the first peoples of Delaware, the colonies, the American Revolution, and how to read sources from the past.',
  cats: { c: 'Civics', h: 'History' },
  passages: {
    hd4natives: { title: 'The First People of Delaware', paras: [
      'Long before any ships came from Europe, two peoples lived in the land that is now Delaware. The Lenape lived in the north, along the Delaware River. The Nanticoke lived in the southwest. The name Nanticoke means “people of the tidewater.” A tidewater is a river or bay that rises and falls with the sea.',
      'The Nanticoke built homes called wigwams. They bent young trees into a round frame and covered it with bark or mats made of reeds. A fire burned in the center, and a hole in the roof let out the smoke.',
      'They used what the land and water gave them in each season. They grew corn, beans and squash. They hunted deer and turkeys, caught fish and gathered crabs and oysters. Some food was dried and saved for winter. In 1608, they met John Smith, an English captain. They were such good traders that he called them “the best merchants of all.”',
      'After Europeans came, many Native people died from new diseases or were pushed off their land. But they did not disappear. Lenape and Nanticoke people live in Delaware today. The Nanticoke hold a large powwow each September with dancing, food and stories.'] },
    hd4swans: { title: 'What Happened at Swanendael?', paras: [
      'In 1631, 28 men from the Netherlands built a small settlement near today\'s town of Lewes. The people of the Netherlands are called the Dutch. The men planned to hunt whales and to farm. They named the place Swanendael, which means “valley of the swans.”',
      'A leader named David de Vries arrived with more men in December 1632. He found the buildings burned and all but a few of the settlers dead. Later, a Native man told him what had happened. This is the story that De Vries wrote down.',
      'The Dutch had put up a piece of tin with their country\'s coat of arms painted on it. To the Dutch, it was a sign of their nation. A Native leader took it to make tobacco pipes. To him, it was a useful piece of metal. The Dutch were very angry. To make peace, some Native people killed the leader who had taken it. His friends then attacked the settlement in revenge.',
      'We have no account written by the Native people or by the settlers who died.'] },
    hd4flags: { title: 'Many Flags Over Delaware', paras: [
      'In the 1600s, several countries wanted the land along the Delaware River. It had good soil, rivers for ships and many beavers. In Europe, beaver fur was used to make fine hats, and it sold for a high price.',
      'In 1638, two ships from Sweden, the Kalmar Nyckel and the Fogel Grip, sailed up the Christina River. The settlers built Fort Christina, where Wilmington stands today. It was the first settlement in Delaware that lasted. The Swedes and Finns traded with Native people for furs and built houses of logs.',
      'The Dutch thought that the land was theirs. In 1655, they came with ships and soldiers and took the Swedish fort. The Swedish families were allowed to stay on their farms. Nine years later, the English took the land from the Dutch.'],
      fig: tbl(['Year', 'What happened'], [['1631', 'The Dutch build Swanendael near Lewes.'], ['1638', 'The Swedes build Fort Christina.'], ['1655', 'The Dutch take over New Sweden.'], ['1664', 'The English take the land from the Dutch.'], ['1682', 'William Penn arrives at New Castle.'], ['1704', 'Delaware gets its own assembly.']]) },
    hd4penn: { title: 'One Governor, Two Assemblies', paras: [
      'William Penn was a Quaker. In England, Quakers were put in jail because of how they worshiped. Penn wanted a colony where people of different religions could live in peace. The king gave him a large area of land. It was named Pennsylvania.',
      'Penn\'s new colony had one problem: it did not touch the ocean. Ships had to sail past the land that is now Delaware. So Penn asked for that land, too. In October 1682, he landed at New Castle and became its new owner.',
      'The area was called the Three Lower Counties. The people there and the people of Pennsylvania did not always agree. The Lower Counties were older and smaller. Their people were afraid that the large number of new settlers in Pennsylvania would outvote them.',
      'In 1704, the Lower Counties began to hold their own assembly at New Castle. An assembly is a group that makes laws. Delaware and Pennsylvania still shared one governor until the American Revolution.'] },
    hd4boston: { title: 'Who Gave the Order?', paras: [
      'On the night of March 5, 1770, British soldiers in Boston faced an angry crowd. Shots were fired, and five men died. Everyone agreed on that. They did not agree on how it happened.',
      'Captain Thomas Preston was the leader of the soldiers. He said that people had thrown “a great number of heavy clubs and snowballs” at his men. He also said that he “gave no such order” to fire.',
      'At the trial, some witnesses said that they heard Captain Preston tell the soldiers to fire. Others said that he did not.',
      'Soon after the shooting, Paul Revere made and sold a picture of it. Revere was against the British soldiers. His picture shows the captain with his sword raised, as if giving an order. The soldiers stand in a neat line and fire together. The people in the crowd have no clubs. Revere named it “The Bloody Massacre.”',
      'The jury decided that Captain Preston was not guilty.'] },
    hd4ride: { title: 'Caesar Rodney\'s Ride', paras: [
      'In the summer of 1776, leaders from the 13 colonies met in Philadelphia. They had to vote on a big question: Should the colonies become independent, or free, from Great Britain? Each colony had one vote.',
      'Delaware had sent three men. Thomas McKean wanted independence. George Read did not. The third man, Caesar Rodney, was about 80 miles away in Delaware, doing other work. Without him, Delaware\'s vote would be a tie.',
      'McKean sent a rider to bring him back. Rodney was often ill, but he left at once. He traveled through the night, through rain and thunder. He reached Philadelphia in time and voted for independence. That broke the tie.'],
      fig: text('Source 1: Congress kept a record of its work.', 'It shows that the colonies voted for independence on July 2, 1776.', 'Source 2: Thomas McKean wrote a letter in 1814, 38 years later.', 'He said that he met Rodney at the State House door “on the 4th of July, in his boots.”') },
    hd4branches: { title: 'How a Park Became a Law', paras: [
      'This story is made-up, but the steps are real. Children in a Delaware town noticed that trash was hurting the birds at a nearby pond. They wrote to their state senator and asked her to protect the pond.',
      'The senator wrote a bill, which is an idea for a law. The Senate and the House of Representatives talked about it and changed a few words. Then both groups voted yes.',
      'Next, the bill went to the governor. The governor could sign it or veto it. To veto is to say no. The governor signed it, and it became a law. Park rangers began to carry it out. They put up signs and gave fines to people who left trash.',
      'One man said that his fine was not fair. He went to court. A judge listened to him and to the ranger, read the law and made a decision.'],
      fig: tbl(['Branch', 'Its job', 'In the story'], [['Legislative', 'Makes laws', 'Senate and House of Representatives'], ['Executive', 'Carries out laws', 'Governor and park rangers'], ['Judicial', 'Decides what laws mean', 'Judge']]) },
    hd4bike: { title: 'The Missing Bicycle', paras: [
      'This story is made-up. Someone took a red bicycle from a garage. The next day, a police officer saw Jordan, who was 20, riding a red bicycle. The officer thought that Jordan had stolen it.',
      'The officer could not just put Jordan in prison. There were rules to follow. The officer told Jordan what the crime was. A judge explained that Jordan had the right to a lawyer. When Jordan could not pay for one, the court provided one for free.',
      'At the trial, both sides told their stories to a jury. A jury is a group of citizens who listen to the facts and decide. Jordan\'s lawyer showed a receipt. Jordan had bought the bicycle a year before. The jury said, “Not guilty,” and Jordan went home.',
      'These rules are called due process. The Constitution says that the government must use fair laws and fair steps before it can take away a person\'s life, freedom or property.'] },
    hd4rights: { title: 'Rights Every Day', paras: [
      'When the Constitution was written, many Americans were worried. They asked, “What will stop the new government from becoming too strong?” So in 1791, ten changes were added. They are called the Bill of Rights.',
      'The First Amendment protects five freedoms. People may follow any religion or none. They may say what they think, print the news and meet in peaceful groups. They may also ask the government to fix a problem.',
      'Rights have limits. You may say that you do not like a law, but you may not hurt people or put them in danger.',
      'These rights protect people from the government. They do not stop a parent from setting a bedtime!'],
      fig: tbl(['Amendment', 'What it protects'], [['First', 'Religion, speech, press, peaceful meetings, asking the government for change'], ['Fourth', 'No searches of your home without a good reason'], ['Sixth', 'A lawyer and a speedy, public trial'], ['Eighth', 'No cruel punishments']]) },
    hd4vote: { title: 'Choosing a Class President', paras: [
      'This example is made-up. Mr. Ortiz\'s class will elect a president. The president will lead class meetings and speak to the principal about what the class wants.',
      'Three students want the job. A person who wants to be elected is a candidate. The class made a chart so that voters could compare them.',
      'Before the vote, each candidate gave a speech. The class asked questions such as, “How will you decide what to tell the principal?” Then everyone voted in secret on a piece of paper.'],
      fig: tbl(['Candidate', 'Experience', 'Promise'], [['Ava', 'Led the book drive last year', 'Will ask each student for ideas once a month'], ['Ben', 'New to the class', 'Will get free pizza every day'], ['Cole', 'Helps run the garden club', 'Will ask for more time in the garden']]) }
  },
  items: [
  /* ---------- The First People of Delaware ---------- */
  mc(1, 'H4.native', 'What does the name Nanticoke tell you about where the people lived?', ['They lived near rivers and bays.', 'They lived on the tops of mountains.', 'They lived in a dry desert.', 'They lived in large cities.'],
    ['Find the meaning of the name in the first paragraph: “people of the tidewater.”', 'A tidewater is a river or bay that rises and falls with the sea.', 'So the name says that they lived near that kind of water.', 'Names often hold clues about a place or its people.'], of('hd4natives')),
  mc(2, 'H4.native', 'Why did wigwams have a hole in the roof?', ['To let out smoke from the fire', 'To let in water for drinking', 'To let people climb in and out', 'To let the corn dry in the sun'],
    ['Read the second paragraph.', 'A fire burned in the center of the home.', 'The hole in the roof let out the smoke.', 'People designed their homes to fit how they lived. Without the hole, the smoke would fill the room.'], of('hd4natives')),
  multi(3, 'H4.native', 'Select the TWO materials that the Nanticoke used to build their homes.', ['Young trees', 'Bark', 'Bricks', 'Glass', 'Iron'], [0, 1],
    ['Look in the paragraph about wigwams.', 'They bent young trees to make a frame and covered it with bark or mats of reeds.', 'Bricks, glass and iron are not in the text.', 'People long ago built with what they could find nearby.'], of('hd4natives')),
  two(4, 'H4.native', ['What did John Smith admire about the Nanticoke?', ['They were very good at trading.', 'They were very good at sailing to England.', 'They had more gold than the king.', 'They had never met other people.']], ['Which words from the text support your answer to Part A?', ['“the best merchants of all”', '“people of the tidewater”', '“a hole in the roof”', '“a large powwow each September”']],
    ['Find John Smith\'s name in the third paragraph.', 'He called the Nanticoke “the best merchants of all.” A merchant is a person who buys, sells or trades.', 'So he admired how well they traded.', 'Proof for an answer should come from the text and match the idea.'], of('hd4natives')),
  mc(5, 'H4.native', 'Which sentence is true today?', ['Lenape and Nanticoke people still live in Delaware.', 'No Lenape or Nanticoke people are left in Delaware.', 'The Nanticoke moved to the Netherlands long ago.', 'The Lenape now live only in John Smith\'s village.'],
    ['Read the last paragraph.', '“But they did not disappear. Lenape and Nanticoke people live in Delaware today.”', 'The Nanticoke hold a powwow each year.', 'Native history is not only about the past. It is still going on.'], of('hd4natives')),
  write(6, 'H4.native', 'hd4natives', 'Explain how the Nanticoke used the land and the water to live. Give one example of each.',
    ['What did they get from the land?', 'What did they get from the water?'],
    ['Gives an example of using the land, such as growing corn, hunting deer or building with trees and bark', 'Gives an example of using the water, such as catching fish or gathering crabs and oysters'],
    'The Nanticoke used the land to grow corn, beans and squash. They also built their homes from young trees and bark. They used the water to get fish, crabs and oysters. This makes sense because they lived near rivers and bays.'),
  /* ---------- What Happened at Swanendael? ---------- */
  mc(7, 'H4.colonies', 'Why did the Dutch build Swanendael?', ['To hunt whales and to farm', 'To dig for gold and silver', 'To find a place to practice their religion', 'To take land away from Sweden'],
    ['Look in the first paragraph for the plan of the 28 men.', 'They planned to hunt whales and to farm.', 'The text does not talk about gold or religion, and the Swedes had not come yet.', 'Whale oil was burned in lamps, so it could be sold for a good price.'], of('hd4swans')),
  mc(8, 'H3.views', 'What did the piece of tin mean to the Dutch?', ['It was a sign of their nation.', 'It was a gift for their children.', 'It was a tool for hunting whales.', 'It was a kind of money to trade.'],
    ['Read the third paragraph.', 'The tin had their country\'s coat of arms on it. “To the Dutch, it was a sign of their nation.”', 'That is why they were so angry when it was taken.', 'Think how people feel about a flag. It is only cloth, but it stands for a country.'], of('hd4swans')),
  mc(9, 'H3.views', 'What did the Native leader see when he looked at the tin?', ['A useful piece of metal', 'A flag of an enemy', 'A map of the colony', 'A letter from a king'],
    ['Find the sentence that begins “To him.”', '“To him, it was a useful piece of metal.” He wanted to make tobacco pipes.', 'So the same object meant two different things.', 'Many arguments in history began because people did not understand each other.'], of('hd4swans')),
  drag(10, 'H1.time', 'Drag the events into the order in which they happened.', ['The Dutch put up the piece of tin.', 'A Native leader takes the tin.', 'The leader is killed.', 'His friends attack the settlement.'], ['First', 'Second', 'Third', 'Fourth'], [0, 1, 2, 3],
    ['Read the third paragraph slowly, one sentence at a time.', 'First the tin was put up, and then the leader took it.', 'He was killed to make peace, but his friends then attacked in revenge.', 'Each event caused the next one. That is a chain of causes and effects.'], { ...of('hd4swans'), one: true }),
  two(11, 'H2.sources', ['Was David de Vries at Swanendael when it was attacked?', ['No, he arrived later and heard the story.', 'Yes, he saw everything with his own eyes.', 'No, he never came to America at all.', 'Yes, he was one of the first 28 men.']], ['Why does this matter to a historian?', ['Some details may be missing or wrong.', 'It proves that the story is not true at all.', 'It proves that every detail is correct.', 'It means that no settlement was ever built.']],
    ['Read the second paragraph. He arrived in December 1632, after the attack.', 'A Native man told him the story, and he wrote it down.', 'A story that passes from one person to another can change.', 'A historian can still use it but should look for other proof.'], of('hd4swans')),
  write(12, 'H3.views', 'hd4swans', 'How might the story be different if a Native person had written it down? Use details from the text.',
    ['How did each side see the tin?', 'Whose words do we have today?'],
    ['Explains that the Native people saw the tin differently, or had their own reasons to be angry', 'Uses a detail from the text, such as the death of the leader or that only De Vries wrote the story'],
    'A Native writer might say that the leader only took a piece of metal and did not mean to hurt anyone. The writer might tell more about the leader who was killed and why his friends were so angry. The story that we have was written by De Vries, who was Dutch, so it may leave out how the Native people felt.'),
  /* ---------- Many Flags Over Delaware ---------- */
  mc(13, 'H1.time', 'Use the table. How many years after the Swedes built Fort Christina did the Dutch take over?', ['17 years', '7 years', '24 years', '9 years'],
    ['Find the two years: the Swedes in 1638 and the Dutch in 1655.', 'Subtract to find the time between them.', '1655 − 1638 = 17.', 'A timeline shows not only what came first but also how long things lasted.'], of('hd4flags')),
  drag(14, 'H1.time', 'Drag the groups into the order in which they ruled the area around Fort Christina.', ['The Swedes', 'The Dutch', 'The English'], ['First', 'Second', 'Third'], [0, 1, 2],
    ['Use the years in the table.', 'The Swedes built the fort in 1638. The Dutch took it in 1655.', 'The English took the land in 1664.', 'The Dutch had tried to settle near Lewes in 1631, but that settlement did not last.'], { ...of('hd4flags'), one: true }),
  mc(15, 'H1.time', 'Why did the Swedes and the Dutch both want this land?', ['It had furs that sold for a high price.', 'It had large cities with many schools.', 'It had no rivers and no forests at all.', 'It had castles built by the English.'],
    ['Read the first paragraph.', 'The land had good soil, rivers and many beavers.', 'Beaver fur was used for fine hats and sold for a high price.', 'Trade is one of the main causes of settlement in history.'], of('hd4flags')),
  mc(16, 'H4.colonies', 'What did the Dutch do with the Swedish families after 1655?', ['They let them stay on their farms.', 'They sent all of them back to Sweden.', 'They made them build Swanendael.', 'They put all of them in jail.'],
    ['Find the sentence about the Swedish families in the last paragraph.', 'They “were allowed to stay on their farms.”', 'So the flag changed, but many of the people stayed the same.', 'That is one reason that Delaware had people from many countries from the start.'], of('hd4flags')),
  two(17, 'H4.colonies', ['Why is Fort Christina important in Delaware\'s history?', ['It was the first settlement there that lasted.', 'It was the first place where whales were hunted.', 'It was the first capital of the United States.', 'It was the first town built by the English.']], ['Which city stands there today?', ['Wilmington', 'Lewes', 'Dover', 'New Castle']],
    ['Read the second paragraph.', 'Fort Christina was “the first settlement in Delaware that lasted.” Swanendael came earlier but was destroyed.', 'The fort was “where Wilmington stands today.”', 'You can still visit the spot where the two ships landed.'], of('hd4flags')),
  write(18, 'H1.time', 'hd4flags', 'Explain how control of Delaware changed from 1638 to 1664. Tell who had control and what caused one of the changes.',
    ['Who came in 1638?', 'Who took over in 1655 and in 1664?', 'Why did they want the land?'],
    ['Names the groups in the correct order: Swedes, Dutch, English', 'Explains a cause, such as the fur trade or the Dutch belief that the land was theirs'],
    'First, the Swedes had control after they built Fort Christina in 1638. Then the Dutch took it in 1655 because they thought that the land belonged to them. They also wanted the fur trade. In 1664, the English took the land from the Dutch.'),
  /* ---------- One Governor, Two Assemblies ---------- */
  mc(19, 'H4.colonies', 'Why did William Penn start a colony?', ['So that people of different religions could live in peace', 'So that only Quakers would be allowed to live there', 'So that he could hunt whales and sell the oil in England', 'So that he could sell furs to the Swedes'],
    ['Read the first paragraph.', 'Penn was a Quaker, and in England Quakers were put in jail for how they worshiped.', 'He wanted a place for people of different religions, not only for Quakers.', 'Freedom of religion later became part of the Bill of Rights.'], of('hd4penn')),
  mc(20, 'H4.colonies', 'Why did Penn want the land that is now Delaware?', ['So that his colony\'s ships could reach the ocean', 'So that his colony would have higher mountains', 'So that he could live farther from the water', 'So that he could close the town of New Castle'],
    ['Read the second paragraph. It tells about a problem.', 'Pennsylvania did not touch the ocean, and ships had to pass Delaware.', 'If Penn owned that land, no one else could block his ships.', 'Look at a map. The Delaware River runs past New Castle before it reaches Philadelphia.'], of('hd4penn')),
  mc(21, 'C1.purpose', 'What does an assembly do?', ['It makes laws.', 'It sails ships.', 'It builds churches.', 'It teaches children.'],
    ['Find the word in the last paragraph.', 'The next sentence explains it: “An assembly is a group that makes laws.”', 'Today, Delaware\'s lawmakers are called the General Assembly.', 'When a text uses a hard word, look for its meaning close by.'], of('hd4penn')),
  two(22, 'H4.colonies', ['Why did the Lower Counties want their own assembly?', ['They feared that Pennsylvania would outvote them.', 'They wanted Sweden to rule them again.', 'They did not want to have any laws at all.', 'They wanted to join with Virginia.']], ['Which detail supports your answer to Part A?', ['The Lower Counties were smaller.', 'Penn landed at New Castle.', 'The king gave Penn a lot of land.', 'Ships sailed past Delaware.']],
    ['Read the third paragraph.', 'People were afraid that the large number of settlers in Pennsylvania would outvote them.', 'A small group has fewer votes, so its size explains the fear.', 'Small states had the same worry in 1787, when the Constitution was written.'], of('hd4penn')),
  grid(23, 'H4.colonies', 'After 1704, what did Delaware and Pennsylvania share? Click one box in each row.', ['Shared', 'Not shared'], [['Governor', 0], ['Assembly', 1]],
    ['Read the last paragraph.', 'The Lower Counties held their own assembly, so the assembly was not shared.', 'They “still shared one governor until the American Revolution.”', 'So Delaware was partly on its own long before it became a state.'], of('hd4penn')),
  write(24, 'H4.colonies', 'hd4penn', 'Did the people of the Lower Counties make a good choice when they started their own assembly? Explain with details from the text.',
    ['What were they afraid of?', 'What could they do after 1704?'],
    ['States an opinion and explains the problem that they had', 'Uses a detail about the assembly, such as making their own laws'],
    'I think it was a good choice. The Lower Counties were smaller than Pennsylvania, so their people could be outvoted. With their own assembly, they could make laws that fit what they needed. They still shared a governor, so the two areas could work together.'),
  /* ---------- Who Gave the Order? ---------- */
  mc(25, 'H3.views', 'What did everyone agree on?', ['Shots were fired, and five men died.', 'Captain Preston gave the order to fire.', 'The crowd was quiet and did nothing.', 'Paul Revere fired the first shot.'],
    ['Read the first paragraph.', '“Shots were fired, and five men died. Everyone agreed on that.”', 'The other choices are things that people argued about or that are not in the text.', 'When sources disagree, start with what they all say.'], of('hd4boston')),
  mc(26, 'H3.views', 'Why might Captain Preston have wanted to say that he gave no order?', ['He could be punished if he had given one.', 'He could sell more copies of his picture.', 'He was not in Boston on that night.', 'He wanted the colonists to win the trial.'],
    ['Think about who he was. He was the leader of the soldiers and was put on trial.', 'If the jury believed that he gave the order, he could be punished.', 'That does not prove that he lied. It means that we should look for other proof.', 'Always ask what a speaker could gain or lose.'], of('hd4boston')),
  multi(27, 'H3.views', 'Select the TWO things in Revere\'s picture that make the soldiers look guilty.', ['The captain has his sword raised.', 'The people in the crowd have no clubs.', 'The picture was made in Boston.', 'Five men died that night.', 'The jury made a decision.'], [0, 1],
    ['Look only at what the picture shows.', 'A raised sword looks like an order to fire. A crowd with no clubs looks peaceful.', 'The other choices are facts but are not in the picture.', 'An artist chooses what to show and what to leave out.'], of('hd4boston')),
  grid(28, 'H2.sources', 'Click one box in each row to show which source gives the detail.', ['Captain Preston', 'Paul Revere\'s picture'], [['People threw clubs and snowballs.', 0], ['The soldiers fired together in a neat line.', 1], ['No order to fire was given.', 0], ['The captain raised his sword.', 1]],
    ['Read the second paragraph for Preston and the fourth paragraph for Revere.', 'Preston said that things were thrown and that he gave no order.', 'Revere drew a neat line of soldiers and a raised sword.', 'A chart like this makes it easy to see where two sources differ.'], of('hd4boston')),
  two(29, 'H3.views', ['How did Paul Revere feel about the soldiers?', ['He was against them.', 'He wanted to join them.', 'He had no opinion of them.', 'He thought they were heroes.']], ['Which detail best supports your answer to Part A?', ['He called his picture “The Bloody Massacre.”', 'He made his picture soon after the shooting.', 'He sold his picture to people in Boston.', 'He did not speak to the jury.']],
    ['The text says that Revere “was against the British soldiers.”', 'A massacre is the killing of many people who cannot fight back.', 'That strong word shows his feelings.', 'Titles and strong words are clues to a point of view.'], of('hd4boston')),
  write(30, 'H3.views', 'hd4boston', 'Why did people tell different stories about the same night? Use details about two people or groups from the text.',
    ['What did Captain Preston say?', 'What did Revere or the witnesses show or say?', 'Why might they differ?'],
    ['Describes how two accounts differ', 'Gives a reason, such as taking sides, being afraid of punishment, or not seeing or hearing everything'],
    'Captain Preston said that he gave no order to fire, but some witnesses said that they heard him give it. Preston was on trial, so he had a reason to say that he was not guilty. The night was dark and noisy, so witnesses may have heard different things. Revere was against the soldiers, and his picture made them look guilty.'),
  /* ---------- Caesar Rodney's Ride ---------- */
  mc(31, 'H4.revolution', 'Why did Thomas McKean send for Caesar Rodney?', ['Delaware\'s vote would have been a tie without him.', 'Delaware had not yet sent anyone at all to Philadelphia.', 'Rodney was the only man who could write.', 'George Read had gone home to Dover.'],
    ['Read the second paragraph.', 'McKean wanted independence, and Read did not. That is one vote on each side.', 'Rodney\'s vote would break the tie.', 'Three members is an odd number, so there is always a winner when all of them vote.'], of('hd4ride')),
  mc(32, 'H2.sources', 'In what year did Thomas McKean write his letter?', ['1814', '1776', '1838', '1782'],
    ['Look at Source 2.', 'It says that McKean wrote the letter in 1814.', 'That was 38 years after the vote, because 1776 + 38 = 1814.', 'The date that a source was made is one of the first things to check.'], of('hd4ride')),
  mc(33, 'H2.sources', 'The two sources do not match. What is different?', ['The day in July', 'The name of the colony', 'The way that Rodney voted', 'The city where they met'],
    ['Look for the dates in both sources.', 'Congress\'s record says that the vote was on July 2. McKean wrote “the 4th of July.”', 'Both are about the same event in Philadelphia.', 'When two sources differ, a historian asks which one is more likely to be right.'], of('hd4ride')),
  two(34, 'H2.sources', ['Which source is better for finding the exact day of the vote?', ['The record of Congress', 'McKean\'s letter', 'Both are just as good', 'Neither one gives a day']], ['Why?', ['It was written at the time of the vote.', 'It was written by a friend of Rodney.', 'It was written many years later.', 'It tells what Rodney had on his feet.']],
    ['Think about when each source was written.', 'The record was made while Congress was working. The letter was written 38 years later.', 'People can forget or mix up dates after so long. July 4 was already famous.', 'The letter is still useful. It tells how Rodney looked when he arrived.'], of('hd4ride')),
  drag(35, 'H1.time', 'Drag the events into the correct order.', ['McKean sends a rider to Delaware.', 'Rodney travels through the storm.', 'Rodney votes for independence.', 'McKean writes a letter about the ride.'], ['First', 'Second', 'Third', 'Fourth'], [0, 1, 2, 3],
    ['Start with the problem: a tie. McKean sent a rider.', 'Rodney traveled through the night and then voted.', 'McKean\'s letter came last, in 1814.', 'Words such as “then,” “later” and dates help you put events in order.'], { ...of('hd4ride'), one: true }),
  write(36, 'H4.revolution', 'hd4ride', 'Caesar Rodney is honored in Delaware for his ride. Explain why the ride was hard and why it mattered.',
    ['How far did he go, and in what weather?', 'What would have happened without his vote?'],
    ['Explains why it was hard, such as 80 miles, a storm, night or illness', 'Explains why it mattered: his vote broke the tie so that Delaware voted for independence'],
    'The ride was hard because Rodney had to go about 80 miles at night through rain and thunder, and he was often ill. It mattered because Delaware\'s two other men did not agree. Rodney\'s vote broke the tie, so Delaware voted for independence.'),
  /* ---------- How a Park Became a Law ---------- */
  mc(37, 'C1.branches', 'Which branch makes the laws?', ['Legislative', 'Executive', 'Judicial', 'Police'],
    ['Look at the middle column of the table for “Makes laws.”', 'It is in the row for the legislative branch.', 'The executive branch carries out laws, and the judicial branch decides what they mean. The police are not a branch.', 'The word legislative comes from a Latin word for law.'], of('hd4branches')),
  mc(38, 'C1.branches', 'What is a bill?', ['An idea for a law', 'A fine for trash', 'A kind of bird', 'A vote for governor'],
    ['Find the word in the second paragraph.', '“The senator wrote a bill, which is an idea for a law.”', 'In a store, a bill tells what you must pay. In government, the word means something else.', 'A bill becomes a law only after both groups vote yes and the governor acts.'], of('hd4branches')),
  drag(39, 'C1.branches', 'Drag each action from the story to the branch that did it.', ['Voted yes on the bill', 'Gave fines for leaving trash', 'Decided if a fine was fair', 'Signed the bill'], ['Legislative', 'Executive', 'Judicial'], [0, 1, 2, 1],
    ['Use the last column of the table.', 'The Senate and the House voted, so that is legislative.', 'The governor signed the bill and the rangers gave fines. Both are executive. The judge is judicial.', 'Each branch has its own job, so no one group has all the power.'], of('hd4branches')),
  mc(40, 'C1.branches', 'What could the governor have done if the bill seemed like a bad idea?', ['Veto it', 'Write a new law alone', 'Put the senator in jail', 'Send it to the park rangers'],
    ['Read the third paragraph.', 'The governor could sign the bill or veto it. To veto is to say no.', 'A governor cannot make a law alone or jail a lawmaker for an idea.', 'The veto lets one branch check another. Lawmakers can still pass the bill if enough of them vote for it again.'], of('hd4branches')),
  two(41, 'C1.branches', ['Who started the idea for the law?', ['Children in the town', 'The governor', 'The park rangers', 'The judge']], ['What does this show?', ['People can ask their leaders to act.', 'Only adults may speak to lawmakers.', 'Children may vote in the state Senate.', 'Laws are always made by a judge.']],
    ['Read the first paragraph.', 'Children saw a problem and wrote to their state senator.', 'They could not vote on the bill, but they could ask for it.', 'This happens in real life. In 2010, Delaware students helped make the gray fox the state wildlife animal.'], of('hd4branches')),
  write(42, 'C1.branches', 'hd4branches', 'Explain why it is a good idea to have three branches of government and not just one. Use an example from the story.',
    ['What job does each branch do?', 'What if one person did all three jobs?'],
    ['Explains that dividing the power keeps one person or group from having too much', 'Uses an example from the story, such as the judge checking if the fine was fair'],
    'Three branches are better because no one has all the power. In the story, the ranger gave a man a fine, but the man could go to a judge. If the ranger were also the judge, the ranger might always say that the fine was fair. With separate branches, each one can check the others.'),
  /* ---------- The Missing Bicycle ---------- */
  mc(43, 'C2.dueprocess', 'What is a jury?', ['A group of citizens who listen and decide', 'A police officer who catches people who steal', 'A lawyer who works for free', 'A room where a judge keeps books'],
    ['Find the word in the third paragraph.', '“A jury is a group of citizens who listen to the facts and decide.”', 'The police officer catches people, and the lawyer speaks for a person.', 'A jury lets ordinary people, not only the government, decide.'], of('hd4bike')),
  mc(44, 'C2.dueprocess', 'What did Jordan\'s receipt prove?', ['Jordan had bought the bicycle.', 'Jordan had stolen the bicycle.', 'The bicycle was not red.', 'The officer owned the bicycle.'],
    ['A receipt is a paper that shows what you paid for.', 'It showed that Jordan bought the bicycle a year before.', 'So it could not be the bicycle taken from the garage.', 'Fair steps gave Jordan time to find the receipt and show it.'], of('hd4bike')),
  multi(45, 'C2.dueprocess', 'Select the TWO parts of due process that you see in the story.', ['Jordan was told what the crime was.', 'Jordan was given a lawyer.', 'Jordan was riding a bicycle.', 'Someone took a bicycle from a garage.', 'Jordan was 20 years old.'], [0, 1],
    ['Due process means the fair steps that the government must take.', 'Telling Jordan about the crime and giving Jordan a lawyer are fair steps.', 'The other choices are facts in the story, but they are not steps the government took.', 'Ask, “Did this help Jordan have a fair chance?”'], of('hd4bike')),
  two(46, 'C2.dueprocess', ['What could have happened without due process?', ['Jordan could have gone to prison for no good reason.', 'Jordan could have become a judge.', 'The bicycle could have been painted blue.', 'The jury could have had more people.']], ['Which detail from the story supports your answer to Part A?', ['The officer thought that Jordan had stolen the bicycle.', 'The bicycle was red.', 'Jordan went home.', 'A jury is a group of citizens.']],
    ['The officer made a mistake. The officer thought that Jordan was the thief.', 'Without a trial, that mistake might never have been found.', 'Due process gives people a chance to show the truth.', 'Even good people make mistakes. Fair rules help to catch them.'], of('hd4bike')),
  mc(47, 'C2.dueprocess', 'What does the Constitution say the government must do before it takes away a person\'s freedom?', ['Use fair laws and fair steps', 'Ask the person\'s neighbors to vote', 'Wait until the person is 20', 'Get a receipt from a store'],
    ['Read the last paragraph.', 'The government “must use fair laws and fair steps” first.', 'The other choices are not in the Constitution.', 'This promise is in two amendments, the Fifth and the Fourteenth.'], of('hd4bike')),
  write(48, 'C2.dueprocess', 'hd4bike', 'Was Jordan treated fairly? Support your answer with two details from the story.',
    ['What rules did the officer and the judge follow?', 'How did the trial end?'],
    ['Gives an answer and one detail, such as having a lawyer', 'Gives a second detail, such as a trial with a jury or a chance to show the receipt'],
    'Yes, I think Jordan was treated fairly. Jordan could not pay for a lawyer, so the court provided one for free. Jordan also had a trial with a jury and could show the receipt. The jury saw the truth, and Jordan went home.'),
  /* ---------- Rights Every Day ---------- */
  mc(49, 'C3.rights', 'Why was the Bill of Rights added to the Constitution?', ['To protect people from a government that was too strong', 'To tell parents when their children should go to bed', 'To make sure that everyone in the country had the same religion', 'To give the government more power over newspapers'],
    ['Read the first paragraph.', 'People asked, “What will stop the new government from becoming too strong?”', 'The ten changes were the answer.', 'A right is something that the government may not take away without a very good reason.'], of('hd4rights')),
  mc(50, 'C3.rights', 'Use the table. Police want to search a home, but they have no good reason. Which amendment protects the people who live there?', ['Fourth', 'First', 'Sixth', 'Eighth'],
    ['Look in the table for a row about searches.', 'It says, “No searches of your home without a good reason.”', 'That is the Fourth Amendment.', 'Police usually need a paper from a judge, called a warrant, before they may search a home.'], of('hd4rights')),
  drag(51, 'C3.rights', 'Drag each example to the freedom that it shows.', ['A family goes to a mosque.', 'A website prints a story about the mayor.', 'Neighbors meet in a park to talk about a law.', 'A girl gives a speech about clean water.'], ['Religion', 'Press', 'Peaceful meeting', 'Speech'], [0, 1, 2, 3],
    ['All four are in the First Amendment.', 'A mosque is a place of worship, so it shows religion. Printing news is freedom of the press.', 'Neighbors in a park are a peaceful meeting, and the girl uses freedom of speech.', 'The press now includes websites as well as newspapers.'], of('hd4rights')),
  mc(52, 'C3.rights', 'Which action is NOT protected by freedom of speech?', ['Shouting so that people run and get hurt', 'Telling your neighbors that a new law is a bad idea', 'Holding a sign outside the town hall', 'Writing a letter to the newspaper'],
    ['Read the third paragraph: “Rights have limits.”', 'You may not hurt people or put them in danger.', 'The other three are peaceful ways to share an idea.', 'Your rights end where they would harm someone else.'], of('hd4rights')),
  two(53, 'C3.rights', ['Mia\'s mother says that Mia may not play games after 8 o\'clock. Does this break the Bill of Rights?', ['No', 'Yes, the First Amendment', 'Yes, the Fourth Amendment', 'Yes, the Eighth Amendment']], ['Why?', ['The Bill of Rights limits the government, not parents.', 'The Bill of Rights says that games must be played by day.', 'The Bill of Rights protects only people older than 18.', 'The Bill of Rights ended a long time ago.']],
    ['Read the last paragraph.', 'These rights “protect people from the government.”', 'Mia\'s mother is not the government, so she can set rules at home.', 'Children have rights too, but parents may guide them.'], of('hd4rights')),
  write(54, 'C3.rights', 'hd4rights', 'Choose one freedom in the First Amendment. Explain what it means and give an example from everyday life.',
    ['Which freedom did you choose?', 'What may people do because of it?', 'What is an example?'],
    ['Explains the meaning of one First Amendment freedom', 'Gives an example that fits'],
    'I chose freedom of speech. It means that the government cannot punish people for saying what they think. For example, if my town wants to close the library, I can stand up at a meeting and say that I disagree. No one can put me in jail for that.'),
  /* ---------- Choosing a Class President ---------- */
  mc(55, 'C4.leaders', 'What is a candidate?', ['A person who wants to be elected', 'A person who counts all of the votes', 'A person who gives out pizza', 'A person who leads the school'],
    ['Find the word in the second paragraph.', '“A person who wants to be elected is a candidate.”', 'The principal leads the school, and someone else may count the votes.', 'Candidates tell voters why they would do the job well.'], of('hd4vote')),
  mc(56, 'C4.leaders', 'Why should voters be careful about Ben\'s promise?', ['A class president cannot give free pizza every day.', 'A class president should never make any promises to voters.', 'Ben has led too many clubs at the school.', 'Ben did not want to be the class president.'],
    ['Look at what the job is: leading meetings and speaking to the principal.', 'Free pizza every day would cost a lot, and a class president has no money to pay for it.', 'So the promise is one that Ben cannot keep.', 'A good voter asks, “Could this person really do that?”'], of('hd4vote')),
  mc(57, 'C4.leaders', 'Which question would best help voters choose?', ['“How will you find out what the class wants?”', '“What is your favorite color?”', '“How tall are your older brother and your sister?”', '“Which seat do you have on the bus?”'],
    ['Think about the job. The president speaks for the class.', 'So voters need to know if the person will listen to them.', 'A color, a brother or a seat has nothing to do with the job.', 'Good questions are about skills, experience and plans.'], of('hd4vote')),
  two(58, 'C4.leaders', ['Which candidate\'s plan would help the most students share their ideas?', ['Ava', 'Ben', 'Cole', 'Mr. Ortiz']], ['Which detail supports your answer to Part A?', ['Will ask each student for ideas once a month', 'Will get free pizza every day', 'Will ask for more time in the garden', 'New to the class']],
    ['Compare the promises in the last column.', 'Ava will ask every student for ideas. Cole\'s plan is mostly about the garden.', 'Ben\'s promise is about food. Mr. Ortiz is the teacher, not a candidate.', 'A chart helps voters compare candidates in a fair way.'], of('hd4vote')),
  mc(59, 'C4.leaders', 'Why did the class vote in secret?', ['So that no one would feel pushed to vote one way', 'So that no one in the class would ever know who had won', 'So that some students could vote two times', 'So that the teacher could choose the winner'],
    ['Think about how you would feel if everyone saw your vote.', 'You might vote for a friend just so that the friend would not be upset.', 'A secret vote lets each person choose freely. The result is still shared.', 'Adults in the United States vote in secret for the same reason.'], of('hd4vote')),
  write(60, 'C4.leaders', 'hd4vote', 'Which candidate would you vote for? Explain your choice with two details from the chart.',
    ['Whose experience fits the job?', 'Whose promise can be kept?'],
    ['Names a candidate and gives one detail from the chart', 'Gives a second detail or explains why the choice fits the job'],
    'I would vote for Ava. She led the book drive last year, so she knows how to plan and work with others. She also promises to ask each student for ideas once a month. The president has to speak for the class, so it is important to know what everyone thinks.')
  ]
};
}
