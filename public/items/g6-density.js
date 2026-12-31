/* Grade 6 math, "Mass, volume and density": questions in the way agreed with Nehal on 2026-12-31. A concrete truck and a swimming pool toy with larger
   numbers beside the small ones, a hint of its own, a note for every usual mistake, and steps in full sentences. */
window.OWL_MATH_LV('6', 'g6dn-', ({ lv, tbl }) => {
  const D = ['density', 'AR.3.5', '', 'Why does the size not matter for density? Density always looks at the same amount of space, one cubic centimeter.'];
  const card = (t, s, rows, h) => ({ fig: { k: 'card', t, s, rows, ...(h ? { h } : {}) } });
  // ---------- Level 3 ----------
  lv(D, 3, 'A concrete truck delivers 6.5 cubic meters of concrete to a building site. The driver may cross the bridge only if the whole truck is lighter than 30,000 kilograms. May the truck cross the bridge?', ['Yes, because it weighs 29,600 kilograms.', ['No, because it weighs 31,400 kilograms.', 'Check the concrete: 6.5 × 2,400.'], ['Yes, because it weighs 15,600 kilograms.', 'That is only the concrete. Add the empty truck.'], ['Yes, because it weighs 16,400 kilograms.', 'You added 2,400 kilograms for the concrete. That is only 1 cubic meter.']], 'Each cubic meter of concrete has a mass of 2,400 kilograms. | The concrete: 6.5 × 2,400 = 15,600 kilograms. | With the empty truck: 15,600 + 14,000 = 29,600 kilograms. | 29,600 is less than 30,000, so the truck may cross the bridge.', { hint: 'How heavy is the concrete alone?', ...card('Truck 12', '', [['Empty truck', '14,000 kg'], ['Density of concrete', '2,400 kg per cubic meter'], ['Largest load', '8 cubic meters']]) });
});
