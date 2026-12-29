/* Places the fifth pool (h-pool-five.js) on the topics of each state's course (2026-12-29). Ids end in y-, like hl5y-0001. /1 picks the second skill of a topic.
   Holds no questions of its own. Loaded after h-pool-five.js and h-states5-think.js. */
(() => {
  const go = (key, codePre, P, edits) => window.OWL_SOC_THINK(key, key.toLowerCase() + 'y-', codePre, ({ plan }) => plan(P, edits));
  // Louisiana, grade 4 (ancient world) and grade 5 (medieval world and the Americas)
  go('HL4', '4.', { first: 'e-iceage/1', farming: 'e-lawclue/1', tombs: 'e-rosettahow/2 e-tombbias/0', mounds: 'e-poverty/3 e-povertystone/3', maya: 'e-mayaclues/2 e-mayadouble/2', citystates: 'e-socratesjob/4 e-ostracism/4',
    greeks: 'e-generals/2', empire: 'e-aqueductslope/1 e-aqueductunder/1 e-milan/2', india: 'e-kalinga/2', silk: 'e-silkmiddle/1' });
  go('HL5', '5.', { feudal: 'e-magnafree/1 e-magnatax/1', crises: 'e-plaguesource/1', islam: 'e-scholarchain/2', africa: 'e-musaproud/1 e-musasource/1 e-musaprice/1', places: 'e-mapcenter/0', nations: 'e-homes/0 e-cahokia/1',
    aztec: 'e-chinampa/2 e-aztecwillow/2 e-tribute/0', inca: 'e-chaski/1 e-khipu/2 e-incaroad/1', print: 'e-printnumbers/0 e-luthertracts/1 e-reformtrade/1', science: 'e-venus/1', slavery: 'e-slavenumbers e-slavewords' });
  // Tennessee, grades 6 and 7
  go('HT6', '6.', { early: 'e-iceage', mesolife: 'e-lawclue/3', egyptlife: 'e-rosettahow/2 e-tombbias/0', israel: 'e-cyrus/3 e-cyruswhy/3', india: 'e-scholarchain/2', indiafaith: 'e-kalinga/2 e-ashokaclaim/2', silk: 'e-silkmiddle/1',
    greece: 'e-socratesjob/4 e-ostracism/4', greekwars: 'e-generals/1', builders: 'e-aqueductslope/0 e-aqueductunder/0', christianity: 'e-milan/0 e-milanproperty/0' });
  go('HT7', '7.', { japan: 'e-samurairent/4', scholars: 'e-scholarchain/1', goldsalt: 'e-musaprice/1', griots: 'e-musasource/2 e-musaproud/2', crusades: 'e-magnafree/0 e-magnatax/0 e-mapcenter/2', plague: 'e-plaguesource/1',
    reformation: 'e-printnumbers/0 e-luthertracts/2 e-reformtrade/1', england: 'e-trent/1 e-jesuits/1', science: 'e-venus/1', nations: 'e-homes/1 e-cahokia/2', empires: 'e-chaski/1 e-khipu/1 e-incaroad/1 e-chinampa/0 e-aztecwillow/0 e-mayaclues/0 e-mayadouble/0',
    conquest: 'e-tribute', colonies: 'e-slavenumbers/0 e-slavewords/0' });
  // Kentucky, grade 8 (its test covers grades 6 to 8)
  go('HK8', '', { religions: 'e-milan e-cyrus', renaissance: 'e-printnumbers e-venus e-scholarchain', empires: 'e-tribute e-musaproud', sources: 'e-tombbias e-lawclue e-plaguesource', ancient: 'e-socratesjob e-ostracism', govtypes: 'e-generals',
    feudal: 'e-magnafree e-magnatax e-samurairent', systems: 'e-musaprice', routes: 'e-silkmiddle', rivers: 'e-aqueductslope', maps: 'e-mapcenter', migration: 'e-slavenumbers e-slavewords', culture: 'e-homes' });
  // Michigan, grade 5 (early America) and grade 8 (its test covers grades 6 to 8)
  go('HN5', '', { nations: 'e-homes', africa: 'e-musaprice e-musasource', slavery: 'e-slavenumbers e-slavewords' });
  go('HN8', '', { early: 'e-iceage e-poverty', rivers: 'e-lawclue e-tombbias e-rosettahow', nomads: 'e-silkmiddle', classical: 'e-socratesjob e-ostracism e-generals', empires: 'e-aqueductslope e-aqueductunder e-cyruswhy e-ashokaclaim',
    religions: 'e-milan e-milanproperty e-kalinga e-cyrus', africa: 'e-musaproud e-musasource e-musaprice', namerica: 'e-chaski e-khipu e-incaroad e-chinampa e-cahokia e-mayaclues e-mayadouble', maps: 'e-mapcenter' });
})();
