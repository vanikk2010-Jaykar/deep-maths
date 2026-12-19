'use strict';
/* ================= SURFACE AREA AND VOLUME – 1 · MODULE 6 · Cone ================= */
{
const MW=480,MH=320,MVs={},PI7=22/7;
const coneAt=(r,h,c,s,o={})=>solidSVG(SOL.cone(r,h),view({s,c,ctr:[0,h/2,0],tilt:o.tilt==null?20:o.tilt,yaw:30}),o);
const cylAt=(r,h,c,s,o={})=>solidSVG(SOL.cylinder(r,h),view({s,c,ctr:[0,h/2,0],tilt:o.tilt==null?20:o.tilt,yaw:30}),o);
/* a sector of radius L and angle th (degrees), centre c, opening upward */
const sectorS=(c,L,th,col=SK.lat,op=.3)=>{const a0=90-th/2,a1=90+th/2,P=a=>[c[0]+L*Math.cos(a*PI/180),c[1]-L*Math.sin(a*PI/180)];const A=P(a0),B=P(a1);
 return th>=359.9?`<circle cx="${c[0]}" cy="${c[1]}" r="${L}" fill="${col}" fill-opacity="${op}" stroke="${SK.edge}" stroke-width="2"/>`:`<path d="M${c[0]},${c[1]} L${A[0].toFixed(1)},${A[1].toFixed(1)} A${L},${L} 0 ${th>180?1:0} 0 ${B[0].toFixed(1)},${B[1].toFixed(1)} Z" fill="${col}" fill-opacity="${op}" stroke="${SK.edge}" stroke-width="2"/>`};

MVs.m6c1={title:'The right circular cone',steps:[
 {c:'An ice-cream cone, a joker’s cap: one circular base, a curved surface and a point, the <b>vertex</b>.',d:1.6},
 {c:'The <b>height h</b> goes from the vertex straight down to the centre of the base, at 90°.',d:1.8},
 {c:'The <b>slant height l</b> goes from the vertex down the side to the edge of the base.',d:1.8},
 {c:'h, r and l make a right triangle, with l the longest side.',d:1.8},
 {c:'By Pythagoras: <b>l = √(r² + h²)</b>. For r = 6 and h = 8: l = √100 = 10.',d:1.8}],keys:[3,4],
 draw:(k,t,p)=>{const sp=fCone(3,4,{r:k>=3?'r':false,h:k>=1?'h':false,l:k>=2?'l':false},{w:MW,h:MH});let s=sp.raw;
  if(k>=3){const vw=fitView(SOL.cone(3,4).V,MW,MH,{pad:44,yaw:32,tilt:22});s+=G.right(vw.P([0,0,0]),vw.P([0,4,0]),vw.P(rimPt(vw,3,0,1)),12,SK.ink);s+=G.fade(`<polygon points="${[[0,0,0],[0,4,0],rimPt(vw,3,0,1)].map(q=>vw.P(q).map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${SK.sl}" fill-opacity=".25"/>`,k==3?p(3):1)}
  s+=G.tag([MW/2,26],['a cone','height: vertex to centre, 90°','slant height: vertex to the edge','r, h, l: a right triangle','l = √(r² + h²)'][k],SK.ink);return s}};
MVs.m6c2={title:'Curved surface area of a cone',steps:[
 {c:'Cut the curved surface of a cone along a slant line and open it out.',d:2},
 {c:'It is a <b>sector</b> of a circle. Its radius is the slant height <b>l</b>; its arc is the circle round the base, <b>2πr</b>.',d:2.6},
 {c:'A full circle of radius l has area πl² and arc 2πl. Our sector has the fraction 2πr ÷ 2πl = r/l of it.',d:2.6},
 {c:'So <b>CSA = (r/l) × πl² = πrl</b>.',d:1.6},
 {c:'Add the base circle: <b>TSA = πrl + πr² = πr(l + r)</b>.',d:1.6}],keys:[1,3,4],
 draw:(k,t,p)=>{let s='';const r=3,h=4,l=5,sc=28;s+=coneAt(r,h,[100,170],sc,{fill:{lat:SK.lat,base:SK.top},op:k>=1?.08:.2});
  const ls=19;if(k>=1)s+=G.fade(sectorS([335,180],l*ls,360*r/l)+G.t([335,180-l*ls-10],'arc = 2πr',SK.l,14)+G.t([335+l*ls*.55,172],'l',SK.sl,15),k==1?p(1):1);
  if(k==2)s+=`<circle cx="335" cy="180" r="${l*ls}" fill="none" stroke="${SK.hid}" stroke-dasharray="6 5" stroke-width="1.8"/>`;
s+=G.tag([MW/2,26],['open it out','a sector: radius l, arc 2πr','fraction r/l of a circle πl²','CSA = πrl','TSA = πr(l + r)'][k],SK.ink);return s}};
MVs.m6c3={title:'Volume of a cone',steps:[
 {c:'A cone and a cylinder with the <b>same base and the same height</b>.',d:1.6},
 {c:'Fill the cone with sand and pour it into the cylinder…',d:2},
 {c:'…once, twice, three times. Now the cylinder is full!',d:2.6},
 {c:'So the cone holds one third of the cylinder: <b>V = ⅓ πr²h</b>.',d:1.6},
 {c:'The same is true of every pyramid: ⅓ × base area × height.',d:1.4}],keys:[3],
 draw:(k,t,p)=>{let s='';const r=2,h=4,sc=30;const lev=k<=1?0:k==2?Math.min(3,Math.floor(p(2)*3.2))/3:1;
  s+=cylAt(r,h,[320,170],sc,{op:.05});if(lev>0)s+=solidSVG(SOL.cylinder(r,h*lev),view({s:sc,c:[320,170],ctr:[0,h/2,0],tilt:20,yaw:30}),{fill:{base:'#F3E3B5',lat:'#D4A02A'},op:.5,noHidden:true});
  s+=coneAt(r,h,[120,170],sc,{fill:{lat:'#F3E3B5',base:'#D4A02A'},op:.35});s+=G.tag([MW/2,26],['same base, same height','pour the sand','3 cones fill the cylinder','V = ⅓πr²h','pyramids too: ⅓ base × h'][k],SK.ink);return s}};
MVs.m6c4={title:'Tents, heaps and canvas',steps:[
 {c:'A conical tent: radius 7 m, height 24 m. Its slant height l = √(49 + 576) = <b>25 m</b>.',d:2},
 {c:'Canvas covers the curved surface: πrl = 22/7 × 7 × 25 = <b>550 m²</b>.',d:1.8},
 {c:'Cloth comes in a roll 5 m wide. Length of cloth = area ÷ width = 550 ÷ 5 = <b>110 m</b>.',d:2.2},
 {c:'Add a little extra for stitching and cutting when the question asks.',d:1.4},
 {c:'A heap of grain is a cone too: its volume is ⅓πr²h.',d:1.4}],keys:[2],
 draw:(k,t,p)=>{let s='';if(k<=3){s+=fCone(7,24,{r:'7 m',h:'24 m',l:'25 m'},{w:260,h:MH}).raw;if(k>=2){const L=k==2?p(2):1;s+=`<rect x="270" y="140" width="${(200*L).toFixed(1)}" height="40" fill="${SK.lat}" fill-opacity=".35" stroke="${SK.edge}" stroke-width="2"/>`+G.t([370,200],'5 m wide · 110 m long',SK.ink,14)}}
  else s+=coneAt(4,2.5,[MW/2,200],40,{fill:{lat:'#E9C66E',base:'#D4A02A'},op:.6});s+=G.tag([MW/2,26],['l = 25 m','canvas 550 m²','550 ÷ 5 = 110 m','+ extra for stitching','heap: ⅓πr²h'][k],SK.ink);return s}};
MVs.m6c5={title:'Cone ratio rules',steps:[
 {c:'Same base radius: volumes are in the ratio of the <b>heights</b>; curved surfaces in the ratio of the <b>slant heights</b>.',d:2.4},
 {c:'Same height: volumes are in the ratio of the <b>squares</b> of the radii.',d:2},
 {c:'Equal curved surfaces: r₁l₁ = r₂l₂ — radii and slant heights in inverse ratio.',d:2},
 {c:'Equal volumes: r₁²h₁ = r₂²h₂.',d:1.6},
 {c:'Double the radius and halve the height: the volume doubles (2² × ½ = 2).',d:1.6}],keys:[4],
 draw:(k,t,p)=>{let s='';const a=k==1?[1.5,3]:[1.5,3],b=k==0?[1.5,5]:k==4?[3,1.5]:[3,3];s+=coneAt(a[0],a[1],[140,180],26,{fill:{lat:SK.lat,base:SK.top}})+coneAt(b[0],b[1],[340,180],26,{fill:{lat:SK.h,base:SK.top}});
  s+=G.tag([MW/2,26],['same r: V ∝ h, CSA ∝ l','same h: V ∝ r²','equal CSA: r₁l₁ = r₂l₂','equal V: r₁²h₁ = r₂²h₂','r × 2, h × ½ → V × 2'][k],SK.ink);return s}};
MVs.m6c6={title:'The bucket: slant height of a frustum',steps:[
 {c:'Cut the top off a cone with a cut parallel to the base: what is left is a <b>frustum</b> — a bucket shape.',d:2},
 {c:'R is the radius of the top (the rim), r of the bottom, h the height.',d:1.8},
 {c:'Draw a line down from the rim, straight to the bottom. It makes a right triangle.',d:2},
 {c:'Its sides are h and R − r, and the slant height l is the longest side.',d:1.8},
 {c:'So <b>l = √((R − r)² + h²)</b>.',d:1.4}],keys:[3,4],
 draw:(k,t,p)=>{let s='';const R=3.5,r=2,h=4;const sp=fFrust(R,r,h,{R:k>=1?'R':false,r:k>=1?'r':false,h:k>=1?'h':false,l:k>=3?'l':false},{w:MW,h:MH});s+=sp.raw;
  if(k>=2){const vw=fitView(SOL.frustum(R,r,h).V,MW,MH,{pad:44,yaw:32,tilt:22}),A=rimPt(vw,r,0,1),T=rimPt(vw,R,h,1),F=rimPt(vw,r,h,1);s+=G.dash(vw.P(A),vw.P(F),k==2?p(2):1,SK.h,2.6)+G.seg(vw.P(F),vw.P(T),1,SK.b,3.5);if(k>=3)s+=G.t(add(mid(vw.P(F),vw.P(T)),[0,-10]),'R − r',SK.b,14)}
  s+=G.tag([MW/2,26],['a frustum (bucket)','R top, r bottom, h height','a right triangle','sides h and R − r','l = √((R − r)² + h²)'][k],SK.ink);return s}};

/* ---------- Try-it widgets ---------- */
const coneFit=v=>({ctr:[0,v.ht/2,0],size:Math.max(2*v.r,v.ht)*1.6});
WG.s6_1=h=>solidLab(h,{controls:rng('r','Radius r',1,12,6,1,' cm')+rng('ht','Height h',1,16,8,1,' cm'),fit:coneFit,label:v=>'A cone',
 draw:(v,vw)=>{const S0=SOL.cone(v.r,v.ht),E=rimPt(vw,v.r,0,1);return solidSVG(S0,vw,{op:.18})+`<polygon points="${[[0,0,0],[0,v.ht,0],E].map(q=>vw.P(q).map(x=>x.toFixed(1)).join(',')).join(' ')}" fill="${SK.sl}" fill-opacity=".25" stroke="none"/>`+G.dash(vw.P([0,0,0]),vw.P([0,v.ht,0]),1,SK.h,2.6)+G.seg(vw.P([0,0,0]),vw.P(E),1,SK.r,3.5)+G.seg(vw.P(E),vw.P([0,v.ht,0]),1,SK.sl,3.5)},
 read:v=>{const l2=v.r*v.r+v.ht*v.ht,l=Math.sqrt(l2);return`r = ${v.r}, h = ${v.ht}<br>l = √(${v.r}² + ${v.ht}²) = √${l2} = ${chip((Number.isInteger(l)?l:'≈ '+l.toFixed(2))+' cm',true)}<br><small>The slant height is always longer than the height and the radius.</small>`}});
WG.s6_2=h=>{const W=460,H=320;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('L','Radius of the sector (= l)',4,20,10,1,' cm')+rng('th','Angle of the sector',30,330,216,6,'°')});
 live(h,v=>{const r=v.L*v.th/360,hh=Math.sqrt(Math.max(0,v.L*v.L-r*r)),sc=Math.min(9,110/v.L);svg.innerHTML=sectorS([120,230],v.L*sc,v.th)+G.t([120,300],'arc = 2πr',SK.l,14)+coneAt(r,hh,[340,170],Math.min(12,120/Math.max(r,hh)),{fill:{lat:SK.lat,base:SK.top}});
  rd.innerHTML=`Folded, the arc goes round the base: 2πr = (${v.th}/360) × 2π × ${v.L} → r = <b>${fmtN(r)} cm</b><br>Sector radius = slant height l = <b>${v.L} cm</b>; height h = √(l² − r²) = ${fmtN(hh)} cm<br>${chip('CSA = πrl = sector area = '+fmtN(PI7*r*v.L)+' cm²',true)}`})};
WG.s6_3=h=>solidLab(h,{controls:rng('r','Radius r',1,7,3.5,.5,' cm')+rng('ht','Height h',2,12,6,1,' cm')+rng('n','Cones of sand poured',0,3,1,1,''),fit:v=>({ctr:[0,v.ht/2,0],size:Math.max(2*v.r,v.ht)*1.7}),label:v=>'A cone and a cylinder with the same base and height',
 draw:(v,vw)=>{const C=SOL.cylinder(v.r,v.ht);let s=solidSVG(C,vw,{op:.04});if(v.n>0)s+=solidSVG(SOL.cylinder(v.r,v.ht*v.n/3),vw,{fill:{base:'#F3E3B5',lat:'#D4A02A'},op:.45,noHidden:true});return s+solidSVG(SOL.cone(v.r,v.ht),vw,{fill:{lat:SK.lat},op:.15})},
 read:v=>{const Vc=PI7*v.r*v.r*v.ht;return`Cylinder: πr²h = ${fmtN(Vc)} cm³<br>Cone: ⅓πr²h = ${chip(fmtN(Vc/3)+' cm³',true)}<br>${v.n} cone${v.n==1?'':'s'} of sand fill${v.n==1?'s':''} ${v.n==3?'the whole cylinder — full!':v.n+'/3 of the cylinder'}`}});
WG.s6_4=h=>solidLab(h,{controls:rng('r','Tent radius r',2,12,7,1,' m')+rng('ht','Tent height h',2,30,24,1,' m')+rng('w','Width of the cloth',1,6,5,.5,' m')+rng('x','Extra for stitching',0,2,0,.1,' m'),fit:coneFit,label:v=>'A conical tent',
 draw:(v,vw)=>solidSVG(SOL.cone(v.r,v.ht),vw,{fill:{lat:'#DDB14A',base:SK.top},op:.3}),
 read:v=>{const l=Math.sqrt(v.r*v.r+v.ht*v.ht),A=PI7*v.r*l;return`l = √(${v.r}² + ${v.ht}²) = ${fmtN(l)} m<br>Canvas = πrl = <b>${fmtN(A)} m²</b><br>${chip('cloth = '+fmtN(A)+' ÷ '+v.w+(v.x?' + '+fmtN(v.x):'')+' = '+fmtN(A/v.w+v.x)+' m',true)}<br>Air inside = ⅓πr²h = ${fmtN(PI7*v.r*v.r*v.ht/3)} m³`}});
WG.s6_5=h=>{const W=460,H=280;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('kr','Radius ×',.5,3,2,.5,'')+rng('kh','Height ×',.5,3,.5,.5,'')});
 live(h,v=>{svg.innerHTML=coneAt(1.2,2.5,[120,160],32,{fill:{lat:SK.lat,base:SK.top}})+G.t([120,265],'first',SK.ink,14)+coneAt(1.2*v.kr,2.5*v.kh,[330,160],Math.min(32,95/(1.2*v.kr),170/(2.5*v.kh)),{fill:{lat:SK.h,base:SK.top}})+G.t([330,265],'second',SK.ink,14);
  rd.innerHTML=`Radius × ${v.kr}, height × ${v.kh}<br>Volume (⅓πr²h) × ${v.kr}² × ${v.kh} = ${chip('× '+fmtN(v.kr*v.kr*v.kh),true)}${Math.abs(v.kr*v.kr*v.kh-1)<1e-9?' (equal volumes)':''}<br><small>The curved surface depends on r and l, so it does not change in such a simple way unless the cone keeps its shape.</small>`})};
WG.s6_6=h=>solidLab(h,{controls:rng('R','Rim radius R',2,14,14,1,' cm')+rng('r','Bottom radius r',1,12,7,1,' cm')+rng('ht','Height h',2,24,24,1,' cm'),fit:v=>({ctr:[0,v.ht/2,0],size:Math.max(2*v.R,v.ht)*1.6}),label:v=>'A bucket',
 draw:(v,vw)=>{const r=Math.min(v.r,v.R),S0=SOL.frustum(v.R,r,v.ht),A=rimPt(vw,r,0,1),F=rimPt(vw,r,v.ht,1),T=rimPt(vw,v.R,v.ht,1);return solidSVG(S0,vw,{op:.18})+G.dash(vw.P(A),vw.P(F),1,SK.h,2.6)+G.seg(vw.P(F),vw.P(T),1,SK.b,3.5)+G.seg(vw.P(A),vw.P(T),1,SK.sl,3.5)},
 read:v=>{const r=Math.min(v.r,v.R),d=v.R-r,l2=d*d+v.ht*v.ht,l=Math.sqrt(l2);return`R − r = ${d} cm, h = ${v.ht} cm<br>l = √(${d}² + ${v.ht}²) = √${l2} = ${chip((Number.isInteger(l)?l:'≈ '+l.toFixed(2))+' cm',true)}`}});

const CMv=[
 ['The right circular cone','Tents, caps, heaps and corn cobs: every cone question needs r, h and the slant height l.'],
 ['Curved and total surface area','Canvas for a tent, paper for a cap: πrl.'],
 ['Volume of a cone','A cone holds one third of its cylinder — a famous IIT fact.'],
 ['Tents, heaps and canvas','Cloth length = area ÷ width; heaps of grain and lime.'],
 ['Cone ratio rules','Ratio questions on cones, and the IIT identity 3πvh³ − c²h² + 9v² = 0.'],
 ['The bucket: slant height of a frustum','Buckets and lamp shades: a cone with its top cut off.']];
topicPack('sav7',()=>{
 Object.assign(MV,MVs);
 CM[6]=CMv;VIZ[6]=['s6_1','s6_2','s6_3','s6_4','s6_5','s6_6'];CHKAT[6]={0:'sa6a',1:'sa6b',2:'sa6c',3:'sa6d',4:'sa6e',5:'sa6f'};
 KEY[6]=[['Parts of a cone? Slant height?','Base radius r, height h (vertex to centre, at 90°), slant height l (vertex to the rim). l = √(r² + h²).','r, h, l: a right triangle.'],
  ['CSA and TSA of a cone?','CSA = πrl; TSA = πr(l + r). A sector of radius l and arc 2πr folds into the curved surface.','Pi r l.'],
  ['Volume of a cone?','V = ⅓πr²h — one third of the cylinder with the same base and height.','Three cones fill a cylinder.'],
  ['Cloth for a conical tent?','Area = πrl; length of cloth = area ÷ width (+ extra if asked).','Area ÷ width = length.'],
  ['Cone ratio rules?','Same r: V ∝ h, CSA ∝ l. Same h: V ∝ r². Equal CSA: r₁l₁ = r₂l₂. Equal V: r₁²h₁ = r₂²h₂.','Volume with r², surface with r × l.'],
  ['Slant height of a bucket (frustum)?','l = √((R − r)² + h²), R = top radius, r = bottom radius.','Pythagoras with R − r.']];
 CMX[6]={1:'The slant height l is used for the surface; the height h for the volume.',3:'Check the units: a tent “height 8 cm” in the book should be 8 m.'};
 Object.assign(CHK,{
  sa6a:{q:'A cone has r = 6 cm and h = 8 cm. Its slant height is',o:['10 cm','14 cm','7 cm','√28 cm'],a:0,w:'√(36 + 64) = 10 cm.'},
  sa6b:{q:'A cone has r = 7 cm and l = 10 cm. Its CSA is',o:['220 cm²','154 cm²','374 cm²','440 cm²'],a:0,w:'22/7 × 7 × 10 = 220 cm². (374 is the TSA.)'},
  sa6c:{q:'A cone and a cylinder have the same base and height. The cylinder holds 300 cm³. The cone holds',o:['100 cm³','150 cm³','300 cm³','900 cm³'],a:0,w:'One third: 100 cm³.'},
  sa6d:{q:'A tent needs 550 m² of cloth 5 m wide. Length of cloth:',o:['110 m','2750 m','55 m','105 m'],a:0,w:'550 ÷ 5 = 110 m.'},
  sa6e:{q:'The radius of a cone is doubled and its height halved. Its volume',o:['doubles','halves','stays the same','is 4 times'],a:0,w:'2² × ½ = 2.'},
  sa6f:{q:'A bucket has top radius 14 cm, bottom radius 7 cm, height 24 cm. Its slant height is',o:['25 cm','24 cm','31 cm','√527 cm'],a:0,w:'√(7² + 24²) = √625 = 25 cm.'}});
 Object.assign(EX,{
  es6a:{q:'A corn cob is like a cone: radius 2.1 cm, length 20 cm. Each cm² carries 4 grains. About how many grains? (Book, solved example 15)',s:[['Slant height','√(20² + 2.1²) = √404.41 ≈ 20.11 cm.'],['CSA','22/7 × 2.1 × 20.11 ≈ 132.73 cm².'],['Grains','4 × 132.73 ≈ 531.']]},
  es6b:{q:'What length of tarpaulin 3 m wide makes a conical tent of height 8 m and radius 6 m, with 20 cm extra? (π = 3.14) (Book, solved example 16 — the book prints “8 cm”; it is 8 m.)',s:[['l','√(64 + 36) = 10 m.'],['CSA','3.14 × 6 × 10 = 188.4 m².'],['Length','188.4 ÷ 3 = 62.8 m; + 0.2 = 63 m.']]}});
 MODS.push({n:6,title:'Cone',short:'Cone',
  cov:['Right circular cone: r, h, l = √(r² + h²)','CSA πrl; TSA πr(l + r); a sector folds into a cone','Volume ⅓πr²h','Tents, cloth, heaps','Cone ratio rules','Frustum (bucket): l = √((R − r)² + h²)'],
  wid:['Slant height finder','Sector to cone','Sand pour','Tent maker','Cone ratio lab','Bucket','Game · Cone quiz'],
  hook:`<h3>Caps, cones and tents</h3><p>A birthday cap is a flat sector of paper folded round. An ice-cream cone holds exactly one third of a cylinder of the same size. One right triangle — r, h and l — unlocks every formula here.</p><div class="spark"><div><span>🎉</span>A joker’s cap.</div><div><span>⛺</span>A conical tent.</div><div><span>🌽</span>A corn cob.</div></div>`,
  unpack:[pf('The height goes straight down the middle; the slant height goes down the side.','A right circular cone has base radius r, height h and slant height l, with l² = r² + h².'),
   pf('Open the cone out: a fan-shaped piece of a circle.','CSA = πrl; TSA = πr(l + r). A sector of radius l with arc 2πr forms the curved surface.'),
   pf('Three cones of sand fill a cylinder of the same base and height.','V = ⅓πr²h.'),
   pf('Divide the area of canvas by the width of the cloth.','Length of cloth = CSA ÷ width of cloth.'),
   pf('Volume grows with r × r × h; surface with r × l.','For cones: V ∝ r²h; CSA ∝ rl.'),
   pf('Drop a line from the rim to the bottom: a right triangle with sides h and R − r.','Slant height of a frustum: l = √((R − r)² + h²).')],
  sandbox:sb('Sector to cone','Fold a sector into a cone.','s6_2')+sb('Sand pour','How many cones fill the cylinder?','s6_3'),
  anim:mvc('m6c2','CSA of a cone (replay)','')+mvc('m6c3','Volume of a cone (replay)',''),
  checks:['sa6a','sa6b','sa6c'],ex:['es6a','es6b'],game:'<div data-w="gs6"></div>',
  t:['Using h instead of l in πrl.','Using l instead of h in ⅓πr²h.','Forgetting the ⅓ in the volume.','Using r instead of R − r for the slant height of a bucket.']});
});
WG.gs6=h=>quick(h,'🍦 Cone quiz',()=>{const T=pick([[3,4,5],[6,8,10],[5,12,13],[7,24,25]]),w=pick(['l','C']);return{q:`Cone r = ${T[0]}, h = ${T[1]}. ${w=='l'?'Slant height':'CSA in terms of π (number before π)'} = ?`,a:w=='l'?T[2]:T[0]*T[2],w:w=='l'?'√(r² + h²).':'πrl.'}});
}
