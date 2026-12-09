'use strict';
/* ================= MODULE 4 · Chords and their properties ================= */
{
const O=[240,168],R=110,SC=18;
/* c1 equal chords ⇔ equal arcs ⇔ equal angles at centre */
MV.m4c1={title:'Equal chords, equal arcs, equal angles',steps:[
 {c:'Draw a chord AB. Join A and B to the centre: the chord makes an angle <b>∠AOB</b> at O.',d:2},
 {c:'Make a copy of the triangle OAB and <b>turn it</b> round the centre…',d:3.4},
 {c:'…it lands as chord CD. The chord is the same length, the angle at O is the same, and the arc is the same.',d:1.6},
 {c:'So in the same circle: <b>equal chords ⇔ equal angles at the centre ⇔ equal arcs</b>. It works both ways!',d:1}],keys:[3],
 draw:(k,t,p)=>{let s=K.circle(O,R,1)+K.cen(O);const a=200,w=70,A=on(O,R,a),B=on(O,R,a+w);s+=G.seg(A,B,1,CK.chord,5)+G.seg(O,A,p(0),CK.rad,3)+G.seg(O,B,p(0),CK.rad,3)+K.lab(A,O,'A')+K.lab(B,O,'B')+K.ang(O,A,B,'θ',p(0),26)+K.arc(O,R,a,w,CK.arc,6,.9);
  if(k>=1){const rot=(k==1?ease(t):1)*140,C2=on(O,R,a+rot),D=on(O,R,a+w+rot);s+=G.seg(C2,D,1,'#7C3AED',5)+G.seg(O,C2,1,CK.rad,3)+G.seg(O,D,1,CK.rad,3)+K.ang(O,C2,D,'θ',1,26,'#7C3AED')+K.arc(O,R,a+rot,w,'#C084FC',6,.9);if(k>=2)s+=K.lab(C2,O,'C')+K.lab(D,O,'D')+G.fade(G.tick(A,B,2,CK.ang)+G.tick(C2,D,2,CK.ang),p(2))}
  if(k==3)s+=G.pop(G.tag([240,26],'AB = CD ⇔ ∠AOB = ∠COD ⇔ arc AB = arc CD',CK.ink),p(3),[240,26]);return s}};
/* c2 perpendicular bisects chord */
MV.m4c2={title:'The perpendicular from the centre bisects the chord',steps:[
 {c:'Here is a chord AB. Drop a perpendicular from the centre O to AB. It meets AB at M.',d:2},
 {c:'Join OA and OB. They are radii, so OA = OB.',d:1.6},
 {c:'Fold the picture along OM: A lands exactly on B! The two right triangles OMA and OMB match.',d:3},
 {c:'So <b>AM = MB</b>: the perpendicular from the centre <b>bisects</b> the chord.',d:1.2},
 {c:'It works backwards too: the line joining O to the <b>midpoint</b> of a chord is <b>perpendicular</b> to it.',d:1.2}],keys:[3,4],
 draw:(k,t,p)=>{let s=K.circle(O,R,1)+K.cen(O);const A=on(O,R,210),B=on(O,R,330),M=mid(A,B);s+=G.seg(A,B,1,CK.chord,5)+K.lab(A,O,'A')+K.lab(B,O,'B');
  s+=G.seg(O,M,p(0),CK.ang,4)+G.fade(G.right(M,O,B,13)+G.t(add(M,[0,22]),'M',CK.ink,17),p(0));
  if(k>=1)s+=G.seg(O,A,p(1),CK.rad,4)+G.seg(O,B,p(1),CK.rad,4)+G.fade(G.tick(O,A,1,CK.rad)+G.tick(O,B,1,CK.rad),p(1));
  if(k==2){const f=Math.sin(PI*ease(t));const A2=[lerp(A[0],2*M[0]-A[0],f),A[1]];s+=`<polygon points="${pts([O,M,A2])}" fill="#10B981" fill-opacity=".35" stroke="#10B981" stroke-width="2"/>`}
  if(k>=2)s+=G.fade(G.fillp([O,M,A],'#10B981',.18)+G.fillp([O,M,B],'#10B981',.18),k==2?p(2):1);
  if(k>=3)s+=G.fade(G.tick(A,M,2,CK.ang)+G.tick(M,B,2,CK.ang)+G.tag([240,300],'AM = MB',CK.ang),p(3));
  if(k>=4)s+=G.pop(G.tag([240,26],'OM ⟂ AB  ⇔  M is the midpoint',CK.ink),p(4),[240,26]);return s}};
/* c3 perpendicular bisector passes through centre */
MV.m4c3={title:'Finding the centre: perpendicular bisectors',steps:[
 {c:'Only part of a circle is left — like a broken plate. Where was its centre?',d:1.6},
 {c:'Draw a chord AB and its <b>perpendicular bisector</b>. The centre must lie somewhere on this line.',d:2.4},
 {c:'Draw another chord BC and its perpendicular bisector.',d:2.4},
 {c:'The two lines cross at exactly one point — the <b>centre</b>! The perpendicular bisector of every chord passes through the centre.',d:1.4}],keys:[3],
 draw:(k,t,p)=>{let s=K.arc(O,R,150,200,CK.circ,5)+K.arc(O,R,350,160,'#E2E8F0',3);const A=on(O,R,165),B=on(O,R,255),C2=on(O,R,330);
  const bis=(P,Q,a)=>{const m=mid(P,Q),u=unit(sub(O,m));return G.seg(add(m,mul(u,-40)),add(m,mul(u,dist(m,O)+60)),a,CK.ang,3,'stroke-dasharray="8 6"')+G.fade(G.right(m,Q,O,11),a)};
  if(k>=1)s+=G.seg(A,B,p(1),CK.chord,4)+bis(A,B,p(1))+G.fade(K.lab(A,O,'A')+K.lab(B,O,'B'),p(1));
  if(k>=2)s+=G.seg(B,C2,p(2),CK.chord,4)+bis(B,C2,p(2))+G.fade(K.lab(C2,O,'C'),p(2));
  if(k>=3){s+=G.pop(K.cen(O,1,'centre'),p(3),O)+G.fade(K.circle(O,R,1,CK.circ,2,90,'stroke-dasharray="4 6"'),p(3))}else if(k==0)s+=G.t([240,168],'?',CK.mute,40);return s}};
/* c4 equal chords equidistant */
MV.m4c4={title:'Equal chords are equally far from the centre',steps:[
 {c:'Two equal chords AB and CD. Drop perpendiculars OM and ON from the centre.',d:2.2},
 {c:'Spin chord AB round the centre onto CD. Its perpendicular OM spins with it…',d:3},
 {c:'…and lands exactly on ON. So <b>OM = ON</b>: equal chords are <b>equidistant</b> from the centre.',d:1.4},
 {c:'Backwards too: chords at equal distance from the centre are equal. And a chord <b>nearer</b> the centre is <b>longer</b>.',d:1.2}],keys:[2,3],
 draw:(k,t,p)=>{let s=K.circle(O,R,1)+K.cen(O);const w=96;const ch=(a,col,nm)=>{const P1=on(O,R,a),P2=on(O,R,a+w),M=mid(P1,P2);return G.seg(P1,P2,1,col,5)+G.seg(O,M,1,CK.ang,3.5)+G.right(M,O,P2,11)+K.lab(P1,O,nm[0])+K.lab(P2,O,nm[1])+G.t(add(M,mul(unit(sub(M,O)),-16)),nm[2],CK.ink,15)};
  s+=ch(10,'#7C3AED','CDN');const a=k<1?200:200-(k==1?ease(t):1)*190;s+=ch(a,CK.chord,k>=2?'   ':'ABM');
  if(k>=2)s+=G.pop(G.tag([240,26],'OM = ON',CK.ang),p(2),[240,26]);if(k>=3){const P1=on(O,R,175),P2=on(O,R,265);s+=G.fade(G.seg(on(O,R,140),on(O,R,300),1,'#F59E0B',5)+G.tag([110,290],'nearer O → longer',CK.arc),p(3))}return s}};
/* c5 pythagoras */
MV.m4c5={title:'The right triangle inside every chord problem',steps:[
 {c:'A chord AB, the perpendicular OM from the centre and the radius OB make a <b>right triangle</b> OMB.',d:2.2},
 {c:'Its sides: the radius r (the longest side), the distance d = OM, and half the chord, MB.',d:2},
 {c:'Pythagoras: <b>r² = d² + (½ chord)²</b>.',d:1.4},
 {c:'Example: r = 10 cm, d = 6 cm. Half-chord² = 100 − 36 = 64, half-chord = 8, so the chord = <b>16 cm</b>.',d:1.4}],keys:[2,3],
 draw:(k,t,p)=>{let s=K.circle(O,R,1)+K.cen(O);const A=on(O,R,233.13),B=on(O,R,306.87),M=mid(A,B);s+=G.seg(A,B,1,CK.chord,5)+K.lab(A,O,'A')+K.lab(B,O,'B')+G.t(add(M,[-16,20]),'M',CK.ink,16);
  s+=G.fade(G.fillp([O,M,B],'#F59E0B',.3)+G.seg(O,M,1,CK.ang,4)+G.seg(O,B,1,CK.rad,4)+G.right(M,O,B,12),p(0));
  if(k>=1)s+=G.fade(K.len(O,B,k>=3?'10':'r',CK.rad,-16)+K.len(O,M,k>=3?'6':'d',CK.ang,-14)+K.len(M,B,k>=3?'8':'½ chord',CK.arc,-14),p(1));
  if(k>=2)s+=G.pop(G.tag([240,26],'r² = d² + (½ chord)²',CK.ink,'#fff',18),p(2),[240,26]);if(k>=3)s+=G.pop(G.tag([380,300],'chord = 16 cm',CK.chord),p(3),[380,300]);return s}};
/* c6 intersecting chords */
MV.m4c6={title:'Two chords that cross',steps:[
 {c:'Two chords AB and CD cross at a point P inside the circle.',d:1.8},
 {c:'Multiply the two pieces of AB: PA × PB. Then the two pieces of CD: PC × PD.',d:2},
 {c:'They are always <b>equal</b>! Move the chords — the two products stay equal.',d:4},
 {c:'<b>PA × PB = PC × PD</b>. (It even works when the chords meet <i>outside</i> the circle, when they are extended.)',d:1}],keys:[3],
 draw:(k,t,p,T)=>{const sw=k>=2?(k==2?Math.sin(t*PI*2)*25:0):0;let s=K.circle(O,R,1)+K.cen(O,.4);const A=on(O,R,150+sw),B=on(O,R,330+sw*0.4),C2=on(O,R,215-sw*.6),D=on(O,R,60);const P=lineInter(A,sub(B,A),C2,sub(D,C2));
  s+=G.seg(A,B,p(0),CK.chord,5)+G.seg(C2,D,p(0),'#7C3AED',5)+K.lab(A,O,'A')+K.lab(B,O,'B')+K.lab(C2,O,'C')+K.lab(D,O,'D');if(P)s+=K.pt(P,CK.ang,6)+G.t(add(P,[16,-12]),'P',CK.ang,17);
  if(k>=1&&P){const f=x=>(x/SC).toFixed(1);s+=G.fade(G.tag([110,36],`PA×PB = ${f(dist(P,A))}×${f(dist(P,B))} = ${(dist(P,A)*dist(P,B)/SC/SC).toFixed(1)}`,CK.chord)+G.tag([370,36],`PC×PD = ${f(dist(P,C2))}×${f(dist(P,D))} = ${(dist(P,C2)*dist(P,D)/SC/SC).toFixed(1)}`,'#7C3AED'),p(1))}
  if(k>=3)s+=G.pop(G.tag([240,302],'PA × PB = PC × PD',CK.ang),p(3),[240,302]);return s}};
/* ---------- Try-it widgets ---------- */
WG.v4_1=h=>circLab(h,{r:105,pts:{A:{a:200},B:{a:265},C:{a:20,col:'#7C3AED'},D:{a:95,col:'#7C3AED'}},draw:(P,v,g)=>{const c=g.c;return K.circle(c,g.R,1)+G.seg(P.A,P.B,1,CK.chord,5)+G.seg(P.C,P.D,1,'#7C3AED',5)+[P.A,P.B,P.C,P.D].map(q=>G.seg(c,q,1,CK.rad,2)).join('')+K.ang(c,P.A,P.B,'',1,24)+K.ang(c,P.C,P.D,'',1,24,'#7C3AED')+K.cen(c)+'ABCD'.split('').map(n=>K.lab(P[n],c,n)).join('')},
 read:(P,v,g)=>{const l1=dist(P.A,P.B)/SC,l2=dist(P.C,P.D)/SC,a1=ang3(g.c,P.A,P.B),a2=ang3(g.c,P.C,P.D),eq=Math.abs(l1-l2)<0.1;return`AB = <b>${l1.toFixed(1)} cm</b>, ∠AOB = <b>${dg(a1)}</b><br>CD = <b>${l2.toFixed(1)} cm</b>, ∠COD = <b>${dg(a2)}</b><br>${eq?chip('equal chords → equal angles at O ✓',true):chip('make the chords equal and watch the angles',undefined)}`}});
WG.v4_2=h=>circLab(h,{r:105,pts:{A:{a:200},B:{a:320}},draw:(P,v,g)=>{const c=g.c,u=unit(sub(P.B,P.A)),M=add(P.A,mul(u,dot(sub(c,P.A),u)));return K.circle(c,g.R,1)+G.seg(P.A,P.B,1,CK.chord,5)+G.seg(c,M,1,CK.ang,4)+G.right(M,c,P.B,11)+K.cen(c)+K.lab(P.A,c,'A')+K.lab(P.B,c,'B')+G.t(add(M,mul(unit(sub(M,c)),18)),'M',CK.ink,16)+G.tick(P.A,M,1,CK.ang)+G.tick(M,P.B,1,CK.ang)},
 read:(P,v,g)=>{const u=unit(sub(P.B,P.A)),M=add(P.A,mul(u,dot(sub(g.c,P.A),u)));return`OM ⟂ AB. &nbsp;AM = <b>${(dist(P.A,M)/SC).toFixed(1)} cm</b>, MB = <b>${(dist(M,P.B)/SC).toFixed(1)} cm</b> ${chip('always equal',true)}`}});
WG.v4_3=h=>circLab(h,{r:105,pts:{A:{a:170},B:{a:250},C:{a:330}},draw:(P,v,g)=>{const c=g.c;let s=K.arc(c,g.R,140,230,'#CBD5E1',3);const bis=(X,Y)=>{const m=mid(X,Y),u=unit(sub(Y,X)),n=[-u[1],u[0]];return G.seg(add(m,mul(n,-170)),add(m,mul(n,170)),1,CK.ang,2.5,'stroke-dasharray="7 5"')+G.right(m,Y,add(m,n),10)};
 s+=G.seg(P.A,P.B,1,CK.chord,4)+G.seg(P.B,P.C,1,CK.chord,4)+bis(P.A,P.B)+bis(P.B,P.C)+K.lab(P.A,c,'A')+K.lab(P.B,c,'B')+K.lab(P.C,c,'C');const X=lineInter(mid(P.A,P.B),[-(P.B[1]-P.A[1]),P.B[0]-P.A[0]],mid(P.B,P.C),[-(P.C[1]-P.B[1]),P.C[0]-P.B[0]]);if(X)s+=G.ring(X,CK.ang,10,3)+G.dot(X,CK.ink,4);return s},
 read:(P,v,g)=>`Drag A, B, C along the arc. The two dashed perpendicular bisectors always meet at the <b>centre</b> of the circle. ${chip('centre found',true)}`});
WG.v4_4=h=>{const {svg,rd}=mk(h,{w:440,h:300,controls:rng('l1','Length of chord AB (cm)',2,11.8,9,0.1,' cm')+rng('l2','Length of chord CD (cm)',2,11.8,6,0.1,' cm')});const c=[220,150],r=6*SC;
 live(h,v=>{const ch=(l,a,col,nm)=>{const d=Math.sqrt(Math.max(0,36-l*l/4))*SC,M=on(c,d,a),u=[Math.cos(rad(a+90)),-Math.sin(rad(a+90))],hl=l/2*SC,P1=add(M,mul(u,hl)),P2=sub(M,mul(u,hl));return G.seg(P1,P2,1,col,5)+G.seg(c,M,1,CK.ang,3)+G.right(M,c,P1,10)+K.len(c,M,(d/SC).toFixed(1),CK.ang,12)};
  svg.innerHTML=K.circle(c,r,1)+K.cen(c)+ch(v.l1,250,CK.chord,'AB')+ch(v.l2,80,'#7C3AED','CD');const d1=Math.sqrt(36-v.l1*v.l1/4),d2=Math.sqrt(36-v.l2*v.l2/4);
  rd.innerHTML=`radius 6 cm<br>AB = ${v.l1} cm → distance <b>${d1.toFixed(2)} cm</b><br>CD = ${v.l2} cm → distance <b>${d2.toFixed(2)} cm</b><br>${Math.abs(v.l1-v.l2)<0.05?chip('equal chords, equal distances',true):chip((v.l1>v.l2?'AB':'CD')+' is longer and nearer the centre',undefined)}`})};
WG.v4_5=h=>{const {svg,rd}=mk(h,{w:440,h:300,controls:rng('r','Radius r (cm)',5,13,10,1,' cm')+rng('d','Distance d from centre (cm)',0,12,6,1,' cm')});const c=[220,140];
 live(h,v=>{const d=Math.min(v.d,v.r),k=110/v.r,hl=Math.sqrt(v.r*v.r-d*d);const M=[c[0],c[1]+d*k],A=[c[0]-hl*k,M[1]],B=[c[0]+hl*k,M[1]];
  svg.innerHTML=K.circle(c,v.r*k,1)+K.cen(c)+G.seg(A,B,1,CK.chord,5)+G.fillp([c,M,B],'#F59E0B',.3)+G.seg(c,M,1,CK.ang,4)+G.seg(c,B,1,CK.rad,4)+(d>0?G.right(M,c,B,10):'')+K.len(c,B,v.r,CK.rad,-14)+K.len(c,M,d,CK.ang,-12)+K.len(M,B,r2(hl),CK.arc,-14);
  rd.innerHTML=`half-chord = √(r² − d²) = √(${v.r}² − ${d}²) = √${v.r*v.r-d*d} = <b>${r2(hl)} cm</b><br>chord = <b>${r2(2*hl)} cm</b>${v.d>v.r?'<br><small>d can’t be more than r — the line would miss the circle!</small>':''}`})};
WG.v4_6=h=>circLab(h,{r:105,pts:{A:{a:150},B:{a:330},C:{a:220,col:'#7C3AED'},D:{a:60,col:'#7C3AED'}},draw:(P,v,g)=>{const c=g.c,X=lineInter(P.A,sub(P.B,P.A),P.C,sub(P.D,P.C));let s=K.circle(c,g.R,1)+G.seg(P.A,P.B,1,CK.chord,5)+G.seg(P.C,P.D,1,'#7C3AED',5)+'ABCD'.split('').map(n=>K.lab(P[n],c,n)).join('');if(X)s+=K.pt(X,CK.ang,6)+G.t(add(X,[14,-12]),'P',CK.ang,16);return s},
 read:(P,v,g)=>{const X=lineInter(P.A,sub(P.B,P.A),P.C,sub(P.D,P.C));if(!X)return'The chords are parallel — move a point.';const f=(a,b)=>dist(a,b)/SC;const p1=f(X,P.A)*f(X,P.B),p2=f(X,P.C)*f(X,P.D);return`PA × PB = ${f(X,P.A).toFixed(1)} × ${f(X,P.B).toFixed(1)} = <b>${p1.toFixed(1)}</b><br>PC × PD = ${f(X,P.C).toFixed(1)} × ${f(X,P.D).toFixed(1)} = <b>${p2.toFixed(1)}</b> ${Math.abs(p1-p2)<0.3?chip('equal!',true):''}<br><small>Drag the ends so the chords meet outside the circle too.</small>`}});
CM[4]=[['Equal chords, equal arcs, equal angles','Many questions say “AB = CD”. This tells you at once that the arcs and the angles at the centre are equal too.'],
 ['The perpendicular from the centre bisects a chord','This is the key to almost every chord-length question in your book (Level I Q2, Q12, Level II Q19–21…).'],
 ['Perpendicular bisectors meet at the centre','How do you find the centre of a broken plate or an arch? This property tells you.'],
 ['Equal chords are equally far from the centre','Questions like “OM = ON = 3 cm, find CD” are solved in one line with this.'],
 ['Pythagoras in chord problems','r² = d² + (½ chord)² turns every chord question into a right triangle.'],
 ['Two chords that cross','A neat rule for lengths when chords (or secants) meet: PA × PB = PC × PD.']];
VIZ[4]=['v4_1','v4_2','v4_3','v4_4','v4_5','v4_6'];CHKAT[4]={1:'m4a',4:'m4b'};
KEY[4]=[['If AB = CD in a circle, what else is equal?','In the same circle: ∠AOB = ∠COD and arc AB = arc CD (and the other way round).','Equal chords → equal everything.'],
 ['What does the perpendicular from the centre do to a chord?','It bisects it (AM = MB). And the line from O to the midpoint is perpendicular.','Fold A onto B.'],
 ['Where do perpendicular bisectors of chords meet?','At the centre.','Two creases find the centre.'],
 ['How far from O are equal chords?','Equally far, in the same circle. A longer chord is nearer the centre.','Long and near, short and far.'],
 ['The chord triangle?','r² = d² + (½ chord)².','Radius is the hypotenuse.'],
 ['Two chords crossing at P?','PA × PB = PC × PD.','Piece × piece = piece × piece.']];
CMX[4]={1:'The perpendicular must come from the <b>centre</b>. A perpendicular from any other point does not bisect the chord.',4:'Use HALF the chord in Pythagoras, not the whole chord.',5:'Multiply the two pieces of the SAME chord, not one piece from each.'};
Object.assign(CHK,{
 m4a:{q:'A chord AB = 12 cm. OM ⟂ AB. Then AM =',o:['12 cm','6 cm','4 cm','Cannot tell'],a:1,w:'The perpendicular from the centre bisects the chord: AM = 12 ÷ 2 = 6 cm.'},
 m4b:{q:'Radius 13 cm, chord 24 cm. Distance of the chord from the centre?',o:['5 cm','11 cm','12 cm','10 cm'],a:0,w:'d² = 13² − 12² = 25 → d = 5 cm.'}});
Object.assign(EX,{
 e4a:{q:'(Book type) The diameter of a circle is 30 cm and a chord is 24 cm. Find the distance of the chord from the centre.',s:[['Sketch','Drop OM ⟂ AB. It bisects AB: MB = 12. OB = 15.'],['Tool','r² = d² + (½ chord)².'],['Work','d² = 225 − 144 = 81 → d = 9 cm.']]},
 e4b:{q:'Two parallel chords 10 cm and 24 cm long are on opposite sides of the centre of a circle of radius 13 cm. How far apart are they?',s:[['First chord','d₁ = √(13² − 5²) = 12.'],['Second chord','d₂ = √(13² − 12²) = 5.'],['Opposite sides','Distance = 12 + 5 = 17 cm. (Same side would give 12 − 5 = 7 cm.)']]},
 e4c:{q:'Diameter AB cuts chord CD at E at right angles. CE = 8 cm and EB = 4 cm. Find the radius.',s:[['Let','radius = r, so OE = r − 4 and OC = r.'],['Pythagoras','r² = 8² + (r − 4)² = 64 + r² − 8r + 16.'],['Solve','8r = 80 → r = 10 cm.']]},
 e4d:{q:'OM ⟂ AB, ON ⟂ CD, OM = ON = 3 cm and AM = 4.5 cm. Find CD.',s:[['Clue','OM = ON → the chords are equally far from O.'],['Tool','Equidistant chords are equal.'],['Answer','CD = AB = 2 × 4.5 = 9 cm.']]},
 e4e:{q:'Chords AB and CD cross at P. PA = 4, PB = 6 and PC = 3. Find PD.',s:[['Tool','PA × PB = PC × PD.'],['Work','4 × 6 = 3 × PD → PD = 8.'],['Check','24 = 24 ✓']]},
 e4f:{q:'(Book, Level I) A crescent: two arcs of equal radius r through A and B, AB = 16 cm, CD = 12 cm. Find r.',s:[['Picture','Both centres are the same distance k from AB, on opposite sides.'],['Distances','GC = r + k and GD = r − k, so CD = 2k = 12 → k = 6.'],['Pythagoras','r² = 8² + 6² = 100 → r = 10 cm.']]}});
MODS.push({n:4,title:'Chords and Their Properties',short:'Chords',
 cov:['Equal chords ⇔ equal arcs ⇔ equal central angles','Perpendicular from centre bisects chord (& converse)','Perpendicular bisector of a chord passes through the centre','Equal chords equidistant from centre (& converse); nearer = longer','r² = d² + (½chord)²; parallel chords','Intersecting chords: PA·PB = PC·PD'],
 wid:['Equal-chord turner','Fold-the-chord lab','Centre finder','Equidistance sliders','Chord triangle calculator','Crossing chords','Game · Chord Challenge'],
 hook:`<h3>Find the centre of a broken plate</h3><p>An archaeologist finds a piece of a round plate and wants to know how big the whole plate was. A carpenter wants the centre of a round window. Both use the same trick — the hidden properties of <em>chords</em>.</p><div class="spark"><div><span>🪟</span>A round window: equal bars are equally far from the centre.</div><div><span>🎡</span>A Ferris wheel: the lines between seats are chords.</div><div><span>🌉</span>An arch: two chords find its centre.</div></div>`,
 unpack:[pf('In one circle, two chords of the same length “open” the same angle at the centre and cut off the same arc.','AB = CD ⇔ ∠AOB = ∠COD ⇔ arc AB = arc CD (in the same or congruent circles).'),
  pf('Drop a perpendicular from the centre onto a chord: it lands exactly in the middle. And the line from the centre to the middle meets the chord at 90°.','OM ⟂ AB ⇒ AM = MB. Conversely AM = MB ⇒ OM ⟂ AB.'),
  pf('The line that cuts a chord in half at right angles always goes through the centre. For two chords that are not parallel, the two lines meet at the centre.','The perpendicular bisector of a chord passes through the centre.'),
  pf('Equal chords sit at equal distances from the centre. A longer chord sits nearer the centre.','AB = CD ⇔ OM = ON (OM ⟂ AB, ON ⟂ CD).'),
  pf('Radius, distance from the centre and half the chord make a right triangle.','r² = d² + (½ AB)². For parallel chords add the distances (opposite sides) or subtract them (same side).'),
  pf('When two chords cross, the two pieces of one multiply to the same number as the two pieces of the other.','If chords AB and CD meet at P (inside, or outside when produced): PA × PB = PC × PD.')],
 sandbox:sb('Equal chords','Make AB and CD equal and compare the angles at O.','v4_1')+sb('Find the centre','Drag A, B, C — the bisectors always meet at the centre.','v4_3')+sb('Crossing chords','Check PA × PB = PC × PD.','v4_6'),
 anim:mvc('m4c2','Why the perpendicular bisects the chord','The folding proof, step by step.')+mvc('m4c4','Why equal chords are equally far','Spin one chord onto the other.')+mvc('m4c3','Finding the centre',''),
 checks:['m4a','m4b'],ex:['e4a','e4b','e4c','e4d','e4e','e4f'],game:'<div data-w="g4"></div>',
 t:['Using the whole chord instead of half of it in Pythagoras.','Forgetting to ask “same side or opposite sides?” for two parallel chords.','Thinking a perpendicular from any point bisects the chord.','Believing a longer chord is farther from the centre (it is nearer).']});
WG.g4=h=>quick(h,'📏 Chord Challenge',()=>{const T=pick([[5,3,4],[10,6,8],[13,5,12],[13,12,5],[15,9,12],[17,8,15],[25,7,24]]),t=pick(['c','d','r']);
 if(t=='c')return{q:`r = ${T[0]} cm, distance from centre = ${T[1]} cm. Chord length? (cm)`,a:2*T[2],w:`half-chord = √(${T[0]}² − ${T[1]}²) = ${T[2]}, chord = ${2*T[2]}.`};
 if(t=='d')return{q:`r = ${T[0]} cm, chord = ${2*T[2]} cm. Distance from centre? (cm)`,a:T[1],w:`d = √(${T[0]}² − ${T[2]}²) = ${T[1]}.`};
 return{q:`Chord = ${2*T[2]} cm, ${T[1]} cm from the centre. Radius? (cm)`,a:T[0],w:`r = √(${T[1]}² + ${T[2]}²) = ${T[0]}.`}});
}
