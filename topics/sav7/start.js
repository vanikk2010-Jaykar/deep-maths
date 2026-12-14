'use strict';
/* =====================================================================
   Surface area and volume – 1 · Start here:
   why learn this, how to read a solid figure, the tools to refresh,
   how to look at a problem (S·C·A·N·C), the clue finder, and an expert
   reading a problem. Movies are kept in MVs until the chapter opens.
   ===================================================================== */
{
const MW=480,MH=320,MVs={},P7=22/7;
const R=(x,y,w,h,col,op=.25)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" fill-opacity="${op}" stroke="${SK.edge}" stroke-width="2.4"/>`;
const poly=(P,col,op=.25)=>`<polygon points="${P.map(q=>q.join(',')).join(' ')}" fill="${col}" fill-opacity="${op}" stroke="${SK.edge}" stroke-width="2.4" stroke-linejoin="round"/>`;
const T=(p,s,col=SK.ink,sz=16)=>G.t(p,s,col,sz);

/* ---------- the tool movies ---------- */
MVs.svt1={title:'Areas of flat shapes',steps:[
 {c:'A <b>rectangle</b>: 5 rows of 8 unit squares. Area = length × breadth = 8 × 5 = <b>40</b> square units.',d:2},
 {c:'Cut a rectangle along its diagonal: each <b>triangle</b> is half of it. Area = ½ × base × height.',d:2},
 {c:'Two copies of a <b>trapezium</b> make a parallelogram: area = ½ × (sum of the parallel sides) × height.',d:2},
 {c:'A <b>rhombus</b> sits in a rectangle d₁ by d₂ and fills half of it: area = ½ × d₁ × d₂. Every solid’s skin is made of these shapes.',d:1.8}],keys:[0,3],
 draw:(k,t,p)=>{let s='';const u=26;
  if(k==0){for(let i=0;i<8;i++)for(let j=0;j<5;j++)s+=G.fade(R(70+i*u,70+j*u,u,u,SK.front,.25),clamp(p(0)*40-(j*8+i)*.6,0,1));s+=T([70+4*u,58],'8')+T([58,70+2.5*u],'5')+G.tag([MW/2,26],'area = 8 × 5 = 40',SK.ink)}
  if(k==1){s+=R(80,80,8*u,5*u,SK.front,.1)+poly([[80,80+5*u],[80+8*u,80+5*u],[80+8*u,80]],SK.top,.45)+G.seg([80,80+5*u],[80+8*u,80],p(1),SK.h,3)+G.tag([MW/2,26],'triangle = ½ × base × height',SK.ink)}
  if(k==2){const A=[80,100],B=[170,100],C=[210,220],D=[40,220];s+=poly([A,B,C,D],SK.side,.4)+G.fade(poly([B,[340,100],[300,220],C],SK.lat,.35)+T([255,88],'b')+T([255,238],'a'),p(2))+T([125,88],'a')+T([125,238],'b')+G.dash(A,[80,220],1,SK.h)+T([68,160],'h',SK.h)+G.tag([MW/2,26],'trapezium = ½ (a + b) × h',SK.ink)}
  if(k==3){const c=[MW/2,170];s+=R(c[0]-120,c[1]-80,240,160,SK.front,.08)+poly([[c[0],c[1]-80],[c[0]+120,c[1]],[c[0],c[1]+80],[c[0]-120,c[1]]],SK.top,.5)+G.dash([c[0]-120,c[1]],[c[0]+120,c[1]],1,SK.h)+G.dash([c[0],c[1]-80],[c[0],c[1]+80],1,SK.r)+T([c[0]+60,c[1]-12],'d₁',SK.h)+T([c[0]+14,c[1]+44],'d₂',SK.r)+G.tag([MW/2,26],'rhombus = ½ × d₁ × d₂',SK.ink)}
  return s}};
MVs.svt2={title:'The circle: 2πr and πr²',steps:[
 {c:'Wrap a thread once round a circle and straighten it: it is about 3.14 diameters long. That number is <b>π</b>.',d:2},
 {c:'So the length round, the <b>circumference</b>, is C = πd = <b>2πr</b>.',d:1.6},
 {c:'Cut the circle into thin slices and lay them head to tail: they make a shape like a rectangle πr long and r high.',d:2.2},
 {c:'So the <b>area</b> = πr × r = <b>πr²</b>. Length round uses r; space inside uses r².',d:1.4}],keys:[1,3],
 draw:(k,t,p)=>{let s='';const c=[130,170],r=70;
  s+=`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${SK.top}" fill-opacity=".45" stroke="${SK.edge}" stroke-width="2.4"/>`+G.dot(c,SK.ink,4)+G.seg(c,[c[0]+r,c[1]],1,SK.r,3)+T([c[0]+r/2,c[1]-12],'r',SK.r);
  if(k<=1){const L=2*PI*r*(k==0?p(0):1)*.5;s+=G.seg([240,250],[240+L,250],1,SK.sl,5)+T([240+L/2,272],k==0?'thread':'C = 2πr',SK.sl)}
  if(k>=2){const n=12,w=PI*r/n*1.1;for(let i=0;i<n;i++){const x=240+i*w/2*1.0,up=i%2==0;s+=G.fade(`<path d="M${x} ${up?240:170} L${x+w/2} ${up?170:240} L${x+w} ${up?240:170} Z" fill="${SK.top}" fill-opacity=".6" stroke="${SK.edge}" stroke-width="1.2"/>`,clamp(p(2)*n-i,0,1))}
   s+=T([240+n*w/4+w/2,262],'πr',SK.sl)+T([226,205],'r',SK.r);if(k==3)s+=G.tag([MW/2,26],'area = πr × r = πr²',SK.ink)}
  return s}};
MVs.svt3={title:'Changing units',steps:[
 {c:'Length: <b>1 m = 100 cm</b>, 1 cm = 10 mm, 1 km = 1000 m.',d:1.6},
 {c:'Area: a square 1 m by 1 m is 100 cm by 100 cm, so <b>1 m² = 10 000 cm²</b>.',d:2},
 {c:'Volume: a cube 1 m each way is 100 × 100 × 100 cm³, so <b>1 m³ = 1 000 000 cm³</b>.',d:2},
 {c:'Capacity: <b>1000 cm³ = 1 litre</b>, so <b>1 m³ = 1000 litres</b>. Change every length to one unit <b>before</b> you multiply.',d:1.6}],keys:[1,3],
 draw:(k,t,p)=>{let s='';
  if(k==0){s+=G.seg([60,170],[420,170],1,SK.edge,4);for(let i=0;i<=10;i++)s+=G.seg([60+i*36,160],[60+i*36,180],1,SK.edge,2);s+=T([240,140],'1 m = 100 cm')}
  if(k==1){s+=R(150,70,180,180,SK.top,.3);for(let i=1;i<10;i++)s+=G.seg([150+i*18,70],[150+i*18,250],p(1),'#fff',1.4)+G.seg([150,70+i*18],[330,70+i*18],p(1),'#fff',1.4);s+=T([240,270],'100 cm')+T([125,160],'100 cm')+G.tag([MW/2,26],'1 m² = 100 × 100 = 10 000 cm²',SK.ink)}
  if(k>=2){const B=SOL.box(1,1,1),vw=fitView(B.V,MW,MH,{pad:70,yaw:30,tilt:22});s+=solidSVG(B,vw,{})+boxDims(vw,B,{l:'100 cm',b:'100 cm',h:'100 cm'});s+=G.tag([MW/2,26],k==2?'1 m³ = 1 000 000 cm³':'1 m³ = 1000 litres',SK.ink)}
  return s}};
MVs.svt4={title:'Squares, cubes and roots',steps:[
 {c:'A square of side 4 holds 4 × 4 = <b>16</b> unit squares: 4² = 16, and √16 = 4.',d:1.8},
 {c:'A cube of edge 4 is 4 layers of 16: 4 × 4 × 4 = <b>64</b> unit cubes. 4³ = 64.',d:2},
 {c:'The <b>cube root</b> undoes it: ∛64 = 4. Learn the cubes 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000.',d:1.8}],keys:[1,2],
 draw:(k,t,p)=>{let s='';
  if(k==0){for(let i=0;i<4;i++)for(let j=0;j<4;j++)s+=R(170+i*36,90+j*36,36,36,SK.top,.4);s+=T([242,252],'4² = 16')}
  else{const B=SOL.box(4,4,4),vw=fitView(B.V,MW,MH,{pad:60,yaw:30,tilt:24});const lay=k==1?Math.ceil(clamp(p(1),0,1)*4):4;s+=solidSVG(SOL.box(4,4,Math.max(lay,1)),vw,{})+G.tag([MW/2,26],k==1?`${lay} layer${lay>1?'s':''} of 16`:'∛64 = 4',SK.ink)}
  return s}};
MVs.svt5={title:'Pythagoras',steps:[
 {c:'A triangle with a <b>right angle</b>. The side opposite it is the longest: the <b>hypotenuse</b>.',d:1.6},
 {c:'Build a square on each side: 3 × 3 = 9, 4 × 4 = 16, 5 × 5 = 25.',d:2.4},
 {c:'9 + 16 = 25. <b>(hypotenuse)² = (side)² + (side)²</b>. In solids you use it for the diagonal of a box and the slant height of a cone.',d:1.4}],keys:[2],
 draw:(k,t,p)=>{const u=27,B=[170,210],C=[170+4*u,210],A=[170,210-3*u];let s=poly([A,B,C],SK.top,.4)+G.right(B,A,C,12)+T([156,170],'3')+T([224,228],'4')+T([238,160],'5',SK.sl);
  if(k>=1){const sq=(P,Q,col,n)=>{const v=sub(Q,P),nn=[v[1],-v[0]],R2=add(Q,nn),S2=add(P,nn);return G.fade(G.shape([P,Q,R2,S2],1,col,col,2,.25)+G.t(mul(add(add(P,Q),add(R2,S2)),.25),n,col,18),1)};s+=G.fade(sq(B,A,'#10B981','9')+sq(C,B,'#7C3AED','16')+sq(A,C,'#F59E0B','25'),p(1))}
  if(k>=2)s+=G.tag([MW/2,26],'9 + 16 = 25',SK.ink);return s}};
MVs.svt6={title:'Working with 22/7',steps:[
 {c:'π is about 22/7. When the radius is a multiple of 7, <b>cancel the 7 first</b>.',d:1.6},
 {c:'22/7 × 7 × 7: one 7 cancels → 22 × 7 = <b>154</b>.',d:1.8},
 {c:'2 × 22/7 × 3.5 × 10: 3.5 ÷ 7 = 0.5 → 2 × 22 × 0.5 × 10 = <b>220</b>.',d:1.8},
 {c:'Use 3.14 only when the question says so.',d:1.2}],keys:[1,2],
 draw:(k,t,p)=>{let s=T([MW/2,90],'π ≈ 22/7',SK.ink,26);
  if(k>=1)s+=G.fade(T([MW/2,150],'22/7 × 7 × 7 = 22 × 7 = 154',SK.front,20),p(1));
  if(k>=2)s+=G.fade(T([MW/2,200],'2 × 22/7 × 3.5 × 10 = 220',SK.side,20),p(2));
  if(k>=3)s+=G.tag([MW/2,262],'3.14 only when told',SK.ink);return s}};
/* ---------- S·C·A·N·C: one book problem solved slowly ---------- */
MVs.look7={title:'Solve a problem the S·C·A·N·C way',steps:[
 {c:'<b>Problem:</b> a tank 1.5 m × 1.2 m × 1 m is filled by a pipe that pours 30 litres a minute. How long does it take?',d:1.6},
 {c:'<b>S — Sketch:</b> draw the tank and write 1.5 m, 1.2 m and 1 m on its edges.',d:2},
 {c:'<b>C — Clue:</b> “litres a minute” → a volume per minute. So I need the volume, in litres.',d:1.8},
 {c:'<b>A — Aim:</b> the time. Time = volume ÷ rate.',d:1.4},
 {c:'<b>N — Name the tool &amp; work:</b> V = 1.5 × 1.2 × 1 = 1.8 m³ = 1800 litres. 1800 ÷ 30 = <b>60 minutes</b>.',d:2},
 {c:'<b>C — Check:</b> 30 litres × 60 = 1800 litres ✓. The answer is 1 hour.',d:1.2}],keys:[4,5],
 draw:(k,t,p)=>{const B=SOL.box(1.5,1.2,1),vw=fitView(B.V,MW,MH,{pad:70,yaw:28,tilt:20});let s=solidSVG(B,vw,{op:k>=1?1:.3});
  if(k>=1)s+=G.fade(boxDims(vw,B,{l:'1.5 m',b:'1.2 m',h:'1 m'}),p(1));
  if(k>=4){const lev=Math.min(1,p(4));s+=solidSVG(SOL.box(1.5,1.2,lev),vw,{fill:{top:'#7DD3FC',front:'#38BDF8',side:'#0EA5E9'},op:.45,noHidden:true})}
  const msg=['Find the time','','litres a minute → volume','time = volume ÷ rate','1800 L ÷ 30 = 60 min','✓ 1 hour'][k];if(msg)s+=G.tag([MW/2,26],msg,SK.ink);return s}};

/* ---------- the tools to refresh ---------- */
const TOOLS7=[
 {k:'svt1',t:'Areas of flat shapes',say:'Rectangle l × b; triangle ½ × base × height; trapezium ½(a + b)h; rhombus ½ × d₁ × d₂.',rule:'A = lb · ½bh · ½(a + b)h · ½d₁d₂',trick:'Every face of a solid is one of these shapes.',where:'Surface areas of boxes and prisms (Modules 2 and 4).',chk:{q:'A triangle has base 12 cm and height 5 cm. Its area is',o:['30 cm²','60 cm²','17 cm²','34 cm²'],a:0,w:'½ × 12 × 5 = 30 cm².'}},
 {k:'svt2',t:'The circle: 2πr and πr²',say:'The length round a circle is 2πr; the space inside is πr².',rule:'C = 2πr = πd · A = πr²',trick:'Length uses r; area uses r².',where:'Every cylinder, cone and sphere (Modules 5 to 7).',chk:{q:'A circle has radius 14 cm. Its circumference is',o:['88 cm','44 cm','616 cm','28 cm'],a:0,w:'2 × 22/7 × 14 = 88 cm.'}},
 {k:'svt3',t:'Changing units',say:'1 m = 100 cm, 1 m² = 10 000 cm², 1 m³ = 1 000 000 cm³ = 1000 litres.',rule:'1 L = 1000 cm³ · 1 m³ = 1000 L',trick:'Change lengths first, then multiply.',where:'Tanks, bricks, pipes, cost (Modules 1 to 3).',chk:{q:'0.5 m³ = how many litres?',o:['500','50','5000','0.5'],a:0,w:'0.5 × 1000 = 500 litres.'}},
 {k:'svt4',t:'Squares, cubes and roots',say:'a² is a square of side a; a³ is a cube of edge a. √ and ∛ undo them.',rule:'a³ = a × a × a · ∛(a³) = a',trick:'Learn the cubes up to 10³ = 1000.',where:'Volume of a cube, melting spheres (Modules 2, 3, 7).',chk:{q:'∛343 = ?',o:['7','9','49','√343'],a:0,w:'7 × 7 × 7 = 343.'}},
 {k:'svt5',t:'Pythagoras',say:'In a right triangle, (longest side)² = (side)² + (side)².',rule:'hyp² = a² + b²',trick:'3-4-5, 5-12-13, 7-24-25.',where:'The diagonal of a box, the slant height of a cone (Modules 2 and 6).',chk:{q:'A cone has r = 7 cm and h = 24 cm. Its slant height is',o:['25 cm','31 cm','17 cm','√527 cm'],a:0,w:'√(49 + 576) = √625 = 25 cm.'}},
 {k:'svt6',t:'Working with 22/7',say:'Cancel the 7 first, then multiply what is left.',rule:'22/7 × 7k = 22k',trick:'Radii 3.5, 7, 14, 21 cancel easily.',where:'Every round solid (Modules 5 to 7).',chk:{q:'22/7 × 14 × 14 = ?',o:['616','308','196','88'],a:0,w:'14 ÷ 7 = 2: 22 × 2 × 14 = 616.'}}];

/* ---------- the picture dictionary: what each mark in a solid figure means ---------- */
const df=(svg)=>SVF(svg,200,140);
const DICT7=()=>{const B=SOL.box(3,2,1.6),vw=fitView(B.V,200,140,{pad:26,yaw:30,tilt:22});
 const cyl=SOL.cylinder(1.4,2.4),vc=fitView(cyl.V,200,140,{pad:22,yaw:30,tilt:22});
 const cone=SOL.cone(1.4,2.6),vk=fitView(cone.V,200,140,{pad:22,yaw:30,tilt:22});
 return[
 ['A dashed line',df(solidSVG(B,vw,{})),'an edge at the back that you cannot see','Count it too: hidden edges and faces are still part of the solid.'],
 ['Letters on the edges',df(solidSVG(B,vw,{})+boxDims(vw,B,{l:'l',b:'b',h:'h'})),'length, breadth and height','Check every length is in the same unit before you multiply.'],
 ['An oval at the top and bottom',df(solidSVG(cyl,vc,{})),'a circle seen from the side','The base is a full circle: its area is πr², not an oval.'],
 ['A line from the centre to the rim',df(solidSVG(cyl,vc,{})+G.dot(vc.P([0,2.4,0]),SK.ink,3)+G.seg(vc.P([0,2.4,0]),vc.P([1.4,2.4,0]),1,SK.r,3)+G.t(add(vc.P([.7,2.4,0]),[0,-10]),'r',SK.r,14)),'the radius r','If the figure gives the diameter, halve it first.'],
 ['A line inside, straight up from the centre',df(solidSVG(cone,vk,{})+G.dash(vk.P([0,0,0]),vk.P([0,2.6,0]),1,SK.h,2.4)+G.t(add(vk.P([0,1.3,0]),[10,0]),'h',SK.h,14)),'the height h (at 90° to the base)','Use h in the volume. Never use the sloping side for the height.'],
 ['A line down the sloping side',df(solidSVG(cone,vk,{})+G.seg(vk.P([0,2.6,0]),vk.P([1.4,0,0]),1,SK.sl,3)+G.t(add(vk.P([.7,1.3,0]),[14,0]),'l',SK.sl,14)),'the slant height l','Use l in the curved surface πrl. If you only have r and h: l = √(r² + h²).'],
 ['A little square',df(`<polyline points="40,110 160,110 160,30" fill="none" stroke="${SK.edge}" stroke-width="2.4"/><polyline points="146,110 146,96 160,96" fill="none" stroke="${SK.h}" stroke-width="2.4"/>`),'a right angle (90°)','A right angle means Pythagoras is ready to use.'],
 ['Blue shading inside',df(solidSVG(B,vw,{op:.2})+solidSVG(SOL.box(3,2,.9),vw,{fill:{top:'#7DD3FC',front:'#38BDF8',side:'#0EA5E9'},op:.5,noHidden:true})),'water or a liquid','The liquid takes the shape of its container: its volume is base area × depth.']]};

/* ---------- the clue finder ---------- */
const CL7=[
 ['lit','“litres”, “capacity”, “how much water”','Find the <b>volume</b>, then change: 1 m³ = 1000 L, 1000 cm³ = 1 L.','Write every length in one unit first.',[1,3]],
 ['pai','“paint”, “cover”, “tiles”, “cost per m²”','Find the <b>area</b> of the faces that are covered, then × the rate.','Decide: four walls (LSA), open box (no lid) or the whole skin (TSA)?',[2]],
 ['mel','“melted”, “recast”, “made into”','<b>Volume before = volume after.</b>','Write V(old) = n × V(new) and solve.',[3,7]],
 ['ris','“dropped into”, “immersed”, “rise in water level”','Rise = volume of the solid ÷ base area of the container.','Find the volume of what goes in first.',[3]],
 ['flo','“flows through a pipe”, “km per hour”','Water per hour = cross-section area × distance in an hour.','Change km/h to m/h before multiplying.',[3]],
 ['lab','“label”, “curved surface”, “lateral”, “walls”','Only the sides: <b>2πrh</b> (cylinder), <b>πrl</b> (cone), <b>2(l + b)h</b> (box).','Leave out the top and bottom.',[2,5,6]],
 ['sla','“slant height”, “tent”, “canvas”, “conical”','l² = r² + h², and canvas = πrl.','Draw the right triangle r, h, l.',[6]],
 ['rat','“ratio”, “doubled”, “halved”, “% increase”','Area changes with k², volume with k³ (when every length × k).','Write each formula with the new lengths and divide.',[2,5,6,7]],
 ['hol','“hollow”, “pipe”, “thickness”, “inner and outer”','Metal = outer volume − inner volume.','Inner radius = outer − thickness.',[2,5,7]],
 ['sph','“ball”, “bowl”, “sphere”, “hemisphere”','4πr² and 4/3 πr³; a bowl is half: 2πr² and ⅔πr³.','Is the hemisphere solid (3πr²) or a bowl (2πr²)?',[7]]];
const RP7=[
 {q:'A room is 5 m long, 4 m wide and 3 m high. Find the cost of <mark>painting its four walls</mark> at ₹20 per m².',steps:['<b>Clue:</b> “four walls” → lateral surface area, not the floor or the ceiling.','<b>Aim:</b> the cost = area × rate.','<b>Tool:</b> LSA = 2(l + b)h.','<b>Work:</b> 2 × (5 + 4) × 3 = 54 m², so the cost = 54 × 20 = ₹1080.','<b>Check:</b> the floor 5 × 4 = 20 m² was not included ✓']},
 {q:'A metal ball of radius 6 cm is <mark>melted and recast</mark> into small balls of radius 2 cm. How many balls?',steps:['<b>Clue:</b> “melted and recast” → the volume stays the same.','<b>Set up:</b> n × 4/3 π × 2³ = 4/3 π × 6³.','<b>Work:</b> the 4/3 π cancels: n = 216 ÷ 8 = 27.','<b>Check:</b> (6 ÷ 2)³ = 27 ✓']},
 {q:'A <mark>conical tent</mark> has radius 7 m and height 24 m. How much canvas is needed?',steps:['<b>Clue:</b> tent → curved surface only, πrl. There is no floor.','<b>Sketch:</b> the right triangle r = 7, h = 24 with the slant height l.','<b>Tool:</b> Pythagoras: l = √(49 + 576) = 25 m.','<b>Work:</b> πrl = 22/7 × 7 × 25 = 550 m².']},
 {q:'A sphere of radius 3 cm is <mark>dropped into</mark> a cylinder of radius 6 cm partly filled with water. By how much does the water rise?',steps:['<b>Clue:</b> dropped in → rise = volume of the sphere ÷ base area.','<b>Work:</b> 4/3 π × 27 = 36π cm³; base = π × 36 = 36π cm².','<b>Answer:</b> rise = 36π ÷ 36π = 1 cm.','<b>Check:</b> the π cancels, so no 22/7 was needed ✓']}];

/* ---------- widgets for these screens ---------- */
WG.svWhy=h=>{h.innerHTML=`<div class="spark" style="grid-template-columns:repeat(3,1fr)">
<div><span>🏠</span><b>In the real world</b><br>How much paint for a room, how many bricks for a wall, how many litres in the water tank on the roof, how much tin for a can, how much canvas for a tent. Builders, packers, engineers and cooks use these every day.</div>
<div><span>🎯</span><b>In exams &amp; later classes</b><br>IIT Foundation, NTSE and Olympiad papers love melting and recasting, water rising, ratios of volumes and combined solids. In Classes 9 and 10 the same ideas return with frustums and combined solids, and later in calculus.</div>
<div><span>🧠</span><b>In your thinking</b><br>Solids train you to <b>see in 3D</b>, to decide whether a question wants the skin or the space inside, and to know that <b>volume is kept</b> when shapes change.</div></div>
<div class="card"><h3 style="font-size:1.15rem">Where each module shows up</h3><div style="overflow:auto"><table class="t" style="text-align:left"><tr><th>Module</th><th>Where you will use it</th></tr>
${[['1 · Solids and their parts','Boxes, bricks, tents, pyramids; reading the labels on a carton'],['2 · Cuboid and cube','Painting a room, packing a box, tiling a floor'],['3 · Volume in real life','Water tanks, bricks in a wall, melting coins, a stone in a bucket'],['4 · Prisms','Chocolate boxes, roofs, a hexagonal pencil'],['5 · Cylinder','Tins, pipes, pillars, road rollers'],['6 · Cone','Ice-cream cones, tents, heaps of sand, buckets'],['7 · Sphere and hemisphere','Balls, bowls, domes, ladoos, bangles (a torus)']].map(([a,b])=>`<tr><td style="text-align:left"><b>${a}</b></td><td style="text-align:left">${b}</td></tr>`).join('')}</table></div></div>`};
WG.svDict=h=>{h.innerHTML=`<div class="fdict">${DICT7().map(d=>`<div class="fd"><div class="fd-f">${fig(Object.assign({},d[1]),'fdfig')}</div><div><b>${d[0]}</b><br>means ${d[2]}.<br><span class="fd-r">👉 ${d[3]}</span></div></div>`).join('')}</div>`};
WG.svTour=h=>{const fs={w:260,h:200};const T3=[
 [fBox(5,4,3,Object.assign({lbl:{l:'5 m',b:'4 m',h:'3 m'}},fs)),'A room (book, Level I).',['Three letters on three edges: <b>l, b and h</b>.','The dashed edges are at the back: the floor and the far walls.','Words decide the faces: “walls” = 4 faces, “room” with floor and ceiling = 6.']],
 [fCone(7,24,{r:'7 m',h:'24 m',l:false},fs),'A conical tent (book, Level I Teacher Task Q3).',['The dashed line inside, straight up, is the <b>height h</b> = 24 m.','The slant height is not given: find it with Pythagoras, l = 25 m.','A tent has no floor: use only πrl.']],
 [fPipe(5,4,6,{R:'R',r:'r',h:'h'},fs),'A pipe (book, Level I Student Task Q8).',['Two circles at the top: an <b>outer</b> radius R and an <b>inner</b> radius r.','The metal is the ring between them.','Volume of metal = π(R² − r²)h.']]];
 h.innerHTML=T3.map(([f,t,L])=>`<div class="card"><div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center"><div style="flex:0 0 260px;max-width:100%">${fig(f)}</div><div style="flex:1 1 260px;min-width:0"><b>${t}</b><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul></div></div></div>`).join('')};
WG.svPlay=h=>{const S5=[['S','Sketch &amp; label','Draw the solid BIG. Write every length on its edge, all in one unit. Mark r, h and l on round solids.'],['C','Clue-hunt','Underline clue words: <i>litres, paint, melted, dropped in, slant, hollow, ratio</i>. Each word points to a tool (try the Clue Finder below).'],['A','Aim','Circle what you must find. Is it a volume (space inside), an area (skin), a length or a count?'],['N','Name the tool &amp; work','Which formula links what I <em>know</em> to what I <em>need</em>? Write it in words first, then put the numbers in. Cancel 7s first.'],['C','Check','Are the units right (cm² for area, cm³ for volume)? Is the answer sensible — does a bigger solid give a bigger number?']];
 h.innerHTML=`<div class="tabs" style="gap:10px;align-items:stretch">${S5.map((s,i)=>`<div class="card" style="flex:1;min-width:170px;margin:0;border-top:4px solid ${['#7C3AED','#F59E0B','#F4634E','#10B981','#0EA5E9'][i]}"><div class="big">${s[0]}</div><b>${s[1]}</b><p style="font-size:.9rem;margin:.3em 0 0">${s[2]}</p></div>`).join('')}</div><p style="color:#6B6B85;margin-top:8px">🔁 If you are stuck: <b>change every length to one unit</b>, <b>draw the hidden right triangle</b> (diagonal, slant height), and remember that <b>volume is kept</b> when a solid is melted, poured or dropped in water.</p>`};
WG.svClue=h=>{h.innerHTML=`<p style="color:#6B6B85;margin:0 0 8px">Tick the clues you see in a problem — I’ll tell you which tool to reach for and what to try first.</p><div class="tabs">${CL7.map(c=>`<label class="pill ck" style="cursor:pointer"><input type="checkbox" data-c="${c[0]}"> ${c[1]}</label>`).join('')}</div><div class="clo"></div>`;
 const out=()=>{const on=$$('[data-c]:checked',h).map(x=>CL7.find(c=>c[0]==x.dataset.c));$('.clo',h).innerHTML=on.length?on.map(c=>`<div class="card" style="border-left:5px solid #10B981"><b>${c[1]}</b><p style="margin:.3em 0">🔧 <b>Tool:</b> ${c[2]}</p><p style="margin:.3em 0">👉 <b>First move:</b> ${c[3]}</p>${c[4].map(m=>`<a class="btn alt sm" href="#m${m}">Learn it · Module ${m}</a>`).join(' ')}</div>`).join(''):'<div class="rd">No clues ticked yet. Try ticking two together — real problems usually combine them!</div>'};
 h.addEventListener('change',out);out()};
WG.svRead=h=>{h.innerHTML=`<p style="color:#6B6B85;margin:0 0 8px">See how an expert <em>reads</em> a problem before calculating. Pick a problem, then reveal the thinking one step at a time.</p><div class="tabs">${RP7.map((r,i)=>`<button class="pill" data-i="${i}">Problem ${i+1}</button>`).join('')}</div><div class="rpb"></div>`;
 const show=i=>{const r=RP7[i];$$('.pill',h).forEach((b,j)=>b.classList.toggle('on',i==j));$('.rpb',h).innerHTML=`<div class="card"><div style="font-size:1.05rem">${r.q}</div><div class="rps"></div><button class="btn sm rpn">Reveal next thought →</button></div>`;let k=0;
  $('.rpn',h).onclick=()=>{if(k<r.steps.length){$('.rps',h).insertAdjacentHTML('beforeend',`<div class="st" style="background:#fafaff;border-left:4px solid #10B981;padding:8px 12px;margin:8px 0;border-radius:0 10px 10px 0">${r.steps[k++]}</div>`);if(k==r.steps.length){$('.rpn',h).disabled=true;award(3,'rp7'+i)}}}};
 $$('.pill',h).forEach(b=>b.onclick=()=>show(+b.dataset.i));show(0)};

topicPack('sav7',()=>{
 Object.assign(MV,MVs);
 TOOLS.push(...TOOLS7.map(x=>Object.assign({vid:'topics/sav7/videos/'+x.k+'.mp4'},x)));TOOLS7.forEach(x=>{CHK[x.k]=x.chk});
 START.push(
  {id:'why',t:'Why learn this?',body:()=>`${say('why','Hello! I am Asha Ma’am.','I will walk with you through every idea about solids. Watch each animation with me — and whenever I say <b>⭐ Important</b>, that is something to remember for life!')}<p class="intro">Surface area and volume are not a list of formulas to memorise. They are a way of <b>seeing</b>: is this question about the skin of a solid or the space inside it? Here is where it takes you.</p><div data-w="svWhy"></div>`},
  {id:'figread',t:'How to read a solid figure',body:()=>`${say('why','Every mark in a figure is a message!','A solid is drawn flat on paper, so the drawing uses signs: dashed lines for hidden edges, ovals for circles, letters for lengths. Learn to <b>read</b> them before you calculate.')}<h3 class="sec">The picture dictionary</h3><div data-w="svDict"></div><h3 class="sec">Read three book figures with me</h3><div data-w="svTour"></div>`},
  {id:'tools',t:'Tools you’ll need (quick refresher)',body:()=>`${say('why','Six tools to refresh first','Solid questions use a few facts from earlier classes: <b>areas of flat shapes</b>, the <b>circle</b>, <b>units</b>, <b>cubes</b>, <b>Pythagoras</b> and <b>22/7</b>. If any one is new to you, learn it here before you need it.')}<div data-w="tools"></div>`},
  {id:'look',t:'How to look at a problem',body:()=>`<p class="intro">Experts don’t start calculating straight away. They follow the same five moves every time — <b>S·C·A·N·C</b>. Watch one problem solved this way, step by step.</p><div data-w="movie" data-mv="look7"></div><h3 class="sec">The S·C·A·N·C routine</h3><div data-w="svPlay"></div>`},
  {id:'clues',t:'Clue finder',body:()=>`<p class="intro">Certain words in a problem are signposts. Tick the ones you see and the finder tells you which tool to reach for.</p><div class="card"><div data-w="svClue"></div></div>`},
  {id:'expert',t:'Watch an expert read',body:()=>`<p class="intro">See how an expert reads a problem before touching a calculator.</p><div class="card"><div data-w="svRead"></div></div>`});
});
}
