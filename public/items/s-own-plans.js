/* Weekly science plans for grades 3 and 4 in states that teach their own list of topics (the lists are SCI_OWN in
   state-sci.js; Florida's and Texas's plans sit with their own topics). One line per unit: the theme a parent reads,
   then the topic ids, then the number of weeks. P.build fills any weeks left at the end with mixed review.
   The order is Owlmark's own; it is not any state's pacing guide. */
{
const P = window.OWL_PLANS;
const plan = text => P.build(text.trim().split('\n').map(line => {
  const [title, ids, n] = line.split('|').map(x => x.trim());
  return [title, ids.split(' '), +n];
}));
if (P && P.build) Object.entries({
  'S4~AL': `
    Speed and energy | speed etransfer | 5
    Waves and light | waves light | 5
    Plant and animal structures | structures senses | 6
    Rock layers and erosion | layers erosion maps | 7
    The water cycle | wcycle | 3
    Energy resources | resources | 4
    Energy and waves again | etransfer waves | 3`,
  'S4~IN': `
    Speed and energy | speed etransfer | 5
    Simple machines | machines | 3
    Waves and light | waves light | 5
    Plant and animal structures | structures senses | 6
    Rock layers and erosion | layers erosion maps | 7
    Energy resources | resources | 4
    Energy and machines again | etransfer machines | 3`,
  'S3~NY': `
    Forces and motion | forces motion | 6
    Magnets | magnets | 3
    Life cycles and groups | lifecycle groups | 5
    Traits | traits | 3
    Fossils and survival | fossils survive | 6
    Weather and the water cycle | weather wcycle | 6
    Climate | climate | 3`,
  'S3~UT': `
    Weather and climate | weather climate | 7
    Life cycles and groups | lifecycle groups | 5
    Traits and survival | traits survive | 7
    Forces and motion | forces motion | 6
    Gravity | gravity | 3
    Magnets | magnets | 4`,
  'S4~UT': `
    Plant and animal structures | structures senses | 6
    Rock layers and fossils | layers | 4
    Speed and energy | speed etransfer | 7
    Waves and light | waves light | 7
    The Sun, the stars and our sky | sky seasonsky | 8`,
  'S3~AZ': `
    Thinking like a scientist | inquiry | 2
    Light and heat | lightheat | 4
    Sound | sound | 4
    The Sun and energy sources | sun sources | 7
    Body parts and senses | parts senses | 7
    Plants and food chains | plants food | 6
    Habitats and survival | survive | 3`,
  'S4~AZ': `
    Thinking like a scientist | inquiry | 2
    How energy moves | etransfer circuits | 6
    Magnets | magnets | 2
    Energy resources | resources | 3
    Earth's systems and rocks | spheres rocks | 5
    Rock layers and erosion | layers erosion maps | 6
    Weather and the water cycle | weather wcycle | 5
    Living things and their environment | living structures | 4`,
  'S3~GA': `
    Thinking like a scientist | inquiry | 2
    Rocks and soil | soil | 7
    Fossils | fossils | 5
    Heat and light | lightheat | 7
    Habitats and body parts | survive parts | 7
    People and nature | impact | 5`,
  'S4~GA': `
    Thinking like a scientist | inquiry | 2
    Planets and stars | planets sky | 6
    Seasons and the Moon | seasonsky | 3
    The water cycle and weather | wcycle weather | 6
    Light and sound | lightrays sound | 6
    Forces and simple machines | forces machines | 6
    Food webs | webs | 4`,
  'S3~MN': `
    Thinking like a scientist | inquiry | 2
    Light and heat | lightheat | 5
    What plants need | plants | 5
    Life cycles | lifecycle | 5
    Body parts that help | parts | 4
    The Sun, the Moon and the stars | sky stars sun | 11`,
  'S4~MN': `
    Thinking like a scientist | inquiry | 2
    Magnets | magnets | 5
    The water cycle | wcycle | 5
    Earth's systems | spheres | 5
    Rock layers and erosion | layers erosion | 7
    Energy resources | resources | 4
    Inherited traits | inherit | 4`,
  'S3~MS': `
    Thinking like a scientist | inquiry | 2
    Plant and animal parts | parts | 3
    Traits and survival | traits survive | 6
    Matter and its particles | matter particles water | 7
    Forces and magnets | forces magnets | 6
    Rocks, soil and landforms | soil land | 4
    Earth's systems and resources | spheres res | 5`,
  'S4~MS': `
    Thinking like a scientist | inquiry | 2
    The human body | body | 3
    Life cycles | cycles | 3
    Heat and circuits | heat circuits | 6
    Light and sound | lightrays sound | 6
    The water cycle and weather | wcycle weather | 6
    Erosion | erosion | 3
    People, nature and resources | impact resources | 5`,
  'S3~MO': `
    Thinking like a scientist | inquiry | 2
    States of matter | matter water | 7
    Magnets | magnets | 4
    Body parts and life cycles | parts lifecycle | 7
    Traits | traits | 5
    Weather and climate | weather climate | 8`,
  'S4~MO': `
    Thinking like a scientist | inquiry | 2
    Speed and forces | speed forces | 6
    Simple machines | machines | 3
    How energy moves | etransfer | 4
    Waves | waves | 4
    Plant and animal structures | structures senses | 6
    Rock layers and erosion | layers erosion maps | 8`,
  'S3~NC': `
    Thinking like a scientist | inquiry | 2
    Matter | matter water | 5
    Forces, motion and gravity | forces motion gravity | 6
    Heat | lightheat | 3
    The human body | body | 3
    Plants and soil | plants soil | 5
    Land and water | spheres | 3
    The Sun, the planets and the stars | sky sun stars | 6`,
  'S4~NC': `
    Thinking like a scientist | inquiry | 2
    Magnets and circuits | magnets circuits | 6
    Light | light lightrays | 5
    Plant and animal structures | structures senses | 5
    Fossils and rock layers | layers | 3
    Day, night and the Moon | seasonsky sky | 5
    Rocks and erosion | rocks erosion | 5
    People and nature | impact | 2`,
  'S3~OH': `
    Thinking like a scientist | inquiry | 2
    Rocks and soil | soil | 5
    Natural resources and energy | res sources | 6
    Traits and life cycles | traits lifecycle | 7
    Matter | matter water | 7
    Forms of energy | energy | 5`,
  'S4~OH': `
    Thinking like a scientist | inquiry | 2
    Landforms and erosion | erosion maps | 7
    Changing environments and fossils | living layers | 7
    Matter and mixtures | matter mix | 7
    How energy moves | etransfer heat circuits | 9`,
  'S3~TN': `
    Thinking like a scientist | inquiry | 1
    Matter and its particles | particles water | 5
    Magnets and gravity | magnets gravity | 5
    Energy and circuits | energy circuits | 5
    Life cycles, parts and groups | parts lifecycle groups | 6
    The solar system | sky | 3
    Earth's systems and the water cycle | spheres wcycle | 4
    Weather and climate | weather climate | 4`,
  'S4~TN': `
    Thinking like a scientist | inquiry | 1
    Speed and energy | speed etransfer | 5
    Waves and light | waves light lightrays | 7
    Food webs and changing places | webs living | 6
    Fossils and rock layers | layers | 3
    Erosion and maps | erosion maps | 6
    Natural resources and people | resources impact | 5`,
  'S3~VA': `
    Thinking like a scientist | inquiry | 2
    Forces and simple machines | forces machines | 6
    Mixing with water | mix water | 5
    Survival and fossils | survive fossils | 6
    Food chains | food | 4
    Soil and the water cycle | soil wcycle | 6
    People and nature | impact | 4`,
  'S4~VA': `
    Thinking like a scientist | inquiry | 2
    Plants | structures flowers | 5
    Food webs and living things | webs living | 6
    Weather | weather | 4
    Planets, seasons and the Moon | planets seasonsky sky | 7
    The ocean | ocean | 3
    Resources, people and nature | resources impact | 6`
}).forEach(([k, t]) => { P[k] = plan(t); });
}
