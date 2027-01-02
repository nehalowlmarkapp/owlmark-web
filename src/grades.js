// A parent can choose another grade for one subject, e.g. grade 5 math and grade 3 reading. kids.sg holds only the subjects that differ.
const SG = { math: /^[K1-8]$/, read: /^[K1-8]$/, sci: /^[3-8]$/ };
export const sgOf = s => { try { const o = JSON.parse(s || '{}') || {}; return Object.fromEntries(Object.entries(o).filter(([k, g]) => SG[k] && SG[k].test(g))); } catch (e) { return {}; } };
// What to store: a clean list, in a fixed order, without the subjects that are the same as the child's own grade.
export const sgClean = (d, grade) => { const o = {}; for (const k of Object.keys(SG)) { const g = d && typeof d === 'object' ? String(d[k] || '') : ''; if (SG[k].test(g) && g !== grade) o[k] = g; } return JSON.stringify(o); };
export const gradeFor = (kid, subject) => sgOf(kid.sg)[subject] || kid.grade;
