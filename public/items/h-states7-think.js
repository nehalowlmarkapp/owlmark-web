/* Places the sixth pool (h-pool-six.js: United States history, civics, economics, geography) on the topics of each state's grade 7 and 8 courses (2026-12-29).
   Ids end in z-, like hv7z-0001. /1 picks the second skill of a topic. Holds no questions of its own. Loaded after h-pool-six.js and h-states6-think.js. */
(() => {
  const go = (key, codePre, P, edits) => window.OWL_SOC_THINK(key, key.toLowerCase() + 'z-', codePre, ({ plan }) => plan(P, edits));
  // Civics, economics and geography courses
  go('HD7', 'DE.7.', { branches: 'f-veto', levels: 'f-federal', framing: 'f-amendmath', majority: 'f-district', rights: 'f-search f-adams', freedoms: 'f-tinker f-newsjob', elections: 'f-electoral', purpose: 'f-whiskey', media: 'f-revere',
    supply: 'f-breakeven', prices: 'f-realwage f-tariffwho', money: 'f-credit', budget: 'f-deficitdebt f-sunk', systems: 'f-external', trade: 'f-compadv f-exrate', policy: 'f-jobsrate' });
  go('HV7', 'CE.', { principles: 'f-adams', framing: 'f-amendmath f-whiskey', congress: 'f-veto', federal: 'f-federal', courts: 'f-jurysize', dueprocess: 'f-search', rights: 'f-tinker', parties: 'f-district', voting: 'f-electoral', media: 'f-newsjob',
    choices: 'f-sunk f-breakeven', market: 'f-external', world: 'f-compadv f-exrate f-tariffwho', govecon: 'f-jobsrate f-deficitdebt', finance: 'f-credit f-realwage' });
  go('HW8', '', { groups: 'f-truthaccent', culture: 'f-july4', choices: 'f-sunk f-breakeven', money: 'f-credit', measures: 'f-jobsrate f-realwage', systems: 'f-external', taxes: 'f-deficitdebt', trade: 'f-compadv f-exrate f-tariffwho', maps: 'f-scalezoom',
    people: 'f-pyramid', moving: 'f-exodus', places: 'f-twomaps', develop: 'f-canal', causes: 'f-nullify', change: 'f-schools', views: 'f-truth', ideas: 'f-adams', rights: 'f-search f-tinker', equal: 'f-pay', citizen: 'f-jurysize', media: 'f-newsjob f-revere',
    gov: 'f-veto f-federal', debate: 'f-district f-electoral' });
  // United States history courses
  go('HD8', 'DE.8.', { sources: 'f-revere f-truth', research: 'f-kansas', historians: 'f-truthaccent', republic: 'f-whiskey f-whiskeyfair f-monroe', jackson: 'f-nullify', west: 'f-kansas', reform: 'f-july4', inventions: 'f-canal f-canalwho', economy: 'f-lowell',
    sectional: 'f-northsouth', civilwar: 'f-pay f-tenpercent', recon: 'f-schools f-exodus' });
  go('HT8', '8.', { protest: 'f-revere f-adams', presidents: 'f-whiskey f-whiskeyfair', growth: 'f-canal f-canalwho', industry: 'f-lowell', reform: 'f-truth f-truthaccent f-july4', jackson: 'f-nullify', jefferson: 'f-monroe', crisis: 'f-kansas', outbreak: 'f-northsouth',
    freedom: 'f-pay f-tenpercent', freed: 'f-schools f-exodus' });
  go('HM8', 'MD.', { acts: 'f-revere f-adams', presidents: 'f-whiskey f-whiskeyfair', nation: 'f-monroe', growth: 'f-canal f-canalwho f-lowell', jackson: 'f-nullify', reform: 'f-truth f-truthaccent f-july4', disunion: 'f-kansas', civilwar: 'f-northsouth',
    freedom: 'f-pay f-tenpercent', recon: 'f-schools', denied: 'f-exodus' });
  go('HL7', '7.', { presidents: 'f-whiskey f-whiskeyfair', nation: 'f-monroe f-nullify', industry: 'f-canal f-canalwho f-lowell', reform: 'f-truth f-truthaccent f-july4', sections: 'f-kansas', war: 'f-northsouth f-pay f-tenpercent', recon: 'f-schools f-exodus', skills: 'f-revere' });
  go('HL6', '6.', { ideas: 'f-revere f-adams', convention: 'f-amendmath f-whiskey', rights: 'f-search f-tinker', branches: 'f-veto' });
  go('HN8', '', { presidents: 'f-whiskey', parties: 'f-whiskeyfair', regions: 'f-canal f-canalwho f-lowell', reform: 'f-truth f-july4', sections: 'f-kansas', civilwar: 'f-northsouth f-pay f-tenpercent', recon: 'f-schools f-exodus', settle: 'f-twomaps f-pyramid', data: 'f-scalezoom',
    systems: 'f-breakeven f-sunk', trade: 'f-compadv f-exrate f-tariffwho', environment: 'f-external' });
  go('HK8', '', { revolution: 'f-revere f-adams', docs: 'f-july4 f-amendmath', republic: 'f-whiskey f-whiskeyfair f-nullify', movements: 'f-truth f-truthaccent', inventions: 'f-canal f-canalwho', sectional: 'f-kansas', civilwar: 'f-pay f-tenpercent f-schools',
    sections: 'f-northsouth f-lowell', branches: 'f-veto', principles: 'f-federal f-search', voting: 'f-electoral', markets: 'f-breakeven f-external', migration: 'f-exodus', land: 'f-twomaps', maps: 'f-scalezoom' });
  go('H8', '8.', { colonies: 'f-newsjob', revcause: 'f-revere f-adams', republic: 'f-whiskey f-whiskeyfair f-monroe', jackson: 'f-nullify', sectional: 'f-kansas', civilwar: 'f-northsouth f-pay f-tenpercent', recon: 'f-schools f-exodus', reform: 'f-truth f-truthaccent f-july4',
    inventions: 'f-canal f-canalwho', economy: 'f-lowell', constitution: 'f-amendmath f-veto', geo: 'f-twomaps' });
  go('HG8', 'SS8', { revolution: 'f-revere f-adams', growth: 'f-canal', civilwar: 'f-northsouth f-pay f-tenpercent', roadwar: 'f-kansas f-nullify', recon: 'f-schools f-exodus', foundations: 'f-federal f-newsjob', legislature: 'f-district', courts: 'f-jurysize f-search', business: 'f-breakeven f-external', money: 'f-credit f-deficitdebt f-sunk' });
  go('V8', '8.T', { framing: 'f-whiskey', branches: 'f-veto', elections: 'f-electoral f-district', amend: 'f-amendmath f-search', court: 'f-tinker', powers: 'f-federal f-nullify', press: 'f-newsjob f-revere', media: 'f-truth', citizens: 'f-pay f-jurysize' });
  go('HF7', 'SS.7.CG.', { independence: 'f-revere', framing: 'f-whiskey', rulelaw: 'f-adams f-jurysize', rights: 'f-tinker f-search', documents: 'f-amendmath', limits: 'f-july4', elections: 'f-electoral f-district', media: 'f-newsjob', branches: 'f-veto', local: 'f-federal' });
  go('H7', 'SS.7.', { regions: 'f-scalezoom', geodata: 'f-pyramid', resources: 'f-twomaps', systems: 'f-external', markets: 'f-breakeven f-realwage', consumers: 'f-credit f-sunk', goods: 'f-compadv f-exrate f-tariffwho' });
  // The question on the unemployment rate belongs to government and the economy, not to tariffs (ids stay the same).
  for (const it of ((window.OWL_BANK || {}).HD7 || { items: [] }).items) if (it.id === 'hd7z-0021') it.align = { 'FL-BEST': 'DE.7.E2.budget', TEKS: 'DE.7.E2.budget' };
})();
