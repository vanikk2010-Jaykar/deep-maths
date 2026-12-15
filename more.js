'use strict';
/* =====================================================================
   More properties the chapter needs (added after review of the book):
   Module 4 · c7 common chord of two circles
   Module 7 · c7 perpendicular to a radius → tangent; tangents at the ends of a diameter are parallel
            · c8 at most two tangents parallel to a given line
            · c9 circles that touch each other
            · c10 common tangents of two circles
            · c11 circle inside a triangle: Area = r × s
   Plus “Tools you’ll need”: Pythagoras, angle sum & exterior angle, isosceles triangles,
   mid-point theorem, similar triangles.
   ===================================================================== */
{
const SC=18,O=[240,165];
const tanPts=(P,c,r)=>{const d=dist(P,c),al=Math.acos(r/d),b=Math.atan2(c[1]-P[1],c[0]-P[0])+PI;return[[c[0]+r*Math.cos(b+al),c[1]+r*Math.sin(b+al)],[c[0]+r*Math.cos(b-al),c[1]+r*Math.sin(b-al)]]};
const longLine=(p,u,col,w=4,L=320,ex='')=>G.seg(sub(p,mul(u,L)),add(p,mul(u,L)),1,col,w,ex);
/* all common tangents of two circles → [{p1,p2,kind}] */
const commonTangents=(c1,r1,c2,r2)=>{const D=sub(c2,c1),d=dist(c1,c2),out=[];if(d<1e-6)return out;const u=mul(D,1/d),pr=[-u[1],u[0]];
 [[1,1,'outer'],[1,-1,'inner']].forEach(([e1,e2,kind])=>{const a=(e2*r2-e1*r1)/d;if(Math.abs(a)>1+1e-9)return;const s=Math.sqrt(Math.max(0,1-a*a));
  (s<1e-6?[1]:[1,-1]).forEach(sg=>{const n=add(mul(u,a),mul(pr,sg*s));const p1=sub(c1,mul(n,e1*r1)),p2=sub(c2,mul(n,e2*r2));out.push({p1,p2,n,kind})})});return out};
const drawCT=(c1,r1,c2,r2)=>commonTangents(c1,r1,c2,r2).map(t=>{let dir=sub(t.p2,t.p1);if(dist(t.p1,t.p2)<1)dir=[-t.n[1],t.n[0]];const u=unit(dir);return G.seg(sub(t.p1,mul(u,90)),add(t.p2,mul(u,90)),1,t.kind=='outer'?CK.tan:'#F4634E',3.5)}).join('');
const ctCount=(d,r1,r2)=>{const R=Math.max(r1,r2),r=Math.min(r1,r2),e=0.04;if(d>r1+r2+e)return 4;if(Math.abs(d-(r1+r2))<=e)return 3;if(d>R-r+e)return 2;if(Math.abs(d-(R-r))<=e&&d>e)return 1;return 0};
const ctWord=n=>['one circle is inside the other — no common tangent','touching from inside — 1 common tangent','crossing at two points — 2 common tangents','touching from outside — 3 common tangents','apart — 4 common tangents'][n];

/* ---------- M4 c7 · common chord ---------- */
MV.m4c7={title:'The common chord of two circles',steps:[
 {c:'Two circles cross at A and B. The line AB is their <b>common chord</b> (a chord of both circles).',d:1.8},
 {c:'Join each centre to A and B. OA = OB (radii of the first circle) and O′A = O′B (radii of the second).',d:2.2},
 {c:'A point that is the same distance from A and from B lies on the line that cuts AB in half at 90°. Both centres are such points!',d:2},
 {c:'So the line of centres OO′ meets AB at <b>90°</b> and cuts it <b>in half</b> at M.',d:1.6},
 {c:'Example: radii 13 and 15, common chord 24. Half chord = 12. OM = √(13² − 12²) = 5, O′M = √(15² − 12²) = 9, so OO′ = 5 + 9 = <b>14</b>.',d:1.6}],keys:[3,4],
 draw:(k,t,p)=>{const c1=[185,165],c2=[305,165],r1=104,r2=120;const A=[c1[0]+(r1*r1-r2*r2+120*120)/(2*120),0];A[1]=165-Math.sqrt(r1*r1-(A[0]-c1[0])**2);const B=[A[0],330-A[1]],M=[A[0],165];
  let s=K.circle(c1,r1,1)+K.circle(c2,r2,1,'#C084FC')+K.cen(c1,1,'O')+G.dot(c2,CK.ink,6)+G.t([c2[0]+16,c2[1]+18],'O′',CK.ink,16);
  s+=G.seg(A,B,p(0),CK.chord,6)+G.fade(G.t(add(A,[12,-6]),'A',CK.ink,17)+G.t(add(B,[12,10]),'B',CK.ink,17),p(0));
  if(k>=1)s+=G.seg(c1,A,p(1),CK.rad,3.5)+G.seg(c1,B,p(1),CK.rad,3.5)+G.seg(c2,A,p(1),'#C084FC',3.5)+G.seg(c2,B,p(1),'#C084FC',3.5)+G.fade(G.tick(c1,A,1,CK.rad)+G.tick(c1,B,1,CK.rad)+G.tick(c2,A,2,'#A855F7')+G.tick(c2,B,2,'#A855F7'),p(1));
  if(k>=2)s+=G.seg([A[0]-140,165],[A[0]+160,165],p(2),CK.ang,3,'stroke-dasharray="8 6"');
  if(k>=3)s+=G.fade(G.right(M,B,c2,14)+G.tick(A,M,3,CK.ang)+G.tick(M,B,3,CK.ang)+G.t(add(M,[-14,20]),'M',CK.ink,16),p(3));
  if(k>=4)s+=G.fade(G.tag([110,36],'OM = 5',CK.rad)+G.tag([370,36],'O′M = 9','#A855F7')+G.tag([240,300],'OO′ = 5 + 9 = 14',CK.ink),p(4));return s}};
WG.v4_7=h=>{const {svg,rd}=mk(h,{w:460,h:300,controls:rng('r1','Radius of circle 1 (cm)',4,9,6.5,0.5,' cm')+rng('r2','Radius of circle 2 (cm)',4,9,7.5,0.5,' cm')+rng('d','Distance between centres (cm)',2,15,7,0.5,' cm')});
 live(h,v=>{const k=14,c1=[230-v.d*k/2,150],c2=[230+v.d*k/2,150],r1=v.r1*k,r2=v.r2*k,d=v.d*k;let s=K.circle(c1,r1,1)+K.circle(c2,r2,1,'#C084FC')+G.dot(c1)+G.dot(c2)+G.seg(c1,c2,1,CK.ink,2.5);
  if(d<r1+r2&&d>Math.abs(r1-r2)){const a=(r1*r1-r2*r2+d*d)/(2*d),hh=Math.sqrt(r1*r1-a*a),M=[c1[0]+a,150],A=[M[0],150-hh],B=[M[0],150+hh];s+=G.seg(A,B,1,CK.chord,5)+G.right(M,B,c2,11)+G.tick(A,M,1,CK.ang)+G.tick(M,B,1,CK.ang);svg.innerHTML=s;
   rd.innerHTML=`common chord AB = <b>${(2*hh/k).toFixed(2)} cm</b>, cut in half at M (each half ${(hh/k).toFixed(2)} cm)<br>OM = ${(a/k).toFixed(2)} cm, O′M = ${((d-a)/k).toFixed(2)} cm ${chip('OO′ ⟂ AB, always',true)}`}else{svg.innerHTML=s;rd.innerHTML=chip('the circles do not cross — no common chord. Change the distance.',false)}})};
/* ---------- M7 c7 · a line at 90° to a radius is a tangent ---------- */
MV.m7c7={title:'A line at 90° to a radius is a tangent',steps:[
 {c:'Draw a radius OT. At its end T, draw a line that makes a perfect <b>90°</b> corner with it.',d:1.8},
 {c:'Is any other point of this line on the circle? From O, the <b>shortest</b> way to the line is OT. Every other point, like P, is <b>farther</b> than the radius…',d:3},
 {c:'…so every other point is <b>outside</b> the circle. The line touches only at T: it <b>is a tangent</b>.',d:1.6},
 {c:'Now draw a diameter AB and the tangents at both ends. Each one is at 90° to AB…',d:2.4},
 {c:'…so they point the same way and <b>never meet</b>: tangents at the two ends of a diameter are <b>parallel</b>.',d:1.4}],keys:[2,4],
 draw:(k,t,p)=>{let s=K.circle(O,100,1)+K.cen(O);if(k<=2){const T=on(O,100,270);s+=G.seg(O,T,1,CK.rad,4.5)+G.t(add(T,[0,24]),'T',CK.ink,17)+G.seg([T[0]-190*p(0),T[1]],[T[0]+190*p(0),T[1]],1,CK.tan,4.5)+G.fade(G.right(T,O,[T[0]+60,T[1]],14),p(0));
   if(k>=1){const xs=[-150,-90,60,130];xs.forEach((x,i)=>{const P=[T[0]+x,T[1]],a=clamp(p(1)*4-i,0,1);s+=G.dash(O,P,a,CK.ang,2.5)+G.fade(G.dot(P,CK.ang,5)+(i==2?G.t(add(P,[0,22]),'P',CK.ang,16):''),a)});s+=G.fade(G.tag([370,300],'OP > radius → P is outside',CK.ang),p(1))}
   if(k==2)s+=G.pop(G.tag([240,30],'touches only at T → tangent',CK.tan),p(2),[240,30])}
  else{const A=on(O,100,180),B=on(O,100,0);s+=G.seg(A,B,1,CK.chord,5)+G.t(add(A,[-16,0]),'A',CK.ink,17)+G.t(add(B,[16,0]),'B',CK.ink,17)+G.seg([A[0],A[1]-140*p(3)],[A[0],A[1]+140*p(3)],1,CK.tan,4.5)+G.seg([B[0],B[1]-140*p(3)],[B[0],B[1]+140*p(3)],1,CK.tan,4.5)+G.fade(G.right(A,B,[A[0],A[1]-50],14)+G.right(B,A,[B[0],B[1]-50],14),p(3));
   if(k>=4)s+=G.fade(G.par([A[0],40],[A[0],100],1,CK.ang)+G.par([B[0],40],[B[0],100],1,CK.ang)+G.tag([240,300],'the two tangents are parallel',CK.tan),p(4))}return s}};
WG.v7_7=h=>circLab(h,{r:95,pts:{A:{a:160}},draw:(P,v,g)=>{const c=g.c,a=angOf(c,P.A),A=on(c,g.R,a),B=on(c,g.R,a+180),u=unit(sub(B,A)),pr=[-u[1],u[0]];return K.circle(c,g.R,1)+G.seg(A,B,1,CK.chord,5)+longLine(A,pr,CK.tan,4,170)+longLine(B,pr,CK.tan,4,170)+G.right(A,B,add(A,mul(pr,40)),12)+G.right(B,A,add(B,mul(pr,40)),12)+K.cen(c)+K.lab(A,c,'A')+K.lab(B,c,'B')},
 read:()=>`Drag A to turn the diameter AB. The two tangents stay at 90° to AB, so they are always <b>parallel</b>. ${chip('never meet',true)}`});
/* ---------- M7 c8 · at most two tangents parallel to a line ---------- */
MV.m7c8={title:'Only two tangents can be parallel to a line',steps:[
 {c:'Here is a secant: a line that cuts the circle.',d:1.4},
 {c:'Slide a copy of it upwards, keeping it parallel. It cuts the circle… until it <b>just touches</b> at the top. That is one tangent.',d:3},
 {c:'Now slide a copy downwards: it just touches at the bottom. That is a second tangent.',d:3},
 {c:'Any other parallel line either cuts the circle or misses it. So there are <b>only two</b> tangents parallel to a given line — one on each side, at the two ends of a diameter.',d:1.4}],keys:[3],
 draw:(k,t,p)=>{const R=100,ang=-20,u=[Math.cos(rad(ang)),-Math.sin(rad(ang))],n=[-u[1],u[0]];let s=K.circle(O,R,1)+K.cen(O);const base=add(O,mul(n,30));s+=longLine(base,u,CK.chord,4,260);
  const off=d=>add(O,mul(n,d));if(k>=1){const d=k==1?30-(130*ease(t)):-R;const L=off(d);s+=longLine(L,u,Math.abs(d+R)<.5?CK.tan:'#94A3B8',4,260);if(Math.abs(d+R)<.5)s+=G.dot(L,CK.ang,6)}
  if(k>=2){const d=k==2?30+70*ease(t):R;const L=off(d);s+=longLine(L,u,Math.abs(d-R)<.5?CK.tan:'#94A3B8',4,260);if(Math.abs(d-R)<.5)s+=G.dot(L,CK.ang,6)}
  if(k>=3)s+=G.dash(off(-R),off(R),p(3),CK.ang)+G.fade(G.tag([240,26],'exactly two parallel tangents',CK.tan),p(3));return s}};
WG.v7_8=h=>{const {svg,rd}=mk(h,{w:440,h:300,controls:rng('a','Turn the secant',0,180,25,1,'°')});const c=[220,150],R=90;
 live(h,v=>{const u=[Math.cos(rad(v.a)),-Math.sin(rad(v.a))],n=[-u[1],u[0]];svg.innerHTML=K.circle(c,R,1)+K.cen(c)+longLine(add(c,mul(n,35)),u,CK.chord,4,300)+longLine(add(c,mul(n,R)),u,CK.tan,4,300)+longLine(add(c,mul(n,-R)),u,CK.tan,4,300)+G.dot(add(c,mul(n,R)),CK.ang,6)+G.dot(add(c,mul(n,-R)),CK.ang,6)+G.dash(add(c,mul(n,R)),add(c,mul(n,-R)),1,CK.ang);
  rd.innerHTML=`Whatever way the secant points, there are exactly <b>2</b> tangents parallel to it. Their touching points are the two ends of a diameter (dashed). ${chip('2, never more',true)}`})};
/* ---------- M7 c9 · circles that touch ---------- */
MV.m7c9={title:'Circles that touch each other',steps:[
 {c:'Two circles, centres O and O′, radii 4 cm and 3 cm.',d:1.4},
 {c:'Slide them together until they just <b>touch</b> at one point P.',d:2.8},
 {c:'The touching point P lies on the line joining the centres. So OO′ = OP + PO′ = <b>4 + 3 = 7 cm</b>. Touching from <b>outside</b>: distance = <b>sum</b> of the radii.',d:1.6},
 {c:'Now put a small circle of radius 1.5 cm <b>inside</b> the 4 cm circle so they touch at P.',d:2.6},
 {c:'Again P is on the line of centres, but now OO′ = OP − O′P = 4 − 1.5 = <b>2.5 cm</b>. Touching from <b>inside</b>: distance = <b>difference</b> of the radii.',d:1.4}],keys:[2,4],
 draw:(k,t,p)=>{let s='';const r1=72,r2=54;if(k<=2){const x2=k==0?400:k==1?400-(400-(130+r1+r2))*ease(t):130+r1+r2,c1=[130,165],c2=[x2,165];s+=K.circle(c1,r1,1)+K.circle(c2,r2,1,'#C084FC')+K.cen(c1,1,'O')+G.dot(c2,CK.ink,6)+G.t([c2[0]+14,c2[1]+18],'O′',CK.ink,16)+G.seg(c1,on(c1,r1,100),1,CK.rad,3)+K.len(c1,on(c1,r1,100),'4 cm',CK.rad,-14)+G.seg(c2,on(c2,r2,80),1,'#A855F7',3)+K.len(c2,on(c2,r2,80),'3 cm','#A855F7',14);
   if(k==2){const P=[130+r1,165];s+=G.seg(c1,c2,1,CK.ink,3)+G.pop(G.dot(P,CK.ang,7),p(2),P)+G.t([P[0],P[1]+24],'P',CK.ang,17)+G.fade(G.tag([240,290],'OO′ = 4 + 3 = 7 cm',CK.ink),p(2))}}
  else{const c1=[240,165],R1=120,R2=45,cx=k==3?lerp(240,240+R1-R2,ease(t)):240+R1-R2;s+=K.circle(c1,R1,1)+K.cen(c1,1,'O')+K.circle([cx,165],R2,1,'#C084FC')+G.dot([cx,165],CK.ink,6)+G.t([cx,190],'O′',CK.ink,16);
   if(k>=4){const P=[240+R1,165];s+=G.seg(c1,P,1,CK.ink,3)+G.pop(G.dot(P,CK.ang,7),p(4),P)+G.t([P[0]+14,P[1]-12],'P',CK.ang,17)+G.fade(G.tag([240,26],'OO′ = 4 − 1.5 = 2.5 cm',CK.ink)+K.len(c1,on(c1,R1,120),'4 cm',CK.rad,-14),p(4))}}return s}};
WG.v7_9=h=>{const {svg,rd}=mk(h,{w:460,h:300,controls:rng('r1','Radius of circle 1 (cm)',2,6,4,0.5,' cm')+rng('r2','Radius of circle 2 (cm)',1,6,3,0.5,' cm')+rng('d','Distance between centres (cm)',0,12,7,0.5,' cm')});
 live(h,v=>{const k=20,c1=[150,150],c2=[150+v.d*k,150];svg.innerHTML=K.circle(c1,v.r1*k,1)+K.circle(c2,v.r2*k,1,'#C084FC')+G.dot(c1)+G.dot(c2)+G.seg(c1,c2,1,CK.ink,2.5)+G.t([c1[0]-4,c1[1]+20],'O',CK.ink,15)+G.t([c2[0]+4,c2[1]+20],'O′',CK.ink,15);
  const s=v.r1+v.r2,df=Math.abs(v.r1-v.r2);let msg=Math.abs(v.d-s)<0.01?chip('d = r₁ + r₂ → touching from OUTSIDE',true):Math.abs(v.d-df)<0.01&&v.d>0?chip('d = r₁ − r₂ → touching from INSIDE',true):v.d>s?chip('d > r₁ + r₂ → apart',undefined):v.d<df?chip('d < r₁ − r₂ → one inside the other',undefined):chip('crossing at two points',undefined);
  rd.innerHTML=`d = <b>${v.d} cm</b><br>r₁ + r₂ = ${s}<br>r₁ − r₂ = ${df}<br>${msg}<br><small>Try to make them touch from outside, then from inside.</small>`})};
/* ---------- M7 c10 · common tangents ---------- */
MV.m7c10={title:'How many tangents can two circles share?',steps:[
 {c:'Two circles far apart. A line that is a tangent to <b>both</b> circles is a <b>common tangent</b>. Here there are <b>4</b>: 2 outside (blue) and 2 crossing between them (red).',d:2},
 {c:'Move them closer until they <b>touch from outside</b>: the two red ones become one. Now there are <b>3</b> (one is the tangent at the touching point).',d:3},
 {c:'Move closer: the circles <b>cross</b>. No line can pass between them any more: <b>2</b> common tangents.',d:3},
 {c:'Closer: the small circle <b>touches from inside</b>. Only <b>1</b> common tangent, at the touching point.',d:3},
 {c:'Fully inside: <b>0</b>. Apart 4<br>Touching outside 3<br>Crossing 2<br>Touching inside 1<br>Inside 0.',d:2.4}],keys:[4],
 draw:(k,t,p)=>{const r1=80,r2=45,stops=[210,r1+r2,80,r1-r2,12];const d=k==0?stops[0]:lerp(stops[k-1],stops[k],ease(t));const c1=[180,160],c2=[180+d,160];
  let s=drawCT(c1,r1,c2,r2)+K.circle(c1,r1,1)+K.circle(c2,r2,1,'#C084FC')+G.dot(c1)+G.dot(c2);const n=ctCount(d/20,r1/20,r2/20);s+=G.tag([240,26],n+' common tangent'+(n==1?'':'s'),n?CK.tan:CK.mute);return s}};
WG.v7_10=h=>{const {svg,rd}=mk(h,{w:460,h:300,controls:rng('d','Distance between centres (cm)',0,12,9,0.25,' cm')});const k=20,r1=4,r2=2.25,c1=[150,150];
 live(h,v=>{const c2=[150+v.d*k,150];svg.innerHTML=drawCT(c1,r1*k,c2,r2*k)+K.circle(c1,r1*k,1)+K.circle(c2,r2*k,1,'#C084FC')+G.dot(c1)+G.dot(c2);const n=ctCount(v.d,r1,r2);rd.innerHTML=`radii 4 cm and 2.25 cm<br>d = <b>${v.d} cm</b><br>${chip(ctWord(n),true)}<br><small>Try d = 6.25 (touch outside) and d = 1.75 (touch inside).</small>`})};
/* ---------- M7 c11 · circle inside a triangle ---------- */
MV.m7c11={title:'The circle inside a triangle: Area = r × s',steps:[
 {c:'A circle sits inside triangle ABC, touching all three sides. Its centre is I and its radius is r.',d:1.8},
 {c:'The radius to each touching point meets the side at <b>90°</b> — so it is the <b>height</b> of a small triangle.',d:2},
 {c:'Join I to A, B and C. The big triangle splits into <b>3 small triangles</b>, each with height r.',d:2.2},
 {c:'Their areas: ½ × a × r, ½ × b × r, ½ × c × r. Add them: Area = ½ × r × (a + b + c) = <b>r × s</b>, where s = half the perimeter.',d:1.8},
 {c:'Example: sides 13, 14, 15. s = 21. Heron’s formula: Area = √(s(s − a)(s − b)(s − c)) = √(21 × 8 × 7 × 6) = 84. So r = 84 ÷ 21 = <b>4</b>.',d:1.4}],keys:[3,4],
 draw:(k,t,p)=>{const B=[80,270],C=[80+14*20,270],A=[80+5*20,270-12*20];const la=dist(B,C),lb=dist(A,C),lc=dist(A,B),per=la+lb+lc,I=[(la*A[0]+lb*B[0]+lc*C[0])/per,(la*A[1]+lb*B[1]+lc*C[1])/per];
  const ft=(P,Q)=>{const u=unit(sub(Q,P));return add(P,mul(u,dot(sub(I,P),u)))};const D=ft(B,C),E=ft(C,A),F=ft(A,B),r=dist(I,D);
  let s=`<polygon points="${pts([A,B,C])}" fill="none" stroke="${CK.chord}" stroke-width="4" stroke-linejoin="round"/>`+K.circle(I,r,p(0))+G.dot(I)+G.t(add(I,[12,-10]),'I',CK.ink,16)+G.t(add(A,[0,-14]),'A',CK.ink,17)+G.t(add(B,[-14,8]),'B',CK.ink,17)+G.t(add(C,[14,8]),'C',CK.ink,17);
  if(k>=1)[D,E,F].forEach(Q=>{s+=G.seg(I,Q,p(1),CK.rad,3.5)});if(k>=1)s+=G.fade(G.right(D,I,C,11)+G.right(E,I,A,11)+G.right(F,I,B,11)+K.len(I,D,'r',CK.rad,12),p(1));
  if(k>=2){const cols=['#F59E0B','#10B981','#7C3AED'];[[B,C],[C,A],[A,B]].forEach((pq,i)=>s+=G.fade(G.fillp([I,pq[0],pq[1]],cols[i],.22),clamp(p(2)*3-i,0,1)));s+=G.seg(I,A,p(2),'#64748B',2)+G.seg(I,B,p(2),'#64748B',2)+G.seg(I,C,p(2),'#64748B',2)}
  if(k>=3)s+=G.fade(G.tag([360,40],'Area = r × s',CK.ink,'#fff',17),p(3));if(k>=4)s+=G.fade(K.len(B,C,'14',CK.chord,-14)+K.len(C,A,'15',CK.chord,-14)+K.len(A,B,'13',CK.chord,-14)+G.tag([360,80],'r = 84 ÷ 21 = 4',CK.rad),p(4));return s}};
WG.v7_11=h=>{const {svg,rd}=mk(h,{w:460,h:300,controls:rng('a','Side a = BC (cm)',4,14,14,1,' cm')+rng('b','Side b = CA (cm)',4,14,15,1,' cm')+rng('c','Side c = AB (cm)',4,14,13,1,' cm')});
 live(h,v=>{const {a,b,c}=v;if(a+b<=c||a+c<=b||b+c<=a){svg.innerHTML='';rd.innerHTML=chip('These sides can’t make a triangle (two sides must add to more than the third).',false);return}
  const sc=Math.min(240/a,15),x=(a*a+c*c-b*b)/(2*a),y=Math.sqrt(Math.max(0,c*c-x*x)),B=[110,265],C=[110+a*sc,265],A=[110+x*sc,265-y*sc],per=a+b+c,I=[(a*A[0]+b*B[0]+c*C[0])/per,(a*A[1]+b*B[1]+c*C[1])/per];
  const s=per/2,ar=Math.sqrt(s*(s-a)*(s-b)*(s-c)),r=ar/s;svg.innerHTML=`<polygon points="${pts([A,B,C])}" fill="none" stroke="${CK.chord}" stroke-width="4"/>`+K.circle(I,r*sc,1)+G.dot(I)+G.t(add(A,[0,-12]),'A',CK.ink,15)+G.t(add(B,[-12,6]),'B',CK.ink,15)+G.t(add(C,[12,6]),'C',CK.ink,15);
  rd.innerHTML=`s = (${a} + ${b} + ${c}) ÷ 2 = <b>${fmt(s)}</b><br>Area = √(${fmt(s)} × ${fmt(s-a)} × ${fmt(s-b)} × ${fmt(s-c)}) = <b>${r2(ar)} cm²</b><br>r = Area ÷ s = <b>${r2(r)} cm</b>`})};

/* ---------- register the new concepts ---------- */
const addC=(n,cm,viz,key,unpack,lay,chk)=>{CM[n].push(cm);VIZ[n].push(viz);KEY[n].push(key);MODS[n-1].unpack.push(unpack);const i=CM[n].length;LAY['m'+n+'c'+i]=lay;if(chk)CHKAT[n][i-1]=chk};
addC(4,['The common chord of two circles','When two circles cross, their centres and the shared chord form a neat right-angle picture (Level III Q11).'],'v4_7',
 ['Two circles cross at A and B. What does the line of centres do to AB?','It meets AB at 90° and cuts it in half.','Both centres are equally far from A and B.'],
 pf('The line joining the two centres cuts the shared chord exactly in half, at a right angle.','If two circles with centres O, O′ intersect at A and B, then OO′ is the perpendicular bisector of AB.'),
 {say:'The line joining the two centres cuts the shared chord in half at 90°.',life:'Two overlapping rings of a Venn diagram.',spot:'Two crossing circles with both centres marked → join the centres; you get two right triangles with the half-chord.',q:'Level III · Teacher Task · Q11'},'m4c');
addC(7,['A line at 90° to a radius is a tangent','The reverse rule, and why the tangents at the two ends of a diameter are parallel (Level II Q26).'],'v7_7',
 ['A line meets the end of a radius at 90°. What is it? Tangents at the ends of a diameter?','It is a tangent. Tangents at the ends of a diameter are parallel.','90° at the end of a radius = tangent.'],
 pf('If a line meets the end of a radius at a right angle, it only touches the circle — it is a tangent. So the tangents at the two ends of a diameter are parallel.','A line perpendicular to a radius at its end point on the circle is a tangent. Tangents at the end points of a diameter are parallel.'),
 {say:'A line at 90° to a radius, at its end, is a tangent. The tangents at both ends of a diameter are parallel.',life:'Two train rails touching a wheel from above and below.',spot:'A diameter with tangent lines at both ends → those lines are parallel (look for alternate angles).'},'m7c');
addC(7,['Only two tangents can be parallel to a line','A true-or-false favourite from your book’s notes.'],'v7_8',
 ['How many tangents can be parallel to a given line (or secant)?','Exactly two — at the two ends of a diameter.','One on each side.'],
 pf('Slide a line across a circle keeping its direction: it touches the circle only twice, once on each side.','There cannot be more than two tangents parallel to a given secant (there are exactly two).'),
 {say:'Exactly two tangents can be parallel to any given line.',life:'A ruler slid across a coin touches it once on each side.',spot:'A question asking “how many tangents parallel to…” → the answer is 2.'},'m7d');
addC(7,['Circles that touch each other','Two circles touching: the distance between their centres is a sum or a difference of radii (Level II Q7).'],'v7_9',
 ['Two circles touch. How far apart are their centres?','Touching outside: r₁ + r₂. Touching inside: r₁ − r₂. The touching point is on the line of centres.','Outside → add, inside → subtract.'],
 pf('When two circles touch, the touching point is on the line joining the centres. From outside, add the radii; from inside, subtract.','If circles touch externally, OO′ = r₁ + r₂; internally, OO′ = r₁ − r₂ (r₁ > r₂). The point of contact lies on OO′.'),
 {say:'Touching from outside: add the radii. Touching from inside: subtract them.',life:'Two coins side by side; a small coin rolling inside a ring.',spot:'Two circles touching at one point → draw the line of centres through the touching point.',q:'Level II · Student Task · Q7'},'m7e');
addC(7,['Common tangents of two circles','How many lines can touch both circles? 4, 3, 2, 1 or 0 (Level II Q26).'],'v7_10',
 ['How many common tangents do two different circles have?','Apart 4<br>Touching outside 3<br>Crossing 2<br>Touching inside 1<br>One inside the other 0.','Count down 4-3-2-1-0 as they move together.'],
 pf('A common tangent touches both circles. The closer the circles, the fewer such lines: 4, then 3, 2, 1 and 0.','Number of common tangents: d > r₁ + r₂: 4; d = r₁ + r₂: 3; |r₁ − r₂| < d < r₁ + r₂: 2; d = |r₁ − r₂|: 1; d < |r₁ − r₂|: 0.'),
 {say:'Two circles apart share 4 tangents.<br>Touching outside: 3<br>Crossing: 2<br>Touching inside: 1<br>One inside the other: 0',life:'A belt round two pulleys runs along common tangents.',spot:'Two circles with one line touching both → a common tangent. When two circles touch, the tangents to both circles from a point on their common tangent at the touching point are equal.',q:'Level I · Teacher Task · Q13'},'m7f');
addC(7,['The circle inside a triangle: Area = r × s','To find the radius of a circle inside any triangle (Level I Q14).'],'v7_11',
 ['Radius of the circle inside a triangle?','Area = r × s, so r = Area ÷ s (s = half the perimeter). Area by Heron: √(s(s−a)(s−b)(s−c)).','r = Area ÷ s.'],
 pf('Cut the triangle into three slices from the circle’s centre. Each slice has height r. Add them: area = r × half the perimeter.','For a triangle with sides a, b, c and in-radius r: Area = r·s, s = (a + b + c)/2. Heron: Area = √(s(s − a)(s − b)(s − c)).'),
 {say:'Area of the triangle = radius of the inside circle × half the perimeter.',life:'The biggest round table you can fit in a triangular room.',spot:'A circle inside a triangle touching all sides, with side lengths given → find s and the area, then r = Area ÷ s.',q:'Level I · Teacher Task · Q14'},'m7g');
Object.assign(CHK,{
 m4c:{q:'Two circles of radii 5 cm and 5 cm cross; their centres are 8 cm apart. The common chord is',o:['3 cm','6 cm','8 cm','10 cm'],a:1,w:'The line of centres cuts the chord in half at 90°. Each centre is 4 cm from the chord: half-chord = √(5² − 4²) = 3, chord = 6 cm.'},
 m7c:{q:'AB is a diameter. The tangents at A and B are',o:['perpendicular','parallel','equal to AB','meeting at the centre'],a:1,w:'Both tangents are at 90° to AB, so they are parallel.'},
 m7d:{q:'How many tangents can be drawn to a circle parallel to a given secant?',o:['1','2','3','As many as you like'],a:1,w:'Exactly two: one on each side, at the ends of a diameter.'},
 m7e:{q:'Two circles of radii 5 cm and 3 cm touch from outside. The distance between their centres is',o:['2 cm','8 cm','15 cm','4 cm'],a:1,w:'Touching from outside: add the radii, 5 + 3 = 8 cm.'},
 m7f:{q:'Two circles touch each other from outside. The number of common tangents is',o:['1','2','3','4'],a:2,w:'2 outer tangents + 1 at the touching point = 3.'},
 m7g:{q:'A triangle has area 30 cm² and perimeter 30 cm. The radius of the circle inside it is',o:['1 cm','2 cm','3 cm','15 cm'],a:1,w:'s = 15, r = Area ÷ s = 30 ÷ 15 = 2 cm.'}});
Object.assign(EX,{
 e4g:{q:'(Book, Level III) Two circles of radii 13 cm and 15 cm cross; their common chord is 24 cm. Find the distance between their centres.',s:[['Half chord','The line of centres OX cuts AB in half at M: AM = 12.'],['Circle 1','OM² = OA² − AM² = 169 − 144 = 25, so OM = 5.'],['Circle 2','XM² = XA² − AM² = 225 − 144 = 81, so XM = 9.'],['Answer','OX = 5 + 9 = 14 cm (the centres are on opposite sides of AB).']],
  fig:{c:[[80,100,65],[150,100,75]],p:{O:[80,100],X:[150,100],A:[105,40],B:[105,160],M:[105,100]},s:'OX AB OA XA',name:{X:'O′'},ra:'AMX',len:[['OA','13',10],['XA','15',-10]]}},
 e7h:{q:'(Book, Level II) Two circles with centres A and B touch from outside. PM = 15 is a tangent to circle A with PA = 17, and QN = 12 is a tangent to circle B with BQ = 13. Find AB.',s:[['Circle A','Radius AM = √(17² − 15²) = 8 (tangent ⟂ radius).'],['Circle B','Radius BN = √(13² − 12²) = 5.'],['Touching','Touching from outside: AB = 8 + 5 = 13 cm.']],
  fig:{w:250,h:170,c:[[80,85,32],[132,85,20]],p:{A:[80,85],B:[132,85],C:[112,85],P:[12,85],Q:[184,85],M:{t:['P',0,-1]},N:{t:['Q',1,1]}},s:'PQ PM QN',d:'AM BN',lab:{P:[0,-11],Q:[0,-11]}}},
 e7i:{q:'(Book, Level I) △ABC is drawn round a circle touching at P, Q, R. AP = 4, BP = 6, AC = 12. Find the radius.',s:[['Tangents','AR = AP = 4, so CR = 8 = CQ; BQ = BP = 6.'],['Sides','AB = 10, BC = 14, CA = 12; s = 18.'],['Heron','Area = √(18 × 8 × 4 × 6) = √3456 = 24√6.'],['Answer','r = Area ÷ s = 24√6 ÷ 18 = 4√6/3 cm.']],
  fig:{c:[{pc:'I',pr:'Q'}],p:{B:[30,172],C:[198,172],A:[95.1,51],I:{inc:'ABC'},P:{f:['I','AB']},Q:{f:['I','BC']},R:{f:['I','AC']}},s:'ABCA IQ IP IR',ra:'IQC'}},
 e7j:{q:'AB is a diameter. The tangents at A and B are drawn. A line cuts the tangent at A at X and the tangent at B at Y, with ∠AXY = 65°. Find ∠XYB.',look:'Spot it: tangents at the two ends of a diameter.',s:[['Rule','The tangents at A and B are both at 90° to AB, so they are parallel.'],['Parallel lines','XY crosses the two parallel tangents: ∠AXY and ∠XYB are on the same side, so they add to 180°.'],['Answer','∠XYB = 180° − 65° = 115°.']]}});
EX.e7j.fig={c:[[120,95,60]],p:{O:[120,95],A:'0@180',B:'0@0',P:[60,10],Q:[60,180],R:[180,10],S:[180,180],X:[60,52],Y:[180,108]},s:'AB PQ RS XY',pa:'PQ RS',ra:'BAP ABR',hide:'PQRS',a:[['AXY','65°',20],['XYB','?',20]]};
MODS[3].ex.push('e4g');MODS[6].ex.push('e7h','e7i','e7j');
MODS[3].cov.push('Common chord: line of centres is its perpendicular bisector');
MODS[6].cov.push('Converse: ⟂ to radius at its end ⇒ tangent; tangents at ends of a diameter are parallel','At most two tangents parallel to a secant','Touching circles: d = r₁ ± r₂','Common tangents: 4/3/2/1/0','In-radius: Area = r·s (Heron)');
MODS[3].t.push('Forgetting that the two centres may be on opposite sides of the common chord (add the distances).');
MODS[6].t.push('Adding the radii when the circles touch from INSIDE (subtract!).','Counting 4 common tangents for touching circles (it is 3).');
}
/* ===================== Tools you’ll need ===================== */
{
const tri=(P,col=CK.chord,f=0)=>`<polygon points="${pts(P)}" fill="${col}" fill-opacity="${f}" stroke="${col}" stroke-width="4" stroke-linejoin="round"/>`;
const lab=(P,n,c)=>P.map((q,i)=>G.t(add(q,mul(unit(sub(q,c)),18)),n[i],CK.ink,17)).join('');
MV.tool1={title:'Pythagoras',steps:[
 {c:'A triangle with a <b>right angle</b> (90°). The side opposite the right angle is the longest: the <b>hypotenuse</b>.',d:1.6},
 {c:'Build a square on each side: 3 × 3 = 9, 4 × 4 = 16, 5 × 5 = 25.',d:2.6},
 {c:'9 + 16 = 25! The two small squares together equal the big one.',d:1.6},
 {c:'<b>(hypotenuse)² = (side)² + (side)²</b>. In circles you use it with a radius as the hypotenuse — for chords and tangents.',d:1}],keys:[3],
 draw:(k,t,p)=>{const u=27,B=[150,178],C=[150+4*u,178],A=[150,178-3*u];let s=tri([A,B,C])+G.right(B,A,C,12)+lab([A,B,C],'ABC',[200,200])+K.len(A,B,'3',CK.ink,-14)+K.len(B,C,'4',CK.ink,14)+K.len(C,A,'5',CK.ang,-14);
  if(k>=1){const sq=(P,Q,col,n)=>{const v=sub(Q,P),nn=[v[1],-v[0]];const R=add(Q,nn),S2=add(P,nn);return G.fade(G.shape([P,Q,R,S2],1,col,col,2,.25)+G.t(mul(add(add(P,Q),add(R,S2)),.25),n,col,18),1)};s+=G.fade(sq(B,A,'#10B981','9')+sq(C,B,'#7C3AED','16')+sq(A,C,'#F59E0B','25'),p(1))}
  if(k>=2)s+=G.pop(G.tag([380,40],'9 + 16 = 25',CK.ink),p(2),[380,40]);return s}};
MV.tool2={title:'Angles of a triangle',steps:[
 {c:'The three angles of any triangle add up to <b>180°</b> (a straight line).',d:1.8},
 {c:'Stretch one side past C. The angle outside is the <b>exterior angle</b>.',d:1.6},
 {c:'The exterior angle = the <b>two far inside angles added together</b>: 50° + 70° = 120°.',d:1.6},
 {c:'Also: angles on a straight line add to 180°, and vertically opposite angles are equal.',d:1}],keys:[0,2],
 draw:(k,t,p)=>{const B=[110,240],C=[300,240],A=[110+190*Math.tan(rad(20))/(Math.tan(rad(20))+Math.tan(rad(20)))*0+175*0.55,240-140];const A2=lineInter(B,[Math.cos(rad(-50)),Math.sin(rad(-50))],C,[Math.cos(rad(180+60)),Math.sin(rad(180+60))])||A;
  const D=[400,240];let s=tri([A2,B,C])+lab([A2,B,C],'ABC',[200,200])+K.ang(B,C,A2,'50°',1,30)+K.ang(A2,B,C,'70°',1,28,'#7C3AED')+K.ang(C,A2,B,'60°',1,30,'#10B981');
  if(k==0)s+=G.fade(G.tag([380,60],'50 + 70 + 60 = 180',CK.ink),p(0));
  if(k>=1)s+=G.seg(C,D,p(1),CK.chord,4)+K.ang(C,D,A2,k>=2?'120°':'',p(1),34,'#F59E0B');
  if(k>=2)s+=G.pop(G.tag([380,60],'exterior 120° = 50° + 70°',CK.ink),p(2),[380,60]);return s}};
MV.tool3={title:'Isosceles triangles',steps:[
 {c:'An <b>isosceles</b> triangle has two equal sides (marked with dashes).',d:1.4},
 {c:'Fold it down the middle: the two halves match. So the two <b>base angles</b> (opposite the equal sides) are <b>equal</b>.',d:2.6},
 {c:'Example: the top angle is 40°. The base angles share 140°, so each is <b>70°</b>.',d:1.6},
 {c:'In circles: <b>two radii</b> always make an isosceles triangle!',d:1}],keys:[1,3],
 draw:(k,t,p)=>{const A=[240,60],B=[160,260],C=[320,260];let s=tri([A,B,C])+lab([A,B,C],'ABC',[240,200])+G.tick(A,B,1,CK.ang)+G.tick(A,C,1,CK.ang);
  if(k==1){const f=Math.sin(PI*ease(t));s+=`<polygon points="${pts([A,[240,260],[lerp(160,320,f*.98),260]])}" fill="#4F46E5" fill-opacity=".25"/>`}
  if(k>=1)s+=G.dash(A,[240,260],p(1))+K.ang(B,C,A,k>=2?'70°':'',p(1),30)+K.ang(C,A,B,k>=2?'70°':'',p(1),30);if(k>=2)s+=K.ang(A,B,C,'40°',p(2),34,'#7C3AED');
  if(k>=3)s+=G.fade(K.circle(A,dist(A,B),1,'#C4B5FD',2,90,'stroke-dasharray="5 6"')+G.tag([400,60],'radius = radius',CK.rad),p(3));return s}};
MV.tool4={title:'The mid-point theorem',steps:[
 {c:'Triangle ABC. Mark D, the <b>middle</b> of AB, and E, the middle of AC.',d:1.6},
 {c:'Join D to E.',d:1.4},
 {c:'DE is <b>parallel</b> to BC (it never meets it)…',d:1.6},
 {c:'…and DE is exactly <b>half</b> of BC. Slide two copies of DE along BC: they fit exactly.',d:2.6},
 {c:'<b>Line joining the mid-points of two sides ∥ third side, and = half of it.</b> In circles: O is the middle of a diameter — use it with a chord’s midpoint!',d:1}],keys:[4],
 draw:(k,t,p)=>{const A=[200,50],B=[100,260],C=[380,260],D=mid(A,B),E=mid(A,C);let s=tri([A,B,C])+lab([A,B,C],'ABC',[230,190]);
  s+=G.fade(G.dot(D,CK.ang,6)+G.dot(E,CK.ang,6)+G.t(add(D,[-16,0]),'D',CK.ang,16)+G.t(add(E,[16,0]),'E',CK.ang,16)+G.tick(A,D,1,CK.ang)+G.tick(D,B,1,CK.ang)+G.tick(A,E,2,CK.ang)+G.tick(E,C,2,CK.ang),p(0));
  if(k>=1)s+=G.seg(D,E,p(1),CK.rad,5);if(k>=2)s+=G.fade(G.par(D,E,1,CK.ang)+G.par(B,C,1,CK.ang),p(2));
  if(k>=3){const L=dist(D,E),u=ease(k==3?t:1);s+=G.seg([100,282],[100+L*u,282],1,CK.rad,6)+G.seg([100+L,282],[100+L+L*u,282],1,'#7C3AED',6)+G.fade(G.t([240,302],'DE + DE = BC',CK.ink,15),u)}return s}};
MV.tool5={title:'Similar triangles',steps:[
 {c:'Two triangles with the <b>same angles</b> have the same shape — one is just a zoomed copy. They are <b>similar</b>.',d:2},
 {c:'Watch the small one grow into the big one…',d:2.6},
 {c:'Every side grows by the <b>same number</b> (here × 2): 3 → 6, 4 → 8, 5 → 10.',d:1.6},
 {c:'So matching sides are in the same ratio: AB/PQ = BC/QR = CA/RP. Always match sides that face <b>equal angles</b>!',d:1}],keys:[3],
 draw:(k,t,p)=>{const s0=18,b=[60,270],sm=[[0,0],[4,0],[0,-3]],f=k==1?1+ease(t):k>=2?2:1;const P1=sm.map(q=>add(b,mul(q,s0)));const P2=sm.map(q=>add([230,270],mul(q,s0*f)));
  let s=tri(P1,CK.chord,.1)+lab(P1,'BCA',add(b,[30,-20]))+tri(P2,'#7C3AED',.1)+lab(P2,'QRP',add([230,270],[30*f,-20*f]))+G.right(P1[0],P1[1],P1[2],10)+G.right(P2[0],P2[1],P2[2],10);
  if(k>=2)s+=G.fade(K.len(P1[0],P1[1],'4',CK.chord,14)+K.len(P1[0],P1[2],'3',CK.chord,-14)+K.len(P2[0],P2[1],'8','#7C3AED',14)+K.len(P2[0],P2[2],'6','#7C3AED',-14)+G.tag([360,40],'× 2 everywhere',CK.ink),p(2));return s}};
MV.tool6={title:'Congruent triangles',steps:[
 {c:'Two triangles are <b>congruent</b> when one fits exactly on top of the other: every side and every angle matches.',d:1.8},
 {c:'<b>SSS</b>: all three pairs of sides are equal.',d:1.6},
 {c:'<b>SAS</b>: two pairs of sides, and the angle <b>between</b> them, are equal.',d:1.6},
 {c:'<b>ASA</b>: two pairs of angles, and the side <b>between</b> them, are equal.',d:1.6},
 {c:'<b>RHS</b>: a right angle, the hypotenuse and one more side are equal. In circles, two radii are often the two hypotenuses.',d:2},
 {c:'Any one of these is enough. Then <b>every</b> matching part is equal. That is how we prove the chord and tangent properties.',d:1.6}],keys:[4],
 draw:(k,t,p)=>{const A=[60,110],B=[60,270],C=[220,270],P=[270,110],Q=[270,270],R=[430,270];
  let s=tri([A,B,C],CK.chord,.08)+lab([A,B,C],'ABC',[110,220])+tri([P,Q,R],CK.rad,.08)+lab([P,Q,R],'PQR',[320,220])+G.right(B,A,C,13)+G.right(Q,P,R,13);
  const tk=(n,a,b,c,d)=>G.tick(a,b,n,CK.ang)+G.tick(c,d,n,CK.ang);
  if(k==1||k==5)s+=G.fade(tk(1,A,B,P,Q)+tk(2,B,C,Q,R)+tk(3,C,A,R,P),k==1?p(1):1);
  if(k==2)s+=G.fade(tk(1,A,B,P,Q)+tk(2,B,C,Q,R)+G.arc(B,A,C,1,30)+G.arc(Q,P,R,1,30),p(2));
  if(k==3)s+=G.fade(G.arc(B,A,C,1,30)+G.arc(Q,P,R,1,30)+G.arc(C,A,B,1,34)+G.arc(R,P,Q,1,34)+tk(2,B,C,Q,R),p(3));
  if(k==4)s+=G.fade(tk(3,C,A,R,P)+tk(1,A,B,P,Q)+G.tag([240,40],'right angle + hypotenuse + side',CK.ink),p(4));
  if(k==5)s+=G.fade(G.tag([240,40],'every matching part is equal',CK.ink),p(5));return s}};
const TOOLS=[
 {k:'tool1',t:'Pythagoras',say:'In a right triangle, (longest side)² = (side)² + (side)².',rule:'hyp² = a² + b²',trick:'3-4-5: 9 + 16 = 25.',where:'Chord distances, tangent lengths (Modules 4 and 7).',chk:{q:'A right triangle has legs 6 and 8. The hypotenuse is',o:['10','12','14','48'],a:0,w:'√(36 + 64) = √100 = 10.'}},
 {k:'tool2',t:'Angles of a triangle and the exterior angle',say:'Inside angles add to 180°; an outside angle = the two far inside angles added.',rule:'∠A + ∠B + ∠C = 180°; exterior = sum of the two opposite interior angles',trick:'Straight line = 180°.',where:'Almost every angle question.',chk:{q:'Two angles of a triangle are 50° and 70°. The exterior angle at the third corner is',o:['60°','120°','180°','110°'],a:1,w:'50° + 70° = 120°.'}},
 {k:'tool3',t:'Isosceles triangles',say:'Two equal sides ↔ two equal angles opposite them.',rule:'AB = AC ⇔ ∠B = ∠C',trick:'Two radii make one!',where:'Every triangle with two radii (Modules 4–7).',chk:{q:'OA = OB are radii and ∠AOB = 100°. Then ∠OAB =',o:['100°','80°','50°','40°'],a:3,w:'(180° − 100°) ÷ 2 = 40°.'}},
 {k:'tool4',t:'The mid-point theorem',say:'Join the middles of two sides: the line is parallel to the third side and half as long.',rule:'D, E mid-points of AB, AC ⇒ DE ∥ BC and DE = ½BC',trick:'Middle + middle = half and parallel.',where:'Level II Student Q9, Level III Student Q15 and Q19.',chk:{q:'D, E are the mid-points of AB and AC, and BC = 14 cm. DE =',o:['28 cm','14 cm','7 cm','3.5 cm'],a:2,w:'Half of 14 = 7 cm.'}},
 {k:'tool6',t:'Congruent triangles',novid:1,say:'Two triangles are congruent when every side and every angle matches. One of SSS, SAS, ASA or RHS is enough to prove it.',rule:'SSS<br>SAS<br>ASA<br>RHS<br>Any one of these ⇒ the triangles are congruent.',trick:'In a circle, two radii and a shared side often give SSS or RHS.',where:'The proofs in Modules 4 and 7: the perpendicular bisects the chord, and the two tangents are equal.',chk:{q:'OA = OB are radii, OM ⟂ AB, and OM is shared. Triangles OMA and OMB are congruent by',o:['SSS','SAS','ASA','RHS'],a:3,w:'A right angle at M, the hypotenuses OA = OB (radii), and the shared side OM: RHS.'}},
 {k:'tool5',t:'Similar triangles',say:'Same angles → same shape, and the sides grow by the same number.',rule:'Equal angles ⇒ AB/PQ = BC/QR = CA/RP',trick:'Match the sides facing equal angles.',where:'Level II Teacher Q14 (angle bisector), crossing-chords rule.',chk:{q:'Two triangles are similar; sides 3, 4, 5 and 6, 8, x. Then x =',o:['7','9','10','12'],a:2,w:'Each side doubles: x = 10.'}}];
globalThis.TOOLS=TOOLS;
TOOLS.forEach(x=>{CHK[x.k]=x.chk});
WG.tools=h=>{h.innerHTML=TOOLS.map((x,i)=>`<section class="tool" id="${x.k}"><h3 class="sec">${i+1}. ${x.t}</h3><div class="simple1"><div class="s1-k">💡 In one sentence</div><div class="s1-t">${x.say}</div><div class="s1-l">📍 Used in: ${x.where}</div></div>
 <div class="stagehost"><div data-w="movie" data-mv="${x.k}"></div></div>${x.novid?'':vid(x.vid||'videos/'+x.k+'.mp4','Video: '+x.t,x.say)}
 ${say('rem','⭐ Remember this!',`<p class="rem-k">${x.rule}</p><p class="rem-t"><b>Memory trick:</b> ${x.trick}</p>`)}<div data-chk="${x.k}"></div></section>`).join('');mountAll(h)};
}
