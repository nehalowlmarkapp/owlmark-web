/* Owl Notes, Delaware grade 4 social studies (set HD4). Written for 9 and 10 year olds: short sentences, everyday examples.
   Keys match the topic ids of bank HD4. Original wording; people in the examples are made up. SOURCES CHECKED: the facts come from
   the lessons and questions in public/items/hd*.js, where each source is listed. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const NOTES = window.OWL_NOTES = window.OWL_NOTES || {}; const N = NOTES.HD4 = NOTES.HD4 || {};

N.purpose = { name: 'Why we have government',
  big: 'Think of a playground with no rules. Someone would take all the swings, and someone might get hurt. A town has the same problem, only bigger. People make governments to set fair rules, keep everyone safe and do jobs that no family can do alone.',
  words: [['Government', 'The people and rules that run a town, state or country.'], ['Service', 'A job done for people, such as fixing roads.'], ['Right', 'A freedom that the law protects.'], ['Tax', 'Money that people pay to the government.'], ['Constitution', 'The written plan for a government.'], ['Citizen', 'A member of a town, state or country.']],
  rules: ['A government has four big jobs: make rules, keep people safe, give services and protect rights.', 'There are three levels of government: your town, your state and the nation.', 'Your town may fix the park. Your state gives driver\'s licenses. The nation runs the army.', 'Taxes pay for the services that everyone shares.', 'A constitution tells what leaders may and may not do. The United States and Delaware each have one.'],
  pic: tbl(['Job', 'Example'], [['Make rules', 'A speed limit near a school'], ['Keep people safe', 'Police and firefighters'], ['Give services', 'Roads, schools and libraries'], ['Protect rights', 'Letting people speak freely']]), cap: 'Four jobs of a government.',
  ex: { q: 'A city sends trucks to clear snow. Which job of government is this?', steps: ['Ask what the trucks do for people.', 'They clear the roads so that everyone can use them.', 'That is work done for the people.'], a: 'Giving a service' },
  ex2: { q: 'Test style. The Constitution of the United States begins with "We the People." What does this tell us?', steps: ['Ask who is speaking. It does not say "I, the King."', 'The people are speaking.', 'So the power of the government comes from them.'], a: 'The power of the government comes from the people.' },
  watch: 'Some jobs seem to fit in two places. Clear roads are a service, and they help with safety too. Be careful to choose the job that fits best.',
  tip: 'Say it with four fingers: rules, safety, services, rights.',
  life: 'You used a government service today if you rode on a street, went to a public school or drank water from the tap.',
  test: 'Expect a short story about a worker or a law, and a question asking which job of government it shows.',
  links: ['branches', 'civic', 'rights'],
  quick: [['Name the three levels of government.', 'Town, state and nation'], ['What pays for roads and schools?', 'Taxes'], ['Which job is shown when police stop a thief?', 'Keeping people safe'], ['What is a constitution?', 'The written plan for a government'], ['Challenge: Why can one family not build all the roads in a town?', 'It costs too much and takes too many workers, so everyone shares the job through the government']] };

N.branches = { name: 'The three branches of government',
  big: 'In a game, one person may write the rules, one may run the game, and one may settle arguments. Our government splits its work in the same way. It has three parts, called branches, so that no one person has too much power.',
  words: [['Branch', 'One of the three parts of the government.'], ['Legislative branch', 'The part that makes laws.'], ['Executive branch', 'The part that carries out laws.'], ['Judicial branch', 'The part that decides what laws mean.'], ['Bill', 'An idea for a law.'], ['Veto', 'To say no to a bill.']],
  rules: ['The legislative branch makes laws. For the nation, that is Congress.', 'The executive branch carries out laws. For the nation, the President leads it.', 'The judicial branch decides what laws mean. For the nation, the Supreme Court is the highest court.', 'Delaware has the same three branches: the General Assembly, the Governor and the courts.', 'Both houses of a legislature vote on a bill. Then the President or the Governor can sign it or veto it.'],
  pic: tbl(['Branch', 'Its job', 'Nation', 'Delaware'], [['Legislative', 'Makes laws', 'Congress', 'General Assembly'], ['Executive', 'Carries out laws', 'President', 'Governor'], ['Judicial', 'Decides what laws mean', 'Supreme Court', 'State courts']]), cap: 'The nation and Delaware have the same three branches.',
  ex: { q: 'Which branch is the governor in?', steps: ['Ask what the governor does.', 'The governor carries out the laws of the state.', 'Carrying out laws is the job of the executive branch.'], a: 'The executive branch' },
  ex2: { q: 'Test style. Why does our government have three branches and not one?', steps: ['Think of what could happen if one person made, ran and judged every rule.', 'That person could be unfair, and no one could stop it.', 'With three branches, each one can check the others.'], a: 'So that no one person or group has too much power.' },
  watch: 'Be careful not to say that the governor makes laws alone. The governor can sign or veto a bill, but the General Assembly has to pass it first.',
  tip: 'Make it, do it, judge it. The names go in the same order: legislative, executive, judicial.',
  life: 'You can visit the branches of your state. The General Assembly meets in Legislative Hall in Dover.',
  test: 'Expect a chart with one empty box, or a short story about a leader and the question "Which branch is this?"',
  links: ['purpose', 'dueprocess', 'leaders'],
  quick: [['Which branch makes laws?', 'The legislative branch'], ['Who leads the executive branch of the nation?', 'The President'], ['What is Delaware\'s lawmaking group called?', 'The General Assembly'], ['What does veto mean?', 'To say no to a bill'], ['Challenge: Put these in order: the governor signs it, both houses vote, a member has an idea.', 'A member has an idea, both houses vote, the governor signs it']] };

N.dueprocess = { name: 'Fair laws and fair trials',
  big: 'Has anyone ever blamed you for something you did not do? You wanted a chance to tell your side. Our courts give people that chance. Before the government can punish a person, it must follow fair steps, called due process.',
  words: [['Due process', 'The fair steps the government must follow.'], ['Accuse', 'To say that someone did something wrong.'], ['Lawyer', 'A person who knows the law and helps people in court.'], ['Trial', 'A meeting in court to decide a case.'], ['Jury', 'A group of citizens who decide if a person is guilty.'], ['Guilty', 'Shown to have broken the law.']],
  rules: ['A person must be told what the government says he or she did.', 'The person can have a lawyer and can speak at a public trial.', 'A jury listens to both sides and decides.', 'A person is innocent until proven guilty. The government must prove it. The person does not have to prove anything.', 'The law must be fair too. No one can be punished for something that was allowed when he or she did it.'],
  pic: K.flow([['Tell', 'what the person is accused of'], ['Help', 'a lawyer'], ['Listen', 'both sides speak'], ['Decide', 'the jury votes']]), cap: 'The fair steps, in order.',
  ex: { q: 'Who must prove that a person did a crime?', steps: ['Remember the rule: innocent until proven guilty.', 'The government says that there was a crime.', 'So the government must show the proof.'], a: 'The government' },
  ex2: { q: 'Test style. A person is sent to jail without a trial. Which fair steps are missing?', steps: ['Go through the steps: tell, help, listen, decide.', 'Both sides did not get to speak.', 'No jury decided.'], a: 'The public trial and the jury. The punishment is not fair without them.' },
  watch: 'Be careful not to think that a guilty person gets no fair steps. Everyone gets them, because no one knows for sure until the trial is over.',
  tip: 'Four words tell the story: tell, help, listen, decide.',
  life: 'You can be fair in the same way. Before you blame a friend for a lost book, ask what happened and listen to the answer.',
  test: 'Expect a short story about a person in court and a question asking what is unfair or which step is missing.',
  links: ['rights', 'branches', 'civic'],
  quick: [['What group of citizens decides if a person is guilty?', 'A jury'], ['Who helps a person in court?', 'A lawyer'], ['Finish the rule: innocent until proven...', 'Guilty'], ['Can a new law punish you for something you did last year, when it was allowed?', 'No'], ['Challenge: Why is it better for a trial to be public than secret?', 'People can watch and see that it is fair']] };

N.civic = { name: 'Being a good citizen',
  big: 'On a team, you get to play, but you also have to come to practice and help your teammates. Being a citizen works the same way. You have rights, which are things you may do. You also have responsibilities, which are things you should do.',
  words: [['Responsibility', 'Something you should do.'], ['Volunteer', 'To help without being paid.'], ['Civility', 'Being polite, even when you do not agree.'], ['Respect', 'Showing that you care about how others feel.'], ['Community', 'The people who live or work together in a place.'], ['Vote', 'To make a choice in an election.']],
  rules: ['The law says that people must do some things: obey laws, pay taxes and serve on a jury when they are called.', 'Other things are good to do, but no law makes you: vote, volunteer and learn the news.', 'Civility means saying "I see it another way," and not a mean name.', 'If a rule seems unfair, follow it for now and ask politely for a change.', 'Children are citizens too. They can follow rules, tell the truth and keep the park clean.'],
  pic: tbl(['You must (it is the law)', 'You should (it helps)'], [['Obey laws', 'Vote when you are 18'], ['Pay taxes', 'Volunteer'], ['Serve on a jury when called', 'Learn the news'], ['Go to school', 'Be polite and listen']]), cap: 'Some duties are laws. Others are choices that help everyone.',
  ex: { q: 'Which shows civility: shouting over a person you disagree with, or listening to that person?', steps: ['Civility means being polite, even when you do not agree.', 'Shouting is not polite.', 'Listening shows respect.'], a: 'Listening to the person' },
  ex2: { q: 'Test style. You think the lunch line rule at school is unfair. What is the best thing to do?', steps: ['Follow the rule for now, so that no one is hurt or upset.', 'Tell the person in charge why you think it should change.', 'Be polite, and listen to the answer.'], a: 'Follow the rule and ask politely for a change.' },
  watch: 'Be careful not to mix up "must" and "should." Voting is important, but in the United States no law makes people do it. Paying taxes is the law.',
  tip: 'You can disagree and still be kind.',
  life: 'You are a good citizen each time you pick up litter, tell the truth or invite someone new to play.',
  test: 'Expect a list of actions and a question asking which one the law requires, or which one shows a responsibility.',
  links: ['purpose', 'rights', 'leaders'],
  quick: [['What is a responsibility?', 'Something you should do'], ['Is paying taxes a law or a choice?', 'It is the law'], ['What does a volunteer get paid?', 'Nothing'], ['Name one way a child can be a good citizen.', 'Follow rules, tell the truth, or keep the park clean'], ['Challenge: Why do rights and responsibilities go together?', 'We can keep our freedoms only if people also take care of each other and the community']] };

N.rights = { name: 'The Bill of Rights every day',
  big: 'You may pray, or not pray. You may say what you think. You may write a letter to the mayor. You can do these things because of ten short changes to the Constitution, added in 1791. Together they are called the Bill of Rights.',
  words: [['Amendment', 'A change to the Constitution.'], ['Bill of Rights', 'The first ten amendments.'], ['Press', 'News reporters, papers and news sites.'], ['Petition', 'To ask the government to fix a problem.'], ['Search', 'When officers look through a person\'s home or things.'], ['Limit', 'A point that you may not go past.']],
  rules: ['The First Amendment has five freedoms: religion, speech, press, peaceful meetings and petition.', 'The Fourth Amendment says that officers need a good reason to search you or your home.', 'The Sixth Amendment promises a lawyer and a speedy, public trial.', 'The Eighth Amendment says no cruel punishments.', 'Rights have limits. You may say that a law is bad. You may not put people in danger.'],
  pic: tbl(['Amendment', 'What it protects'], [['First', 'Religion, speech, press, meetings, petition'], ['Fourth', 'No search without a good reason'], ['Sixth', 'A lawyer and a fair, public trial'], ['Eighth', 'No cruel punishments']]), cap: 'Four of the ten amendments in the Bill of Rights.',
  ex: { q: 'Which amendment promises a lawyer?', steps: ['Think about where a lawyer helps: in court, at a trial.', 'Look for the amendment about trials.', 'It is the sixth one.'], a: 'The Sixth Amendment' },
  ex2: { q: 'Test style. People march in peace to ask for a new bridge. Which amendment protects them?', steps: ['They are meeting together in peace.', 'They are asking the government for something, which is a petition.', 'Both of these freedoms are in the same amendment.'], a: 'The First Amendment' },
  watch: 'Be careful not to use the Bill of Rights against bedtime. It limits what the government can do. Parents can still make rules at home.',
  tip: 'Count the First Amendment on one hand: religion, speech, press, meeting, petition.',
  life: 'You use the freedom of the press when you read two news stories that do not agree. No leader can shut one of them down for that.',
  test: 'Expect a short story about a person and a question asking which freedom or which amendment it shows.',
  links: ['dueprocess', 'civic', 'purpose'],
  quick: [['How many amendments are in the Bill of Rights?', 'Ten'], ['When was the Bill of Rights added?', '1791'], ['What is a petition?', 'Asking the government to fix a problem'], ['Which amendment stops cruel punishments?', 'The Eighth Amendment'], ['Challenge: Police want to look inside a house just because they are curious. Is this allowed?', 'No. The Fourth Amendment says they need a good reason']] };

N.leaders = { name: 'Choosing leaders and working in groups',
  big: 'Who should be class president: the loudest person, or the person who can do the job? Voters ask that question in every election. Good voters look at the job first and then find the person who fits it.',
  words: [['Candidate', 'A person who wants to be elected.'], ['Election', 'A time when people vote for leaders.'], ['Experience', 'What a person has already done.'], ['Promise', 'What a person says that he or she will do.'], ['Compromise', 'An agreement in which each side gives up a little.'], ['Majority', 'More than half.']],
  rules: ['Ask about the job: What must this leader do?', 'Ask about experience: What has this person done before?', 'Ask about the plan: Can the promise really be kept?', 'Check more than one source. An ad tells only one side.', 'In a group, share ideas, talk about them, vote, and then accept the choice.'],
  pic: tbl(['Question', 'Good sign', 'Warning sign'], [['Job', 'Knows what the job is', 'Talks only about being popular'], ['Experience', 'Has led a team before', 'Has never finished a project'], ['Plan', 'A clear step that can be done', 'A promise no one could keep']]), cap: 'Three questions to ask about each candidate.',
  ex: { q: 'A person running for mayor says, "It will never rain on a holiday again!" Is this a good reason to vote for the person?', steps: ['Ask the third question: Can the promise be kept?', 'No mayor can stop the rain.', 'So the promise does not help you choose.'], a: 'No' },
  ex2: { q: 'Test style. Half of a class wants a trip to a farm, and half wants a trip to a museum. What would be a compromise?', steps: ['In a compromise, each side gives up a little.', 'Going only to the farm is not a compromise, because one side gives up everything.', 'Look for a plan with something for both.'], a: 'Visit a farm that has a small museum, or do one trip now and one in the spring.' },
  watch: 'Be careful not to choose a leader just because the promise sounds nice. A nice promise is not the same as a good plan.',
  tip: 'Job, experience, plan. Then vote.',
  life: 'You can use these questions when you pick a team captain. The best captain may not be your best friend.',
  test: 'Expect short facts about two or three candidates and a question asking who fits the job best, or why.',
  links: ['civic', 'branches', 'views'],
  quick: [['What is a candidate?', 'A person who wants to be elected'], ['Why should you check more than an ad?', 'An ad tells only one side'], ['What is a compromise?', 'An agreement in which each side gives up a little'], ['What should you do after your side loses a vote?', 'Accept the choice and keep working with the group'], ['Challenge: The job is to plan the class budget. Who fits best: a fast runner, a careful math student or a funny singer?', 'The careful math student, because the job needs math and care']] };

N.time = { name: 'Timelines, causes and effects',
  big: 'You know how to use a number line. A timeline is a number line for history. The numbers are years, and they grow as time moves on. When events are in order, you can start to see which ones made other ones happen.',
  words: [['Timeline', 'A line that shows events in order.'], ['Cause', 'Why something happened.'], ['Effect', 'What happened because of it.'], ['Century', 'One hundred years.'], ['Event', 'Something important that happened.'], ['Assembly', 'A group of people chosen to make laws.']],
  rules: ['A smaller year number means longer ago. 1638 came before 1787.', 'To find how long something lasted, subtract the earlier year from the later year.', 'A cause comes first, and its effect comes after.', 'Look for clue words such as because, so and as a result.', 'One thing that comes after another is not always caused by it. Ask, "Did the first one make it happen?"'],
  pic: tbl(['Year', 'What happened in Delaware'], [['1638', 'Swedes build Fort Christina'], ['1655', 'The Dutch take over'], ['1664', 'The English take over'], ['1704', 'Delaware gets its own assembly'], ['1776', 'Delaware votes for independence'], ['1787', 'Delaware becomes the First State']]), cap: 'Read from top to bottom. Time moves down the chart.',
  ex: { q: 'How many years passed from the first assembly to the vote for independence?', steps: ['Find the two years: 1704 and 1776.', 'Subtract the earlier year from the later one.', '1776 − 1704 = 72.'], a: '72 years' },
  ex2: { q: 'Test style. The first state to say yes to the Constitution is called the First State. Delaware said yes on December 7, 1787, before any other state. What was the effect?', steps: ['The cause is that Delaware voted first.', 'Ask what happened because of it.', 'Delaware got a special name.'], a: 'Delaware is called the First State.' },
  watch: 'Be careful not to think that a bigger year is older. 1787 is a bigger number than 1638, but it happened later.',
  tip: 'Smaller year, longer ago.',
  life: 'You can make a timeline of your own life. Start with the year you were born, and add your first day of school.',
  test: 'Expect a timeline and a question asking what came first, how many years passed or what caused an event.',
  links: ['colonies', 'revolution', 'sources'],
  quick: [['Who came to Delaware first: the English or the Swedes?', 'The Swedes'], ['How many years are in a century?', '100'], ['How many years are there from 1638 to 1655?', '17'], ['Which word tells why something happened: cause or effect?', 'Cause'], ['Challenge: It rained on Monday, and Sam won a race on Tuesday. Did the rain cause the win?', 'No. One event came after the other, but it did not make it happen']] };

N.sources = { name: 'Clues from the past',
  big: 'A detective looks for footprints and asks people what they saw. A person who studies history does the same thing with letters, maps, photos and old tools. Each clue is called a source. Some sources come from the time itself, and others were made later.',
  words: [['Historian', 'A person who studies the past.'], ['Source', 'Something that gives you information.'], ['Primary source', 'A source made at the time.'], ['Secondary source', 'A source made later.'], ['Artifact', 'An object that people made and used long ago.'], ['Diary', 'A book in which a person writes about each day.']],
  rules: ['Primary sources come from the time: a letter, a diary, a photo, a tool or a coin.', 'Secondary sources are made later by people who studied the event: a textbook, a movie or a new book.', 'Ask three questions about any source: Who made it? When? Why?', 'A person who writes many years later may forget. In 1814 one man mixed up the date of a famous vote in 1776.', 'Use more than one source. If they agree, you can be more sure.'],
  pic: tbl(['Primary (from the time)', 'Secondary (made later)'], [['A soldier\'s letter from 1777', 'A book about the war from last year'], ['A coin from 1700', 'A web page about old coins'], ['A photo of a storm', 'A movie about the storm']]), cap: 'Both kinds help, but in different ways.',
  ex: { q: 'Is a coin from 1700 a primary source?', steps: ['Ask when it was made. It was made in 1700.', 'So it comes from the time itself.', 'Things count as sources too, not only words.'], a: 'Yes' },
  ex2: { q: 'Test style. You want to know what children ate at school in 1900. Which source is best: a menu from 1900, a new cookbook or a story you made up?', steps: ['Look for the source from the time.', 'The menu is from 1900 and shows the food.', 'The cookbook is new, and a made-up story is not a source about 1900.'], a: 'The menu from 1900' },
  watch: 'Be careful not to think that primary means always true. It means "from that time." People can make mistakes about things they saw.',
  tip: 'Three little words help every time: Who? When? Why?',
  life: 'You make primary sources too. A note in your desk or a photo from your birthday could help someone learn about your time.',
  test: 'Expect a list of sources and a question asking which one is primary, or which one would help you answer a question.',
  links: ['views', 'time', 'native'],
  quick: [['Is a textbook a primary or a secondary source?', 'A secondary source'], ['What does a historian study?', 'The past'], ['Name one primary source.', 'A letter, diary, photo, tool or coin from the time'], ['Why is it good to use more than one source?', 'If they agree, you can be more sure'], ['Challenge: A man writes about a battle 40 years after he fought in it. Why should you check his dates?', 'He was there, but he may have forgotten after so many years']] };

N.views = { name: 'Two sides of a story',
  big: 'Two children bump into each other at recess. Each one says that the other was running. They saw the same thing, but from different places. History is full of stories like this, so good readers listen to both sides before they decide.',
  words: [['Point of view', 'How a person sees something.'], ['Fact', 'Something that can be proved.'], ['Opinion', 'What someone thinks or feels.'], ['Witness', 'A person who saw something happen.'], ['Colonist', 'A person who lives in a colony.'], ['Agree', 'To say the same thing.']],
  rules: ['Start with what both stories agree on. That part is probably true.', 'Ask where each person stood. People in different places see different things.', 'Ask whose side each person was on. People want their own side to look good.', 'Words such as best, worst and terrible often show an opinion.', 'Different does not always mean lying. Look for more clues before you decide.'],
  pic: tbl(['Boston, March 5, 1770', 'What was said'], [['Both sides agree', 'Soldiers fired, and people in the crowd died'], ['Captain Preston', 'He said that he gave no order to fire'], ['Some witnesses', 'They said that he did give the order']]), cap: 'The Boston Massacre: one event, two stories.',
  ex: { q: '"The tax was unfair." Is this a fact or an opinion?', steps: ['Ask if it can be proved.', '"Unfair" is what someone thinks. Another person might not agree.', 'So it is not a fact.'], a: 'An opinion' },
  ex2: { q: 'Test style. Why might a British soldier and a colonist tell different stories about the same day?', steps: ['Ask whose side each one was on. They were on different sides.', 'Each one wanted his own side to look good.', 'They may also have stood in different places.'], a: 'They were on different sides, so each one saw and told the story in his own way.' },
  watch: 'Be careful not to choose a side after you hear only one story. Read the other one first.',
  tip: 'Ask, "Whose side is this?" Then look for the other side.',
  life: 'You can use this when two friends have a fight. Ask each one what happened, and find the parts that match.',
  test: 'Expect two short stories about the same event. The question may ask what they agree on or why they are different.',
  links: ['sources', 'revolution', 'leaders'],
  quick: [['"The war began in 1775." Is this a fact or an opinion?', 'A fact'], ['"He was the best general." Is this a fact or an opinion?', 'An opinion'], ['What is a witness?', 'A person who saw something happen'], ['What should you look for first in two stories?', 'What they agree on'], ['Challenge: Two stories about a fire do not match. Name one more clue you could look for.', 'A photo, a newspaper or a third person who was there']] };

N.native = { name: 'The first people of Delaware',
  big: 'People lived in Delaware for thousands of years before it had that name. They knew where the fish swam, when the berries were ripe and which trees made good homes. Their families are still here today.',
  words: [['Lenape', 'The first people of northern Delaware and the Delaware River.'], ['Nanticoke', 'The first people of southwest Delaware. The name means "people of the tidewater."'], ['Wigwam', 'A home made of young trees covered with bark or mats.'], ['Reed', 'A tall plant that grows near water.'], ['Season', 'A part of the year, such as fall.'], ['Powwow', 'A gathering with dancing, music and food.']],
  rules: ['The Lenape lived in the north, along the Delaware River.', 'The Nanticoke lived in the southwest, near rivers and bays.', 'They built wigwams from things nearby: young trees, bark and mats of reeds.', 'They farmed corn, beans and squash. They also hunted, fished and gathered, each in its season.', 'After Europeans came, new diseases killed many people. Others were pushed off their land.'],
  pic: tbl(['', 'Lenape', 'Nanticoke'], [['Where', 'North, by the Delaware River', 'Southwest, by rivers and bays'], ['Homes', 'Wigwams of trees and bark', 'Wigwams of trees and bark'], ['Food', 'Corn, beans, squash, deer, fish', 'Corn, beans, squash, fish, oysters'], ['Today', 'Still live in Delaware', 'Hold a powwow every September']]), cap: 'Two peoples, alike in many ways.',
  ex: { q: 'Which people lived near the rivers and bays in the southwest?', steps: ['Look for southwest in the chart.', 'It is in the row called "Where."', 'Their name means "people of the tidewater," which is another clue.'], a: 'The Nanticoke' },
  ex2: { q: 'Test style. Why did the first people of Delaware build homes from bark and reeds?', steps: ['Ask what grew near them. There were forests and wet places.', 'Trees gave bark, and reeds grew by the water.', 'People used what they could find close to home.'], a: 'Bark and reeds were easy to find nearby.' },
  watch: 'Be careful not to write about the Lenape and the Nanticoke only as people of long ago. Both still live in Delaware.',
  tip: 'Lenape north. Nanticoke south. Both are still here.',
  life: 'You can hear Native names all over the map. The Nanticoke River in Sussex County is one of them.',
  test: 'Expect a map or a picture of a home, and a question asking how people used the land around them.',
  links: ['colonies', 'time', 'sources'],
  quick: [['Which people lived along the Delaware River in the north?', 'The Lenape'], ['What does the name Nanticoke mean?', 'People of the tidewater'], ['What was a wigwam covered with?', 'Bark or mats of reeds'], ['Name three crops they grew.', 'Corn, beans and squash'], ['Challenge: Name two reasons that fewer Native people lived on their land after Europeans came.', 'New diseases killed many people, and others were pushed off their land']] };

N.colonies = { name: 'Settlers and colonies',
  big: 'Would you cross an ocean in a small wooden ship? Many people did, for different reasons. Some wanted to make money. Some wanted to worship in their own way. Delaware was Swedish, then Dutch, then English, all in less than 40 years.',
  words: [['Settler', 'A person who makes a home in a new place.'], ['Colony', 'A place that is ruled by a country far away.'], ['Fort', 'A strong building made to protect people.'], ['Fur trade', 'Buying and selling animal furs, such as beaver.'], ['Enslaved', 'Forced to work with no pay and no freedom.'], ['Worship', 'To pray and show love for God or gods.']],
  rules: ['Jamestown (1607) was started to earn money. Plymouth (1620) was started by people who wanted to worship in their own way.', 'In 1631 the Dutch started Swanendael, near today\'s Lewes, to hunt whales. It did not last.', 'In 1638 the Swedes built Fort Christina, where Wilmington is now. They came for the fur trade.', 'In 1682 William Penn landed at New Castle. He wanted Delaware so that ships could reach Pennsylvania.', 'Not everyone chose to come. People were captured in Africa, brought here and enslaved.'],
  pic: tbl(['Year', 'Who', 'Why they came'], [['1607', 'English at Jamestown', 'To earn money'], ['1620', 'Pilgrims at Plymouth', 'To worship in their own way'], ['1631', 'Dutch at Swanendael', 'To hunt whales'], ['1638', 'Swedes at Fort Christina', 'To trade for furs'], ['1682', 'William Penn at New Castle', 'To reach the sea from Pennsylvania']]), cap: 'Ask of each group: Why did they come?',
  ex: { q: 'Why did the Swedes come to Delaware?', steps: ['Find the Swedes in the chart. The year is 1638.', 'Look at the last column.', 'Beaver fur sold for a high price in Europe.'], a: 'To trade for furs' },
  ex2: { q: 'Test style. How was the reason for Plymouth different from the reason for Swanendael?', steps: ['Find the reason for Plymouth: to worship in their own way.', 'Find the reason for Swanendael: to hunt whales and sell the oil.', 'Name each kind of reason.'], a: 'Plymouth was started for religion, and Swanendael was started to earn money.' },
  watch: 'Be careful not to mix up the first Dutch colony with the first one that lasted. Swanendael came first but was destroyed. Fort Christina lasted.',
  tip: 'At Fort Christina, remember S, D, E: Swedes, Dutch, English.',
  life: 'You can still see these settlers on the map. The Christina River in Wilmington was named for a queen of Sweden.',
  test: 'Expect a chart or a map of early colonies and a question asking who came, when or why.',
  links: ['native', 'time', 'revolution'],
  quick: [['Which people started Swanendael?', 'The Dutch'], ['What did the Swedes build in 1638?', 'Fort Christina'], ['Where did William Penn land in 1682?', 'New Castle'], ['Why did the Pilgrims come to Plymouth?', 'To worship in their own way'], ['Challenge: How were the enslaved Africans different from the other people who came?', 'They did not choose to come. They were captured and forced']] };

N.revolution = { name: 'The American Revolution',
  big: 'Suppose someone far away made you pay for things and never asked what you thought. You would be upset. Many colonists felt that way about Britain\'s taxes. The argument grew into a war, and 13 colonies became a new country.',
  words: [['Tax', 'Money that people must pay to a government.'], ['Parliament', 'The group that makes laws in Britain.'], ['Representation', 'Having someone who speaks and votes for you.'], ['Independence', 'Being free from the rule of another country.'], ['Tie', 'When both sides have the same number of votes.'], ['Treaty', 'An agreement between countries.']],
  rules: ['Britain put taxes on paper in 1765 and later on tea. Colonists had no one to vote for them in Parliament.', 'In 1773 colonists threw tea into Boston Harbor to show how angry they were.', 'The war began in Massachusetts in 1775.', 'In July 1776 Delaware\'s vote was tied. Caesar Rodney rode through a storm to Philadelphia and voted yes for independence.', 'In 1777 there was a battle at Cooch\'s Bridge in Delaware. In 1783 Britain signed a treaty, and the United States was free.'],
  pic: K.flow([['1765', 'tax on paper'], ['1773', 'tea in the harbor'], ['1775', 'the war begins'], ['1776', 'vote for freedom'], ['1783', 'peace']]), cap: 'Tax, tea, war, vote, peace.',
  ex: { q: 'Why did Caesar Rodney hurry to Philadelphia?', steps: ['Look at the vote. One Delaware man said yes and one said no.', 'That is a tie, so Delaware could not decide.', 'Rodney\'s yes made it two against one.'], a: 'To break the tie, so that Delaware could vote for independence.' },
  ex2: { q: 'Test style. What did colonists mean by "No taxation without representation"?', steps: ['Taxation means making people pay taxes.', 'Representation means having someone who votes for you.', 'The colonists had no one in Parliament.'], a: 'Do not tax us if we have no one to vote for us.' },
  watch: 'Be careful not to say that colonists hated every tax. They were angry because they had no say in the taxes.',
  tip: 'Remember five words in order: tax, tea, war, vote, peace.',
  life: 'You may have a picture of Rodney\'s ride in your pocket. It is on the Delaware quarter from 1999.',
  test: 'Expect a timeline or a short saying from the time, and a question asking why colonists were angry or what happened next.',
  links: ['colonies', 'views', 'time'],
  quick: [['What did colonists throw into Boston Harbor?', 'Tea'], ['In what year did the war begin?', '1775'], ['Where in Delaware was there a battle in 1777?', 'Cooch\'s Bridge'], ['Who broke Delaware\'s tie vote?', 'Caesar Rodney'], ['Challenge: How many years passed from the start of the war to the peace treaty?', '8 years, because 1783 − 1775 = 8']] };

(window.OWL_NOTE_GROUPS = window.OWL_NOTE_GROUPS || {}).HD4 = { subject: 'Social Studies', state: 'Delaware', code: 'DE', groups: [
  ['Government', ['purpose', 'branches', 'dueprocess']],
  ['Citizens', ['civic', 'rights', 'leaders']],
  ['Thinking like a historian', ['time', 'sources', 'views']],
  ['Delaware and the colonies', ['native', 'colonies', 'revolution']]] };
(window.OWL_NOTE_FREE = window.OWL_NOTE_FREE || {}).HD4 = ['native', 'branches', 'time'];
})();
