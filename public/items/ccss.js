/* Common Core State Standards (CCSS) alignment for Owlmark math topics, so skill practice can be
   offered outside Florida. Keys match OWL_TOPICS ids per grade. cc lists the Common Core codes a topic
   practices; note marks a topic Common Core teaches in a different grade (or not at all). Questions
   take their CCSS codes from the topic they belong to. Mapping is Owlmark's own. */
{
const C = (cc, note) => ({ cc, note });
window.OWL_CCSS = {
  K: { count: C(['K.CC.B.4', 'K.CC.B.5']), seq: C(['K.CC.A.1', 'K.CC.A.2', 'K.CC.A.3']), cmp: C(['K.CC.C.6', 'K.CC.C.7']), teen: C(['K.NBT.A.1']),
    facts: C(['K.OA.A.1', 'K.OA.A.5']), word: C(['K.OA.A.2']), ten: C(['K.OA.A.3', 'K.OA.A.4']), shapes: C(['K.G.A.1', 'K.G.A.2', 'K.G.A.3', 'K.G.B.4']),
    meas: C(['K.MD.A.1', 'K.MD.A.2']), data: C(['K.MD.B.3']) },
  1: { count: C(['1.NBT.A.1'], 'Skip counting is extra practice in Common Core grade 1.'), pv: C(['1.NBT.B.2']), cmp: C(['1.NBT.B.3']), facts: C(['1.OA.C.5', '1.OA.C.6']),
    more: C(['1.NBT.C.5']), addsub2: C(['1.NBT.C.4', '1.NBT.C.6']), three: C(['1.OA.A.2', '1.OA.B.3']), word: C(['1.OA.A.1']), eq: C(['1.OA.B.4', '1.OA.D.7', '1.OA.D.8']),
    frac: C(['1.G.A.3']), time: C(['1.MD.B.3']), money: C([], 'Common Core starts money in grade 2 (2.MD.C.8).'), len: C(['1.MD.A.1', '1.MD.A.2']),
    shapes: C(['1.G.A.1', '1.G.A.2']), data: C(['1.MD.C.4']) },
  2: { pv: C(['2.NBT.A.1', '2.NBT.A.3']), cmp: C(['2.NBT.A.4'], 'Rounding is Common Core grade 3 (3.NBT.A.1).'), facts: C(['2.OA.B.2']), more: C(['2.NBT.B.8']),
    add100: C(['2.NBT.B.5', '2.NBT.B.6']), add1000: C(['2.NBT.B.7', '2.NBT.B.9']), word: C(['2.OA.A.1']), eq: C(['2.OA.A.1']), even: C(['2.OA.C.3']), arrays: C(['2.OA.C.4']),
    frac: C(['2.G.A.3']), len: C(['2.MD.A.1', '2.MD.A.2', '2.MD.A.3', '2.MD.A.4', '2.MD.B.5', '2.MD.B.6']), time: C(['2.MD.C.7']), money: C(['2.MD.C.8']),
    shapes: C(['2.G.A.1'], 'Symmetry is Common Core grade 4 (4.G.A.3).'), perim: C([], 'Common Core starts perimeter in grade 3 (3.MD.D.8).'), data: C(['2.MD.D.9', '2.MD.D.10']) },
  3: { mult: C(['3.OA.A.1', '3.OA.A.3']), div: C(['3.OA.A.2', '3.OA.A.3', '3.OA.B.6']), unk: C(['3.OA.A.4']), facts: C(['3.OA.C.7']), props: C(['3.OA.B.5']), multi: C(['3.OA.D.8']),
    pv: C([], 'Place value to 10,000 spans Common Core grades 2 and 4 (2.NBT.A.1, 4.NBT.A.2).'), round: C(['3.NBT.A.1']), x10: C(['3.NBT.A.3']), addsub: C(['3.NBT.A.2']), est: C(['3.OA.D.8']),
    unit: C(['3.NF.A.1']), equiv: C(['3.NF.A.3a', '3.NF.A.3b']), cmpf: C(['3.NF.A.3d']), nline: C(['3.NF.A.2']), whole: C(['3.NF.A.3c']),
    area: C(['3.MD.C.5', '3.MD.C.6', '3.MD.C.7']), perim: C(['3.MD.D.8']), time: C(['3.MD.A.1']), liquid: C(['3.MD.A.2']), mass: C(['3.MD.A.2']),
    graphs: C(['3.MD.B.3']), lineplot: C(['3.MD.B.4']), quad: C(['3.G.A.1']), equal: C(['3.G.A.2']), lines: C(['4.G.A.1', '4.G.A.3'], 'Common Core teaches lines and symmetry in grade 4.'), pat: C(['3.OA.D.9']) },
  4: { pv: C(['4.NBT.A.1', '4.NBT.A.2']), round: C(['4.NBT.A.2', '4.NBT.A.3']), facts: C(['3.OA.C.7'], 'Common Core expects fact fluency by the end of grade 3.'), mult: C(['4.NBT.B.5']),
    div: C(['4.NBT.B.6']), est: C(['4.OA.A.3']), multi: C(['4.OA.A.3']), eq: C(['4.OA.A.1', '4.OA.A.2']), factors: C(['4.OA.B.4']), pat: C(['4.OA.C.5']),
    equiv: C(['4.NF.A.1']), cmpf: C(['4.NF.A.2']), dec: C(['4.NF.C.5', '4.NF.C.6', '4.NF.C.7']), addf: C(['4.NF.B.3']), multf: C(['4.NF.B.4']),
    angles: C(['4.G.A.1', '4.MD.C.5', '4.MD.C.6', '4.MD.C.7']), area: C(['4.MD.A.3']), conv: C(['4.MD.A.1']), timemoney: C(['4.MD.A.2']), data: C(['4.MD.B.4'], 'Stem-and-leaf plots are extra practice in Common Core.') },
  5: { pv: C(['5.NBT.A.1', '5.NBT.A.2', '5.NBT.A.3a']), round: C(['5.NBT.A.3b', '5.NBT.A.4']), mult: C(['5.NBT.B.5']), div: C(['5.NBT.B.6']), decas: C(['5.NBT.B.7']), decmd: C(['5.NBT.B.7']),
    fdiv1: C(['5.NF.B.3']), addf: C(['5.NF.A.1', '5.NF.A.2']), multf: C(['5.NF.B.4', '5.NF.B.5', '5.NF.B.6']), divf: C(['5.NF.B.7']), multi: C(['5.NBT.B.5', '5.NBT.B.6']),
    ooo: C(['5.OA.A.1', '5.OA.A.2']), pat: C(['5.OA.B.3']), vol: C(['5.MD.C.3', '5.MD.C.4', '5.MD.C.5']), area: C(['5.NF.B.4b']), shapes: C(['5.G.B.3', '5.G.B.4']),
    coord: C(['5.G.A.1', '5.G.A.2']), conv: C(['5.MD.A.1']), money: C(['5.NBT.B.7']), data: C(['5.MD.B.2'], 'Mean and median are Common Core grade 6 (6.SP.B.5).') }
};
}
