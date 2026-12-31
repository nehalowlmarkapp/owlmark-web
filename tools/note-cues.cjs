/* The line under a large unit's heading on an Owl Notes list page (units of 8 notes or more, and geometry): the unit's notes, sorted into
   two or three named parts. Set -> unit heading -> [part, what is in it]. Smaller units list their notes by name instead.
   tools/mknotes.cjs stops when a heading here is not in the set any more. When a unit gets a note, read its line again. */
module.exports = {
  6: { 'Numbers': [['Integers', 'number lines, absolute value and the four operations'], ['Fractions and decimals', 'adding, subtracting, multiplying and dividing'], ['Whole numbers', 'long division, exponents, GCF, LCM and prime factors']] },
  7: { 'Ratios, proportions and percents': [['Rates and proportions', 'unit rates, proportional relationships and scale drawings'], ['Percents', 'tax, tips, discounts, interest, commission, fees and percent error'], ['Units', 'converting between measurement systems']],
    'Geometry': [['2D', 'angles, triangles, cross sections, area and circles'], ['3D', 'surface area of prisms and cylinders; volume of prisms, cylinders, pyramids, cones and spheres']] },
  8: { 'Geometry': [['2D', 'the Pythagorean theorem, angles, triangles, transformations and dilations'], ['3D', 'volume of cylinders, cones and spheres, and the Pythagorean theorem in 3-D']] },
  S3: { 'Physical science': [['Forces', 'motion, magnets, gravity and simple machines'], ['Energy', 'light, heat, sound and circuits'], ['Matter', 'measuring, mixing, tiny particles and changes of state']],
    'Life science': [['Plants and animals', 'life cycles, groups, traits and body parts'], ['Habitats', 'survival, food chains, seasons and fossils'], ['People', 'the senses and the human body']],
    'Earth and space science': [['Weather and water', 'climates, weather hazards and the water cycle'], ['Land', 'rocks, soil, natural resources and changes to the land'], ['Space', 'the Sun, the Moon, stars and planets']] },
  S4: { 'Physical science': [['Energy', 'motion, collisions, heat, light, sound, waves and circuits'], ['Matter', 'properties, mixtures, solutions and new materials'], ['Forces', 'friction, gravity, magnets and simple machines']],
    'Life science': [['Plants and animals', 'structures, senses, life cycles and traits'], ['Ecosystems', 'food chains, food webs and environments'], ['People', 'systems of the human body']],
    'Earth and space science': [['Land', 'rocks, fossils, erosion, natural hazards and resources'], ['Water and weather', 'the water cycle, climate, the ocean and tides'], ['Space', 'seasons, the Moon, stars, planets and space exploration']] },
  S5: { 'Force, motion and energy': [['Forces and motion', 'fair tests, speed and motion graphs'], ['Energy', 'electricity, light, sound, magnets and moving things']],
    'Earth and space': [['Space', 'the Sun, the Moon, stars, planets, gravity, seasons and tides'], ['Land', 'rocks, minerals, landforms, earthquakes and volcanoes'], ['Water, weather and resources', 'the water cycle, climate zones and energy resources']],
    'Organisms and environments': [['Ecosystems', 'food webs, matter, energy and changing places'], ['Living things', 'plants, animals, traits, cells and microorganisms'], ['People', 'human organs']] },
  S6: { 'Earth and space science': [['Weather and climate', 'air masses, the atmosphere and people\'s effect on climate'], ['Water and land', 'the water cycle, the ocean, groundwater, soil and minerals']] },
  S8: { 'Physical science': [['Forces and motion', 'speed, graphs, electric and magnetic forces'], ['Energy and waves', 'heat, sound, light, lenses and the spectrum'], ['Matter', 'density, elements, compounds, acids and bases']] },
  H7: { 'History': [['Ancient world', 'river valleys, Greece, Rome and world religions'], ['Trade and change', 'trade routes, African empires, inventions and colonies'], ['Modern world', 'communism, war and nonviolence']] },
  HG8: { 'History to 1877': [['Colony', 'first peoples, the Spanish and the founding of Georgia'], ['New state', 'the Revolution, land, cotton and Indian removal'], ['Civil War', 'slavery, the war in Georgia and Reconstruction']] },
  HK8: { 'United States history': [['To 1800', 'the English colonies, the Revolution and the early republic'], ['1800s', 'westward expansion, inventions, reform, slavery and the Civil War'], ['Sources', 'documents and speeches']] },
  HM8: { 'Growth and conflict': [['Growth', 'roads, mills, immigrants and moving west'], ['Conflict', 'slavery, the age of Jackson, Indian Removal, reform and the road to war']] },
  HN5: { 'Michigan history': [['Early Michigan', 'the Anishinaabek, the French, the British and settlers'], ['The state', 'statehood, industry, cars, people who came and natural resources']],
    'United States history': [['Three worlds meet', 'Native nations, African kingdoms and European explorers'], ['Colonies', 'settlements, daily life and the slave trade'], ['A new nation', 'the Revolution, the Constitution and the Bill of Rights']] },
  HN8: { 'United States history': [['A new government', 'the Articles, the Constitution and the first presidents'], ['Growth', 'North and South, slavery, moving west and reform'], ['Civil War and after', 'the war, Reconstruction and America in 1898']],
    'World history to 1500': [['Early people', 'farming, herders and river valleys'], ['Classical world', 'Greece, Rome and world religions'], ['Later empires', 'Byzantium, African empires and the Americas']] },
  HT8: { 'Growth and change': [['North and South', 'cotton, slavery, mills, immigrants and reform'], ['Age of Jackson', 'Jackson and Indian Removal in Tennessee'], ['Moving west', 'Manifest Destiny, Texas, the war with Mexico and the gold rush']] },
  HV7: { 'Foundations and citizens': [['Foundations', 'principles, documents and constitutions'], ['Citizens', 'immigration, rights, duties, elections, voting and media literacy']],
    'Economics': [['Markets', 'scarcity, supply, demand, trade and economic systems'], ['Business and government', 'money, competition, taxes and budgets'], ['Your money', 'careers, saving and credit']] }
};
