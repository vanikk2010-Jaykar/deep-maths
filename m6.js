'use strict';
/* ================= MODULE 6 · Cyclic quadrilaterals ================= */
{
const O=[240,168],R=110;
const quad=(Q,col=CK.chord)=>`<polygon points="${pts(Q)}" fill="${col}" fill-opacity=".08" stroke="${col}" stroke-width="4.5" stroke-linejoin="round"/>`;
MV.m6c1={title:'Opposite angles add up to 180°',steps:[
 {c:'Four points A, B, C, D on a circle make a <b>cyclic quadrilateral</b> — all four corners lie on the circle.',d:2},
 {c:'∠A stands on the arc BCD (the arc away from A). So ∠A = ½ × (that arc’s angle at O).',d:2.4},
 {c:'∠C stands on the <b>other</b> arc, DAB. So ∠C = ½ × (its angle at O).',d:2.4},
 {c:'The two arcs together make the whole circle: 360°. So ∠A + ∠C = ½ × 360° = <b>180°</b>.',d:1.6},
 {c:'Move the corners: the two sums stay at 180°. <b>Opposite angles of a cyclic quadrilateral are supplementary.</b>',d:5,loop:true}],keys:[3,4],
 draw:(k,t,p,T)=>{const w=k==4?Math.sin(T*1.2)*14:0;const ang=[205+w,120,45-w*.7,315+w*.5],Q=ang.map(a=>on(O,R,a));let s=K.circle(O,R,1)+K.cen(O,.5)+quad(Q)+'ABCD'.split('').map((n,i)=>K.lab(Q[i],O,n)).join('');
  if(k>=1&&k<4)s+=G.fade(K.arc(O,R,ang[3],nrm(ang[1]-ang[3]+0)>0?0:0,CK.arc,1),0);
  if(k>=1)s+=G.fade(K.arc(O,R,ang[3]-360,(ang[1]-(ang[3]-360)),CK.arc,8,.8)+K.ang(Q[0],Q[3],Q[1],dg(ang3(Q[0],Q[3],Q[1])),1,30),k==1?p(1):1);
  if(k>=2)s+=G.fade(K.arc(O,R,ang[1],ang[3]-ang[1],'#7C3AED',8,.7)+K.ang(Q[2],Q[1],Q[3],dg(ang3(Q[2],Q[1],Q[3])),1,30,'#7C3AED'),k==2?p(2):1);
  if(k>=3)s+=G.pop(G.tag([240,26],`∠A + ∠C = ${dg(ang3(Q[0],Q[3],Q[1]))} + ${dg(ang3(Q[2],Q[1],Q[3]))} = 180°`,CK.ink),k==3?p(3):1,[240,26]);return s}};
MV.m6c2={title:'The exterior angle equals the interior opposite angle',steps:[
 {c:'Cyclic quadrilateral ABCD. Extend side AB beyond B to E.',d:2},
 {c:'∠CBE and ∠ABC make a straight line: ∠CBE = 180° − ∠ABC.',d:1.8},
 {c:'But ∠ADC = 180° − ∠ABC too (opposite angles)!',d:1.8},
 {c:'So <b>∠CBE = ∠ADC</b>: the exterior angle equals the <b>interior opposite</b> angle.',d:1.2}],keys:[3],
 draw:(k,t,p)=>{const Q=[210,300,40,130].map(a=>on(O,R,a)),E=add(Q[1],mul(unit(sub(Q[1],Q[0])),110*p(0)));let s=K.circle(O,R,1)+quad(Q)+G.seg(Q[1],E,1,CK.chord,4)+'ABCD'.split('').map((n,i)=>K.lab(Q[i],O,n)).join('')+(p(0)>.9?G.t(add(E,[10,10]),'E',CK.ink,17):'');
  if(k>=1)s+=K.ang(Q[1],Q[0],Q[2],dg(ang3(Q[1],Q[0],Q[2])),p(1),26,'#7C3AED')+K.ang(Q[1],Q[2],E,dg(ang3(Q[1],Q[2],E)),p(1),34);
  if(k>=2)s+=K.ang(Q[3],Q[0],Q[2],dg(ang3(Q[3],Q[0],Q[2])),p(2),32);
  if(k>=3)s+=G.pop(G.tag([240,26],'exterior ∠CBE = interior opposite ∠ADC',CK.ang),p(3),[240,26]);return s}};
MV.m6c3={title:'Which special quadrilaterals fit in a circle?',steps:[
 {c:'Can a slanted <b>parallelogram</b> have all four corners on one circle? Its opposite angles are equal, e.g. 70° and 70°…',d:2.2},
 {c:'…but a cyclic quadrilateral needs them to add to 180°. 70 + 70 ≠ 180. Only if each is <b>90°</b>! So a cyclic parallelogram is a <b>rectangle</b>.',d:2.6},
 {c:'Same idea: a cyclic rhombus must be a <b>square</b>.',d:1.6},
 {c:'A trapezium in a circle (two parallel sides) is always an <b>isosceles</b> trapezium: its legs and its diagonals are equal.',d:2.2}],keys:[1,3],
 draw:(k,t,p)=>{let s='';if(k<=1){const c=[240,165],P=[[150,215],[300,215],[340,115],[190,115]];const u=k==1?ease(t):0,Q=P.map((q,i)=>L2(q,[[160,225],[320,225],[320,105],[160,105]][i],u));s+=quad(Q)+K.circle(c,dist(c,Q[0]),u>.99?1:0,CK.circ,4);if(k==0){s+=K.circle([245,165],100,1,'#CBD5E1',3)+G.no([420,60],p(0))}else s+=G.ok([420,60],p(1))+G.tag([240,290],'cyclic parallelogram = rectangle',CK.chord)}
  else if(k==2){const Q=[45,135,225,315].map(a=>on(O,R,a));s+=K.circle(O,R,1)+quad(Q,'#7C3AED')+G.tag([240,26],'cyclic rhombus = square','#7C3AED')}
  else{const Q=[50,130,200,340].map(a=>on(O,R,a));s+=K.circle(O,R,1)+quad(Q)+G.par(Q[1],Q[0],1,CK.ang)+G.par(Q[2],Q[3],1,CK.ang)+G.tick(Q[1],Q[2],2,CK.ink)+G.tick(Q[3],Q[0],2,CK.ink)+G.dash(Q[0],Q[2],p(3),CK.ang)+G.dash(Q[1],Q[3],p(3),CK.ang)+G.fade(G.tag([240,26],'isosceles trapezium: equal legs, equal diagonals',CK.ink),p(3))}return s}};
MV.m6c4={title:'Do four points lie on one circle?',steps:[
 {c:'Draw the circle through A, B and C. Where must D be to lie on it too?',d:1.8},
 {c:'Move D around. Watch ∠B + ∠D…',d:4.6,loop:true},
 {c:'Exactly when ∠B + ∠D = 180°, D sits <b>on</b> the circle. Inside the circle the sum is more than 180°; outside it is less.',d:1.6},
 {c:'So: <b>if a pair of opposite angles adds to 180°, the quadrilateral is cyclic.</b>',d:1}],keys:[3],
 draw:(k,t,p,T)=>{const A=on(O,R,200),B=on(O,R,110),Cc=on(O,R,10);const da=k==1?1+0.28*Math.sin(T*1.3):1,D=on(O,R*da,295);let s=K.circle(O,R,1,'#CBD5E1',3,90,'stroke-dasharray="6 6"')+quad([A,B,Cc,D])+'ABC'.split('').map((n,i)=>K.lab([A,B,Cc][i],O,n)).join('')+G.t(add(D,[14,14]),'D',CK.ink,17);
  const sm=ang3(B,A,Cc)+ang3(D,Cc,A);s+=G.tag([240,26],'∠B + ∠D = '+dg(sm),Math.abs(sm-180)<1.5?CK.rad:CK.ang);if(Math.abs(da-1)<.03)s+=G.ring(D,CK.rad,14,3);return s}};
/* ---------- Try-it widgets ---------- */
WG.v6_1=h=>circLab(h,{r:105,pts:{A:{a:200},B:{a:120},C:{a:40},D:{a:300}},draw:(P,v,g)=>{const Q=[P.A,P.B,P.C,P.D];return K.circle(g.c,g.R,1)+quad(Q)+Q.map((q,i)=>K.ang(q,Q[(i+3)%4],Q[(i+1)%4],'',1,24,i%2?'#7C3AED':CK.ang)).join('')+'ABCD'.split('').map(n=>K.lab(P[n],g.c,n)).join('')},
 read:(P)=>{const a=ang3(P.A,P.D,P.B),b=ang3(P.B,P.A,P.C),c=ang3(P.C,P.B,P.D),d=ang3(P.D,P.C,P.A);return`∠A + ∠C = ${dg(a)} + ${dg(c)} = <b>${dg(a+c)}</b><br>∠B + ∠D = ${dg(b)} + ${dg(d)} = <b>${dg(b+d)}</b><br><small>Keep the letters in order round the circle.</small>`}});
WG.v6_2=h=>circLab(h,{r:105,pts:{A:{a:210},B:{a:300},C:{a:40},D:{a:130}},draw:(P,v,g)=>{const E=add(P.B,mul(unit(sub(P.B,P.A)),90));return K.circle(g.c,g.R,1)+quad([P.A,P.B,P.C,P.D])+G.seg(P.B,E,1,CK.chord,4)+K.ang(P.B,P.C,E,'',1,30)+K.ang(P.D,P.A,P.C,'',1,30)+'ABCD'.split('').map(n=>K.lab(P[n],g.c,n)).join('')+G.t(add(E,[10,8]),'E',CK.ink,16)},
 read:(P)=>{const E=add(P.B,mul(unit(sub(P.B,P.A)),90));return`exterior ∠CBE = <b>${dg(ang3(P.B,P.C,E))}</b><br>Interior opposite ∠ADC = <b>${dg(ang3(P.D,P.A,P.C))}</b> ${chip('always equal',true)}`}});
WG.v6_3=h=>{const {svg,rd}=mk(h,{w:440,h:300,controls:rng('sl','Slant of the parallelogram',-40,40,25,1,'°')+rng('sk','Make sides unequal ↔ equal',0,1,0,1,'')});const c=[220,150];
 live(h,v=>{const a=v.sk?70:100,b=55,dx=Math.tan(rad(v.sl))*b*2;const Q=[[c[0]-a-dx/2,c[1]+b],[c[0]+a-dx/2,c[1]+b],[c[0]+a+dx/2,c[1]-b],[c[0]-a+dx/2,c[1]-b]];
  const ang=ang3(Q[0],Q[3],Q[1]),cyc=Math.abs(ang-90)<0.6;let s=quad(Q,cyc?CK.rad:CK.chord);if(cyc)s+=K.circle(c,dist(c,Q[0]),1,CK.circ,3);svg.innerHTML=s+Q.map((q,i)=>K.ang(q,Q[(i+3)%4],Q[(i+1)%4],'',1,20)).join('');
  rd.innerHTML=`∠A = <b>${dg(ang)}</b>, ∠C = <b>${dg(ang)}</b> → sum ${dg(2*ang)}<br>${cyc?chip(v.sk?'cyclic! it is a square':'cyclic! it is a rectangle',true):chip('not cyclic — opposite angles must add to 180°',false)}`})};
WG.v6_4=h=>circLab(h,{r:105,pts:{D:{p:[300,240],free:true,col:CK.ang}},draw:(P,v,g)=>{const c=g.c,A=on(c,g.R,200),B=on(c,g.R,110),Cc=on(c,g.R,10),sm=ang3(B,A,Cc)+ang3(P.D,Cc,A);const onc=Math.abs(sm-180)<1.5;
 return K.circle(c,g.R,1,'#CBD5E1',3,90,'stroke-dasharray="6 6"')+quad([A,B,Cc,P.D],onc?CK.rad:CK.chord)+K.lab(A,c,'A')+K.lab(B,c,'B')+K.lab(Cc,c,'C')+G.t(add(P.D,[14,14]),'D',CK.ink,16)},
 read:(P,v,g)=>{const c=g.c,A=on(c,g.R,200),B=on(c,g.R,110),Cc=on(c,g.R,10),sm=ang3(B,A,Cc)+ang3(P.D,Cc,A),dd=dist(P.D,c)-g.R;return`∠B + ∠D = <b>${dg(sm)}</b> ${Math.abs(sm-180)<1.5?chip('= 180° → D is ON the circle: ABCD is cyclic',true):dd<0?chip('> 180°: D is inside',undefined):chip('< 180°: D is outside',undefined)}`}});
CM[6]=[['Opposite angles add up to 180°','The headline fact for cyclic quadrilaterals: half of your book’s Level II questions use it.'],
 ['Exterior angle = interior opposite angle','A shortcut that saves a whole step whenever a side is “produced”.'],
 ['Special cyclic quadrilaterals','Statements like “a cyclic parallelogram is a rectangle” come up as true/false and assertion–reason questions.'],
 ['Testing four points','The other direction: if opposite angles add to 180°, the four points ARE on one circle (Level II Q17).']];
VIZ[6]=['v6_1','v6_2','v6_3','v6_4'];CHKAT[6]={0:'m6a',1:'m6b'};
KEY[6]=[['Opposite angles of a cyclic quadrilateral?','They add up to 180° (supplementary).','Opposite → 180.'],
 ['Exterior angle of a cyclic quadrilateral?','Equals the interior opposite angle.','Outside = opposite inside.'],
 ['Cyclic parallelogram? rhombus? trapezium?','Among the special quadrilaterals, these are cyclic:<br>Rectangle<br>Square<br>Isosceles trapezium.<br>Many quadrilaterals with no special name are cyclic too.','Only “right” or “balanced” special shapes fit.'],
 ['When are four points concyclic?','When a pair of opposite angles of the quadrilateral adds to 180°.','180 → cyclic.']];
CMX[6]={0:'Use OPPOSITE angles (A with C, B with D) — not neighbours. Keep the letters in order round the circle.',1:'The exterior angle equals the interior angle OPPOSITE it, not the one next to it.'};
Object.assign(CHK,{
 m6a:{q:'ABCD is cyclic and ∠A = 3x, ∠C = x. Then x =',o:['30°','45°','60°','90°'],a:1,w:'3x + x = 180° → x = 45°.'},
 m6b:{q:'ABCD is cyclic, AB is produced to E and ∠ADC = 85°. Then ∠CBE =',o:['95°','85°','170°','42.5°'],a:1,w:'The exterior angle equals the interior opposite angle: ∠CBE = ∠ADC = 85°.'}});
Object.assign(EX,{
 e6a:{q:'(Book worked example) PQRS is cyclic with ∠P = 3x, ∠Q = y, ∠R = x, ∠S = 5y. Find all four angles.',s:[['Opposite pairs','∠P + ∠R = 180° and ∠Q + ∠S = 180°.'],['Solve','4x = 180° → x = 45°; 6y = 180° → y = 30°.'],['Answer','∠P = 135°, ∠Q = 30°, ∠R = 45°, ∠S = 150°.']]},
 e6b:{q:'(Book worked example) ABCD is cyclic. AE ∥ CD and BA is produced to F. ∠ABC = 92° and ∠FAE = 20°. Find ∠BCD.',s:[['Opposite','∠CDA = 180° − 92° = 88°.'],['Parallel','AE ∥ CD → ∠EAD = ∠CDA = 88° (alternate).'],['Exterior','∠DAF = 20° + 88° = 108°, and the exterior angle at A equals ∠BCD → ∠BCD = 108°.']]},
 e6c:{q:'ABCD is cyclic with ∠A = 2x + 10°, ∠B = x + 20°, ∠C = y − 50°, ∠D = y − 10°. Find ∠B.',s:[['Two equations','2x + y − 40 = 180 and x + y + 10 = 180.'],['Solve','2x + y = 220, x + y = 170 → x = 50, y = 120.'],['Answer','∠B = 70°.']]},
 e6d:{q:'Two circles meet at A and B. A, D, F are in a line and B, C, E are in a line, with D, C on the first circle and F, E on the second. ∠BCD = 110°. Find ∠BEF.',s:[['Circle 1','∠BAD = 180° − 110° = 70°.'],['Same angle','∠BAF = 70° (A, D, F in a line).'],['Circle 2','∠BEF = 180° − 70° = 110°.']]},
 e6e:{q:'ABCD is cyclic; BA and CD produced meet at P; AD and BC produced meet at Q. ∠BAD = 100° and ∠AQB = 25°. Find ∠BPC.',s:[['△ABQ','∠ABQ = 180° − 100° − 25° = 55°.'],['Cyclic','∠BCD = 180° − 100° = 80°.'],['△PBC','∠BPC = 180° − 55° − 80° = 45°.']]}});
MODS.push({n:6,title:'Cyclic Quadrilaterals',short:'Cyclic quads',
 cov:['Opposite angles supplementary','Exterior angle = interior opposite angle','Cyclic parallelogram/rhombus/trapezium = rectangle/square/isosceles trapezium','Converse: opposite angles 180° ⇒ concyclic'],
 wid:['Four-corner explorer','Exterior-angle lab','Parallelogram squeeze','Concyclic test','Game · Cyclic Quick-fire'],
 hook:`<h3>Four friends round a table</h3><p>Seat four friends round a circular table and join them up: you get a quadrilateral whose corners all lie on a circle. Such shapes have a beautiful secret — their opposite angles always add up to a straight angle.</p><div class="spark"><div><span>🍽️</span>Four chairs round a table: a cyclic quadrilateral.</div><div><span>🧀</span>A square tile in a round plate: its diagonals are diameters.</div><div><span>🎡</span>Any four seats of a Ferris wheel form a cyclic quadrilateral.</div></div>`,
 unpack:[pf('If all four corners are on a circle, the angles facing each other always add up to 180°.','In a cyclic quadrilateral ABCD: ∠A + ∠C = 180° and ∠B + ∠D = 180°.'),
  pf('Stretch one side outwards. The angle outside equals the angle in the far corner.','If AB is produced to E: ∠CBE = ∠ADC.'),
  pf('Shapes with equal opposite angles can only fit in a circle if those angles are 90° each.','Cyclic parallelogram ⇒ rectangle; cyclic rhombus ⇒ square; cyclic trapezium ⇒ isosceles trapezium.'),
  pf('If opposite angles of a quadrilateral add to 180°, a circle goes through all four corners.','Converse: if ∠A + ∠C = 180° (or ∠B + ∠D = 180°), then A, B, C, D are concyclic.')],
 sandbox:sb('Four-corner explorer','Drag the corners. Do the opposite sums ever change?','v6_1')+sb('Concyclic test','Drag D until it lands on the circle.','v6_4'),
 anim:mvc('m6c1','Why opposite angles add to 180°','')+mvc('m6c3','Special cyclic quadrilaterals',''),
 checks:['m6a','m6b'],ex:['e6a','e6b','e6c','e6d','e6e'],game:'<div data-w="g6"></div>',
 t:['Adding neighbouring angles instead of opposite ones.','Writing the corners out of order (ABCD must go round the circle).','Equating the exterior angle with the adjacent interior angle.','Thinking every parallelogram can be cyclic.']});
WG.g6=h=>quick(h,'🔄 Cyclic Quick-fire',()=>{const t=pick(['o','e','x']),a=pick([65,72,80,95,108,118,124]);if(t=='o')return{q:`ABCD is cyclic and ∠A = ${a}°. ∠C = ? (degrees)`,a:180-a,w:`180 − ${a}.`};if(t=='e')return{q:`ABCD is cyclic, AB produced to E, ∠ADC = ${a}°. ∠CBE = ?`,a:a,w:'Exterior angle = interior opposite angle.'};
 const k=pick([2,3,4,5]);return{q:`ABCD is cyclic with ∠B = ${k}x and ∠D = x. x = ? (degrees)`,a:180/(k+1),w:`${k+1}x = 180.`}});
}
