'use strict';
/* ================= SURFACE AREA AND VOLUME – 1 · MODULE 4 · the full lessons ================= */
topicPack('sav7',()=>{
const sm={w:220,h:170};
const tri=(o={})=>fSol(SOL.prism([[0,0],[4,0],[0,-3]],5),Object.assign({w:300,h:236,fill:{base:SK.top,lat:SK.lat}},o));
const rh=(o={})=>fSol(SOL.prism([[-3,0],[0,-1.4],[3,0],[0,1.4]],3.2),Object.assign({w:300,h:236,fill:{base:SK.top,lat:SK.lat}},o));
const hex=(o={})=>fSol(SOL.prism(SOL.ngon(6,2,0),4),Object.assign({w:300,h:236,yaw:20,fill:{base:SK.top,lat:SK.lat}},o));
/* the copper piece of the book: two cuboids along a 22 cm length */
const copper=()=>SVF((()=>{const A=SOL.box(22,2,5),B=SOL.box(22,10,3);A.V=A.V.map(q=>[q[0],q[1]+3,q[2]]);const vw=fitView(A.V.concat(B.V),300,236,{pad:36,yaw:30,tilt:24});
 return solidSVG(B,vw,{fill:{top:'#FDBA74',front:'#F97316',side:'#EA580C'},op:.45})+solidSVG(A,vw,{fill:{top:'#FDBA74',front:'#F97316',side:'#EA580C'},op:.45})+dimSVG(vw,[0,0,10],[22,0,10],'22 cm',SK.l,[11,4,5])})(),300,236);
const tri2=(a,b,c,o={})=>{const x=(b*b+c*c-a*a)/(2*b),y=Math.sqrt(c*c-x*x),s=Math.min(200/b,150/y),off=[150-s*b/2,200];const P=q=>[off[0]+q[0]*s,off[1]-q[1]*s];
 return SVF(`<polygon points="${[[0,0],[b,0],[x,y]].map(q=>P(q).map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${SK.top}" fill-opacity=".28" stroke="${SK.edge}" stroke-width="2.4"/>`+G.t(add(P([b/2,0]),[0,20]),String(b),SK.l,15)+G.t(add(P([(b+x)/2,y/2]),[18,0]),String(a),SK.l,15)+G.t(add(P([x/2,y/2]),[-18,0]),String(c),SK.l,15),300,236)};

Object.assign(DL,{
m4c1:{title:'Volume of a prism',
 puzzle:{f:tri(),q:'A tent is a triangular prism. Its triangle end has base 4 m and height 3 m, and it is 5 m long. How much air is inside?',ans:30,u:' m³',a:'End area ½ × 4 × 3 = 6 m²; × 5 = <b>30 m³</b>.'},
 notice:{task:'Change the base shape, its size and the height.',q:'What is the volume always equal to?',o:[['Area of the base × height',1],['Perimeter of base × height',0],['Base area + height',0],['½ × base area × height',0]],found:'Every slice of a prism is the same shape: <b>V = base area × height</b>.'},
 rules:{cards:[['Rule 1 · Volume of a prism','<b>V = (area of the base) × (height)</b>.'],['Rule 2 · Uniform cross-section','Any solid with the same cross-section all along its length: V = area of cross-section × length.'],['Rule 3 · Break the base into parts','An odd base (an L, a step) → split it into rectangles and triangles, add their areas.']],
  warn:'The height of a prism lying down is its length.',steps:['Find the base (the end face that is the same all along).','Find its area.','× height (or length).'],
  frames:[{f:copper(),t:'A copper piece made of two pieces, length 22 cm (book, Level III, T2).'},{f:copper(),t:'Upper piece: 22 × 2 × 5 = 220 cm³. Lower piece: 22 × (8 + 2) × 3 = 660 cm³.'},{f:copper(),t:'Total = <b>880 cm³</b> — or cross-section 40 cm² × 22 cm.'}],
  say:'Slice area × length.',check:'is the cross-section the same all along?'},
 why:[{f:tri({hl:['base']}),t:'Cut the prism into slices 1 unit thick. Each slice holds (base area) × 1 unit cubes.'},{f:tri(),t:'<span class="dk-win">There are h slices, all the same: V = base area × h. A cuboid is just the case where the base is a rectangle, l × b.</span>'}],
 traps:[{t:'Trap 1 — using a side',x:'Volume needs the <b>area</b> of the base, not the length of one side.'},{t:'Trap 2 — the triangle half',x:'A triangle base is ½ × base × height.'},{t:'Trap 3 — not a prism',x:'A pyramid or a cone is not the same all along: their volume is ⅓ of this (Module 6).'}],
 disCh:{ok:'✅ base × height works',no:'❌ It does not'},
 dis:[{f:hex(),q:'A hexagonal pencil.',a:'ok',w:'✅ A prism.'},{f:fSol(SOL.pyramid(ngonSide(4,3),3),sm),q:'A square pyramid.',a:'no',w:'❌ Not the same all the way up.'},{f:rh(),q:'A rhombus-based box.',a:'ok',w:'✅'},{f:fCone(2,3,{r:false,h:false,l:false},sm),q:'A cone.',a:'no',w:'❌ ⅓πr²h.'}],
 make:{moves:['Rhombus base: ½ × d₁ × d₂.','Trapezium base: ½ × (sum of parallel sides) × gap.'],frames:[{f:rh(),t:'Rhombus base with diagonals 28 cm and 96 cm; height 32 cm (book, Level III, S2).'},{f:rh(),t:'Base = ½ × 28 × 96 = 1344 cm². V = 1344 × 32 = <b>43 008 cm³</b>.'}]},
 fam:[['Volume of a cuboid','(l × b) × h.','#sav7-m2-c1'],['Cylinder','πr² × h (Module 5).','']],
 think:[['Why is the cuboid formula a special case of the prism formula?','A cuboid is a prism whose base is a rectangle of area l × b, so base area × height = l × b × h.']],
 chk:['explain V = base area × height','find the volume of any prism','split an odd base into parts']},

m4c2:{title:'Surface area of a prism',
 puzzle:{f:tri(),q:'A triangular prism has base sides 3 cm, 4 cm and 5 cm and is 10 cm high. What is the area of its three side faces?',ans:120,u:' cm²',a:'Unrolled: (3 + 4 + 5) × 10 = <b>120 cm²</b>.'},
 notice:{task:'Change the base and the height.',q:'The lateral surface area is always…',o:[['perimeter of base × height',1],['base area × height',0],['3 × height',0],['2 × base area',0]],found:'The side faces unroll into one rectangle: <b>perimeter of base × height</b>.'},
 rules:{cards:[['Rule 1 · Lateral surface area','<b>LSA = perimeter of the base × height</b>.'],['Rule 2 · Total surface area','<b>TSA = LSA + 2 × base area</b>.'],['Rule 3 · Check with the cuboid','Perimeter 2(l + b) × h — the four walls.']],
  warn:'TSA has two bases (top and bottom), not one.',steps:['Perimeter of the base.','× height → LSA.','+ 2 × base area → TSA.'],
  frames:[{f:tri(),t:'Base: right triangle 3, 4, 5 cm; height 10 cm.'},{f:tri({hl:['lat']}),t:'LSA = 12 × 10 = 120 cm².'},{f:tri({hl:['base']}),t:'Base = ½ × 3 × 4 = 6 cm². TSA = 120 + 12 = <b>132 cm²</b>.'}],
  say:'Sides: perimeter × height. Add two bases.',check:'two bases?'},
 why:[{f:tri({hl:['lat']}),t:'Each side face is a rectangle: one side of the base × the height.'},{f:tri({hl:['lat']}),t:'<span class="dk-win">Add them: (a + b + c) × h = perimeter × h.</span>'}],
 traps:[{t:'Trap 1 — one base only',x:'A closed prism has two equal bases.'},{t:'Trap 2 — using the slant edge as the height',x:'The height is at right angles to the bases.'}],
 disCh:{ok:'✅ True',no:'❌ False'},
 dis:[{f:hex(),q:'Hexagonal prism, side 2, height 10: LSA = 120.',a:'ok',w:'✅ 12 × 10.'},{f:tri(),q:'TSA = LSA + base area.',a:'no',w:'❌ + 2 × base area.'}],
 make:{moves:['Unknown height → LSA ÷ perimeter.'],frames:[{f:tri(),t:'A prism with a 6, 8, 10 cm triangle base has LSA 480 cm². Height?'},{f:tri(),t:'Perimeter 24 → h = 480 ÷ 24 = <b>20 cm</b>.'}]},
 fam:[['LSA of a cuboid','2(l + b)h.','#sav7-m2-c2'],['Cylinder','2πr × h (Module 5).','']],
 think:[['Why do all prisms share the LSA rule?','Their side faces stand edge to edge round the base, all with the same height, so together they unroll into a rectangle perimeter × height.']],
 chk:['find the LSA of any prism','find the TSA','find a missing height']},

m4c3:{title:'Triangle bases and Heron’s formula',
 puzzle:{f:tri2(15,14,13),q:'A triangle has sides 13 cm, 14 cm and 15 cm. Can you find its area without knowing a height?',ans:84,u:' cm²',a:'s = 21; area = √(21 × 8 × 7 × 6) = √7056 = <b>84 cm²</b>.'},
 notice:{task:'Change the three sides.',q:'When the sides cannot make a triangle, what is true?',o:[['Two sides add up to no more than the third',1],['All sides are equal',0],['One side is 1',0],['The area is negative',0]],found:'Three sides make a triangle only when any two add up to more than the third. Then Heron’s formula gives the area.'},
 rules:{cards:[['Rule 1 · Semi-perimeter','<b>s = (a + b + c) ÷ 2</b>.'],['Rule 2 · Heron’s formula','<b>Area = √(s(s − a)(s − b)(s − c))</b>.'],['Rule 3 · Prism','Then V = area × height; TSA = perimeter × height + 2 × area.']],
  warn:'Use half the perimeter, not the whole perimeter.',steps:['s = half the perimeter.','s − a, s − b, s − c.','Multiply the four numbers; take the square root.'],
  frames:[{f:tri2(15,14,13),t:'Sides 13, 14, 15.'},{f:tri2(15,14,13),t:'s = 21; s − a = 8, s − b = 7, s − c = 6.'},{f:tri2(15,14,13),t:'√(21 × 8 × 7 × 6) = √7056 = <b>84 cm²</b>.'}],
  say:'Half the perimeter, then four numbers under one root.',check:'did you halve the perimeter?'},
 why:[{f:tri2(5,4,3),t:'Check on a right triangle 3, 4, 5: s = 6, √(6 × 3 × 2 × 1) = √36 = 6 = ½ × 3 × 4 ✓.'},{f:tri2(15,14,13),t:'<span class="dk-win">Heron’s formula is what ½ × base × height becomes when you work out the height from the three sides using Pythagoras.</span>'}],
 traps:[{t:'Trap 1 — the whole perimeter',x:'s is half the perimeter.'},{t:'Trap 2 — forgetting the root',x:'s(s − a)(s − b)(s − c) is the area squared.'}],
 disCh:{ok:'✅ True',no:'❌ False'},
 dis:[{f:tri2(5,4,3),q:'Sides 3, 4, 5: area 6.',a:'ok',w:'✅'},{f:tri2(12,13,5),q:'Sides 5, 12, 13: s = 30.',a:'no',w:'❌ s = 15; area 30.'},{f:tri2(6,6,6),q:'Equilateral side 6: area 9√3.',a:'ok',w:'✅ √(9 × 3 × 3 × 3) = 9√3.'}],
 make:{moves:['Equilateral triangle: area = (√3/4)a².'],frames:[{f:tri2(6,6,6),t:'Equilateral triangle of side a.'},{f:tri2(6,6,6),t:'s = 3a/2; s − a = a/2 three times: √(3a/2 × a³/8) = (√3/4)a².'}]},
 fam:[['Hexagonal prism','Six equilateral triangles.','#sav7-m4-c4']],
 think:[['Why can sides 2, 3 and 6 not make a triangle?','2 + 3 = 5 is less than 6, so the two short sides cannot meet.']],
 chk:['use Heron’s formula','check whether three sides make a triangle','use the area in a prism']},

m4c4:{title:'The regular hexagonal prism',
 puzzle:{f:hex(),q:'A pencil is a regular hexagonal prism with side 0.4 cm and length 18 cm. What is the area of its six painted side faces?',ans:43.2,u:' cm²',a:'6ah = 6 × 0.4 × 18 = <b>43.2 cm²</b>.'},
 notice:{task:'Change a and h.',q:'Doubling a (keep h) makes the base area…',o:[['4 times',1],['2 times',0],['6 times',0],['the same',0]],found:'The base area is (6√3/4)<b>a²</b>, so doubling a makes it 4 times. The LSA 6ah only doubles.'},
 rules:{cards:[['Rule 1 · Base','Regular hexagon of side a = 6 equilateral triangles: <b>(6√3/4) a²</b>.'],['Rule 2 · Volume','<b>V = (6√3/4) a² × h</b>.'],['Rule 3 · Surface','<b>LSA = 6ah</b>; TSA = 6ah + 2 × (6√3/4) a².']],
  warn:'The book calls (6√3/4)a² the “area of a regular hexagonal prism”. It is the area of the hexagon <b>base</b>.',steps:['Base area (6√3/4)a².','× h for volume; 6ah for the sides.'],
  frames:[{f:hex(),t:'Side 4 cm, height 10 cm.'},{f:hex({hl:['base']}),t:'Base = (6√3/4) × 16 = 24√3 cm². V = 240√3 ≈ 415.7 cm³.'},{f:hex({hl:['lat']}),t:'LSA = 6 × 4 × 10 = 240 cm². TSA = 240 + 48√3 ≈ 323.1 cm².'}],
  say:'Six triangles make the hexagon.',check:'a² for area, a for LSA.'},
 why:[{f:hex(),t:'Join the centre of a regular hexagon to its corners: 6 triangles with all sides a — equilateral.'},{f:hex(),t:'<span class="dk-win">Each has area (√3/4)a², so the hexagon has 6 × (√3/4)a².</span>'}],
 traps:[{t:'Trap 1 — the book’s wording',x:'(6√3/4)a² is the base, not the whole solid.'},{t:'Trap 2 — √3/4 vs √3/2',x:'One equilateral triangle: (√3/4)a².'}],
 disCh:{ok:'✅ True',no:'❌ False'},
 dis:[{f:hex(),q:'Side 2: base = 6√3.',a:'ok',w:'✅ (6√3/4) × 4.'},{f:hex(),q:'Side 2, height 5: LSA = 60.',a:'ok',w:'✅ 6 × 2 × 5.'},{f:hex(),q:'The hexagon is 4 equilateral triangles.',a:'no',w:'❌ 6.'}],
 make:{moves:['Nut with a hole: hexagonal prism − cylinder.'],frames:[{f:hex(),t:'A hexagonal nut, side 1 cm, thickness 1 cm, with a round hole of radius 0.5 cm.'},{f:hex(),t:'Metal = (6√3/4) × 1 × 1 − 22/7 × 0.25 × 1 ≈ 2.598 − 0.786 = <b>1.81 cm³</b>.'}]},
 fam:[['Prisms','Base × height.','#sav7-m4-c1'],['Heron','Equilateral triangle area.','#sav7-m4-c3']],
 think:[['Why are honeycomb cells hexagons?','Hexagons fit together with no gaps and use less wax for the space they hold than squares or triangles.']],
 chk:['find the base area of a regular hexagon','find the volume and LSA of a hexagonal prism']}
});
Object.assign(LAY,{
 m4c1:{cap:['The cross-section.','A stack of equal slices.','One slice: area × 1.','V = base area × h.','Any prism.'],say:'Volume = base area × height.',life:'Slicing a loaf of bread.',spot:'“Uniform cross-section”, “the base is a …”.'},
 m4c2:{cap:['Two triangles and three rectangles.','Unroll the sides.','LSA = perimeter × height.','+ 2 bases = TSA.','Cuboid: 2(l + b)h.'],say:'Sides = perimeter × height.',life:'Covering a tent.',spot:'“Lateral”, “canvas for the sides”.'},
 m4c3:{cap:['Sides 13, 14, 15.','s = 21.','8, 7, 6.','√7056 = 84.','Check: ½ × 14 × 12.'],say:'Area = √(s(s − a)(s − b)(s − c)).',life:'A triangular garden plot.',spot:'Three sides given, no height.'},
 m4c4:{cap:['Six equilateral triangles.','Base (6√3/4)a².','V = base × h.','LSA = 6ah.','TSA = LSA + 2 bases.'],say:'Hexagon = 6 equilateral triangles.',life:'A pencil, a nut, a honeycomb.',spot:'“Regular hexagon”, “hexagonal”.'}});
Object.assign(IDEA,{
 m4c1:{k:'P',say:'The volume of a prism is the area of its base times its height.',on:['m1c2','m2c1'],wi:['What if the base area doubles?','The volume doubles.']},
 m4c2:{k:'P',say:'LSA of a prism = perimeter of base × height; TSA = LSA + 2 × base.',on:['m1c2','m2c2'],wi:['What if the height doubles?','The LSA doubles; the bases do not change.']},
 m4c3:{k:'S',say:'Heron’s formula: area = √(s(s − a)(s − b)(s − c)), with s half the perimeter.',on:['m4c1'],wi:['What if every side doubles?','The area becomes 4 times.']},
 m4c4:{k:'S',say:'A regular hexagon of side a has area (6√3/4)a²; its prism has V = (6√3/4)a²h and LSA 6ah.',on:['m4c1','m4c3'],wi:['What if a doubles?','The volume becomes 4 times (same height).']}});
Object.assign(HOOK,{
 m4c1:{q:'How much air is inside a tent?',use:'Tents, beams, loaves and pipes: any solid that is the same all along.'},
 m4c2:{q:'How much canvas covers the sides of a tent?',use:'Sheds, tents and display stands: covering the sides of a prism.'},
 m4c3:{q:'A triangular field has sides 13, 14 and 15 m. How big is it?',use:'Land measurement, sails and triangular slabs.'},
 m4c4:{q:'How much paint covers the six faces of a pencil?',use:'Pencils, nuts and bolts, honeycombs.'}});
Object.assign(WHEN,{
 m4c1:{t:'V = base area × h',g:'vol',see:'A prism or a solid with uniform cross-section.',find:'Volume.',words:'prism, cross-section, base is a …',care:'Area of the base, not a side.'},
 m4c2:{t:'LSA = perimeter × h · TSA = LSA + 2B',g:'area',see:'The sides of a prism.',find:'Lateral or total surface area.',words:'lateral, sides, canvas',care:'Two bases in the TSA.'},
 m4c3:{t:'√(s(s − a)(s − b)(s − c))',g:'area',see:'A triangle with three sides known.',find:'Its area.',words:'sides of the triangle are',care:'s is half the perimeter.'},
 m4c4:{t:'base (6√3/4)a² · LSA 6ah',g:'vol',see:'A regular hexagonal prism.',find:'Volume, LSA, TSA.',words:'hexagonal, pencil, nut',care:'The book’s “area” is the base.'}});
});
