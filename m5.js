'use strict';
/* ================= MODULE 5 · Angles in a circle ================= */
{
const O=[240,170],R=112;
const tri=(P,col)=>G.seg(P[0],P[1],1,col,4)+G.seg(P[1],P[2],1,col,4);
/* c1 centre angle = 2 × circumference angle */
MV.m5c1={title:'The angle at the centre is double',steps:[
 {c:'Arc AB. From the centre it makes ∠AOB. From a point P on the rest of the circle it makes ∠APB.',d:2},
 {c:'Draw the diameter through P to Q. Look at △OPA: OP = OA (radii), so its base angles are equal: call them <b>x</b>.',d:2.4},
 {c:'The outside angle of △OPA at O is x + x = <b>2x</b>. (Exterior angle = sum of the two opposite angles.)',d:2},
 {c:'Same on the other side with △OPB: base angles <b>y</b>, outside angle <b>2y</b>.',d:2.2},
 {c:'So ∠AOB = 2x + 2y = 2(x + y) = <b>2 × ∠APB</b>.',d:1.2},
 {c:'Move P anywhere on the big arc: the rule never changes. <b>Angle at the centre = 2 × angle at the circumference.</b>',d:5,loop:true}],keys:[4,5],
 draw:(k,t,p,T)=>{const pa=k==5?100+25*Math.sin(T*1.4):100;const A=on(O,R,215),B=on(O,R,325),P=on(O,R,pa),Qd=on(O,R,pa+180);let s=K.circle(O,R,1)+K.arc(O,R,215,110,CK.arc,7)+K.cen(O);
  s+=G.seg(O,A,1,CK.rad,4)+G.seg(O,B,1,CK.rad,4)+G.seg(P,A,1,CK.chord,4)+G.seg(P,B,1,CK.chord,4)+K.lab(A,O,'A')+K.lab(B,O,'B')+K.lab(P,O,'P');
  const xa=ang3(P,O,A),yb=ang3(P,O,B);
  if(k==0)s+=K.ang(O,A,B,'∠AOB',p(0),22)+K.ang(P,A,B,'∠APB',p(0),40,'#7C3AED');
  if(k>=1){s+=G.dash(P,Qd,p(1),CK.mute,2.5)+G.fade(K.lab(Qd,O,'Q'),p(1))+G.fade(G.fillp([O,P,A],'#F4634E',.14)+K.ang(P,O,A,k>=4?'':'x',1,44)+K.ang(A,P,O,'x',1,32),p(1))}
  if(k>=2)s+=K.ang(O,A,Qd,'2x',p(2),28);
  if(k>=3)s+=G.fade(G.fillp([O,P,B],'#7C3AED',.12)+K.ang(P,O,B,k>=4?'':'y',1,52,'#7C3AED')+K.ang(B,P,O,'y',1,32,'#7C3AED')+K.ang(O,Qd,B,'2y',1,28,'#7C3AED'),p(3));
  if(k>=4)s+=G.pop(G.tag([240,26],'∠AOB = 2(x + y) = 2∠APB',CK.ink,'#fff',17),k==4?p(4):1,[240,26]);
  if(k==5)s+=G.tag([95,300],'∠APB = '+dg(ang3(P,A,B)),'#7C3AED')+G.tag([385,300],'∠AOB = '+dg(ang3(O,A,B)),CK.ang);return s}};
/* c2 same segment */
MV.m5c2={title:'Angles in the same segment are equal',steps:[
 {c:'Chord AB. Pick a point P on the big arc and draw ∠APB.',d:1.8},
 {c:'Now slide P along the arc. Watch the angle…',d:5,loop:true},
 {c:'It <b>never changes</b>! Every one of these angles is half of ∠AOB.',d:1.8},
 {c:'<b>Angles in the same segment are equal.</b> They all “stand on” the same arc AB.',d:1}],keys:[2,3],
 draw:(k,t,p,T)=>{const pa=k==1?115+45*Math.sin(T*1.2):k>=2?70:115;const A=on(O,R,205),B=on(O,R,335),P=on(O,R,pa);let s=K.circle(O,R,1)+K.arc(O,R,205,130,CK.arc,7)+G.seg(A,B,1,CK.chord,4)+K.lab(A,O,'A')+K.lab(B,O,'B');
  if(k>=2)[150,110].forEach((a,i)=>{const Q=on(O,R,a);s+=G.fade(G.seg(Q,A,1,'#C4B5FD',3)+G.seg(Q,B,1,'#C4B5FD',3)+K.ang(Q,A,B,dg(ang3(Q,A,B)),1,30,'#A78BFA')+K.lab(Q,O,'PQ'[i]==='P'?'Q':'R'),p(2))});
  s+=G.seg(P,A,1,'#7C3AED',4)+G.seg(P,B,1,'#7C3AED',4)+K.ang(P,A,B,dg(ang3(P,A,B)),1,32,'#7C3AED')+K.lab(P,O,'P');if(k>=2)s+=G.seg(O,A,1,CK.rad,2)+G.seg(O,B,1,CK.rad,2)+K.ang(O,A,B,dg(ang3(O,A,B)),1,22)+K.cen(O);
  if(k==3)s+=G.pop(G.tag([240,26],'same arc → same angle',CK.ink),p(3),[240,26]);return s}};
/* c3 semicircle */
MV.m5c3={title:'The angle in a semicircle is 90°',steps:[
 {c:'Now let the chord be a <b>diameter</b> AB. The angle at the centre is a straight angle: <b>180°</b>.',d:2},
 {c:'Any point P on the circle sees AB at half of 180°…',d:1.6},
 {c:'…= <b>90°</b>! Move P anywhere: the angle stays a right angle.',d:5,loop:true},
 {c:'<b>The angle in a semicircle is a right angle.</b> Whenever you see a diameter, look for a 90° angle.',d:1}],keys:[2,3],
 draw:(k,t,p,T)=>{const A=on(O,R,180),B=on(O,R,0),pa=k==2?90+55*Math.sin(T*1.1):115,P=on(O,R,pa);let s=K.circle(O,R,1)+G.seg(A,B,1,CK.chord,5)+K.cen(O)+K.lab(A,O,'A')+K.lab(B,O,'B');
  if(k==0)s+=K.ang(O,B,A,'180°',p(0),26,CK.ang);
  if(k>=1)s+=G.seg(P,A,p(1),'#7C3AED',4)+G.seg(P,B,p(1),'#7C3AED',4)+K.lab(P,O,'P');if(k>=2)s+=G.right(P,A,B,16)+G.t(add(P,mul(unit(sub(O,P)),36)),'90°',CK.ang,17);
  if(k==3)s+=G.pop(G.tag([240,26],'diameter → 90° on the circle',CK.ang),p(3),[240,26]);return s}};
/* c4 point on minor arc */
MV.m5c4={title:'When P is on the small arc',steps:[
 {c:'∠AOB = 100°. A point P on the <b>big</b> arc sees ∠APB = 50°.',d:1.8},
 {c:'Move P over to the <b>small</b> arc…',d:3},
 {c:'Now P “looks at” the big arc instead. The angle at the centre on that side is the <b>reflex angle</b> 360° − 100° = 260°.',d:2},
 {c:'So ∠APB = ½ × 260° = <b>130°</b>. Notice: 50° + 130° = 180°!',d:1.2}],keys:[2,3],
 draw:(k,t,p,T)=>{const A=on(O,R,220),B=on(O,R,320),pa=k==0?90:k==1?90+(180*ease(t)):270,P=on(O,R,pa);let s=K.circle(O,R,1)+K.cen(O)+G.seg(O,A,1,CK.rad,3)+G.seg(O,B,1,CK.rad,3);
  const onMinor=pa>220&&pa<320;s+=k>=2?K.ang(O,A,B,'260°',p(2),24,CK.ang,true)+K.arc(O,R,320,260,CK.arc,6):K.ang(O,A,B,'100°',1,22)+K.arc(O,R,220,100,CK.arc,6);
  s+=G.seg(P,A,1,'#7C3AED',4)+G.seg(P,B,1,'#7C3AED',4)+K.ang(P,A,B,dg(ang3(P,A,B)),1,26,'#7C3AED')+K.lab(A,O,'A')+K.lab(B,O,'B')+K.lab(P,O,'P');
  if(k==3)s+=G.pop(G.tag([240,26],'P on the minor arc: ∠APB = ½ reflex ∠AOB',CK.ink),p(3),[240,26]);return s}};
/* c5 radii → isosceles (angle chasing) */
MV.m5c5={title:'Two radii make an isosceles triangle',steps:[
 {c:'Join the centre to two points A and B. OA = OB because both are radii.',d:1.8},
 {c:'So △OAB is <b>isosceles</b>: its base angles at A and B are equal.',d:1.6},
 {c:'Example: ∠AOB = 110°. Then each base angle = (180° − 110°) ÷ 2 = <b>35°</b>.',d:1.6},
 {c:'And a point C on the big arc sees ∠ACB = 110° ÷ 2 = 55°. Two radii + the centre-angle rule solve most angle puzzles!',d:1.6}],keys:[1,3],
 draw:(k,t,p)=>{const A=on(O,R,215),B=on(O,R,325),Cc=on(O,R,95);let s=K.circle(O,R,1)+K.cen(O)+G.seg(O,A,p(0),CK.rad,5)+G.seg(O,B,p(0),CK.rad,5)+G.fade(G.tick(O,A,1,CK.rad)+G.tick(O,B,1,CK.rad),p(0))+G.seg(A,B,1,CK.chord,4)+K.lab(A,O,'A')+K.lab(B,O,'B');
  if(k>=1)s+=K.ang(A,O,B,k>=2?'35°':'',p(1),30)+K.ang(B,A,O,k>=2?'35°':'',p(1),30);if(k>=2)s+=K.ang(O,A,B,'110°',p(2),22,'#7C3AED');
  if(k>=3)s+=G.seg(Cc,A,p(3),'#7C3AED',4)+G.seg(Cc,B,p(3),'#7C3AED',4)+G.fade(K.lab(Cc,O,'C')+K.ang(Cc,A,B,'55°',1,32,'#7C3AED'),p(3));return s}};
/* ---------- Try-it widgets ---------- */
WG.v5_1=h=>circLab(h,{r:105,pts:{A:{a:215},B:{a:325},P:{a:100,col:'#7C3AED'}},draw:(P,v,g)=>{const c=g.c,minor=(()=>{const a=angOf(c,P.A),b=angOf(c,P.B),pp=angOf(c,P.P),sw=nrm(b-a);return nrm(pp-a)<sw})();
 return K.circle(c,g.R,1)+G.seg(c,P.A,1,CK.rad,3)+G.seg(c,P.B,1,CK.rad,3)+G.seg(P.P,P.A,1,'#7C3AED',4)+G.seg(P.P,P.B,1,'#7C3AED',4)+K.ang(c,P.A,P.B,'',1,24,CK.ang,minor)+K.ang(P.P,P.A,P.B,'',1,30,'#7C3AED')+K.cen(c)+K.lab(P.A,c,'A')+K.lab(P.B,c,'B')+K.lab(P.P,c,'P')},
 read:(P,v,g)=>{const c=g.c,ap=ang3(P.P,P.A,P.B),ao=ang3(c,P.A,P.B),a=angOf(c,P.A),b=angOf(c,P.B),pp=angOf(c,P.P),sw=nrm(b-a),minor=nrm(pp-a)<sw;const cen=minor?360-ao:ao;return`∠APB = <b>${dg(ap)}</b><br>Angle at O on the same arc = <b>${dg(cen)}</b>${minor?' (reflex)':''}<br>${dg(cen)} ÷ ${dg(ap)} = <b>${(cen/ap).toFixed(2)}</b> ${chip('always 2!',true)}`}});
WG.v5_2=h=>circLab(h,{r:105,pts:{A:{a:205},B:{a:335},P:{a:120,col:'#7C3AED'},Q:{a:60,col:'#DB2777'}},draw:(P,v,g)=>{const c=g.c;return K.circle(c,g.R,1)+G.seg(P.A,P.B,1,CK.chord,4)+G.seg(P.P,P.A,1,'#7C3AED',4)+G.seg(P.P,P.B,1,'#7C3AED',4)+G.seg(P.Q,P.A,1,'#DB2777',4)+G.seg(P.Q,P.B,1,'#DB2777',4)+K.ang(P.P,P.A,P.B,'',1,30,'#7C3AED')+K.ang(P.Q,P.A,P.B,'',1,30,'#DB2777')+'ABPQ'.split('').map(n=>K.lab(P[n],c,n)).join('')},
 read:(P,v,g)=>{const a=ang3(P.P,P.A,P.B),b=ang3(P.Q,P.A,P.B);return`∠APB = <b>${dg(a)}</b><br>∠AQB = <b>${dg(b)}</b> ${Math.abs(a-b)<0.6?chip('equal — same segment',true):chip('different: P and Q are in different segments → they add to 180°',undefined)}`}});
WG.v5_3=h=>circLab(h,{r:105,pts:{P:{a:120,col:'#7C3AED'}},draw:(P,v,g)=>{const c=g.c,A=on(c,g.R,180),B=on(c,g.R,0);return K.circle(c,g.R,1)+G.seg(A,B,1,CK.chord,5)+G.seg(P.P,A,1,'#7C3AED',4)+G.seg(P.P,B,1,'#7C3AED',4)+G.right(P.P,A,B,14)+K.cen(c)+K.lab(A,c,'A')+K.lab(B,c,'B')+K.lab(P.P,c,'P')},
 read:(P,v,g)=>{const A=on(g.c,g.R,180),B=on(g.c,g.R,0);return`AB is a diameter. ∠APB = <b>${dg(ang3(P.P,A,B))}</b> ${chip('always 90°',true)}`}});
WG.v5_4=h=>circLab(h,{r:105,controls:rng('ao','∠AOB',40,170,100,5,'°'),pts:{P:{a:270,col:'#7C3AED'}},draw:(P,v,g)=>{const c=g.c,A=on(c,g.R,270-v.ao/2),B=on(c,g.R,270+v.ao/2),pp=angOf(c,P.P),minor=nrm(pp-(270-v.ao/2))<v.ao;
 return K.circle(c,g.R,1)+K.arc(c,g.R,270-v.ao/2,v.ao,CK.arc,6)+G.seg(c,A,1,CK.rad,3)+G.seg(c,B,1,CK.rad,3)+K.ang(c,A,B,'',1,22,CK.ang,minor)+G.seg(P.P,A,1,'#7C3AED',4)+G.seg(P.P,B,1,'#7C3AED',4)+K.ang(P.P,A,B,'',1,26,'#7C3AED')+K.cen(c)+K.lab(A,c,'A')+K.lab(B,c,'B')+K.lab(P.P,c,'P')},
 read:(P,v,g)=>{const c=g.c,A=on(c,g.R,270-v.ao/2),B=on(c,g.R,270+v.ao/2),pp=angOf(c,P.P),minor=nrm(pp-(270-v.ao/2))<v.ao;return minor?`P is on the <b>minor</b> arc → ∠APB = ½ × (360° − ${v.ao}°) = <b>${dg((360-v.ao)/2)}</b>`:`P is on the <b>major</b> arc → ∠APB = ½ × ${v.ao}° = <b>${dg(v.ao/2)}</b>`}});
WG.v5_5=h=>circLab(h,{r:105,pts:{A:{a:215},B:{a:325}},draw:(P,v,g)=>{const c=g.c;return K.circle(c,g.R,1)+G.seg(c,P.A,1,CK.rad,4)+G.seg(c,P.B,1,CK.rad,4)+G.tick(c,P.A,1,CK.rad)+G.tick(c,P.B,1,CK.rad)+G.seg(P.A,P.B,1,CK.chord,4)+K.ang(c,P.A,P.B,'',1,22,'#7C3AED')+K.ang(P.A,c,P.B,'',1,28)+K.ang(P.B,P.A,c,'',1,28)+K.cen(c)+K.lab(P.A,c,'A')+K.lab(P.B,c,'B')},
 read:(P,v,g)=>{const t=ang3(g.c,P.A,P.B),b=ang3(P.A,g.c,P.B);return`∠AOB = <b>${dg(t)}</b><br>∠OAB = ∠OBA = <b>${dg(b)}</b><br>(180° − ${dg(t)}) ÷ 2 = ${dg((180-t)/2)} ✓`}});
CM[5]=[['Angle at the centre = 2 × angle on the circle','The most-used fact in this chapter: it appears in almost every Level II and III question.'],
 ['Angles in the same segment are equal','Find one angle, and you know every angle that stands on the same arc.'],
 ['The angle in a semicircle is 90°','The word “diameter” is a gift — it hands you a right angle.'],
 ['When P is on the small arc','Questions like “O is the centre, ∠AOC = 130°, find ∠ABC” need this.'],
 ['Radii make isosceles triangles','Joining the centre to points on the circle is the secret move in angle chasing.']];
VIZ[5]=['v5_1','v5_2','v5_3','v5_4','v5_5'];CHKAT[5]={0:'m5a',3:'m5b'};
KEY[5]=[['Angle at the centre vs angle on the circle (same arc)?','∠AOB = 2∠APB.','The centre sees double.'],
 ['Angles in the same segment?','They are equal.','Same arc, same angle.'],
 ['Angle in a semicircle?','90°.','Diameter → right angle.'],
 ['P on the minor arc: ∠APB = ?','½ × reflex ∠AOB (= 180° − ½∠AOB).','Small arc → look at the reflex angle.'],
 ['What do two radii give you?','An isosceles triangle: equal base angles.','Two radii, two equal angles.']];
CMX[5]={0:'The two angles must stand on the <b>same arc</b>. Check that P is on the other side of the circle from that arc.',3:'If P is on the minor arc, halve the REFLEX angle, not ∠AOB.'};
Object.assign(CHK,{
 m5a:{q:'∠AOB = 140° and P is on the major arc. ∠APB =',o:['280°','140°','70°','110°'],a:2,w:'Half of the angle at the centre: 140° ÷ 2 = 70°.'},
 m5b:{q:'∠AOC = 130° and B is on the minor arc AC. ∠ABC =',o:['65°','115°','130°','230°'],a:1,w:'Reflex ∠AOC = 230°, so ∠ABC = 115°.'}});
Object.assign(EX,{
 e5a:{q:'(Book worked example) P, Q, R are on a circle with centre O and ∠PQR = 100°. Find ∠OPR.',s:[['Arc','∠PQR stands on the arc PR that does not contain Q: reflex ∠POR = 2 × 100° = 200°.'],['Centre','∠POR = 360° − 200° = 160°.'],['Isosceles','OP = OR → ∠OPR = (180° − 160°) ÷ 2 = 10°.']]},
 e5b:{q:'(Book worked example) AB is a diameter, P is on the circle and ∠PBA = 42°. Q is on the other side. Find ∠PQB.',s:[['Semicircle','∠APB = 90°.'],['Triangle','∠PAB = 180° − 90° − 42° = 48°.'],['Same segment','∠PQB = ∠PAB = 48°.']]},
 e5c:{q:'ABCDE is a regular pentagon in a circle with centre O. Find ∠AEO.',s:[['Equal chords','5 equal chords → each subtends 72° at O.'],['Isosceles','OE = OA → ∠AEO = (180° − 72°) ÷ 2 = 54°.']]},
 e5d:{q:'Chord ED ∥ diameter AC and ∠CBE = 65°. Find ∠DEC.',s:[['Same segment','∠CAE = ∠CBE = 65°.'],['Semicircle','∠AEC = 90° → ∠ACE = 25°.'],['Parallel','∠DEC = ∠ACE = 25° (alternate angles).']]},
 e5e:{q:'O is the centre, ∠OAB = 30° and ∠OCB = 57°. Find ∠BOC and ∠AOC.',s:[['Radii','OA = OB → ∠AOB = 180° − 60° = 120°.'],['Radii again','OB = OC → ∠BOC = 180° − 114° = 66°.'],['Subtract','∠AOC = 120° − 66° = 54°.']]}});
MODS.push({n:5,title:'Angles in a Circle',short:'Angles',
 cov:['Angle at centre = 2 × angle at circumference','Angles in the same segment are equal','Angle in a semicircle = 90°','Point on the minor arc: ½ reflex angle','Radii → isosceles triangles; equal chords → equal angles'],
 wid:['Centre-angle explorer','Same-segment slider','Semicircle right-angle','Major/minor arc switch','Isosceles radii','🎥 Video: why the centre angle is double','🎥 Video: angle in a semicircle','Game · Angle Chase'],
 hook:`<h3>The best seat in the theatre</h3><p>Sit anywhere on a circular arc of seats and the stage looks exactly the same width. A footballer running along a circle through the goalposts always has the same shooting angle. These are not coincidences — they are circle theorems!</p><div class="spark"><div><span>🎭</span>Seats on an arc all see the stage at the same angle.</div><div><span>⚽</span>Same shooting angle anywhere on the arc.</div><div><span>📐</span>A protractor: the angle in a semicircle is 90°.</div></div>`,
 unpack:[pf('From the centre, an arc looks twice as wide as it does from a point on the rest of the circle.','The angle subtended by an arc at the centre is double the angle it subtends at any point on the remaining part of the circle: ∠AOB = 2∠APB.'),
  pf('All points on the same arc see a chord at the same angle.','Angles in the same segment of a circle are equal.'),
  pf('A diameter makes a straight angle (180°) at the centre, so any point on the circle sees it at 90°.','The angle in a semicircle is a right angle.'),
  pf('If the point is on the small arc, it looks at the big arc — use the reflex angle at the centre.','If P is on minor arc AB, ∠APB = ½ (360° − ∠AOB). Angles on opposite arcs add to 180°.'),
  pf('Joining the centre to the circle gives equal sides — so look for equal base angles.','OA = OB ⇒ ∠OAB = ∠OBA = (180° − ∠AOB)/2.')],
 sandbox:sb('Centre-angle explorer','Drag A, B and P — even onto the small arc.','v5_1')+sb('Same segment','Drag P and Q.','v5_2')+sb('Major or minor?','Change ∠AOB and drag P across.','v5_4'),
 anim:vid('videos/m5c1.mp4','Why the angle at the centre is double','The proof with two isosceles triangles, slowly.')+vid('videos/m5c3.mp4','The angle in a semicircle is 90°','Watch the right angle stay right as P moves.')+mvc('m5c1','The proof again (step by step)',''),
 checks:['m5a','m5b'],ex:['e5a','e5b','e5c','e5d','e5e'],game:'<div data-w="gAngle"></div>',
 t:['Doubling instead of halving (or the other way round): the centre angle is the BIG one.','Using ∠AOB when P is on the minor arc (must use the reflex angle).','Not spotting that two radii make an isosceles triangle.','Forgetting “diameter → 90°”.']});
}
