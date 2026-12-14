'use strict';
/* ================= SURFACE AREA AND VOLUME – 1 · MODULE 2 · Cuboid and cube =================
   Movies (MV), Try-it widgets (WG.s2_*), lesson list, rule cards, checks, examples. */
{
const MW=480,MH=320;
/* the movies are kept here and put into MV only when this chapter is opened */
const MVs={};
const rectS=(x,y,w,h,col,op=.3,txt='')=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${col}" fill-opacity="${op}" stroke="${SK.edge}" stroke-width="2"/>`+(txt?G.t([x+w/2,y+h/2+5],txt,SK.ink,13):'');
/* the four walls laid flat in a row: widths l, b, l, b, height h */
const strip=(l,b,h,x0,y0,s,amt=1)=>{let s2='',x=x0;[[l,SK.front,'l'],[b,SK.side,'b'],[l,SK.front,'l'],[b,SK.side,'b']].forEach(([w,c,n],i)=>{const a=clamp(amt*4-i,0,1);if(a>0)s2+=G.fade(rectS(x,y0,w*s,h*s,c,.3,fmt(w)+' × '+fmt(h)),a);x+=w*s});return s2};

/* c1 · volume by counting cubes */
MVs.m2c1={title:'Volume of a cuboid and a cube',steps:[
 {c:'A box is 4 cm long, 3 cm wide and 2 cm high. How many 1 cm cubes fill it?',d:1.4},
 {c:'Make one row along the length: <b>4 cubes</b>.',d:1.6},
 {c:'Fill the floor with rows: 3 rows of 4 = <b>4 × 3 = 12 cubes</b> in one layer.',d:2},
 {c:'Stack the layers up the height: 2 layers of 12 = <b>24 cubes</b>.',d:2},
 {c:'So <b>volume = l × b × h</b>. For a cube with edge a: <b>a × a × a = a³</b>.',d:1.4}],keys:[2,3,4],
 draw:(k,t,p)=>{const l=4,b=3,h=2,B=SOL.box(l,b,h),vw=fitView(B.V,MW,MH,{pad:70});let s=solidSVG(B,vw,{op:.04})+boxDims(vw,B,{l:'4 cm',b:'3 cm',h:'2 cm'});
  const n=k==0?0:k==1?4*p(1):k==2?4+8*p(2):k==3?12+12*p(3):24;s+=cubesSVG(vw,l,b,h,n);
  const msg=k==0?'':k==1?'one row: 4':k==2?'one layer: 4 × 3 = 12':k==3?'2 layers: 12 × 2 = 24':'V = l × b × h = 24 cm³';if(msg)s+=G.tag([MW/2,26],msg,SK.ink);return s}};

/* c2 · lateral surface area: the four walls */
MVs.m2c2={title:'Lateral surface area: the four walls',steps:[
 {c:'A room is 5 m long, 4 m wide and 3 m high. Its four <b>walls</b> are the lateral faces.',d:1.6},
 {c:'Two walls are 5 m × 3 m, two are 4 m × 3 m.',d:2},
 {c:'Unfold the walls into one long strip. Its length is the distance round the floor: 5 + 4 + 5 + 4 = <b>2(l + b)</b>.',d:2.6},
 {c:'Its height is the height of the room. So the area of the walls = <b>2(l + b) × h</b> = 18 × 3 = 54 m².',d:2},
 {c:'For a cube with edge a: four walls of a × a, so <b>LSA = 4a²</b>.',d:1.4}],keys:[2,3,4],
 draw:(k,t,p)=>{const l=5,b=4,h=3;let s='';const B=SOL.box(l,b,h);
  if(k<=1){const vw=fitView(B.V,MW,MH,{pad:70});s+=solidSVG(B,vw,{hl:['front','back','left','right'],fill:{top:SK.top}})+boxDims(vw,B,{l:'5 m',b:'4 m',h:'3 m'});if(k==1)s+=G.tag([MW/2,26],'2 walls 5 × 3 · 2 walls 4 × 3',SK.ink);return s}
  const vw=fitView(B.V,MW,190,{pad:30});s+=solidSVG(B,vw,{hl:['front','back','left','right']});const sc=24,x0=(MW-18*sc)/2,y0=200;
  s+=strip(l,b,h,x0,y0,sc,k==2?p(2):1);if(k>=2&&(k>2||p(2)>.9))s+=G.t([MW/2,y0+h*sc+22],'2(l + b) = 2(5 + 4) = 18 m',SK.l,14)+G.t([x0-22,y0+h*sc/2+5],'3 m',SK.h,14);
  if(k>=3)s+=G.tag([MW/2,26],k==3?'walls = 18 × 3 = 54 m²':'cube: LSA = 4a²',SK.ink);return s}};

/* c3 · total surface area: the net */
MVs.m2c3={title:'Total surface area',steps:[
 {c:'A box has 6 faces, in 3 pairs of equal faces: top and bottom, front and back, left and right.',d:2},
 {c:'Unfold the box flat. This flat shape is its <b>net</b>.',d:3},
 {c:'Top and bottom: 2 × l × b. Front and back: 2 × l × h. Left and right: 2 × b × h.',d:2.6},
 {c:'Add them: <b>TSA = 2(lb + bh + hl)</b>. For a cube: 6 equal squares, <b>TSA = 6a²</b>.',d:1.6},
 {c:'A box <b>open at the top</b> has only 5 faces: take away one l × b.',d:2}],keys:[1,3,4],
 draw:(k,t,p)=>{const l=4,b=3,h=2,B=SOL.box(l,b,h);let s='';
  if(k==0){const vw=fitView(B.V,MW,MH,{pad:70});s+=solidSVG(B,vw,{op:.3})+boxDims(vw,B,{l:'l',b:'b',h:'h'});return s}
  const tt=k==1?p(1):1,F=boxNet(B,1),all=Object.values(F).flat(),vw=fitView(all.concat(B.V),MW,MH,{pad:30,yaw:k==1?30*(1-tt):0,tilt:22+68*tt});
  const hl=k==2?(t<.34?['top']:t<.67?['front']:['side']):undefined;s+=netSVG(B,vw,tt,{hl,names:k>=2?{top:'l × b',bottom:'l × b',front:'l × h',back:'l × h',left:'b × h',right:'b × h'}:null});
  if(k==4){const T=F.top.map(vw.P);s+=G.fade(`<polygon points="${T.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="#fff" stroke="${SK.h}" stroke-width="3" stroke-dasharray="6 5"/>`+G.t(cen(T),'no top',SK.h,14),p(4))}
  if(k>=3)s+=G.tag([MW/2,22],k==3?'TSA = 2(lb + bh + hl)':'open box: 2(lb + bh + hl) − lb',SK.ink);return s}};

/* c4 · painting walls and laying tiles */
MVs.m2c4={title:'Painting walls and laying tiles',steps:[
 {c:'Whitewash the walls and the ceiling of a room 5 m × 4 m × 3 m at ₹7.50 per m².',d:1.4},
 {c:'Walls: 2(l + b) × h = 2(5 + 4) × 3 = <b>54 m²</b>.',d:1.8},
 {c:'Ceiling: l × b = 5 × 4 = <b>20 m²</b>. The floor is not painted.',d:1.8},
 {c:'Area = 54 + 20 = 74 m². Cost = 74 × ₹7.50 = <b>₹555</b>.',d:1.6},
 {c:'For tiles: number of tiles = area to cover ÷ area of one tile. Use the same unit for both!',d:1.6}],keys:[3,4],
 draw:(k,t,p)=>{const B=SOL.box(5,4,3),vw=fitView(B.V,MW,MH,{pad:70});let hl=k==1?['front','back','left','right']:k==2?['top']:k>=3?['front','back','left','right','top']:[];
  let s=solidSVG(B,vw,{hl,fill:{top:SK.top}})+boxDims(vw,B,{l:'5 m',b:'4 m',h:'3 m'});
  if(k==4){const T=B.F.find(f=>f.n=='front').v.map(i=>B.V[i]);for(let i=1;i<5;i++)s+=G.seg(vw.P([i,0,4]),vw.P([i,3,4]),1,'#fff',2);for(let j=1;j<3;j++)s+=G.seg(vw.P([0,j,4]),vw.P([5,j,4]),1,'#fff',2)}
  const msg=['','walls 54 m²','ceiling 20 m²','74 m² × ₹7.50 = ₹555','tiles = area ÷ area of one tile'][k];if(msg)s+=G.tag([MW/2,26],msg,SK.ink);return s}};

/* c5 · the diagonal */
MVs.m2c5={title:'Edges and the diagonal',steps:[
 {c:'A box has 12 edges: 4 lengths, 4 breadths, 4 heights. Total = <b>4(l + b + h)</b>.',d:2},
 {c:'The longest stick that fits in the box goes from one bottom corner to the opposite top corner: the <b>diagonal</b>.',d:2.2},
 {c:'First, the diagonal of the floor: by Pythagoras, √(l² + b²).',d:2},
 {c:'That floor diagonal and the height make another right triangle. So the diagonal = √(l² + b² + h²).',d:2.4},
 {c:'For a cube with edge a: √(3a²) = <b>a√3</b>.',d:1.4}],keys:[0,3,4],
 draw:(k,t,p)=>{const l=4,b=3,h=12/5*1.0,B=SOL.box(l,b,h),vw=fitView(B.V,MW,MH,{pad:70,yaw:30,tilt:20});let s=solidSVG(B,vw,{op:.1})+boxDims(vw,B,{l:'l',b:'b',h:'h'});
  const A=[0,0,0],C=[l,0,b],G2=[l,h,b];
  if(k==0){const E=[[[0,0,0],[l,0,0]],[[0,0,b],[l,0,b]],[[0,h,0],[l,h,0]],[[0,h,b],[l,h,b]]];E.forEach(([a,c],i)=>s+=G.seg(vw.P(a),vw.P(c),clamp(p(0)*4-i,0,1),SK.l,5));s+=G.tag([MW/2,26],'4l + 4b + 4h',SK.ink);return s}
  if(k>=1)s+=G.seg(vw.P(A),vw.P(G2),k==1?p(1):1,SK.diag,4.5);
  if(k>=2){s+=G.seg(vw.P(A),vw.P(C),k==2?p(2):1,SK.sl,4);s+=G.fade(G.t(vw.P(V3.mid(A,C)),'√(l² + b²)',SK.sl,14),k==2?p(2):1)}
  if(k>=3){s+=G.seg(vw.P(C),vw.P(G2),1,SK.h,4);s+=G.fade(G.right(vw.P(C),vw.P(A),vw.P(G2),12,SK.ink),k==3?p(3):1)}
  if(k>=1)s+=G.tag([MW/2,26],k==1?'the diagonal':k==2?'floor diagonal √(l² + b²)':k==3?'d = √(l² + b² + h²)':'cube: d = a√3',SK.ink);return s}};

/* c6 · scaling */
MVs.m2c6={title:'Ratios and what changes',steps:[
 {c:'A cube has edge 1 cm. Double every edge: 2 cm.',d:1.4},
 {c:'Each face gets 2 × 2 = <b>4 times</b> bigger. So the surface area is 4 times.',d:2},
 {c:'Count the 1 cm cubes inside: 2 × 2 × 2 = <b>8</b>. The volume is 8 times.',d:2.2},
 {c:'Multiply every edge by k: the area is multiplied by <b>k²</b>, the volume by <b>k³</b>.',d:1.6},
 {c:'If the sides are in a ratio like 3 : 4 : 5, call them 3x, 4x, 5x and find x from what is given.',d:1.6}],keys:[3,4],
 draw:(k,t,p)=>{let s='';if(k<=3){const B=SOL.box(2,2,2),vw=fitView(B.V,MW,MH,{pad:70});const one=SOL.box(1,1,1);
   if(k==0){s+=solidSVG(one,vw,{op:.4})+G.fade(solidSVG(B,vw,{op:.05}),p(0))+boxDims(vw,B,{l:'2',b:'2',h:'2'});return s}
   if(k==1){s+=solidSVG(B,vw,{hl:['front']});for(let i=1;i<2;i++){s+=G.seg(vw.P([i,0,2]),vw.P([i,2,2]),1,'#fff',3)+G.seg(vw.P([0,i,2]),vw.P([2,i,2]),1,'#fff',3)}s+=G.tag([MW/2,26],'each face: 4 small squares',SK.ink);return s}
   s+=solidSVG(B,vw,{op:.03})+cubesSVG(vw,2,2,2,k==2?8*p(2):8);s+=G.tag([MW/2,26],k==2?'8 small cubes':'edges × k → area × k², volume × k³',SK.ink);return s}
  const B=SOL.box(3,4,5),vw=fitView(B.V,MW,MH,{pad:70});s+=solidSVG(B,vw)+boxDims(vw,B,{l:'3x',b:'4x',h:'5x'});s+=G.tag([MW/2,26],'3 : 4 : 5 → 3x, 4x, 5x',SK.ink);return s}};

/* c7 · boxes with thick walls */
MVs.m2c7={title:'Boxes with thick walls',steps:[
 {c:'A wooden box with a lid. Outside it is 20 cm × 15 cm × 10 cm. The wood is 1 cm thick.',d:1.6},
 {c:'Inside, the length loses 1 cm at each end: 20 − 2 × 1 = <b>18 cm</b>. The same for the breadth and the height (lid and bottom).',d:2.6},
 {c:'Inner box: 18 × 13 × 8. Without a lid, the height loses only <b>one</b> thickness (the bottom).',d:2.4},
 {c:'Volume of wood = outer volume − inner volume.',d:1.6},
 {c:'Weight of the empty box = volume of wood × density of the wood.',d:1.4}],keys:[1,3,4],
 draw:(k,t,p)=>{const L=20,Bb=15,H=10,w=1,B=SOL.box(L,Bb,H),vw=fitView(B.V,MW,MH,{pad:66});let s=solidSVG(B,vw,{op:k>=1?.06:.25})+boxDims(vw,B,{l:'20',b:'15',h:'10'});
  if(k>=1){const lid=k!=2,ih=lid?H-2*w:H-w,I=SOL.box(L-2*w,Bb-2*w,ih);I.V=I.V.map(q=>V3.add(q,[w,w,w]));s+=G.fade(solidSVG(I,vw,{fill:{top:SK.b,front:SK.b,side:SK.b},op:.25}),k==1?p(1):1)}
  const msg=['outside 20 × 15 × 10, wood 1 cm','inside: 18 × 13 × 8 (with lid)','no lid: 18 × 13 × 9','wood = 3000 − 1872 = 1128 cm³','weight = wood volume × density'][k];s+=G.tag([MW/2,26],msg,SK.ink);return s}};

/* ---------- Try-it widgets ---------- */
const box3=(v)=>SOL.box(v.l,v.b,v.ht);
const fitB=v=>({ctr:[v.l/2,v.ht/2,v.b/2],size:Math.max(v.l,v.b,v.ht)*1.7});
const dimsC=(u='cm')=>rng('l','Length l',1,8,5,1,' '+u)+rng('b','Breadth b',1,6,3,1,' '+u)+rng('ht','Height h',1,6,2,1,' '+u);
WG.s2_1=h=>solidLab(h,{controls:dimsC()+rng('n','Cubes put in',0,100,100,1,'%'),fit:fitB,label:v=>`A box ${v.l} by ${v.b} by ${v.ht} centimetres filled with cubes`,
 draw:(v,vw)=>{const B=box3(v);return solidSVG(B,vw,{op:.03})+cubesSVG(vw,v.l,v.b,v.ht,v.l*v.b*v.ht*v.n/100)+boxDims(vw,B)},
 read:v=>{const L=v.l*v.b;return`One layer on the floor: ${v.l} × ${v.b} = <b>${L}</b> cubes<br>${v.ht} layers: ${L} × ${v.ht} = <b>${L*v.ht}</b> cubes<br>${chip('V = l × b × h = '+(L*v.ht)+' cm³',true)}${v.l==v.b&&v.b==v.ht?' '+chip('a cube: a³ = '+v.l+'³',true):''}`}});
WG.s2_2=h=>{const W=460,H=340;solidLab(h,{w:W,h:H,controls:dimsC('m'),fit:v=>({ctr:[v.l/2,v.ht/2,v.b/2],size:Math.max(v.l,v.b,v.ht)*1.9,c:[W/2,120]}),label:v=>`A room ${v.l} by ${v.b} by ${v.ht} metres with its walls shaded`,
 draw:(v,vw)=>{const B=box3(v);const per=2*(v.l+v.b),sc=Math.min(22,(W-60)/per);return solidSVG(B,vw,{hl:['front','back','left','right']})+boxDims(vw,B)+strip(v.l,v.b,v.ht,(W-per*sc)/2,H-30-v.ht*sc,sc,1)+G.t([W/2,H-10],'the 4 walls laid flat: '+per+' m long, '+v.ht+' m high',SK.ink,13)},
 read:v=>{const per=2*(v.l+v.b);return`Walls: 2 of ${v.l} × ${v.ht} and 2 of ${v.b} × ${v.ht}<br>= 2(${v.l} + ${v.b}) × ${v.ht} = ${per} × ${v.ht} = ${chip('LSA = '+per*v.ht+' m²',true)}<br><small>Laid flat, the walls make one rectangle: length 2(l + b), height h.</small>`}})};
WG.s2_3=h=>solidLab(h,{controls:dimsC()+rng('t','Unfold',0,100,0,5,'%')+ckb('open','Open at the top'),
 fit:v=>({ctr:[v.l/2,0,v.b/2],size:Math.max(v.l+2*v.ht,2*v.b+2*v.ht)*.62}),label:v=>`The net of a box ${v.l} by ${v.b} by ${v.ht}`,
 draw:(v,vw)=>{const B=box3(v);const t=v.t/100;let s=netSVG(B,vw,t,{names:t>.95?{top:v.open?'':'top',bottom:'bottom',front:'front',back:'back',left:'left',right:'right'}:null});
  if(v.open){const F=boxNet(B,t),T=F.top.map(vw.P);s+=`<polygon points="${T.map(q=>q.map(x=>x.toFixed(1)).join(',')).join(' ')}" fill="#fff" stroke="${SK.h}" stroke-width="2.5" stroke-dasharray="6 5"/>`}return s},
 read:v=>{const a=v.l*v.b,c=v.l*v.ht,d=v.b*v.ht,T=2*(a+c+d);return`Top & bottom: 2 × ${v.l} × ${v.b} = ${2*a}<br>Front & back: 2 × ${v.l} × ${v.ht} = ${2*c}<br>Left & right: 2 × ${v.b} × ${v.ht} = ${2*d}<br>${chip('TSA = 2(lb + bh + hl) = '+T+' cm²',true)}${v.open?'<br>'+chip('open box: '+T+' − '+a+' = '+(T-a)+' cm²',true):''}<br><small>Unfold it all the way to see the net.</small>`}});
WG.s2_4=h=>solidLab(h,{controls:dimsC('m')+ckb('ceil','Paint the ceiling',true)+ckb('floor','Paint the floor')+rng('rate','Rate (₹ per m²)',5,40,10,2.5,''),fit:fitB,label:v=>`A room ${v.l} by ${v.b} by ${v.ht} metres`,
 draw:(v,vw)=>{const B=box3(v);return solidSVG(B,vw,{hl:['front','back','left','right'].concat(v.ceil?['top']:[]).concat(v.floor?['bottom']:[])})+boxDims(vw,B)},
 read:v=>{const W=2*(v.l+v.b)*v.ht,C=v.ceil?v.l*v.b:0,F=v.floor?v.l*v.b:0,A=W+C+F;return`Walls: 2(${v.l} + ${v.b}) × ${v.ht} = ${W} m²${v.ceil?`<br>Ceiling: ${v.l} × ${v.b} = ${C} m²`:''}${v.floor?`<br>Floor: ${v.l} × ${v.b} = ${F} m²`:''}<br>Area = <b>${A} m²</b> → cost = ${A} × ₹${v.rate} = ${chip('₹'+fmtN(A*v.rate),true)}`}});
WG.s2_5=h=>solidLab(h,{controls:dimsC(),fit:fitB,label:v=>`A box ${v.l} by ${v.b} by ${v.ht} with its diagonal`,
 draw:(v,vw)=>{const B=box3(v),A=[0,0,0],C=[v.l,0,v.b],G2=[v.l,v.ht,v.b];return solidSVG(B,vw,{op:.1})+boxDims(vw,B)+G.seg(vw.P(A),vw.P(C),1,SK.sl,4)+G.seg(vw.P(C),vw.P(G2),1,SK.h,4)+G.seg(vw.P(A),vw.P(G2),1,SK.diag,5)+G.right(vw.P(C),vw.P(A),vw.P(G2),11,SK.ink)},
 read:v=>{const f=v.l*v.l+v.b*v.b,d=f+v.ht*v.ht,r=Math.sqrt(d),sq=Number.isInteger(r);return`Floor diagonal = √(${v.l}² + ${v.b}²) = √${f}<br>Diagonal = √(${f} + ${v.ht}²) = √${d}${sq?' = <b>'+r+' cm</b>':' ≈ <b>'+r.toFixed(2)+' cm</b>'}<br>Total length of the 12 edges = 4(${v.l} + ${v.b} + ${v.ht}) = <b>${4*(v.l+v.b+v.ht)} cm</b>`}});
WG.s2_6=h=>solidLab(h,{controls:rng('k','Multiply every edge by k',1,3,2,.5,''),fit:v=>({ctr:[1.5*v.k/2,v.k/2,v.k/2],size:3*v.k*1.3}),label:v=>'A box with every edge multiplied by '+v.k,
 draw:(v,vw)=>{const S0=SOL.box(1.5,1,1),B=SOL.box(1.5*v.k,v.k,v.k);return solidSVG(B,vw,{op:.12})+solidSVG(S0,vw,{op:.6,fill:{top:'#C7D2FE',front:'#818CF8',side:'#A5B4FC'}})+boxDims(vw,B,{l:fmt(1.5*v.k),b:fmt(v.k),h:fmt(v.k)})},
 read:v=>{const k=v.k;return`Every edge × ${k}<br>Each area × ${k}² = <b>× ${fmtN(k*k)}</b> → surface area × ${fmtN(k*k)}<br>Volume × ${k}³ = <b>× ${fmtN(k*k*k)}</b><br><small>The small box is the original: 1.5 × 1 × 1.</small>`}});
WG.s2_7=h=>solidLab(h,{controls:rng('l','Outer length',10,30,20,1,' cm')+rng('b','Outer breadth',8,20,15,1,' cm')+rng('ht','Outer height',6,16,10,1,' cm')+rng('w','Thickness of wood',.5,3,1,.5,' cm')+ckb('lid','With a lid',true),
 fit:fitB,label:v=>'A wooden box with thick walls',
 draw:(v,vw)=>{const B=box3(v),ih=v.lid?v.ht-2*v.w:v.ht-v.w,I=SOL.box(v.l-2*v.w,v.b-2*v.w,ih);I.V=I.V.map(q=>V3.add(q,[v.w,v.w,v.w]));return solidSVG(B,vw,{op:.06})+solidSVG(I,vw,{op:.28,fill:{top:SK.b,front:SK.b,side:SK.b}})+boxDims(vw,B)},
 read:v=>{const il=v.l-2*v.w,ib=v.b-2*v.w,ih=v.lid?v.ht-2*v.w:v.ht-v.w,O=v.l*v.b*v.ht,I=il*ib*ih;return`Inside: ${fmtN(il)} × ${fmtN(ib)} × ${fmtN(ih)} ${v.lid?'(height − 2 × thickness: lid and bottom)':'(height − 1 × thickness: bottom only)'}<br>Outer volume ${fmtN(O)} − inner volume ${fmtN(I)} = ${chip('wood = '+fmtN(O-I)+' cm³',true)}<br>The box holds ${fmtN(I)} cm³ = ${fmtN(I/1000)} litre.`}});

const CMv=[
 ['Volume of a cuboid and a cube','How much a box, a room or a tank holds: almost every volume question starts here.'],
 ['Lateral surface area: the four walls','Painting walls, wallpaper and the sides of a tank use only the four walls.'],
 ['Total surface area and open boxes','Sheets for boxes, cardboard and wrapping paper need all the faces — or all but the top.'],
 ['Painting walls and laying tiles','Cost questions: area × rate. Tile questions: area ÷ area of one tile.'],
 ['Edges and the diagonal','The longest rod that fits in a room, and the wire for a frame.'],
 ['Ratios and what changes','Sides in a ratio, and what happens to area and volume when a box grows.'],
 ['Boxes with thick walls','Wooden boxes: inside, outside, the wood used and its weight.']];
topicPack('sav7',()=>{
 Object.assign(MV,MVs);
 CM[2]=CMv;VIZ[2]=['s2_1','s2_2','s2_3','s2_4','s2_5','s2_6','s2_7'];CHKAT[2]={0:'sa2a',1:'sa2b',2:'sa2c',3:'sa2d',4:'sa2e',5:'sa2f',6:'sa2g'};
 KEY[2]=[['Volume of a cuboid? Of a cube?','V = l × b × h. Cube: V = a³.','Floor layer × number of layers.'],
  ['Lateral surface area (the four walls)?','LSA = 2(l + b) × h = 2h(l + b). Cube: 4a².','Distance round the floor × height.'],
  ['Total surface area?','TSA = 2(lb + bh + hl). Cube: 6a². Open at the top: TSA − lb.','Three pairs of equal faces.'],
  ['Cost of painting? Number of tiles?','Cost = area × rate. Tiles = area to cover ÷ area of one tile.','Same units first.'],
  ['Sum of edges? Diagonal?','Sum of the 12 edges = 4(l + b + h). Diagonal = √(l² + b² + h²). Cube: 12a and a√3.','Pythagoras twice.'],
  ['Sides in a ratio? Every edge × k?','Write sides as 3x, 4x, 5x and solve. Edges × k → area × k², volume × k³.','Length k, area k², volume k³.'],
  ['Inner size of a box with thick walls?','With a lid: each inner length = outer − 2t. Without a lid: inner height = outer − t. Wood = outer V − inner V; weight = wood × density.','Two walls on each side, one bottom.']];
 CMX[2]={2:'“Sheet needed for a box open at the top” means TSA − lb: the top is missing.',6:'A box <b>without a lid</b> loses only one thickness in its height.'};
 Object.assign(CHK,{
  sa2a:{q:'A box is 6 cm × 5 cm × 4 cm. Its volume is',o:['120 cm³','30 cm³','148 cm³','15 cm³'],a:0,w:'6 × 5 × 4 = 120 cm³.'},
  sa2b:{q:'A room is 6 m × 4 m × 3 m. The area of its four walls is',o:['72 m²','60 m²','24 m²','108 m²'],a:1,w:'2(6 + 4) × 3 = 60 m².'},
  sa2c:{q:'The total surface area of a cube of edge 5 cm is',o:['100 cm²','125 cm²','150 cm²','25 cm²'],a:2,w:'6a² = 6 × 25 = 150 cm². (100 is the LSA, 125 the volume.)'},
  sa2d:{q:'A floor 4 m × 3 m is covered with square tiles of side 50 cm. How many tiles?',o:['48','24','12','96'],a:0,w:'Floor = 12 m²; one tile = 0.5 × 0.5 = 0.25 m²; 12 ÷ 0.25 = 48.'},
  sa2e:{q:'The diagonal of a cuboid 12 cm × 4 cm × 3 cm is',o:['19 cm','13 cm','√160 cm','12.5 cm'],a:1,w:'√(144 + 16 + 9) = √169 = 13 cm.'},
  sa2f:{q:'Every edge of a cube is doubled. Its volume becomes',o:['2 times','4 times','6 times','8 times'],a:3,w:'Volume × 2³ = 8.'},
  sa2g:{q:'A closed box is 10 cm × 8 cm × 6 cm outside; the wood is 1 cm thick. Its inner height is',o:['5 cm','4 cm','6 cm','8 cm'],a:1,w:'With a lid: 6 − 2 × 1 = 4 cm.'}});
 Object.assign(EX,{
  es2a:{q:'Find the lateral surface area, total surface area and volume of a cube of edge 11 cm. (Book, solved example 1)',s:[['LSA','4a² = 4 × 121 = 484 cm².'],['TSA','6a² = 6 × 121 = 726 cm².'],['Volume','a³ = 1331 cm³.']]},
  es2b:{q:'A plastic box 1.5 m long, 1.25 m wide and 65 cm deep is open at the top. Find the sheet needed and its cost at ₹20 per m². (Book, solved example 2)',s:[['Units','65 cm = 0.65 m.'],['Area','2(lb + bh + hl) − lb = 2(1.875 + 0.8125 + 0.975) − 1.875 = 7.325 − 1.875 = 5.45 m².'],['Cost','5.45 × 20 = ₹109.']]},
  es2c:{q:'The total surface area of a cuboid is 592 cm². Its length is 12 cm and breadth 10 cm. Find its height. (Book, solved example 3)',s:[['Set up','2(120 + 10h + 12h) = 592 → 120 + 22h = 296.'],['Solve','22h = 176 → h = 8 cm.'],['Check','2(120 + 80 + 96) = 592 ✓.']]},
  es2d:{q:'The dimensions of a cuboid are in the ratio 3 : 4 : 5 and its TSA is 3384 cm². Find them. (Book, solved example 7)',s:[['Let','Sides 3x, 4x, 5x.'],['TSA','2(12x² + 20x² + 15x²) = 94x² = 3384 → x² = 36 → x = 6.'],['Answer','18 cm, 24 cm, 30 cm.']]}});
 MODS.push({n:2,title:'Cuboid and cube',short:'Cuboid and cube',
  cov:['Volume l × b × h, a³','Lateral surface area 2h(l + b), 4a²','Total surface area 2(lb + bh + hl), 6a²; open boxes','Painting, whitewashing and tiling','Sum of edges 4(l + b + h); diagonal √(l² + b² + h²), a√3','Sides in a ratio; scaling: area × k², volume × k³','Boxes with thick walls; weight = volume × density'],
  wid:['Cube counter','Four walls','Net unfolder','Room painter','Diagonal finder','Grow a box','Thick-walled box','Game · Box builder'],
  hook:`<h3>How much paint, how much water?</h3><p>Painting a room needs the area of its walls. Filling a tank needs its volume. A cuboid has one formula for each — and every formula comes from counting squares and cubes.</p><div class="spark"><div><span>🎁</span>Wrapping a gift box: total surface area.</div><div><span>🏠</span>Whitewashing a room: four walls and the ceiling.</div><div><span>🚰</span>A water tank: volume in litres.</div></div>`,
  unpack:[pf('Count cubes: one layer is l × b, and there are h layers.','The volume of a cuboid is V = l × b × h; of a cube, V = a³.'),
   pf('The four walls laid flat make one rectangle: the distance round the floor by the height.','Lateral surface area of a cuboid = 2(l + b)h; of a cube = 4a².'),
   pf('Six faces in three equal pairs. A box with no lid has five.','Total surface area = 2(lb + bh + hl); of a cube = 6a². Open at the top: 2(lb + bh + hl) − lb.'),
   pf('Find the area to paint, then multiply by the rate. For tiles, divide by one tile’s area.','Cost = area × rate per unit area. Number of tiles = area ÷ area of one tile (same units).'),
   pf('Pythagoras across the floor, then up to the top corner.','Sum of edges = 4(l + b + h). Diagonal d = √(l² + b² + h²); cube: d = a√3, edges 12a.'),
   pf('If the sides are in a ratio, use 3x, 4x, 5x. If every side grows k times, areas grow k² times and volume k³ times.','For a cuboid with sides in ratio p : q : r, take sides px, qx, rx. Scaling lengths by k scales area by k² and volume by k³.'),
   pf('Inside is smaller by the wood on both sides; a box without a lid has wood only at the bottom.','Box with lid: inner l, b, h = outer − 2t. Without lid: inner l, b = outer − 2t; inner h = outer − t. Volume of wood = outer volume − inner volume; weight = volume of wood × density.')],
  sandbox:sb('Cube counter','Change the box and fill it with cubes.','s2_1')+sb('Net unfolder','Unfold the box and see the three pairs of faces.','s2_3')+sb('Grow a box','Multiply every edge and watch area and volume.','s2_6'),
  anim:mvc('m2c3','Total surface area (replay)','The net of a box.')+mvc('m2c5','The diagonal (replay)',''),
  checks:['sa2a','sa2c','sa2e'],ex:['es2a','es2b','es2c','es2d'],game:'<div data-w="gs2"></div>',
  t:['Using the total surface area when only the walls are painted (or the reverse).','Forgetting to take away the top for a box open at the top.','Mixing m and cm before multiplying.','Taking 2 × thickness off the height of a box without a lid.','Thinking a doubled box has double the volume (it is 8 times).']});
});
WG.gs2=h=>quick(h,'📦 Box builder',()=>{const l=pick([3,4,5,6,8,10]),b=pick([2,3,4,5]),c=pick([2,3,4,6]),w=pick(['V','L','T']);
 const a=w=='V'?l*b*c:w=='L'?2*(l+b)*c:2*(l*b+b*c+c*l);return{q:`Box ${l} cm × ${b} cm × ${c} cm. ${w=='V'?'Volume (cm³)':w=='L'?'Lateral surface area (cm²)':'Total surface area (cm²)'} = ?`,a,w:w=='V'?'l × b × h.':w=='L'?'2(l + b) × h.':'2(lb + bh + hl).'}});
}
