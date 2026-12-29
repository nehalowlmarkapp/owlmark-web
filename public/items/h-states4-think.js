/* A third round of shared thinking questions for the state social studies courses (2026-12-29): which question from h-pool-four.js goes to which topic of which
   course, first to the topics that had only two or three. Loaded after h-states3-think.js and before _tidy.js. */
(() => {
  const go = (key, codePre, P, edits) => window.OWL_SOC_THINK(key, key.toLowerCase() + 'w-', codePre, ({ plan }) => plan(P, edits));

  // ---------- Grades 3 to 5 ----------
  go('HD4', 'DE.4.', { branches: 'a-branches3', purpose: 'a-taxwhy a-govjob', views: 'a-revside a-moveforce', native: 'a-nativeadapt', sources: 'a-twostories', time: 'a-railchange', rights: 'a-schoolfair', colonies: 'a-colreason' });
  go('HD5', 'DE.5.', { trade: 'a-tradewin', market: 'a-demand', banks: 'a-moneyjob', choices: 'a-scarce', demap: 'a-mapkey', usmap: 'a-latlong', environment: 'a-changeland', places: 'a-rivercity', regions: 'a-climategrow' });
  go('HI5', '5.', { early: 'a-nativeadapt', explore: 'a-explorewhy', thirteen: 'a-colreason', allies: 'a-revside', branches: 'a-branches3', skills: 'a-twostories', latlong: 'a-latlong', usmap: 'a-mapkey', climate: 'a-climategrow', adapt: 'a-changeland', settle: 'a-rivercity', trade: 'a-tradewin a-moneyjob',
    price: 'a-demand', budget: 'a-scarce', virtue: 'a-taxwhy' });
  go('HK5', '', { explore: 'a-explorewhy', settle: 'a-colreason', revcause: 'a-revside', branches: 'a-branches3', newgov: 'a-govjob', taxes: 'a-taxwhy', special: 'a-tradewin', economy: 'a-moneyjob', market: 'a-demand', choices: 'a-scarce', maps: 'a-latlong a-mapkey', regions: 'a-climategrow',
    environment: 'a-changeland', moving: 'a-rivercity a-moveforce', culture: 'a-nativeadapt', sources: 'a-twostories' });
  go('HL3', '3.', { symbols: 'a-symbol', events: 'a-schoolfair', moving: 'a-moveforce', tech: 'a-railchange', proof: 'a-twostories', laws: 'a-govjob', ideas: 'a-branches3', citizen: 'a-taxwhy', market: 'a-tradewin a-demand', choices: 'a-scarce', maps: 'a-mapkey', land: 'a-changeland' });
  go('HN5', '', { explore: 'a-explorewhy', settlers: 'a-colreason', causes: 'a-revside', branches: 'a-branches3', purpose: 'a-govjob', taxes: 'a-taxwhy', world: 'a-tradewin', making: 'a-moneyjob', market: 'a-demand', choices: 'a-scarce', usmap: 'a-latlong', regions: 'a-climategrow', land: 'a-changeland a-rivercity',
    moving: 'a-railchange a-moveforce', nations: 'a-nativeadapt', sources: 'a-twostories' });
  go('HV4', 'VS.', { nativelife: 'a-nativeadapt', colonize: 'a-explorewhy', revpeople: 'a-revside', regions: 'a-climategrow', water: 'a-rivercity', west: 'a-moveforce', growth: 'a-railchange', rights: 'a-schoolfair', economy: 'a-tradewin', jamestown: 'a-colreason' });
  go('HW4', '', { regions: 'a-climategrow', resources: 'a-scarce', money: 'a-moneyjob', trade: 'a-tradewin', people: 'a-rivercity', moving: 'a-moveforce', causes: 'a-railchange', change: 'a-schoolfair', rights: 'a-branches3', citizen: 'a-taxwhy', gov: 'a-govjob', debate: 'a-revside', market: 'a-demand', maps: 'a-latlong a-mapkey',
    environment: 'a-changeland', sources: 'a-twostories', culture: 'a-nativeadapt', views: 'a-explorewhy' });

  // ---------- World history ----------
  go('HL4', '4.', { farming: 'b2-irrigate', egypt: 'b2-egyptgift', silk: 'b2-silkdisease', india: 'b2-caste', greeks: 'b2-greekwars', china: 'b2-confufamily', empire: 'b2-christroads', skills: 'a-twostories' });
  go('HL5', '5.', { renaissance: 'b2-perspective', crises: 'b2-plaguework', church: 'b2-crusadetrade', islam: 'b2-housewisdom', nations: 'b2-elizabeth', contact: 'b2-worldmove', explore: 'a-explorewhy' });
  go('HN8', '', { rivers: 'b2-irrigate b2-egyptgift', religions: 'b2-christroads', routes: 'b2-silkdisease', nomads: 'b2-mongolpost', classical: 'b2-greekwars', byzantium: 'b2-housewisdom', century: 'c2-remote', environment: 'c2-waterwar', regions: 'c2-regionlines', systems: 'c2-mixed', data: 'c2-gdpcap', govtypes: 'c2-turnout', presidents: 'd-1812',
    sections: 'd-cottongin', slavery: 'd-destiny', recon: 'd-reconwhy', west: 'd-removal', reform: 'd-bankwar' });
  go('HT6', '6.', { mesoland: 'b2-irrigate', egyptland: 'b2-egyptgift', israel: 'b2-exodus', christianity: 'b2-christroads', indiafaith: 'b2-caste', confucius: 'b2-confufamily', silk: 'b2-silkdisease', greekwars: 'b2-greekwars' });
  go('HT7', '7.', { mongols: 'b2-mongolpost', scholars: 'b2-housewisdom', plague: 'b2-plaguework', crusades: 'b2-crusadetrade', renaissance: 'b2-perspective', england: 'b2-elizabeth', explorers: 'b2-worldmove', islam: 'b2-silkdisease' });

  // ---------- Civics, geography and United States history, grades 6 to 8 ----------
  go('HD6', 'DE.6.', { borders: 'c2-waterwar', site: 'c2-remote', world: 'c2-regionlines', data: 'c2-gdpcap c2-measure', exchange: 'b2-silkdisease', culture: 'b2-worldmove', water: 'b2-irrigate' });
  go('HD7', 'DE.7.', { framing: 'c2-court', prices: 'c2-priceceil', money: 'c2-moneysupply', systems: 'c2-mixed', participate: 'c2-civicfix', elections: 'c2-turnout', freedoms: 'd-sitin', trade: 'c2-remote' });
  go('HL6', '6.', { ideas: 'z-paine', branches: 'c2-court', rights: 'c2-juv' });
  go('HL7', '7.', { war1812: 'd-1812', removal: 'd-removal d-bankwar', west: 'd-destiny', sections: 'd-cottongin', recon: 'd-reconwhy' });
  go('HL8', '8.', { reform: 'd-immigold', ww1: 'd-homefront1', twenties: 'd-harlem', depression: 'd-newdealview', ww2: 'd-dday', cold: 'd-duckcover', rights1: 'd-sitin', rights2: 'd-title9', space: 'd-space', cities: 'c2-remote' });
  go('HK8', '', { inventions: 'd-cottongin', west: 'd-destiny', movements: 'd-title9', sectional: 'd-removal', republic: 'd-1812 d-bankwar', civilwar: 'd-reconwhy', govtypes: 'c2-court', voting: 'c2-turnout', systems: 'c2-mixed c2-priceceil', markets: 'c2-moneysupply', land: 'c2-regionlines', migration: 'c2-remote', maps: 'c2-measure',
    rivers: 'b2-irrigate b2-egyptgift', ancient: 'b2-greekwars', religions: 'b2-exodus b2-christroads', empires: 'b2-mongolpost', feudal: 'b2-plaguework', renaissance: 'b2-perspective', routes: 'b2-silkdisease', culture: 'b2-worldmove', enterprise: 'c2-civicfix', sources: 'c2-gdpcap' });
  go('HV7', 'CE.', { courts: 'c2-court c2-juv', voting: 'c2-turnout', civic: 'c2-civicfix', local: 'c2-groupthink', market: 'c2-priceceil', systems: 'c2-mixed', banks: 'c2-moneysupply', world: 'c2-gdpcap', rights: 'd-sitin' });
  go('HW8', '', { groups: 'c2-groupthink', money: 'c2-moneysupply', measures: 'c2-gdpcap', places: 'c2-remote', develop: 'c2-measure', systems: 'c2-mixed', market: 'c2-priceceil', maps: 'c2-regionlines', environment: 'c2-waterwar', citizen: 'c2-civicfix', gov: 'c2-court', debate: 'c2-turnout', views: 'd-destiny', choices: 'd-cottongin',
    moving: 'd-immigold', people: 'd-reconwhy', change: 'd-title9', causes: 'd-space', ideas: 'd-newdealview', rights: 'd-sitin', equal: 'd-removal', culture: 'd-harlem', sources: 'd-duckcover' });
  go('HM8', 'MD.', { jackson: 'd-bankwar', removal: 'd-removal', war1812: 'd-1812', slavery: 'd-cottongin', west: 'd-destiny', recon: 'd-reconwhy', immigrants: 'd-immigold', nation: 'c2-court' });
  go('HT8', '8.', { war1812: 'd-1812', jackson: 'd-bankwar', removal: 'd-removal', cotton: 'd-cottongin', destiny: 'd-destiny', recon: 'd-reconwhy', statehood: 'z-railtown' });
  go('HD8', 'DE.8.', { jackson: 'd-bankwar', west: 'd-removal', inventions: 'd-cottongin', sectional: 'd-destiny', recon: 'd-reconwhy', immigration: 'd-immigold', republic: 'd-1812', courts: 'c2-court', historians: 'a-twostories' });
  go('HG8', 'SS8', { juvenile: 'c2-juv', removal: 'd-removal', growth: 'd-cottongin', recon: 'd-reconwhy', depression: 'd-newdealview', modern: 'd-title9', civilrights: 'd-sitin', local: 'c2-civicfix', executive: 'c2-turnout', money: 'c2-moneysupply', water: 'c2-waterwar' });
  go('H7', 'SS.7.', { systems: 'c2-mixed', goods: 'c2-priceceil', regions: 'c2-regionlines', govtypes: 'c2-court', cooperation: 'c2-waterwar', geodata: 'c2-measure c2-gdpcap', religions: 'b2-exodus b2-christroads', rivers: 'b2-egyptgift b2-irrigate', routes: 'b2-silkdisease b2-mongolpost', greecerome: 'b2-greekwars', inventions: 'b2-housewisdom b2-perspective',
    colonies: 'b2-worldmove', consumers: 'c2-moneysupply', citizens: 'c2-civicfix' });
  go('H8', '8.', { jackson: 'd-bankwar d-removal', inventions: 'd-cottongin', west: 'd-destiny', recon: 'd-reconwhy', immigration: 'd-immigold', courts: 'c2-court', republic: 'd-1812' });
  go('V8', '8.T', { court: 'c2-court', elections: 'c2-turnout', participate: 'c2-civicfix d-sitin', amend: 'd-title9 d-reconwhy' });
  go('HF7', 'SS.7.CG.', { courts: 'c2-court c2-juv', elections: 'c2-turnout', local: 'c2-civicfix', economy: 'c2-mixed c2-moneysupply', rights: 'd-sitin' });
})();
