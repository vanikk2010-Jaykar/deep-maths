'use strict';
/* ================= MODULE 2 · Parts of a circle ================= */
{
const O=[240,170],R=112;
/* c1 chord & longest chord */
MV.m2c1={title:'Chords and the longest chord',steps:[
 {c:'Pick two points A and B <b>on</b> the circle and join them. This segment is a <b>chord</b>.',d:1.6},
 {c:'Keep A still and slide B round. Watch the chord grow…',d:3.6},
 {c:'…it is longest when it passes <b>through the centre</b>. That chord is the <b>diameter</b>.',d:1.6},
 {c:'Keep sliding: it gets shorter again. Every other chord is shorter than the diameter.',d:2.6},
 {c:'The <b>diameter is the longest chord</b> of a circle.',d:1}],keys:[4],
 draw:(k,t,p,T)=>{let s=K.circle(O,R,1)+K.cen(O);const A=on(O,R,200);let b=k<=0?250:k==1?250+130*ease(t):k==2?380:k==3?380+90*ease(t):470;if(k>=4)b=380;const B=on(O,R,b),L=dist(A,B)/R*5;
  s+=G.seg(A,B,k==0?p(0):1,Math.abs(b-380)<1?CK.chord:CK.chord,6)+K.pt(A)+K.pt(B,CK.arc)+K.lab(A,O,'A')+K.lab(B,O,'B');
  s+=G.tag([400,40],'AB = '+L.toFixed(1)+' cm',CK.chord);
  if(k==2||k==4)s+=G.pop(G.tag([240,300],'through O → diameter · longest!',CK.ang),k==2?p(2):p(4),[240,300]);return s}};
/* c2 arcs */
MV.m2c2={title:'Arcs: minor, major and semicircle',steps:[
 {c:'Two points A and B cut the circle into <b>two pieces</b>. Each piece is an <b>arc</b>.',d:1.8},
 {c:'The smaller piece is the <b>minor arc</b> AQB. Its angle at the centre is less than 180°.',d:2},
 {c:'The bigger piece is the <b>major arc</b> APB — angle at the centre more than 180°. We use a third letter to say which arc we mean.',d:2},
 {c:'Move B until AB is a diameter: the two arcs become equal. Each is a <b>semicircle</b> (exactly half the circle).',d:2.6},
 {c:'Minor arc &lt; half<br>Semicircle = half<br>Major arc &gt; half.',d:1}],keys:[4],
 draw:(k,t,p)=>{let s='';const a0=200,b=k<3?310:310+(380-310)*ease(k==3?t:1),sw=b-a0;const A=on(O,R,a0),B=on(O,R,b);
  s+=K.circle(O,R,1,'#CBD5E1',4);
  if(k>=1)s+=G.fade(K.arc(O,R,a0,sw,CK.arc,9),k==1?p(1):1);
  if(k>=2)s+=G.fade(K.arc(O,R,b,360-sw,CK.circ,9),k==2?p(2):1);
  if(k==0)s+=K.circle(O,R,1,CK.circ,4);
  s+=K.cen(O)+K.pt(A)+K.pt(B)+K.lab(A,O,'A')+K.lab(B,O,'B');
  if(k>=1&&k<3){const Q=on(O,R,(a0+b)/2),P=on(O,R,(a0+b)/2+180);s+=K.pt(Q,CK.arc)+K.lab(Q,O,'Q',18,CK.arc)+G.seg(O,A,1,CK.rad,2.5)+G.seg(O,B,1,CK.rad,2.5)+K.ang(O,A,B,dg(sw),1,26,CK.arc);
   if(k==2)s+=K.pt(P,CK.circ)+K.lab(P,O,'P',18,CK.circ)+G.tag([395,38],'major arc APB',CK.circ);s+=G.tag([92,38],'minor arc AQB',CK.arc)}
  if(k>=3){s+=G.seg(A,B,1,CK.chord,3);if(Math.abs(sw-180)<1)s+=G.pop(G.tag([240,30],'two semicircles',CK.ang),k==3?p(3):1,[240,30])}return s}};
/* c3 sector & segment */
MV.m2c3={title:'Sector and segment',steps:[
 {c:'Cut along <b>two radii</b>: you get a slice of pizza. That region is a <b>sector</b>: radius + arc + radius.',d:2.4},
 {c:'Now cut along a <b>chord</b> instead — like slicing off the edge of a watermelon. The region between the chord and the arc is a <b>segment</b>.',d:2.4},
 {c:'The small piece is the <b>minor segment</b>; the big piece is the <b>major segment</b>.',d:2},
 {c:'Sector: bounded by 2 radii + arc. Segment: bounded by a chord + arc.',d:1}],keys:[3],
 draw:(k,t,p)=>{let s='';const c1=[130,170],c2=[355,170],r=88;
  s+=K.circle(c1,r,1)+K.cen(c1,1,'O');s+=K.sector(c1,r,20,70,CK.arc,.55*p(0))+G.seg(c1,on(c1,r,20),p(0),CK.rad,4)+G.seg(c1,on(c1,r,90),p(0),CK.rad,4)+G.fade(K.arc(c1,r,20,70,CK.arc,6)+G.tag([130,40],'sector',CK.arc),p(0));
  if(k>=1){s+=K.circle(c2,r,1)+K.cen(c2,1,'O');const A=on(c2,r,200),B=on(c2,r,340);s+=K.segment(c2,r,200,140,CK.arc,.55*p(1))+G.seg(A,B,p(1),CK.chord,5)+G.fade(G.tag([355,300],'minor segment',CK.arc),p(1));
   if(k>=2)s+=G.fade(K.segment(c2,r,340,220,'#7C3AED',.22)+G.tag([355,40],'major segment',CK.circ),p(2))}
  return s}};
/* c4 lines and a circle */
MV.m2c4={title:'Secant and tangent',steps:[
 {c:'A straight line moves towards a circle. Far away, it has <b>no common point</b> with the circle.',d:2},
 {c:'It comes closer… and <b>just touches</b> the circle at one point. This line is a <b>tangent</b>; the point is the <b>point of contact</b>.',d:2.4},
 {c:'Closer still: now it cuts the circle at <b>two</b> points. This line is a <b>secant</b>.',d:2},
 {c:'0 points: non-intersecting<br>1 point: tangent<br>2 points: secant. A line can never meet a circle at 3 points!',d:1}],keys:[1,3],
 draw:(k,t,p)=>{let s=K.circle(O,R,1)+K.cen(O);const d=k==0?R+70-40*ease(t):k==1?R+30-30*ease(t):k==2?R-55*ease(t):R-55;const y=O[1]-d;
  s+=G.seg([40,y],[440,y],1,k>=1&&Math.abs(d-R)<1?CK.tan:CK.chord,4);
  if(d<R-.5){const hx=Math.sqrt(R*R-d*d);s+=K.pt([O[0]-hx,y],CK.ang,6)+K.pt([O[0]+hx,y],CK.ang,6)+G.tag([365,y-24],'secant · 2 points',CK.chord)}
  else if(Math.abs(d-R)<.5){s+=K.pt([O[0],y],CK.ang,7)+G.tag([365,y-24],'tangent · 1 point',CK.tan)+G.t([O[0],y-18],'point of contact',CK.ang,14)}
  else s+=G.tag([365,y-24],'no common point',CK.mute);return s}};
/* ---------- Try-it widgets ---------- */
const SC=18;
WG.v2_1=h=>circLab(h,{r:100,pts:{A:{a:200},B:{a:290}},draw:(P,v,g)=>{const thr=Math.abs(nrm(angOf(g.c,P.A)-angOf(g.c,P.B))-180)<2;return K.circle(g.c,g.R,1)+G.seg(P.A,P.B,1,thr?CK.ang:CK.chord,5)+K.cen(g.c)+K.lab(P.A,g.c,'A')+K.lab(P.B,g.c,'B')},
 read:(P,v,g)=>{const L=dist(P.A,P.B)/SC,D=2*g.R/SC,thr=Math.abs(nrm(angOf(g.c,P.A)-angOf(g.c,P.B))-180)<2;return`chord AB = <b>${L.toFixed(1)} cm</b><br>Diameter = <b>${D.toFixed(1)} cm</b> ${thr?chip('AB passes through O: it IS the diameter — the longest chord',true):chip('shorter than the diameter',undefined)}`}});
WG.v2_2=h=>circLab(h,{r:100,pts:{A:{a:200},B:{a:320}},draw:(P,v,g)=>{const a=angOf(g.c,P.A),b=angOf(g.c,P.B),sw=nrm(b-a),mn=Math.min(sw,360-sw);const st=sw<=180?a:b,sw2=sw<=180?sw:360-sw;
 return K.circle(g.c,g.R,1,'#CBD5E1',3)+K.arc(g.c,g.R,st,sw2,CK.arc,9)+K.arc(g.c,g.R,st+sw2,360-sw2,CK.circ,6)+G.seg(g.c,P.A,1,CK.rad,2.5)+G.seg(g.c,P.B,1,CK.rad,2.5)+K.cen(g.c)+K.lab(P.A,g.c,'A')+K.lab(P.B,g.c,'B')},
 read:(P,v,g)=>{const sw=nrm(angOf(g.c,P.B)-angOf(g.c,P.A)),mn=Math.min(sw,360-sw);return Math.abs(mn-180)<1.5?chip('both arcs are semicircles (180° each)',true):`<span style="color:#B45309">■</span> minor arc: angle at O = <b>${dg(mn)}</b> (less than 180°) &nbsp; <span style="color:#7C3AED">■</span> major arc: <b>${dg(360-mn)}</b> (more than 180°)`}});
WG.v2_3=h=>circLab(h,{r:100,controls:sel('mode','Show',[['sec','Sector'],['seg','Segment']],'sec'),pts:{A:{a:210},B:{a:320}},draw:(P,v,g)=>{const a=angOf(g.c,P.A),sw=nrm(angOf(g.c,P.B)-a);let s=K.circle(g.c,g.R,1);
 if(v.mode=='sec')s+=K.sector(g.c,g.R,a,sw,CK.arc,.5)+G.seg(g.c,P.A,1,CK.rad,4)+G.seg(g.c,P.B,1,CK.rad,4);else s+=K.segment(g.c,g.R,a,sw,CK.arc,.5)+G.seg(P.A,P.B,1,CK.chord,4);return s+K.arc(g.c,g.R,a,sw,CK.arc,6)+K.cen(g.c)+K.lab(P.A,g.c,'A')+K.lab(P.B,g.c,'B')},
 read:(P,v,g)=>{const sw=nrm(angOf(g.c,P.B)-angOf(g.c,P.A));return v.mode=='sec'?`Sector = radius OA + arc AB + radius OB. Angle of the sector: <b>${dg(sw)}</b>. ${sw<180?chip('minor sector'):chip('major sector')}`:`Segment = chord AB + arc AB. ${sw<180?chip('minor segment'):sw>180?chip('major segment'):chip('a semicircular region')}`}});
WG.v2_4=h=>{const {svg,rd}=mk(h,{w:460,h:320,controls:rng('d','Distance of the line from O (cm)',0,9,8,0.1,' cm')});const c=[230,175],r=5.5*SC;
 live(h,v=>{const d=v.d*SC,y=c[1]-d;let s=K.circle(c,r,1)+K.cen(c)+G.dash(c,[c[0],y],1,CK.ang,2.5)+G.t([c[0]+30,(c[1]+y)/2],'d',CK.ang,16);let n=0;
  if(v.d<5.5-0.05){const hx=Math.sqrt(r*r-d*d);s+=K.pt([c[0]-hx,y],CK.ang,6)+K.pt([c[0]+hx,y],CK.ang,6);n=2}else if(Math.abs(v.d-5.5)<=0.05){s+=K.pt([c[0],y],CK.ang,7);n=1}
  s+=G.seg([20,y],[440,y],1,n==1?CK.tan:CK.chord,4);svg.innerHTML=s;rd.innerHTML=`radius r = 5.5 cm<br>Distance d = <b>${v.d.toFixed(1)} cm</b> → ${n==2?chip('d < r: SECANT, 2 common points',true):n==1?chip('d = r: TANGENT, 1 point of contact',true):chip('d > r: no common point',undefined)}`})};
CM[2]=[['Chords — and the longest one','Chords are everywhere in circle problems. Knowing the diameter is the longest stops silly answers.'],
 ['Arcs: minor, major, semicircle','Angles in a circle “stand on” arcs. You must be able to say which arc you mean.'],
 ['Sector and segment','Pizza slice or watermelon edge? Area questions and book definitions depend on this difference.'],
 ['Secant, tangent and non-intersecting lines','Tangents are a whole module later on. Here you meet them for the first time.']];
VIZ[2]=['v2_1','v2_2','v2_3','v2_4'];CHKAT[2]={0:'m2a',2:'m2b'};
KEY[2]=[['What is a chord? Which chord is longest?','A segment joining two points on the circle. The diameter (through the centre) is the longest chord.','Through the middle = longest.'],
 ['Minor arc, major arc, semicircle?','Minor: angle at the centre < 180°. Major: > 180°. Semicircle: exactly half (180°).','Use 3 letters (APB) for the major arc.'],
 ['Sector vs segment?','Sector: two radii + an arc (pizza slice). Segment: a chord + an arc.','SECtor has the CEntre; SEGment has a chord.'],
 ['Secant vs tangent?','Secant cuts the circle at 2 points. Tangent touches it at exactly 1 point (the point of contact).','Tangent = “tangere” = to touch.']];
CMX[2]={0:'A chord joins two points <b>on</b> the circle. A radius starts at the centre — so a radius is not a chord.',2:'A segment does <b>not</b> touch the centre (unless it is a semicircle); a sector always has its corner at the centre.'};
Object.assign(CHK,{
 m2a:{q:'Which statement is TRUE?',o:['A radius is a chord','Every chord passes through the centre','The diameter is the longest chord','A chord can be longer than the diameter'],a:2,w:'Only chords through the centre are diameters, and they are the longest. A radius has one end at the centre, so it is not a chord.'},
 m2b:{q:'A region bounded by two radii and an arc is a',o:['segment','sector','semicircle','chord'],a:1,w:'Two radii + arc = sector (a pizza slice). Chord + arc = segment.'}});
Object.assign(EX,{
 e2a:{q:'The radius of a circle is 6 cm. Can it have a chord of length 13 cm?',s:[['Recall','The longest chord is the diameter.'],['Work','Diameter = 2 × 6 = 12 cm.'],['Answer','13 cm > 12 cm, so no chord can be 13 cm long.']]},
 e2b:{q:'A and B divide a circle so that ∠AOB = 100°. What are the angles of the minor and major arcs?',s:[['Minor arc','It goes the short way: 100°.'],['Major arc','360° − 100° = 260°.'],['Name it','Minor arc AQB, major arc APB (use a third letter).']]}});
MODS.push({n:2,title:'Parts of a Circle',short:'Parts of a circle',
 cov:['Chord; diameter is the longest chord','Arc: minor, major, semicircle; notation','Sector vs segment (minor / major)','Non-intersecting line, secant, tangent, point of contact'],
 wid:['Chord stretcher','Arc explorer','Sector / segment shader','Line-meets-circle slider','Game · Parts Detective'],
 hook:`<h3>Cut a pizza, cut a watermelon</h3><p>Slice a pizza from the middle and you get <em>sectors</em>. Slice the edge off a watermelon and you get a <em>segment</em>. A rainbow is an <em>arc</em>. Every part of a circle has a name — and the names tell you which rule to use.</p><div class="spark"><div><span>🍕</span>A pizza slice is a sector: two radii and an arc.</div><div><span>🌈</span>A rainbow is an arc — here exactly a semicircle.</div><div><span>🍉</span>A cut-off watermelon edge is a segment: a chord and an arc.</div></div>`,
 unpack:[pf('Join two points on the circle: that is a <b>chord</b>. Make it pass through the centre and it becomes the longest chord: the <b>diameter</b>.','Chord: a line segment joining two points of a circle. A chord through the centre is a diameter; the diameter is the longest chord.'),
  pf('Two points split the circle into two <b>arcs</b>. Small one = <b>minor arc</b>, big one = <b>major arc</b>, exactly half = <b>semicircle</b>.','Arc: a part of a circle. Minor arc AQB: central angle &lt; 180°. Major arc APB: central angle &gt; 180°. Semicircle: 180°. Written with ⌒ over the letters.'),
  pf('A pizza slice (two radii + arc) is a <b>sector</b>. A piece cut off by a chord (chord + arc) is a <b>segment</b>.','Sector: region bounded by two radii and an arc. Segment: region between a chord and an arc (minor or major segment).'),
  pf('A line can miss a circle, <b>touch</b> it at one point (tangent) or <b>cut</b> it at two points (secant).','Secant: a line meeting the circle at two distinct points. Tangent: a line meeting it at exactly one point, the point of contact.')],
 sandbox:sb('Chord stretcher','Drag A and B. When is the chord longest?','v2_1')+sb('Arc explorer','Drag A and B and watch the two arcs.','v2_2')+sb('Line meets circle','Slide the line closer.','v2_4'),
 anim:mvc('m2c1','The longest chord (replay)','')+mvc('m2c4','From secant to tangent (replay)',''),
 checks:['m2a','m2b'],ex:['e2a','e2b'],game:'<div data-w="gParts"></div>',
 t:['Calling a radius a chord.','Mixing sector (two radii) with segment (a chord).','Thinking the minor arc means “less than 90°” — it means less than 180°.','Thinking a line can cut a circle at 3 points.']});
}
