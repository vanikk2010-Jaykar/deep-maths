'use strict';
/* =====================================================================
   Surface area and volume – 1: the v5 lesson shape, the same as Circles.
   The big question for every lesson, "How do I know?" for the five
   lessons that had none, misconceptions for the ten lessons that had
   none, a hands-on task for every lesson, the real-object pictures, and
   Label it / Given or find? for every lesson (figures drawn from their
   measurements with the solid kit).
   ===================================================================== */
topicPack('sav7',()=>{

Object.assign(BIGQ,{
 m1c1:'What makes a shape a solid, and how many faces does a brick really have?',
 m1c2:'What makes a solid a prism?',
 m1c3:'How can you count the faces, edges and corners of a prism without counting one by one?',
 m1c4:'What makes a pyramid different from a prism?',
 m1c5:'Which flat shape, turned round, makes a cylinder, a cone or a sphere?',
 m1c6:'When do you need cm², and when do you need cm³?',
 m2c1:'How do you find how much a box holds without filling it?',
 m2c2:'How much is the area of the four walls of a room?',
 m2c3:'How much card makes a whole box, and how much less without a lid?',
 m2c4:'How do you find the cost of painting or tiling?',
 m2c5:'What is the longest stick that fits inside a box?',
 m2c6:'If every side doubles, what happens to the area and the volume?',
 m2c7:'How much does a box with thick walls really hold inside?',
 m3c1:'How many small boxes fit inside a big one?',
 m3c2:'When a solid is melted and made into a new shape, what stays the same?',
 m3c3:'How many litres does a tank hold?',
 m3c4:'How far does the water rise when a stone goes in?',
 m3c5:'How much water flows through a pipe in one hour?',
 m3c6:'Two blocks are the same size. Why can one be heavier?',
 m4c1:'How do you find the volume of any prism?',
 m4c2:'How much material covers the sides of a prism?',
 m4c3:'How do you find the area of a triangle when you know only its three sides?',
 m4c4:'How can six triangles help you with a hexagonal prism?',
 m5c1:'What shape is the label of a tin when you peel it off?',
 m5c2:'How much material covers a cylinder, with and without its ends?',
 m5c3:'How much does a cylinder hold?',
 m5c4:'A sheet is rolled into a tube. Which side goes round?',
 m5c5:'How much metal is in a hollow pipe?',
 m5c6:'How much ground does a roller cover in one turn?',
 m5c7:'If a tin is twice as wide, does it hold twice as much?',
 m6c1:'How are the height, the radius and the slant height of a cone linked?',
 m6c2:'How much paper makes a cone-shaped cap?',
 m6c3:'Why does a cone hold one third of its cylinder?',
 m6c4:'How much cloth makes a conical tent?',
 m6c5:'If a cone is twice as wide and half as tall, does it hold more or less?',
 m6c6:'How long is the slanting side of a bucket?',
 m7c1:'What makes a sphere the same from every side?',
 m7c2:'How much leather covers a ball?',
 m7c3:'How much does a ball hold?',
 m7c4:'How much steel makes a bowl with thick walls?',
 m7c5:'Why do tennis balls fit their tube exactly?',
 m7c6:'How much rubber is in a swim ring?'});

Object.assign(WHEN,{
 m1c1:{t:'Length, breadth and height',g:'id',see:'Any object that takes up space: a brick, a box, a ball.',find:'Which measurements a solid has, and what its faces, edges and corners are.',words:'solid, face, edge, vertex, corner, length, breadth, height',care:'A face is a flat surface (a ball has a curved surface, not faces); an edge is where two faces meet; a vertex is a corner.'},
 m1c2:{t:'Two equal, parallel ends',g:'id',see:'A solid with the same shape at both ends, joined by rectangles: a pencil, a tent, a box.',find:'Whether a solid is a prism, and what its base is.',words:'prism, base, lateral face, “cross-section is the same”',care:'The base of a prism is its end shape, not the face it is standing on.'},
 m1c5:{t:'Flat shape turned round an axis',g:'id',see:'A round solid: a tin, a cone, a ball.',find:'Which flat shape makes it: a rectangle makes a cylinder, a right triangle a cone, a semicircle a sphere.',words:'cylinder, cone, sphere, “curved surface”, “rotated”, axis',care:'A cylinder has two flat faces and one curved face. A sphere has no edge at all.'},
 m5c1:{t:'The label is a rectangle: 2πr × h',g:'id',see:'A tin, pipe or pillar: two equal circles joined by a curved side.',find:'The radius, the height and the curved surface of a cylinder.',words:'cylinder, “right circular”, label, curved surface, base',care:'The length round the tin is 2πr, not 2r. The height is the straight side, not the slant.'},
 m7c1:{t:'Every point is r from the centre',g:'id',see:'A ball, a globe, a bead (sphere) or a bowl (hemisphere).',find:'The radius or diameter of a sphere, and whether it is a whole sphere or half.',words:'sphere, hemisphere, ball, “radius”, “diameter”, bowl',care:'A hemisphere has a flat circle on top. A sphere has none.'}});

MISC.push(
 {id:'S20',sec:'Solids and units',title:'A face, an edge and a corner are the same thing',think:'"A brick has 6 edges, because it has 6 sides."',feels:'In everyday talk, “side” can mean a face or an edge.',truth:'A face is a flat surface. An edge is where two faces meet. A vertex is a corner. A cuboid has 6 faces, 12 edges and 8 vertices.',check:'How many edges does a box have? (12.)',fix:'Hold a box. Put a finger on one face, run it along one edge, touch one corner. Count each kind separately.',c:['m1c1']},
 {id:'S21',sec:'Solids and units',title:'The base of a prism is the face it stands on',think:'"A tent lying on its side has a rectangle as its base."',feels:'We call the bottom of things the base.',truth:'The base of a prism is its end shape: the shape that stays the same all along it. A tent is a triangular prism, whichever way it lies.',check:'A pencil lies flat on a table. What is the base of this prism? (The hexagon at its end.)',fix:'Slice the solid like bread. The shape of every slice is the base.',c:['m1c2']},
 {id:'S22',sec:'Solids and units',title:'A sphere has one curved face, so it has one edge',think:'"Every solid has at least one edge."',feels:'Boxes and tins have edges, so all solids seem to.',truth:'A sphere has one curved surface and no edges or vertices. A cylinder has 2 edges (two circles), and a cone has 1.',check:'How many edges does a ball have? (None.)',fix:'Run a finger over a ball: it never meets a fold or a corner.',c:['m1c5','m7c1']},
 {id:'S23',sec:'Volume and capacity',title:'Speed of water is the same as the volume',think:'"Water flows at 2 m per second, so 2 m³ flows each second."',feels:'Both numbers describe the water, so they seem the same.',truth:'In one second the water moves 2 m along the pipe. The volume is the pipe’s cross-section area × 2 m.',check:'A pipe has a cross-section of 0.01 m². Water moves 2 m in a second. How much flows? (0.02 m³.)',fix:'Picture a long cylinder of water leaving the pipe each second. Its length is the speed; its volume needs the area too.',c:['m3c5']},
 {id:'S24',sec:'Prisms',title:'A regular hexagon is made of six squares',think:'"The area of a regular hexagon of side a is 6a²."',feels:'Six sides, so six of something with side a.',truth:'A regular hexagon splits into 6 equilateral triangles of side a. Its area is 6 × (√3/4)a².',check:'A hexagon of side 2 cm: is its area 24 cm² or 6√3 cm²? (6√3 cm².)',fix:'Join the centre to all six corners and look: six triangles, not six squares.',c:['m4c4']},
 {id:'S25',sec:'Cylinders',title:'One turn of a roller covers its two ends too',think:'"Area levelled in one turn = total surface area of the roller."',feels:'The whole roller seems to touch the ground.',truth:'Only the curved surface rolls on the ground. One turn levels 2πrh, not 2πr(h + r).',check:'Which part of a roller touches the road? (Only the curved surface.)',fix:'Roll a tin on wet sand and look at the print: one rectangle, no circles.',c:['m5c6']},
 {id:'S26',sec:'Cones',title:'Half the height gives half the volume, whatever the radius does',think:'"A cone twice as wide but half as tall holds the same."',feels:'Doubling one and halving the other seems to cancel.',truth:'The volume depends on r² × h. Doubling r multiplies it by 4; halving h divides by 2. Together: 2 times as much.',check:'Radius × 2, height ÷ 2. What happens to the volume? (It doubles.)',fix:'Always square the change in r before you combine it with the change in h.',c:['m6c5']},
 {id:'S27',sec:'Spheres',title:'Volume of a sphere is 4πr²',think:'"Volume of a ball of radius 3 cm = 4π × 9."',feels:'4πr² is the sphere formula children meet first.',truth:'4πr² is the surface area. The volume is (4/3)πr³. Check the units: cm² for surface, cm³ for volume.',check:'Which is the volume of a ball: 4πr² or (4/3)πr³? ((4/3)πr³.)',fix:'Count the r’s: two r’s make an area, three r’s make a volume.',c:['m7c3','m7c2']},
 {id:'S28',sec:'Spheres',title:'A torus is just a long cylinder of length 2πR',think:'"Bend a tube of length 2π × (outer radius) into a ring."',feels:'The ring’s outside edge is the easiest length to see.',truth:'The tube bends round its middle line. Its length is 2π × a, where a is the distance from the centre of the ring to the middle of the tube.',check:'A ring: centre to tube-middle 10 cm, tube radius 2 cm. What is the tube’s length? (2π × 10 cm.)',fix:'Draw the middle circle of the tube: that is the length to use.',c:['m7c6']});

/* a hands-on task for every lesson: concrete first */
Object.assign(HANDS,{
 m1c1:{need:'A brick or a closed box',do:['Put one finger on each flat face and count them.','Run a finger along each edge and count them.','Touch each corner and count them.'],ask:'How many faces, edges and corners? How many can you see at once?'},
 m1c2:{need:'A pencil, a matchbox, a slice of cheese or bread',do:['Look at both ends of each object.','Imagine slicing it like bread.'],ask:'Is every slice the same shape? That shape is the base of the prism.'},
 m1c3:{need:'A six-sided pencil',do:['Count the long edges.','Count the edges round one end.','Count the corners at one end.'],ask:'Can you find the totals without counting every edge? Try 3 × 6 and 2 × 6.'},
 m1c4:{need:'Paper, scissors, tape',do:['Cut a square and four equal triangles.','Tape a triangle to each side of the square.','Fold them up so they meet at a point.'],ask:'How many faces, edges and corners does your pyramid have?'},
 m1c5:{need:'A pencil, tape, a paper rectangle, a paper right triangle, a paper semicircle',do:['Tape each shape to the pencil along one straight edge.','Spin the pencil fast between your palms.'],ask:'What solid does each spinning shape look like?'},
 m1c6:{need:'A small box, a ruler, 1 cm cubes or sugar cubes',do:['Cover one face with 1 cm paper squares.','Fill the box with cubes.'],ask:'Which count is in cm², and which is in cm³?'},
 m2c1:{need:'Sugar cubes and a small box',do:['Make one layer of cubes on the floor of the box.','Count the cubes in one layer.','Count how many layers fit.'],ask:'Layer × layers: does it match l × b × h?'},
 m2c2:{need:'A shoe box without its lid, a ruler, a long strip of paper',do:['Wrap the strip round the four sides of the box.','Unwrap it and measure it.'],ask:'Is the strip’s length the perimeter of the floor? Its height is the box’s height.'},
 m2c3:{need:'An empty carton, scissors',do:['Cut along some edges so the carton opens flat.','Name each face of the net.'],ask:'Which faces come in equal pairs? What changes if there is no lid?'},
 m2c4:{need:'A ruler, your classroom',do:['Measure the length, breadth and height of a wall.','Measure one door and one window.'],ask:'Which area do you paint, and which do you take away?'},
 m2c5:{need:'A shoe box, a thin stick or a straw',do:['Put the stick along the floor from one corner to the opposite corner.','Now tilt it to reach the top corner opposite.'],ask:'Which is longer: the floor diagonal or the diagonal through the box?'},
 m2c6:{need:'Sugar cubes',do:['Build a cube of side 1, then a cube of side 2.','Count the faces showing and the cubes used.'],ask:'Side × 2: how many times the area? How many times the volume?'},
 m2c7:{need:'A thick cardboard box, a ruler',do:['Measure the box outside.','Measure it inside.'],ask:'How much less is the inside, on each side? Why twice the thickness?'},
 m3c1:{need:'A small box, matchboxes',do:['Fill the box with matchboxes in neat rows.','Count how many fit along each edge.'],ask:'Does dividing the volumes give the same answer as your count?'},
 m3c2:{need:'Play dough or clay',do:['Make a cube.','Squeeze it into a long thin cuboid.'],ask:'What changed? What stayed the same?'},
 m3c3:{need:'A 1 litre bottle, a box 10 cm × 10 cm × 10 cm',do:['Fill the bottle with water.','Pour it into the box.'],ask:'Does 1 litre fill 1000 cm³?'},
 m3c4:{need:'A glass of water, a stone, a marker',do:['Mark the water level.','Drop in the stone and mark the new level.'],ask:'What made the water rise? How could you find the stone’s volume?'},
 m3c5:{need:'A tap, a bucket, a clock',do:['Let water run for 10 seconds into the bucket.','Measure how much water you collected.'],ask:'How does a wider pipe or faster water change the amount?'},
 m3c6:{need:'Two balls of the same size: one rubber, one plastic',do:['Hold one in each hand.'],ask:'Same size, different weight: what is different about them?'},
 m4c1:{need:'Bread or a cucumber, a knife (with an adult)',do:['Cut a few equal slices.','Stack them back up.'],ask:'Volume = area of one slice × the length of the stack. Why?'},
 m4c2:{need:'A triangular prism made of card (a chocolate box), paper',do:['Wrap paper round its three side faces.','Unroll the paper and measure it.'],ask:'Is the paper’s length the perimeter of the triangle?'},
 m4c3:{need:'Three sticks 13 cm, 14 cm and 15 cm, paper',do:['Make a triangle with the sticks on paper.','Draw round it.'],ask:'Can you find its area without knowing its height?'},
 m4c4:{need:'Paper, scissors, a ruler',do:['Draw a regular hexagon.','Join its centre to all six corners.'],ask:'What shapes do you get? Are they all equal?'},
 m5c1:{need:'An empty tin with a paper label',do:['Peel off the label carefully.','Lay it flat and measure it.'],ask:'What shape is the label? Which side went round the tin?'},
 m5c2:{need:'A tin, paper, scissors',do:['Cover the tin’s curved side with paper.','Cover its two ends with two circles.'],ask:'Which part is the curved surface? Which parts make it the total surface?'},
 m5c3:{need:'Coins of the same size',do:['Stack the coins into a tower.'],ask:'Volume = area of one coin × the height of the tower. Why?'},
 m5c4:{need:'Two sheets of A4 paper, tape',do:['Roll one sheet the long way, one the short way, into tubes.','Stand them up and fill them with rice.'],ask:'Which tube holds more? Which side went round each time?'},
 m5c5:{need:'A pipe or a thick straw, a ruler',do:['Measure the outer and inner widths of its end.'],ask:'What does the ring at the end show? Where is the metal?'},
 m5c6:{need:'A tin, paint or wet sand',do:['Roll the tin once over paper or wet sand.'],ask:'What shape is the print? Which part of the tin made it?'},
 m5c7:{need:'Two tins, one twice as wide',do:['Fill the small tin with rice and pour it into the big one.','Count how many fills the big one takes.'],ask:'Twice as wide: how many times as much?'},
 m6c1:{need:'A paper cone (a birthday cap), a ruler, thread',do:['Measure from the tip straight down to the middle of the base.','Measure from the tip along the side to the rim.'],ask:'Which is longer? What triangle do they make with the radius?'},
 m6c2:{need:'A birthday cap, scissors',do:['Cut the cap along its seam and open it flat.'],ask:'What shape is it? Which length is its radius?'},
 m6c3:{need:'A paper cone and a paper cylinder of the same base and height, rice',do:['Fill the cone with rice and pour it into the cylinder.','Count how many cones fill the cylinder.'],ask:'How many?'},
 m6c4:{need:'A paper cone, a long strip of cloth or paper',do:['Cover the cone with strips of the same width.'],ask:'How do the area and the width of the strip give its length?'},
 m6c5:{need:'Two paper cones, one twice as wide and half as tall, rice',do:['Fill each with rice and compare.'],ask:'Which holds more? Does doubling and halving cancel?'},
 m6c6:{need:'A bucket, a ruler',do:['Measure the top and bottom widths and the height.','Measure along the slanting side.'],ask:'Can you see a right triangle in the bucket’s side?'},
 m7c1:{need:'A ball, a ruler, string',do:['Measure across the ball in several directions.'],ask:'Is it the same every way? What does that tell you about the centre?'},
 m7c2:{need:'An orange, a paper cylinder that just fits it',do:['Peel the orange.','Lay the peel inside the cylinder’s side.'],ask:'Does the peel cover the curved side of the cylinder?'},
 m7c3:{need:'Play dough, a small ball',do:['Press the ball into dough to make a mould.','Count how many small dough balls fill a bigger one.'],ask:'Radius × 3: how many times the volume?'},
 m7c4:{need:'A steel katori, a ruler',do:['Measure the outer width and the thickness of the rim.'],ask:'What is the inner radius? Where is the steel?'},
 m7c5:{need:'Tennis balls and their tube, or three oranges and a glass',do:['Stack the balls in the tube.'],ask:'How is the tube’s height linked to the ball’s radius?'},
 m7c6:{need:'A bangle or a ring doughnut, string',do:['Measure across the hole and across the whole ring.','Find the middle circle of the tube.'],ask:'Which circle gives the length of the tube?'}});

/* the real-object pictures: one opens each lesson where an object fits */
const SVP={brick:['A red clay brick lying flat','cuboid: l × b × h'],tent:['A green triangular camping tent','triangular prism'],pencil:['A long six-sided yellow pencil','hexagonal prism'],pyramid:['A square stone pyramid paperweight','square pyramid'],
 potter:['A clay pot on a potter’s wheel','a disc is a short cylinder'],sugarcubes:['An open box of sugar cubes in rows and layers','volume = cubes in one layer × layers'],room:['A cut-away classroom: floor and three walls','four walls: 2(l + b) × h'],
 sweetbox:['An open sweet box with laddoos','total surface: 2(lb + bh + hl)'],brickwall:['A short brick wall','number = wall ÷ one brick'],watertank:['A cuboid water tank on a roof','1 m³ = 1000 litres'],
 waterrise:['A glass tank of water with a stone sinking in it','rise = volume ÷ floor area'],pipe:['A short hollow metal pipe','metal = π(R² − r²)h'],pillar:['A round stone pillar','curved surface: 2πrh'],
 tin:['A tin with its label peeled off as a rectangle','the label is 2πr × h'],roller:['A road roller levelling the ground','one turn = curved surface'],icecream:['An empty ice-cream cone in a holder','cone: ⅓πr²h'],
 cap:['A striped paper birthday cap','curved surface: πrl'],conicaltent:['A cloth conical tent on grass','l² = r² + h²'],cricketball:['A red leather cricket ball on grass','surface: 4πr²'],katori:['A polished steel katori','hemisphere: half a sphere']};
for(const k in SVP)PH3['sv/'+k]={bg:['#FFFFFF','#F4EEF2'],alt:SVP[k][0],shape:()=>'',tag:SVP[k][1],noSpot:1};
const HIMG={m1c1:'brick',m1c2:'tent',m1c3:'pencil',m1c4:'pyramid',m1c5:'potter',m2c1:'sugarcubes',m2c2:'room',m2c3:'sweetbox',m2c4:'room',m3c1:'brickwall',m3c3:'watertank',m3c4:'waterrise',
 m4c1:'tent',m4c2:'tent',m4c4:'pencil',m5c1:'tin',m5c2:'pillar',m5c3:'pillar',m5c4:'tin',m5c5:'pipe',m5c6:'roller',m6c1:'conicaltent',m6c2:'cap',m6c3:'icecream',m6c4:'conicaltent',m7c1:'cricketball',m7c2:'cricketball',m7c4:'katori'};
for(const k in HIMG)if(HOOK[k])HOOK[k].img='sv/'+HIMG[k];

/* ---------- Label it / Given or find? : solids drawn from their measurements ----------
   sv(make, points, lines) gives a figure: the solid, then dashed lines for parts
   that are inside it (height, slant, radius, diagonal), then a dot at each point. */
const PLUM='#3D3646',PK='#B5414F',TL='#2C7A78';
const ln=(a,b,c=PLUM,d=1)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="2.4"${d?' stroke-dasharray="6 4"':''}/>`;
const dt=(a,c=PLUM)=>`<circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="3.5" fill="${c}"/>`;
const sv=(make,pts,lines=[],o={})=>()=>{const S0=make(),w=o.w||300,h=o.h||236,vw=fitView(o.fit||solPts(S0),w,h,{yaw:o.yaw==null?32:o.yaw,tilt:o.tilt==null?22:o.tilt,pad:o.pad||44});
 const P={};for(const n in pts){const v=pts[n];P[n]=typeof v=='function'?v(vw):vw.P(v)}
 let s=solidSVG(S0,vw,{});if(o.extra)s+=o.extra(vw,P);lines.forEach(([a,b,c,d])=>s+=ln(P[a],P[b],c,d));(o.dots||'').split('').forEach(n=>s+=dt(P[n]));return{svg:s,P,w,h}};
/* a box l × b × h: A front-bottom-left, B front-bottom-right, C back-bottom-right, D front-top-right, E front-top-left, F back-top-right, G back-top-left, H back-bottom-left */
const box=(l,b,h)=>({A:[0,0,b],B:[l,0,b],C:[l,0,0],D:[l,h,b],E:[0,h,b],F:[l,h,0],G:[0,h,0],H:[0,0,0],M:[l/2,h/2,b/2]});
const BX=(l,b,h,lines,o)=>sv(()=>SOL.box(l,b,h),box(l,b,h),lines,o);
const rim=(r,y,side)=>vw=>{const t=vw.yaw*PI/180;return vw.P([side*r*Math.cos(t),y,-side*r*Math.sin(t)])};
const CY=(r,h,o={})=>sv(()=>SOL.cylinder(r,h),{O:[0,h,0],R:rim(r,h,-1),S:rim(r,0,1),T:rim(r,h,1),Q:[0,0,0],X:rim(r,h/2,-1),M:[0,h/2,0]},[['O','R',TL,0]],Object.assign({dots:'O'},o));
const CO=(r,h,o={})=>sv(()=>SOL.cone(r,h),{V:[0,h,0],Q:[0,0,0],R:rim(r,0,-1),S:rim(r,0,1),X:vw=>{const a=vw.P([0,h,0]),b=rim(r,0,1)(vw);return[(a[0]*.45+b[0]*.55),(a[1]*.45+b[1]*.55)]},M:[0,h/3,0]},[['V','Q',PK,1],['Q','R',TL,0]],Object.assign({dots:'VQ'},o));
const SPH=(r,o={})=>sv(()=>SOL.sphere(r),{O:[0,0,0],D:vw=>{const c=vw.P([0,0,0]);return[c[0]-r*vw.s*.25,c[1]+r*vw.s*.45]},R:vw=>{const c=vw.P([0,0,0]);return[c[0]+r*vw.s,c[1]]},U:vw=>{const c=vw.P([0,0,0]);return[c[0]-r*vw.s*.62,c[1]-r*vw.s*.62]},L:vw=>{const c=vw.P([0,0,0]);return[c[0]-r*vw.s,c[1]]}},[['O','R',TL,0]],Object.assign({dots:'O'},o));
const HEM=(R,r,o={})=>sv(()=>SOL.hemi(R),{O:[0,0,0],R:vw=>{const c=vw.P([0,0,0]);return[c[0]+R*vw.s,c[1]]},I:vw=>{const c=vw.P([0,0,0]);return[c[0]-r*vw.s,c[1]]},J:vw=>{const c=vw.P([0,0,0]);return[c[0]-R*vw.s,c[1]]}},[['O','R',TL,0],['O','I',PK,0]],Object.assign({dots:'O'},o));
const PR=(base,h,o={})=>{const n=base.length,V={};base.forEach((p,i)=>{V['ABCDEF'[i]]=[p[0],0,p[1]];V['GHIJKL'[i]]=[p[0],h,p[1]]});return sv(()=>SOL.prism(base,h),V,[],o)};
const tri=[[0,0],[6,0],[3,4]],hex=SOL.ngon(6,3,0);
const fig2=sp=>({f:sp});

Object.assign(LBL,{
 m1c1:{s:BX(6,3,4,[],{dots:'E'}),t:[['face','in:ABDE','A face is a flat surface of the solid.'],['edge','BC','An edge is where two faces meet.',{height:'BC lies flat on the ground, so it is not the height.'}],['vertex','E','A vertex is a corner, where edges meet.'],['height','BD','The height goes straight up.',{edge:'True: BD is an edge. Its length is the height of the box. Which word names that?'}]],x:['curved surface']},
 m1c2:{s:PR(tri,7,{yaw:40}),t:[['base (the end shape)','in:GHI','The base of a prism is its end shape: the same all along.'],['rectangular side face','in:ABHG','The side faces of a prism are rectangles.'],['lateral edge','CI','A lateral edge joins the two ends.']],x:['apex']},
 m1c3:{s:PR(hex,6,{yaw:20}),t:[['face','in:ABHG','Count the side faces, then add the two ends.'],['edge','GH','An edge is where two faces meet.'],['vertex','J','A vertex is a corner.']],x:['curved surface']},
 m1c4:{s:sv(()=>SOL.pyramid([[0,0],[5,0],[5,5],[0,5]],5),{A:[0,0,0],B:[5,0,0],C:[5,0,5],D:[0,0,5],V:[2.5,5,2.5]},[],{dots:'V'}),t:[['apex','V','The apex is the point at the top where the triangles meet.'],['triangular face','in:BCV','Every side face of a pyramid is a triangle.'],['square base','in:ABCD','The base is the shape it stands on.']],x:['rectangular face']},
 m1c5:{s:CY(3,6),t:[['curved surface','X','The curved surface goes round the cylinder.'],['flat circular face','OT@0.55','A cylinder has two flat circular faces: top and bottom.'],['radius','OR@0.7','The radius goes from the centre of a circular face to its edge.']],x:['vertex']},
 m1c6:{s:BX(5,4,3,[]),t:[['surface (cm²)','in:BCFD','Covering a face is an area: square units.'],['space inside (cm³)','M','Filling the inside is a volume: cubic units.'],['edge (cm)','BC','An edge is a length: plain units.']]},
 m2c1:{mode:'num',p:'A box is 8 cm long, 5 cm wide and 3 cm high. Find how much it holds.',s:BX(8,5,3,[]),t:[['8 cm','AB','8 cm is the length.'],['5 cm','BC','5 cm is the breadth (from front to back).'],['3 cm','BD','3 cm is the height.'],['Find: volume','M','The volume is the space inside.']]},
 m2c2:{mode:'num',p:'A room is 6 m long, 4 m wide and 3 m high. Find the area of its four walls.',s:BX(6,4,3,[]),t:[['6 m','AB','6 m is the length.'],['4 m','BC','4 m is the breadth.'],['3 m','BD','3 m is the height of the walls.'],['Find: four walls','in:ABDE','The walls are the side faces, not the floor or the ceiling.']]},
 m2c3:{s:BX(6,4,3,[]),t:[['top (lid)','in:EDFG','The top face is the lid. An open box has no top.'],['front face','in:ABDE','The front face is one of a pair: front and back are equal.'],['side face','in:BCFD','The side faces come in an equal pair too.']]},
 m2c4:{mode:'num',p:'The four walls of a room 5 m × 4 m × 3 m are painted at ₹7.50 per m². Find the cost.',s:BX(5,4,3,[]),t:[['5 m','AB','5 m is the length.'],['4 m','BC','4 m is the breadth.'],['3 m','BD','3 m is the height.'],['Find: area to paint','in:ABDE','First find the area of the walls; then cost = area × rate.']],x:['₹7.50 per m²']},
 m2c5:{mode:'num',p:'Will a 4 m pole fit in a room 3 m × 2 m × 2.5 m?',s:BX(3,2,2.5,[['H','D',PK,1]]),t:[['3 m','AB','3 m is the length.'],['2 m','BC','2 m is the breadth.'],['2.5 m','BD','2.5 m is the height.'],['Find: longest pole','HD@0.4','The longest pole runs from one corner to the opposite corner, through the room.']]},
 m2c6:{s:BX(4,4,4,[]),t:[['side a','AB','Each edge of a cube is a.'],['one face (a²)','in:BCFD','A face is a square: a × a.'],['the whole cube (a³)','M','The volume is a × a × a.']]},
 m2c7:{mode:'num',p:'A box is 10 cm long outside. Its walls are 1 cm thick. How long is it inside?',...fig2({w:280,h:180,p:{A:[30,30],B:[250,30],C:[250,150],D:[30,150],E:[52,52],F:[228,52],G:[228,128],H:[52,128]},s:'ABCDA EFGHE',hide:'ABCDEFGH',c:[[0,0,0,'none']]}),t:[['10 cm','DC','10 cm is the outside length.'],['1 cm',[41,90],'The wall thickness is the gap between outside and inside.'],['Find: inside length','EF','The inside length is outside − 2 × thickness.']],x:['5 cm']},
 m3c1:{mode:'num',p:'A wall 10 m long, 0.3 m thick and 2 m high is built with bricks 25 cm × 15 cm × 10 cm.',s:BX(10,0.3,2,[],{yaw:25}),t:[['10 m','AB','10 m is the length of the wall.'],['0.3 m','EG','0.3 m is its thickness: the breadth, from front to back.'],['2 m','BD','2 m is the height.'],['Find: number of bricks','M','Number = volume of the wall ÷ volume of one brick.']],x:['25 cm']},
 m3c2:{mode:'num',p:'A cube of side 6 cm is melted and made into a cuboid 9 cm long and 8 cm wide. Find its height.',s:BX(9,8,3,[]),t:[['9 cm','AB','9 cm is the cuboid’s length.'],['8 cm','BC','8 cm is its breadth.'],['Find: height','BD','The height is the unknown: same volume as the cube.']],x:['6 cm']},
 m3c3:{mode:'num',p:'A tank is 2 m long, 1.5 m wide and 1 m deep. How many litres does it hold?',s:BX(2,1.5,1,[]),t:[['2 m','AB','2 m is the length.'],['1.5 m','BC','1.5 m is the breadth.'],['1 m','BD','1 m is the depth (height).'],['Find: litres','M','First the volume in m³, then × 1000 for litres.']]},
 m3c4:{mode:'num',p:'A stone of volume 600 cm³ goes into a tank 20 cm × 15 cm. How much does the water rise?',s:sv(()=>SOL.box(20,15,14),Object.assign(box(20,15,14),{W:[20,8,15],Y:[20,10,15],Z:[0,8,15]}),[['Z','W',TL,0],['W','Y',PK,0]]),t:[['20 cm','AB','20 cm is the length of the tank.'],['15 cm','BC','15 cm is the breadth.'],['Find: rise in level','WY','The rise is how far the water level goes up.']],x:['600 cm³']},
 m3c5:{mode:'num',p:'Water flows at 0.5 m per second through a pipe of radius 10 cm. How much flows each second?',s:CY(10,50,{yaw:32}),t:[['10 cm','OR@0.7','10 cm is the radius of the pipe.'],['0.5 m (in 1 second)','ST@0.25','In one second the water moves 0.5 m = 50 cm along the pipe: the length of this cylinder.'],['Find: water per second','M','The water in one second is a cylinder: area of the end × 50 cm.']]},
 m3c6:{mode:'num',p:'An iron block is 10 cm × 5 cm × 4 cm. Iron has 7.8 g in each cm³. Find its mass.',s:BX(10,5,4,[]),t:[['10 cm','AB','10 cm is the length.'],['5 cm','BC','5 cm is the breadth.'],['4 cm','BD','4 cm is the height.'],['Find: volume first','M','Mass = volume × 7.8 g, so find the volume first.']],x:['7.8 g per cm³']},
 m4c1:{s:PR(tri,7,{yaw:40}),t:[['base area (triangle)','in:GHI','Volume of a prism = area of the base × its length.'],['length of the prism','CI','The length (height) of the prism joins its two ends.'],['side face','in:ABHG','A side face is a rectangle; it is not used for the volume.']]},
 m4c2:{s:PR(tri,7,{yaw:40}),t:[['perimeter of the base',null,'The perimeter goes round the triangle end.'],['height of the prism','CI','The height joins the two ends.'],['side faces','in:ABHG','All the rectangle faces together = perimeter × height.']]},
 m4c3:{mode:'num',p:'A triangular field has sides 13 m, 14 m and 15 m. Find its area.',f:{w:260,h:200,c:[[0,0,0,'none']],p:{A:[40,180],B:[222,180],C:[105,24]},s:'ABCA'},t:[['14 m','AB','14 m is the bottom side.'],['13 m','AC','13 m is the left side.'],['15 m','BC','15 m is the right side.'],['Find: area','in:ABC','Heron: area = √(s(s − a)(s − b)(s − c)), with s = half the perimeter.']],x:['height']},
 m4c4:{s:PR(hex,5,{yaw:20,extra:(vw,P)=>{const c=vw.P([0,5,0]);return ln(c,P.G,TL,0)+ln(c,P.H,TL,0)+dt(c)}}),t:[['one equilateral triangle',null,'Join the centre to two corners: six equal triangles make the hexagon.'],['side a','GH','Each side of the regular hexagon is a.'],['height of the prism','AG','The height joins the two hexagon ends.']]},
 m5c1:{s:CY(3,6),t:[['radius','OR@0.7','The radius goes from the centre of the circle to its edge.'],['height','ST','The height is the straight side, from bottom to top.'],['curved surface','X','The curved surface is the label: it unrolls into a rectangle.'],['circular face','OT@0.55','The top is a flat circle.']]},
 m5c2:{mode:'num',p:'A pillar has radius 50 cm and height 3 m. Find the area of its curved surface.',s:CY(0.5,3),t:[['50 cm','OR@0.7','50 cm is the radius.'],['3 m','ST','3 m is the height.'],['Find: curved surface','X','The curved surface goes round: 2πrh.']],x:['diameter']},
 m5c3:{mode:'num',p:'A cylinder has radius 7 cm and height 10 cm. Find its volume.',s:CY(7,10),t:[['7 cm','OR','7 cm is the radius.'],['10 cm','ST','10 cm is the height.'],['Find: volume','M','The volume is the space inside: πr²h.']]},
 m5c4:{f:{w:280,h:190,c:[[0,0,0,'none']],p:{A:[40,40],B:[240,40],C:[240,150],D:[40,150]},s:'ABCDA',hide:'ABCD'},t:[['goes round: 2πr','AB','The side that rolls round becomes the length round the tube.'],['stands up: h','BC','The other side becomes the height of the tube.']],x:['radius']},
 m5c5:{s:sv(()=>SOL.cylinder(3,6),{O:[0,6,0],R:rim(3,6,-1),I:rim(1.8,6,1),S:rim(3,0,1),T:rim(3,6,1)},[['O','R',TL,0],['O','I',PK,0]],{dots:'O',extra:vw=>{const I=SOL.ngon(56,1.8,0).map(p=>vw.P([p[0],6,p[1]]));return`<polygon points="${I.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="#fff" stroke="#3B3355"/>`}}),t:[['outer radius R','OR@0.7','R goes from the centre to the outside.'],['inner radius r','OI','r goes from the centre to the inside of the pipe.'],['length h','ST','h is the length of the pipe.']],x:['slant height']},
 m5c6:{mode:'num',p:'A roller of diameter 84 cm and length 120 cm turns 500 times. What area does it level?',s:CY(4.2,6),t:[['84 cm',null,'84 cm goes right across the end: the diameter.'],['120 cm','ST','120 cm is the length of the roller.'],['Find: one turn','X','One turn covers the curved surface only.']],x:['total surface']},
 m5c7:{s:CY(3,6),t:[['r (doubled)','OR','The radius is squared in the volume: r²h.'],['h','ST','The height is used once.'],['curved surface (rh)','X','The curved surface changes with r × h.']]},
 m6c1:{s:CO(3,5),t:[['apex','V','The apex is the point at the top.'],['height h','VQ@0.4','The height goes straight down from the apex to the centre of the base.'],['slant height l','X','The slant height goes along the side, from the apex to the rim.'],['radius r','QR','The radius goes from the centre of the base to its edge.']]},
 m6c2:{mode:'num',p:'A cap has radius 7 cm and slant height 25 cm. How much paper makes it?',s:CO(2.8,9.6),t:[['7 cm','QR','7 cm is the radius of the base.'],['25 cm','X','25 cm is the slant height, along the side.'],['Find: curved surface',null,'The paper is the curved surface: πrl.']]},
 m6c3:{mode:'num',p:'A cone has radius 3.5 cm and height 12 cm. Find its volume.',s:CO(3.5,12),t:[['3.5 cm','QR','3.5 cm is the radius.'],['12 cm','VQ@0.22','12 cm is the straight height, not the slant.'],['Find: volume','M','The volume is one third of the cylinder: ⅓πr²h.']]},
 m6c4:{mode:'num',p:'A conical tent has radius 7 m and height 24 m. Find the cloth needed.',s:CO(7,24),t:[['7 m','QR','7 m is the radius of the base.'],['24 m','VQ@0.4','24 m is the height, straight up the middle.'],['Find: slant height first','X','The cloth needs πrl, so find l from l² = r² + h².']]},
 m6c5:{s:CO(3,5),t:[['r (squared)','QR','The radius is squared in the volume.'],['h','VQ@0.2','The height is used once.'],['volume ⅓πr²h','M','The space inside the cone.']]},
 m6c6:{s:sv(()=>SOL.frustum(4,2.5,5),{O:[0,5,0],R:rim(4,5,-1),Q:[0,0,0],S:rim(2.5,0,1),T:rim(4,5,1),U:rim(2.5,0,-1)},[['O','R',TL,0],['Q','U',PK,0],['S','T',PLUM,1]],{dots:'OQ'}),t:[['top radius R','OR','R is the radius of the wide top.'],['bottom radius r','QU','r is the radius of the narrow bottom.'],['slant height l','ST','The slant height runs along the side.'],['height h','OQ','The height is straight up the middle.']]},
 m7c1:{s:SPH(3),t:[['centre','O','The centre is the same distance from every point on the surface.'],['radius','OR@0.7','The radius goes from the centre to the surface.'],['surface','U','A sphere has one curved surface and no edges.']],x:['edge']},
 m7c2:{mode:'num',p:'A cricket ball has radius 3.5 cm. How much leather covers it?',s:SPH(3.5),t:[['3.5 cm','OR@0.7','3.5 cm is the radius.'],['Find: surface','U','The leather is the whole curved surface: 4πr².']]},
 m7c3:{mode:'num',p:'A ball of dough of radius 6 cm is made into laddoos of radius 2 cm. How many?',s:SPH(6),t:[['6 cm','OR@0.7','6 cm is the radius of this big ball.'],['Find: volume','D','The volume of the big ball, then ÷ the volume of one laddoo.']],x:['2 cm']},
 m7c4:{s:HEM(3,2.5),t:[['outer radius R','OR@0.6','R goes from the centre to the outside of the bowl.'],['inner radius r','OI@0.4','r goes from the centre to the inside of the bowl.'],['thickness',null,'The thickness is R − r: the rim.']]},
 m7c5:{s:CY(3,12),t:[['radius of a ball','OR','The tube’s radius is the ball’s radius.'],['height = 2 × diameter','ST','Two balls stacked: the height is 2 × 2r = 4r.'],['curved surface','X','The curved surface of the tube.']],x:['slant height']},
 m7c6:{s:sv(()=>SOL.torus(1.2,4),{O:[0,0,0],A:vw=>{const c=vw.P([0,0,0]);return[c[0]+4*vw.s,c[1]]},B:vw=>{const c=vw.P([0,0,0]);return[c[0]+5.2*vw.s,c[1]]}},[['O','A',TL,0],['A','B',PK,0]],{dots:'OA',pad:16,tilt:35}),t:[['a: centre to middle of tube','OA@0.5','a goes from the centre of the ring to the middle of the tube.'],['R: radius of the tube','AB','R is the radius of the tube itself.'],['centre of the ring','O','The ring goes round this point.']]}
});
/* a few places worked out from the figure itself */
LBL.m6c2.t[2][1]='in:QRV';LBL.m7c4.t[2][1]='IJ';LBL.m4c2.t[0][1]='GH';
{const V={};hex.forEach((p,i)=>{V['ABCDEF'[i]]=[p[0],0,p[1]];V['GHIJKL'[i]]=[p[0],5,p[1]]});V.Z=[0,5,0];
 LBL.m4c4.s=sv(()=>SOL.prism(hex,5),V,[['Z','G',TL,0],['Z','H',TL,0]],{yaw:20,dots:'Z'});LBL.m4c4.t[0][1]='in:ZGH'}
LBL.m5c6.s=sv(()=>SOL.cylinder(42,120),{O:[0,120,0],R:rim(42,120,-1),T:rim(42,120,1),S:rim(42,0,1),X:rim(42,60,-1)},[['R','T',TL,0]],{dots:'O'});LBL.m5c6.t[0][1]='RT@0.3';
/* ---------- Draw it yourself: build the solid from the words ---------- */
const box3=(l,b,h)=>({l,b,h}),Y='Find: ';
const WHY={cuboid:'a box, a room, a tank or a block is a cuboid: six rectangle faces.',cylinder:'a pipe, a pillar, a tin or a roller is a cylinder: two equal circles joined by a curved side.',cone:'a cap, a tent or an ice-cream cone is a cone: a circle base and one point on top.',sphere:'a ball or a laddoo is a sphere: round from every side.'};
const SD=(p,kind,dims,chips,hint)=>({p,kind,dims,chips,why:WHY[kind],hint:hint||{}});
Object.assign(DRAW,{
 m2c1:SD('A box is 8 cm long, 5 cm wide and 3 cm high. Find how much it holds.','cuboid',box3(8,5,3),[['8 cm','l'],['5 cm','b'],['3 cm','h'],[Y+'volume','in']]),
 m2c2:SD('A room is 6 m long, 4 m wide and 3 m high. Find the area of its four walls.','cuboid',box3(6,4,3),[['6 m','l'],['4 m','b'],['3 m','h'],[Y+'four walls','walls']],{[Y+'four walls']:'The walls are the side faces, not the inside.'}),
 m2c4:SD('The four walls of a room 5 m × 4 m × 3 m are painted at ₹7.50 per m². Find the cost.','cuboid',box3(5,4,3),[['5 m','l'],['4 m','b'],['3 m','h'],[Y+'area to paint','walls']]),
 m2c5:SD('Will a 4 m pole fit in a room 3 m × 2 m × 2.5 m?','cuboid',box3(3,2,2.5),[['3 m','l'],['2 m','b'],['2.5 m','h'],[Y+'longest pole','diag']],{[Y+'longest pole']:'The longest pole goes from one corner to the opposite corner, through the room.'}),
 m3c1:SD('A wall 10 m long, 0.3 m thick and 2 m high is built with bricks 25 cm × 15 cm × 10 cm.','cuboid',box3(10,0.3,2),[['10 m','l'],['0.3 m','b'],['2 m','h'],[Y+'number of bricks','in']]),
 m3c2:SD('A cube of side 6 cm is melted and made into a cuboid 9 cm long and 8 cm wide. Find its height.','cuboid',{l:9,b:8},[['9 cm','l'],['8 cm','b'],[Y+'height','h']],{'9 cm':'Draw the new cuboid: 9 cm is its length.'}),
 m3c3:SD('A tank is 2 m long, 1.5 m wide and 1 m deep. How many litres does it hold?','cuboid',box3(2,1.5,1),[['2 m','l'],['1.5 m','b'],['1 m','h'],[Y+'litres','in']]),
 m3c4:SD('A stone of volume 600 cm³ goes into a tank 20 cm × 15 cm. How much does the water rise?','cuboid',{l:20,b:15},[['20 cm','l'],['15 cm','b'],[Y+'rise in level','h']],{[Y+'rise in level']:'The rise is a height: how far the water goes up.'}),
 m3c5:SD('Water flows at 0.5 m per second through a pipe of radius 10 cm. How much flows each second?','cylinder',{r:10,h:50},[['10 cm','r'],['0.5 m (in 1 second)','h'],[Y+'water per second','in']],{'0.5 m (in 1 second)':'In one second the water fills a length of pipe 0.5 m long: that is the height of this cylinder.'}),
 m3c6:SD('An iron block is 10 cm × 5 cm × 4 cm. Iron has 7.8 g in each cm³. Find its mass.','cuboid',box3(10,5,4),[['10 cm','l'],['5 cm','b'],['4 cm','h'],[Y+'volume first','in']]),
 m5c2:SD('A pillar has radius 50 cm and height 3 m. Find the area of its curved surface.','cylinder',{r:0.5,h:3},[['50 cm','r'],['3 m','h'],[Y+'curved surface','curved']]),
 m5c3:SD('A cylinder has radius 7 cm and height 10 cm. Find its volume.','cylinder',{r:7,h:10},[['7 cm','r'],['10 cm','h'],[Y+'volume','in']]),
 m5c6:SD('A roller of diameter 84 cm and length 120 cm turns 500 times. What area does it level?','cylinder',{r:42,h:120},[['84 cm','d'],['120 cm','h'],[Y+'one turn','curved']],{'84 cm':'84 cm goes right across the end, through the centre: the diameter.',[Y+'one turn']:'Only the curved surface rolls on the ground.'}),
 m6c2:SD('A cap has radius 7 cm and slant height 25 cm. How much paper makes it?','cone',{r:7,h:24},[['7 cm','r'],['25 cm','l'],[Y+'curved surface','curved']],{'25 cm':'25 cm is the slant height: along the side, from the tip to the rim.'}),
 m6c3:SD('A cone has radius 3.5 cm and height 12 cm. Find its volume.','cone',{r:3.5,h:12},[['3.5 cm','r'],['12 cm','h'],[Y+'volume','in']],{'12 cm':'12 cm is the straight height, down the middle, not along the side.'}),
 m6c4:SD('A conical tent has radius 7 m and height 24 m. Find the cloth needed.','cone',{r:7,h:24},[['7 m','r'],['24 m','h'],[Y+'slant height first','l']],{[Y+'slant height first']:'The cloth needs πrl, so the slant height comes first.'}),
 m7c2:SD('A cricket ball has radius 3.5 cm. How much leather covers it?','sphere',{r:3.5},[['3.5 cm','r'],[Y+'surface','curved']]),
 m7c3:SD('A ball of dough of radius 6 cm is made into laddoos of radius 2 cm. How many?','sphere',{r:6},[['6 cm','r'],[Y+'volume','in']]),
 /* two flat figures */
 m2c7:{p:'A box is 10 cm long outside. Its walls are 1 cm thick. How long is it inside? Draw the box seen from the top: the outside and the inside.',chips:['10 cm','1 cm','?'],check:R=>{
  const L=t=>{const l=R.lab(t);return l&&l.on.type=='seg'?R.obj(l):null},a=L('10 cm'),b=L('1 cm'),q=L('?');
  const par=(g,h)=>g&&h&&R.ang(sub(...R.seg(g)),sub(...R.seg(h)))<8;
  return[[R.segs.length>=8,R.segs.length>=8?'You drew two rectangles: outside and inside.':'Draw the outside of the box, then a smaller rectangle inside it.'],
   [!!a,a?'10 cm is on an outside side.':'Put 10 cm on a long outside side.'],[!!(b&&a&&R.len(b)<R.len(a)/3),b?'1 cm is on the short gap: the wall.':'Put 1 cm on the gap between outside and inside: the wall.'],
   [!!(q&&par(q,a)&&R.len(q)<R.len(a)),q&&par(q,a)&&R.len(q)<R.len(a)?'“?” is on the inside length, shorter than the outside.':'Put “?” on the inside side that runs along the 10 cm side.']]}},
 m4c3:{p:'A triangular field has sides 13 m, 14 m and 15 m. Find its area. Draw it with its sides about the right sizes.',chips:['13 m','14 m','15 m'],check:R=>{
  const L=t=>{const l=R.lab(t);return l&&l.on.type=='seg'?R.obj(l):null},s=['13 m','14 m','15 m'].map(L),all=s.every(Boolean)&&new Set(s).size==3;
  const order=all&&R.len(s[0])<R.len(s[2])&&R.len(s[1])<=R.len(s[2])*1.02&&R.len(s[0])<=R.len(s[1])*1.02;
  return[[R.segs.length>=3,R.segs.length>=3?'You drew a triangle.':'Draw the triangle: three sides.'],[!!all,all?'Each side has its own number.':'Put 13 m, 14 m and 15 m on three different sides.'],[!!order,order?'The longest side has the biggest number.':'The 15 m side should be the longest, and the 13 m side the shortest.']]}}});
});
