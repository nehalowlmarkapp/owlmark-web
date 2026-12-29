/* Common Core ELA tags for Owlmark reading questions (K-8), placed next to the Florida B.E.S.T. code in each
   question's align map as align.CCSS (short codes, comma-joined when two fit). Each tag is the closest Common Core
   standard for the B.E.S.T. benchmark the question was written to; B.E.S.T. and Common Core do not line up one to one.
   Loaded after every reading bank file. */
{
const BANK = window.OWL_BANK;
const fig = g => g === 'K' ? 'RL.K.4' : g === '1' ? 'RL.1.4' : g === '2' ? 'RL.2.4' : g === '3' ? 'L.3.5a' : `L.${g}.5a, L.${g}.5b`;
function ccss(g, code, it, kind){
  const k = code.split('.').slice(2).join('.'), lit = (kind || it.cat) !== 'inf';
  switch (k){
    case 'F.1.1': return `RF.${g}.1`;
    case 'F.1.2': return `RF.${g}.2`;
    case 'F.1.3': return `RF.${g}.3`;
    case 'F.1.4': return { K: 'RF.K.3c', 1: 'RF.1.3g', 2: 'RF.2.3f' }[g] || `RF.${g}.3`;
    case 'R.1.1': return `RL.${g}.3`;
    case 'R.1.2': return `RL.${g}.2`;
    case 'R.1.3': return `RL.${g}.6`;
    case 'R.1.4': return { K: 'RL.K.5', 1: 'RL.1.4', 2: 'RL.2.4' }[g] || `RL.${g}.5`;
    case 'R.2.1': return `RI.${g}.5`;
    case 'R.2.2': return `RI.${g}.2`;
    case 'R.2.3': return `RI.${g}.6`;
    case 'R.2.4': return `RI.${g}.8`;
    case 'R.3.1': return it.tag === 'fig' || 'K12'.includes(g) ? fig(g) : `RL.${g}.4, ${fig(g)}`;
    case 'R.3.2': return lit ? `RL.${g}.2` : `RI.${g}.2`;
    case 'R.3.3': return lit ? `RL.${g}.9` : `RI.${g}.9`;
    case 'R.3.4': return `RI.${g}.6`; // Grades 6-8 rhetoric: closest CCSS is author's point of view and purpose
    case 'V.1.1': return `L.${g}.6`;
    case 'V.1.2': return { K: 'L.K.4b', 1: 'L.1.4c' }[g] || `L.${g}.4b`;
    case 'V.1.3': if (it.tag === 'wrd') return `L.${g}.4a, L.${g}.5c`;
      return g === 'K' ? 'L.K.5a' : g === '1' ? 'L.1.5a' : g === '2' && it.tag !== 'ctx' ? 'L.2.5' : `L.${g}.4a`;
    case 'C.3.1': return it.tag === 'punct' ? `L.${g}.2` : `L.${g}.1`;
  }
  return null;
}
for (const key of ['RK', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8']){
  const b = BANK[key]; if (!b) continue;
  const g = key.slice(1);
  // Summary and comparing questions sit in Florida's "across genres" group, so their texts tell whether they are about stories or articles.
  const votes = {}; for (const it of b.items) if (it.psg && (it.cat === 'lit' || it.cat === 'inf')) for (const p of new Set([String(it.psg), ...[].concat(it.psg)])) votes[p] = (votes[p] || 0) + (it.cat === 'lit' ? 1 : -1);
  const kindOf = it => { if (!it.psg || it.cat === 'lit' || it.cat === 'inf') return null; const v = votes[String(it.psg)] ?? votes[[].concat(it.psg)[0]]; return v === undefined ? null : v < 0 ? 'inf' : 'lit'; };
  for (const it of b.items){
    const code = it.align && it.align['FL-BEST']; if (!code || (it.align && it.align.CCSS)) continue;
    const cc = ccss(g, code, it, kindOf(it)); if (cc) it.align = { ...it.align, CCSS: cc };
  }
}
}
