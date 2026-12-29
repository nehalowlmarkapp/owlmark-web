/* Places the eighth pool (h-pool-eight.js: the United States from the 1700s to the 1960s, and the ancient and medieval world) on the topics of each state's courses (2026-12-29).
   Ids end in o-, like hl8o-0001. /1 picks the second skill of a topic. Holds no questions of its own. Loaded after h-pool-eight.js and h-states8-think.js. */
(() => {
  const go = (key, codePre, P, edits) => window.OWL_SOC_THINK(key, key.toLowerCase() + 'o-', codePre, ({ plan }) => plan(P, edits));
  // United States history
  go('HL8', '8.', { industry: 'k-monopoly', cities: 'k-tenement', jimcrow: 'k-lavoters k-grandfather', west: 'k-gast k-gastother', empire: 'k-hawaii', ww1: 'k-poster', migration: 'k-detroit k-detroitshare', depression: 'k-banks', ww2: 'k-landing k-codetalk k-codewhy',
    home: 'k-higgins', rights1: 'k-batonrouge k-deal', cold: 'k-airlift', space: 'k-sputnik' });
  go('HL7', '7.', { war1812: 'k-warnews k-warproud', removal: 'k-petition', west: 'k-trailfear k-trailstory k-gast k-gastother', industry: 'k-factorybell', uprisings: 'k-quilt', war: 'k-shilohrail k-shilohshock' });
  go('HL6', '6.', { claims: 'k-frenchland' });
  go('HT8', '8.', { french: 'k-frenchland', war1812: 'k-warnews k-warproud', removal: 'k-petition', destiny: 'k-gast k-gastother', trails: 'k-trailfear k-trailstory', industry: 'k-factorybell', slavery: 'k-quilt', battles: 'k-shilohrail k-shilohshock' });
  go('HM8', 'MD.', { french: 'k-frenchland', war1812: 'k-warnews k-warproud', removal: 'k-petition', west: 'k-trailfear k-trailstory k-gast k-gastother', growth: 'k-factorybell', slavery: 'k-quilt', civilwar: 'k-shilohrail k-shilohshock', denied: 'k-lavoters k-grandfather' });
  go('HD8', 'DE.8.', { sources: 'k-gast', historians: 'k-trailstory', jackson: 'k-petition', west: 'k-trailfear k-gastother', immigration: 'k-tenement', economy: 'k-factorybell', sectional: 'k-quilt', civilwar: 'k-shilohrail k-shilohshock', republic: 'k-warnews k-warproud' });
  go('H8', '8.', { republic: 'k-warnews k-warproud', jackson: 'k-petition', west: 'k-trailfear k-trailstory k-gastother', arts: 'k-gast', immigration: 'k-tenement', economy: 'k-factorybell', sectional: 'k-quilt', civilwar: 'k-shilohrail k-shilohshock', enterprise: 'k-monopoly' });
  go('HG8', 'SS8', { roadwar: 'k-quilt', jimcrow: 'k-lavoters k-grandfather', removal: 'k-petition', depression: 'k-poster k-banks', postwar: 'k-airlift k-sputnik', civilrights: 'k-batonrouge k-deal', ww2: 'k-landing' });
  // Courses with United States and world parts
  go('HN8', '', { west: 'k-trailfear k-trailstory k-gast k-gastother', sections: 'k-quilt', civilwar: 'k-shilohrail k-shilohshock', recon: 'k-lavoters k-grandfather', century: 'k-tenement k-monopoly', classical: 'k-romecoin k-romewhy k-eratos', rivers: 'k-writing', routes: 'k-polo', religions: 'k-temple',
    byzantium: 'k-domesday k-threefield', africa: 'k-saltgold k-griotsource', culture: 'k-confucius2', settle: 'k-detroit' });
  go('HK8', '', { religions: 'k-temple', renaissance: 'k-patron', empires: 'k-columbuserr k-magellan k-lostday', west: 'k-trailfear k-trailstory k-petition k-gast k-gastother', inventions: 'k-factorybell', sectional: 'k-quilt', civilwar: 'k-shilohrail k-shilohshock', ancient: 'k-confucius2',
    feudal: 'k-domesday k-threefield k-cathedral', systems: 'k-romecoin k-romewhy', routes: 'k-polo k-poloomit k-saltgold', culture: 'k-griotsource', sources: 'k-writing', republic: 'k-warnews k-warproud', enterprise: 'k-monopoly' });
  // Ancient and medieval world
  go('HT6', '6.', { mesolife: 'k-writing', judaism: 'k-temple', confucius: 'k-confucius2', empire: 'k-romecoin k-romewhy', greeklife: 'k-eratos' });
  go('HT7', '7.', { mongols: 'k-polo k-poloomit', goldsalt: 'k-saltgold', griots: 'k-griotsource', church: 'k-cathedral', feudal: 'k-domesday k-threefield', renaissance: 'k-patron', explorers: 'k-columbuserr k-magellan k-lostday' });
  go('HL5', '5.', { church: 'k-cathedral', feudal: 'k-domesday k-threefield', renaissance: 'k-patron', science: 'k-eratos', explore: 'k-columbuserr k-magellan', africa: 'k-saltgold k-griotsource', skills: 'k-polo' });
  // State history
  go('HV4', 'VS.', { division: 'k-quilt', wars: 'k-poster' });
  go('HV7', 'CE.', { media: 'k-poster', rules: 'k-monopoly', banks: 'k-banks', voting: 'k-lavoters k-grandfather' });
  go('HD7', 'DE.7.', { media: 'k-poster', money: 'k-romecoin', majority: 'k-grandfather' });
  go('HW8', '', { causes: 'k-sputnik', views: 'k-gast k-gastother', sources: 'k-polo k-trailstory', moving: 'k-detroit k-detroitshare', money: 'k-romecoin k-banks', groups: 'k-codetalk', rights: 'k-grandfather', change: 'k-higgins', market: 'k-monopoly' });
})();
