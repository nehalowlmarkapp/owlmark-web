/* Science reference sheet for practice tests: a periodic table of the elements and, where a state gives them, formulas.
   Shown by the Reference button on tests whose profile sets sciRef (see state-sci.js).

   WHY: Texas gives every student the "STAAR Middle School Science Reference Materials" (three formulas and a periodic
   table) on the grade 8 science test, and Florida's Grade 8 Statewide Science Assessment provides a periodic table
   (TEA reference materials PDF and FLDOE 2026-27 fact sheet, read 2026-12-23).

   DATA: names, symbols and atomic numbers are the IUPAC ones. Atomic masses are IUPAC standard atomic weights rounded
   to at most three decimal places. They were cross-checked on 2026-12-23 against the open "periodic-table" data set on
   npm (elements 1 to 112; differences under 0.02). Elements with no stable form have no standard atomic weight, so
   no mass is shown for them. The layout and wording are Owlmark's own. */
(function(){
const E = ('H Hydrogen 1.008|He Helium 4.003|Li Lithium 6.94|Be Beryllium 9.012|B Boron 10.81|C Carbon 12.011|N Nitrogen 14.007|O Oxygen 15.999|F Fluorine 18.998|Ne Neon 20.180|' +
  'Na Sodium 22.990|Mg Magnesium 24.305|Al Aluminum 26.982|Si Silicon 28.085|P Phosphorus 30.974|S Sulfur 32.06|Cl Chlorine 35.45|Ar Argon 39.95|' +
  'K Potassium 39.098|Ca Calcium 40.078|Sc Scandium 44.956|Ti Titanium 47.867|V Vanadium 50.942|Cr Chromium 51.996|Mn Manganese 54.938|Fe Iron 55.845|Co Cobalt 58.933|Ni Nickel 58.693|Cu Copper 63.546|Zn Zinc 65.38|Ga Gallium 69.723|Ge Germanium 72.630|As Arsenic 74.922|Se Selenium 78.971|Br Bromine 79.904|Kr Krypton 83.798|' +
  'Rb Rubidium 85.468|Sr Strontium 87.62|Y Yttrium 88.906|Zr Zirconium 91.224|Nb Niobium 92.906|Mo Molybdenum 95.95|Tc Technetium|Ru Ruthenium 101.07|Rh Rhodium 102.906|Pd Palladium 106.42|Ag Silver 107.868|Cd Cadmium 112.414|In Indium 114.818|Sn Tin 118.710|Sb Antimony 121.760|Te Tellurium 127.60|I Iodine 126.904|Xe Xenon 131.293|' +
  'Cs Cesium 132.905|Ba Barium 137.327|La Lanthanum 138.905|Ce Cerium 140.116|Pr Praseodymium 140.908|Nd Neodymium 144.242|Pm Promethium|Sm Samarium 150.36|Eu Europium 151.964|Gd Gadolinium 157.25|Tb Terbium 158.925|Dy Dysprosium 162.500|Ho Holmium 164.930|Er Erbium 167.259|Tm Thulium 168.934|Yb Ytterbium 173.045|Lu Lutetium 174.967|' +
  'Hf Hafnium 178.49|Ta Tantalum 180.948|W Tungsten 183.84|Re Rhenium 186.207|Os Osmium 190.23|Ir Iridium 192.217|Pt Platinum 195.084|Au Gold 196.967|Hg Mercury 200.592|Tl Thallium 204.38|Pb Lead 207.2|Bi Bismuth 208.980|Po Polonium|At Astatine|Rn Radon|' +
  'Fr Francium|Ra Radium|Ac Actinium|Th Thorium 232.038|Pa Protactinium 231.036|U Uranium 238.029|Np Neptunium|Pu Plutonium|Am Americium|Cm Curium|Bk Berkelium|Cf Californium|Es Einsteinium|Fm Fermium|Md Mendelevium|No Nobelium|Lr Lawrencium|' +
  'Rf Rutherfordium|Db Dubnium|Sg Seaborgium|Bh Bohrium|Hs Hassium|Mt Meitnerium|Ds Darmstadtium|Rg Roentgenium|Cn Copernicium|Nh Nihonium|Fl Flerovium|Mc Moscovium|Lv Livermorium|Ts Tennessine|Og Oganesson')
  .split('|').map((s, i) => { const [sym, name, mass] = s.split(' '); return { z: i + 1, sym, name, mass: mass || '' }; });
// Where each element sits: [row, column]. Rows 1-7 are the periods; rows 9 and 10 hold elements 57-71 and 89-103.
const place = z => z === 1 ? [1, 1] : z === 2 ? [1, 18] : z <= 4 ? [2, z - 2] : z <= 10 ? [2, z + 8] : z <= 12 ? [3, z - 10] : z <= 18 ? [3, z] : z <= 36 ? [4, z - 18] : z <= 54 ? [5, z - 36]
  : z <= 56 ? [6, z - 54] : z <= 71 ? [9, z - 54] : z <= 86 ? [6, z - 68] : z <= 88 ? [7, z - 86] : z <= 103 ? [10, z - 86] : [7, z - 100];
const grid = {}; E.forEach(e => { const [r, c] = place(e.z); grid[r + '-' + c] = e; });
const cell = e => `<button type="button" class="pe" data-pe="${e.z}" title="${e.name}" aria-label="${e.name}, atomic number ${e.z}${e.mass ? ', atomic mass ' + e.mass : ''}"><small>${e.z}</small><b>${e.sym}</b><i>${e.mass || '&nbsp;'}</i></button>`;
function table(){
  const out = [];
  for (let c = 1; c <= 18; c++) out.push(`<span class="pg">${c}</span>`);
  for (const r of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) for (let c = 1; c <= 18; c++) {
    const e = grid[r + '-' + c];
    out.push(e ? cell(e) : r === 6 && c === 3 ? '<span class="pf">57–71</span>' : r === 7 && c === 3 ? '<span class="pf">89–103</span>' : `<span class="pz${r === 8 ? ' gap' : ''}"></span>`);
  }
  return `<div class="ptwrap"><div class="ptab" role="group" aria-label="Periodic table of the elements">${out.join('')}</div></div>`;
}
window.OWL_SCI_REF = {
  elements: E,
  html(ref){
    const F = (ref && ref.formulas) || [];
    return `<p class="note">${(ref && ref.note) || 'A periodic table of the elements, like the one students get on test day. Practice using it.'}</p>`
      + (F.length ? `<h5>Formulas</h5><table class="rtab">${F.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>` : '')
      + `<h5>Periodic table of the elements</h5><p class="peinfo" id="peinfo" aria-live="polite">Each box shows the atomic number, the symbol and the atomic mass. Tap a box to see the element's name.</p>${table()}`
      + '<p class="note">The numbers 1 to 18 across the top are the groups. Each row is a period. Elements 57 to 71 and 89 to 103 are shown in the two rows at the bottom. Elements with no stable form are shown without an atomic mass.</p>';
  }
};
document.addEventListener('click', ev => { const b = ev.target && ev.target.closest && ev.target.closest('[data-pe]'); if (!b) return;
  const e = E[+b.getAttribute('data-pe') - 1], box = document.getElementById('peinfo'); if (!e || !box) return;
  document.querySelectorAll('.pe.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
  box.textContent = `${e.sym}: ${e.name}. Atomic number ${e.z}.` + (e.mass ? ` Atomic mass ${e.mass}.` : ' No stable form, so no atomic mass is listed.'); });
})();
