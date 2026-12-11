'use strict';
/* ================= SURFACE AREA AND VOLUME – 1 · MODULE 4 · Prisms ================= */
{
const MW=480,MH=320,MVs={};
const P2=(Q,s,c,col,op=.25)=>`<polygon points="${Q.map(q=>(c[0]+q[0]*s).toFixed(1)+','+(c[1]-q[1]*s).toFixed(1)).join(' ')}" fill="${col}" fill-opacity="${op}" stroke="${SK.edge}" stroke-width="2.4" stroke-linejoin="round"/>`;
/* bases in the floor plane (x, z) */
const BASES={tri:['Right triangle',v=>[[0,0],[v.p,0],[0,-v.q]],v=>v.p*v.q/2,v=>v.p+v.q+Math.hypot(v.p,v.q),v=>`½ × ${v.p} × ${v.q}`],
 rhom:['Rhombus',v=>[[-v.p/2,0],[0,-v.q/2],[v.p/2,0],[0,v.q/2]],v=>v.p*v.q/2,v=>4*Math.hypot(v.p/2,v.q/2),v=>`½ × ${v.p} × ${v.q} (diagonals)`],
 trap:['Trapezium',v=>[[0,0],[v.p,0],[v.p*.75,-v.q],[v.p*.25,-v.q]],v=>(v.p+v.p/2)/2*v.q,v=>v.p+v.p/2+2*Math.hypot(v.p/4,v.q),v=>`½ × (${v.p} + ${fmtN(v.p/2)}) × ${v.q}`],
 rect:['Rectangle (a cuboid)',v=>[[0,0],[v.p,0],[v.p,-v.q],[0,-v.q]],v=>v.p*v.q,v=>2*(v.p+v.q),v=>`${v.p} × ${v.q}`]};

MVs.m4c1={title:'Volume of a prism',steps:[
 {c:'A loaf of bread: every slice has the same shape. The face you see is the <b>cross-section</b>.',d:2},
 {c:'A prism is a stack of equal slices, like the loaf.',d:2.4},
 {c:'Each slice 1 cm thick has volume = <b>area of the base × 1</b>.',d:1.8},
 {c:'Stack h of them: <b>volume = base area × height</b>.',d:1.8},
 {c:'This works for every prism — triangle, rhombus, any shape — and for the cuboid: (l × b) × h.',d:1.6}],keys:[3,4],
 draw:(k,t,p)=>{const base=[[0,0],[4,0],[0,-3]],H=5,full=SOL.prism(base,H),vw=fitView(full.V,MW,MH,{pad:60,yaw:28,tilt:22});let s='';
  const n=k<=1?Math.max(1,Math.round((k==0?1:1+4*p(1)))):k==2?1:5,hh=k>=3?(k==3?H*p(3):H):n;
  if(k==2){s+=solidSVG(SOL.prism(base,1),vw,{fill:{base:SK.top,lat:SK.lat}})+G.tag([MW/2,26],'one slice: area × 1',SK.ink);return s}
  for(let i=0;i<(k>=3?1:n);i++){const S0=SOL.prism(base,k>=3?Math.max(.05,hh):1);S0.V=S0.V.map(q=>[q[0],q[1]+(k>=3?0:i),q[2]]);s+=solidSVG(S0,vw,{fill:{base:SK.top,lat:SK.lat}})}
  if(k>=3)s+=dimSVG(vw,[4,0,0],[4,hh,0],'h',SK.h,[1,2,-1]);const msg=['the cross-section','a stack of equal slices','','V = base area × h','any prism'][k];if(msg)s+=G.tag([MW/2,26],msg,SK.ink);return s}};
MVs.m4c2={title:'Surface area of a prism',steps:[
 {c:'A triangular prism: two triangle bases and three rectangles round the side.',d:1.6},
 {c:'Unfold the rectangles into one strip. Its length is the <b>perimeter of the base</b>.',d:2.6},
 {c:'Its height is the height of the prism. So <b>lateral surface area = perimeter of base × height</b>.',d:2},
 {c:'Add the two bases: <b>total surface area = LSA + 2 × base area</b>.',d:1.6},
 {c:'For a cuboid: perimeter 2(l + b) × h — the same rule you already know.',d:1.4}],keys:[2,3],
 draw:(k,t,p)=>{let s='';const a=3,b=4,c=5,H=4;if(k==0){const S0=SOL.prism([[0,0],[4,0],[0,-3]],H),vw=fitView(S0.V,MW,MH,{pad:60});return solidSVG(S0,vw,{fill:{base:SK.top}})}
  const sc=26,x0=(MW-12*sc)/2,y0=110;[[3,SK.front],[4,SK.side],[5,SK.front]].forEach(([w,col],i)=>{const xs=x0+[0,3,7][i]*sc;s+=G.fade(`<rect x="${xs}" y="${y0}" width="${w*sc}" height="${H*sc}" fill="${col}" fill-opacity=".3" stroke="${SK.edge}" stroke-width="2"/>`+G.t([xs+w*sc/2,y0+H*sc/2+5],w+' × '+H,SK.ink,14),k==1?clamp(p(1)*3-i,0,1):1)});
  if(k>=2)s+=G.t([MW/2,y0+H*sc+24],'perimeter 3 + 4 + 5 = 12, height 4 → LSA = 48',SK.ink,14);
  if(k>=3){s+=P2([[0,0],[4,0],[0,3]],sc*.7,[x0+3*sc,y0-6],SK.top,.35)+P2([[0,0],[4,0],[0,-3]],sc*.7,[x0+3*sc,y0+H*sc+6],SK.top,.35);s+=G.tag([MW/2,26],'TSA = 48 + 2 × 6 = 60',SK.ink)}
  if(k==4)s+=G.tag([MW/2,56],'cuboid: 2(l + b) × h',SK.ink);return s}};
MVs.m4c3={title:'Triangle bases: Heron’s formula',steps:[
 {c:'A triangle with sides 13, 14 and 15 cm. There is no height given. How do we find its area?',d:1.6},
 {c:'First the <b>semi-perimeter</b>: s = (13 + 14 + 15) ÷ 2 = 21.',d:1.8},
 {c:'Then s − a, s − b, s − c: 8, 7 and 6.',d:1.6},
 {c:'Heron’s formula: area = √(s(s − a)(s − b)(s − c)) = √(21 × 8 × 7 × 6) = √7056 = <b>84 cm²</b>.',d:2.4},
 {c:'Check: the height on the 14 cm side is 12, and ½ × 14 × 12 = 84 ✓.',d:2}],keys:[3,4],
 draw:(k,t,p)=>{const A=[0,0],B=[14,0],C=[5,12],s0=17,c0=[120,270];let s=P2([A,B,C],s0,c0,SK.top,.25);const P=q=>[c0[0]+q[0]*s0,c0[1]-q[1]*s0];
  s+=G.t(add(mid(P(A),P(B)),[0,20]),'14',SK.l,16)+G.t(add(mid(P(B),P(C)),[16,0]),'15',SK.l,16)+G.t(add(mid(P(A),P(C)),[-18,0]),'13',SK.l,16);
  if(k==4)s+=G.dash(P(C),P([5,0]),1,SK.h,2.4)+G.t(add(P([5,6]),[12,0]),'12',SK.h,15);
  const msg=['','s = 21','8, 7, 6','√(21 × 8 × 7 × 6) = 84','½ × 14 × 12 = 84 ✓'][k];if(msg)s+=G.tag([MW/2,26],msg,SK.ink);return s}};
MVs.m4c4={title:'The regular hexagonal prism',steps:[
 {c:'A regular hexagon with side a is made of <b>6 equal equilateral triangles</b>.',d:2},
 {c:'One equilateral triangle has area (√3/4) a². So the hexagon has area <b>6 × (√3/4) a²</b>.',d:2.4},
 {c:'A hexagonal prism has this hexagon as its base. Volume = <b>(6√3/4) a² × h</b>.',d:2},
 {c:'Its 6 side faces are rectangles a × h: <b>LSA = 6ah</b>.',d:1.6},
 {c:'Total surface area = 6ah + 2 × (6√3/4) a².',d:1.4}],keys:[1,2,3],
 draw:(k,t,p)=>{let s='';if(k<=1){const H=SOL.ngon(6,1,0),sc=95,c=[MW/2,MH/2+10];for(let i=0;i<6;i++){const T=[[0,0],H[i],H[(i+1)%6]].map(q=>[q[0],-q[1]]);s+=G.fade(P2(T,sc,c,i%2?SK.top:SK.b,.3),k==0?clamp(p(0)*6-i,0,1):1)}if(k==1)s+=G.tag([MW/2,26],'6 × (√3/4) a²',SK.ink);return s}
  const S0=SOL.prism(SOL.ngon(6,2,0),4),vw=fitView(S0.V,MW,MH,{pad:60,yaw:20,tilt:22});s+=solidSVG(S0,vw,{hl:k==3?['lat']:k==2?['base']:undefined,fill:{base:SK.top,lat:SK.lat}});
  s+=G.tag([MW/2,26],['','','V = (6√3/4) a² × h','LSA = 6ah','TSA = 6ah + 2 × (6√3/4) a²'][k],SK.ink);return s}};

WG.s4_1=h=>solidLab(h,{controls:sel('sh','Base',Object.entries(BASES).map(([k,v])=>[k,v[0]]),'tri')+rng('p','Base size p',2,8,4,1,' cm')+rng('q','Base size q',2,8,3,1,' cm')+rng('ht','Height of the prism',2,10,5,1,' cm'),yaw:28,
 fit:v=>({ctr:[0,v.ht/2,0],size:Math.max(v.p,v.q,v.ht)*1.7}),label:v=>BASES[v.sh][0]+' prism',
 draw:(v,vw)=>{const S0=SOL.prism(BASES[v.sh][1](v),v.ht);return solidSVG(S0,vw,{fill:{base:SK.top,lat:SK.lat},hl:['base']})},
 read:v=>{const A=BASES[v.sh][2](v);return`Base area = ${BASES[v.sh][4](v)} = <b>${fmtN(A)} cm²</b><br>${chip('V = base area × h = '+fmtN(A)+' × '+v.ht+' = '+fmtN(A*v.ht)+' cm³',true)}<br><small>The base (shaded) is the same all the way up.</small>`}});
WG.s4_2=h=>solidLab(h,{controls:sel('sh','Base',Object.entries(BASES).map(([k,v])=>[k,v[0]]),'tri')+rng('p','Base size p',2,8,4,1,' cm')+rng('q','Base size q',2,8,3,1,' cm')+rng('ht','Height',2,10,5,1,' cm'),yaw:28,
 fit:v=>({ctr:[0,v.ht/2,0],size:Math.max(v.p,v.q,v.ht)*1.7}),label:v=>BASES[v.sh][0]+' prism',
 draw:(v,vw)=>solidSVG(SOL.prism(BASES[v.sh][1](v),v.ht),vw,{hl:['lat'],fill:{lat:SK.lat,base:SK.top}}),
 read:v=>{const P=BASES[v.sh][3](v),A=BASES[v.sh][2](v),L=P*v.ht;return`Perimeter of base = <b>${fmtN(P)} cm</b><br>LSA = ${fmtN(P)} × ${v.ht} = ${chip(fmtN(L)+' cm²',true)}<br>TSA = LSA + 2 × ${fmtN(A)} = ${chip(fmtN(L+2*A)+' cm²',true)}`}});
WG.s4_3=h=>{const W=460,H=300;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('a','Side a',2,20,13,1,' cm')+rng('b','Side b',2,20,14,1,' cm')+rng('c','Side c',2,20,15,1,' cm')});
 live(h,v=>{const {a,b,c}=v;if(a+b<=c||b+c<=a||a+c<=b){svg.innerHTML=G.t([W/2,H/2],'These three sides cannot make a triangle.',SK.h,16);rd.innerHTML=chip('Two sides must add up to more than the third.',false);return}
  const x=(b*b+c*c-a*a)/(2*b),y=Math.sqrt(Math.max(0,c*c-x*x)),sc=Math.min(320/Math.max(b,Math.abs(x)+1,b-x),200/y),A=[0,0],B=[b,0],C=[x,y],off=[W/2-sc*b/2,H-40];
  svg.innerHTML=P2([A,B,C],sc,off,SK.top,.28)+G.t([off[0]+sc*b/2,off[1]+22],'b = '+b,SK.l,14)+G.t([off[0]+sc*(b+x)/2+18,off[1]-sc*y/2],'a = '+a,SK.l,14)+G.t([off[0]+sc*x/2-24,off[1]-sc*y/2],'c = '+c,SK.l,14);
  const s=(a+b+c)/2,ar=Math.sqrt(s*(s-a)*(s-b)*(s-c));rd.innerHTML=`s = (${a} + ${b} + ${c}) ÷ 2 = <b>${fmtN(s)}</b><br>s − a, s − b, s − c = ${fmtN(s-a)}, ${fmtN(s-b)}, ${fmtN(s-c)}<br>Area = √(${fmtN(s)} × ${fmtN(s-a)} × ${fmtN(s-b)} × ${fmtN(s-c)}) = ${chip(Number.isInteger(ar)?ar+' cm²':'≈ '+ar.toFixed(2)+' cm²',true)}`})};
WG.s4_4=h=>solidLab(h,{controls:rng('a','Side of the hexagon a',1,6,2,.5,' cm')+rng('ht','Height h',2,12,5,1,' cm'),yaw:20,
 fit:v=>({ctr:[0,v.ht/2,0],size:Math.max(2*v.a,v.ht)*1.6}),label:v=>'Regular hexagonal prism',
 draw:(v,vw)=>solidSVG(SOL.prism(SOL.ngon(6,v.a,0),v.ht),vw,{fill:{base:SK.top,lat:SK.lat}}),
 read:v=>{const B=6*Math.sqrt(3)/4*v.a*v.a;return`Base = (6√3/4) × ${v.a}² = ${fmtN(1.5*v.a*v.a)}√3 ≈ <b>${B.toFixed(2)} cm²</b><br>V = base × h ≈ ${chip((B*v.ht).toFixed(2)+' cm³',true)}<br>LSA = 6 × ${v.a} × ${v.ht} = <b>${6*v.a*v.ht} cm²</b> · TSA ≈ ${(6*v.a*v.ht+2*B).toFixed(2)} cm²`}});

const CMv=[
 ['Volume of a prism','One rule — base area × height — gives the volume of every prism, even odd shapes.'],
 ['Surface area of a prism','Tents, boxes and sheds: the sides are perimeter × height.'],
 ['Triangle bases and Heron’s formula','When a triangle has three sides but no height, Heron’s formula gives its area.'],
 ['The regular hexagonal prism','Pencils, nuts and honeycombs: a hexagon is six equilateral triangles.']];
topicPack('sav7',()=>{
 Object.assign(MV,MVs);
 CM[4]=CMv;VIZ[4]=['s4_1','s4_2','s4_3','s4_4'];CHKAT[4]={0:'sa4a',1:'sa4b',2:'sa4c',3:'sa4d'};
 KEY[4]=[['Volume of any prism?','V = area of the base (cross-section) × height (length).','A loaf: slice area × length.'],
  ['Surface area of a prism?','LSA = perimeter of base × height. TSA = LSA + 2 × base area.','Unroll the sides into one strip.'],
  ['Area of a triangle from its three sides?','s = (a + b + c) ÷ 2; area = √(s(s − a)(s − b)(s − c)).','Half the perimeter first.'],
  ['Regular hexagonal prism?','Base = (6√3/4) a²; V = (6√3/4) a² h; LSA = 6ah; TSA = 6ah + 2 × (6√3/4) a².','Six equilateral triangles.']];
 CMX[4]={0:'The “height” of a prism lying on its side is its length.',3:'The book writes “Area of a regular hexagonal prism = (6√3/4)a²”. That is the area of its hexagon <b>base</b>, not of the whole prism.'};
 Object.assign(CHK,{
  sa4a:{q:'A prism has a base of area 12 cm² and height 10 cm. Its volume is',o:['120 cm³','22 cm³','1.2 cm³','60 cm³'],a:0,w:'12 × 10 = 120 cm³.'},
  sa4b:{q:'A triangular prism has base sides 3, 4, 5 cm and height 10 cm. Its lateral surface area is',o:['120 cm²','60 cm²','132 cm²','600 cm²'],a:0,w:'(3 + 4 + 5) × 10 = 120 cm².'},
  sa4c:{q:'For a triangle with sides 5, 12, 13 cm, the semi-perimeter s is',o:['15 cm','30 cm','13 cm','10 cm'],a:0,w:'(5 + 12 + 13) ÷ 2 = 15. (Area = √(15 × 10 × 3 × 2) = 30 cm².)'},
  sa4d:{q:'A regular hexagonal prism has side 2 cm and height 10 cm. Its lateral surface area is',o:['120 cm²','60 cm²','20 cm²','240 cm²'],a:0,w:'6ah = 6 × 2 × 10 = 120 cm².'}});
 Object.assign(EX,{
  es4a:{q:'The base of a prism is a rhombus with diagonals 28 cm and 96 cm. The prism is 32 cm high. Find its volume. (Book, Level III, S2)',s:[['Base','½ × 28 × 96 = 1344 cm².'],['Volume','1344 × 32 = 43 008 cm³.']]},
  es4b:{q:'A triangular prism has base sides 13, 14, 15 cm and height 20 cm. Find its volume and total surface area.',s:[['Base (Heron)','s = 21; √(21 × 8 × 7 × 6) = 84 cm².'],['Volume','84 × 20 = 1680 cm³.'],['TSA','42 × 20 + 2 × 84 = 840 + 168 = 1008 cm².']]}});
 MODS.push({n:4,title:'Prisms',short:'Prisms',
  cov:['V = base area × height (uniform cross-section)','LSA = perimeter of base × height; TSA = LSA + 2 × base','Heron’s formula for triangle bases','Regular hexagonal prism: base (6√3/4)a², LSA 6ah'],
  wid:['Prism volume','Prism surface','Heron calculator','Hexagonal prism','Game · Slice it'],
  hook:`<h3>One rule for every prism</h3><p>A loaf of bread, a tent, a pencil and a beam all have the same shape all along their length. Their volume is always the area of the end × the length.</p><div class="spark"><div><span>🍞</span>A loaf: slices of one shape.</div><div><span>⛺</span>A tent: a triangular prism.</div><div><span>✏️</span>A pencil: a hexagonal prism.</div></div>`,
  unpack:[pf('Every slice is the same. Area of one slice × how many slices.','The volume of a right prism is V = B × h, where B is the area of its base (uniform cross-section).'),
   pf('The sides unroll into one long rectangle: perimeter by height.','LSA of a right prism = perimeter of base × h; TSA = LSA + 2B.'),
   pf('Half the perimeter, then multiply four numbers and take the square root.','Heron’s formula: Δ = √(s(s − a)(s − b)(s − c)), s = (a + b + c)/2.'),
   pf('A hexagon is six equal triangles round its centre.','Area of a regular hexagon of side a = (6√3/4)a²; regular hexagonal prism: V = (6√3/4)a²h, LSA = 6ah.')],
  sandbox:sb('Prism volume','Change the base shape and the height.','s4_1')+sb('Heron calculator','Any three sides.','s4_3'),
  anim:mvc('m4c1','Volume of a prism (replay)','')+mvc('m4c3','Heron’s formula (replay)',''),
  checks:['sa4a','sa4b','sa4c'],ex:['es4a','es4b'],game:'<div data-w="gs4"></div>',
  t:['Using a side of the base instead of the base area.','Forgetting the two bases in the total surface area.','Forgetting to halve the perimeter in Heron’s formula.','Calling (6√3/4)a² the area of the whole hexagonal prism.']});
});
WG.gs4=h=>quick(h,'🍞 Slice it',()=>{const B=pick([6,8,12,15,20,24]),H=pick([3,4,5,10]);return{q:`A prism has base area ${B} cm² and height ${H} cm. Volume (cm³) = ?`,a:B*H,w:'Base area × height.'}});
}
