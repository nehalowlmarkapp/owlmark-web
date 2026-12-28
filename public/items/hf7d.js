/* Florida grade 7 Civics, part 4: Organization and Function of Government (benchmarks 3.1 to 3.5, 3.7 to 3.9, 3.12 and 3.13),
   the questions shared with other banks, the topics and the levels. Bank key HF7. Loaded after hf7c.js. Lessons are in hf7e.js.
   Every question is original and multiple choice. "Made-up" marks invented people, places and governments. Following Florida's item
   specifications, no country is named as an example of a form or a system of government.

   SOURCES CHECKED (2026-12-28): U.S. Constitution, Articles I to VI (archives.gov); Florida Constitution, read on flsenate.gov,
   ballotpedia.org and codes.findlaw.com: Preamble; Article I (Declaration of Rights); Article II section 3 (three branches);
   Article III (40 senators with four-year terms, 120 representatives with two-year terms, the 60-day regular session, seven days for
   the governor to act on a bill, two-thirds of each house to override a veto); Article IV (the governor's four-year term, the
   lieutenant governor, and the Cabinet of attorney general, chief financial officer and commissioner of agriculture); Article V
   section 3 (seven justices, four must agree); Article VIII section 1 (county commissions of five or seven members; sheriff, tax
   collector, property appraiser, supervisor of elections and clerk of the circuit court elected for four years); Article XI
   (amendments proposed by three-fifths of each house, by citizens' petition or by a commission that meets every twentieth year;
   approval by 60 percent of the voters). The Florida Senate's "Senate Kids" pages on how a bill becomes a law and on the yearly
   budget; the Governor's office and The Florida Bar on the courts (67 county courts, 20 circuits, six district courts of appeal;
   appointed justices and appellate judges, elected trial judges); Florida Statutes 34.01 (county courts). Also Article IV section 1 (the
   governor is commander in chief of the state's military forces), Article IV section 9 (the Fish and Wildlife Conservation Commission
   has the state's regulatory powers over wild animal, freshwater and marine life) and Article IX section 4 (each county is a school
   district with an elected school board), read on codes.findlaw.com; Library of Congress, "Florida Becomes the 27th State"
   (admitted by an act of Congress on March 3, 1845). */
{
const N = window.OWL_SSFL(), { mc, tbl, text, flow, share } = N;
const FORMS = tbl(['Government', 'How it works'], [['A (made-up)', 'One ruler inherited the throne, and no law limits the ruler'], ['B (made-up)', 'Religious leaders rule, and religious law is the law of the land'], ['C (made-up)', 'Citizens elect representatives, and a constitution limits what leaders may do']], 'Three Made-Up Governments');
const SYS = tbl(['System', 'Where the power is'], [['Unitary', 'The central government holds nearly all of the power'], ['Confederal', 'The states hold most of the power, and the central government is weak'], ['Federal', 'Power is divided between a national government and the states']], 'Three Systems of Government');
const FLCOURTS = tbl(['Court', 'How many', 'Main work'], [['Florida Supreme Court', '1, with 7 justices', 'Hears appeals; has the final word on Florida law'], ['District courts of appeal', '6', 'Hear appeals from the trial courts'], ['Circuit courts', '20', 'Trials for felonies, family cases and large civil cases'], ['County courts', '67, one in each county', 'Trials for misdemeanors, traffic cases and civil cases up to $50,000']], 'The Courts of Florida');
const AMENDFL = tbl(['', 'U.S. Constitution', 'Florida Constitution'], [['Who can propose a change', 'Two-thirds of each house of Congress, or a national convention', 'Three-fifths of each house of the Legislature, citizens by petition, or a commission'], ['Who approves it', 'Three-fourths of the states', 'At least 60 percent of Florida\'s voters']], 'Changing Two Constitutions');
window.OWL_BANK.HF7.items.push(
  /* ---------- 3.1 Forms of government ---------- */
  mc(301, '3.1', 'Which government in the chart is a theocracy?', ['Government B', 'Government A', 'Government C', 'None of them'],
    ['The first part of the word theocracy comes from a Greek word for "god."', 'Look for the government that is run by religious leaders.', 'Government B is a theocracy.', 'Government A is an absolute monarchy, and Government C is a republic.'],
    { fig: FORMS }),
  mc(302, '3.1', 'Which government in the chart is most like the government of the United States?', ['Government C', 'Government A', 'Government B', 'None of them'],
    ['The United States is a constitutional republic.', 'Look for elected representatives and a constitution that limits leaders.', 'Government C is most like the United States.', 'Both parts matter: the people choose the leaders, and the law limits them after they are chosen.'],
    { fig: FORMS }),
  mc(303, '3.1', 'In a made-up country, one person holds all of the power. No election, court or law can limit that person. Which form of government is this?', ['Autocracy', 'Republic', 'Direct democracy', 'Federation'],
    ['The first part of the word you need means "self" or "one\'s own."', 'One person rules by his or her own will.', 'This is an autocracy.', 'An absolute monarchy and a dictatorship are two kinds of autocracy.']),
  mc(304, '3.1', 'In the United States, voters elect lawmakers, and the lawmakers vote on bills. Which form of government does this describe?', ['A republic', 'A direct democracy', 'An oligarchy', 'A monarchy'],
    ['Ask who votes on the bills: the citizens or the people they elected.', 'The elected lawmakers do.', 'A government in which the people rule through elected representatives is a republic.', 'In a direct democracy, the citizens would vote on every bill themselves.']),
  mc(305, '3.1', 'Which feature of the American constitutional republic protects a person from being jailed without a fair hearing?', ['Due process of law', 'Federalism', 'Majority rule', 'Free enterprise'],
    ['The question is about fair steps before a punishment.', 'The government must tell the charge, hold a hearing and follow the law.', 'This protection is due process of law.', 'In an authoritarian country, the rulers can jail critics without charges. Due process stands in the way of that.']),
  mc(306, '3.1', 'What does this promise in the U.S. Constitution mean?', ['Each state must be governed by representatives of its people.', 'Each state must belong to the Republican Party.', 'Each state must be ruled by one governor who serves for life.', 'Each state must copy the laws of its neighbors.'],
    ['Here "Republican" is about a form of government, not about a party.', 'In a republic, the people rule through those they elect.', 'Each state must be governed by representatives of its people.', 'No state may set up a king or a dictator. The national government must see to that.'],
    { fig: text('U.S. Constitution, Article IV, Section 4', '"The United States shall guarantee to every State in this Union a Republican Form of Government ..."') }),
  mc(307, '3.1', 'What is one advantage of a constitutional republic over an autocracy in protecting liberty?', ['Voters can remove leaders, and a constitution limits them.', 'One leader can act quickly without asking anyone for approval.', 'Laws can be changed in secret overnight.', 'Courts must always agree with the ruler.'],
    ['In an autocracy, nothing stands between the ruler and the people.', 'A constitutional republic puts two things there: elections and a constitution.', 'Voters can remove leaders, and a constitution limits them.', 'Decisions can take longer in a republic. That slowness is part of the protection.']),

  /* ---------- 3.2 Systems of government ---------- */
  mc(308, '3.2', 'Which system in the chart does the United States use today?', ['Federal', 'Unitary', 'Confederal', 'None of them'],
    ['The United States has a national government and fifty state governments.', 'Each has powers of its own.', 'The United States uses a federal system.', 'Florida makes its own laws on many subjects, and the nation makes laws for all of the states.'],
    { fig: SYS }),
  mc(309, '3.2', 'Which system in the chart did the United States use under the Articles of Confederation?', ['Confederal', 'Unitary', 'Federal', 'None of them'],
    ['Under the Articles, Congress could not tax or enforce its laws.', 'The states held most of the power.', 'That is a confederal system.', 'The name of the Articles gives it away. A confederation is a loose league of states.'],
    { fig: SYS }),
  mc(310, '3.2', 'In a made-up country, the national government makes all of the laws and chooses the governor of every region. Which system of government is this?', ['Unitary', 'Federal', 'Confederal', 'Tribal'],
    ['Ask whether the regions have any power of their own.', 'They do not. Everything comes from the center.', 'This is a unitary system.', 'Unit means "one." There is one real level of government.']),
  mc(311, '3.2', 'How does a federal system balance local needs with national unity?', ['States make laws that fit local needs, and the nation handles matters for the whole country.', 'The national government makes every law for every town.', 'Each state acts as a separate country, with an army and a foreign policy of its own.', 'Cities choose the president without a vote of the people.'],
    ['Think of a need that differs by place, such as building rules in a state that gets hurricanes.', 'Think of a need that is the same everywhere, such as defense.', 'States make laws that fit local needs, and the nation handles matters for the whole country.', 'Florida writes strict building rules for storms. A state with heavy snow writes different ones.']),
  mc(312, '3.2', 'Why does dividing power between a national government and state governments help to protect liberty?', ['No single government holds all of the power.', 'The national government can ignore the states.', 'Governors can cancel national elections.', 'Citizens need to obey only one set of laws.'],
    ['Authoritarian rule depends on gathering power in one place.', 'A federal system spreads power out.', 'No single government holds all of the power.', 'James Madison called this a "double security" for the rights of the people: power is divided between two governments, and then again among branches.']),
  mc(313, '3.2', 'What is one weakness of a confederal system?', ['The central government may be too weak to act for the whole country.', 'The central government controls every decision of the local governments.', 'The states have no governments of their own.', 'The people cannot elect state leaders.'],
    ['In a confederal system, the states keep most of the power.', 'The central government must ask the states and cannot make them act.', 'The central government may be too weak to act for the whole country.', 'Americans learned this in the 1780s, when Congress could not pay the nation\'s debts.']),

  /* ---------- 3.3 Three branches ---------- */
  mc(314, '3.3', 'What does "legislative Powers" mean in this excerpt?', ['The power to make laws', 'The power to command the army', 'The power to decide court cases', 'The power to pardon crimes'],
    ['Find who receives these powers.', 'Congress does, and Congress writes and passes bills.', 'Legislative powers are the power to make laws.', 'Article I is the longest article. The writers expected the lawmaking branch to be the center of the government.'],
    { fig: text('U.S. Constitution, Article I, Section 1', '"All legislative Powers herein granted shall be vested in a Congress of the United States, which shall consist of a Senate and House of Representatives."') }),
  mc(315, '3.3', 'Which job completes the chart?', ['Carries out the laws', 'Writes the laws', 'Proposes amendments', 'Ratifies treaties'],
    ['The other two rows say "makes" and "interprets."', 'To execute a plan is to carry it out.', 'The executive branch carries out the laws.', 'The three jobs are separate on purpose, so that no one group can make a law, enforce it and judge people under it.'],
    { fig: tbl(['Article', 'Branch', 'Main job'], [['I', 'Legislative (Congress)', 'Makes the laws'], ['II', 'Executive (the president)', '?'], ['III', 'Judicial (the courts)', 'Interprets the laws']], 'The First Three Articles') }),
  mc(316, '3.3', 'Congress is bicameral. What does this mean?', ['It has two houses.', 'It meets twice a year.', 'It has two political parties.', 'It passes every bill twice.'],
    ['The first part of the word, bi, means "two," as in bicycle.', 'The second part comes from a word for "chamber," or room.', 'Bicameral means that Congress has two houses.', 'A bill must pass both the House of Representatives and the Senate, so each house checks the other.']),
  mc(317, '3.3', 'Based on the chart, which body holds the trial of an impeached official?', ['The Senate', 'The House of Representatives', 'The Supreme Court', 'The Cabinet'],
    ['Read the two rows in order. Impeachment has two stages.', 'First one house accuses. Then the other house tries the case.', 'The Senate holds the trial.', 'To impeach means to accuse. An official is removed only if two-thirds of the Senate votes to convict.'],
    { fig: tbl(['Body', 'Its part in impeachment'], [['House of Representatives', 'Votes on whether to impeach, or formally accuse, an official'], ['Senate', 'Holds the trial; two-thirds must vote to convict']], 'Impeachment') }),
  mc(318, '3.3', 'Which power does Article I of the Constitution give to Congress?', ['To declare war', 'To appoint federal judges', 'To veto bills', 'To hear appeals'],
    ['Article I lists what the lawmaking branch may do.', 'Appointing and vetoing belong to the president. Hearing appeals belongs to the courts.', 'Congress has the power to declare war.', 'Powers that are listed in the Constitution are called enumerated powers.']),
  mc(319, '3.3', 'According to the excerpt, who may create federal courts below the Supreme Court?', ['Congress', 'The president', 'The states', 'The Supreme Court'],
    ['Find the words "from time to time ordain and establish."', 'Read who does this.', 'Congress may create the lower federal courts.', 'The Constitution names only one court. Congress built the rest of the federal court system by law.'],
    { fig: text('U.S. Constitution, Article III, Section 1', '"The judicial Power of the United States, shall be vested in one supreme Court, and in such inferior Courts as the Congress may from time to time ordain and establish."') }),
  mc(320, '3.3', 'Article II makes the president the commander in chief of the armed forces. Which check on this power does Congress keep?', ['Only Congress can declare war and pay for the armed forces.', 'Only Congress can command troops in battle.', 'Only Congress can sign treaties with other nations.', 'Only Congress can pardon soldiers.'],
    ['The writers did not want one person to control both the sword and the purse.', 'The president leads the forces. Another branch decides on war and on money.', 'Only Congress can declare war and pay for the armed forces.', 'A president who wants to use the military for long needs the support of the people\'s representatives.']),

  /* ---------- 3.4 Federalism, Article IV and the Tenth Amendment ---------- */
  mc(321, '3.4', 'Which power completes the chart?', ['Set up local governments', 'Coin money', 'Declare war', 'Make treaties'],
    ['Three of the choices are already in the first column or belong there.', 'Counties and cities are created under state law.', 'Only the states set up local governments.', 'Powers kept by the states are called reserved powers. Powers that both levels have are called concurrent powers.'],
    { fig: tbl(['National government only', 'Both', 'State governments only'], [['Coin money', 'Collect taxes', 'Run elections'], ['Declare war', 'Build roads', 'Issue driver licenses'], ['Make treaties', 'Set up courts', '?']], 'Who Has the Power?') }),
  mc(322, '3.4', 'A made-up couple marries in Georgia and later moves to Florida. What does this part of the Constitution require of Florida?', ['To honor the public records and court decisions of other states', 'To give the couple a new wedding ceremony at the cost of the state', 'To send the couple back to their first state', 'To copy all of the laws of other states'],
    ['Find the three things that each state must respect.', 'Public acts, records and judicial proceedings.', 'Florida must honor the public records and court decisions of other states.', 'Without this rule, a marriage, a diploma or a court judgment could vanish at a state line.'],
    { fig: text('U.S. Constitution, Article IV, Section 1', '"Full Faith and Credit shall be given in each State to the public Acts, Records, and judicial Proceedings of every other State."') }),
  mc(323, '3.4', 'A made-up man is charged with a crime in Alabama and flees to Florida. The governor of Alabama asks for his return. What does Article IV of the Constitution require?', ['Florida must send him back to Alabama.', 'Florida must put him on trial itself.', 'Florida must let him go free.', 'Florida must ask Congress to decide.'],
    ['Article IV is about how states treat one another.', 'A person who flees from justice is to be delivered to the state where the crime was charged.', 'Florida must send him back to Alabama.', 'This is called extradition. A state line is not a hiding place.']),
  mc(324, '3.4', 'Both Florida and the national government collect taxes and build roads. What are powers like these called?', ['Concurrent powers', 'Reserved powers', 'Enumerated powers', 'Implied powers'],
    ['Concurrent means "happening at the same time."', 'Two levels of government use these powers at the same time.', 'They are concurrent powers.', 'Enumerated powers are listed for the national government. Reserved powers are kept by the states.']),
  mc(325, '3.4', 'Florida became a state in 1845. According to Article IV of the Constitution, which body has the power to admit a new state?', ['Congress', 'The Supreme Court', 'The president alone', 'The other states'],
    ['Admitting a state is done by passing a law.', 'One branch passes laws.', 'Congress has the power to admit a new state.', 'Florida was a territory of the United States for more than twenty years before Congress admitted it as the 27th state.']),
  mc(326, '3.4', 'How does the Tenth Amendment limit the national government?', ['It may use only the powers that the Constitution gives it.', 'It may not collect any taxes from the people.', 'It must ask the states for approval before it passes a law.', 'It may not have courts of its own.'],
    ['The amendment says where every other power goes.', 'Powers not given to the United States are reserved to the states or to the people.', 'So the national government may use only the powers that the Constitution gives it.', 'This amendment is the plainest statement of federalism in the Constitution.']),

  /* ---------- 3.5 Amendment process ---------- */
  mc(327, '3.5', 'Which step completes the diagram?', ['Three-fourths of the states ratify it', 'The president signs it', 'The Supreme Court approves it', 'A majority of governors agree to it'],
    ['An amendment has two stages: it is proposed, and then it is ratified, or approved.', 'Ratifying is done by the states.', 'Three-fourths of the states must ratify it.', 'The president has no formal part in amending the Constitution.'],
    { fig: flow('The Usual Way to Amend the U.S. Constitution', 'Two-thirds of each house of Congress vote to propose an amendment', '?', 'The amendment becomes part of the Constitution') }),
  mc(328, '3.5', 'There are 50 states. An amendment must be ratified by three-fourths of them. How many states is that?', ['38', '26', '34', '50'],
    ['Find three-fourths of 50: 50 ÷ 4 = 12.5, and 12.5 × 3 = 37.5.', 'There is no half state, so the number must be the next whole number.', '38 states must ratify an amendment.', 'Just 13 states can stop an amendment, so a change needs support in every part of the country.']),
  mc(329, '3.5', 'Why did the writers of the Constitution make it hard to amend?', ['So that it changes only when a large majority across the country agrees', 'So that no change could ever be made to it', 'So that the president could change it alone', 'So that each state could write and keep a version of its own'],
    ['A simple majority can shift from one election to the next.', 'The writers asked for two-thirds and then three-fourths.', 'The Constitution changes only when a large majority across the country agrees.', 'A formal process keeps the highest law steady, while still letting each generation fix real problems.']),
  mc(330, '3.5', 'Was the made-up amendment added to the Constitution?', ['No, because too few states ratified it.', 'No, because the Senate vote was too low.', 'Yes, because both houses of Congress passed it.', 'Yes, because most of the states ratified it.'],
    ['Check each stage against the rule.', 'Both houses passed it by more than two-thirds. Ratifying needs 38 states.', 'Only 30 states ratified it, so it was not added.', 'More than half of the states is not enough. The rule is three-fourths.'],
    { fig: tbl(['Stage', 'Result'], [['House of Representatives', '300 yes, 135 no (more than two-thirds)'], ['Senate', '70 yes, 30 no (more than two-thirds)'], ['States that ratified', '30 of 50']], 'A Made-Up Amendment') }),
  mc(331, '3.5', 'The Constitution gives a second way to propose amendments: a national convention called at the request of two-thirds of the state legislatures. What is true of this method?', ['It has never been used to propose an amendment.', 'It is the way most amendments were proposed.', 'It lets the president write amendments.', 'It was removed from the Constitution.'],
    ['All 27 amendments began in the same way.', 'Each one was proposed by two-thirds of both houses of Congress.', 'The convention method has never been used to propose an amendment.', 'The method is still in Article V, and the states could use it.']),
  mc(332, '3.5', 'In more than 230 years, the Constitution has been amended only 27 times. What does this show?', ['The amendment process is difficult on purpose.', 'Americans have never wanted any changes.', 'Congress may not propose amendments.', 'The states have refused to vote on changes.'],
    ['Thousands of amendments have been suggested in Congress.', 'Only 27 passed both stages.', 'The amendment process is difficult on purpose.', 'A constitution that changed with every election could not protect anyone for long.']),

  /* ---------- 3.7 Legislative branch: national, state and local ---------- */
  mc(333, '3.7', 'Which statement does the chart support?', ['Members of both houses of representatives serve two-year terms.', 'The Florida Senate has more members than the U.S. Senate.', 'Florida senators serve longer terms than U.S. senators.', 'The Florida Legislature has only one house.'],
    ['Read the row for the terms of the two houses of representatives.', 'Both say two years.', 'Members of both houses of representatives serve two-year terms.', 'Short terms keep representatives close to the voters, in Tallahassee and in Washington.'],
    { fig: tbl(['', 'Florida Legislature', 'U.S. Congress'], [['Members of the Senate', '40', '100'], ['Term of a senator', '4 years', '6 years'], ['Members of the House of Representatives', '120', '435'], ['Term of a representative', '2 years', '2 years']], 'Two Legislatures') }),
  mc(334, '3.7', 'Which step completes the diagram?', ['The other house studies, debates and votes on the bill', 'The Florida Supreme Court reviews and rewrites the bill', 'The voters of each county approve the bill', 'The U.S. Congress votes on the bill'],
    ['The Florida Legislature has two houses.', 'A bill that has passed one house has done half of the work.', 'The other house studies, debates and votes on the bill.', 'Both houses must pass the bill in the same words before it goes to the governor.'],
    { fig: flow('How a Bill Becomes a Law in Florida', 'A member files a bill in one house', 'Committees study the bill and vote on it', 'The full house debates and votes', '?', 'The governor signs the bill or vetoes it') }),
  mc(335, '3.7', 'The governor of Florida vetoes a bill. Overriding a veto takes two-thirds of each house. Based on the chart, does the bill become a law?', ['No, because the House vote was less than two-thirds.', 'No, because the Senate vote was less than two-thirds.', 'Yes, because the Senate vote was more than two-thirds.', 'Yes, because most members of each house voted yes.'],
    ['Find two-thirds of each house: 40 × 2 ÷ 3 is about 27, and 120 × 2 ÷ 3 = 80.', 'The Senate has 28 yes votes, which is enough. The House has 75, which is less than 80.', 'The bill does not become a law, because the House vote was less than two-thirds.', 'Both houses must reach two-thirds. A veto is hard to override on purpose.'],
    { fig: tbl(['House', 'Members voting', 'Yes', 'No'], [['Senate', '40', '28', '12'], ['House of Representatives', '120', '75', '45']], 'A Made-Up Vote to Override a Veto') }),
  mc(336, '3.7', 'The Florida Legislature meets in a regular session of 60 days each year. Which bill must it pass every year?', ['The state budget', 'A new state constitution', 'A treaty with another country', 'A declaration of war'],
    ['The state needs money every year for schools, roads and prisons.', 'Only the Legislature can decide how state money is spent.', 'It must pass the state budget every year.', 'Treaties and declarations of war belong to the national government.']),
  mc(337, '3.7', 'Which word completes the chart?', ['Ordinances', 'Treaties', 'Amendments', 'Verdicts'],
    ['The last column names the laws that each body makes.', 'A local law has its own name.', 'Laws made by a county or city commission are called ordinances.', 'An ordinance applies only inside that county or city. It may not conflict with state law.'],
    { fig: tbl(['Level', 'Lawmaking body', 'Its laws are called'], [['National', 'Congress', 'Federal laws'], ['State', 'Florida Legislature', 'Statutes'], ['Local', 'County commission or city commission', '?']], 'Three Levels of Lawmakers') }),
  mc(338, '3.7', 'How is making a city ordinance like making a state law?', ['In both, elected members debate and vote in public.', 'In both, the governor must sign the final text.', 'In both, the bill must pass two separate houses.', 'In both, the voters must approve it at an election.'],
    ['A city commission has one group of members, and no governor signs its laws.', 'Look for what a commission and a legislature share.', 'In both, elected members debate and vote in public.', 'The scale is different, but the idea is the same: laws are made by representatives where the people can watch.']),
  mc(339, '3.7', 'Which lawmakers represent a person from Florida in Washington, D.C.?', ['One U.S. representative and two U.S. senators', 'One state senator and one state representative', 'Five county commissioners', 'The governor and the Cabinet'],
    ['Washington, D.C., is where Congress meets.', 'Each person lives in one congressional district, and each state has two senators.', 'One U.S. representative and two U.S. senators represent a Floridian there.', 'The same person is also represented in Tallahassee by one state senator and one state representative.']),
  mc(340, '3.7', 'A county commission in Florida has five or seven members, elected by the voters. What is its main job?', ['To make laws and set the budget for the county', 'To try people who are accused of crimes', 'To command the Florida National Guard', 'To approve treaties with other counties'],
    ['A commission is the lawmaking body of a county.', 'It votes on ordinances, taxes and spending.', 'Its main job is to make laws and set the budget for the county.', 'Commission meetings are open, and residents may speak at them.']),

  /* ---------- 3.8 Executive branch: national, state and local ---------- */
  mc(341, '3.8', 'What do the two offices in the chart have in common?', ['Each heads the executive branch of a government.', 'Each is chosen by the Supreme Court.', 'Each makes the laws for the whole nation.', 'Each serves for life.'],
    ['Read down both columns.', 'Each signs or vetoes bills and commands military forces.', 'Each heads the executive branch of a government.', 'The governor does for Florida much of what the president does for the nation.'],
    { fig: tbl(['', 'President', 'Governor of Florida'], [['Bills', 'Signs or vetoes bills of Congress', 'Signs or vetoes bills of the Legislature'], ['Military', 'Commander in chief of the U.S. armed forces', 'Commander in chief of the state\'s military forces'], ['Term', '4 years', '4 years']], 'Two Chief Executives') }),
  mc(342, '3.8', 'Florida\'s Cabinet is made up of the attorney general, the chief financial officer and the commissioner of agriculture. How is it different from the president\'s Cabinet?', ['Its members are elected by the voters.', 'Its members are chosen by Congress.', 'Its members serve for life.', 'Its members make the state\'s laws.'],
    ['The president chooses the members of his or her Cabinet, and the Senate confirms them.', 'In Florida, the names of the three Cabinet officers are on the ballot.', 'Florida\'s Cabinet members are elected by the voters.', 'Because they are elected, they answer to the voters and not to the governor.']),
  mc(343, '3.8', 'A hurricane is moving toward Florida. The governor signs an order that declares a state of emergency. What is this kind of action called?', ['An executive order', 'A court order', 'A statute', 'An ordinance'],
    ['Ask who signed the order.', 'The governor heads the executive branch.', 'This is an executive order.', 'An executive order lets a governor or a president act quickly within powers that the law already gives.']),
  mc(344, '3.8', 'The Florida Fish and Wildlife Conservation Commission sets the dates when people may fish for certain kinds of fish. Which function of an executive agency does this show?', ['Making regulations', 'Passing statutes', 'Deciding appeals', 'Ratifying amendments'],
    ['The agency did not pass a law, and it is not a court.', 'It set detailed rules on a subject that it manages.', 'This shows an agency making regulations.', 'Agencies also advise leaders and enforce the laws and regulations in their field.']),
  mc(345, '3.8', 'Which office completes the chart?', ['Mayor', 'Speaker', 'Chief justice', 'Senator'],
    ['The chart lists the chief executive at each level.', 'Ask who leads a city government.', 'A mayor is the chief executive of a city.', 'In many Florida cities, the commission also hires a city manager to run the daily work.'],
    { fig: tbl(['Level', 'Chief executive'], [['National', 'President'], ['State', 'Governor'], ['City', '?']], 'Executives at Three Levels') }),
  mc(346, '3.8', 'A seat on the Florida Supreme Court is empty. The governor chooses a new justice from a list of names given by a nominating commission. Which power is the governor using?', ['The power of appointment', 'The power of the veto', 'The power to pardon', 'The power of judicial review'],
    ['The governor is choosing a person for an office.', 'Choosing someone to fill an office is appointing.', 'The governor is using the power of appointment.', 'The president has a similar power: he or she appoints federal judges, and the Senate must confirm them.']),
  mc(347, '3.8', 'In Florida, the governor and the lieutenant governor are elected together. What is the main duty of the lieutenant governor?', ['To become governor if the governor leaves office', 'To lead the Florida Supreme Court', 'To write the state budget without the Legislature', 'To represent Florida in Congress'],
    ['Think of the vice president of the United States.', 'The lieutenant governor has the same kind of role in the state.', 'The lieutenant governor becomes governor if the governor leaves office.', 'The lieutenant governor also does other work that the governor assigns.']),
  mc(348, '3.8', 'The president can veto a bill passed by Congress. The governor of Florida can veto a bill passed by the Legislature. What can both legislatures do next?', ['Override the veto with a two-thirds vote in each house', 'Ask the courts to sign the bill instead', 'Remove the executive from office at once', 'Send the bill to the voters of one county for approval'],
    ['A veto is a check on lawmakers. Lawmakers have a check in return.', 'It takes more than a simple majority.', 'Both can override the veto with a two-thirds vote in each house.', 'The same check appears at both levels, because Florida\'s government is built on the same principles as the nation\'s.']),

  /* ---------- 3.9 Judicial branch: state and federal ---------- */
  mc(349, '3.9', 'A person loses a civil case in a Florida circuit court and wants a higher court to review it. Based on the chart, which court will most likely hear the appeal?', ['A district court of appeal', 'A county court', 'Another circuit court', 'The U.S. Senate'],
    ['Find the court whose main work is appeals from the trial courts.', 'County and circuit courts hold trials.', 'A district court of appeal will most likely hear the appeal.', 'Most appeals in Florida end there. The Florida Supreme Court hears only certain kinds of cases.'],
    { fig: FLCOURTS }),
  mc(350, '3.9', 'Based on the chart, which court would hold the trial for a traffic ticket?', ['A county court', 'A circuit court', 'A district court of appeal', 'The Florida Supreme Court'],
    ['Find "traffic cases" in the last column.', 'It is in the bottom row.', 'A county court would hold the trial.', 'County courts are sometimes called "the people\'s courts," because most people who go to court go there.'],
    { fig: FLCOURTS }),
  mc(351, '3.9', 'Which kind of court does the box describe?', ['An appellate court', 'A trial court', 'A grand jury', 'A city commission'],
    ['Notice what is missing: witnesses and a jury.', 'The judges are checking the work of an earlier court.', 'This is an appellate court.', 'A trial court finds the facts. An appellate court asks whether the law was applied correctly.'],
    { fig: text('In a Courtroom', 'Three judges sit together. They have read the written arguments, and now they ask the lawyers questions. No witnesses speak, and there is no jury.') }),
  mc(352, '3.9', 'Where do the courts of Florida get their powers?', ['From the Florida Constitution', 'From the U.S. Senate', 'From the county commissions', 'From the Declaration of Independence'],
    ['Federal courts get their powers from Article III of the U.S. Constitution.', 'State courts are set up by the state\'s own highest law.', 'Florida\'s courts get their powers from the Florida Constitution.', 'Article V of the Florida Constitution sets up the state\'s four levels of courts.']),
  mc(353, '3.9', 'How is choosing a trial judge in Florida different from choosing a federal judge?', ['Florida\'s voters elect trial judges.', 'Florida\'s trial judges serve for life.', 'The president appoints Florida\'s trial judges.', 'Florida\'s trial judges are chosen by Congress.'],
    ['Read the two rows of the chart.', 'Federal judges are appointed. Florida\'s circuit and county judges are on the ballot.', 'Florida\'s voters elect trial judges.', 'Each way has a goal. Election makes judges answer to the people, and appointment for life protects them from political pressure.'],
    { fig: tbl(['Judges', 'How they are chosen', 'Term'], [['Federal judges', 'Appointed by the president and confirmed by the Senate', 'For life, during good behavior'], ['Florida circuit and county judges', 'Elected by the voters', 'Six years']], 'Choosing Judges') }),
  mc(354, '3.9', 'The Florida Supreme Court has seven justices. At least how many must agree in order to decide a case?', ['Four', 'Two', 'Three', 'Seven'],
    ['A decision needs a majority, which is more than half.', 'Half of seven is three and a half.', 'At least four justices must agree.', 'An odd number of justices means that a full court cannot be tied.']),
  mc(355, '3.9', 'A judge orders a company to stop dumping waste into a river until a trial can be held. What is this kind of action called?', ['A court order', 'An executive order', 'A veto', 'A statute'],
    ['Ask who gave the order.', 'A judge did, as part of a case.', 'This is a court order.', 'A person or a company that disobeys a court order can be punished by the court.']),
  mc(356, '3.9', 'In a civil case, both sides agree on the facts. The judge decides the case without holding a trial. What is this decision called?', ['A summary judgment', 'A writ of certiorari', 'A grand jury charge', 'A hung jury'],
    ['A trial is for settling what the facts are.', 'If no facts are in dispute, the judge only needs to apply the law.', 'This decision is called a summary judgment.', 'It saves time and money for the court and for both sides.']),

  /* ---------- 3.12 The U.S. and Florida constitutions ---------- */
  mc(357, '3.12', 'What do the opening words of both constitutions show?', ['The power of government comes from the people.', 'The states created the national government.', 'The governor wrote the Florida Constitution.', 'Both documents were written in the same year.'],
    ['Find the first three or four words of each one.', 'Each begins with "We" and "people."', 'Both show that the power of government comes from the people.', 'This principle is called popular sovereignty.'],
    { fig: tbl(['U.S. Constitution', 'Florida Constitution'], [['"We the People of the United States ... do ordain and establish this Constitution ..."', '"We, the people of the State of Florida ... do ordain and establish this constitution."']], 'Two Preambles') }),
  mc(358, '3.12', 'Based on the chart, where does the Florida Constitution list the rights of the people?', ['In Article I, the Declaration of Rights', 'In the first ten of its amendments', 'In the Preamble', 'In the last article'],
    ['Find the row "List of rights."', 'Read the column for Florida.', 'Florida lists rights in Article I, the Declaration of Rights.', 'The U.S. Constitution added its list afterward, as amendments. Florida put its list first.'],
    { fig: tbl(['Part', 'U.S. Constitution', 'Florida Constitution'], [['Preamble', 'Yes', 'Yes'], ['Articles', '7', '12'], ['List of rights', 'The Bill of Rights (first ten amendments)', 'The Declaration of Rights (Article I)'], ['Can be amended', 'Yes', 'Yes']], 'Two Constitutions') }),
  mc(359, '3.12', 'Based on the chart, what is the main difference in how the two constitutions are amended?', ['Florida\'s voters approve changes directly.', 'Only the U.S. Constitution can be changed.', 'The president approves changes to both.', 'Florida\'s constitution needs no vote at all.'],
    ['Read the row "Who approves it."', 'For the nation, the states approve. For Florida, the voters do.', 'Florida\'s voters approve changes directly.', 'Florida\'s citizens can even propose a change themselves, by collecting signatures on a petition.'],
    { fig: AMENDFL }),
  mc(360, '3.12', 'A proposed amendment to the Florida Constitution gets "yes" from 57 percent of the voters. Based on the chart, what happens?', ['It fails, because it needed at least 60 percent.', 'It passes, because more than half voted yes.', 'It goes to Congress for a final vote.', 'It goes to the other states to be ratified.'],
    ['Find the share of voters that Florida requires.', 'At least 60 percent.', '57 is less than 60, so the amendment fails.', 'A simple majority is not enough. The higher bar keeps the constitution from changing with every close election.'],
    { fig: AMENDFL }),
  mc(361, '3.12', 'A made-up Florida law conflicts with the U.S. Constitution. According to the excerpt, which one must the courts follow?', ['The U.S. Constitution', 'The Florida law', 'Whichever is newer', 'Whichever the governor prefers'],
    ['Find the three words that describe the Constitution\'s rank.', '"Supreme Law of the Land."', 'The courts must follow the U.S. Constitution.', 'The Florida Constitution is the highest law of the state, but it too must agree with the U.S. Constitution.'],
    { fig: text('U.S. Constitution, Article VI', '"This Constitution, and the Laws of the United States which shall be made in Pursuance thereof ... shall be the supreme Law of the Land ..."') }),
  mc(362, '3.12', 'Which is a purpose of both the U.S. Constitution and the Florida Constitution?', ['To set up a government and limit its power', 'To list the winners of past elections', 'To set the price of goods in stores', 'To name the members of the armed forces'],
    ['A constitution is a plan for government.', 'It says who has power, how far the power goes and which rights are protected.', 'Both set up a government and limit its power.', 'Both also protect the rights of individuals.']),
  mc(363, '3.12', 'Which feature of the U.S. Constitution matches this sentence from the Florida Constitution?', ['Three branches, set up in Articles I, II and III', 'Two senators for each state', 'A president chosen by electors', 'A census of the people taken every ten years'],
    ['The sentence divides the powers of government three ways.', 'The U.S. Constitution does the same in its first three articles.', 'The matching feature is the three branches, set up in Articles I, II and III.', 'Both constitutions rest on the separation of powers.'],
    { fig: text('Florida Constitution, Article II, Section 3', '"The powers of the state government shall be divided into legislative, executive and judicial branches."') }),
  mc(364, '3.12', 'Citizens of Florida can propose an amendment to the state constitution by collecting enough signatures on a petition. What does this show?', ['Florida gives citizens a direct part in changing their constitution.', 'Florida lets only lawyers propose amendments.', 'The U.S. Constitution is amended by a petition of the citizens.', 'Petitions replace elections in Florida.'],
    ['The U.S. Constitution has no way for citizens to propose a change directly.', 'Florida\'s constitution does.', 'Florida gives citizens a direct part in changing their constitution.', 'After the signatures are checked, the proposal goes on the ballot, and the voters decide.']),
  mc(365, '3.12', 'Every twenty years, a commission of 37 members reviews the Florida Constitution and may put proposed changes on the ballot. What does this show about the Florida Constitution?', ['It has a regular review built in.', 'It can never be changed.', 'It is rewritten by Congress.', 'It is older than the U.S. Constitution.'],
    ['The U.S. Constitution has no scheduled review.', 'Florida plans one every twenty years.', 'The Florida Constitution has a regular review built in.', 'Even then, the commission can only propose. The voters make the final choice.']),

  /* ---------- 3.13 Obligations and services of each level ---------- */
  mc(366, '3.13', 'Which services are provided by the national government?', ['Printing money and running the armed forces', 'Collecting trash and running city buses', 'Issuing driver licenses and state park passes', 'Running county libraries and local fire stations'],
    ['Look for services that must be the same across the whole country.', 'One kind of money and one military serve all fifty states.', 'The national government prints money and runs the armed forces.', 'Trash, buses, libraries and fire stations are local. Driver licenses and state parks belong to the state.']),
  mc(367, '3.13', 'Which service does a county sheriff provide in Florida?', ['Law enforcement in the county', 'Mail delivery to homes', 'Passports for travel', 'Rules for interstate trade'],
    ['A sheriff is elected by the voters of a county.', 'The sheriff\'s deputies patrol and keep order.', 'A county sheriff provides law enforcement in the county.', 'Mail, passports and interstate trade belong to the national government.']),
  mc(368, '3.13', 'In Florida, each county is a school district, and its voters elect a school board. Which level of government runs the public schools day to day?', ['Local government', 'National government', 'The United Nations', 'The U.S. Supreme Court'],
    ['Ask who hires teachers and sets bus routes.', 'The school district does, under its elected board.', 'Local government runs the public schools day to day.', 'The state sets standards and pays part of the cost. The national government adds some money for certain programs.']),
  mc(369, '3.13', 'What does the chart show?', ['All three levels of government have duties after a disaster.', 'Only the national government helps after a disaster.', 'Cities have no part in disaster work.', 'The state must wait for the United Nations.'],
    ['Read the chart row by row.', 'The city, the state and the nation each do something different.', 'All three levels of government have duties after a disaster.', 'The work is divided by size: the city handles its streets, the state sends help across counties, and the nation brings money and supplies.'],
    { fig: tbl(['Level', 'What it does'], [['City', 'Clears fallen trees from city streets'], ['State', 'The governor sends the Florida National Guard'], ['National', 'A federal agency sends supplies and money for rebuilding']], 'After a Hurricane') }),
  mc(370, '3.13', 'Which service completes the middle column?', ['Law enforcement', 'Printing money', 'Delivering mail', 'Signing treaties'],
    ['The middle column is for services that both the state and local governments provide.', 'Florida has state troopers, and cities have police officers.', 'Law enforcement completes the middle column.', 'Printing money, delivering mail and signing treaties are jobs of the national government.'],
    { fig: tbl(['State of Florida', 'Both', 'Local governments'], [['State parks', '?', 'Libraries'], ['State highways', 'Collecting taxes', 'Fire protection'], ['Licenses for teachers', 'Courts', 'Trash pickup']], 'Who Provides the Service?') }),
  mc(371, '3.13', 'Which duty do the national, state and local governments all share?', ['Protecting the rights and safety of the people', 'Making treaties with the leaders of other nations', 'Coining money', 'Admitting new states'],
    ['Three of the choices belong to the national government alone.', 'One is the basic reason that any government exists.', 'All three levels share the duty of protecting the rights and safety of the people.', 'The Declaration of Independence says that governments are created "to secure these rights."']),
  mc(372, '3.13', 'A family wants to know who is responsible for each problem. Which problem belongs to the state government?', ['A long wait to renew a driver license', 'A missing stop sign on a city street', 'A late passport from the passport office', 'A closed branch of the county library'],
    ['Match each service to the level that provides it.', 'Stop signs on city streets are local, passports are national, and county libraries are local.', 'Driver licenses come from the state, so the long wait belongs to the state government.', 'Knowing who provides a service tells a citizen whom to call and whom to hold responsible at election time.'])
);

/* ---------- Questions shared with other banks (multiple choice only), under Florida's benchmarks ---------- */
const swap = (...pairs) => it => { const f = s => pairs.reduce((t, [a, b]) => t.split(a).join(b), s); return { stem: f(it.stem), choices: it.choices.map(f), why: f(it.why) }; };
share('V8', 1000, { '1.1': [12, 13, 14, 17], '1.4': [19, 20], '1.3': [22, 188, 172], '1.5': [37, 43], '1.6': [39, 40], '1.7': [41], '1.8': [48], '1.10': [46, 191],
  '2.1': [118, 196, 120], '2.2': [122, 197], '2.3': [50, 170], '2.4': [126], '2.6': [75, 78, 195], '3.14': [71, 72, 73, 194], '2.8': [125, 127, 173, 175], '2.9': [178, 179, 183, 184, 208, 180],
  '3.3': [63, 64, 67, 70, 144, 193], '3.4': [91, 92, 206], '3.9': [153, 154, 155, 200, 201, 204], '3.11': [152, 158], '3.13': [205, 103], '3.6': [145] }, {
  118: swap(['Boston', 'Tampa']), 196: swap(['Worcester', 'Orlando'], ['Massachusetts', 'Florida']), 50: swap(['the State House', 'the state capitol']),
  103: swap(['After a snowstorm, trucks', 'After a hurricane, crews'], ['plow the streets', 'clear fallen trees from the streets'], ['a town\'s', 'a city\'s'], ['of the town', 'of the city'], ['the town itself', 'the city itself'], ['The drivers of the plow trucks', 'The workers who clear the streets'])
});
share('HV7', 2000, { '1.2': [1, 59], '1.8': [3], '1.11': [13], '3.12': [12], '3.10': [6, 56], '3.5': [9], '3.7': [18, 19, 20], '3.8': [22], '3.3': [23], '3.9': [54, 55], '2.5': [58], '2.3': [60, 74], '3.11': [64],
  '2.1': [65, 67, 68, 69], '2.2': [81, 80, 79], '2.8': [76, 84], '2.9': [82, 100, 101], '2.6': [83, 87, 99], '3.14': [89], '3.15': [107, 109, 118] }, {
  6: swap(['Step 1: Common law grows', 'Step 1: This kind of law grows'], ['is a precedent.', 'is a precedent. Law that is built this way is common law.']),
  55: swap(['Virginian', 'Floridian'], ['General district court of a county', 'County court of a Florida county'], ['Court of Appeals of Virginia', 'A Florida district court of appeal']),
  99: swap(['In Virginia, voters do not register by party, so any registered voter may vote in one party\'s primary.', 'Florida uses a closed primary: only voters who are registered with a party may vote in that party\'s primary.'])
});
share('HD7', 3000, { '3.1': [60], '1.8': [62], '1.11': [64], '2.4': [66, 80], '1.6': [72], '1.9': [73], '2.5': [77], '2.3': [84], '2.10': [85], '2.8': [86], '4.1': [58], '3.15': [95, 112] }, {
  77: swap(['People would have to pay a sales tax in Delaware.', 'The state would have to close its public parks.'])
});
share('H7', 4000, { '3.1': [192, 193, 198, 201], '3.15': [78, 145], '4.3': [181, 87], '4.2': [202, 211, 213] });
share('H8', 5000, { '3.15': [216], '1.10': [42] });
share('HM8', 5500, { '1.7': [150], '1.10': [180] });
share('HN8', 6000, { '1.7': [130] });
share('HG8', 6500, { '3.11': [124, 169] }, { 124: swap([', including Georgia', '']), 169: swap(['Georgia\'s leaders resisted it for years.', 'Leaders in several states resisted it for years.']) });
share('HL8', 7500, { '4.3': [222], '4.2': [228] });

/* ---------- Topics ---------- */
const T = (id, name, codes) => ({ id, name, codes: codes.split(' ').map(c => 'SS.7.CG.' + c) });
window.OWL_TOPICS.HF7 = [
  T('roots', 'Greek, Roman, Judeo-Christian and Enlightenment ideas', '1.1 1.2 1.4'), T('documents', 'From Magna Carta to Common Sense', '1.3'), T('independence', 'British rule and the Declaration of Independence', '1.5 1.6'),
  T('framing', 'From the Articles of Confederation to the Constitution', '1.7 1.8 1.10'), T('rulelaw', 'Limited government, the rule of law and kinds of law', '1.9 1.11 3.10'),
  T('citizen', 'Citizenship, obligations and responsibilities', '2.1 2.2'), T('rights', 'The Bill of Rights and later amendments', '2.3 3.6'), T('limits', 'Protecting rights and limiting them', '2.4'),
  T('courts', 'Trials, juries and landmark cases', '2.5 3.11'), T('elections', 'Elections, parties and the Electoral College', '2.6 2.7 3.14'), T('media', 'Media, interest groups and public opinion', '2.8 2.9'),
  T('local', 'Public services and solving local problems', '2.10 3.13'), T('economy', 'Free markets and other economic systems', '3.15'), T('world', 'Foreign policy and world affairs', '4.1 4.2 4.3'), T('sept11', 'September 11, 2001, and its lessons for citizens', '4.4'),
  T('forms', 'Forms and systems of government', '3.1 3.2'), T('branches', 'Three branches, federalism and amendments', '3.3 3.4 3.5'), T('florida', 'Lawmakers, executives and courts in Florida and the nation', '3.7 3.8 3.9'),
  T('flconst', 'The Florida Constitution and the U.S. Constitution', '3.12')
];
// Level 3 (high complexity): questions that ask for a judgment from a source, a link between a source and something the
// student must already know, a comparison of two systems or a worked rule.
N.levels([4, 17, 22, 29, 33, 104, 126, 138, 153, 206, 213, 229, 237, 258, 330, 335, 359, 360,
  14, 16, 24, 27, 28, 36, 43, 47, 57, 116, 117, 118, 141, 146, 148, 210, 215, 224, 225, 232, 247, 254, 306, 322, 341, 353, 357, 363]);
}
