'use strict';
/* =====================================================================
   Surface area and volume – 1 · the chapter's own pages:
   Am I ready?, the big picture, how the parts are related,
   which formula do I need?, the pilot kit, the 3D lab, the games,
   the curriculum tags and the teacher's module notes.
   Everything is assigned inside topicPack, so Circles is never touched.
   ===================================================================== */
topicPack('sav7',()=>{
const P7=22/7,fx=n=>(Math.round(n*100)/100).toString();
/* a flat figure (no circle), the same way the Circles check draws its figures */
const F=(p,x)=>Object.assign({c:[[-20,-20,0]],p,w:320,h:230},x);

/* ---------- words on the shared pages ---------- */
Object.assign(TXT,{
 readyLead:'6 quick questions on what this chapter needs most from earlier grades: areas of flat shapes, changing units, Pythagoras, 22/7 and the circle. About 5 minutes. If one is new to you, a short refresher opens right there.',
 readyWhy:'Every solid is built from flat faces. If you can find the area of a rectangle, a triangle and a circle, and change cm to m, every formula in this chapter makes sense.',
 readyFull:'including squares and cubes, ratios, equations and the area of a trapezium',
 readyAll:'You know everything this chapter needs. Let’s start with Module 1.',
 relLead:'Every formula needs some measurements of the solid. When one of them changes, the area or volume changes with it — sometimes a lot more than you expect. For each one: <b>predict first</b>, then move the slider to test your guess.',
 bigLead:'Know where you are going. The chapter has five steps, from the boxes and cans you see every day to solving problems no one has shown you.',
 bigSteps:[{h:'See it',p:'Solids are all around you: a brick, a tin of oil, an ice-cream cone, a cricket ball. Each one takes up space, and each one has a skin. What is the difference?',keys:['m1c1']},
  {h:'Name its parts',kd:'C',p:'<b>A concept is what something is: its name and its definition.</b> Face, edge, vertex, prism, slant height, hemisphere… You cannot measure a solid until you know exactly what its parts are.',by:'C',skip:['m1c1']},
  {h:'Find what is always true',kd:'P',p:'<b>A property is what is always true about it, and why.</b> Volume = base area × height for every prism. Melting never changes the volume. A cone is one third of its cylinder. Stuck on a problem? A property is your way out.',by:'P',perMod:1},
  {h:'See how the parts are related',p:'What does each formula need? If the radius doubles, what happens to the area and to the volume? <b>This is where real thinking starts.</b>',rels:1},
  {h:'Use it to solve and design',kd:'S',p:'<b>A skill is how to use it in problems.</b> Paint a room, fill a tank, melt coins into a block, make a tent, find how far a roller goes.',by:'S',which:1}],
 trialLesson:'<b>Module 5, Lesson 3</b> (the volume of a cylinder)',
 labTitle:'3D Lab · Solids you can turn',labLead:'Drag to turn each solid, or use the arrow keys. Change its measurements and watch its surface area and volume change. Every number is worked out from the drawing.',labW:'solidLabs',
 labRow:'Turn a cuboid, prism, cylinder, cone, sphere and hemisphere · change their measurements',labHow:'Drawn from the measurements: drag or arrow keys to turn',
 labT:'3D lab',labD:'Turn real solids round and see how their area and volume change.',
 startT:'How to read a solid figure',startD:'What every dashed line and label means, the tools you need, and the S·C·A·N·C routine for solids.',
 actSub:'Hands-on activities with paper, card, sand, water, clay and tins, one or two for every module. Do them with real materials before the formula. Each one also has a short animation students can watch on the site.',
 misPh:'Filter, e.g. litre, slant, radius, cube',preEg:'“1 m³ = 100 cm³.”'});

/* ---------- Am I ready? [id, name, question, options, right, figure, rule, why, practice] ---------- */
READY.push(
 ['rect','Area and perimeter of a rectangle','A rectangle is 12 cm long and 5 cm wide. Find its area.',['60 cm²','34 cm²','17 cm²','120 cm²'],0,
  ()=>F({A:[50,55],B:[270,55],C:[270,175],D:[50,175]},{s:'ABCDA',len:[['AB','12 cm',-14],['BC','5 cm',-16]],hide:'ABCD'}),
  'Area of a rectangle = <b>length × breadth</b> (square units). Perimeter = <b>2 × (length + breadth)</b> (units).','Area counts the unit squares inside: 5 rows of 12 squares = 60 squares. Perimeter is the distance round the edge.',
  [['A rectangle is 8 m by 3 m. Find its perimeter.',['22 m','24 m','11 m','48 m'],0,'2 × (8 + 3) = 22 m.'],['A square has side 7 cm. Find its area.',['49 cm²','28 cm²','14 cm²','21 cm²'],0,'7 × 7 = 49 cm².']]],
 ['tri','Area of a triangle','A triangle has base 10 cm and height 6 cm. Find its area.',['30 cm²','60 cm²','16 cm²','32 cm²'],0,
  ()=>{const A=[120,70];return F({A,B:[60,190],C:[260,190],H:[120,190]},{s:'ABCA',d:'AH',ra:'AHC',len:[['BC','10 cm',-14],['AH','6 cm',-26]],hide:'H'})},
  'Area of a triangle = <b>½ × base × height</b>.','Two copies of the triangle fit together to make a parallelogram of base × height. One triangle is half of it.',
  [['A triangle has base 8 cm and height 5 cm. Find its area.',['20 cm²','40 cm²','13 cm²','26 cm²'],0,'½ × 8 × 5 = 20 cm².'],['A right triangle has the two shorter sides 6 cm and 8 cm. Find its area.',['24 cm²','48 cm²','14 cm²','28 cm²'],0,'The two shorter sides are base and height: ½ × 6 × 8 = 24 cm².']]],
 ['units','Changing units of length','How many centimetres are there in 2.5 m?',['250 cm','25 cm','2500 cm','0.025 cm'],0,null,
  '<b>1 m = 100 cm</b> and <b>1 cm = 10 mm</b>. Metres to centimetres: × 100. Centimetres to metres: ÷ 100.','A metre stick has 100 small centimetre marks. So 2.5 metre sticks have 2.5 × 100 = 250 of them.',
  [['Change 75 cm to metres.',['0.75 m','7.5 m','75 m','0.075 m'],0,'75 ÷ 100 = 0.75 m.'],['Change 4 mm to centimetres.',['0.4 cm','40 cm','4 cm','0.04 cm'],0,'4 ÷ 10 = 0.4 cm.']]],
 ['pyth','Pythagoras','A right triangle has hypotenuse 13 cm and one side 5 cm. Find the other side.',['12 cm','√194 cm','8 cm','18 cm'],0,
  ()=>{const C=[70,190];return F({A:[70,115],B:[250,190],C},{s:'ABCA',ra:'ACB',len:[['AB','13 cm',14],['CA','5 cm',14],['BC','?',14]]})},
  'The longest side is opposite the 90°: <b>longest² = side² + side²</b>.','So to find a shorter side, take the longest side squared and <b>subtract</b> the other side squared.',
  [['The two sides next to the right angle are 6 cm and 8 cm. Find the hypotenuse.',['10 cm','14 cm','√28 cm','48 cm'],0,'6² + 8² = 100, so 10 cm.'],['The hypotenuse is 25 cm and one side is 7 cm. Find the other side.',['24 cm','18 cm','√674 cm','32 cm'],0,'25² − 7² = 625 − 49 = 576, so 24 cm.']]],
 ['pi','Working with 22/7','22/7 × 7 × 7 = ?',['154','49','22','44'],0,null,
  '<b>Cancel first</b>: a 7 on top and a 7 below make 1.','Dividing by 7 and multiplying by 7 undo each other. So 22/7 × 7 × 7 = 22 × 7 = 154.',
  [['2 × 22/7 × 14 = ?',['88','44','176','28'],0,'14 ÷ 7 = 2, so 2 × 22 × 2 = 88.'],['22/7 × 3.5 × 3.5 = ?',['38.5','11','77','24.5'],0,'3.5 ÷ 7 = 0.5, so 22 × 0.5 × 3.5 = 38.5.']]],
 ['circ','Circumference and area of a circle','A circle has radius 7 cm. Find its circumference. (π = 22/7)',['44 cm','154 cm','22 cm','88 cm'],0,
  ()=>({w:320,h:230,c:[[160,115,82]],p:{O:[160,115],A:[242,115]},s:'OA',len:[['OA','7 cm',-14]],hide:'A'}),
  'Circumference <b>C = 2πr</b> (the length round). Area <b>A = πr²</b> (the space inside).','C ÷ d is the same number π for every circle, so C = πd = 2πr. Cut the circle into thin slices and line them up: they make a rectangle πr long and r high, so the area is πr².',
  [['A circle has radius 7 cm. Find its area.',['154 cm²','44 cm²','49 cm²','308 cm²'],0,'22/7 × 7 × 7 = 154 cm².'],['A circle has circumference 88 cm. Find its radius.',['14 cm','28 cm','7 cm','44 cm'],0,'2 × 22/7 × r = 88, so r = 88 × 7 ÷ 44 = 14 cm.']]],
 ['sq','Squares and square roots','√196 = ?',['14','16','98','13'],0,null,
  'The square root undoes the square: <b>√(a²) = a</b>. Learn the squares from 1² to 25².','14 × 14 = 196, so √196 = 14. To check a root, square your answer.',
  [['√625 = ?',['25','35','125','15'],0,'25 × 25 = 625.'],['√(9² + 12²) = ?',['15','21','√21','108'],0,'81 + 144 = 225 and √225 = 15.']]],
 ['cube','Cubes and cube roots','4³ = ?',['64','12','16','81'],0,null,
  '<b>a³ = a × a × a</b>. The cube root ∛ undoes it: ∛(a³) = a.','A cube of edge 4 is 4 layers of 4 × 4 unit cubes: 4 × 16 = 64 unit cubes.',
  [['∛125 = ?',['5','25','15','√125'],0,'5 × 5 × 5 = 125.'],['∛1000 = ?',['10','100','33.3','√1000'],0,'10 × 10 × 10 = 1000.']]],
 ['dec','Multiplying decimals','2.5 × 1.2 × 4 = ?',['12','1.2','120','7.7'],0,null,
  'Multiply as whole numbers, then count the decimal places. Better still: <b>pair numbers that make easy products</b>.','2.5 × 4 = 10 first, then 10 × 1.2 = 12. The order does not change a product, so choose the easy order.',
  [['0.25 × 0.4 = ?',['0.1','1','0.01','0.65'],0,'25 × 4 = 100, with 3 decimal places in all: 0.100 = 0.1.'],['1.5 × 0.2 × 10 = ?',['3','0.3','30','1.7'],0,'1.5 × 0.2 = 0.3, then × 10 = 3.']]],
 ['ratio','Ratios','The sides of a box are in the ratio 3 : 4 : 5 and add up to 36 cm. Find the longest side.',['15 cm','12 cm','9 cm','5 cm'],0,null,
  'For a ratio a : b : c, write the parts as <b>ax, bx, cx</b> and find x.','3x + 4x + 5x = 12x = 36, so x = 3. The longest side is 5x = 15 cm.',
  [['Two lengths are in the ratio 2 : 5. The smaller is 8 cm. Find the larger.',['20 cm','40 cm','13 cm','16 cm'],0,'2x = 8, so x = 4 and 5x = 20 cm.'],['Simplify 75 : 196 — can it be simplified?',['No, it is already in simplest form','25 : 49','3 : 8','15 : 39'],0,'75 = 3 × 5 × 5 and 196 = 2 × 2 × 7 × 7 share no factor.']]],
 ['eqn','Simple equations','12h = 180. Find h.',['15','168','192','1.5'],0,null,
  'Do the <b>same thing to both sides</b>, so the two sides stay equal.','Think of a balance: divide both pans by 12 and it stays level. h = 180 ÷ 12 = 15.',
  [['2πr × 10 = 440 with π = 22/7. Find r.',['7','14','22','3.5'],0,'2 × 22/7 × r × 10 = 440 gives 440r/7 = 440, so r = 7.'],['⅓ × 66 × h = 330. Find h.',['15','5','10','22'],0,'22h = 330, so h = 15.']]],
 ['trap','Area of a trapezium and a rhombus','A trapezium has parallel sides 8 cm and 12 cm, 5 cm apart. Find its area.',['50 cm²','100 cm²','25 cm²','480 cm²'],0,
  ()=>F({A:[100,70],B:[220,70],C:[280,180],D:[40,180],H:[100,180]},{s:'ABCDA',d:'AH',ra:'AHC',len:[['AB','8 cm',-14],['DC','12 cm',14],['AH','5 cm',-22]],hide:'ABCDH'}),
  'Trapezium: <b>½ × (sum of the parallel sides) × the distance between them</b>. Rhombus: <b>½ × d₁ × d₂</b>.','Two copies of the trapezium, one turned over, make a parallelogram with base (8 + 12) and height 5. One trapezium is half of it.',
  [['A rhombus has diagonals 10 cm and 6 cm. Find its area.',['30 cm²','60 cm²','16 cm²','15 cm²'],0,'½ × 10 × 6 = 30 cm².'],['A trapezium has parallel sides 6 m and 10 m, 4 m apart. Find its area.',['32 m²','64 m²','20 m²','240 m²'],0,'½ × 16 × 4 = 32 m².']]]);
QUICK.push('rect','tri','units','pyth','pi','circ');

/* ---------- How the parts are related ---------- */
const BIGBOX=SOL.box(6,6,6).V,BIGCYL=SOL.cylinder(7,10).V,BIGCONE=SOL.cylinder(9,12).V,BIGSPH=solPts(SOL.sphere(6));
const fo={w:300,h:220};
Object.assign(RELS,{
 cubeV:{t:'Edge, surface and volume of a cube',needs:'the edge a',rel:'TSA = 6a², V = a³',
  x:['a',1,6,0.5,2,' cm'],out:v=>[['edge a',v+' cm'],['total surface area 6a²',fx(6*v*v)+' cm²'],['volume a³',fx(v*v*v)+' cm³']],
  ift:'Double the edge → the surface area is 4 times and the volume is 8 times.<br>Area uses two lengths (a²); volume uses three (a³).',
  q:['The edge of a cube doubles. What happens to its volume?',['It doubles','It becomes 4 times','It becomes 8 times','It becomes 6 times'],2,'V = a³, so (2a)³ = 8a³.'],
  f:v=>fBox(v,v,v,Object.assign({lbl:{l:v+' cm',b:false,h:false},fitPts:BIGBOX},fo))},
 boxH:{t:'Height and volume of a cuboid',needs:'length, breadth and height',rel:'V = l × b × h',
  x:['h',1,8,0.5,2,' cm'],out:v=>[['l × b','5 × 3 = 15 cm²'],['h',v+' cm'],['V = 15 × h',fx(15*v)+' cm³'],['LSA = 2(l + b)h',fx(16*v)+' cm²']],
  ift:'Keep the base, change the height: the volume grows in step with h (twice the height → twice the volume).<br>Every layer 1 cm thick holds the same 15 cm³.',
  q:['A box keeps its base and its height is made 3 times. Its volume becomes',['3 times','9 times','27 times','the same'],0,'V = (base area) × h. Only h changed, 3 times.'],
  f:v=>fBox(5,3,v,Object.assign({lbl:{l:'5 cm',b:'3 cm',h:'h'},fitPts:SOL.box(5,3,8).V},fo))},
 cylR:{t:'Radius and volume of a cylinder',needs:'the radius r and the height h',rel:'V = πr²h, CSA = 2πrh',
  x:['r',1,7,0.5,3.5,' cm'],out:v=>[['r',v+' cm'],['h','10 cm'],['CSA = 2πrh',fx(2*P7*v*10)+' cm²'],['V = πr²h',fx(P7*v*v*10)+' cm³']],
  ift:'Double the radius → the curved surface doubles, but the volume becomes 4 times.<br>r is squared in the volume, not in the curved surface.',
  q:['The radius of a cylinder doubles and the height stays the same. Its volume becomes',['2 times','4 times','8 times','the same'],1,'V = πr²h: (2r)² = 4r².'],
  f:v=>fCyl(v,10,{r:'r',h:'10 cm'},Object.assign({fitPts:BIGCYL},fo))},
 cylH:{t:'Height and curved surface of a cylinder',needs:'the radius r and the height h',rel:'CSA = 2πrh',
  x:['h',2,12,1,4,' cm'],out:v=>[['r','3.5 cm'],['h',v+' cm'],['CSA = 2πrh',fx(2*P7*3.5*v)+' cm²'],['V = πr²h',fx(P7*12.25*v)+' cm³']],
  ift:'Keep the radius, change the height: the curved surface and the volume both grow in step with h.<br>The label of a taller tin is a longer rectangle of the same width 2πr.',
  q:['A tin keeps its radius and is made twice as tall. Its label (curved surface) becomes',['twice as big','4 times as big','the same','half as big'],0,'CSA = 2πrh. Only h changed.'],
  f:v=>fCyl(3.5,v,{r:'3.5',h:'h'},Object.assign({fitPts:SOL.cylinder(3.5,12).V},fo))},
 slant:{t:'Radius, height and slant height of a cone',needs:'two of r, h and l',rel:'l² = r² + h²',
  x:['r',1,9,1,5,' cm'],out:v=>[['r',v+' cm'],['h','12 cm'],['l = √(r² + 12²)',fx(Math.sqrt(v*v+144))+' cm'],['CSA = πrl',fx(P7*v*Math.sqrt(v*v+144))+' cm²']],
  ift:'r, h and l make a right triangle with l the longest side.<br>l is always more than h and more than r.',
  q:['A cone has r = 5 cm and h = 12 cm. Its slant height is',['13 cm','17 cm','7 cm','√119 cm'],0,'l = √(25 + 144) = √169 = 13 cm.'],
  f:v=>fCone(v,12,{r:'r',h:'12',l:'l'},Object.assign({fitPts:BIGCONE},fo))},
 cone3:{t:'A cone and a cylinder on the same base',needs:'the same radius and the same height',rel:'cone = ⅓ × cylinder',
  x:['cones poured',0,3,1,0,''],out:v=>[['cones of water poured',v],['cylinder filled',v==3?'full':v+'/3'],['cone','⅓πr²h'],['cylinder','πr²h']],
  ift:'Three cones of water fill the cylinder exactly.<br>So V(cone) = ⅓ × V(cylinder) = ⅓πr²h.',
  q:['How many cones of water fill a cylinder with the same base and the same height?',['2','3','4','It depends on the radius'],1,'A cone is one third of its cylinder, for every radius and height.'],
  f:v=>SVF(`${solidSVG(SOL.cylinder(3,6),fitView(SOL.cylinder(3,6).V,300,220,{yaw:30,tilt:22,pad:40}),{op:.25})}${(()=>{const vw=fitView(SOL.cylinder(3,6).V,300,220,{yaw:30,tilt:22,pad:40});return v?solidSVG(SOL.cylinder(3,6*v/3),vw,{fill:{lat:'#93C5FD',base:'#BFDBFE'},op:.7}):''})()}`,300,220)},
 sphR:{t:'Radius, surface and volume of a sphere',needs:'the radius r',rel:'S = 4πr², V = 4/3 πr³',
  x:['r',1,6,0.5,3,' cm'],out:v=>[['r',v+' cm'],['surface 4πr²',fx(4*P7*v*v)+' cm²'],['volume 4/3 πr³',fx(4/3*P7*v*v*v)+' cm³']],
  ift:'Double the radius → the surface is 4 times and the volume 8 times.<br>That is why one big ball holds as much as 8 balls of half its radius.',
  q:['The radius of a ball is halved. Its volume becomes',['half','one quarter','one eighth','the same'],2,'(r/2)³ = r³/8.'],
  f:v=>fSph(v,{r:'r'},Object.assign({fitPts:BIGSPH},fo))},
 rise:{t:'A solid in water: volume and rise',needs:'the volume of the solid and the base area of the tank',rel:'rise = V ÷ base area',
  x:['edge of the cube',2,10,1,5,' cm'],out:v=>[['cube volume',v*v*v+' cm³'],['tank base','20 cm × 20 cm = 400 cm²'],['rise = V ÷ 400',fx(v*v*v/400)+' cm']],
  ift:'The water climbs by exactly the volume of the solid spread over the base of the tank.<br>A wider tank → a smaller rise.',
  q:['A cube of edge 10 cm goes under water in a tank of base 400 cm². The water rises by',['2.5 cm','25 cm','10 cm','0.25 cm'],0,'1000 ÷ 400 = 2.5 cm.'],
  f:v=>{const hw=6+v*v*v/400,cube=SOL.box(v,v,v);cube.V=cube.V.map(p=>[p[0]+10-v/2,p[1],p[2]+10-v/2]);return fBox(20,20,12,Object.assign({lbl:{l:'20 cm',b:'20 cm',h:false},fitPts:SOL.box(20,20,12).V,op:.15,extra:vw=>solidSVG(SOL.box(20,20,hw),vw,{fill:{lat:'#93C5FD',top:'#BFDBFE',base:'#BFDBFE',front:'#93C5FD',side:'#93C5FD'},op:.45,noHidden:1})+solidSVG(cube,vw,{op:.95})},fo))}},
 melt:{t:'Melting one ball into small balls',needs:'both radii',rel:'number = (R ÷ r)³',
  x:['small radius r',0.5,3,0.5,1,' cm'],out:v=>[['big ball R','6 cm'],['small ball r',v+' cm'],['number = (6 ÷ r)³',fx(Math.pow(6/v,3))]],
  ift:'Volume is kept, so the number of small balls = (R ÷ r)³.<br>Half the radius → 8 times as many balls, not 2 times.',
  q:['A ball of radius 6 cm is melted into balls of radius 2 cm. How many?',['3','9','27','36'],2,'(6 ÷ 2)³ = 27.'],
  f:v=>fSph(6,{r:'R'},Object.assign({fitPts:BIGSPH},fo))},
 sheet:{t:'Rolling a sheet into a cylinder',needs:'which side goes round',rel:'side round = 2πr; other side = h',
  x:['side that goes round',22,88,22,44,' cm'],out:v=>[['sheet',`${v} cm × 20 cm`],['radius r = side ÷ 2π',fx(v*7/44)+' cm'],['h','20 cm'],['V = πr²h',fx(P7*Math.pow(v*7/44,2)*20)+' cm³']],
  ift:'The side that goes round becomes 2πr. Roll the same sheet the other way and you get a different cylinder.<br>The curved surface is always the area of the sheet.',
  q:['A sheet 44 cm × 20 cm is rolled so that the 44 cm side goes round. The radius is',['7 cm','14 cm','3.5 cm','22 cm'],0,'2πr = 44, so r = 7 cm.'],
  f:v=>fCyl(v*7/44,20,{r:'r',h:'20 cm'},Object.assign({fitPts:SOL.cylinder(14,20).V},fo))}});
RELORD.push('cubeV','boxH','cylR','cylH','sheet','slant','cone3','sphR','rise','melt');

/* ---------- Which formula do I need? the groups ---------- */
WG_GRP.push(['vol','You need a volume or a capacity','How much space, how many litres, how many pieces fit, how high the water rises, the mass of a solid.'],
 ['area','You need an area','Paint, cloth, canvas, tiles, a label, the cost of covering a surface.'],
 ['len','You need a length','An edge, a diagonal, a radius, a slant height, the height of a heap.'],
 ['count','You need to count','Faces, edges and vertices of a prism or a pyramid.']);

/* ---------- the games on the Play & Test page ---------- */
GAMES.push(['gs1','🧊 Face, edge, vertex'],['gs2','📦 Box builder'],['gs3','🚰 Litre race'],['gs4','🔺 Prism quick-fire'],['gs5','🥫 Can calculator'],['gs6','🍦 Cone quick-fire'],['gs7','⚽ Ball race']);

/* ---------- curriculum level of each lesson: [level, grade, tools it is built on] ---------- */
Object.assign(CUR,{
 m1c1:['core','6'],m1c2:['core','6'],m1c3:['core','7'],m1c4:['core','7'],m1c5:['core','6'],m1c6:['core','6'],
 m2c1:['core','6'],m2c2:['core','7'],m2c3:['core','7'],m2c4:['core','7'],m2c5:['fdn','8','Pythagoras'],m2c6:['fdn','8','ratios and squares and cubes'],m2c7:['core','7'],
 m3c1:['core','7'],m3c2:['fdn','9','cubes and cube roots'],m3c3:['core','7'],m3c4:['fdn','8','volume of a cuboid'],m3c5:['fdn','8','speed × time = distance'],m3c6:['fdn','8','mass = volume × density'],
 m4c1:['fdn','8','areas of triangles, rhombuses and trapeziums'],m4c2:['fdn','8','perimeter'],m4c3:['fdn','9','Heron’s formula'],m4c4:['ext',null,'the area of an equilateral triangle'],
 m5c1:['core','8'],m5c2:['fdn','8','the circumference 2πr'],m5c3:['fdn','8','the area πr²'],m5c4:['fdn','8','the circumference 2πr'],m5c5:['fdn','9','the area of a ring'],m5c6:['fdn','9','the curved surface of a cylinder'],m5c7:['fdn','9','ratios and squares'],
 m6c1:['fdn','9','Pythagoras'],m6c2:['fdn','9','the area of a sector'],m6c3:['fdn','9','the volume of a cylinder'],m6c4:['fdn','9','Pythagoras'],m6c5:['fdn','9','ratios and squares'],m6c6:['ext',null,'Pythagoras'],
 m7c1:['fdn','9'],m7c2:['fdn','9','the curved surface of a cylinder'],m7c3:['fdn','9','cubes and cube roots'],m7c4:['fdn','9','cubes and cube roots'],m7c5:['fdn','9','the volume of a cylinder and a cone'],m7c6:['ext',null,'the volume of a cylinder']});

/* ---------- for teachers: each module's foundations and reasoning ---------- */
Object.assign(CUR_MOD,{
 1:{pre:'Names of flat shapes (triangle, rectangle, pentagon, hexagon, circle); what a line segment and a corner are.',tools:[],from:[],reason:'Name a solid by how it is built (two equal bases joined by side faces = a prism) and count its parts with a rule, not by touching each one.',ext:'Euler’s rule F + V − E = 2 for prisms and pyramids, and the reverse: find n from the number of edges.'},
 2:{pre:'Area of a rectangle; multiplication of decimals; changing cm to m.',tools:['svt1','svt3'],from:['m1c2','m1c6'],reason:'See the volume as layers of unit cubes and the surface as a net of six rectangles. Decide from the words whether a question wants the walls, the whole skin or the space inside.',ext:'Ratios: k times every edge makes the area k² times and the volume k³ times; open boxes and boxes with thick walls.'},
 3:{pre:'Volume of a cuboid; units of capacity; speed = distance ÷ time.',tools:['svt3','svt4'],from:['m2c1','m1c6'],reason:'One idea runs the whole module: volume is kept. Melting, pouring, dropping a stone in and water flowing all keep the volume the same.',ext:'Bricks with cement, coins melted into blocks, a field raised with the earth from a pit, water through a canal.'},
 4:{pre:'Areas of triangles, rhombuses, trapeziums and composite shapes; perimeter.',tools:['svt1'],from:['m2c1','m2c2'],reason:'A cuboid is just one prism. Every prism has V = base area × height and LSA = perimeter × height.',ext:'Heron’s formula for a triangle base and the regular hexagonal prism.'},
 5:{pre:'Circumference and area of a circle with π = 22/7.',tools:['svt2','svt6'],from:['m1c5','m4c1'],reason:'A cylinder is a prism with a circle for a base: the same two rules, V = base × h and CSA = perimeter × h, become πr²h and 2πrh.',ext:'Hollow pipes, rolled sheets, rollers and wound wire, and ratio rules.'},
 6:{pre:'Pythagoras; the area of a sector of a circle.',tools:['svt5','svt2'],from:['m5c3','m5c2'],reason:'Unroll the curved surface into a sector to see πrl. Three cones of water fill the cylinder, so V = ⅓πr²h.',ext:'Tents, heaps and canvas; ratios; the slant height of a bucket (frustum).'},
 7:{pre:'Cubes and cube roots; the volume of a cylinder and a cone.',tools:['svt4','svt6'],from:['m5c2','m6c3'],reason:'The sphere’s surface equals the curved surface of the cylinder round it (4πr²); its volume is ⅔ of that cylinder.',ext:'Hollow spheres and bowls, spheres with other solids (1 : 2 : 3) and the torus.'}});

/* ---------- the pilot kit for teachers ---------- */
TRIAL.push(
 {t:'Find the way',min:5,ask:'Open the site and find <b>Module 5, Lesson 3</b> (the volume of a cylinder).',watch:['Did the child find it without help?','Which way did they go: the menu, All lessons, or search?'],rec:['Found it: alone / with a hint / not found','Time taken: ____ min']},
 {t:'Learn one lesson alone',min:15,ask:'Work through all eight stages of the lesson. Do not help unless the child is stuck for more than 2 minutes.',watch:['Did they try the Explore puzzle before looking at the rule?','In Notice, did they make a guess before the rule appeared?','Did they read the “Property” box and the “When to use it” card?','Did they pass the 3-question check?'],rec:['Check: ___ of 3 right the first time','Where they slowed down or skipped: ________________']},
 {t:'Say it back',min:2,ask:'Close the screen. Ask: “What did you learn? Which ideas is it built on?”',watch:['Did they say it is a property (always true), not just a formula?','Did they say V = base area × height, with the base a circle?','Could they say WHY (a cylinder is a stack of circular layers, like a prism)?'],rec:['Said it correctly: yes / partly / no','Their words: ________________']},
 {t:'Use it in a new problem (on paper)',min:10,ask:'<b>Problem 1.</b> A tin has radius 7 cm and height 10 cm. How many cm³ does it hold?<br><b>Problem 2 (unfamiliar).</b> A cylindrical tank of radius 1.4 m is filled by a pipe that pours 616 litres a minute. How long does it take to fill it to a depth of 2 m?',watch:['Did they draw and label a figure first (S·C·A·N·C)?','Did they square the radius?','In Problem 2, did they change m³ to litres before dividing?'],rec:['Problem 1: ____ (answer 1540 cm³)','Problem 2: ____ (answer 12.32 m³ = 12 320 L, so 20 minutes)']},
 {t:'When stuck',min:3,ask:'Note what the child did the moment they got stuck.',watch:['Did they open “Which formula do I need?”, ask Asha Ma’am, or use a hint?','Did that help them to continue on their own?'],rec:['Used: ________________','It helped: yes / partly / no']},
 {t:'IIT Foundation challenge',min:8,ask:'Back on the site, open the IIT Foundation challenge at the end of the lesson.',watch:['Did they attempt all three questions?','Did they read the working after a wrong answer?'],rec:['Challenge: ___ of 3 right the first time (2 = mastered)']});
Object.assign(PILOT,{
 before:[['A rectangle is 8 cm by 5 cm. Find its area.','40 cm²'],['A circle has radius 7 cm. Find its area. (π = 22/7)','154 cm²'],['Change 2.4 m to centimetres.','240 cm'],['22/7 × 14 × 14 = ?','616'],['Draw a tin. Mark its radius and its height.','Check the radius is across the top circle and the height goes straight up.']],
 after:[['Concept','In your own words: how do you find the volume of a cylinder? Why does that work?','Base area × height = πr²h, because the cylinder is a stack of equal circles, just like a prism is a stack of equal bases.'],
  ['Application','A cylinder has radius 3.5 cm and height 12 cm. Find its volume.','22/7 × 3.5 × 3.5 × 12 = 462 cm³.'],
  ['Unfamiliar problem','Two tins have equal volumes. The first has radius 7 cm and height 4 cm. The second has radius 14 cm. Find its height.','Equal πr²h: 49 × 4 = 196 × h, so h = 1 cm.']],
 week:[['Without opening the lesson: a cylinder has radius 7 cm and height 5 cm. Find its volume.','770 cm³'],
  ['The radius of a cylinder is doubled and its height is halved. What happens to its volume?','It doubles: 2² × ½ = 2.'],
  ['Which rule did you use? Say it in one sentence.','Volume of a cylinder = area of the base × height = πr²h.']]});
});

/* the 3D lab page: one solid lab for each kind of solid */
WG.solidLabs=h=>{const K=[['box','Cuboid'],['prism','Triangular prism'],['cyl','Cylinder'],['cone','Cone'],['sph','Sphere'],['hemi','Hemisphere']];
 h.innerHTML=`<div class="tabs" role="tablist">${K.map(([k,t],i)=>`<button class="pill${i?'':' on'}" data-k="${k}" role="tab" aria-selected="${!i}">${t}</button>`).join('')}</div><div class="sl3"></div>`;
 const box=$('.sl3',h);const show=k=>{$$('.pill',h).forEach(b=>{const on=b.dataset.k==k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});lab3(box,k)};
 $$('.pill',h).forEach(b=>b.onclick=()=>show(b.dataset.k));show('box')};
function lab3(box,k){const P7=22/7,fx=n=>(Math.round(n*100)/100).toString(),tb=R=>`<table class="rel-tb">${R.map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>`;
 const tri=a=>[[0,-a/Math.sqrt(3)],[a/2,a/(2*Math.sqrt(3))],[-a/2,a/(2*Math.sqrt(3))]];
 const D={box:{c:rng('l','Length l',2,10,6,1,' cm')+rng('b','Breadth b',2,10,4,1,' cm')+rng('h','Height h',1,10,3,1,' cm'),mk:v=>SOL.box(v.l,v.b,v.h),ctr:v=>[v.l/2,v.h/2,v.b/2],sz:v=>Math.max(v.l,v.b,v.h)*1.6,nm:'cuboid',
   rd:v=>[['Volume l × b × h',fx(v.l*v.b*v.h)+' cm³'],['Lateral surface 2(l + b)h',fx(2*(v.l+v.b)*v.h)+' cm²'],['Total surface 2(lb + bh + hl)',fx(2*(v.l*v.b+v.b*v.h+v.h*v.l))+' cm²'],['Diagonal √(l² + b² + h²)',fx(Math.sqrt(v.l*v.l+v.b*v.b+v.h*v.h))+' cm']]},
  prism:{c:rng('a','Side of the base a',2,8,4,1,' cm')+rng('h','Height h',2,10,6,1,' cm'),mk:v=>SOL.prism(tri(v.a),v.h),ctr:v=>[0,v.h/2,0],sz:v=>Math.max(v.a,v.h)*1.6,nm:'triangular prism',
   rd:v=>{const B=Math.sqrt(3)/4*v.a*v.a;return[['Base area (√3/4)a²',fx(B)+' cm²'],['Volume = base area × h',fx(B*v.h)+' cm³'],['Lateral surface = perimeter × h',fx(3*v.a*v.h)+' cm²'],['Total surface = LSA + 2 × base',fx(3*v.a*v.h+2*B)+' cm²']]}},
  cyl:{c:rng('r','Radius r',1,7,3.5,.5,' cm')+rng('h','Height h',1,12,6,1,' cm'),mk:v=>SOL.cylinder(v.r,v.h),ctr:v=>[0,v.h/2,0],sz:v=>Math.max(2*v.r,v.h)*1.5,nm:'cylinder',
   rd:v=>[['Volume πr²h',fx(P7*v.r*v.r*v.h)+' cm³'],['Curved surface 2πrh',fx(2*P7*v.r*v.h)+' cm²'],['Total surface 2πr(h + r)',fx(2*P7*v.r*(v.h+v.r))+' cm²']]},
  cone:{c:rng('r','Radius r',1,7,3,.5,' cm')+rng('h','Height h',1,12,4,1,' cm'),mk:v=>SOL.cone(v.r,v.h),ctr:v=>[0,v.h/2,0],sz:v=>Math.max(2*v.r,v.h)*1.5,nm:'cone',
   rd:v=>{const l=Math.sqrt(v.r*v.r+v.h*v.h);return[['Slant height l = √(r² + h²)',fx(l)+' cm'],['Volume ⅓πr²h',fx(P7*v.r*v.r*v.h/3)+' cm³'],['Curved surface πrl',fx(P7*v.r*l)+' cm²'],['Total surface πr(l + r)',fx(P7*v.r*(l+v.r))+' cm²']]}},
  sph:{c:rng('r','Radius r',1,7,3.5,.5,' cm'),mk:v=>SOL.sphere(v.r),ctr:v=>[0,0,0],sz:v=>2*v.r*1.5,nm:'sphere',
   rd:v=>[['Surface 4πr²',fx(4*P7*v.r*v.r)+' cm²'],['Volume 4/3 πr³',fx(4/3*P7*Math.pow(v.r,3))+' cm³']]},
  hemi:{c:rng('r','Radius r',1,7,3.5,.5,' cm'),mk:v=>SOL.hemi(v.r),ctr:v=>[0,v.r/2,0],sz:v=>2*v.r*1.5,nm:'hemisphere',
   rd:v=>[['Curved surface 2πr²',fx(2*P7*v.r*v.r)+' cm²'],['Total surface 3πr²',fx(3*P7*v.r*v.r)+' cm²'],['Volume ⅔ πr³',fx(2/3*P7*Math.pow(v.r,3))+' cm³']]}}[k];
 box.innerHTML='';solidLab(box,{controls:D.c,fit:v=>({ctr:D.ctr(v),size:7.5}),label:v=>'A '+D.nm,
  draw:(v,vw)=>solidSVG(D.mk(v),vw,{}),read:v=>tb(D.rd(v))+'<small>Every number is worked out from the measurements you set (π = 22/7).</small>'})}
