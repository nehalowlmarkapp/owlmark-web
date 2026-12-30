// Which subject a saved result belongs to. Results have carried their subject (results.subj, the app's own key, such as 'sci'
// or 'socky') since 2026-12-30. Before that it was guessed from the name of the test, which went wrong in two ways:
// - grade 3 and 4 science (and Louisiana grades 3 and 8 and Maryland grade 8 social studies) were saved with no test name, and
//   counted as math;
// - the social studies of a state with its own course was saved as plain "Social Studies", and counted as another subject.
// So older rows are sorted here, with the help of the child's state. The app and the weekly email both use the answer.
const SOC = { DE: 'socde', FL: 'socfl', GA: 'socga', IN: 'socin', KY: 'socky', LA: 'socla', MD: 'socmd', MI: 'socmi', TN: 'soctn', VA: 'socva', WI: 'socwi', MA: 'civ' };
// Subject key to the start of its bank's name: grade 5 science is bank S5. The app has the same list (SUBJ in public/app.js).
export const BANK_PRE = { math: '', read: 'R', sci: 'S', soc: 'H', civ: 'V', socde: 'HD', socga: 'HG', socin: 'HI', socky: 'HK', socla: 'HL', socmd: 'HM', socmi: 'HN', soctn: 'HT', socfl: 'HF', socva: 'HV', socwi: 'HW' };
export function subjFor(r, state) {
  if (r.subj && BANK_PRE[r.subj] !== undefined) return r.subj;
  const t = String(r.test || ''), g = String(r.grade);
  if (/Civics EOC/i.test(t)) return 'socfl';
  if (/Civics/i.test(t)) return 'civ';
  if (/DeSSA Social/i.test(t)) return 'socde';
  if (/Georgia Milestones Social/i.test(t)) return 'socga';
  if (/Social Studies/i.test(t)) return SOC[state] || 'soc';
  if (/Science/i.test(t)) return 'sci';
  if (/Reading|ELA|Literacy|English/i.test(t)) return 'read';
  if (!t) {
    if (g === '8') return state === 'LA' ? 'socla' : state === 'MD' ? 'socmd' : 'math';
    if (g === '3' || g === '4') { let c = {}; try { c = typeof r.cats === 'string' ? JSON.parse(r.cats || '{}') : r.cats || {}; } catch (e) { /* no areas */ }
      return g === '3' && state === 'LA' && ['r', 'g', 'i', 's'].some(k => k in c) ? 'socla' : 'sci'; }
  }
  return 'math';
}
