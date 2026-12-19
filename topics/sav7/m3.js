'use strict';
/* ================= SURFACE AREA AND VOLUME – 1 · MODULE 3 · Volume in real life =================
   Movies (kept in MVs until the chapter opens), Try-it widgets (WG.s3_*), lessons, rules, checks, examples. */
{
const MW=480,MH=320,MVs={};
const WATER={top:'#9FC0D8',front:'#6E9DC0',side:'#4A7FA8'};
const water=(vw,l,b,lev,x0=0,z0=0)=>lev<=0?'':solidSVG({...SOL.box(l,b,lev),V:SOL.box(l,b,lev).V.map(p=>[p[0]+x0,p[1],p[2]+z0])},vw,{op:.45,noHidden:true,fill:WATER,edge:'#3D6B8F'});
const ballsSVG=(x0,y0,w,n,r)=>{let s='';const per=Math.max(1,Math.floor(w/(2*r+4)));for(let i=0;i<n;i++){const x=x0+(i%per)*(2*r+4)+r,y=y0+Math.floor(i/per)*(2*r+4)+r;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${SK.curve}" fill-opacity=".35" stroke="${SK.edge}" stroke-width="1.4"/>`}return s};
/* grid lines on the visible faces of a box: n1 × n2 × n3 parts */
const gridOn=(vw,l,b,h,nl,nb,nh,col='#fff')=>{let s='';const L=(a,c)=>G.seg(vw.P(a),vw.P(c),1,col,1.6);
 for(let i=1;i<nl;i++){const x=l*i/nl;s+=L([x,0,b],[x,h,b])+L([x,h,0],[x,h,b])}for(let j=1;j<nh;j++){const y=h*j/nh;s+=L([0,y,b],[l,y,b])+L([l,y,0],[l,y,b])}for(let k=1;k<nb;k++){const z=b*k/nb;s+=L([0,h,z],[l,h,z])+L([l,0,z],[l,h,z])}return s};

/* c1 · how many fit */
MVs.m3c1={title:'How many fit?',steps:[
 {c:'A wall is 6 m long, 5 m high and 0.5 m thick. How many bricks of 25 cm × 12.5 cm × 7.5 cm build it?',d:1.6},
 {c:'Volume of the wall = 6 × 5 × 0.5 = <b>15 m³</b>.',d:1.6},
 {c:'Cement and sand fill <b>1/20</b> of the wall: 15 ÷ 20 = 0.75 m³. Bricks fill the rest: 15 − 0.75 = <b>14.25 m³</b>.',d:2.2},
 {c:'One brick, in metres: 0.25 × 0.125 × 0.075 = <b>3/1280 m³</b>.',d:1.8},
 {c:'Number of bricks = space for bricks ÷ one brick = 14.25 ÷ 3/1280 = <b>6080</b>.',d:1.6}],keys:[2,4],
 draw:(k,t,p)=>{const B=SOL.box(6,.5,5),vw=fitView(B.V,MW,MH,{pad:60,yaw:22,tilt:16});let s=solidSVG(B,vw,{fill:{front:'#C97A5A',side:'#DDA287',top:'#EBC6B5'},op:.35})+boxDims(vw,B,{l:'6 m',b:'0.5 m',h:'5 m'});
  if(k>=1)s+=gridOn(vw,6,.5,5,k>=3?12:6,1,k>=3?20:10);
  const msg=['','wall = 15 m³','bricks: 15 − 0.75 = 14.25 m³','one brick = 3/1280 m³','14.25 ÷ 3/1280 = 6080 bricks'][k];if(msg)s+=G.tag([MW/2,26],msg,SK.ink);return s}};
/* c2 · melting and recasting */
MVs.m3c2={title:'Melting and recasting',steps:[
 {c:'A metal sphere of radius 3 cm is melted.',d:1.4},
 {c:'Melting changes the <b>shape</b>, not the amount of metal. The <b>volume stays the same</b>.',d:2},
 {c:'It is made into small balls of radius 0.3 cm. Each small ball has (0.3 ÷ 3)³ = 1/1000 of the volume.',d:2.4},
 {c:'Number of balls = big volume ÷ small volume = <b>1000</b>.',d:2.4},
 {c:'Always: <b>volume before = volume after</b>. Then divide (how many) or solve (a new length).',d:1.4}],keys:[1,4],
 draw:(k,t,p)=>{let s='';const vw=view({s:22,c:[130,170],tilt:18});const shrink=k==0?1:k==1?1-.0*p(1):1;
  if(k<=1)s+=solidSVG(SOL.sphere(3*shrink),vw,{fill:{curve:'#D4A02A'},op:.4})+G.t([130,250],'r = 3 cm',SK.r,15);
  if(k==1)s+=G.tag([MW/2,26],'same volume, new shape',SK.ink);
  if(k>=2){s+=G.fade(solidSVG(SOL.sphere(3),vw,{fill:{curve:'#D4A02A'},op:.15}),k==2?1-p(2)*.6:.4);s+=ballsSVG(260,70,200,Math.round((k==2?p(2)*60:k==3?60+p(3)*60:120)),5);s+=G.t([360,290],'each r = 0.3 cm',SK.r,14)}
  if(k>=3)s+=G.tag([MW/2,26],k==3?'27π·4/3 ÷ (0.027π·4/3) = 1000':'volume before = volume after',SK.ink);return s}};
/* c3 · capacity and litres */
MVs.m3c3={title:'Capacity and litres',steps:[
 {c:'A water tank is 2.5 m long, 2.5 m wide and 2.5 m deep. Full, it holds 2.5³ = <b>15.625 m³</b>.',d:1.6},
 {c:'1 m³ = <b>1000 litres</b>, so the tank holds 15 625 litres.',d:1.6},
 {c:'Now the water is only 1.3 m deep. Water used = 2.5 × 2.5 × (2.5 − 1.3) = <b>7.5 m³</b> = 7500 litres.',d:2.6},
 {c:'Filling at 60 litres a minute: time = volume ÷ rate.',d:1.6},
 {c:'Always change m³ to litres (× 1000) before you divide by a rate in litres.',d:1.4}],keys:[1,2,4],
 draw:(k,t,p)=>{const B=SOL.box(2.5,2.5,2.5),vw=fitView(B.V,MW,MH,{pad:70});const lev=k<=1?2.5:k==2?2.5-1.2*p(2):1.3+(k>=3?1.2*p(3):0);
  let s=solidSVG(B,vw,{op:.04})+water(vw,2.5,2.5,lev)+boxDims(vw,B,{l:'2.5 m',b:'2.5 m',h:'2.5 m'});const msg=['15.625 m³','15 625 litres','used 7.5 m³ = 7500 L','time = volume ÷ rate','m³ × 1000 = litres'][k];s+=G.tag([MW/2,26],msg,SK.ink);return s}};
/* c4 · water rises */
MVs.m3c4={title:'Water rises when a solid goes in',steps:[
 {c:'A tank is partly full of water.',d:1.2},
 {c:'Drop in a stone. The water goes <b>up</b>: the stone pushes away its own volume of water.',d:2.4},
 {c:'The extra water is a thin slab with the same base as the tank. Its volume = volume of the stone.',d:2.2},
 {c:'So <b>rise in level = volume of the solid ÷ base area of the tank</b>.',d:1.6},
 {c:'The same idea: soil dug from a pit and spread over a field raises the field by volume ÷ area.',d:1.6}],keys:[1,3,4],
 draw:(k,t,p)=>{const l=6,b=4,h=4,B=SOL.box(l,b,h),vw=fitView(B.V,MW,MH,{pad:60});const base=1.6,rise=k==0?0:k==1?.6*p(1):.6;let s=solidSVG(B,vw,{op:.04});
  const cy=k==0?h+1.4:k==1?Math.max(.8,h+1.4-(h+1.4-.8)*Math.min(1,p(1)*1.6)):.8;const C=SOL.box(1.6,1.6,1.6);C.V=C.V.map(q=>[q[0]+2.2,q[1]+cy-.8,q[2]+1.2]);
  s+=solidSVG(C,vw,{op:.9,fill:{top:'#D4CCC0',front:'#A8A29E',side:'#78716C'}})+water(vw,l,b,base+rise);
  if(k>=2)s+=G.fade(solidSVG({...SOL.box(l,b,.6),V:SOL.box(l,b,.6).V.map(q=>[q[0],q[1]+base,q[2]])},vw,{op:.6,noHidden:true,fill:{top:'#F3E3B5',front:'#DDB14A',side:'#D4A02A'}}),k==2?p(2):1);
  const msg=['','the water goes up','extra water = volume of the stone','rise = volume ÷ base area','soil spread: rise = volume ÷ area'][k];if(msg)s+=G.tag([MW/2,26],msg,SK.ink);return s}};
/* c5 · flowing water */
MVs.m3c5={title:'Water flowing through a pipe',steps:[
 {c:'Water flows through a channel 20 cm wide and 15 cm deep, at 15 km an hour.',d:1.6},
 {c:'In one hour the water moves <b>15 km</b> along the channel.',d:2.4},
 {c:'So the water that comes out in one hour is a long box: 0.2 m × 0.15 m × 15 000 m = <b>450 m³</b>.',d:2.4},
 {c:'Water per hour = <b>area of the cross-section × speed</b>.',d:1.4},
 {c:'Time to fill a tank = volume needed ÷ water per hour.',d:1.4}],keys:[2,3,4],
 draw:(k,t,p)=>{let s='';const len=k==0?1:k==1?1+9*p(1):10;const B=SOL.box(10,1.4,1),vw=fitView(B.V,MW,MH,{pad:40,yaw:28,tilt:18});const W=SOL.box(len,1.4,1);
  s+=solidSVG(B,vw,{op:.03})+solidSVG(W,vw,{op:.45,fill:WATER});s+=G.t(vw.P([0,-.6,.7]),'0.2 m × 0.15 m',SK.ink,13);if(k>=1)s+=dimSVG(vw,[0,0,1.4],[len,0,1.4],len>=10?'15 km in 1 hour':'',SK.l,[5,.5,0]);
  const msg=['','15 km in one hour','0.2 × 0.15 × 15 000 = 450 m³','per hour = cross-section × speed','time = volume ÷ per hour'][k];if(msg)s+=G.tag([MW/2,26],msg,SK.ink);return s}};
/* c6 · mass from volume */
MVs.m3c6={title:'Mass from volume',steps:[
 {c:'Two balls of the same size: one of iron, one of wood. Which is heavier?',d:1.4},
 {c:'Each cm³ of iron weighs about 7.8 g; each cm³ of wood about 0.6 g. This is the <b>density</b>.',d:2.4},
 {c:'Mass = <b>volume × density</b>.',d:1.4},
 {c:'A metal ball of diameter 4.2 cm: volume = 4/3 × 22/7 × 2.1³ = 38.808 cm³.',d:2},
 {c:'At 8.9 g per cm³: mass = 38.808 × 8.9 = <b>345.39 g</b>.',d:1.6}],keys:[2,4],
 draw:(k,t,p)=>{let s='';const v1=view({s:26,c:[140,170],tilt:18}),v2=view({s:26,c:[340,170],tilt:18});
  s+=solidSVG(SOL.sphere(2.1),v1,{fill:{curve:'#6B6372'},op:.5})+G.t([140,250],k>=3?'d = 4.2 cm':'iron',SK.ink,15);if(k<3)s+=solidSVG(SOL.sphere(2.1),v2,{fill:{curve:'#B3841F'},op:.4})+G.t([340,250],'wood',SK.ink,15);
  const msg=['same size, different mass','iron 7.8 g/cm³ · wood 0.6 g/cm³','mass = volume × density','V = 38.808 cm³','38.808 × 8.9 = 345.39 g'][k];s+=G.tag([MW/2,26],msg,SK.ink);return s}};

/* ---------- Try-it widgets ---------- */
WG.s3_1=h=>solidLab(h,{controls:rng('A','Big cube edge (cm)',10,60,20,5,' cm')+rng('a','Small cube edge (cm)',1,10,5,1,' cm'),yaw:30,
 fit:v=>({ctr:[v.A/2,v.A/2,v.A/2],size:v.A*1.7}),label:v=>`A cube of edge ${v.A} centimetres cut into cubes of ${v.a}`,
 draw:(v,vw)=>{const B=SOL.box(v.A,v.A,v.A),n=v.A/v.a;return solidSVG(B,vw,{op:.3})+(Number.isInteger(n)&&n<=20?gridOn(vw,v.A,v.A,v.A,n,n,n):'')+boxDims(vw,B,{l:v.A+' cm',b:v.A+' cm',h:v.A+' cm'})},
 read:v=>{const n=v.A/v.a,ok=Number.isInteger(n);return ok?`${n} small cubes along each edge<br>${n} × ${n} × ${n} = ${chip(Math.pow(n,3)+' small cubes',true)}<br><small>Check by volume: ${v.A}³ ÷ ${v.a}³ = ${Math.pow(v.A,3)} ÷ ${Math.pow(v.a,3)} = ${Math.pow(n,3)}.</small>`:`${v.A} ÷ ${v.a} is not a whole number, so the small cubes do not fit exactly along an edge. By volume: ${fmtN(Math.pow(n,3))} — but you can only cut <b>${Math.pow(Math.floor(n),3)}</b> whole cubes.`}});
WG.s3_2=h=>{const W=460,H=320;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('R','Big sphere radius (cm)',2,12,6,1,' cm')+rng('r','Small ball radius (cm)',.5,4,2,.5,' cm')});
 live(h,v=>{const n=Math.pow(v.R/v.r,3),vw=view({s:Math.min(14,100/v.R),c:[120,170],tilt:18});const sr=Math.max(3,v.r*Math.min(14,100/v.R));
  svg.innerHTML=solidSVG(SOL.sphere(v.R),vw,{fill:{curve:'#D4A02A'},op:.4})+G.t([120,300],'R = '+v.R+' cm',SK.r,14)+ballsSVG(240,30,210,Math.min(Math.floor(n),Math.floor(210/(2*sr+4))*Math.floor(260/(2*sr+4))),sr)+G.t([345,300],Number.isInteger(n)?n+' balls':'',SK.ink,14);
  rd.innerHTML=`Volume of the big sphere = 4/3 π × ${v.R}³<br>Volume of one ball = 4/3 π × ${v.r}³<br>Number = ${v.R}³ ÷ ${v.r}³ = (${v.R} ÷ ${v.r})³ = ${chip(fmtN(n)+(Number.isInteger(n)?'':' → '+Math.floor(n)+' whole balls'),Number.isInteger(n))}<br><small>The 4/3 π cancels: only the radii matter.</small>`})};
WG.s3_3=h=>solidLab(h,{controls:rng('l','Length (m)',1,4,2.5,.5,' m')+rng('b','Breadth (m)',1,4,2.5,.5,' m')+rng('d','Depth (m)',1,3,2.5,.5,' m')+rng('rate','Water in (litres per minute)',30,300,60,30,'')+rng('pc','Filled so far',0,100,40,5,'%'),
 fit:v=>({ctr:[v.l/2,v.d/2,v.b/2],size:Math.max(v.l,v.b,v.d)*1.8}),label:v=>'A water tank',
 draw:(v,vw)=>{const B=SOL.box(v.l,v.b,v.d);return solidSVG(B,vw,{op:.04})+water(vw,v.l,v.b,v.d*v.pc/100)+boxDims(vw,B,{l:v.l+' m',b:v.b+' m',h:v.d+' m'})},
 read:v=>{const V=v.l*v.b*v.d,L=V*1000,min=L/v.rate;return`Capacity = ${v.l} × ${v.b} × ${v.d} = <b>${+V.toFixed(4)} m³</b> = ${fmtN(L)} litres<br>Time to fill at ${v.rate} L/min = ${fmtN(L)} ÷ ${v.rate} = <b>${fmtN(min)} min</b> = ${fmtN(min/60)} h<br>Water in now: ${fmtN(L*v.pc/100)} litres`}});
WG.s3_4=h=>solidLab(h,{controls:rng('l','Tank length (cm)',20,60,40,5,' cm')+rng('b','Tank breadth (cm)',20,50,30,5,' cm')+rng('a','Cube dropped in: edge (cm)',0,20,10,1,' cm'),
 fit:v=>({ctr:[v.l/2,20,v.b/2],size:Math.max(v.l,v.b,40)*1.6}),label:v=>'A tank with a cube dropped in',
 draw:(v,vw)=>{const H0=40,base=15,rise=Math.pow(v.a,3)/(v.l*v.b),B=SOL.box(v.l,v.b,H0);let s=solidSVG(B,vw,{op:.04});if(v.a>0){const C=SOL.box(v.a,v.a,v.a);C.V=C.V.map(q=>[q[0]+v.l/2-v.a/2,q[1],q[2]+v.b/2-v.a/2]);s+=solidSVG(C,vw,{op:.9,fill:{top:'#D4CCC0',front:'#A8A29E',side:'#78716C'}})}
  return s+water(vw,v.l,v.b,base+rise)+boxDims(vw,B,{l:v.l+' cm',b:v.b+' cm',h:false})},
 read:v=>{const V=Math.pow(v.a,3),A=v.l*v.b;return`Volume of the cube = ${v.a}³ = ${V} cm³<br>Base of the tank = ${v.l} × ${v.b} = ${A} cm²<br>Rise = ${V} ÷ ${A} = ${chip(fmtN(V/A)+' cm',true)}<br><small>The water started 15 cm deep (the cube is under water).</small>`}});
WG.s3_5=h=>{const W=460,H=300;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('w','Pipe width (cm)',10,60,20,5,' cm')+rng('d','Pipe depth (cm)',5,40,15,5,' cm')+rng('v','Speed (km per hour)',1,20,15,1,' km/h')+rng('A','Tank base (m²)',100,20000,15000,100,' m²')+rng('rise','Rise wanted (m)',.5,4,3,.5,' m')});
 live(h,v=>{const B=SOL.box(10,1.4,1),vw=fitView(B.V,W,H,{pad:40,yaw:28,tilt:18}),q=v.w/100*v.d/100*v.v*1000,need=v.A*v.rise;
  svg.innerHTML=solidSVG(B,vw,{op:.45,fill:WATER})+G.t([W/2,H-16],`each hour: a ${v.v} km long box of water`,SK.ink,13);
  rd.innerHTML=`Cross-section = ${v.w/100} m × ${v.d/100} m = ${fmtN(v.w*v.d/10000)} m²<br>Per hour = ${fmtN(v.w*v.d/10000)} × ${v.v*1000} m = <b>${fmtN(q)} m³</b><br>Water needed = ${v.A} × ${v.rise} = ${fmtN(need)} m³<br>Time = ${fmtN(need)} ÷ ${fmtN(q)} = ${chip(fmtN(need/q)+' hours',true)}`})};
const MATS={iron:['Iron',7.8],copper:['Copper',8.9],wood:['Wood',.6],ice:['Ice',.9],water:['Water',1]};
WG.s3_6=h=>{const W=460,H=300;const {svg,rd}=mk(h,{w:W,h:H,controls:sel('m','Material',Object.entries(MATS).map(([k,x])=>[k,x[0]+' ('+x[1]+' g/cm³)']),'iron')+sel('sh','Shape',[['cube','Cube'],['ball','Ball (sphere)']],'ball')+rng('s','Edge or diameter (cm)',1,12,4.2,.2,' cm')});
 live(h,v=>{const r=v.s/2,V=v.sh=='cube'?Math.pow(v.s,3):4/3*22/7*r*r*r,m=V*MATS[v.m][1];const vw=view({s:150/Math.max(v.s,4),c:[W/2,H/2+10],tilt:18});
  svg.innerHTML=v.sh=='cube'?solidSVG({...SOL.box(v.s,v.s,v.s),V:SOL.box(v.s,v.s,v.s).V.map(q=>[q[0]-v.s/2,q[1]-v.s/2,q[2]-v.s/2])},vw,{op:.4}):solidSVG(SOL.sphere(r),vw,{op:.4});
  rd.innerHTML=`Volume = ${v.sh=='cube'?v.s+'³':'4/3 × 22/7 × '+fmtN(r)+'³'} = <b>${fmtN(V)} cm³</b><br>Mass = ${fmtN(V)} × ${MATS[v.m][1]} = ${chip(fmtN(m)+' g',true)}${m>=1000?' = '+fmtN(m/1000)+' kg':''}`})};

const CMv=[
 ['How many fit?','Bricks in a wall, packets in a carton, small cubes in a big cube: divide one volume by the other.'],
 ['Melting and recasting','Melting changes the shape but not the volume. Every “melted and recast” question uses this.'],
 ['Capacity and litres','Tanks and reservoirs: change m³ to litres and use the rate to find the time.'],
 ['Water rises when a solid goes in','Dropping a ball into a tank, or spreading soil from a pit: rise = volume ÷ base area.'],
 ['Water flowing through a pipe','Canals, pipes and sluices: water per hour = cross-section × speed.'],
 ['Mass from volume','Weight of a ball, a box or a pipe: mass = volume × density.']];
topicPack('sav7',()=>{
 Object.assign(MV,MVs);
 CM[3]=CMv;VIZ[3]=['s3_1','s3_2','s3_3','s3_4','s3_5','s3_6'];CHKAT[3]={0:'sa3a',1:'sa3b',2:'sa3c',3:'sa3d',4:'sa3e',5:'sa3f'};
 KEY[3]=[['How many small things fit in a big one?','Number = volume of the big one (or the space for them) ÷ volume of one small one. Take away any space for cement first.','Same units before dividing.'],
  ['What stays the same when a solid is melted and recast?','The volume. Volume before = volume after.','Melt it: new shape, same metal.'],
  ['How do you change m³ to litres? How long to fill?','1 m³ = 1000 litres; 1000 cm³ = 1 litre. Time = volume ÷ rate.','m³ × 1000 = litres.'],
  ['How much does water rise when a solid is put in?','Rise = volume of the solid ÷ base area of the container (the solid must be fully under water).','The stone pushes its own volume of water up.'],
  ['How much water flows through a pipe in an hour?','Water per hour = cross-section area × distance the water moves in an hour (speed).','A long box of water every hour.'],
  ['How do you find the mass from the volume?','Mass = volume × density (for example grams per cm³).','Same size, different stuff, different weight.']];
 CMX[3]={1:'In melting questions the <b>4/3 π</b> or <b>π</b> often cancels — write the equation before you multiply.',2:'1 m³ = 1000 litres, not 100.'};
 Object.assign(CHK,{
  sa3a:{q:'How many cubes of edge 5 cm can be cut from a cube of edge 20 cm?',o:['4','16','64','100'],a:2,w:'(20 ÷ 5)³ = 4³ = 64.'},
  sa3b:{q:'A metal ball is melted and made into a cube. Which stays the same?',o:['The surface area','The volume','The radius','The height'],a:1,w:'The amount of metal (the volume) does not change.'},
  sa3c:{q:'A tank holds 108 m³. How many litres is that?',o:['10 800','108 000','1080','108'],a:1,w:'108 × 1000 = 108 000 litres.'},
  sa3d:{q:'A cube of volume 1000 cm³ is put into a tank of base 50 cm × 20 cm. The water rises by',o:['1 cm','10 cm','2 cm','0.1 cm'],a:0,w:'1000 ÷ (50 × 20) = 1 cm.'},
  sa3e:{q:'Water flows at 2 km per hour through a pipe of cross-section 0.01 m². Water per hour:',o:['20 m³','2 m³','200 m³','0.02 m³'],a:0,w:'0.01 × 2000 = 20 m³.'},
  sa3f:{q:'A block has volume 50 cm³ and density 8 g per cm³. Its mass is',o:['400 g','58 g','6.25 g','42 g'],a:0,w:'50 × 8 = 400 g.'}});
 Object.assign(EX,{
  es3a:{q:'Find the number of bricks, each 25 cm × 12.5 cm × 7.5 cm, needed to build a wall 6 m long, 5 m high and 0.5 m thick, if cement and sand fill 1/20 of the wall. (Book, solved example 11)',s:[['Wall','6 × 5 × 0.5 = 15 m³.'],['Space for bricks','15 − 15/20 = 14.25 m³.'],['One brick','0.25 × 0.125 × 0.075 = 3/1280 m³.'],['Number','14.25 × 1280 ÷ 3 = 6080.']]},
  es3b:{q:'How many coins 1.75 cm across and 2 mm thick must be melted to make a cuboid 11 cm × 10 cm × 7 cm? (Book, solved example 13)',s:[['One coin','22/7 × (0.875)² × 0.2 = 77/160 cm³.'],['Cuboid','11 × 10 × 7 = 770 cm³.'],['Number','770 ÷ 77/160 = 1600 coins.']]},
  es3c:{q:'A match box is 4 cm × 2.5 cm × 1.5 cm. How many packets of 12 boxes fit in a carton 60 cm × 30 cm × 24 cm? (Book, solved example 23)',s:[['One packet','12 × 15 = 180 cm³.'],['Carton','60 × 30 × 24 = 43 200 cm³.'],['Packets','43 200 ÷ 180 = 240.']]}});
 MODS.push({n:3,title:'Volume in real life',short:'Volume in real life',
  cov:['How many fit: bricks with cement, packets, small cubes','Melting and recasting: volume stays the same','Capacity: m³ and litres; time to fill','Rise in water level = volume ÷ base area','Water through a pipe or sluice = cross-section × speed','Mass = volume × density'],
  wid:['Cube cutter','Melt and recast','Tank filler','Drop it in','Canal flow','Mass maker','Game · Litre race'],
  hook:`<h3>Where does the water go?</h3><p>Drop a stone in a bucket and the water climbs. Melt old coins and you get the same amount of metal in a new shape. Volume is the one thing that does not change — and that is the key to this whole module.</p><div class="spark"><div><span>🧱</span>Bricks in a wall.</div><div><span>🚰</span>A tank on the roof.</div><div><span>🪙</span>Coins melted into a bar.</div></div>`,
  unpack:[pf('Find the space, find the size of one piece, divide.','Number of objects = (volume available) ÷ (volume of one object), with all volumes in the same unit.'),
   pf('Melting changes the shape, not the amount of material.','When a solid is melted and recast, total volume before = total volume after.'),
   pf('A tank’s volume in m³ times 1000 is litres. Divide by the litres per minute to get minutes.','1 m³ = 1000 L; 1000 cm³ = 1 L. Time = volume ÷ rate of flow.'),
   pf('A stone pushes up exactly its own volume of water.','Rise in level h = V ÷ A, where V is the volume of the immersed solid and A the base area of the container (Archimedes’ principle).'),
   pf('Each hour the water moves a long way: a long box of water comes out.','Volume per hour = area of cross-section × speed (distance per hour).'),
   pf('Heavy stuff packs more grams into each cm³.','Mass = volume × density.')],
  sandbox:sb('Melt and recast','Change both radii: how many balls?','s3_2')+sb('Drop it in','Drop a cube in and watch the water rise.','s3_4')+sb('Tank filler','How long to fill?','s3_3'),
  anim:mvc('m3c2','Melting (replay)','')+mvc('m3c4','Water rises (replay)',''),
  checks:['sa3a','sa3b','sa3d'],ex:['es3a','es3b','es3c'],game:'<div data-w="gs3"></div>',
  t:['Forgetting to change cm to m (or m to cm) before dividing.','Dividing by 100 instead of 1000 for litres.','Using the area of the tank instead of the volume of the stone.','Forgetting the space taken by cement.']});
});
WG.gs3=h=>quick(h,'🚰 Litre race',()=>{const t=pick(['m3','cm3','rise']);if(t=='m3'){const v=pick([0.5,1.5,2,3.2,4]);return{q:`${v} m³ = ? litres`,a:v*1000,w:'× 1000.'}}
 if(t=='cm3'){const v=pick([2000,5000,7500,12000]);return{q:`${v} cm³ = ? litres`,a:v/1000,w:'÷ 1000.'}}
 const a=pick([10,20]),A=pick([400,500,1000]);return{q:`A ${a} cm cube is dropped in a tank of base ${A} cm². Rise (cm) = ?`,a:a*a*a/A,w:'Volume ÷ base area.'}});
}
