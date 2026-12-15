'use strict';
/* ================= SURFACE AREA AND VOLUME – 1 · MODULE 1 · Solids and their parts =================
   Movies (MV), Try-it widgets (WG.s1_*), lesson list, rule cards, checks, examples. */
{
const MW=480,MH=320;
/* the movies are kept here and put into MV only when this chapter is opened */
const MVs={};
/* ---------- small drawing helpers for this module ---------- */
const at=(vw,p,t,col=SK.ink,sz=15)=>G.t(vw.P(p),t,col,sz);
const dots=(vw,P,col=SK.h,r=5.5)=>P.map(p=>G.dot(vw.P(p),col,r)).join('');
/* a planar shape (points [x,y] with x ≥ 0) turned by angle t about the upright axis x = 0 */
const sweep=(P,t)=>P.map(p=>[p[0]*Math.cos(t),p[1],p[0]*Math.sin(t)]);
const polyS=(vw,P3,col,op=.25,w=2.4)=>`<polygon points="${P3.map(p=>vw.P(p).map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${col}" fill-opacity="${op}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`;

/* c1 · what is a solid */
MVs.m1c1={title:'What is a solid?',steps:[
 {c:'A sheet of paper is <b>flat</b>. It has a length and a breadth, but almost no height.',d:1.6},
 {c:'Stack many sheets: now there is a <b>height</b> too. Anything with length, breadth and height is a <b>solid</b>. It takes up space.',d:2.6},
 {c:'The flat surfaces are its <b>faces</b>. A box has <b>6 faces</b>.',d:3},
 {c:'Two faces meet in an <b>edge</b> (a box has 12). Edges meet at a corner, a <b>vertex</b> (a box has 8).',d:3},
 {c:'The top and bottom are the <b>bases</b>. The four faces round the sides are the <b>lateral faces</b>.',d:2}],keys:[1,4],
 draw:(k,t,p)=>{const l=5,b=3,H=3,h=k==0?0.08:k==1?Math.max(.08,H*p(1)):H,B=SOL.box(l,b,h),vw=fitView(SOL.box(l,b,H).V,MW,MH,{pad:60});let s='';
  if(k<=1){s+=solidSVG(B,vw,{fill:{top:SK.top}})+boxDims(vw,B,{l:'length',b:'breadth',h:k==1&&p(1)>.3?'height':false});return s}
  if(k==2){const order=['top','front','right','bottom','back','left'],n=Math.min(6,Math.floor(p(2)*6.99)+1);s+=solidSVG(B,vw,{hl:order.slice(0,n)});s+=G.tag([MW/2,26],n+(n==1?' face':' faces'),SK.ink);return s}
  if(k==3){s+=solidSVG(B,vw,{op:.08});const E=[];B.F.forEach(f=>{for(let j=0;j<4;j++){const a=f.v[j],c=f.v[(j+1)%4],key=a<c?a+'-'+c:c+'-'+a;if(!E.includes(key))E.push(key)}});
   const ne=Math.min(12,Math.floor(p(3)*1.6*12));E.slice(0,ne).forEach(key=>{const [a,c]=key.split('-').map(Number);s+=G.seg(vw.P(B.V[a]),vw.P(B.V[c]),1,SK.l,5)});
   if(p(3)>.62)s+=dots(vw,B.V,SK.h,6.5);s+=G.tag([MW/2,26],p(3)>.62?'12 edges · 8 vertices':ne+' edges',SK.ink);return s}
  s+=solidSVG(B,vw,{hl:['top','bottom'],fill:{top:SK.base}});s+=G.fade(solidSVG(B,vw,{hl:['front','back','left','right'],fill:{front:SK.lat,side:SK.lat},op:0}),p(4));
  s+=G.tag([MW/2,26],'bases: top and bottom · lateral faces: the 4 sides',SK.ink);return s}};

/* c2 · prisms */
MVs.m1c2={title:'Prisms and right prisms',steps:[
 {c:'Take a triangle. Slide it <b>straight up</b>, keeping it level.',d:2.4},
 {c:'Its path fills a solid with two <b>equal, parallel</b> ends. This solid is a <b>prism</b>.',d:2},
 {c:'The two ends are the <b>bases</b>. The side faces join matching corners. Standing straight up, they are rectangles: a <b>right prism</b>.',d:2},
 {c:'Lean the top over: the side faces become <b>parallelograms</b>. It is still a prism, but not a right prism.',d:2.4},
 {c:'A prism is named by its <b>base</b>: triangular, square, pentagonal, hexagonal…',d:2}],keys:[2,4],
 draw:(k,t,p)=>{const base=ngonSide(3,4),H=4.5;let s='';
  if(k<=3){const h=k==0?H*p(0):H,sh=k==3?[1.8*p(3),0]:[0,0],S0=SOL.prism(base,Math.max(.05,h),false,sh),full=SOL.prism(base,H,false,[1.8,0]),vw=fitView(full.V,MW,MH,{pad:56,yaw:24,tilt:20,ctr:[0.9,H/2,0]});
   if(k==0){s+=polyS(vw,base.map(q=>[q[0],0,q[1]]),SK.base,.2)+polyS(vw,base.map(q=>[q[0],h,q[1]]),SK.base,.35);for(let i=0;i<3;i++)s+=G.dash(vw.P([base[i][0],0,base[i][1]]),vw.P([base[i][0],h,base[i][1]]),1,SK.mute||SK.hid,2);return s}
   s+=solidSVG(S0,vw,{fill:{base:SK.base,lat:k==3?SK.h:SK.lat},hl:k==2?['base']:undefined});if(k>=2)s+=G.tag([MW/2,26],k==2?'two equal bases · rectangle sides → right prism':'sides are parallelograms → not a right prism',SK.ink);return s}
  [3,4,5,6].forEach((n,i)=>{const S0=SOL.prism(ngonSide(n,2.2),3),vw=fitView(S0.V,120,150,{pad:16,yaw:28,tilt:22});s+=G.fade(G.move(solidSVG(S0,vw,{fill:{base:SK.base}})+G.t([60,145],pName(n),SK.ink,13),i*120,70),clamp(p(4)*4-i,0,1))});return s}};

/* c3 · counting a prism's faces, edges, vertices */
MVs.m1c3={title:'Faces, edges and vertices of a prism',steps:[
 {c:'A hexagonal prism: its base has <b>6</b> sides. Each side of the base makes one <b>lateral face</b>: 6 lateral faces.',d:2.6},
 {c:'Add the <b>2 bases</b>: 6 + 2 = <b>8 faces</b>. For any prism: faces = n + 2.',d:1.8},
 {c:'Edges: 6 round the bottom, 6 round the top, 6 going up: 6 × 3 = <b>18 edges</b>. Edges = 3n.',d:3},
 {c:'Vertices: 6 at the bottom and 6 at the top: <b>12</b>. Vertices = 2n.',d:2},
 {c:'Total length of all edges = n × height + 2 × perimeter of the base.',d:2}],keys:[1,2,3,4],
 draw:(k,t,p)=>{const n=6,a=2,H=4,S0=SOL.prism(ngonSide(n,a),H),vw=fitView(S0.V,MW,MH,{pad:60,yaw:20,tilt:24});let s='';
  const bot=i=>S0.V[i],top=i=>S0.V[n+i];
  if(k==0){const m=Math.min(n,Math.floor(p(0)*n*1.2));s+=solidSVG(S0,vw,{hl:Array.from({length:m},(_,i)=>'lat'+i),fill:{lat:SK.lat}});s+=G.tag([MW/2,26],m+' lateral faces',SK.ink);return s}
  if(k==1){s+=solidSVG(S0,vw,{hl:['lat','base'],fill:{base:SK.base,lat:SK.lat}});s+=G.tag([MW/2,26],'6 + 2 = 8 faces',SK.ink);return s}
  if(k==2){s+=solidSVG(S0,vw,{op:.06});const g=[[i=>[bot(i),bot((i+1)%n)],SK.b,'bottom 6'],[i=>[top(i),top((i+1)%n)],SK.l,'top 6'],[i=>[bot(i),top(i)],SK.h,'upright 6']];
   g.forEach(([e,col],gi)=>{const a=clamp(p(2)*3-gi,0,1);for(let i=0;i<n;i++){const [A,B]=e(i);s+=G.seg(vw.P(A),vw.P(B),clamp(a*n-i,0,1),col,5)}});s+=G.tag([MW/2,26],'6 + 6 + 6 = 18 edges',SK.ink);return s}
  if(k==3){s+=solidSVG(S0,vw,{op:.08})+dots(vw,S0.V.slice(0,n),SK.b,6.5)+G.fade(dots(vw,S0.V.slice(n),SK.l,6.5),p(3));s+=G.tag([MW/2,26],'6 + 6 = 12 vertices',SK.ink);return s}
  s+=solidSVG(S0,vw,{op:.1});for(let i=0;i<n;i++)s+=G.seg(vw.P(bot(i)),vw.P(top(i)),1,SK.h,4.5);s+=dimSVG(vw,bot(2),top(2),'h',SK.h,[0,H/2,0]);
  s+=G.tag([MW/2,26],'edges: n × h  +  2 × (perimeter of base)',SK.ink);return s}};

/* c4 · pyramids */
MVs.m1c4={title:'Pyramids',steps:[
 {c:'Start with a polygon base: here, a square.',d:1.4},
 {c:'Pick one point above it: the <b>apex</b>. Join every corner of the base to the apex.',d:2.6},
 {c:'Every side face is a <b>triangle</b>. A square base gives 4 triangles + 1 base = <b>5 faces</b>.',d:2},
 {c:'Edges: 4 round the base + 4 up to the apex = <b>8 = 2n</b>. Vertices: 4 + the apex = <b>5 = n + 1</b>.',d:2.6},
 {c:'A prism has <b>two</b> bases. A pyramid has <b>one</b> base and comes to a point.',d:2}],keys:[3,4],
 draw:(k,t,p)=>{const base=ngonSide(4,4.4),H=4,ap=[0,H,0];let s='';
  if(k<=3){const S0=SOL.pyramid(base,H),vw=fitView(S0.V,MW,MH,{pad:56,yaw:24,tilt:20});
   if(k==0){s+=polyS(vw,base.map(q=>[q[0],0,q[1]]),SK.base,.25);return s}
   if(k==1){s+=polyS(vw,base.map(q=>[q[0],0,q[1]]),SK.base,.25)+G.fade(G.dot(vw.P(ap),SK.h,7)+at(vw,[0,H+.5,0],'apex',SK.h),Math.min(1,p(1)*3));base.forEach((q,i)=>s+=G.seg(vw.P([q[0],0,q[1]]),vw.P(ap),clamp(p(1)*4-i-.3,0,1),SK.edge,2.6));return s}
   s+=solidSVG(S0,vw,{hl:k==2?['lat']:undefined,fill:{lat:SK.lat,base:SK.base}});
   if(k==3){s+=dots(vw,S0.V,SK.h,6);s+=G.tag([MW/2,26],'8 edges · 5 vertices',SK.ink)}else s+=G.tag([MW/2,26],'4 triangles + 1 base = 5 faces',SK.ink);return s}
  const P1=SOL.prism(ngonSide(4,3),3.2),P2=SOL.pyramid(ngonSide(4,3),3.2),v1=fitView(P1.V,220,220,{pad:30}),v2=fitView(P2.V,220,220,{pad:30});
  s+=G.move(solidSVG(P1,v1)+G.t([110,214],'prism: 2 bases',SK.ink,14),10,60)+G.fade(G.move(solidSVG(P2,v2)+G.t([110,214],'pyramid: 1 base + apex',SK.ink,14),250,60),p(4));return s}};

/* c5 · curved solids made by turning a flat shape */
MVs.m1c5={title:'Solids with curved surfaces',steps:[
 {c:'Turn a <b>rectangle</b> round one of its sides. It sweeps out a <b>cylinder</b>.',d:3},
 {c:'Turn a <b>right triangle</b> round one of the sides next to the right angle. It sweeps out a <b>cone</b>.',d:3},
 {c:'Turn a <b>semicircle</b> round its diameter. It sweeps out a <b>sphere</b>.',d:3},
 {c:'Cut a sphere through its centre: each half is a <b>hemisphere</b>.',d:1.8},
 {c:'Cylinder, cone, sphere and hemisphere have <b>curved surfaces</b>. They are solids too.',d:1.4}],keys:[0,1,2,4],
 draw:(k,t,p)=>{let s='';const run=(P,cur,fin,lbl)=>{const vw=fitView(fin.kind=='sphere'?solPts(fin):fin.V,MW,MH,{pad:60,yaw:20,tilt:18});const T=2*PI*cur;
   for(let i=0;i<=12;i++){const a=T*i/12;if(a>T+1e-6)break;s+=polyS(vw,sweep(P,a),SK.curve,.05,1)}s+=polyS(vw,sweep(P,T),SK.h,.35,3);s+=G.seg(vw.P([0,-.3,0]),vw.P([0,Math.max(...P.map(q=>q[1]))+.6,0]),1,SK.ink,2,'stroke-dasharray="4 4"');
   s+=G.fade(solidSVG(fin,vw,{op:.18}),clamp((cur-.8)*5,0,1));s+=G.tag([MW/2,26],lbl,SK.ink);};
  if(k==0)run([[0,0],[2.5,0],[2.5,4],[0,4]],p(0),SOL.cylinder(2.5,4),'rectangle → cylinder');
  else if(k==1)run([[0,0],[2.6,0],[0,4]],p(1),SOL.cone(2.6,4),'right triangle → cone');
  else if(k==2){const P=[];for(let i=0;i<=24;i++){const a=-PI/2+PI*i/24;P.push([2.6*Math.cos(a),2.6*Math.sin(a)])}run(P,p(2),SOL.sphere(2.6),'semicircle → sphere')}
  else if(k==3){const vw=fitView(solPts(SOL.sphere(2.6)),MW,MH,{pad:70,tilt:18}),r=2.6*vw.s,c=vw.c,ry=Math.abs(r*Math.sin(18*PI/180)),off=36*p(3);
   const rim=y=>`<ellipse cx="${c[0].toFixed(1)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${SK.top}" fill-opacity=".25" stroke="${SK.edge}" stroke-width="2.4"/>`;
   const dome=y=>`<path d="M${(c[0]-r).toFixed(1)},${y.toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${(c[0]+r).toFixed(1)},${y.toFixed(1)}" fill="${SK.curve}" fill-opacity=".16" stroke="${SK.edge}" stroke-width="2.6"/>`;
   const bowl=y=>`<path d="M${(c[0]-r).toFixed(1)},${y.toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 0 0 ${(c[0]+r).toFixed(1)},${y.toFixed(1)}" fill="${SK.curve}" fill-opacity=".16" stroke="${SK.edge}" stroke-width="2.6"/>`;
   s+=dome(c[1]-off)+rim(c[1]-off)+bowl(c[1]+off)+rim(c[1]+off);s+=G.tag([MW/2,26],'two hemispheres',SK.ink)}
  else{[[SOL.cylinder(1.6,3),'cylinder'],[SOL.cone(1.7,3),'cone'],[SOL.sphere(1.6),'sphere'],[SOL.hemi(1.7),'hemisphere']].forEach(([S0,n],i)=>{const vw=fitView(solPts(S0),120,150,{pad:14,tilt:18});s+=G.fade(G.move(solidSVG(S0,vw)+G.t([60,146],n,SK.ink,13),i*120,70),clamp(p(4)*4-i,0,1))})}
  return s}};

/* c6 · covering or filling */
MVs.m1c6={title:'Covering or filling? The units',steps:[
 {c:'To <b>wrap</b> a gift you cover its outside. The area of the outside is its <b>surface area</b>, in square units: cm², m².',d:2.4},
 {c:'To <b>fill</b> a box you count how many unit cubes fit inside. That is its <b>volume</b>, in cubic units: cm³, m³.',d:3.4},
 {c:'1 cm³ is a cube 1 cm long, 1 cm wide and 1 cm high.',d:1.6},
 {c:'A cube 10 cm on every side holds 10 × 10 × 10 = 1000 cm³ = <b>1 litre</b> of water.',d:2.4},
 {c:'A tank 1 m on every side holds 1 m³ = <b>1000 litres</b>.',d:1.6}],keys:[0,1,3,4],
 draw:(k,t,p)=>{let s='';const l=4,b=3,h=2,B=SOL.box(l,b,h),vw=fitView(B.V,MW,MH,{pad:70});
  if(k==0){s+=solidSVG(B,vw,{hl:['top','front','right','bottom','back','left'].slice(0,1+Math.floor(p(0)*5.99))});s+=G.tag([MW/2,26],'surface area: cover the outside · cm²',SK.ink);return s}
  if(k==1){s+=solidSVG(B,vw,{op:.03})+cubesSVG(vw,l,b,h,p(1)*l*b*h);s+=G.tag([MW/2,26],Math.round(p(1)*l*b*h)+' cubes inside · volume in cm³',SK.ink);return s}
  if(k==2){const C=SOL.box(1,1,1),v=fitView(C.V,MW,MH,{pad:90});s+=solidSVG(C,v,{op:.4,fill:{top:'#C7D2FE',front:'#818CF8',side:'#A5B4FC'}})+boxDims(v,C,{l:'1 cm',b:'1 cm',h:'1 cm'});s+=G.tag([MW/2,26],'1 cm³',SK.ink);return s}
  const C=SOL.box(10,10,10),v=fitView(C.V,MW,MH,{pad:70});s+=solidSVG(C,v,{fill:{top:SK.curve,front:SK.curve,side:SK.curve}});
  const wl=10*(k==3?p(3):1);if(wl>0)s+=solidSVG(SOL.box(10,10,wl),v,{op:.35,noHidden:true,fill:{top:'#38BDF8',front:'#0EA5E9',side:'#0284C7'}});
  s+=boxDims(v,C,k==3?{l:'10 cm',b:'10 cm',h:'10 cm'}:{l:'1 m',b:'1 m',h:'1 m'});s+=G.tag([MW/2,26],k==3?'1000 cm³ = 1 litre':'1 m³ = 1000 litres',SK.ink);return s}};

/* ---------- Try-it widgets ---------- */
const SOLIDS={cuboid:['Cuboid (a brick)',()=>SOL.box(5,2.5,3)],cube:['Cube (a dice)',()=>SOL.box(3,3,3)],tri:['Triangular prism',()=>SOL.prism(ngonSide(3,3.6),4)],
 hex:['Hexagonal prism (a pencil)',()=>SOL.prism(ngonSide(6,1.8),4)],sqp:['Square pyramid',()=>SOL.pyramid(ngonSide(4,3.6),3.6)],trp:['Triangular pyramid',()=>SOL.pyramid(ngonSide(3,4),3.4)]};
const fev=S0=>{const E=new Set();S0.F.forEach(f=>{for(let j=0;j<f.v.length;j++){const a=f.v[j],b=f.v[(j+1)%f.v.length];E.add(a<b?a+'-'+b:b+'-'+a)}});return{F:S0.F.length,E:E.size,V:S0.V.length,ES:[...E].map(x=>x.split('-').map(Number))}};
WG.s1_1=h=>solidLab(h,{controls:sel('sh','Solid',Object.entries(SOLIDS).map(([k,v])=>[k,v[0]]),'cuboid')+ckb('f','Show faces',true)+ckb('e','Show edges')+ckb('v','Show vertices'),
 fit:v=>{const S0=SOLIDS[v.sh][1]();return{ctr:solCtr(S0),size:6}},
 label:v=>SOLIDS[v.sh][0],
 draw:(v,vw)=>{const S0=SOLIDS[v.sh][1](),c=fev(S0);let s=solidSVG(S0,vw,{op:v.f?.28:.04});if(v.e)c.ES.forEach(([a,b])=>s+=G.seg(vw.P(S0.V[a]),vw.P(S0.V[b]),1,SK.l,4.5));if(v.v)s+=dots(vw,S0.V,SK.h,6);return s},
 read:v=>{const c=fev(SOLIDS[v.sh][1]());return`${chip(c.F+' faces',v.f?true:undefined)} ${chip(c.E+' edges',v.e?true:undefined)} ${chip(c.V+' vertices',v.v?true:undefined)}<br>Turn it: you can never see more than 3 faces of a box at once — the hidden edges are dashed.<br><small>A face is flat. An edge is where two faces meet. A vertex is a corner.</small>`}});
WG.s1_2=h=>solidLab(h,{controls:rng('n','Sides of the base',3,8,3,1)+rng('ht','Height',2,6,4,.5)+rng('lean','Lean of the top',0,3,0,.5),yaw:24,
 fit:v=>({ctr:[v.lean/2,v.ht/2,0],size:Math.max(6,v.ht+2)}),label:v=>pName(v.n)+' prism',
 draw:(v,vw)=>solidSVG(SOL.prism(ngonSide(v.n,2.2),v.ht,false,[v.lean,0]),vw,{fill:{base:SK.base,lat:v.lean?SK.h:SK.lat}}),
 read:v=>`This is a <b>${pName(v.n)} prism</b>: its two bases are ${polyName(v.n)}s, equal and parallel.<br>${v.lean?chip('lateral faces are parallelograms → not a right prism',false):chip('lateral faces are rectangles → a right prism',true)}<br><small>Change the base: the name of the prism changes with it.</small>`});
WG.s1_3=h=>solidLab(h,{controls:rng('n','Sides of the base n',3,10,6,1)+rng('a','Side of the base (cm)',1,4,2,1,' cm')+rng('ht','Height (cm)',2,8,5,1,' cm'),yaw:20,tilt:24,
 fit:v=>({ctr:[0,v.ht/2,0],size:Math.max(v.ht+1,v.a/Math.sin(PI/v.n)+1)}),label:v=>pName(v.n)+' prism',
 draw:(v,vw)=>{const S0=SOL.prism(ngonSide(v.n,v.a),v.ht);return solidSVG(S0,vw,{fill:{base:SK.base}})+dots(vw,S0.V,SK.h,4.5)},
 read:v=>{const n=v.n;return`n = ${n} sides<br>Faces = n + 2 = <b>${n+2}</b> · Edges = 3n = <b>${3*n}</b> · Vertices = 2n = <b>${2*n}</b><br>Total length of edges = n × h + 2 × perimeter = ${n} × ${v.ht} + 2 × (${n} × ${v.a}) = <b>${n*v.ht+2*n*v.a} cm</b><br><small>Check: F + V − E = ${n+2} + ${2*n} − ${3*n} = 2, for every prism.</small>`}});
WG.s1_4=h=>solidLab(h,{controls:rng('n','Sides of the base n',3,10,4,1)+sel('kind','Solid',[['pyr','Pyramid'],['pri','Prism']],'pyr'),yaw:24,
 fit:()=>({ctr:[0,2,0],size:7}),label:v=>pName(v.n)+(v.kind=='pyr'?' pyramid':' prism'),
 draw:(v,vw)=>{const S0=v.kind=='pyr'?SOL.pyramid(ngonSide(v.n,2.4),4):SOL.prism(ngonSide(v.n,2.4),4);return solidSVG(S0,vw,{fill:{base:SK.base,lat:SK.lat}})+dots(vw,S0.V,SK.h,5)},
 read:v=>{const n=v.n;return v.kind=='pyr'?`<b>${pName(n)} pyramid</b>: 1 base + ${n} triangles<br>Faces = n + 1 = <b>${n+1}</b> · Edges = 2n = <b>${2*n}</b> · Vertices = n + 1 = <b>${n+1}</b>`:`<b>${pName(n)} prism</b>: 2 bases + ${n} rectangles<br>Faces = n + 2 = <b>${n+2}</b> · Edges = 3n = <b>${3*n}</b> · Vertices = 2n = <b>${2*n}</b>`}});
WG.s1_5=h=>solidLab(h,{controls:sel('sh','Flat shape',[['rect','Rectangle'],['tri','Right triangle'],['semi','Semicircle']],'rect')+rng('turn','Turn (degrees)',0,360,120,15,'°'),yaw:20,tilt:18,
 fit:()=>({ctr:[0,2,0],size:7}),label:v=>({rect:'A rectangle',tri:'A right triangle',semi:'A semicircle'})[v.sh]+' turning',
 draw:(v,vw)=>{let P;if(v.sh=='rect')P=[[0,0],[2.5,0],[2.5,4],[0,4]];else if(v.sh=='tri')P=[[0,0],[2.6,0],[0,4]];else{P=[];for(let i=0;i<=24;i++){const a=-PI/2+PI*i/24;P.push([2.4*Math.cos(a),2+2.4*Math.sin(a)])}}
  const T=v.turn*PI/180;let s='';for(let i=0;i<=24;i++){const a=2*PI*i/24;if(a>T+1e-6)break;s+=polyS(vw,sweep(P,a),SK.curve,.05,1)}s+=polyS(vw,sweep(P,T),SK.h,.35,3);s+=G.seg(vw.P([0,-.4,0]),vw.P([0,4.6,0]),1,SK.ink,2,'stroke-dasharray="4 4"');
  if(v.turn>=360)s+=v.sh=='rect'?solidSVG(SOL.cylinder(2.5,4),vw,{op:.15}):v.sh=='tri'?solidSVG(SOL.cone(2.6,4),vw,{op:.15}):G.move(solidSVG(SOL.sphere(2.4),vw,{op:.15}),0,-2*vw.s*Math.cos(vw.tilt*PI/180));return s},
 read:v=>{const r={rect:'cylinder',tri:'cone',semi:'sphere'}[v.sh];return v.turn>=360?`One full turn → a <b>${r}</b>. ${chip('curved surface',true)}`:`Turned ${v.turn}° so far. Keep going to 360°: what solid does it sweep out?`}});
WG.s1_6=h=>solidLab(h,{controls:rng('l','Length (cm)',1,6,4,1,' cm')+rng('b','Breadth (cm)',1,5,3,1,' cm')+rng('ht','Height (cm)',1,4,2,1,' cm')+sel('see','Show',[['cover','Covering: the outside'],['fill','Filling: unit cubes']],'cover'),
 fit:v=>({ctr:[v.l/2,v.ht/2,v.b/2],size:8}),label:v=>`A box ${v.l} by ${v.b} by ${v.ht} centimetres`,
 draw:(v,vw)=>{const B=SOL.box(v.l,v.b,v.ht);return(v.see=='fill'?solidSVG(B,vw,{op:.03})+cubesSVG(vw,v.l,v.b,v.ht,v.l*v.b*v.ht):solidSVG(B,vw,{op:.35}))+boxDims(vw,B)},
 read:v=>{const A=2*(v.l*v.b+v.b*v.ht+v.ht*v.l),V=v.l*v.b*v.ht;return`To <b>cover</b> it: surface area = <b>${A} cm²</b> (square units)<br>To <b>fill</b> it: volume = <b>${V} cm³</b> (cubic units) = ${V} unit cubes<br><small>${V} cm³ = ${+(V/1000).toFixed(4)} litre. 1000 cm³ = 1 litre.</small>`}});

const CMv=[
 ['What is a solid?','Every question in this chapter is about a solid. You must name its faces, edges and vertices without thinking.'],
 ['Prisms and right prisms','Most solids in your book are prisms. Knowing what makes a prism tells you which formula works.'],
 ['Counting faces, edges and vertices of a prism','Book questions ask “how many edges?” for any prism. One rule (n + 2, 3n, 2n) answers them all.'],
 ['Pyramids','Assertion–reason questions mix up prisms and pyramids. Know how a pyramid is different.'],
 ['Solids with curved surfaces','Cylinders, cones and spheres come from turning flat shapes. Matching questions test exactly this.'],
 ['Covering or filling? The units','Every answer needs the right unit: cm² for covering, cm³ or litres for filling.']];
topicPack('sav7',()=>{
 Object.assign(MV,MVs);
 CM[1]=CMv;VIZ[1]=['s1_1','s1_2','s1_3','s1_4','s1_5','s1_6'];CHKAT[1]={0:'sa1a',1:'sa1b',2:'sa1c',3:'sa1d',4:'sa1e',5:'sa1f'};
 KEY[1]=[['What is a solid? What are faces, edges and vertices?','A solid has length, breadth and height. A face is a flat surface, an edge is where two faces meet, a vertex is a corner.','Face = flat · Edge = fold · Vertex = point.'],
  ['What is a prism? A right prism?','A prism has two equal, parallel bases joined by side faces. In a right prism the side faces are rectangles. It is named by its base.','Slide a shape straight up: its path is a prism.'],
  ['Faces, edges and vertices of a prism with an n-sided base?','Faces = n + 2 · Edges = 3n · Vertices = 2n. Total length of edges = n × h + 2 × perimeter of base.','Two bases, n walls: 3 rings of n edges.'],
  ['Faces, edges and vertices of a pyramid with an n-sided base?','Faces = n + 1 · Edges = 2n · Vertices = n + 1. The side faces are triangles meeting at the apex.','One base + one point: n + 1 and n + 1.'],
  ['Which solids come from turning a flat shape?','Rectangle about a side → cylinder. Right triangle about a side next to the right angle → cone. Semicircle about its diameter → sphere.','Rectangle–cylinder, triangle–cone, semicircle–sphere.'],
  ['Surface area or volume? Which unit?','Covering the outside → surface area in cm² or m². Filling the inside → volume in cm³ or m³. 1000 cm³ = 1 litre; 1 m³ = 1000 litres.','Cover = square units, fill = cube units.']];
 CMX[1]={0:'A box has 6 faces even though you can see only 3 of them at a time — count the hidden ones too.',3:'A pyramid is <b>not</b> a prism: it has only one base.'};
 Object.assign(CHK,{
  sa1a:{q:'How many edges does a matchbox (a cuboid) have?',o:['6','8','12','24'],a:2,w:'4 round the top, 4 round the bottom, 4 going up: 12.'},
  sa1b:{q:'A prism has two bases that are pentagons. What is it called?',o:['A pentagonal pyramid','A pentagonal prism','A hexagonal prism','A cuboid'],a:1,w:'A prism is named by its base: pentagon → pentagonal prism.'},
  sa1c:{q:'How many edges does an octagonal prism (base with 8 sides) have?',o:['16','10','24','18'],a:2,w:'Edges = 3n = 3 × 8 = 24.'},
  sa1d:{q:'A pyramid has a hexagon as its base. How many edges does it have?',o:['12','18','7','6'],a:0,w:'Edges = 2n = 2 × 6 = 12 (6 round the base, 6 up to the apex).'},
  sa1e:{q:'A right triangle is turned round one of the sides next to its right angle. Which solid does it make?',o:['Cylinder','Sphere','Cone','Pyramid'],a:2,w:'The other side next to the right angle becomes the radius, the turning side the height: a cone.'},
  sa1f:{q:'Painting the outside of a box needs which measurement?',o:['Its volume, in cm³','Its surface area, in cm²','Its height only','Its capacity, in litres'],a:1,w:'Paint covers the outside: that is surface area, in square units.'}});
 Object.assign(EX,{
  es1a:{q:'A prism has 30 edges. How many faces and vertices does it have, and what is its base?',s:[['Use the rule','Edges = 3n, so 3n = 30 → n = 10.'],['Count','Faces = n + 2 = 12. Vertices = 2n = 20.'],['Name','The base has 10 sides: a decagon. It is a decagonal prism.']]},
  es1b:{q:'A triangular prism has height 10 cm and each side of its base is 4 cm. Find the total length of all its edges.',s:[['Recall','Total length = n × h + 2 × perimeter of the base.'],['Work','= 3 × 10 + 2 × (3 × 4) = 30 + 24 = 54 cm.'],['Check','9 edges: 3 of 10 cm and 6 of 4 cm → 30 + 24 = 54 ✓.']]},
  es1c:{q:'A water tank holds 2.5 m³ of water. How many litres is that?',s:[['Recall','1 m³ = 1000 litres.'],['Work','2.5 × 1000 = 2500 litres.']]}});
 MODS.push({n:1,title:'Solids and their parts',short:'Solids and their parts',
  cov:['Solid: length, breadth, height','Faces, edges, vertices; bases and lateral faces','Prisms and right prisms, named by the base','n + 2 faces, 3n edges, 2n vertices; total length of edges','Pyramids: n + 1 faces, 2n edges','Cylinder, cone, sphere, hemisphere from turning shapes','Surface area (cm²) vs volume (cm³, litres)'],
  wid:['Solid explorer','Prism maker','Prism counter','Prism or pyramid?','Turn a flat shape','Cover or fill?','Game · Count the corners'],
  hook:`<h3>Why does a brick stack so well?</h3><p>A brick has flat faces, straight edges and square corners. A ball has none of these. Before we measure solids, we learn to see their parts: faces, edges and corners.</p><div class="spark"><div><span>🧱</span>A brick: 6 faces, 12 edges, 8 corners.</div><div><span>✏️</span>A pencil is a hexagonal prism.</div><div><span>🍦</span>An ice-cream cone is a cone with a curved surface.</div></div>`,
  unpack:[pf('A sheet of paper is flat. A brick is not: it has a length, a breadth and a height. Its flat sides are faces, its folds are edges, its corners are vertices.','A <b>solid</b> occupies space and has three dimensions: length, breadth and height. A <b>face</b> is a flat surface, an <b>edge</b> is a line where two faces meet, a <b>vertex</b> is a point where edges meet.'),
   pf('Slide a shape straight up and its path is a prism. The two ends are equal. If it goes straight up, the sides are rectangles.','A <b>prism</b> has two congruent, parallel bases; its lateral faces are parallelograms joining corresponding vertices. In a <b>right prism</b> the lateral edges are perpendicular to the bases and the lateral faces are rectangles. A prism is named by its base.'),
   pf('Each side of the base makes one wall. Add the top and bottom. Count the edges in three rings: bottom, top, upright.','For a prism with an n-sided base: number of lateral faces = n; total faces = n + 2; edges = 3n; vertices = 2n. Sum of the lengths of the edges = n × h + 2 × perimeter of the base.'),
   pf('A pyramid has one base and one point on top. Every side is a triangle.','A <b>pyramid</b> has a polygon base and triangular lateral faces meeting at a vertex (the apex). With an n-sided base: faces = n + 1, edges = 2n, vertices = n + 1.'),
   pf('Spin a rectangle, a triangle or a half circle like a door on its hinge: you get a cylinder, a cone and a ball.','A rectangle rotated about one side generates a cylinder; a right triangle rotated about a side containing the right angle generates a cone; a semicircle rotated about its diameter generates a sphere. Half a sphere is a hemisphere.'),
   pf('Wrapping uses square units. Filling uses cube units. A 10 cm cube holds 1 litre.','Surface area is measured in square units (cm², m²); volume in cubic units (cm³, m³). 1000 cm³ = 1 litre; 1 m³ = 1000 litres.')],
  sandbox:sb('Solid explorer','Pick a solid and show its faces, edges and vertices.','s1_1')+sb('Prism maker','Change the base and lean the top.','s1_2')+sb('Turn a flat shape','Which solid does each shape sweep out?','s1_5'),
  anim:mvc('m1c3','Counting a prism (replay)','Faces, edges and vertices of a hexagonal prism.')+mvc('m1c5','Curved solids (replay)',''),
  checks:['sa1a','sa1c','sa1d'],ex:['es1a','es1b','es1c'],game:'<div data-w="gs1"></div>',
  t:['Counting only the faces you can see (3) instead of all 6.','Calling a pyramid a prism — a prism has two bases, a pyramid one.','Using 2n for the edges of a prism (that is for a pyramid): a prism has 3n.','Writing volume in cm² or area in cm³.']});
});
WG.gs1=h=>quick(h,'🔺 Count the corners',()=>{const n=pick([3,4,5,6,8]),kind=pick(['prism','pyramid']),w=pick(['faces','edges','vertices']);
 const a=kind=='prism'?{faces:n+2,edges:3*n,vertices:2*n}[w]:{faces:n+1,edges:2*n,vertices:n+1}[w];
 return{q:`How many ${w} does a ${pName(n)} ${kind} have?`,a,w:kind=='prism'?`Prism: faces n + 2, edges 3n, vertices 2n, with n = ${n}.`:`Pyramid: faces n + 1, edges 2n, vertices n + 1, with n = ${n}.`}});
}
