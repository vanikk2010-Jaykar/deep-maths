'use strict';
/* ================= SURFACE AREA AND VOLUME – 1 · MODULE 5 · Cylinder ================= */
{
const MW=480,MH=320,MVs={},PI7=22/7;
const rect=(x,y,w,h,col,op=.3,txt='',tc=SK.ink)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${h.toFixed(1)}" fill="${col}" fill-opacity="${op}" stroke="${SK.edge}" stroke-width="2"/>`+(txt?G.t([x+w/2,y+h/2+5],txt,tc,14):'');
const disc=(c,r,col,op=.3)=>`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${r.toFixed(1)}" fill="${col}" fill-opacity="${op}" stroke="${SK.edge}" stroke-width="2"/>`;
const cylAt=(r,h,c,s,o={})=>{const S0=SOL.cylinder(r,h);return solidSVG(S0,view({s,c,ctr:[0,h/2,0],tilt:o.tilt==null?20:o.tilt,yaw:30}),o)};
/* the curved surface unrolled: a rectangle 2πr wide (scaled) and h high */
const unroll=(r,h,t,x0,y0,s,lab=true)=>rect(x0,y0,2*PI*r*s*t,h*s,SK.lat,.35)+(lab&&t>.95?G.t([x0+PI*r*s,y0+h*s+20],'2πr',SK.l,15)+G.t([x0-16,y0+h*s/2+5],'h',SK.h,15):'');

MVs.m5c1={title:'The right circular cylinder',steps:[
 {c:'A tin can is a <b>cylinder</b>: two equal circles (the bases) and a curved side.',d:1.6},
 {c:'The line joining the centres of the circles is at 90° to them: a <b>right circular cylinder</b>. r is the radius, h the height.',d:2.4},
 {c:'Peel off the label and lay it flat…',d:2.6},
 {c:'…it is a <b>rectangle</b>! Its width is the distance round the circle, <b>2πr</b>. Its height is <b>h</b>.',d:2},
 {c:'Cut a cylinder straight down through its axis: the cut face is a rectangle 2r by h.',d:1.6}],keys:[1,3],
 draw:(k,t,p)=>{let s='';const r=2,h=4.4,sc=34;if(k<=1){const B=SOL.cylinder(r,h),vw=fitView(B.V,MW,MH,{pad:60});s+=solidSVG(B,vw,{fill:{base:SK.top,lat:SK.lat}});if(k==1){s+=dimSVG(vw,[0,h,0],rimPt(vw,r,h,-1),'r',SK.r,[0,h+1,0],14)+dimSVG(vw,rimPt(vw,r,0,1),rimPt(vw,r,h,1),'h',SK.h,[0,h/2,0])}return s}
  if(k<=3){s+=cylAt(r,h,[80,170],20,{fill:{base:SK.top,lat:SK.lat},hl:['base']});s+=unroll(r,h,k==2?p(2):1,150,126,20);if(k==3)s+=G.tag([MW/2,26],'label = rectangle 2πr × h',SK.ink);return s}
  const B=SOL.cylinder(r,h),vw=fitView(B.V,MW,MH,{pad:60});s+=solidSVG(B,vw,{op:.08});const Q=[[-r,0,0],[r,0,0],[r,h,0],[-r,h,0]].map(vw.P);s+=G.fade(`<polygon points="${Q.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${SK.h}" fill-opacity=".35" stroke="${SK.h}" stroke-width="2.4"/>`,p(4));s+=G.tag([MW/2,26],'cross-section: a rectangle 2r × h',SK.ink);return s}};
MVs.m5c2={title:'Curved and total surface area',steps:[
 {c:'The curved surface unrolls into a rectangle 2πr by h.',d:1.8},
 {c:'So the <b>curved surface area (CSA) = 2πrh</b>.',d:1.6},
 {c:'Add the two circular ends: 2 × πr².',d:1.8},
 {c:'<b>Total surface area (TSA) = 2πrh + 2πr² = 2πr(h + r)</b>.',d:1.6},
 {c:'Open at one end (a tumbler, a tank without a lid): CSA + πr².',d:1.6}],keys:[1,3,4],
 draw:(k,t,p)=>{let s='';const r=2,h=4,sc=14;s+=unroll(r,h,1,120,90,sc);if(k>=2){s+=G.fade(disc([120+PI*r*sc,90-r*sc-6],r*sc,SK.top,.35),k==2?p(2):1);if(k!=4)s+=G.fade(disc([120+PI*r*sc,90+h*sc+r*sc+6],r*sc,SK.top,.35),k==2?p(2):1)}
  s+=G.tag([MW/2,22],['CSA = 2πr × h','CSA = 2πrh','+ 2 circles πr²','TSA = 2πr(h + r)','open at one end: 2πrh + πr²'][k],SK.ink);return s}};
MVs.m5c3={title:'Volume of a cylinder',steps:[
 {c:'Stack equal coins: the stack is a cylinder.',d:2.4},
 {c:'Each layer is a circle of area <b>πr²</b>.',d:1.6},
 {c:'h layers: <b>volume = πr² × h</b> — base area × height, just like a prism.',d:1.8},
 {c:'14 temple pillars, radius 20 cm, height 10 m: each = 22/7 × 0.2 × 0.2 × 10 = 44/35 m³.',d:2.2},
 {c:'All 14: 14 × 44/35 = <b>17.6 m³</b> of concrete.',d:1.6}],keys:[2,4],
 draw:(k,t,p)=>{let s='';const r=2,H=4;const vw=view({s:34,c:[MW/2,250],ctr:[0,0,0],tilt:22,yaw:30});const n=k==0?Math.max(1,Math.round(16*p(0))):16;
  if(k<=2){for(let i=0;i<n;i++){const C=SOL.cylinder(r,.25);C.V=C.V.map(q=>[q[0],q[1]+i*.25,q[2]]);s+=solidSVG(C,vw,{fill:{base:'#FCD34D',lat:'#F59E0B'},op:.5})}if(k>=1)s+=G.tag([MW/2,26],k==1?'one layer: πr²':'V = πr² × h',SK.ink);return s}
  for(let i=0;i<7;i++)s+=cylAt(.5,5,[60+i*60,170],22,{fill:{base:SK.top,lat:'#D6D3D1'}});s+=G.tag([MW/2,26],k==3?'one pillar: 44/35 m³':'14 pillars: 17.6 m³',SK.ink);return s}};
MVs.m5c4={title:'Rolling a sheet into a cylinder',steps:[
 {c:'A sheet of paper 22 cm by 6 cm is rolled so that the 22 cm side goes round.',d:2},
 {c:'The side that goes round becomes the <b>circumference</b>: 2πr = 22 → r = 3.5 cm.',d:2},
 {c:'The other side becomes the <b>height</b>: h = 6 cm.',d:1.6},
 {c:'Volume = 22/7 × 3.5 × 3.5 × 6 = <b>231 cm³</b>.',d:1.6},
 {c:'Rolled the other way (6 cm round, 22 cm high), you get a thin tall cylinder with a different volume!',d:2}],keys:[1,2,4],
 draw:(k,t,p)=>{let s='';const sc=12;if(k<=2){s+=rect(40,110,22*sc,6*sc,SK.lat,.35,'22 cm × 6 cm');s+=G.t([40+11*sc,110+6*sc+22],'22 cm → goes round',SK.l,14);if(k>=1)s+=cylAt(3.5,6,[390,170],13,{fill:{base:SK.top,lat:SK.lat}})+G.t([390,280],k>=2?'r = 3.5, h = 6':'2πr = 22',SK.r,14);return s}
  s+=cylAt(3.5,6,[140,170],13,{fill:{base:SK.top,lat:SK.lat}})+G.t([140,280],'V = 231 cm³',SK.ink,15);if(k==4)s+=cylAt(6/(2*PI),22,[360,170],9,{fill:{base:SK.top,lat:SK.lat}})+G.t([360,300],'6 round, 22 high: V ≈ 63 cm³',SK.ink,14);return s}};
MVs.m5c5={title:'Hollow cylinders and pipes',steps:[
 {c:'A pipe has an outer radius R and an inner radius r.',d:1.6},
 {c:'The metal is a big cylinder with a small cylinder taken out.',d:2},
 {c:'Volume of metal = πR²h − πr²h = <b>π(R² − r²)h</b>.',d:1.8},
 {c:'Outside surface 2πRh, inside surface 2πrh, and two rings at the ends, each π(R² − r²).',d:2.4},
 {c:'Thickness = R − r.',d:1.4}],keys:[2,3],
 draw:(k,t,p)=>{const sp=fPipe(3,2,6,{R:'R',r:'r',h:'h'},{w:MW,h:MH});return sp.raw+G.tag([MW/2,26],['outer R, inner r','big − small','π(R² − r²)h','2πRh + 2πrh + 2 rings','thickness = R − r'][k],SK.ink)}};
MVs.m5c6={title:'Rollers and wound wire',steps:[
 {c:'A road roller is a cylinder. In one turn it rolls flat a rectangle.',d:2},
 {c:'That rectangle is its curved surface: 2πr × length. One turn covers <b>2πrl</b>.',d:2.2},
 {c:'500 turns cover 500 × 2πrl. Then cost = area × rate.',d:1.8},
 {c:'Wire wound round a cylinder: each turn is one circumference long.',d:2},
 {c:'Number of turns = length of the cylinder ÷ thickness of the wire. Wire = turns × 2πr.',d:1.8}],keys:[1,4],
 draw:(k,t,p)=>{let s='';if(k<=2){const run=k==0?p(0):1;s+=rect(30,200,run*370,60,'#A3E635',.35,'');s+=cylAt(1.6,3.2,[60+run*360,170],22,{tilt:70,fill:{base:SK.top,lat:'#94A3B8'}});if(k>=1)s+=G.tag([MW/2,26],k==1?'one turn = 2πr × length':'area = turns × 2πrl',SK.ink);return s}
  s+=cylAt(2,5,[MW/2,170],28,{fill:{base:SK.top,lat:SK.lat}});const vw=view({s:28,c:[MW/2,170],ctr:[0,2.5,0],tilt:20,yaw:30});for(let i=0;i<14;i++){const y=.2+i*.33;const P=SOL.ngon(40,2.05,0).map(q=>vw.P([q[0],y,q[1]]));s+=`<polyline points="${P.slice(0,21).map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#B45309" stroke-width="3" opacity="${clamp((k==3?p(3):1)*14-i,0,1)}"/>`}
  s+=G.tag([MW/2,26],k==3?'each turn = 2πr':'turns = length ÷ wire thickness',SK.ink);return s}};
MVs.m5c7={title:'Cylinder ratio rules',steps:[
 {c:'Double the radius, keep the height: the curved surface (2πrh) <b>doubles</b>.',d:2},
 {c:'But the volume (πr²h) becomes <b>4 times</b>: r is squared.',d:2},
 {c:'Double the height, keep the radius: CSA and volume both double.',d:2},
 {c:'Equal volumes: r₁²h₁ = r₂²h₂. Equal CSA: r₁h₁ = r₂h₂.',d:2},
 {c:'Ratio questions: write the formula for each, divide, and π cancels.',d:1.6}],keys:[1,3,4],
 draw:(k,t,p)=>{let s='';const a=k==2?[1.5,2.5]:[1.5,3],b=k==2?[1.5,5]:[3,3];s+=cylAt(a[0],a[1],[140,170],26,{fill:{base:SK.top,lat:SK.lat}})+cylAt(b[0],b[1],[340,170],26,{fill:{base:SK.top,lat:SK.lat}});
  s+=G.tag([MW/2,26],['r × 2 → CSA × 2','r × 2 → V × 4','h × 2 → CSA × 2, V × 2','V: r²h · CSA: rh','divide; π cancels'][k],SK.ink);return s}};

/* ---------- Try-it widgets ---------- */
const cylFit=v=>({ctr:[0,v.ht/2,0],size:Math.max(2*v.r,v.ht)*1.6});
WG.s5_1=h=>{const W=460,H=320;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('r','Radius r',1,4,2,.5,' cm')+rng('ht','Height h',2,8,5,1,' cm')+rng('t','Unroll the label',0,100,100,5,'%')});
 live(h,v=>{const sc=Math.min(150/(2*v.r+1),230/(v.ht+1),190/(2*PI*v.r));svg.innerHTML=cylAt(v.r,v.ht,[80,165],sc*.85,{fill:{base:SK.top,lat:SK.lat},op:v.t>=100?.06:.2})+unroll(v.r,v.ht,v.t/100,165,165-v.ht*sc/2,sc);
  rd.innerHTML=`The label is a rectangle:<br>width = 2πr = 2 × 22/7 × ${v.r} = <b>${fmtN(2*PI7*v.r)} cm</b><br>height = h = <b>${v.ht} cm</b><br>${chip('area = 2πrh = '+fmtN(2*PI7*v.r*v.ht)+' cm²',true)}`})};
WG.s5_2=h=>solidLab(h,{controls:rng('r','Radius r',1,7,3.5,.5,' cm')+rng('ht','Height h',1,12,6,1,' cm')+ckb('open','Open at the top'),fit:cylFit,label:v=>'A cylinder',
 draw:(v,vw)=>solidSVG(SOL.cylinder(v.r,v.ht),vw,{hl:v.open?['lat','bottom']:['lat','base'],fill:{lat:SK.lat,base:SK.top}}),
 read:v=>{const C=2*PI7*v.r*v.ht,B=PI7*v.r*v.r;return`CSA = 2πrh = 2 × 22/7 × ${v.r} × ${v.ht} = <b>${fmtN(C)} cm²</b><br>Each end πr² = ${fmtN(B)} cm²<br>${v.open?chip('open at the top: CSA + πr² = '+fmtN(C+B)+' cm²',true):chip('TSA = 2πr(h + r) = '+fmtN(C+2*B)+' cm²',true)}`}});
WG.s5_3=h=>solidLab(h,{controls:rng('r','Radius r',1,7,3.5,.5,' cm')+rng('ht','Height h',1,12,6,1,' cm'),fit:cylFit,label:v=>'A cylinder made of discs',
 draw:(v,vw)=>{let s='';const n=Math.min(24,Math.max(2,Math.round(v.ht*2)));for(let i=0;i<n;i++){const C=SOL.cylinder(v.r,v.ht/n);C.V=C.V.map(q=>[q[0],q[1]+i*v.ht/n,q[2]]);s+=solidSVG(C,vw,{fill:{base:'#FCD34D',lat:'#F59E0B'},op:.45,noHidden:true})}return s},
 read:v=>{const B=PI7*v.r*v.r;return`Each layer: πr² = 22/7 × ${v.r}² = ${fmtN(B)} cm²<br>${chip('V = πr²h = '+fmtN(B)+' × '+v.ht+' = '+fmtN(B*v.ht)+' cm³',true)}<br><small>${fmtN(B*v.ht/1000)} litre.</small>`}});
WG.s5_4=h=>{const W=460,H=320;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('L','Sheet length',6,44,22,1,' cm')+rng('B','Sheet breadth',4,30,6,1,' cm')+sel('way','Which side goes round?',[['L','The length'],['B','The breadth']],'L')});
 live(h,v=>{const round=v.way=='L'?v.L:v.B,ht=v.way=='L'?v.B:v.L,r=round/(2*PI7),V=PI7*r*r*ht,sc=Math.min(180/v.L,110/v.B),cs=Math.min(110/(2*r+1),190/(ht+1));
  svg.innerHTML=rect(20,40,v.L*sc,v.B*sc,SK.lat,.35,v.L+' × '+v.B)+G.seg([20,40+v.B*sc+10],[20+(v.way=='L'?v.L*sc:0),40+v.B*sc+10+(v.way=='L'?0:0)],1,SK.l,4)+cylAt(r,ht,[340,170],cs,{fill:{base:SK.top,lat:SK.lat}});
  rd.innerHTML=`The side that goes round = circumference: 2πr = ${round} → r = ${round} × 7 ÷ 44 = <b>${fmtN(r)} cm</b><br>The other side = height: <b>${ht} cm</b><br>${chip('V = πr²h = '+fmtN(V)+' cm³',true)} · CSA = sheet area = ${v.L*v.B} cm²`})};
WG.s5_5=h=>solidLab(h,{controls:rng('R','Outer radius R',2,10,3,.5,' cm')+rng('r','Inner radius r',1,9,2,.5,' cm')+rng('ht','Length h',2,20,10,1,' cm'),fit:v=>({ctr:[0,v.ht/2,0],size:Math.max(2*v.R,v.ht)*1.6}),label:v=>'A pipe',
 draw:(v,vw)=>{const r=Math.min(v.r,v.R-.5),S0=SOL.cylinder(v.R,v.ht),I=SOL.ngon(56,r,0).map(p=>vw.P([p[0],v.ht,p[1]]));return solidSVG(S0,vw,{fill:{lat:'#94A3B8',base:'#CBD5E1'}})+`<polygon points="${I.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="#fff" stroke="${SK.edge}" stroke-width="2"/>`},
 read:v=>{const r=Math.min(v.r,v.R-.5),M=PI7*(v.R*v.R-r*r)*v.ht,Ri=PI7*(v.R*v.R-r*r);return`Thickness = R − r = ${fmtN(v.R-r)} cm<br>${chip('metal = π(R² − r²)h = '+fmtN(M)+' cm³',true)}<br>Outer CSA 2πRh = ${fmtN(2*PI7*v.R*v.ht)} · inner CSA 2πrh = ${fmtN(2*PI7*r*v.ht)} · each ring π(R² − r²) = ${fmtN(Ri)} cm²<br>Total surface = ${fmtN(2*PI7*(v.R+r)*v.ht+2*Ri)} cm²`}});
WG.s5_6=h=>{const W=460,H=280;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('d','Roller diameter (cm)',28,140,84,14,' cm')+rng('L','Roller length (cm)',50,200,120,10,' cm')+rng('n','Turns',10,1000,500,10,'')+rng('rate','Rate (paise per m²)',25,200,75,25,'')});
 live(h,v=>{const r=v.d/2,one=2*PI7*r*v.L,A=one*v.n/10000;svg.innerHTML=rect(20,190,420,60,'#A3E635',.35,'')+cylAt(1.6,3.2,[100,160],22,{tilt:70,fill:{base:SK.top,lat:'#94A3B8'}})+G.t([300,170],`one turn rolls ${fmtN(one/10000)} m²`,SK.ink,14);
  rd.innerHTML=`One turn: 2πr × length = 2 × 22/7 × ${r} × ${v.L} = ${fmtN(one)} cm² = <b>${fmtN(one/10000)} m²</b><br>${v.n} turns: <b>${fmtN(A)} m²</b><br>${chip('cost = '+fmtN(A)+' × ₹'+fmtN(v.rate/100)+' = ₹'+fmtN(A*v.rate/100),true)}`})};
WG.s5_7=h=>{const W=460,H=280;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('kr','Radius × ',.5,3,2,.5,'')+rng('kh','Height × ',.5,3,1,.5,'')});
 live(h,v=>{svg.innerHTML=cylAt(1.2,2.5,[120,150],30,{fill:{base:SK.top,lat:SK.lat}})+G.t([120,260],'first',SK.ink,14)+cylAt(1.2*v.kr,2.5*v.kh,[330,150],Math.min(30,90/(1.2*v.kr),180/(2.5*v.kh)),{fill:{base:SK.top,lat:SK.h}})+G.t([330,260],'second',SK.ink,14);
  rd.innerHTML=`Radius × ${v.kr}, height × ${v.kh}<br>CSA (2πrh) × ${v.kr} × ${v.kh} = ${chip('× '+fmtN(v.kr*v.kh),true)}<br>Volume (πr²h) × ${v.kr}² × ${v.kh} = ${chip('× '+fmtN(v.kr*v.kr*v.kh),true)}`})};

const CMv=[
 ['The right circular cylinder','Pillars, pipes, tins and tanks: know the parts and how the curved surface unrolls.'],
 ['Curved and total surface area','Painting pillars, labels on tins, sheets for tanks.'],
 ['Volume of a cylinder','How much a tank, a pipe or a glass holds; concrete for pillars.'],
 ['Rolling a sheet into a cylinder','Which side becomes the circle and which the height — a favourite IIT trap.'],
 ['Hollow cylinders and pipes','Metal in a pipe, inside and outside surfaces.'],
 ['Rollers and wound wire','Rollers on a playground, wire round a drum: turns × circumference.'],
 ['Cylinder ratio rules','Ratio questions: when radius or height change, what happens to CSA and volume.']];
topicPack('sav7',()=>{
 Object.assign(MV,MVs);
 CM[5]=CMv;VIZ[5]=['s5_1','s5_2','s5_3','s5_4','s5_5','s5_6','s5_7'];CHKAT[5]={0:'sa5a',1:'sa5b',2:'sa5c',3:'sa5d',4:'sa5e',5:'sa5f',6:'sa5g'};
 KEY[5]=[['Parts of a right circular cylinder?','Two equal circular bases (radius r), a curved surface, height h. Its curved surface unrolls into a rectangle 2πr × h; a vertical cut through the axis is a rectangle 2r × h.','A tin and its label.'],
  ['CSA and TSA of a cylinder?','CSA = 2πrh. TSA = 2πr(h + r). Open at one end: 2πrh + πr².','Label + two lids.'],
  ['Volume of a cylinder?','V = πr²h (base area × height).','A stack of coins.'],
  ['A sheet rolled into a cylinder?','The side that goes round is the circumference 2πr; the other side is the height. CSA = area of the sheet.','Round side → 2πr.'],
  ['Hollow cylinder (pipe)?','Metal = π(R² − r²)h; outer CSA 2πRh; inner 2πrh; each end ring π(R² − r²); thickness R − r.','Big minus small.'],
  ['Roller and wound wire?','Area in one turn = 2πrl; n turns = n × 2πrl. Wire: turns = length ÷ wire thickness; wire = turns × 2πr.','One turn = one circumference.'],
  ['Cylinder ratio rules?','Same h: CSA ∝ r, V ∝ r². Same r: CSA and V ∝ h. Equal CSA: r ∝ 1/h. Equal V: r² ∝ 1/h.','CSA has r, volume has r².']];
 CMX[5]={1:'“Polishing the pillars” or “painting the outside” of a pillar: curved surface only — the top and bottom are not painted.',3:'Read which side is rolled round. The two ways give different cylinders.'};
 Object.assign(CHK,{
  sa5a:{q:'The curved surface of a cylinder is unrolled. It becomes a',o:['circle','rectangle 2πr × h','square r × h','triangle'],a:1,w:'A rectangle: the distance round (2πr) by the height.'},
  sa5b:{q:'A cylinder has r = 7 cm and h = 10 cm. Its CSA is',o:['440 cm²','220 cm²','1540 cm²','748 cm²'],a:0,w:'2 × 22/7 × 7 × 10 = 440 cm². (748 is the TSA.)'},
  sa5c:{q:'A cylinder has r = 7 cm and h = 10 cm. Its volume is',o:['1540 cm³','440 cm³','154 cm³','3080 cm³'],a:0,w:'22/7 × 49 × 10 = 1540 cm³.'},
  sa5d:{q:'A sheet 44 cm × 10 cm is rolled so the 44 cm side goes round. The radius is',o:['7 cm','14 cm','22 cm','5 cm'],a:0,w:'2πr = 44 → r = 7 cm.'},
  sa5e:{q:'A pipe has R = 4 cm, r = 3 cm, length 7 cm. Volume of metal:',o:['154 cm³','22 cm³','352 cm³','132 cm³'],a:0,w:'22/7 × (16 − 9) × 7 = 154 cm³.'},
  sa5f:{q:'A roller of radius 0.7 m and length 2 m turns 10 times. Area rolled:',o:['88 m²','8.8 m²','44 m²','30.8 m²'],a:0,w:'10 × 2 × 22/7 × 0.7 × 2 = 88 m².'},
  sa5g:{q:'Two cylinders have the same height; radii 1 : 2. Their volumes are in the ratio',o:['1 : 4','1 : 2','1 : 8','2 : 1'],a:0,w:'V ∝ r² → 1 : 4.'}});
 Object.assign(EX,{
  es5a:{q:'A temple has 14 pillars, each radius 20 cm and height 10 m. Find the concrete needed and the cost of polishing them at ₹10 per m². (Book, solved example 12)',s:[['One pillar','22/7 × 0.2² × 10 = 44/35 m³.'],['14 pillars','14 × 44/35 = 17.6 m³.'],['Polish (curved surface)','2 × 22/7 × 0.2 × 10 = 88/7 m² each; × 14 = 176 m².'],['Cost','176 × 10 = ₹1760.']]},
  es5b:{q:'A metal pipe is 77 cm long; inner diameter 4 cm, outer 4.4 cm. Find its inner CSA, outer CSA and total surface area. (Book, solved example 14)',s:[['Inner','2 × 22/7 × 2 × 77 = 968 cm².'],['Outer','2 × 22/7 × 2.2 × 77 = 1064.8 cm².'],['Two rings','2 × 22/7 × (2.2² − 2²) = 5.28 cm².'],['Total','968 + 1064.8 + 5.28 = 2038.08 cm².']]},
  es5c:{q:'A hollow wooden cylinder, open at both ends, is 35 cm long, inner radius 12 cm, wood 2 cm thick. Find the wood used. (Book, solved example 24)',s:[['Radii','r = 12, R = 14.'],['Wood','22/7 × (14² − 12²) × 35 = 22/7 × 52 × 35 = 5720 cm³.']]}});
 MODS.push({n:5,title:'Cylinder',short:'Cylinder',
  cov:['Right circular cylinder; the curved surface unrolls to 2πr × h','CSA 2πrh; TSA 2πr(h + r); open at one end','Volume πr²h','Sheets rolled into cylinders','Hollow cylinders and pipes','Rollers and wound wire','Ratio rules for r and h'],
  wid:['Label unroller','Cylinder surface','Coin stack','Sheet roller','Pipe maker','Roller','Ratio lab','Game · Tin quiz'],
  hook:`<h3>Pillars, pipes and tins</h3><p>A temple pillar, a water pipe and a biscuit tin are all cylinders. Peel the label off a tin and lay it flat: it is a rectangle. That one fact gives every surface formula in this module.</p><div class="spark"><div><span>🥫</span>A tin and its label.</div><div><span>🏛️</span>Temple pillars to polish.</div><div><span>🚰</span>A water pipe.</div></div>`,
  unpack:[pf('A tin has two equal round lids and a curved side; its label laid flat is a rectangle.','A right circular cylinder has two congruent circular bases joined by a curved surface; the line joining their centres is perpendicular to them. The curved surface develops into a rectangle 2πr × h.'),
   pf('The label (2πr by h) plus two lids.','CSA = 2πrh; TSA = 2πrh + 2πr² = 2πr(h + r).'),
   pf('Circle area × height, like a stack of coins.','V = πr²h.'),
   pf('The side you roll round becomes the distance round the circle.','If a rectangle a × b is rolled with a as the circumference: 2πr = a, h = b, CSA = ab.'),
   pf('A pipe is a big cylinder with a smaller one taken out.','Volume of material = π(R² − r²)h; outer CSA 2πRh; inner CSA 2πrh.'),
   pf('One turn of a roller lays down one label’s worth of area.','Area covered in n revolutions = n × 2πrl; wire wound in turns: length = number of turns × 2πr.'),
   pf('Area grows with r, volume with r × r.','For cylinders: CSA ∝ rh, V ∝ r²h. Equal volumes: r₁²h₁ = r₂²h₂.')],
  sandbox:sb('Label unroller','Unroll the curved surface.','s5_1')+sb('Sheet roller','Which side goes round?','s5_4')+sb('Pipe maker','Change the two radii.','s5_5'),
  anim:mvc('m5c1','The cylinder (replay)','')+mvc('m5c4','Rolling a sheet (replay)',''),
  checks:['sa5b','sa5c','sa5d'],ex:['es5a','es5b','es5c'],game:'<div data-w="gs5"></div>',
  t:['Using the diameter in πr² or 2πr.','Adding the two ends when only the curved surface is painted.','Rolling the wrong side round.','Using π(R − r)² instead of π(R² − r²) for a pipe.','Forgetting that the volume changes with r², not r.']});
});
WG.gs5=h=>quick(h,'🥫 Tin quiz',()=>{const r=pick([7,14,3.5]),hh=pick([2,5,10]),w=pick(['C','V']);return{q:`Cylinder r = ${r} cm, h = ${hh} cm. ${w=='C'?'CSA (cm²)':'Volume (cm³)'} = ? (π = 22/7)`,a:w=='C'?2*22/7*r*hh:22/7*r*r*hh,w:w=='C'?'2πrh.':'πr²h.'}});
}
