'use strict';
/* =====================================================================
   Real life → shape → maths.
   · PH3      the 3D pictures of real objects, with a "spot the shape" overlay
              drawn in the picture's own coordinates (viewBox 320 × 200)
   · HOOK     one real-life hook at the start of every lesson
   · liveCard "Where does this live?" / "Thinking puzzle" strip on practice questions
   ===================================================================== */
const P3=(c,r,a)=>on(c,r,a);
const PH3={
 clock:{bg:['#FFF7D6','#F3E3B5'],alt:'A shiny round wall clock with a red centre pin and one hand',
  shape:()=>{const c=[160,100];return K.circle(c,77,1,OV.c,5)+aln(c,P3(c,77,30),OV.r,5)+K.cen(c,1,'centre')},tag:'centre · radius'},
 bangles:{bg:['#FAF0EF','#EDC8C5'],alt:'Three glass bangles of the same size: pink, gold and purple',
  shape:()=>[[79,100],[160,100],[241,100]].map((c,i)=>K.circle(c,53,1,i==1?OV.a:OV.c,4)+aln(c,P3(c,53,270),OV.r,4)).join(''),tag:'congruent circles (same radius)'},
 wheel:{bg:['#E3EDF4','#C9DCE9'],alt:'A bicycle wheel with a silver hub and many spokes',
  shape:()=>{const c=[160,100];return K.circle(c,72,1,OV.c,5)+[60,120,240,300].map(a=>aln(c,P3(c,72,a),OV.r,4)).join('')+aln(P3(c,72,180),P3(c,72,0),OV.ch,5)},tag:'many radii · a diameter'},
 pizza:{bg:['#FBF6EA','#F3E3B5'],alt:'A pizza cut into slices, with one slice pulled out',
  shape:()=>{const c=[172,97];return K.sector(c,82,0,50,OV.a,.5)+K.arc(c,82,0,50,OV.a,5)+aln(c,P3(c,82,0),OV.r,4)+aln(c,P3(c,82,50),OV.r,4)},tag:'sector = a slice'},
 rainbow:{bg:['#F0F5F9','#C9DCE9'],alt:'A rainbow shaped like half a circle, with clouds at both ends',
  shape:()=>{const c=[160,145];return K.arc(c,108,0,180,OV.a,6)+aln([40,145],[280,145],OV.ch,4,'stroke-dasharray="8 6"')+K.cen(c,1,'')},tag:'arc (here: a semicircle)'},
 watermelon:{bg:['#E9F3F2','#AED4D1'],alt:'A watermelon piece cut off by one straight cut',
  shape:()=>`<path d="M49,45 A111.8,111.8 0 1 0 271,45 Z" fill="${OV.a}" fill-opacity=".45"/>`+aln([49,45],[271,45],OV.ch,6),tag:'segment: between a chord and an arc'},
 trundle:{bg:['#F7FEE7','#D9F99D'],alt:'A measuring wheel standing on a long ruler',
  shape:()=>{const c=[160,114],r=65,sw=130;return K.circle(c,r,1,OV.c,4)+K.arc(c,r,270,sw,OV.a,6)+aln([160,184],[160+2*PI*r*sw/360,184],OV.a,6)},tag:'one turn = one circumference'},
 dartboard:{bg:['#EEF1F6','#C9D3E2'],alt:'A colourful dartboard with rings that share one centre',
  shape:()=>`<path d="M99,100 a61,61 0 1,0 122,0 a61,61 0 1,0 -122,0 M116,100 a44,44 0 1,0 88,0 a44,44 0 1,0 -88,0" fill="${OV.a}" fill-opacity=".55" fill-rule="evenodd"/>`+K.circle([160,100],61,1,OV.c,4)+K.circle([160,100],44,1,OV.c,4),tag:'ring: area = πR² − πr²'},
 park:{bg:['#E9F3F2','#AED4D1'],alt:'A round park seen from above, with a fountain in the middle and a circular path',
  shape:()=>{const c=[160,100];return K.circle(c,74,1,OV.c,4)+K.circle(c,54,1,OV.c,4)+aln(c,P3(c,74,30),OV.r,4)+K.cen(c,1,'')},tag:'concentric circles · a circular path'},
 window:{bg:['#FBF6EA','#F3E3B5'],alt:'A round window with two equal wooden bars across it',
  shape:()=>{const c=[160,100],h=Math.sqrt(58.5*58.5-410);return K.circle(c,58.5,1,OV.c,4)+aln([160-h,79.5],[160+h,79.5],OV.ch,5)+aln([160-h,120.5],[160+h,120.5],OV.ch,5)+aln(c,[160,79.5],OV.r,4,'stroke-dasharray="5 4"')+aln(c,[160,120.5],OV.r,4,'stroke-dasharray="5 4"')+K.cen(c,1,'')},tag:'equal chords are equally far from the centre'},
 ferris:{bg:['#EEF1F6','#C9D3E2'],alt:'A Ferris wheel with eight coloured cabins',
  shape:()=>{const c=[160,85],r=80;return K.circle(c,r,1,OV.c,4)+aln(P3(c,r,45),P3(c,r,135),OV.ch,5)+aln(P3(c,r,225),P3(c,r,315),OV.ch,5)+aln(c,P3(c,r*Math.SQRT1_2,90),OV.r,3,'stroke-dasharray="5 4"')+aln(c,P3(c,r*Math.SQRT1_2,270),OV.r,3,'stroke-dasharray="5 4"')},tag:'chords between seats'},
 arch:{bg:['#EEF1F6','#E1E7F0'],alt:'A stone archway covered with flowers',
  shape:()=>{const c=[160,82],r=46,A=P3(c,r,165),B=P3(c,r,105),C=P3(c,r,35);const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
   const bis=(p,q)=>{const m=mid(p,q);return aln(m,c,OV.g,3,'stroke-dasharray="5 4"')};
   return K.arc(c,r,0,180,OV.a,5)+aln(A,B,OV.ch,4)+aln(B,C,OV.ch,4)+bis(A,B)+bis(B,C)+K.cen(c,1,'centre?')},tag:'find the centre of an arch'},
 theatre:{bg:['#EEF1F6','#C9D3E2'],alt:'An open-air theatre with rows of seats curving round a stage',
  shape:()=>{const c=[160,102],r=50,A=[122.5,135],B=[197.5,135];let o='';[150,90,30].forEach(a=>{const p=P3(c,r,a);o+=aln(p,A,OV.g,3)+aln(p,B,OV.g,3)});
   return K.arc(c,r,-41.4,262.8,OV.c,4)+o+aln(A,B,OV.ch,5)},tag:'every seat on the arc sees the stage at the same angle'},
 goal:{bg:['#E9F3F2','#AED4D1'],alt:'A football pitch from above with a goal and three balls on a curved line',
  shape:()=>{const c=[160,107.6],r=68.6,A=[106,150],B=[214,150];let o='';[140,90,40].forEach(a=>{const p=P3(c,r,a);o+=aln(p,A,OV.g,3)+aln(p,B,OV.g,3)});
   return K.arc(c,r,-38.1,256.2,OV.c,4)+o+aln(A,B,OV.ch,5)},tag:'same shooting angle anywhere on the arc'},
 protractor:{bg:['#FBF6EA','#F3E3B5'],alt:'A clear plastic protractor shaped like half a circle',
  shape:()=>{const c=[160,160],r=129,A=[31,160],B=[289,160],P=P3(c,r,120);return aln(A,B,OV.ch,5)+aln(A,P,OV.g,5)+aln(B,P,OV.g,5)+S.rt(P,A,B,12)},tag:'angle in a semicircle = 90°'},
 table:{bg:['#FBF6EA','#F3E3B5'],alt:'A round wooden table seen from above, with four chairs touching its edge',
  shape:()=>{const c=[160,100],Q=[90,0,270,180].map(a=>P3(c,68,a));return K.circle(c,68,1,OV.c,4)+G.fillp(Q,OV.a,.35)+`<polygon points="${pts(Q)}" fill="none" stroke="${OV.ch}" stroke-width="4"/>`},tag:'four corners on a circle: a cyclic quadrilateral'},
 plate:{bg:['#F7F3EC','#E6E0D6'],alt:'A square cake on a round plate, its corners touching the rim',
  shape:()=>{const Q=[[100,41],[220,41],[220,159],[100,159]];return K.circle([160,100],85,1,OV.c,4)+`<polygon points="${pts(Q)}" fill="none" stroke="${OV.ch}" stroke-width="4"/>`+aln(Q[0],Q[2],OV.g,4)+aln(Q[1],Q[3],OV.g,4)+K.cen([160,100],1,'')},tag:'a square in a circle: its diagonals are diameters'},
 road:{bg:['#E3EDF4','#C9DCE9'],alt:'A wheel standing on a flat road, with a spoke pointing straight down',
  shape:()=>{const c=[160,100],T=[160,177.5];return K.circle(c,77.5,1,OV.c,4)+aln([30,177.5],[290,177.5],OV.t,6)+aln(c,T,OV.r,5)+S.rt(T,c,[290,177.5],12)},tag:'the road is a tangent: radius ⟂ road'},
 pulley:{bg:['#F1ECE3','#D4CCC0'],alt:'Two pulley wheels of different sizes joined by a belt',
  shape:()=>{const C1=[91,100],r1=67,C2=[253.5,100],r2=42,d=C2[0]-C1[0],k=(r1-r2)/d,h=Math.sqrt(1-k*k);let o='';
   [-1,1].forEach(s=>{const T1=[C1[0]+r1*k,C1[1]+s*r1*h],T2=[C2[0]+r2*k,C2[1]+s*r2*h];o+=aln(T1,T2,OV.t,6)+aln(C1,T1,OV.r,4)+aln(C2,T2,OV.r,4)+S.rt(T1,C1,T2,10)+S.rt(T2,C2,T1,9)});
   return K.circle(C1,r1,1,OV.c,3)+K.circle(C2,r2,1,OV.c,3)+o},tag:'a belt is a common tangent'},
 ringtoss:{bg:['#FBF6EA','#F3E3B5'],alt:'A ring-toss game: a ring lying round a wooden pole',
  shape:()=>`<ellipse cx="174" cy="131" rx="46" ry="25" fill="none" stroke="${OV.c}" stroke-width="5"/>`+aln([151,35],[151,128],OV.t,5)+aln([171,35],[171,128],OV.t,5),tag:'the pole touches the ring like tangents'}};
/* ---------- pictures drawn here, for ideas none of the 3D pictures shows ---------- */
const tP=(P,c,r,s)=>{const d=Math.hypot(c[0]-P[0],c[1]-P[1]),a=Math.atan2(c[1]-P[1],c[0]-P[0]),t=Math.asin(r/d),L=Math.sqrt(d*d-r*r),b=a+s*t;return[P[0]+L*Math.cos(b),P[1]+L*Math.sin(b)]};
const chordThru=(c,r,P,deg)=>{const u=[Math.cos(deg*PI/180),-Math.sin(deg*PI/180)],w=[P[0]-c[0],P[1]-c[1]],b=w[0]*u[0]+w[1]*u[1],q=w[0]*w[0]+w[1]*w[1]-r*r,s=Math.sqrt(b*b-q);return[[P[0]+(-b+s)*u[0],P[1]+(-b+s)*u[1]],[P[0]+(-b-s)*u[0],P[1]+(-b-s)*u[1]]]};
const XP={
 coins:{bg:['#FBF6EA','#F3E3B5'],alt:'Two gold coins lying side by side, just touching',
  draw:()=>{const coin=(c,r)=>`<circle cx="${c[0]+3}" cy="${c[1]+5}" r="${r}" fill="#0002"/><circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="url(#xpGold)" stroke="#8A6416" stroke-width="3"/><circle cx="${c[0]}" cy="${c[1]}" r="${r*.8}" fill="none" stroke="#B3841F" stroke-width="2" stroke-dasharray="3 4"/><text x="${c[0]}" y="${c[1]+r*.25}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="${r*.75}" fill="#8A6416" opacity=".8">₹</text>`;
   return`<defs><radialGradient id="xpGold" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#F7EDD4"/><stop offset=".55" stop-color="#DDB14A"/><stop offset="1" stop-color="#B3841F"/></radialGradient></defs>`+coin([112,100],62)+coin([229,100],55)},
  shape:()=>{const A=[112,100],B=[229,100],T=[174,100];return K.circle(A,62,1,OV.c,4)+K.circle(B,55,1,OV.c,4)+aln(A,T,OV.r,5)+aln(T,B,OV.a,5)+G.dot(A,'#2A2433',5)+G.dot(B,'#2A2433',5)+G.dot(T,OV.g,6)},tag:'touching circles: d = r₁ + r₂'},
 frame:{bg:['#EEF1F6','#C9D3E2'],alt:'A round mirror fitted snugly inside a square wooden frame, touching all four sides',
  draw:()=>`<defs><linearGradient id="xpWood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B3841F"/><stop offset="1" stop-color="#6E5012"/></linearGradient><radialGradient id="xpGlass" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#C9DCE9"/><stop offset="1" stop-color="#9FC0D8"/></radialGradient></defs><rect x="58" y="-2" width="204" height="204" rx="8" fill="#0002"/><rect x="62" y="2" width="196" height="196" rx="8" fill="url(#xpWood)"/><rect x="80" y="20" width="160" height="160" fill="#F7EDD4"/><circle cx="160" cy="100" r="78" fill="url(#xpGlass)" stroke="#6B6372" stroke-width="4"/><path d="M122,72 q18,-22 46,-24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`,
  shape:()=>{const c=[160,100],T=[[160,20],[240,100],[160,180],[80,100]];return`<rect x="80" y="20" width="160" height="160" fill="none" stroke="${OV.t}" stroke-width="5"/>`+K.circle(c,80,1,OV.c,4)+T.map(t=>aln(c,t,OV.r,4)+G.dot(t,OV.g,5)).join('')+aln([80,20],[160,20],OV.a,6)+aln([80,20],[80,100],OV.a,6)},tag:'every side is a tangent'},
 cone:{bg:['#FAF0EF','#EDC8C5'],alt:'An ice-cream cone: a round scoop sitting in a cone whose two straight edges touch the scoop',
  draw:()=>{const O=[160,74],r=50,P=[160,192],T1=tP(P,O,r,1),T2=tP(P,O,r,-1);let w='';for(let i=-6;i<=6;i++){w+=`<line x1="${160+i*14}" y1="70" x2="${160+i*14+60}" y2="200" stroke="#8A6416" stroke-width="1.5" opacity=".5"/><line x1="${160+i*14}" y1="70" x2="${160+i*14-60}" y2="200" stroke="#8A6416" stroke-width="1.5" opacity=".5"/>`}
   return`<defs><clipPath id="xpCone"><polygon points="${pts([P,T1,T2])}"/></clipPath><radialGradient id="xpScoop" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#FAF0EF"/><stop offset=".6" stop-color="#DFA29E"/><stop offset="1" stop-color="#B5414F"/></radialGradient></defs><polygon points="${pts([P,T1,T2])}" fill="#DDB14A"/><g clip-path="url(#xpCone)">${w}</g><circle cx="${O[0]}" cy="${O[1]}" r="${r}" fill="url(#xpScoop)"/><circle cx="142" cy="56" r="4" fill="#fff"/><circle cx="172" cy="48" r="3" fill="#34507A"/><circle cx="182" cy="80" r="3" fill="#2C7A78"/><circle cx="150" cy="92" r="3" fill="#D4A02A"/>`},
  shape:()=>{const O=[160,74],r=50,P=[160,192],T1=tP(P,O,r,1),T2=tP(P,O,r,-1);return K.circle(O,r,1,OV.c,4)+aln(P,T1,OV.t,6)+aln(P,T2,OV.t,6)+aln(O,T1,OV.r,4)+aln(O,T2,OV.r,4)+S.rt(T1,O,P,9)+S.rt(T2,O,P,9)+G.dot(P,OV.g,6)},tag:'two tangents from one point are equal'},
 tower:{bg:['#E3EDF4','#9FC0D8'],alt:'A lighthouse standing on the curved Earth, with a line of sight that just touches the horizon',
  draw:()=>{const c=[100,395],r=260;return`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="#4A7FA8"/><circle cx="${c[0]}" cy="${c[1]}" r="${r-6}" fill="#6E9DC0" opacity=".6"/><path d="M60,140 q40,-12 80,0 l0,10 h-80z" fill="#256866"/><polygon points="92,136 108,136 104,92 96,92" fill="#F7F3EC" stroke="#3D3646" stroke-width="2"/><rect x="93" y="106" width="14" height="8" fill="#B0573A"/><rect x="94" y="122" width="12" height="7" fill="#B0573A"/><rect x="92" y="80" width="16" height="12" rx="2" fill="#F3E3B5" stroke="#3D3646" stroke-width="2"/><path d="M90,80 L100,70 L110,80z" fill="#B0573A"/><circle cx="100" cy="86" r="3" fill="#D4A02A"/>`},
  shape:()=>{const c=[100,395],r=260,P=[100,86],T=tP(P,c,r,-1);return K.arc(c,r,40,100,OV.c,4)+aln(P,T,OV.t,5)+aln(c,T,OV.r,4)+aln(c,P,OV.a,3,'stroke-dasharray="6 5"')+S.rt(T,c,P,10)+G.dot(P,OV.g,6)+G.dot(T,OV.g,6)},tag:'tangent length = √(d² − r²)'},
 hoop:{bg:['#E9F3F2','#AED4D1'],alt:'A hula hoop with two sticks crossing inside it, each stick touching the hoop at both ends',
  draw:()=>{const c=[160,100],r=84,P=[184,82],a=chordThru(c,r,P,18),b=chordThru(c,r,P,118);return`<circle cx="163" cy="104" r="${r}" fill="none" stroke="#0002" stroke-width="12"/><circle cx="160" cy="100" r="${r}" fill="none" stroke="#B5414F" stroke-width="11"/><circle cx="160" cy="100" r="${r}" fill="none" stroke="#F3E3B5" stroke-width="11" stroke-dasharray="14 14"/>`+aln(a[0],a[1],'#6E5012',8)+aln(b[0],b[1],'#8A6416',8)},
  shape:()=>{const c=[160,100],r=84,P=[184,82],a=chordThru(c,r,P,18),b=chordThru(c,r,P,118);return K.circle(c,r,1,OV.c,4)+aln(P,a[0],OV.a,6)+aln(P,a[1],OV.r,6)+aln(P,b[0],OV.t,6)+aln(P,b[1],OV.g,6)+G.dot(P,'#2A2433',6)},tag:'PA × PB = PC × PD'},
 rings:{bg:['#EEF1F6','#C9D3E2'],alt:'Two ripples spreading on a pond and overlapping each other',
  draw:()=>{let s='';[[125,100,70],[205,100,60]].forEach(([x,y,r])=>{[1,.72,.44].forEach((k,i)=>s+=`<circle cx="${x}" cy="${y}" r="${r*k}" fill="none" stroke="#fff" stroke-width="${4-i}" opacity="${.95-i*.25}"/>`);s+=`<circle cx="${x}" cy="${y}" r="5" fill="#2C4466" opacity=".5"/>`});return`<rect width="320" height="200" fill="#7489AB" opacity=".55"/>`+s},
  shape:()=>{const A=[125,100],B=[205,100],r1=70,r2=60,d=80,x=(d*d+r1*r1-r2*r2)/(2*d),h=Math.sqrt(r1*r1-x*x),M=[125+x,100],P=[M[0],100-h],Q=[M[0],100+h];return K.circle(A,r1,1,OV.c,4)+K.circle(B,r2,1,OV.c,4)+aln(P,Q,OV.ch,6)+aln(A,B,OV.r,4)+S.rt(M,B,P,9)+G.dot(A,'#2A2433',5)+G.dot(B,'#2A2433',5)},tag:'the line of centres cuts the common chord in half at 90°'}};
Object.assign(PH3,XP);
let ph3n=0;
function ph3SVG(id,cls=''){const P=PH3[id],g='ph3g'+(++ph3n);
 return`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="art art3d ${cls}" role="img" aria-label="${P.alt}"><defs><radialGradient id="${g}" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="${P.bg[0]}"/><stop offset="1" stop-color="${P.bg[1]}"/></radialGradient></defs><rect width="320" height="200" fill="url(#${g})"/><g class="ph3-obj">${P.draw?P.draw():`<image href="pics/3d/${id}.webp" width="320" height="200" preserveAspectRatio="xMidYMid slice"/>`}</g><g class="ov">${P.shape()}</g></svg>`}
window.PH3=PH3;window.ph3SVG=ph3SVG;

/* ---------- one real-life hook at the start of every lesson ----------
   img: picture · q: a question to wonder about · use: where it is used in real life */
const HOOK={
 m1c1:{img:'clock',q:'Every tick mark on this clock is the same distance from the red pin. What does that tell you about the shape of its edge?',use:'Clock faces, wheels, compasses and round tables are all made by keeping one distance fixed from a centre point.'},
 m1c2:{img:'wheel',q:'All the spokes run from the hub to the rim. Are they all the same length? And the glowing line right across the wheel: how long is that?',use:'Wheels, pipes and pizzas are sold by their diameter, but most formulas use the radius, so you switch between them all the time.'},
 m1c3:{use:'A sprinkler’s reach, a phone tower’s signal zone, a dog on a leash: you always ask “is this point closer than r, exactly r, or farther?”'},
 m1c4:{img:'bangles',q:'These three bangles are exactly the same size. What is the word for that? And what would rings that share one centre look like?',use:'Coins and bangles (same size); ripples, dartboards and running tracks (same centre).'},
 m2c1:{img:'ferris',q:'Straight bars join the cabins of this wheel. Which straight bar across the wheel would be the longest possible?',use:'A bow string, a straight cut across a roti and a cable across a round tank are all chords. The longest one always passes through the centre.'},
 m2c2:{img:'rainbow',q:'This rainbow is only part of a circle. How much of a full circle is it?',use:'Arches, bridges, rainbows and the path of a swing are all arcs.'},
 m2c3:{img:'pizza',q:'A pizza slice reaches the centre. A piece cut straight off the edge of a watermelon does not. Are they the same shape?',use:'Pizza slices and pie charts are sectors; a half-moon window or a cut-off piece of fruit is a segment.'},
 m2c4:{img:'road',q:'The road touches the wheel at just one point. What would a line that cuts right through the wheel be called?',use:'A wheel on a road, a ball on the floor and a train wheel on its rail all meet a straight line at exactly one point.'},
 m3c1:{img:'trundle',q:'Roll this measuring wheel one full turn. How far along the ruler will the red dot travel?',use:'Measuring wheels, cycle speedometers and running tracks all depend on how far it is round a circle.'},
 m3c2:{img:'park',q:'How much fencing would you need to go once round this park?',use:'Fencing a round garden, putting lace round a round tablecloth, marking a running track.'},
 m3c3:{img:'protractor',tag:'perimeter = curved part + straight edge',q:'If you trace right round this protractor’s edge, the curve AND the straight side, how far have you gone?',use:'The border of a half-moon window, a semicircular flower bed or the end of a stadium.'},
 m3c4:{img:'wheel',q:'Your cycle wheel turns 100 times on the way to school. How could you work out how far you rode?',use:'Cycles and cars measure distance by counting wheel turns: one turn moves you one circumference.'},
 m3c5:{img:'pizza',q:'Is a 12-inch pizza just a bit bigger than an 8-inch pizza, or a lot bigger?',use:'Comparing pizza sizes, the paint for a round tabletop, the grass a sprinkler waters.'},
 m3c6:{img:'dartboard',q:'How much space does only the yellow ring cover?',use:'Running-track lanes, a path round a park, the rubber of a tyre, washers and rings.'},
 m4c1:{img:'ferris',q:'The bars between neighbouring cabins are all equal. What else on the wheel must be equal too?',use:'Evenly spaced cabins on a Ferris wheel, equal slices of a cake, the bolts on a car wheel.'},
 m4c2:{use:'Carpenters find the middle of a curved edge, and engineers balance wheels, with this rule.'},
 m4c3:{img:'arch',q:'A builder has only this arch. How can she find where the centre of its circle was?',use:'Archaeologists work out the size of a whole plate from one broken piece; builders find the centre of an arch.'},
 m4c4:{img:'window',q:'The two bars of this window are the same length. Are they the same distance from the centre?',use:'Bars of a round window, rungs across a round frame, seats on a Ferris wheel.'},
 m4c5:{use:'Working out how deep the water is in a round pipe, or how wide a tunnel is at a certain height.'},
 m4c6:{img:'hoop',q:'Two sticks cross inside this hoop. Multiply the two pieces of one stick, then the two pieces of the other. What do you notice?',use:'A quick check for lengths when two sticks, wires or beams cross inside a ring.'},
 m4c7:{img:'rings',q:'Two ripples cross at two points. How is the line joining the two centres related to the line joining those two crossing points?',use:'Two overlapping ripples, two crossing hoops, the overlap of two round spotlights.'},
 m5c1:{use:'The centre of a round stage sees any two points twice as wide as a seat on the far edge does: stage designers use this when placing lights and cameras.'},
 m5c2:{img:'theatre',q:'Which seat on the curved row gets the widest view of the stage?',use:'Theatre seating, shooting angles in football and placing cameras round a stage.'},
 m5c3:{img:'protractor',q:'Put a set square’s corner on this curve so that its two edges pass through the ends of the straight side. What angle fits every time?',use:'Carpenters use a set square this way to check that a curve is a true semicircle, and to find the centre of a circle.'},
 m5c4:{use:'Looking at a doorway from inside or outside a round room changes the angle you see.'},
 m5c5:{img:'pizza',q:'A slice cut from the centre has two straight edges. Why must they be the same length, and what does that make the slice’s triangle?',use:'Every slice cut from the centre of a round cake or pizza makes this triangle shape; designers use it to find angles.'},
 m6c1:{img:'table',q:'Four chairs touch this round table. If you join the four touching points, is there a rule for the corner angles?',use:'Four points on a round table, a circular track or a wheel always obey this rule.'},
 m6c2:{use:'A shortcut you can trust: when a side of a four-cornered shape in a circle is stretched out, the outside angle is already known. It saves a whole step in exams.'},
 m6c3:{img:'plate',q:'The corners of this square cake touch the plate’s rim. What do the cake’s diagonals pass through?',use:'Cutting the biggest square beam from a round log, or the biggest rectangle from a round sheet.'},
 m6c4:{use:'Checking whether four friends can sit round one round table, or four posts lie on one circle.'},
 m7c1:{img:'road',q:'The spoke pointing at the road meets it at what angle?',use:'Wheels on roads, railway curves joining straight track, and a chain leaving a bicycle gear all rely on this.'},
 m7c2:{img:'tower',q:'From the top of the lighthouse your sight line just touches the sea far away. How far away is that point?',use:'How far you can see from a tower, a hilltop or an aeroplane to the horizon.'},
 m7c3:{img:'cone',q:'Both straight edges of the cone run from the tip and just touch the scoop. Are the two edges the same length?',use:'An ice-cream cone, two ropes pulled from your hand round a pole, two belts from one point to a wheel.'},
 m7c4:{img:'frame',q:'The round mirror touches all four sides of the frame. What is true about the two pieces of each side that meet at a corner?',use:'The biggest coin, mirror or fountain that fits snugly inside a square or other four-sided space.'},
 m7c5:{use:'Mostly a thinking tool, honestly: it links an angle outside the circle to an angle inside it, which unlocks many IIT Foundation angle puzzles.'},
 m7c6:{use:'Finding a length outside a round tank or pond without going inside it.'},
 m7c7:{use:'A rail laid at 90° to a wheel’s spoke, where they meet, just touches the wheel.'},
 m7c8:{use:'Slide a ruler across a coin: it touches it once on each side, never more.'},
 m7c9:{img:'coins',q:'Two coins just touch. How far apart are their centres?',use:'Two coins side by side, gears that mesh, a small coin rolling inside a ring.'},
 m7c10:{img:'pulley',q:'The belt touches both wheels. How many straight lines could touch both wheels at once?',use:'Bicycle chains, conveyor belts and pulley belts run along common tangents.'},
 m7c11:{use:'The biggest round table you can fit into a triangular room.'}};
function hookCard(k){const H=HOOK[k];if(!H)return'';const n=+k[1],i=+k.slice(3)-1,LY=(typeof LAY!='undefined'&&LAY[k])||{},exam=CM[n]&&CM[n][i]&&CM[n][i][1];
 const pic=H.img&&PH3[H.img]?`<div class="hk-pic">${ph3SVG(H.img)}${PH3[H.img].noSpot?'':'<button type="button" class="spotb hk-spot" aria-pressed="false">Spot the shape</button>'}<span class="gal-tag">${H.tag||PH3[H.img].tag}</span></div>`:'';
 return`<section class="hook3d${pic?'':' hk-text'}" aria-label="Real life first">${pic}<div class="hk-b"><span class="hk-k">🏠 Real life first</span>
  ${H.q?`<p class="hk-q">🤔 ${H.q}</p>`:LY.life?`<p class="hk-q">🏠 You have seen this: ${LY.life}</p>`:''}
  <p class="hk-why"><b>🎯 Why learn this?</b> ${H.use}${exam?`<span class="hk-exam">In exams: ${exam}</span>`:''}</p></div></section>`}
window.hookCard=hookCard;

/* ---------- practice: "Where does this live?" or "Thinking puzzle" ----------
   Each question is matched to ONE idea. An idea lists only pictures that show that idea
   correctly; with no such picture the card is words only, or not shown at all. */
const IDEAS=[
 ['touch',/touch(es)? each other|circles touch|touch (externally|internally)|touching circles/i,['coins'],'Two coins touching: the distance between their centres is r₁ + r₂ (or r₁ − r₂ when one is inside the other).'],
 ['common',/common tangent/i,['pulley'],'A belt round two pulleys runs along common tangents.'],
 ['conctan',/concentric[\s\S]{0,140}(tangent|touch)|(tangent|touch)[\s\S]{0,60}concentric/i,[],'Two round tracks with the same centre: a straight path across the outer track that just touches the inner one is cut in half where it touches.'],
 ['tanlen',/length of (the )?tangent|tangent[^.]{0,30}(of )?length|tangent \w+ of length/i,['tower'],'From the top of a lighthouse, your line of sight just touches the Earth: a tangent, at 90° to the radius, so its length is √(d² − r²).'],
 ['twotan',/tangents (drawn )?from|two tangents|are tangents|tangents (at|to)[^.]{0,40}meet|TP and TQ|PA and PB|AP and AQ/i,['cone'],'An ice-cream cone: its two edges are tangents to the scoop from the same tip, so they are equal.'],
 ['incircle',/(quadrilateral|triangle|△)[^.]{0,40}(drawn round|touch(es|ing)? (all|the sides|it at))|touches all|touches the sides|circle is inscribed|inscribed in (a |the )?(quadrilateral|triangle|square)|incircle|in-?radius|drawn round a circle/i,['frame'],'A round mirror fitted in a frame touches every side once: each side is a tangent, and the two tangent pieces from each corner are equal.'],
 ['cyclic',/cyclic|concyclic|quadrilateral (inscribed|drawn) in a circle|opposite angles of a quadrilateral/i,['table'],'Four chairs touching a round table: the four touching points make a cyclic quadrilateral.'],
 ['secant',/secant/i,[],'From one point outside a round pond: (tangent)² = (whole secant) × (outside part).'],
 ['linepos',/line is \d[^.]{0,30}from the centre|the line is\b/i,['road'],'A road exactly r from a wheel’s centre just touches it (a tangent); nearer, it would cut through; farther, it misses.'],
 ['tangent',/tangent|exactly one point/i,['road'],'A wheel on a road: the road is a tangent, and the spoke that meets it stands at 90°.'],
 ['position',/then P is|is P (inside|on|outside)|point P (lies )?(inside|on|outside)/i,[],'A goat on a rope of length r: closer than r is inside, exactly r is on the circle, farther is outside.'],
 ['semiang',/semi-?circle[^.]*(∠|angle|°)|(∠|angle)[^.]*semi-?circle|angle in a semicircle/i,['protractor'],'A set square’s corner fits exactly on a semicircle: the angle is always 90°.'],
 ['semiper',/semi-?circle|quadrant/i,['protractor'],'The edge of a protractor is a semicircle: the curved part PLUS the straight side.'],
 ['common chord',/common chord|circles (intersect|cut|cross)|two circles[^.]{0,20}(intersect|cut)/i,['rings'],'Two ripples on a pond cross at two points: the line joining their centres cuts that shared chord in half at 90°.'],
 ['crossing',/chords? [^.]{0,50}(intersect|cross|meet) |(intersect|cross)[^.]{0,30}chords?|PA\s*[×x·]\s*PB/i,['hoop'],'Two sticks crossing inside a hoop: piece × piece of one stick = piece × piece of the other.'],
 ['longest',/longest chord/i,['wheel'],'The longest straight line across a wheel passes through the hub: the diameter.'],
 ['sector',/\bsectors?\b|slice/i,['pizza'],'A pizza slice that reaches the centre is a sector.'],
 ['segment',/\bsegment\b(?! of a line)|region between a chord/i,['watermelon'],'A piece cut off a watermelon by one straight cut is a segment.'],
 ['ring',/\bring\b|annul|shaded|between the two circles|not covered/i,['dartboard'],'A dartboard ring is a big circle with a small circle taken out: πR² − πr².'],
 ['square',/diameters[^.]*right angles|square[^.]{0,30}(inscribed|in a circle|corners on)/i,['plate'],'A square cake whose corners touch a round plate: its diagonals are diameters.'],
 ['eqchord',/chord\s*\w+\s*=\s*chord|equal chords|chords? of equal length|OM\s*=\s*ON|equidistant/i,['ferris','window'],'Equal bars on a wheel or a round window: equal chords give equal arcs, equal angles at the centre, and equal distances from it.'],
 ['chorddist',/(distance|far)[^.]*(from|of)[^.]*centre|from the centre[^.]*(chord|path)|chord[^.]*from the centre|perpendicular from the centre|away from the centre|form of a chord|[⊥⟂]|bisects (the )?chord|chord (is |of length )?\d+(\.\d+)? ?cm/i,['window'],'A bar across a round window: the line from the centre meets it at 90° and cuts it in half, making a right triangle with the radius.'],
 ['findcentre',/perpendicular bisector|find the centre|broken/i,['arch'],'Builders find the centre of an arch: the perpendicular bisectors of two chords meet there.'],
 ['wheel',/revolution|turns|rotat|rolls?\b|wheel/i,['trundle'],'One turn of a wheel moves it forward exactly one circumference.'],
 ['path',/path|track|concentric|same centre/i,['park'],'A path round a round park: circles with the same centre, big minus small.'],
 ['area',/area of (a |the )?(circle|ring|path|garden|park|lawn|field|plate|pizza)|πr²/i,['pizza'],'How much pizza you get is the area: πr².'],
 ['circum',/circumference|perimeter|fenc|boundary|distance round/i,['park'],'Fencing once round a round park is its circumference: 2πr.'],
 ['centreang',/∠\s*[A-Z]O[A-Z]|at the centre|reflex/i,[],'The centre of a round stage “sees” two points at twice the angle that a seat on the edge does.'],
 ['arc',/\barcs?\b/i,['rainbow'],'A rainbow is an arc: a piece of a circle.'],
 ['congruent',/congruent/i,['bangles'],'Bangles of exactly the same size are congruent circles.'],
 ['iso',/isosceles|OA\s*=\s*OB/i,['pizza'],'Every slice cut from the centre has two equal straight edges (radii), so its triangle is isosceles.'],
 ['radius',/(radius|diameter)[^.]{0,30}(is|=)[^.]{0,30}(diameter|radius)\b|its (diameter|radius)\b|how many radii|radius \(in cm\)/i,['wheel','clock'],'Spokes are radii; a straight line through the hub is a diameter, two radii long.']];
const PUZ={ar:'test a statement and its reason separately, like a scientist checking a claim',multi:'check every statement on its own and hunt for one counter-example',ang:'spot hidden equal angles and chain your reasons step by step',L3:'combine two or three rules into one plan, the way engineers attack a new problem'};
const qtxt=q=>(q.q+' '+(q.pass||'')+' '+(q.subs||[]).map(s=>s.q).join(' ')).replace(/<[^>]+>/g,' ');
function ideaOf(q){const t=qtxt(q);return IDEAS.find(x=>x[1].test(t))||null}
function puzzleOf(q){const t=qtxt(q);if(q.f=='ar')return'ar';if(q.f=='multi')return'multi';if(q.L==3)return'L3';
 if(/∠|°|angle/i.test(t)&&!/\d\s*(cm|m|km|mm)\b|area|length|distance|how far|radius is|perimeter|circumference/i.test(t))return'ang';return''}
function liveCard(q){const I=ideaOf(q),p=puzzleOf(q);if(!I&&!p)return'';
 const pics=I?I[2]:[],id=pics.length?pics[(q.id||0)%pics.length]:'',thumb=id&&PH3[id]?`<span class="lv-pic">${ph3SVG(id,'lv-svg')}</span>`:'';
 if(p)return`<div class="lv lv-puz${thumb?'':' lv-np'}">${thumb}<div><b class="lv-k">🧩 Thinking puzzle</b><span>Not a real-life story: this one trains your brain to ${PUZ[p]}.</span>${I?`<small>The rule inside it, in real life: ${I[3]}</small>`:''}</div></div>`;
 return`<div class="lv${thumb?'':' lv-np'}">${thumb}<div><b class="lv-k">🏠 Where does this live?</b><span>${I[3]}</span><small>In the question the real thing has become a figure. Find the circle in it, then solve.</small></div></div>`}
window.liveCard=liveCard;window.ideaOf=ideaOf;


/* tap "Spot the shape" on a lesson hook */
document.addEventListener('click',e=>{const b=e.target.closest('.hk-spot');if(!b)return;const f=b.closest('.hook3d'),on_=f.classList.toggle('show');b.setAttribute('aria-pressed',on_);b.textContent=on_?'Hide the shape':'Spot the shape'});

/* touch screens have no hover: a tap turns the picture once */
document.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse')return;const el=e.target.closest('svg.art3d,svg.rv-fig,.pic-img');if(!el||el.classList.contains('spin'))return;
 el.classList.add('spin');setTimeout(()=>el.classList.remove('spin'),1700)},{passive:true});
