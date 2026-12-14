'use strict';
/* =====================================================================
   Surface area and volume – 1 · the book's questions (Objective Book, pp. 214–241).
   Modules 1 and 2. Every answer was worked out again; where the book's key is
   wrong, the question carries a note saying what the key says and why.
   ===================================================================== */
topicPack('sav7',()=>{
const f=(l,b,h,lbl,o)=>fBox(l,b,h,Object.assign({lbl,w:220,h:170},o||{}));
/* ---------------- Module 1 · Solids and their parts ---------------- */
BQ({m:1,L:2,t:'S',f:'ar',ref:'Level II · Student Task · Q9',
 q:'<b>Assertion (A):</b> If a pyramid has an n-sided base, then it has 2n edges.<br><b>Reason (R):</b> If the base of a prism is a pentagon, then it is called a hexagonal prism.',a:2,
 h1:'Count the edges of a pyramid: round the base, and up to the apex.',h2:'A prism is named by its base.',
 sol:['A: n edges round the base + n edges to the apex = 2n. True.','R: a pentagon base makes a <b>pentagonal</b> prism. False.','A true, R false → option 3.'],fig:fSol(SOL.pyramid(ngonSide(5,2.6),3.2),{w:220,h:170})});
BQ({m:1,L:3,t:'S',f:'ar',ref:'Level III · Student Task · Q9',
 q:'<b>Assertion (A):</b> If the base of a pyramid is a rectangle, then it is called a cuboid.<br><b>Reason (R):</b> The volume of a cuboid is lbh cu units.',a:3,
 note:'This question is corrected. The book prints Reason (R) as “the volume of a cuboid is 2(lb + bh + lh)”, which is false; here R uses the correct volume, lbh.',
 h1:'How many bases does a pyramid have? How many does a cuboid have?',h2:'Is lbh the volume of a cuboid?',
 sol:['A: a pyramid with a rectangle base is a <b>rectangular pyramid</b> — it has one base and an apex. A cuboid has two bases. A is false.','R: V = l × b × h. R is true.','A false, R true → option 4.'],fig:fSol(SOL.pyramid([[-2,-1.4],[2,-1.4],[2,1.4],[-2,1.4]],3),{w:220,h:170})});
BQ({m:1,L:2,t:'T',f:'match',ref:'Level II · Teacher Task · Q20',
 q:'Match each description in List I with the solid it makes in List II.',
 left:['A rectangle rotating about one of its sides','A semicircle rotating about its diameter','A right-angled triangle rotating about its base (a side next to the right angle)','A sheet made of six squares, folded'],
 right:['Cone','Cube','Cylinder','Sphere'],a:[2,3,0,1],
 h1:'Imagine each point of the shape drawing a circle round the turning line.',h2:'Six equal squares fold into a closed box with equal edges.',
 sol:['P: rectangle → cylinder.','Q: semicircle → sphere.','R: right triangle → cone.','S: six squares → cube.','P–3, Q–4, R–1, S–2 (option 2 in the book).']});
BQ({m:1,L:3,t:'T',f:'ar',ref:'Level III · Teacher Task · Q13',
 q:'<b>Assertion (A):</b> A cone is a solid figure.<br><b>Reason (R):</b> A cone is generated when a rectangular sheet is rotated about its axis.',a:2,
 note:'The book’s key says option 1. That key is not correct — the working shows why.',
 h1:'Does a cone have length, breadth and height?',h2:'Which flat shape turns into a cone?',
 sol:['A: a cone occupies space — it is a solid. True.','R: rotating a rectangle about a side makes a <b>cylinder</b>. A cone comes from a right triangle. False.','A true, R false → option 3.']});
/* ---------------- Module 2 · Cuboid and cube ---------------- */
BQ({m:2,L:1,t:'T',f:'mcq',ref:'Level I · Teacher Task · Q2',
 q:'A cuboidal wooden box has inner dimensions 115 cm, 75 cm and 35 cm, and the wood is 2.5 cm thick. Then the volume of the wood is',o:['80,000 cu. cm','82,125 cu. cm','84,000 cu. cm','85,000 cu. cm'],a:1,
 h1:'Find the outer dimensions: add 2 × 2.5 cm to each.',h2:'Wood = outer volume − inner volume.',
 sol:['Outer: 115 + 5 = 120, 75 + 5 = 80, 35 + 5 = 40 cm (a closed box).','Outer volume = 120 × 80 × 40 = 384 000 cm³.','Inner volume = 115 × 75 × 35 = 301 875 cm³.','Wood = 384 000 − 301 875 = <b>82 125 cm³</b>.'],fig:f(120,80,40,{l:'115 inside',b:'75',h:'35'})});
BQ({m:2,L:1,t:'T',f:'mcq',ref:'Level I · Teacher Task · Q7',
 q:'If the length of the diagonal of a cube is √12 cm, then the volume of the cube is',o:['8√12 cm³','8 cm³','16√2 cm³','16 cm³'],a:1,
 h1:'Diagonal of a cube = a√3.',h2:'√12 = 2√3.',sol:['a√3 = √12 = 2√3 → a = 2 cm.','V = 2³ = <b>8 cm³</b>.']});
BQ({m:2,L:1,t:'T',f:'mcq',ref:'Level I · Teacher Task · Q8',
 q:'The length of the longest rod that can be placed in a room 20 m long, 16 m broad and 12 m high is',o:['20 m','16.4 m','48 m','28.2 m'],a:3,
 h1:'The longest rod lies along the diagonal.',h2:'√(20² + 16² + 12²).',sol:['d = √(400 + 256 + 144) = √800 ≈ 28.28 m.','So about <b>28.2 m</b>.'],fig:f(20,16,12,{l:'20 m',b:'16 m',h:'12 m'})});
BQ({m:2,L:1,t:'T',f:'mcq',ref:'Level I · Teacher Task · Q9',
 q:'The length of the diagonal of a cube is 14√3 cm. The volume of the cube is',o:['2744√3 cm³','2744 cm³','588 cm³','3528 cm³'],a:1,
 h1:'a√3 = 14√3.',h2:'Then cube a.',sol:['a = 14 cm.','V = 14³ = <b>2744 cm³</b>.']});
BQ({m:2,L:1,t:'T',f:'mcq',ref:'Level I · Teacher Task · Q10',
 q:'If the length, breadth and height of a cuboid are in the ratio 6 : 5 : 4 and the total surface area is 33300 cm², then the length, breadth and height (in cm) respectively are',o:['90, 85, 60','85, 75, 60','90, 75, 70','90, 75, 60'],a:3,
 h1:'Take the sides as 6x, 5x, 4x.',h2:'2(30x² + 20x² + 24x²) = 148x².',sol:['148x² = 33 300 → x² = 225 → x = 15.','Sides: 6 × 15 = 90, 5 × 15 = 75, 4 × 15 = 60 → <b>90, 75, 60</b>.']});
BQ({m:2,L:1,t:'S',f:'mcq',ref:'Level I · Student Task · Q4',
 q:'The area of the cardboard needed to make a closed box of size 20 cm × 10 cm × 8 cm will be',o:['500 cm²','600 cm²','520 cm²','880 cm²'],a:3,
 note:'This question is corrected. In the book none of the options (500, 600, 520, 620 cm²) is right, and the key says 520 cm²; option 4 has been changed.',
 h1:'A closed box: all 6 faces.',h2:'2(lb + bh + hl).',sol:['lb = 200, bh = 80, hl = 160.','TSA = 2 × 440 = <b>880 cm²</b>.'],fig:f(20,10,8,{l:'20 cm',b:'10 cm',h:'8 cm'})});
BQ({m:2,L:1,t:'S',f:'mcq',ref:'Level I · Student Task · Q6',
 q:'The floor of a rectangular hall has a perimeter of 20 m. If the cost of painting the four walls at the rate of ₹20 per m² is ₹2000, then the height of the hall is',o:['150 m','100 m','5 m','200 m'],a:2,
 note:'This question is corrected. In the book none of the options (150, 100, 50, 200 m) is right, and the key says 50 m; option 3 has been changed.',
 h1:'Area of the walls = cost ÷ rate.',h2:'Walls = perimeter of the floor × height.',sol:['Area painted = 2000 ÷ 20 = 100 m².','Perimeter × h = 100 → 20 × h = 100 → <b>h = 5 m</b>.']});
BQ({m:2,L:1,t:'S',f:'mcq',ref:'Level I · Student Task · Q11',
 q:'A solid cube is cut into two cuboids of equal volumes. Then the ratio of the total surface area of the given cube and that of one of the cuboids is',o:['1 : 3','2 : 3','3 : 1','3 : 2'],a:3,
 h1:'Each cuboid is a × a × a/2.',h2:'2(a² + a²/2 + a²/2).',sol:['Cube: 6a².','Cuboid a × a × a/2: 2(a² + a²/2 + a²/2) = 4a².','6a² : 4a² = <b>3 : 2</b>.'],fig:f(2,2,1,false)});
BQ({m:2,L:2,t:'T',f:'mcq',ref:'Level II · Teacher Task · Q5',
 q:'The length, breadth and height of a cuboid are 20 m, 24 m and 12 m respectively. The dimensions are increased by 15%, 25% and 50% respectively. Then the ratio between the volume of the original cuboid and the new cuboid is',o:['32 : 69','40 : 69','35 : 69','32 : 70'],a:0,
 h1:'New sides: 20 × 1.15, 24 × 1.25, 12 × 1.5.',h2:'Compare 20 × 24 × 12 with 23 × 30 × 18.',sol:['New sides: 23 m, 30 m, 18 m.','Old V = 5760; new V = 12 420.','5760 : 12 420 = <b>32 : 69</b> (divide both by 180).']});
BQ({m:2,L:2,t:'T',f:'multi',ref:'Level II · Teacher Task · Q11',
 q:'Each side of a cube is 11 cm. The volume of the cube is (tick all that are correct)',o:['1331','11³','12³','13³'],a:[0,1],
 note:'The book’s key gives only one option. Check every option — more than one can be correct.',
 h1:'V = a³.',h2:'Is 11³ the same number as 1331?',sol:['V = 11³ = 1331 cm³.','So both 1331 and 11³ are correct: <b>options 1 and 2</b>.']});
BQ({m:2,L:2,t:'T',f:'ar',ref:'Level II · Teacher Task · Q12',
 q:'<b>Assertion (A):</b> The external dimensions of a wooden box are 18 cm, 10 cm and 6 cm respectively and the thickness of the wood is 5 mm; then its internal volume is 765 cm³.<br><b>Reason (R):</b> If the external dimensions of a rectangular box are l, b and h and the thickness of its sides is x, then its internal volume is (l − 2x)(b − 2x)(h − 2x).',a:0,
 h1:'5 mm = 0.5 cm; subtract 2 × 0.5 from each side.',h2:'Did you use R to check A?',sol:['Inside: 17 × 9 × 5 = 765 cm³. A is true.','R is the rule for a closed box — true — and it is exactly what gives A.','Option 1.'],fig:f(18,10,6,{l:'18',b:'10',h:'6'})});
BQ({m:2,L:2,t:'S',f:'multi',ref:'Level II · Student Task · Q7',
 q:'The dimensions of a cuboid are in the ratio 3 : 4 : 5 and its total surface area is 3384 cm². The dimensions of the solid are (tick all that are correct)',o:['l = 18 cm','b = 24 cm','h = 30 cm','none of these'],a:[0,1,2],
 h1:'Sides 3x, 4x, 5x.',h2:'94x² = 3384.',sol:['2(12x² + 20x² + 15x²) = 94x² = 3384 → x = 6.','l = 18, b = 24, h = 30: <b>options 1, 2 and 3</b>.']});
BQ({m:2,L:2,t:'T',f:'comp',ref:'Level II · Teacher Task · Q14–16 (Comprehension I)',
 pass:'<b>Comprehension I:</b> A closed rectangular box has length, breadth and height 3 m, 2 m and 1 m respectively.',q:'Answer the three questions below.',
 subs:[{q:'(14) The cost of cloth to cover the box completely, if 1 m² of cloth costs ₹10, is',f:'mcq',o:['₹22','₹220','₹2200','₹200'],a:1},
  {q:'(15) The length of the longest rod that can be kept in the box is',f:'mcq',o:['3 m','√10 m','√12 m','√14 m'],a:3},
  {q:'(16) If one side (2 m × 1 m) of the box is removed, then the surface area of the remaining box is',f:'mcq',o:['22 m²','18 m²','20 m²','6 m²'],a:2}],
 note:'For (16) the book’s key says 22 m². That key is not correct — the working shows why.',
 h1:'TSA = 2(lb + bh + hl); diagonal √(l² + b² + h²).',h2:'(16): subtract only the face that is removed.',
 sol:['(14) TSA = 2(6 + 2 + 3) = 22 m² → 22 × 10 = <b>₹220</b>.','(15) √(9 + 4 + 1) = <b>√14 m</b>.','(16) 22 − 2 × 1 = <b>20 m²</b>.'],fig:f(3,2,1,{l:'3 m',b:'2 m',h:'1 m'})});
BQ({m:2,L:3,t:'T',f:'mcq',ref:'Level III · Teacher Task · Q4',
 q:'Each edge of a cube is increased by 50%. Then the percentage increase in the surface area of the cube is',o:['125','50','100','150'],a:0,
 h1:'New edge = 1.5a.',h2:'Area × 1.5².',sol:['New area = 6 × (1.5a)² = 2.25 × 6a².','Increase = 2.25 − 1 = 1.25 → <b>125%</b>.']});
BQ({m:2,L:3,t:'T',f:'multi',ref:'Level III · Teacher Task · Q11',
 q:'The dimensions of a cuboid are 15 cm × 12 cm × 10 cm. Then its volume and the length of its diagonal are (tick all that are correct)',o:['V = 1800 cm³','d = √469 cm','V = 1600 cm³','d = √460 cm'],a:[0,1],
 h1:'V = lbh; d = √(l² + b² + h²).',h2:'225 + 144 + 100.',sol:['V = 15 × 12 × 10 = 1800 cm³.','d = √(225 + 144 + 100) = √469 cm.','<b>Options 1 and 2</b>.'],fig:f(15,12,10,{l:'15',b:'12',h:'10'})});
BQ({m:2,L:3,t:'T',f:'multi',ref:'Level III · Teacher Task · Q12',
 q:'Each side of a dice measures 3 cm. The volume of the dice is (tick all that are correct)',o:['8 cu.cm','27 cu.cm','3 × 3 × 3 cu.cm','2 × 2 × 2 cu.cm'],a:[1,2],
 h1:'A dice is a cube.',h2:'a³ with a = 3.',sol:['V = 3³ = 27 cm³ = 3 × 3 × 3 cm³.','<b>Options 2 and 3</b>.']});
BQ({m:2,L:3,t:'S',f:'int',ref:'Level III · Student Task · Q16',
 q:'Three cubes of side 3 cm each are joined end to end to form a cuboid. The surface area of the resulting cuboid and the total surface area of the three cubes are in the ratio p : q, where p and q have no common factor. Then p = ',a:7,
 h1:'The cuboid is 9 × 3 × 3.',h2:'Three separate cubes: 3 × 6 × 9.',sol:['Cuboid: 2(27 + 9 + 27) = 126 cm².','Three cubes: 3 × 54 = 162 cm².','126 : 162 = 7 : 9 → <b>p = 7</b>.'],fig:f(9,3,3,{l:'9',b:'3',h:'3'})});
});
