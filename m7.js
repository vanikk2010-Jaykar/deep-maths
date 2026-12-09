'use strict';
/* ================= MODULE 7 · Tangents ================= */
{
const O=[250,165],R=95,SC=18;
const tanPts=(P,c,r)=>{const d=dist(P,c),al=Math.acos(r/d),b=Math.atan2(c[1]-P[1],c[0]-P[0])+PI;return[[c[0]+r*Math.cos(b+al),c[1]+r*Math.sin(b+al)],[c[0]+r*Math.cos(b-al),c[1]+r*Math.sin(b-al)]]};
MV.m7c1={title:'From secant to tangent: tangent ⟂ radius',steps:[
 {c:'A secant through T cuts the circle at T and at a second point Q.',d:1.6},
 {c:'Turn the line about T. Q slides closer and closer to T…',d:4},
 {c:'…until Q <b>meets</b> T. Now the line touches the circle at just one point: it is the <b>tangent</b> at T.',d:1.6},
 {c:'Join OT. The tangent makes exactly <b>90°</b> with the radius OT. There is only <b>one</b> tangent at each point.',d:1.6},
 {c:'<b>The tangent at any point is perpendicular to the radius through the point of contact.</b>',d:1}],keys:[3,4],
 draw:(k,t,p)=>{const T=on(O,R,270);let qa=k==0?200:k==1?200+68*ease(t):270;if(k>=2)qa=270;const Q=on(O,R,qa);let s=K.circle(O,R,1)+K.cen(O);
  const dir=Math.abs(qa-270)<0.5?[1,0]:unit(sub(Q,T));s+=G.seg(sub(T,mul(dir,180)),add(T,mul(dir,180)),1,k>=2?CK.tan:CK.chord,4.5);s+=K.pt(T,CK.ang,6)+G.t(add(T,[0,26]),'T',CK.ink,17);
  if(k<2)s+=K.pt(Q,CK.arc,6)+K.lab(Q,O,'Q',18,CK.arc);if(k>=3)s+=G.seg(O,T,p(3),CK.rad,5)+G.fade(G.right(T,O,add(T,[60,0]),15)+G.t(add(T,[30,-24]),'90°',CK.ang,16),p(3));
  if(k==4)s+=G.pop(G.tag([250,26],'tangent ⟂ radius',CK.tan),p(4),[250,26]);return s}};
MV.m7c2={title:'How long is a tangent?',steps:[
 {c:'P is outside the circle. PT is the tangent from P, touching at T.',d:1.6},
 {c:'Join OT and OP. Since OT ⟂ PT, triangle OTP has a <b>right angle at T</b>.',d:1.8},
 {c:'Pythagoras: OP² = OT² + PT², so <b>PT² = OP² − r²</b>.',d:1.4},
 {c:'Example: OP = 13, r = 5. PT² = 169 − 25 = 144, so PT = <b>12</b>.',d:1.4}],keys:[2,3],
 draw:(k,t,p)=>{const P=[60,200],[T]=tanPts(P,O,R);let s=K.circle(O,R,1)+K.cen(O)+K.pt(P)+G.t(add(P,[-16,0]),'P',CK.ink,17)+G.seg(P,T,p(0),CK.tan,5)+G.fade(K.lab(T,O,'T'),p(0));
  if(k>=1)s+=G.seg(O,T,p(1),CK.rad,4)+G.dash(O,P,p(1),CK.mute)+G.fade(G.right(T,O,P,13)+G.fillp([O,T,P],'#F59E0B',.2),p(1));
  if(k>=2)s+=G.pop(G.tag([250,26],'PT² = OP² − r²',CK.ink,'#fff',18),p(2),[250,26]);if(k>=3)s+=G.fade(K.len(O,T,'5',CK.rad,-14)+K.len(P,O,'13',CK.mute,14)+K.len(P,T,'12',CK.tan,-14),p(3));return s}};
MV.m7c3={title:'Two tangents from a point are equal',steps:[
 {c:'From an outside point P you can draw exactly <b>two</b> tangents, PA and PB.',d:2},
 {c:'Join OA, OB and OP. Both triangles OAP and OBP have a right angle, the same hypotenuse OP, and OA = OB.',d:2.2},
 {c:'Fold along OP: the two triangles match exactly. So <b>PA = PB</b>.',d:2.8},
 {c:'Also: OP cuts ∠APB in half, and ∠APB + ∠AOB = 180° (the quadrilateral has two right angles).',d:1.6}],keys:[2,3],
 draw:(k,t,p)=>{const P=[60,165],[A,B]=tanPts(P,O,R);let s=K.circle(O,R,1)+K.cen(O)+K.pt(P)+G.t(add(P,[-16,0]),'P',CK.ink,17)+G.seg(P,A,p(0),CK.tan,5)+G.seg(P,B,p(0),CK.tan,5)+G.fade(K.lab(A,O,'A')+K.lab(B,O,'B'),p(0));
  if(k>=1)s+=G.seg(O,A,p(1),CK.rad,4)+G.seg(O,B,p(1),CK.rad,4)+G.dash(O,P,p(1),CK.mute)+G.fade(G.right(A,O,P,12)+G.right(B,O,P,12),p(1));
  if(k==2){const f=Math.sin(PI*ease(t));s+=`<polygon points="${pts([O,L2(A,B,f*.98),P])}" fill="#0EA5E9" fill-opacity=".3" stroke="#0EA5E9" stroke-width="2"/>`}
  if(k>=2)s+=G.fade(G.tick(P,A,2,CK.ang)+G.tick(P,B,2,CK.ang)+G.tag([250,26],'PA = PB',CK.tan),k==2?p(2):1);
  if(k>=3)s+=K.ang(P,A,O,'',p(3),40)+K.ang(P,O,B,'',p(3),46)+G.fade(G.tag([250,300],'∠APB + ∠AOB = 180°',CK.ink),p(3));return s}};
MV.m7c4={title:'Circles inside polygons (tangential quadrilaterals)',steps:[
 {c:'A circle touches all four sides of ABCD at P, Q, R, S.',d:1.6},
 {c:'From each corner, the two tangents are equal: colour them in pairs.',d:2.6},
 {c:'AB + CD uses one piece of each colour… and so does AD + BC!',d:2},
 {c:'So <b>AB + CD = AD + BC</b>: opposite sides of a quadrilateral drawn round a circle have equal sums.',d:1.2}],keys:[3],
 draw:(k,t,p)=>{const r=85,c=[240,165],ta=[262,352,100,190].map(a=>on(c,r,a)),tt=(a1,a2)=>{const R2=r/Math.cos(rad((a2-a1)/2)),m=(a1+a2)/2;return on(c,R2,m)};const A=tt(190,262),B=tt(262,352),Cc=tt(352,460),D=tt(100,190);
  let s=K.circle(c,r,1)+`<polygon points="${pts([A,B,Cc,D])}" fill="none" stroke="#94A3B8" stroke-width="3"/>`+'ABCD'.split('').map((n,i)=>G.t(add([A,B,Cc,D][i],mul(unit(sub([A,B,Cc,D][i],c)),18)),n,CK.ink,17)).join('')+'PQRS'.split('').map((n,i)=>K.pt(ta[i],CK.ink,4)+G.t(add(ta[i],mul(unit(sub(ta[i],c)),-15)),n,CK.mute,14)).join('');
  const cols=['#F4634E','#10B981','#F59E0B','#7C3AED'],V=[A,B,Cc,D],pr=[[3,0],[0,1],[1,2],[2,3]];
  if(k>=1)V.forEach((v,i)=>{const [i1,i2]=pr[i];s+=G.seg(v,ta[i1],clamp(p(1)*4-i,0,1),cols[i],7)+G.seg(v,ta[i2],clamp(p(1)*4-i,0,1),cols[i],7)});
  if(k>=2)s+=G.fade(G.tag([110,30],'AB + CD',CK.ink)+G.tag([380,30],'AD + BC',CK.ink),p(2));if(k>=3)s+=G.pop(G.tag([240,305],'AB + CD = AD + BC',CK.ang),p(3),[240,305]);return s}};
MV.m7c5={title:'The alternate segment theorem',steps:[
 {c:'Tangent at A, and a chord AB. They make an angle (orange) between them.',d:1.8},
 {c:'Pick a point C in the <b>other</b> segment (the alternate segment) and draw ∠ACB.',d:1.8},
 {c:'They are <b>equal</b>! Slide C — it never changes, and it always matches the tangent–chord angle.',d:5,loop:true},
 {c:'<b>Angle between tangent and chord = angle in the alternate segment.</b>',d:1}],keys:[2,3],
 draw:(k,t,p,T)=>{const A=on(O,R,270),B=on(O,R,20),ca=k==2?140+25*Math.sin(T*1.3):140,Cc=on(O,R,ca),Tq=[A[0]+190,A[1]],Pq=[A[0]-190,A[1]];let s=K.circle(O,R,1)+G.seg(Pq,Tq,1,CK.tan,4.5)+G.seg(A,B,1,CK.chord,5)+K.lab(A,O,'A')+K.lab(B,O,'B')+G.t(add(Tq,[0,-14]),'T',CK.ink,16);
  s+=K.ang(A,B,Tq,dg(ang3(A,B,Tq)),p(0),36,CK.arc);if(k>=1)s+=G.seg(Cc,A,p(1),'#7C3AED',4)+G.seg(Cc,B,p(1),'#7C3AED',4)+G.fade(K.lab(Cc,O,'C')+K.ang(Cc,A,B,dg(ang3(Cc,A,B)),1,32,'#7C3AED')+K.segment(O,R,20,250,'#7C3AED',.06),p(1));
  if(k==3)s+=G.pop(G.tag([250,26],'∠BAT = ∠ACB',CK.ink),p(3),[250,26]);return s}};
MV.m7c6={title:'Tangent and secant from one point',steps:[
 {c:'From P, a secant cuts the circle at A and B, and a tangent touches at T.',d:1.8},
 {c:'Measure PA, PB and PT.',d:1.6},
 {c:'PA × PB always equals <b>PT²</b>. Turn the secant and check!',d:4.4,loop:true},
 {c:'<b>PT² = PA × PB</b> (it is the crossing-chords rule when one chord shrinks to a single point).',d:1}],keys:[3],
 draw:(k,t,p,T)=>{const P=[50,240],tw=k==2?Math.sin(T*1.1)*8:0;const dir=unit([Math.cos(rad(18+tw)),-Math.sin(rad(18+tw))]);const f=sub(P,O),B0=dot(f,dir),C0=dot(f,f)-R*R,disc=Math.sqrt(Math.max(0,B0*B0-C0)),A=add(P,mul(dir,-B0-disc)),B=add(P,mul(dir,-B0+disc));const [Tt]=tanPts(P,O,R);
  let s=K.circle(O,R,1)+K.cen(O,.5)+G.seg(P,B,p(0),CK.chord,4.5)+G.seg(P,Tt,p(0),CK.tan,4.5)+K.pt(P)+G.t(add(P,[-14,8]),'P',CK.ink,17)+G.fade(K.lab(A,O,'A')+K.lab(B,O,'B')+K.lab(Tt,O,'T'),p(0));
  if(k>=1){const pa=dist(P,A)/SC,pb=dist(P,B)/SC,pt=dist(P,Tt)/SC;s+=G.fade(G.tag([120,30],`PA × PB = ${pa.toFixed(1)} × ${pb.toFixed(1)} = ${(pa*pb).toFixed(1)}`,CK.chord)+G.tag([380,30],`PT² = ${pt.toFixed(1)}² = ${(pt*pt).toFixed(1)}`,CK.tan),p(1))}
  if(k==3)s+=G.pop(G.tag([250,300],'PT² = PA × PB',CK.ang),p(3),[250,300]);return s}};
/* ---------- Try-it widgets ---------- */
WG.v7_1=h=>{const {svg,rd}=mk(h,{w:440,h:300,controls:rng('tilt','Turn the line about T',-60,60,25,1,'°')});const c=[220,140],r=95,Tp=on(c,r,270);
 live(h,v=>{const dir=[Math.cos(rad(v.tilt)),-Math.sin(rad(v.tilt))];let s=K.circle(c,r,1)+K.cen(c)+G.seg(c,Tp,1,CK.rad,4)+G.seg(sub(Tp,mul(dir,200)),add(Tp,mul(dir,200)),1,Math.abs(v.tilt)<0.5?CK.tan:CK.chord,4)+K.pt(Tp,CK.ang,6)+G.t(add(Tp,[0,22]),'T',CK.ink,16);
  let n=1;if(Math.abs(v.tilt)>=0.5){const f=sub(Tp,c),B0=dot(f,dir),C0=dot(f,f)-r*r,q=add(Tp,mul(dir,-2*B0));s+=K.pt(q,CK.arc,6);n=2}svg.innerHTML=s+K.ang(Tp,c,add(Tp,dir),'',1,22);
  rd.innerHTML=`angle between OT and the line: <b>${dg(90-v.tilt)}</b><br>${n==1?chip('exactly 90° → it touches at one point: TANGENT',true):chip('not 90° → it cuts again: secant (2 points)',undefined)}`})};
WG.v7_2=h=>circLab(h,{r:90,c:[270,150],pts:{P:{p:[70,220],free:true,col:CK.ang}},fix:(n,p,P,g)=>{const d=dist(p,g.c);return d<g.R+12?add(g.c,mul(unit(sub(p,g.c)),g.R+12)):p},
 draw:(P,v,g)=>{const [Tt]=tanPts(P.P,g.c,g.R);return K.circle(g.c,g.R,1)+K.cen(g.c)+G.seg(P.P,Tt,1,CK.tan,5)+G.seg(g.c,Tt,1,CK.rad,4)+G.dash(g.c,P.P,1)+G.right(Tt,g.c,P.P,12)+K.lab(Tt,g.c,'T')+G.t(add(P.P,[-14,12]),'P',CK.ink,16)},
 read:(P,v,g)=>{const op=dist(P.P,g.c)/SC,r=g.R/SC,pt=Math.sqrt(op*op-r*r);return`r = ${r.toFixed(1)} cm<br>OP = <b>${op.toFixed(1)} cm</b><br>PT = √(OP² − r²) = √(${(op*op).toFixed(1)} − ${(r*r).toFixed(1)}) = <b>${pt.toFixed(1)} cm</b>`}});
WG.v7_3=h=>circLab(h,{r:90,c:[280,150],pts:{P:{p:[70,150],free:true,col:CK.ang}},fix:(n,p,P,g)=>{const d=dist(p,g.c);return d<g.R+12?add(g.c,mul(unit(sub(p,g.c)),g.R+12)):p},
 draw:(P,v,g)=>{const [A,B]=tanPts(P.P,g.c,g.R);return K.circle(g.c,g.R,1)+K.cen(g.c)+G.seg(P.P,A,1,CK.tan,5)+G.seg(P.P,B,1,CK.tan,5)+G.seg(g.c,A,1,CK.rad,3)+G.seg(g.c,B,1,CK.rad,3)+G.dash(g.c,P.P,1)+K.ang(P.P,A,B,'',1,30)+K.ang(g.c,A,B,'',1,22,'#7C3AED')+K.lab(A,g.c,'A')+K.lab(B,g.c,'B')+G.t(add(P.P,[-14,12]),'P',CK.ink,16)},
 read:(P,v,g)=>{const [A,B]=tanPts(P.P,g.c,g.R),a=ang3(P.P,A,B),o=ang3(g.c,A,B);return`PA = <b>${(dist(P.P,A)/SC).toFixed(1)} cm</b>, PB = <b>${(dist(P.P,B)/SC).toFixed(1)} cm</b> ${chip('equal',true)}<br>∠APB + ∠AOB = ${dg(a)} + ${dg(o)} = <b>${dg(a+o)}</b>`}});
WG.v7_4=h=>{const {svg,rd}=mk(h,{w:440,h:310,controls:rng('a','Corner A',170,215,190,1,'°')+rng('b','Corner B',245,290,262,1,'°')+rng('c','Corner C',335,380,352,1,'°')+rng('d','Corner D',80,125,100,1,'°')});const c=[220,155],r=80;
 live(h,v=>{const ta=[v.b,v.c,v.d+360,v.a+360],tt=(a1,a2)=>on(c,r/Math.cos(rad((a2-a1)/2)),(a1+a2)/2);const A=tt(v.a,v.b),B=tt(v.b,v.c),Cc=tt(v.c,v.d+360),D=tt(v.d,v.a);const Q=[A,B,Cc,D];
  svg.innerHTML=K.circle(c,r,1)+`<polygon points="${pts(Q)}" fill="#4F46E5" fill-opacity=".06" stroke="#4F46E5" stroke-width="4"/>`+'ABCD'.split('').map((n,i)=>G.t(add(Q[i],mul(unit(sub(Q[i],c)),16)),n,CK.ink,16)).join('');
  const L=(x,y)=>dist(x,y)/SC;rd.innerHTML=`AB + CD = ${L(A,B).toFixed(1)} + ${L(Cc,D).toFixed(1)} = <b>${(L(A,B)+L(Cc,D)).toFixed(1)} cm</b><br>AD + BC = ${L(A,D).toFixed(1)} + ${L(B,Cc).toFixed(1)} = <b>${(L(A,D)+L(B,Cc)).toFixed(1)} cm</b> ${chip('always equal',true)}<br><small>The sliders move where each side touches the circle.</small>`})};
WG.v7_5=h=>circLab(h,{r:95,c:[230,140],pts:{B:{a:30},C:{a:140,col:'#7C3AED'}},draw:(P,v,g)=>{const A=on(g.c,g.R,270),Tq=[A[0]+180,A[1]],Pq=[A[0]-180,A[1]];return K.circle(g.c,g.R,1)+G.seg(Pq,Tq,1,CK.tan,4.5)+G.seg(A,P.B,1,CK.chord,5)+G.seg(P.C,A,1,'#7C3AED',4)+G.seg(P.C,P.B,1,'#7C3AED',4)+K.ang(A,P.B,Tq,'',1,34,CK.arc)+K.ang(P.C,A,P.B,'',1,30,'#7C3AED')+K.lab(A,g.c,'A')+K.lab(P.B,g.c,'B')+K.lab(P.C,g.c,'C')+G.t(add(Tq,[-10,-14]),'T',CK.ink,15)},
 read:(P,v,g)=>{const A=on(g.c,g.R,270),Tq=[A[0]+180,A[1]],t1=ang3(A,P.B,Tq),t2=ang3(P.C,A,P.B);return`tangent–chord ∠BAT = <b>${dg(t1)}</b><br>∠ACB = <b>${dg(t2)}</b> ${Math.abs(t1-t2)<0.6?chip('equal ✓',true):chip('C is in the wrong segment — move it to the other side of AB',false)}`}});
WG.v7_6=h=>circLab(h,{r:90,c:[280,150],pts:{P:{p:[60,230],free:true,col:CK.ang},X:{a:150,col:CK.chord}},fix:(n,p,P,g)=>{if(n=='X')return on(g.c,g.R,angOf(g.c,p));const d=dist(p,g.c);return d<g.R+12?add(g.c,mul(unit(sub(p,g.c)),g.R+12)):p},
 draw:(P,v,g)=>{const dir=unit(sub(P.X,P.P)),f=sub(P.P,g.c),B0=dot(f,dir),C0=dot(f,f)-g.R*g.R,disc=Math.sqrt(Math.max(0,B0*B0-C0)),A=add(P.P,mul(dir,-B0-disc)),B=add(P.P,mul(dir,-B0+disc)),[Tt]=tanPts(P.P,g.c,g.R);
  return K.circle(g.c,g.R,1)+G.seg(P.P,B,1,CK.chord,4)+G.seg(P.P,Tt,1,CK.tan,4.5)+K.lab(A,g.c,'A')+K.lab(B,g.c,'B')+K.lab(Tt,g.c,'T')+G.t(add(P.P,[-14,10]),'P',CK.ink,16)},
 read:(P,v,g)=>{const dir=unit(sub(P.X,P.P)),f=sub(P.P,g.c),B0=dot(f,dir),C0=dot(f,f)-g.R*g.R,disc=Math.sqrt(Math.max(0,B0*B0-C0)),A=add(P.P,mul(dir,-B0-disc)),B=add(P.P,mul(dir,-B0+disc)),[Tt]=tanPts(P.P,g.c,g.R),pa=dist(P.P,A)/SC,pb=dist(P.P,B)/SC,pt=dist(P.P,Tt)/SC;
  return`PA × PB = ${pa.toFixed(1)} × ${pb.toFixed(1)} = <b>${(pa*pb).toFixed(1)}</b><br>PT² = ${pt.toFixed(1)}² = <b>${(pt*pt).toFixed(1)}</b> ${chip('equal',true)}<br><small>Drag P, and drag the blue point to turn the secant.</small>`}});
CM[7]=[['Tangent ⟂ radius','The single most useful tangent fact: it hands you a right angle and Pythagoras.'],
 ['The length of a tangent','“A point 13 cm from the centre, radius 5 cm…” — one right triangle gives the answer.'],
 ['Two tangents from a point are equal','The key to every “circle inside a quadrilateral/triangle” question.'],
 ['Circles inside polygons (tangential quadrilaterals)','AB + CD = AD + BC, and the radius of a circle inside a triangle (Level I Q14, Level II Q11).'],
 ['The alternate segment theorem','Links the tangent to angles inside the circle (Level III Q20–21).'],
 ['Tangent and secant from one point','PT² = PA × PB answers questions like Level II Q29 in one line.']];
VIZ[7]=['v7_1','v7_2','v7_3','v7_4','v7_5','v7_6'];CHKAT[7]={0:'m7a',2:'m7b'};
KEY[7]=[['Angle between a tangent and the radius at the point of contact?','90°. Only one tangent at each point.','Tangent ⟂ radius.'],
 ['Length of the tangent from P?','PT² = OP² − r².','Right angle at T.'],
 ['Two tangents from one outside point?','They are equal: PA = PB<br>OP bisects ∠APB<br>∠APB + ∠AOB = 180°','Fold along OP.'],
 ['Quadrilateral drawn round a circle?','AB + CD = AD + BC. Right triangle: r = (a + b − c) ÷ 2.','Pairs of equal tangents.'],
 ['Alternate segment theorem?','Angle between tangent and chord = angle in the alternate segment.','Tangent angle = far inscribed angle.'],
 ['Tangent and secant from P?','PT² = PA × PB.','Tangent squared = part × whole.']];
CMX[7]={0:'The 90° is between the tangent and the radius to the POINT OF CONTACT — not any radius.',2:'Equal tangents come from the SAME outside point. Mark each pair with the same colour.',5:'Use PA × PB with PB the WHOLE secant from P (not AB).'};
Object.assign(CHK,{
 m7a:{q:'A point is 10 cm from the centre of a circle of radius 6 cm. The tangent from it is',o:['4 cm','8 cm','16 cm','√136 cm'],a:1,w:'PT² = 10² − 6² = 64 → PT = 8 cm.'},
 m7b:{q:'PA and PB are tangents and ∠APB = 70°. Then ∠AOB =',o:['70°','110°','140°','35°'],a:1,w:'∠AOB = 180° − 70° = 110° (two right angles in OAPB).'}});
Object.assign(EX,{
 e7a:{q:'(Book worked example) A line through the centre of a circle of radius 7 cm meets the tangent at P at Q, with PQ = 24 cm. Find OQ.',s:[['Tangent ⟂ radius','∠OPQ = 90°.'],['Pythagoras','OQ² = 7² + 24² = 49 + 576 = 625.'],['Answer','OQ = 25 cm.']]},
 e7b:{q:'(Book worked example) TP and TQ are tangents from T. Show that ∠PTQ = 2∠OPQ.',s:[['Equal tangents','TP = TQ → ∠TPQ = ∠TQP = 90° − ½∠PTQ.'],['Tangent ⟂ radius','∠OPT = 90° → ∠OPQ = 90° − ∠TPQ.'],['Combine','∠OPQ = 90° − (90° − ½∠PTQ) = ½∠PTQ → ∠PTQ = 2∠OPQ.']]},
 e7c:{q:'(Book worked example) A circle touches BC at P and AB, AC produced at Q and R. Show AQ = ½ (perimeter of △ABC).',s:[['Equal tangents','BP = BQ, CP = CR, AQ = AR.'],['Perimeter','AB + BC + CA = AB + BP + PC + CA = (AB + BQ) + (CR + CA) = AQ + AR.'],['Answer','= 2AQ, so AQ = ½ perimeter.']]},
 e7d:{q:'(Book worked example) ABCD is drawn round a circle. Prove AB + CD = AD + BC.',s:[['Pairs','AP = AS, BP = BQ, CR = CQ, DR = DS.'],['Add','(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ).'],['Answer','AB + CD = AD + BC.']]},
 e7e:{q:'A right triangle has legs 6 cm and 8 cm. Find the radius of the circle inside it.',s:[['Hypotenuse','10 cm.'],['Tangents','From the right-angle corner both tangents = r. So (6 − r) + (8 − r) = 10.'],['Answer','14 − 2r = 10 → r = 2 cm.']]},
 e7f:{q:'PQ is a tangent at A, ∠BAQ = 50° and ∠BAC = 35°. Find ∠ABC.',s:[['Alternate segment','∠ACB = ∠BAQ = 50°.'],['Triangle','∠ABC = 180° − 35° − 50° = 95°.']]},
 e7g:{q:'PAB is a secant and PT a tangent. PA = 3 cm, PT = 6 cm. Find AB.',s:[['Tool','PT² = PA × PB.'],['Work','36 = 3 × PB → PB = 12.'],['Answer','AB = 12 − 3 = 9 cm.']]}});
MODS.push({n:7,title:'Tangents',short:'Tangents',
 cov:['Non-intersecting line, secant, tangent; point of contact','Tangent ⟂ radius; one tangent at a point','Tangent length PT² = OP² − r²','Two tangents from an external point are equal; ∠APB + ∠AOB = 180°','Tangential quadrilateral AB + CD = AD + BC; incircle of a triangle','Alternate segment theorem','Tangent–secant PT² = PA·PB'],
 wid:['Secant-to-tangent turner','Tangent length','Two equal tangents','Circle in a quadrilateral','Alternate segment','Tangent–secant','🎥 Video: tangent ⟂ radius','Game · Tangent Trek'],
 hook:`<h3>Where the wheel meets the road</h3><p>A wheel touches the road at exactly one point. A belt wraps round two pulleys along straight lines that just touch each wheel. These touching lines are <em>tangents</em> — and they always meet the radius at a perfect right angle.</p><div class="spark"><div><span>🚗</span>The road is a tangent to the wheel: radius ⟂ road.</div><div><span>⚙️</span>A belt over two pulleys runs along common tangents.</div><div><span>🎯</span>Two poles touching a ring are like two tangents.</div></div>`,
 unpack:[pf('A line that just touches a circle meets the radius at the touching point at a right angle.','The tangent at any point of a circle is perpendicular to the radius through the point of contact. Exactly one tangent passes through each point of the circle.'),
  pf('Radius, tangent and the line to the centre make a right triangle.','If PT is a tangent from P: OP² = OT² + PT², so PT = √(OP² − r²).'),
  pf('From an outside point you can draw two tangents — and they are exactly the same length.','PA = PB; OP bisects ∠APB and ∠AOB; ∠APB + ∠AOB = 180°.'),
  pf('If a circle sits inside a quadrilateral touching all four sides, the opposite sides add up to the same total.','AB + CD = AD + BC. For a circle inside a triangle, tangent lengths are equal from each corner (in a right triangle r = (a + b − c)/2).'),
  pf('The angle between a tangent and a chord equals the angle the chord makes on the far side of the circle.','∠(tangent, chord AB) at A = ∠ACB for C in the alternate segment.'),
  pf('From one outside point: the tangent squared equals the two pieces of a secant multiplied.','PT² = PA × PB.')],
 sandbox:sb('Tangent length','Drag P anywhere outside the circle.','v7_2')+sb('Two equal tangents','Drag P.','v7_3')+sb('Tangent–secant','Drag P and turn the secant.','v7_6'),
 anim:vid('videos/m7c1.mp4','A secant turns into a tangent','Watch the two crossing points merge — and the right angle appear.')+mvc('m7c3','Why two tangents are equal','')+mvc('m7c5','The alternate segment theorem',''),
 checks:['m7a','m7b'],ex:['e7a','e7b','e7c','e7d','e7e','e7f','e7g'],game:'<div data-w="gTan"></div>',
 t:['Forgetting the right angle between tangent and radius.','Using OP as a leg instead of the hypotenuse in PT² = OP² − r².','Pairing tangent pieces from different corners.','In PT² = PA × PB, using AB instead of PB.']});
}
