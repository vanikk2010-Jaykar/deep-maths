'use strict';
/* ================= MODULE 1 · Meet the circle ================= */
{
const O=[240,168],R=110;
/* c1 · what is a circle (goat + compass) */
const goat=(p,dir)=>`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${deg(dir).toFixed(1)})"><ellipse cx="0" cy="0" rx="15" ry="9" fill="#F8FAFC" stroke="#475569" stroke-width="2"/><circle cx="15" cy="-3" r="6" fill="#F8FAFC" stroke="#475569" stroke-width="2"/><path d="M17,-9 l4,-6 M13,-9 l-1,-7" stroke="#92400E" stroke-width="2"/><path d="M-9,8 v6 M9,8 v6" stroke="#475569" stroke-width="2.5"/></g>`;
MV.m1c1={title:'What is a circle',steps:[
 {c:'A goat is tied to a peg with a rope. The peg is the point <b>O</b>.',d:1.4},
 {c:'The goat walks round and round, always keeping the rope tight…',d:4.2},
 {c:'…and its path is a perfect round shape. Every point on the path is <b>exactly one rope-length</b> from O.',d:2.2},
 {c:'A compass does the same job: the needle is the peg, the pencil is the goat.',d:3.4},
 {c:'A <b>circle</b> is the set of all points in a plane at the <b>same distance</b> from a fixed point. The fixed point is the <b>centre</b>.',d:1.2}],
 keys:[4],
 draw:(k,t,p,T)=>{let s='';const peg=K.cen(O,p(0),'O');
  if(k<3){s+=G.fade(`<rect x="0" y="0" width="480" height="320" fill="#DCFCE7" opacity=".55"/>`,1);const a=k==0?90:90+360*p(1),g=on(O,R,a);s+=K.circle(O,R,k==0?0:p(1),'#15803D',4,90,'stroke-dasharray="2 9"');
   s+=G.seg(O,g,1,'#92400E',3)+goat(g,rad(-(a+90)));s+=peg;
   if(k==2){[20,140,250].forEach((b,i)=>{const q=on(O,R,b);s+=G.fade(G.seg(O,q,1,CK.rad,4)+K.len(O,q,'same',CK.rad,14),clamp(p(2)*2-i*.3,0,1))});s+=G.fade(K.circle(O,R,1,CK.circ,5),p(2))}}
  else{const a=k==3?90+360*p(3):90;s+=K.circle(O,R,k==3?p(3):1,CK.circ,5)+K.compass(O,R,a)+peg;
   if(k==4){s+=G.seg(O,on(O,R,30),1,CK.rad,4)+K.len(O,on(O,R,30),'radius',CK.rad,16)+G.pop(G.tag([240,26],'circle = all points at one distance from O',CK.circ),p(4),[240,26])}}
  return s}};
/* c2 · radius and diameter */
MV.m1c2={title:'Radius and diameter',steps:[
 {c:'Join the centre O to any point A on the circle. This segment is a <b>radius</b> (we write r).',d:1.6},
 {c:'Pick more points — each gives another radius. A circle has <b>unlimited</b> radii, and they are all equal.',d:2.4},
 {c:'Now draw a line from the circle, <b>through O</b>, to the other side. This is a <b>diameter</b> AB.',d:2},
 {c:'Slide the two halves apart: the diameter is made of two radii, OA and OB.',d:2.2},
 {c:'So <b>diameter = 2 × radius</b>, d = 2r. And r = d ÷ 2.',d:1.2}],keys:[4],
 draw:(k,t,p,T)=>{let s=K.circle(O,R,1)+K.cen(O);const A=on(O,R,200),B=on(O,R,20);
  if(k<=1){s+=G.seg(O,on(O,R,120),p(0),CK.rad,5)+G.fade(K.lab(on(O,R,120),O,'A')+K.len(O,on(O,R,120),'r',CK.rad),p(0));
   if(k==1)[30,75,165,210,255,300,340].forEach((a,i)=>s+=G.seg(O,on(O,R,a),clamp(p(1)*2.2-i*.18,0,1),CK.rad,3.5));}
  else{const sep=k>=3?(k==3?p(3):1):0,off=24*Math.sin(Math.min(1,sep)*PI);
   s+=G.seg(B,A,k==2?p(2):1,CK.chord,6);if(k>=3){const u=[0,-off];s+=G.move(G.seg(O,A,1,CK.rad,7)+K.len(O,A,'r',CK.rad,16),0,-off)+G.move(G.seg(O,B,1,CK.arc,7)+K.len(O,B,'r',CK.arc,16),0,off)}
   s+=K.lab(A,O,'A')+K.lab(B,O,'B');if(k==2&&p(2)>.9)s+=G.fade(K.len(A,B,'diameter d',CK.chord,-16),p(2));
   if(k==4)s+=G.pop(G.tag([240,26],'d = r + r = 2r',CK.chord),p(4),[240,26])}
  return s}};
/* c3 · inside, on, outside */
MV.m1c3={title:'Inside, on or outside',steps:[
 {c:'A circle splits the page into <b>three</b> parts.',d:1.6},
 {c:'Point A: measure OA. It is <b>shorter</b> than the radius → A is <b>inside</b> (in the interior).',d:2},
 {c:'Point B: OB is <b>exactly</b> the radius → B is <b>on</b> the circle.',d:2},
 {c:'Point C: OC is <b>longer</b> than the radius → C is <b>outside</b> (in the exterior).',d:2},
 {c:'Compare the distance from O with r: <b>&lt; r inside<br>= r on<br>&gt; r outside</b>.',d:1.2}],keys:[4],
 draw:(k,t,p)=>{let s='';if(k==0||k==4)s+=G.fade(`<rect width="480" height="320" fill="#F1F5F9"/>`+K.disc(O,R,'#6366F1',.16),k==0?p(0):1);s+=K.circle(O,R,1)+K.cen(O);
  const A=on(O,R*.55,140),B=on(O,R,35),Cc=on(O,R*1.35,-30);
  [[A,'A','inside',CK.chord,1],[B,'B','on',CK.arc,2],[Cc,'C','outside',CK.ang,3]].forEach(([P,n,w,col,i])=>{if(k<i)return;const a=k==i?p(i):1;s+=G.seg(O,P,a,col,5)+G.fade(K.pt(P,col)+G.t(add(P,[14,-14]),n,col,18)+G.tag(add(P,[0,i==3?28:-30]),`O${n} ${i==1?'<':i==2?'=':'>'} r · ${w}`,col),a)});
  if(k==4)s+=G.pop(G.tag([240,22],'distance from O vs r',CK.ink),p(4),[240,22]);return s}};
/* c4 · concentric & congruent */
MV.m1c4={title:'Concentric and congruent circles',steps:[
 {c:'Drop a stone in a pond. Ripples spread out — all with the <b>same centre</b>.',d:3},
 {c:'Circles with the same centre but different radii are <b>concentric</b> circles.',d:1.4},
 {c:'Now two bangles of the <b>same size</b>, lying in different places.',d:1.6},
 {c:'Slide one onto the other: they fit exactly. Circles with <b>equal radii</b> are <b>congruent</b>.',d:2.6},
 {c:'Concentric = same centre. Congruent = same radius.',d:1}],keys:[4],
 draw:(k,t,p,T)=>{let s='';if(k<=1){const c=[240,165];[0,1,2,3].forEach(i=>{const rr=clamp(p(0)*4-i,0,1)*(30+i*30);if(rr>2)s+=K.circle(c,rr,1,i%2?CK.circ:'#6366F1',3.5)});s+=K.cen(c,p(0));if(k==1)s+=G.pop(G.tag([240,28],'concentric · one centre',CK.circ),p(1),[240,28])}
  else{const r=62,c1=[130,170],c2=[350,170],m=k>=3?(k==3?p(3):1):0,cm=L2(c2,c1,ease(m));s+=K.circle(c1,r,1,CK.circ,6)+K.circle(cm,r,p(2),CK.arc,6)+G.seg(c1,on(c1,r,60),1,CK.rad,3)+G.seg(cm,on(cm,r,60),1,CK.rad,3)+K.len(c1,on(c1,r,60),'r')+K.len(cm,on(cm,r,60),'r');
   if(k>=3&&m>=1)s+=G.pop(G.tag([240,40],'they fit exactly → congruent',CK.arc),1,[240,40]);if(k==4)s+=G.tag([240,290],'same radius',CK.ink)}
  return s}};
/* ---------- Try-it widgets ---------- */
const SC=18;// px per cm
WG.v1_1=h=>{circLab(h,{controls:rng('r','Radius (cm)',3,7,6,1,' cm'),pts:{P:{a:60}},onVals:(v,P,g)=>{g.R=v.r*SC},
 draw:(P,v,g)=>{const r=v.r*SC,c=g.c;const a=angOf(c,P.P),Q=on(c,r,a);P.P=Q;return K.disc(c,r,CK.circ,.06)+K.circle(c,r,1,CK.circ,4)+G.seg(c,Q,1,CK.rad,4)+K.len(c,Q,'r = '+v.r+' cm',CK.rad,16)+K.cen(c)+K.pt(Q,CK.arc)},
 fix:(n,p,P,g)=>{const r=+$('[data-k=r]',h).value*SC;return on(g.c,r,angOf(g.c,p))},
 read:(P,v)=>`Drag the point round the circle. Its distance from O is <b>always ${v.r} cm</b>. ${chip('every point is '+v.r+' cm from O',true)}`})};
WG.v1_2=h=>{circLab(h,{controls:rng('r','Radius (cm)',2,6,5,0.5,' cm'),pts:{A:{a:160}},
 fix:(n,p,P,g)=>on(g.c,+$('[data-k=r]',h).value*SC,angOf(g.c,p)),
 draw:(P,v,g)=>{const r=v.r*SC,c=g.c,a=angOf(c,P.A),A=on(c,r,a),B=on(c,r,a+180);P.A=A;return K.circle(c,r,1,CK.circ,4)+G.seg(A,B,1,CK.chord,5)+G.seg(c,A,1,CK.rad,3)+K.len(c,A,'r',CK.rad,14)+K.lab(A,c,'A')+K.lab(B,c,'B')+K.cen(c)},
 read:(P,v)=>`radius r = <b>${v.r} cm</b><br>Diameter AB = <b>${fmt(2*v.r)} cm</b> = 2 × ${v.r}. Turn the diameter: it always goes through O and is always 2r.`})};
WG.v1_3=h=>{circLab(h,{pts:{P:{p:[300,120],free:true,col:CK.ang}},
 draw:(P,v,g)=>{const d=dist(P.P,g.c)/SC,r=g.R/SC,inS=d<r-0.08,onC=Math.abs(d-r)<=0.08;return K.disc(g.c,g.R,'#6366F1',.12)+K.circle(g.c,g.R,1,CK.circ,4)+K.cen(g.c)+G.dash(g.c,P.P,1,CK.ang,3)+K.len(g.c,P.P,'OP = '+d.toFixed(1)+' cm',CK.ang,14)},
 read:(P,v,g)=>{const d=dist(P.P,g.c)/SC,r=g.R/SC,onC=Math.abs(d-r)<=0.08;return `r = ${fmt(r)} cm<br>OP = <b>${d.toFixed(1)} cm</b> ${onC?chip('P is ON the circle (OP = r)',true):d<r?chip('P is INSIDE (OP < r)',true):chip('P is OUTSIDE (OP > r)',false)}<br><small>Tip: try to put P exactly on the circle — OP must equal ${fmt(r)} cm.</small>`}})};
WG.v1_4=h=>{circLab(h,{controls:rng('r1','Radius of circle 1',2,7,4,0.5,' cm')+rng('r2','Radius of circle 2',2,7,4,0.5,' cm'),pts:{Q:{p:[320,160],free:true,col:CK.arc}},c:[170,160],
 draw:(P,v,g)=>{const c=g.c,Q=P.Q;return K.circle(c,v.r1*SC,1,CK.circ,4)+K.circle(Q,v.r2*SC,1,CK.arc,4)+K.cen(c,1,'O')+K.pt(Q,CK.arc)+G.t(add(Q,[14,16]),"O′",CK.arc,16)},
 read:(P,v,g)=>{const same=dist(P.Q,g.c)<6,cong=Math.abs(v.r1-v.r2)<1e-9;return `${chip(same?'same centre → concentric':'different centres',same?true:undefined)} ${chip(cong?'equal radii → congruent':'radii differ',cong?true:undefined)} ${same&&cong?chip('both! the two circles are the same circle',true):''}<br><small>Drag O′ onto O, and move the sliders.</small>`}})};
const CMv=[
 ['What is a circle?','Everything in this chapter is about one shape. If you know exactly what makes a circle, every property will make sense.'],
 ['Radius and diameter','Almost every circle problem starts with “the radius is…” or “the diameter is…”. You must switch between them instantly.'],
 ['Inside, on or outside','Problems about tangents and chords ask where a point is. One comparison with r answers it.'],
 ['Concentric and congruent circles','Rings, paths round a park and two equal wheels all use these two words.']];
CM[1]=CMv;VIZ[1]=['v1_1','v1_2','v1_3','v1_4'];CHKAT[1]={1:'m1a',2:'m1b'};
KEY[1]=[['What is a circle?','All the points in a plane at the same distance (the radius) from a fixed point (the centre).','Goat on a rope: the rope stays the same length.'],
 ['How are d and r related?','d = 2r and r = d ÷ 2. A circle has unlimited radii — all equal.','Diameter given? Divide. Radius given? Double.'],
 ['When is P inside, on or outside a circle?','OP < r inside<br>OP = r on<br>OP > r outside.','Compare with the rope length.'],
 ['Concentric vs congruent?','Concentric: same centre. Congruent: same radius.','conCENTric = same CENTre.']];
CMX[1]={0:'A circle is the <b>curve</b> (the boundary) — not the flat region inside it. The region is called the circular region or disc.',1:'The radius is a line segment <em>and</em> a length. “Draw a radius” = a segment; “the radius is 5 cm” = its length.'};
Object.assign(CHK,{
 m1a:{q:'The diameter of a wheel is 56 cm. Its radius is',o:['112 cm','28 cm','56 cm','14 cm'],a:1,w:'r = d ÷ 2 = 56 ÷ 2 = 28 cm.'},
 m1b:{q:'A circle has radius 5 cm and OP = 4.9 cm. Where is P?',o:['Inside the circle','On the circle','Outside the circle','At the centre'],a:0,w:'4.9 < 5, so OP < r: P is in the interior.'}});
Object.assign(EX,{
 e1a:{q:'The radius of a circle is 7.5 cm. Find its diameter.',s:[['Recall','d = 2r.'],['Work','d = 2 × 7.5 = 15 cm.'],['Check','Half of 15 is 7.5 ✓.']]},
 e1b:{q:'O is the centre of a circle of radius 6 cm. OA = 4 cm, OB = 6 cm, OC = 8.5 cm. Where are A, B and C?',s:[['Compare','Compare each distance with r = 6.'],['A','4 < 6 → A is inside.'],['B','6 = 6 → B is on the circle.'],['C','8.5 > 6 → C is outside.']]},
 e1c:{q:'Two concentric circles have radii 9 cm and 5 cm. How wide is the ring between them?',s:[['Picture','Draw one radius of the big circle. It passes through the small circle.'],['Work','Width = 9 − 5 = 4 cm.'],['Why','Same centre, so the gap is the same all the way round.']]}});
MODS.push({n:1,title:'Meet the Circle',short:'Meet the circle',
 cov:['Definition: points at a fixed distance from the centre','Centre, radius (unlimited radii)','Diameter d = 2r','Interior, on and exterior points','Concentric and congruent circles'],
 wid:['Goat-and-compass movie','Compass lab','Diameter turner','Inside / on / outside detector','Concentric vs congruent lab','Game · Radius Rally'],
 hook:`<h3>Why is a wheel round?</h3><p>A wheel turns smoothly because every point on its rim is the <em>same distance</em> from the axle. That one idea — a fixed distance from a centre — is what a circle is. Let’s meet it properly.</p><div class="spark"><div><span>🕐</span>A clock: the hands are radii; they turn round the centre.</div><div><span>💍</span>Bangles of one size are congruent circles.</div><div><span>🚲</span>A bicycle wheel: every spoke is a radius.</div></div>`,
 unpack:[pf('Tie a goat to a peg. The goat walks with the rope tight. Its path is a <b>circle</b>; the peg is the <b>centre</b>.','A <b>circle</b> is the set of all points in a plane at a constant distance from a fixed point O, called the <b>centre</b>.'),
  pf('The rope is the <b>radius</b>. You can draw as many radii as you like — all the same length.','A <b>radius</b> joins the centre to any point on the circle. Its length is r. A circle has infinitely many radii.'),
  pf('A point is inside if it is closer than the rope, on the circle if it is exactly a rope away, outside if farther.','OP &lt; r → P in the interior<br>OP = r → P on the circle<br>OP &gt; r → P in the exterior.'),
  pf('Ripples in a pond share a centre: <b>concentric</b>. Two same-size bangles: <b>congruent</b>.','Concentric circles have the same centre. Congruent circles have equal radii (one fits exactly on the other).')],
 sandbox:sb('Compass lab','Change the radius and drag the pencil point.','v1_1')+sb('Inside or outside?','Drag P around. When is it exactly on the circle?','v1_3')+sb('Concentric or congruent?','Move the second centre and both radii.','v1_4'),
 anim:mvc('m1c1','What is a circle (replay)','The goat, the rope and the compass.')+mvc('m1c4','Concentric and congruent (replay)',''),
 checks:['m1a','m1b'],ex:['e1a','e1b','e1c'],game:'<div data-w="g1"></div>',
 t:['“A circle is the flat round region.” — it is the curve; the region is the disc.','Mixing up radius and diameter in word problems (“the wheel is 56 cm across” = diameter).','Thinking a point “near” the circle is on it — on means OP = r exactly.','Confusing concentric (same centre) with congruent (same size).']});
WG.g1=h=>quick(h,'🎯 Radius Rally',()=>{const t=pick(['d','r','p']);if(t=='d'){const r=pick([3.5,4,6,7,10.5,14,21]);return{q:`Radius = ${r} cm. Diameter = ? (cm)`,a:2*r,w:`d = 2 × ${r}.`}}if(t=='r'){const d=pick([9,14,22,28,35,56]);return{q:`Diameter = ${d} cm. Radius = ? (cm)`,a:d/2,w:`r = ${d} ÷ 2.`}}
 const r=pick([5,6,8]),d=pick([r-2,r,r+2]);return{q:`r = ${r} cm and OP = ${d} cm. Type 1 if P is inside, 2 if on, 3 if outside.`,a:d<r?1:d==r?2:3,w:d<r?'OP < r → inside.':d==r?'OP = r → on.':'OP > r → outside.'}});
}
