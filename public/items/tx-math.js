/* Texas-only math: personal financial literacy (TEKS 3.9, 4.10, 5.10, 6.14, 7.13, 8.12), which STAAR tests in
   reporting category 4 and Florida B.E.S.T. / Common Core do not. Seeded templates; every number is computed.
   Explanations are numbered teacher steps (lines joined by \n) with a "Why" line. Original Owlmark items. */
{
const { add, ri, pick, pickN, N, $, $2, NAMES } = window.OWL_STATE.lib;
const T = (g, id, code, diff, n, fn) => add('TX-' + g, { id, cat: 'data', code, std: 'TEKS', diff }, n, fn);
const nm = () => pick(NAMES);

/* ---------- Grade 3 (TEKS 3.9) ---------- */
// 3.9A Earning income: skills and work earn money.
T(3, 'earn', '3.9(A)', 1, 8, () => { const who = nm(), job = pick([['walks dogs', 'dog'], ['washes cars', 'car'], ['rakes leaves', 'yard'], ['waters plants', 'garden']]), pay = ri(3, 8), k = ri(2, 6);
  return { s: `${who} ${job[0]} for neighbors and earns ${$(pay)} for each ${job[1]}. This week ${who} did ${k} jobs. How much money did ${who} earn?`, a: pay * k, f: $, d: [pay + k, pay * (k - 1), pay * (k + 1)],
    w: `Each job pays ${$(pay)}, and there were ${k} jobs.\nCount by ${pay}s ${k} times: ${Array.from({ length: k }, (_, i) => pay * (i + 1)).join(', ')}.\nSo ${k} × ${$(pay)} = ${$(pay * k)}.\nWhy multiply? Every job pays the same amount, so we add equal groups.` }; });
T(3, 'skill', '3.9(A)', 2, 6, () => { const who = nm(), sk = pick(['learned to bake bread', 'practiced fixing bike tires', 'learned to sew', 'took a class on caring for pets']);
  return { s: `${who} ${sk}. Now neighbors pay ${who} to do it for them. What helped ${who} earn money?`, a: 'The skills ' + who + ' learned', d: ['Luck', 'Asking for an allowance', 'Spending money at the store'],
    w: `People pay for work that someone knows how to do well.\n${who} ${sk}, so ${who} has a new skill.\nThat skill is something others will pay for.\nWhy does this matter? Learning skills (people call this human capital) helps people earn income.` }; });
// 3.9B Scarcity and cost.
T(3, 'scarce', '3.9(B)', 2, 6, () => { const x = pick([['strawberries', 'in winter, when few farms can grow them'], ['a popular toy', 'when the store only has a few left'], ['bottled water', 'after a storm, when stores run low'], ['concert tickets', 'when there are only a few seats left']]);
  return { s: `Many people want ${x[0]}, but there are not very many ${x[1]}. What usually happens to the price?`, a: 'The price goes up.', d: ['The price goes down.', 'The price stays the same.', 'The item becomes free.'],
    w: `Think about how many people want it: many.\nThink about how many there are: only a few.\nWhen lots of people want something that is hard to get, sellers can ask more for it.\nWhy? When something is scarce (there is not much of it), it usually costs more.` }; });
// 3.9C Planned and unplanned spending.
T(3, 'plan', '3.9(C)', 2, 8, () => { const who = nm(), have = ri(4, 9) * 5, plan = ri(3, 12), un = ri(2, 9);
  return { s: `${who} had ${$(have)}. ${who} planned to buy a book for ${$(plan)}, then also bought a snack that was not planned for ${$(un)}. How much money does ${who} have left?`, entry: true, a: have - plan - un, u: 'dollars',
    w: `Start with what ${who} had: ${$(have)}.\nTake away the planned book: ${have} − ${plan} = ${have - plan}.\nTake away the unplanned snack: ${have - plan} − ${un} = ${have - plan - un}.\n${who} has ${$(have - plan - un)} left.\nWhy does it matter? Unplanned spending leaves less money for other things ${who} may need later.` }; });
// 3.9D Credit: borrowing has to be paid back.
T(3, 'credit', '3.9(D)', 2, 8, () => { const who = nm(), per = ri(2, 5), wk = ri(3, 6), owe = per * wk;
  return { s: `${who} wants a ${$(owe)} game but has no money. ${who}'s aunt lends ${who} the money. ${who} pays her back ${$(per)} each week. How many weeks will it take to pay it all back?`, entry: true, a: wk, u: 'weeks',
    w: `${who} owes ${$(owe)}.\nEach week ${who} pays ${$(per)}.\nCount by ${per}s until you reach ${owe}: ${Array.from({ length: wk }, (_, i) => per * (i + 1)).join(', ')}. That is ${wk} counts.\nSo it takes ${wk} weeks.\nWhy? Borrowing money is called credit. The borrower must pay back all of it.` }; });
T(3, 'credit2', '3.9(D)', 1, 4, () => ({ s: pick(['What does it mean to use credit?', 'Which sentence about borrowing money is true?']), a: 'You borrow money now and must pay it back later.', d: ['You get money you never have to pay back.', 'You give money to help other people.', 'You put money in a piggy bank to save it.'],
  w: `Credit means borrowing.\nWhen you borrow, someone lets you use their money now.\nYou promise to pay it all back later.\nWhy? People use credit when they want or need something that costs more than they can pay right now.` }));
// 3.9E Reasons to save.
T(3, 'save', '3.9(E)', 1, 6, () => { const who = nm(), goal = ri(4, 9) * 5, per = pick([5, 10]);
  return ri(0, 1) ? { s: `${who} wants a bike helmet that costs ${$(goal)}. ${who} saves ${$(per)} each week. How many weeks until ${who} can buy it?`, entry: true, a: goal / per, u: 'weeks',
    w: `The helmet costs ${$(goal)}.\n${who} saves ${$(per)} a week.\nCount by ${per}s to ${goal}: ${Array.from({ length: goal / per }, (_, i) => per * (i + 1)).join(', ')}.\nThat is ${goal / per} weeks.\nWhy save? Saving a little each week lets you buy something that costs more than you have today.` }
    : { s: 'Which is a good reason to save money?', a: pick(['To buy something big later', 'To have money for an emergency']), d: ['To spend it all today', 'To make prices go down', 'So you never have to pay a bill'],
    w: `Saving means keeping money to use later.\nPeople save for big things that cost a lot, and for surprises like a broken bike.\nSpending it all today is the opposite of saving.\nWhy? Saved money is ready when you need it.` }; });
// 3.9F Income, spending, saving, credit, giving.
T(3, 'kinds', '3.9(F)', 2, 8, () => { const x = pick([['puts $5 in a piggy bank for later', 'saving'], ['gives $3 to a food bank', 'giving (charity)'], ['buys a $4 sticker book', 'spending'], ['borrows $6 from a friend', 'credit (borrowing)'], ['earns $10 for mowing a lawn', 'income (earning)']]), who = nm();
  const all = ['saving', 'giving (charity)', 'spending', 'credit (borrowing)', 'income (earning)'];
  return { s: `${who} ${x[0]}. Which word best describes this money choice?`, a: x[1], d: all.filter(y => y !== x[1]),
    w: `Read what ${who} does with the money: ${who} ${x[0]}.\nMatch it to a money word: earning is getting paid, spending is buying, saving is keeping for later, giving is sharing with others, credit is borrowing.\nThis one is ${x[1]}.\nWhy learn these words? Every money choice fits one of them, and good choices balance them.` }; });

/* ---------- Grade 4 (TEKS 4.10) ---------- */
// 4.10A Fixed and variable expenses.
T(4, 'fixed', '4.10(A)', 2, 8, () => { const fx = ['rent', 'a monthly phone plan', 'a car payment', 'monthly internet', 'music lessons that cost the same each month'], vr = ['groceries', 'gas for the car', 'the electric bill', 'eating at restaurants', 'birthday gifts'];
  const want = ri(0, 1) ? 'fixed' : 'variable', a = pick(want === 'fixed' ? fx : vr), d = pickN(want === 'fixed' ? vr : fx, 3);
  return { s: `Which is a ${want} expense for a family?`, a: a[0].toUpperCase() + a.slice(1), d: d.map(x => x[0].toUpperCase() + x.slice(1)),
    w: `A fixed expense costs the same amount every time, like rent.\nA variable expense changes from month to month, like groceries.\n${a[0].toUpperCase() + a.slice(1)} is ${want === 'fixed' ? 'the same each time' : 'different each month'}, so it is a ${want} expense.\nWhy does it matter? Fixed expenses are easy to plan for; variable ones need a little extra room in the budget.` }; });
// 4.10B Profit = income − expenses.
T(4, 'profit', '4.10(B)', 2, 10, () => { const who = nm(), what = pick(['cups of lemonade', 'bags of cookies', 'bracelets', 'small plants']), price = ri(2, 4), sold = ri(15, 40), cost = ri(10, 30), inc = price * sold;
  return { s: `${who} sold ${sold} ${what} for ${$(price)} each. ${who} spent ${$(cost)} on supplies. What was ${who}'s profit?`, entry: true, a: inc - cost, u: 'dollars',
    w: `Find the income first: ${sold} × ${$(price)} = ${$(inc)}.\nThe expenses were ${$(cost)}.\nProfit = income − expenses = ${inc} − ${cost} = ${inc - cost}.\nThe profit is ${$(inc - cost)}.\nWhy subtract? Profit is the money left after you pay back what it cost to make the things you sold.` }; });
// 4.10C Saving options.
T(4, 'bank', '4.10(C)', 2, 6, () => ({ s: pick(['Which is an advantage of keeping savings in a bank savings account instead of a piggy bank?', 'Why might a family choose a savings account at a bank instead of keeping cash at home?']), a: 'The bank keeps it safe and pays a little interest.', d: ['The money can never be taken out.', 'The bank charges you to look at it.', 'The money is easier to lose.'],
  w: `A piggy bank is easy to reach, but cash can get lost or taken, and it never grows.\nA bank savings account keeps money safe.\nBanks also pay interest, a small amount added to your savings.\nWhy does that matter? Your money grows a little while you save it.` }));
// 4.10D Allocating an allowance: spend, save, share.
T(4, 'allow', '4.10(D)', 2, 10, () => { const who = nm(), al = pick([8, 10, 12, 16, 20]), save = al / 2, share = pick([1, 2]), spend = al - save - share;
  return { s: `${who} gets a ${$(al)} weekly allowance. ${who} saves half and shares ${$(share)} with a charity. ${who} spends the rest. How much does ${who} spend?`, entry: true, a: spend, u: 'dollars',
    w: `Half of ${$(al)} is ${al} ÷ 2 = ${$(save)}. That is saved.\nShare: ${$(share)}.\nAdd what is used up: ${save} + ${share} = ${save + share}.\nSpend = ${al} − ${save + share} = ${spend}.\n${who} spends ${$(spend)}.\nWhy split it? Spending, saving and sharing each get a part, so there is money for now, for later and for others.` }; });
// 4.10E Financial institutions.
T(4, 'inst', '4.10(E)', 1, 6, () => ({ s: pick(['What are two main jobs of a bank?', 'Which sentence tells what a bank or credit union does?']), a: 'Keeps people\'s money safe and lends money', d: ['Makes coins and paper money', 'Sets the prices in stores', 'Gives away money for free'],
  w: `People deposit (put in) money at a bank to keep it safe.\nThe bank lends some of that money to others, who pay it back with interest.\nMaking coins is the job of the U.S. Mint, not a bank.\nWhy learn this? Knowing what banks do helps you choose where to keep your money.` }));

/* ---------- Grade 5 (TEKS 5.10) ---------- */
// 5.10A Types of taxes.
T(5, 'tax', '5.10(A)', 2, 8, () => { const x = pick([['Ana pays 8 cents extra on every dollar of a new jacket at the register.', 'sales tax'], ['Part of Luis\'s pay is taken out to help pay for government services before he gets his check.', 'income tax'], ['The Kims pay the county every year because they own a house.', 'property tax'], ['Money is taken out of each paycheck for Social Security and Medicare.', 'payroll tax']]);
  return { s: `${x[0]} What kind of tax is this?`, a: x[1][0].toUpperCase() + x[1].slice(1), d: ['Sales tax', 'Income tax', 'Property tax', 'Payroll tax'].filter(y => y.toLowerCase() !== x[1]),
    w: `Sales tax is added when you buy something.\nIncome tax is taken from the money you earn.\nProperty tax is paid on land or a house you own.\nPayroll tax pays for Social Security and Medicare.\nThis one is ${x[1]}.\nWhy taxes? They pay for schools, roads, parks and other things we share.` }; });
// 5.10B Gross vs net income.
T(5, 'net', '5.10(B)', 2, 10, () => { const who = nm(), gross = ri(12, 40) * 50, tax = ri(10, 25) * 10, ben = ri(4, 12) * 10;
  return { s: `${who}'s gross income (pay before anything is taken out) is ${$(gross)} a month. ${$(tax)} is taken out for taxes and ${$(ben)} for health insurance. What is ${who}'s net income?`, entry: true, a: gross - tax - ben, u: 'dollars',
    w: `Gross income is all the pay: ${$(gross)}.\nAdd what is taken out: ${tax} + ${ben} = ${tax + ben}.\nNet income = gross − amounts taken out = ${gross} − ${tax + ben} = ${gross - tax - ben}.\nNet income is ${$(gross - tax - ben)}.\nWhy? Net income is the money you actually get to use, so it is what a budget is built on.` }; });
// 5.10C Methods of payment.
T(5, 'pay', '5.10(C)', 2, 8, () => { const x = pick([['takes money right out of your bank account when you swipe it', 'Debit card'], ['lets you borrow money now and pay the bank back later', 'Credit card'], ['is a paper form that tells your bank to pay someone', 'Check'], ['sends money from your account using a phone app or website', 'Electronic payment']]);
  return { s: `Which way of paying ${x[0]}?`, a: x[1], d: ['Debit card', 'Credit card', 'Check', 'Electronic payment', 'Cash'].filter(y => y !== x[1]),
    w: `Debit card: money comes straight out of your account.\nCredit card: you borrow and pay back later.\nCheck: a paper note telling your bank to pay.\nElectronic payment: money moved by an app or website.\nSo the answer is ${x[1].toLowerCase()}.\nWhy? Each method moves money differently, and credit costs extra if you do not pay it back on time.` }; });
// 5.10D Financial records.
T(5, 'records', '5.10(D)', 1, 4, () => ({ s: 'Why should a family keep records of the money they earn and spend?', a: 'To know where their money goes and plan better', d: ['So they never have to pay taxes', 'To make their money grow faster by itself', 'Because banks will not let them spend otherwise'],
  w: `A financial record is a list of money in and money out.\nLooking at it shows what you spend the most on.\nThen you can plan to save more or spend less.\nWhy? You cannot make a good plan if you do not know where the money went.` }));
// 5.10E-F Balanced budget.
T(5, 'budget', '5.10(F)', 3, 10, () => { const inc = ri(25, 45) * 100, rent = ri(9, 14) * 100, food = ri(5, 9) * 100, car = ri(3, 6) * 100, oth = ri(5, 12) * 100, sp = rent + food + car + oth;
  if (sp === inc) return null; const over = sp > inc;
  return { s: `A family earns ${$(inc)} a month. They spend ${$(rent)} on rent, ${$(food)} on food, ${$(car)} on the car and ${$(oth)} on other things. ${over ? 'How much must they cut from their spending to balance the budget?' : 'How much money is left over each month?'}`, entry: true, a: Math.abs(inc - sp), u: 'dollars',
    w: `Add the spending: ${rent} + ${food} + ${car} + ${oth} = ${sp}.\nCompare with income: ${inc}.\n${over ? `Spending is more than income, so subtract: ${sp} − ${inc} = ${sp - inc}.\nThey must cut ${$(sp - inc)}.` : `Subtract: ${inc} − ${sp} = ${inc - sp}.\nThey have ${$(inc - sp)} left over to save.`}\nWhy? A balanced budget spends no more than the money that comes in.` }; });

/* ---------- Grade 6 (TEKS 6.14) ---------- */
T(6, 'accts', '6.14(A)', 1, 6, () => { const x = pick([['Which account is mostly used to pay bills and buy things, often with checks or a debit card?', 'Checking account'], ['Which account is mostly used to keep money for later and usually earns more interest?', 'Savings account']]);
  return { s: x[0], a: x[1], d: [x[1] === 'Checking account' ? 'Savings account' : 'Checking account', 'Credit report', 'Loan'],
    w: `A checking account is for everyday spending: checks, debit cards, paying bills.\nA savings account is for money you keep for later, and it usually pays more interest.\nSo the answer is the ${x[1].toLowerCase()}.\nWhy have both? Spending money and saving money are easier to keep track of when they are apart.` }; });
T(6, 'debit', '6.14(B)', 2, 6, () => ({ s: 'How is paying with a credit card different from paying with a debit card?', a: 'A credit card borrows money that must be paid back, sometimes with interest.', d: ['A credit card takes money straight from your checking account.', 'A debit card always charges interest.', 'There is no difference.'],
  w: `A debit card uses money you already have in your checking account.\nA credit card uses money the bank lends you.\nIf you do not pay the credit card bill in full, the bank charges interest.\nWhy care? Borrowing costs extra, so credit should be used carefully.` }));
T(6, 'register', '6.14(C)', 3, 10, () => { const st = ri(200, 600), dep = ri(50, 300), c1 = ri(20, 120), c2 = ri(10, 90), end = st + dep - c1 - c2;
  return { s: `A check register starts with a balance of ${$(st)}. Then: a deposit of ${$(dep)}, a check for ${$(c1)}, and a debit card purchase of ${$(c2)}. What is the new balance?`, entry: true, a: end, u: 'dollars',
    w: `Start: ${$(st)}.\nA deposit adds money: ${st} + ${dep} = ${st + dep}.\nA check takes money out: ${st + dep} − ${c1} = ${st + dep - c1}.\nThe debit purchase takes money out: ${st + dep - c1} − ${c2} = ${end}.\nNew balance: ${$(end)}.\nWhy keep a register? It shows how much you really have so you do not spend money that is not there.` }; });
T(6, 'creditrep', '6.14(D)', 2, 6, () => ({ s: pick(['Why is a good credit history important?', 'How can a credit report affect a person?']), a: 'It can help a person get a loan with a lower interest rate.', d: ['It decides how much tax a person pays.', 'It shows a person\'s grades in school.', 'It lets a person skip paying bills.'],
  w: `A credit report is a record of how a person has borrowed and paid back money.\nLenders look at it before they lend.\nPaying on time builds a good history, so lenders offer lower interest.\nWhy? Lower interest means the loan costs less in total.` }));
T(6, 'college', '6.14(G)', 1, 6, () => ({ s: 'Which way of paying for college does NOT have to be paid back?', a: pick(['A scholarship', 'A grant']), d: ['A student loan', 'A credit card', 'A bank loan'],
  w: `Loans and credit cards are borrowed money; they must be paid back, usually with interest.\nScholarships and grants are gifts of money for school.\nThey do not have to be paid back.\nWhy care? Every scholarship or grant dollar is a dollar you will not owe later.` }));
T(6, 'salary', '6.14(H)', 2, 10, () => { const j1 = pick([['electrician', 58000], ['teacher', 61000], ['nurse', 81000], ['web developer', 78000]]), j2 = pick([['cashier', 29000], ['restaurant cook', 32000], ['child care worker', 30000]]), yrs = pick([5, 10]);
  return { s: `Suppose a ${j1[0]} earns about ${$(j1[1])} a year and a ${j2[0]} earns about ${$(j2[1])} a year. About how much more does the ${j1[0]} earn in ${yrs} years?`, entry: true, a: (j1[1] - j2[1]) * yrs, u: 'dollars',
    w: `Difference for one year: ${N(j1[1])} − ${N(j2[1])} = ${N(j1[1] - j2[1])}.\nMultiply by ${yrs} years: ${N(j1[1] - j2[1])} × ${yrs} = ${N((j1[1] - j2[1]) * yrs)}.\nAbout ${$(((j1[1] - j2[1]) * yrs))} more.\nWhy compare? More training or school for some jobs can lead to much more income over many years.` }; });

/* ---------- Grade 7 (TEKS 7.13) ---------- */
T(7, 'salestax', '7.13(A)', 2, 10, () => { const p = ri(12, 90) + pick([0, .5, .25, .99]), r = pick([6.25, 8.25, 7, 8]), t = Math.round(p * r) / 100;
  return { s: `A jacket costs ${$2(p)}. The sales tax rate is ${r}%. What is the total cost with tax? Round to the nearest cent.`, a: +(p + t).toFixed(2), f: $2, d: [+(p + p * r / 1000).toFixed(2), +(p * r / 100).toFixed(2), +(p + r).toFixed(2)], step: .1,
    w: `Change the percent to a decimal: ${r}% = ${r / 100}.\nFind the tax: ${$2(p)} × ${r / 100} = ${$2(p * r / 100)} → about ${$2(t)}.\nAdd the tax to the price: ${$2(p)} + ${$2(t)} = ${$2(p + t)}.\nWhy add? Sales tax is charged on top of the price.` }; });
T(7, 'inctax', '7.13(A)', 3, 8, () => { const inc = ri(30, 70) * 1000, r = pick([10, 12, 15]), tax = inc * r / 100;
  return { s: `A worker earns ${$(inc)} a year. About ${r}% of it is paid in income tax. How much income tax is that?`, entry: true, a: tax, u: 'dollars',
    w: `${r}% means ${r} out of every 100.\n${r}% = ${r / 100}.\n${N(inc)} × ${r / 100} = ${N(tax)}.\nThe tax is ${$(tax)}.\nWhy? Income tax is a percent of what you earn, so it grows when income grows.` }; });
T(7, 'budget7', '7.13(B)', 2, 10, () => { const inc = ri(30, 60) * 100, pct = pick([10, 15, 20, 25, 30]);
  return { s: `A person's monthly take-home pay is ${$(inc)}. The budget puts ${pct}% toward savings. How much is saved each month?`, entry: true, a: inc * pct / 100, u: 'dollars',
    w: `${pct}% = ${pct / 100}.\n${N(inc)} × ${pct / 100} = ${N(inc * pct / 100)}.\nSaved each month: ${$(inc * pct / 100)}.\nWhy plan savings as a percent? It grows with pay and keeps the budget balanced.` }; });
T(7, 'networth', '7.13(C)', 2, 10, () => { const a1 = ri(5, 30) * 1000, a2 = ri(2, 12) * 1000, a3 = ri(1, 8) * 500, l1 = ri(3, 20) * 1000, l2 = ri(1, 6) * 500, nw = a1 + a2 + a3 - l1 - l2;
  return { s: `A family's assets: car worth ${$(a1)}, savings ${$(a2)}, furniture worth ${$(a3)}. Their liabilities: car loan ${$(l1)}, credit card balance ${$(l2)}. What is their net worth?`, entry: true, a: nw, u: 'dollars',
    w: `Assets are what you own: ${N(a1)} + ${N(a2)} + ${N(a3)} = ${N(a1 + a2 + a3)}.\nLiabilities are what you owe: ${N(l1)} + ${N(l2)} = ${N(l1 + l2)}.\nNet worth = assets − liabilities = ${N(a1 + a2 + a3)} − ${N(l1 + l2)} = ${N(nw)}.\nWhy? Net worth shows what a family would have if everything owned were sold and every debt paid.` }; });
T(7, 'interest7', '7.13(E)', 3, 10, () => { const P = ri(4, 20) * 100, r = pick([2, 3, 4, 5]), y = ri(2, 4), simple = P * r * y / 100, comp = +(P * Math.pow(1 + r / 100, y) - P).toFixed(2), ask = ri(0, 1);
  return ask ? { s: `${$(P)} is saved at ${r}% simple interest per year. How much interest is earned in ${y} years?`, entry: true, a: simple, u: 'dollars',
    w: `Simple interest = principal × rate × time.\n${r}% = ${r / 100}.\n${N(P)} × ${r / 100} × ${y} = ${N(simple)}.\nInterest: ${$(simple)}.\nWhy? With simple interest you earn the same amount every year, only on the first deposit.` }
    : { s: `${$(P)} is saved for ${y} years at ${r}% per year. Which earns more interest, and by about how much?`, a: `Compound interest, by about ${$2(comp - simple)}`, d: [`Simple interest, by about ${$2(comp - simple)}`, 'They earn exactly the same', `Compound interest, by about ${$2(simple)}`],
    w: `Simple: ${N(P)} × ${r / 100} × ${y} = ${$(simple)}.\nCompound: each year's interest is added, then earns interest too. Multiply ${N(P)} by ${1 + r / 100} once for each of the ${y} years, then subtract ${N(P)}: about ${$2(comp)}.\nDifference: ${$2(comp)} − ${$(simple)} ≈ ${$2(comp - simple)}.\nWhy is compound more? You earn interest on your interest.` }; });
T(7, 'deal', '7.13(F)', 2, 8, () => { const p = ri(20, 80), off = pick([10, 20, 25]), cp = pick([4, 5, 6, 8]), A = p * (1 - off / 100), B = p - cp;
  if (Math.abs(A - B) < .01) return null; const best = A < B ? `${off}% off` : `${$(cp)} coupon`;
  return { s: `Shoes cost ${$(p)}. Store A takes ${off}% off. Store B gives a ${$(cp)} coupon on the same price. Which is the better deal?`, a: `The ${best} (${$2(Math.min(A, B))})`, d: [`The ${A < B ? `${$(cp)} coupon` : `${off}% off`} (${$2(Math.max(A, B))})`, 'They cost the same', `The ${best} (${$2(Math.max(A, B))})`],
    w: `Store A: ${off}% of ${p} = ${N(p * off / 100)}; ${p} − ${N(p * off / 100)} = ${$2(A)}.\nStore B: ${p} − ${cp} = ${$2(B)}.\nCompare: ${$2(Math.min(A, B))} is less.\nWhy compare? Percent discounts and coupons sound alike, but only the final price tells you the better deal.` }; });

/* ---------- Grade 8 (TEKS 8.12) ---------- */
T(8, 'loan', '8.12(A)', 3, 10, () => { const price = ri(6, 20) * 100, mo = pick([12, 18, 24]), pay = Math.ceil(price * 1.12 / mo);
  return { s: `A laptop costs ${$(price)} in cash. A store plan lets you pay ${$(pay)} a month for ${mo} months instead. How much more does the plan cost than paying cash?`, entry: true, a: pay * mo - price, u: 'dollars',
    w: `Total on the plan: ${pay} × ${mo} = ${N(pay * mo)}.\nCash price: ${N(price)}.\nExtra cost = ${N(pay * mo)} − ${N(price)} = ${N(pay * mo - price)}.\nWhy? Paying over time is borrowing, and borrowing costs interest and fees.` }; });
T(8, 'compound', '8.12(D)', 3, 10, () => { const P = ri(5, 20) * 100, r = pick([3, 4, 5, 6]), y = pick([2, 3]), A = +(P * Math.pow(1 + r / 100, y)).toFixed(2);
  return { s: `${$(P)} is deposited in an account that earns ${r}% interest compounded once a year. What is the balance after ${y} years? Round to the nearest cent.`, a: A, f: $2, d: [P + P * r * y / 100, +(P * (1 + r / 100)).toFixed(2), +(P * Math.pow(1 + r / 100, y + 1)).toFixed(2)], step: 1,
    w: `Each year the balance is multiplied by 1 + ${r / 100} = ${1 + r / 100}.\n${Array.from({ length: y }, (_, i) => `After year ${i + 1}: ${$2(P * Math.pow(1 + r / 100, i + 1))}`).join('\n')}\nSo the balance is ${$2(A)}.\nWhy not just add ${r}% each year of the first deposit? That is simple interest. Compound interest also earns interest on the interest.` }; });
T(8, 'collegesave', '8.12(G)', 2, 8, () => { const goal = ri(8, 30) * 1000, yrs = pick([4, 5, 6, 8, 10]), mo = yrs * 12, per = Math.ceil(goal / mo);
  return { s: `A family wants to save ${$(goal)} for college in ${yrs} years. Ignoring interest, how much must they save each month? If you do not get a whole number of dollars, round up.`, entry: true, a: per, u: 'dollars',
    w: `Months: ${yrs} × 12 = ${mo}.\n` + (goal % mo ? `Divide: ${N(goal)} ÷ ${mo} ≈ ${(goal / mo).toFixed(2)}.\nRound up so they reach the goal: ${$(per)} a month.\nWhy round up? Rounding down would leave them a little short.` : `Divide: ${N(goal)} ÷ ${mo} = ${N(per)}.\nThis is a whole number, so you do not have to round. They must save ${$(per)} a month.\nWhy divide by the months? They save the same amount in each one.`) }; });
T(8, 'payfor', '8.12(E)', 1, 6, () => ({ s: 'Which plan lowers the amount a student will owe after college?', a: 'Applying for scholarships and grants', d: ['Taking out more student loans', 'Paying tuition with a credit card', 'Skipping payments on a loan'],
  w: `Loans and credit cards are borrowed money that grows with interest.\nScholarships and grants do not have to be paid back.\nSo they lower what the student owes.\nWhy? Every dollar you do not borrow is a dollar plus interest you do not repay.` }));
}
