'use strict';
/* =====================================================================
   🖼️ Picture Library — one figure file that feeds:
   • the Picture Library document (rendered to images),
   • Asha Ma'am's show_figure tool and the notes search.
   Every figure is a recipe drawn by fig() from exact geometry.
   Panels: t = 'wrong' (the wrong idea), 'right' (what is true), 'info'.
   An angle label '#' is measured from the geometry when drawn.
   ===================================================================== */
const FL={RED:'#E8553F',GRN:'#0E9F6E',BLU:'#0284C7',PUR:'#7C3AED',AMB:'#F59E0B',GRY:'#94A3B8'};
const flR=(V,d,L)=>[+(V[0]+L*Math.cos(d*Math.PI/180)).toFixed(2),+(V[1]-L*Math.sin(d*Math.PI/180)).toFixed(2)];
/* open figure (no circle): 240 × 180 */
const AF=(p,x)=>Object.assign({w:240,h:180,c:[[-900,-900,1,'none']],noRad:true,p},x||{});
/* circle figure: centre (150,118), r 88 */
const CF=(p,x)=>Object.assign({w:300,h:236,c:[[150,118,88]],p:Object.assign({O:[150,118]},p)},x||{});
/* a thick arc on circle (cx,cy,r) going anticlockwise from d1 to d2 (degrees) */
function flArc(cx,cy,r,d1,d2,col,w,dash){if(((d2-d1)%360+360)%360>350)return flArc(cx,cy,r,d1,d1+180,col,w,dash)+flArc(cx,cy,r,d1+180,d2,col,w,dash);let span=((d2-d1)%360+360)%360;if(span==0)span=360;const P=d=>[cx+r*Math.cos(d*Math.PI/180),cy-r*Math.sin(d*Math.PI/180)];const a=P(d1),b=P(d1+span-(span==360?.01:0));
 return`<path d="M${a[0].toFixed(1)},${a[1].toFixed(1)} A${r},${r} 0 ${span>180?1:0} 0 ${b[0].toFixed(1)},${b[1].toFixed(1)}" fill="none" stroke="${col}" stroke-width="${w||6}" stroke-linecap="round" stroke-opacity=".85"${dash?' stroke-dasharray="7 6"':''}/>`}
/* a protractor (semicircle with two scales) centred at (cx,cy) */
function flProt(cx,cy,R,mark,hi){let s=`<path d="M${cx-R},${cy} A${R},${R} 0 0 1 ${cx+R},${cy} Z" fill="#EEF2FF" fill-opacity=".7" stroke="#94A3B8" stroke-width="1.5"/>`;
 for(let d=0;d<=180;d+=10){const c=Math.cos(d*Math.PI/180),n=Math.sin(d*Math.PI/180),r1=R-(d%30?6:10);s+=`<line x1="${(cx+R*c).toFixed(1)}" y1="${(cy-R*n).toFixed(1)}" x2="${(cx+r1*c).toFixed(1)}" y2="${(cy-r1*n).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>`}
 s+=`<circle cx="${cx}" cy="${cy}" r="3" fill="#475569"/>`;
 (mark||[]).forEach(([d,inner,outer,h])=>{const dd=d>0&&d<180?d+9:d,c=Math.cos(dd*Math.PI/180),n=Math.sin(dd*Math.PI/180);
  const t=(r,v,col,b)=>`<text x="${(cx+r*c).toFixed(1)}" y="${(cy-r*n).toFixed(1)}" font-size="${b?15:11}" font-weight="700" fill="${col}" text-anchor="middle" dominant-baseline="middle" paint-order="stroke" stroke="#fff" stroke-width="3">${v}</text>`;
  const hh=h||'';if(inner!=null)s+=t(R-24,inner,hh=='in'?FL.GRN:'#64748B',hh=='in');if(outer!=null)s+=t(R+12,outer,hh=='out'?FL.RED:'#64748B',hh=='out')});
 return s}
const flT=(x,y,t,col,sz)=>[x,y,t,col||'#475569',sz||12.5];
/* points for the circle figures */
const cp=d=>'0@'+d;
/* triangle for A19: ∠BAC = 60°, bisector foot D, midpoint M */
const A19=(()=>{const A=[70,30],B=flR(A,250,110),C=flR(A,310,175),ab=110,ac=175,D=[(ac*B[0]+ab*C[0])/(ab+ac),(ac*B[1]+ab*C[1])/(ab+ac)];return{A,B,C,D}})();
/* A18: transversal through two parallels */
const A18={L:[10,140],R:[230,140],U:[10,60],V:[230,60],X:[70,140],Y:[150,60],Xb:flR([70,140],225,30),Ya:flR([150,60],45,30)};

const FIGLIB=[
/* ------------------------------- A · Angles ------------------------------- */
{id:'F-A1',m:'A1',cap:'Long arms do not make a bigger angle',panels:[
 {t:'wrong',lab:'Long arms — looks bigger',f:AF({V:[25,160],A:flR([25,160],0,200),B:flR([25,160],40,200)},{s:'VA VB',a:[['AVB','40°',38]],hide:'AB',name:{V:'P'}}),note:'Arms 200 long, angle 40°.'},
 {t:'right',lab:'Short arms — really bigger',f:AF({V:[80,150],A:flR([80,150],0,60),B:flR([80,150],60,60)},{s:'VA VB',a:[['AVB','60°',26]],hide:'AB',name:{V:'Q'}}),note:'Arms 60 long, angle 60°. The turn decides, not the arm length.'}]},
{id:'F-A2',m:'A2',cap:'The arc mark is only a label',panels:[
 {t:'info',lab:'Tiny mark',f:AF({V:[30,150],A:flR([30,150],0,180),B:flR([30,150],50,150)},{s:'VA VB',a:[['AVB','50°',16]],hide:'AB'}),note:'The same 50° angle…'},
 {t:'right',lab:'Big mark — same angle',f:AF({V:[30,150],A:flR([30,150],0,180),B:flR([30,150],50,150)},{s:'VA VB',a:[['AVB','50°',80]],hide:'AB'}),note:'…with a bigger mark is still 50°. Rub the mark out: the two straight arms are the angle.'}]},
{id:'F-A3',m:'A3',cap:'An angle is a turn, not the space inside',panels:[
 {t:'info',lab:'Small triangle',f:AF({A:[40,150],B:[120,150],C:flR([40,150],50,80)},{s:'ABCA',a:[['BAC','50°',18]]}),note:'Angle at A = 50°.'},
 {t:'right',lab:'Enlarged — same angle',f:AF({A:[20,165],B:[215,165],C:flR([20,165],50,185)},{s:'ABCA',a:[['BAC','50°',22]]}),note:'Bigger sides, bigger area — the angle is still 50°.'}]},
{id:'F-A4',m:'A4',cap:'The gap between the arm tips is not the angle',panels:[
 {t:'wrong',lab:'Big gap',f:AF({V:[20,160],A:flR([20,160],0,200),B:flR([20,160],30,200)},{s:'VA VB',d:'AB',a:[['AVB','30°',40]],hide:'V'}),note:'Tips far apart, but only 30°.'},
 {t:'right',lab:'Small gap',f:AF({V:[80,150],A:flR([80,150],0,55),B:flR([80,150],90,55)},{s:'VA VB',d:'AB',ra:'AVB',hide:'V'}),note:'Tips closer, but 90°: a much bigger turn.'}]},
{id:'F-A5',m:'A5',cap:'Turning an angle does not change it',panels:[
 {t:'info',lab:'Upright',f:AF({V:[60,150],A:flR([60,150],0,120),B:flR([60,150],90,120)},{s:'VA VB',ra:'AVB',hide:'AB',txt:[flT(150,40,'90°',FL.RED,14)]}),note:'A right angle.'},
 {t:'right',lab:'Tilted — still 90°',f:AF({V:[110,160],A:flR([110,160],35,120),B:flR([110,160],125,120)},{s:'VA VB',ra:'AVB',hide:'AB',txt:[flT(200,150,'still 90°',FL.RED,14)]}),note:'Turned 35°, the corner is unchanged.'}]},
{id:'F-A6',m:'A6',cap:'Two rays make two angles',panels:[
 {t:'wrong',lab:'Only one angle?',f:AF({V:[120,105],A:flR([120,105],20,100),B:flR([120,105],130,90)},{s:'VA VB',a:[['AVB','110°',24]],hide:'AB'}),note:'We usually mark only the small one.'},
 {t:'right',lab:'Small and reflex',f:AF({V:[120,105],A:flR([120,105],20,100),B:flR([120,105],130,90)},{s:'VA VB',a:[['AVB','110°',22],['AVB>','250°',34,FL.BLU]],hide:'AB'}),note:'110° + 250° = 360°. The mark tells you which one is meant.'}]},
{id:'F-A7',m:'A7',cap:'Reflex angle = 360° − the small angle',panels:[
 {t:'wrong',lab:'Reflex = 180° − 70°?',f:AF({V:[120,100],A:flR([120,100],0,100),B:flR([120,100],70,85)},{s:'VA VB',a:[['AVB','70°',22]],hide:'AB',txt:[flT(120,160,'reflex = 110° ✗',FL.RED,14)]}),note:'Using 180° gives an angle smaller than a half turn — impossible for a reflex angle.'},
 {t:'right',lab:'360° − 70° = 290°',f:AF({V:[120,100],A:flR([120,100],0,100),B:flR([120,100],70,85)},{s:'VA VB',a:[['AVB','70°',22],['AVB>','290°',34,FL.BLU]],hide:'AB'}),note:'Together they make one full turn.'}]},
{id:'F-A8',m:'A8',cap:'Read the scale that starts at 0 on your arm',panels:[
 {t:'wrong',lab:'Outer scale: 130?',f:AF({V:[120,150],A:flR([120,150],0,112),B:flR([120,150],50,80)},{s:'VA VB',hide:'AB',raw:flProt(120,150,92,[[0,0,180],[180,180,0],[50,50,130,'out']])}),note:'The outer scale starts at 0 on the other side.'},
 {t:'right',lab:'Inner scale: 50 ✓',f:AF({V:[120,150],A:flR([120,150],0,112),B:flR([120,150],50,80)},{s:'VA VB',hide:'AB',raw:flProt(120,150,92,[[0,0,180,'in'],[180,180,0],[50,50,130,'in']])}),note:'Start at 0 on the arm (right). An acute angle cannot be 130°.'}]},
{id:'F-A9',m:'A9',cap:'Centre mark on the vertex, zero line on an arm',panels:[
 {t:'wrong',lab:'Centre off the vertex',f:AF({V:[95,150],A:flR([95,150],0,60),B:flR([95,150],50,60)},{s:'VA VB',hide:'AB',raw:flProt(125,150,85,[[0,0,null],[180,180,null]])}),note:'The centre mark is 30 away from the corner, so every reading is wrong.'},
 {t:'right',lab:'Centre on vertex; arm extended',f:AF({V:[120,150],A:flR([120,150],0,50),B:flR([120,150],50,50),E:flR([120,150],50,112)},{s:'VA VB',d:'BE',hide:'ABE',raw:flProt(120,150,92,[[0,0,null,'in'],[50,50,null,'in']])}),note:'Short arm? Extend it (dashed). The angle does not change.'}]},
{id:'F-A10',m:'A10',cap:'In ∠ABC the middle letter is the corner',panels:[
 {t:'wrong',lab:'Corner at A?',f:AF({A:[30,150],B:[120,40],C:[215,150]},{s:'AB BC',a:[['BAC','?',22]],txt:[flT(150,170,'∠ABC is not at A ✗',FL.RED,13)]}),note:'The first letter is where you start, not the corner.'},
 {t:'right',lab:'A → B (corner) → C',f:AF({A:[30,150],B:[120,40],C:[215,150]},{s:'AB BC',a:[['ABC','#',24]],dots:'B',txt:[flT(120,170,'∠ABC = ∠CBA',FL.GRN,13)]}),note:'Trace A to B, stop at the corner B, turn to C.'}]},
{id:'F-A11',m:'A11',cap:'Use three letters when angles share a corner',panels:[
 {t:'wrong',lab:'“∠B” — which one?',f:AF({B:[40,150],C:flR([40,150],0,180),D:flR([40,150],45,160),A:flR([40,150],80,135)},{s:'BC BD BA',a:[['DBC','?',40],['ABD','?',58]],txt:[flT(170,40,'∠B = ?',FL.RED,15)]}),note:'Three different angles have their corner at B.'},
 {t:'right',lab:'Name each one',f:AF({B:[40,150],C:flR([40,150],0,180),D:flR([40,150],45,160),A:flR([40,150],80,135)},{s:'BC BD BA',a:[['DBC','45°',40],['ABD','35°',58,FL.BLU],['ABC','80°',96,FL.PUR]]}),note:'∠DBC = 45°, ∠ABD = 35°, ∠ABC = 80°.'}]},
{id:'F-A12',m:'A12',cap:'Use what is given or proved, not how it looks',panels:[
 {t:'wrong',lab:'Looks like 90°',f:AF({V:[60,150],A:flR([60,150],0,150),B:flR([60,150],84,120)},{s:'VA VB',hide:'AB',txt:[flT(150,60,'not marked, not given',FL.RED,13)]}),note:'This one is really 84°.'},
 {t:'right',lab:'90° by a rule',f:{w:240,h:180,c:[[120,84,66]],p:{O:[120,84],A:'0@180',B:'0@0',C:'0@62'},s:'AB AC CB',ra:'ACB',txt:[flT(120,172,'diameter → 90° at C',FL.GRN,13)]},note:'No box drawn, but the angle in a semicircle is 90°.'}]},
{id:'F-A13',m:'A13',cap:'A straight line is a 180° angle',panels:[
 {t:'wrong',lab:'“No angle on a line”',f:AF({A:[15,120],O:[120,120],B:[225,120]},{s:'AOB',dots:'O',txt:[flT(120,60,'angle here?',FL.RED,14)]}),note:'There is no corner to see…'},
 {t:'right',lab:'Half turn = 180°',f:AF({A:[15,130],O:[120,130],B:[225,130],C:flR([120,130],70,100)},{s:'AOB OC',a:[['COB','70°',26],['AOC','110°',34,FL.BLU]],hide:'C'}),note:'…but it is a half turn: 70° + 110° = 180°.'}]},
{id:'F-A14',m:'A14',cap:'Side by side adds to 180° only on a straight line',panels:[
 {t:'wrong',lab:'Adjacent, not a line',f:AF({O:[40,150],A:flR([40,150],0,180),B:flR([40,150],30,170),C:flR([40,150],70,140)},{s:'OA OB OC',a:[['AOB','30°',44],['BOC','40°',58,FL.BLU]],txt:[flT(180,40,'30° + 40° = 70°',FL.RED,13)]}),note:'Adjacent angles: they share O and OB. No straight line, so no 180°.'},
 {t:'right',lab:'Linear pair',f:AF({A:[15,140],O:[120,140],B:[225,140],C:flR([120,140],70,110)},{s:'AOB OC',a:[['COB','70°',26],['AOC','110°',34,FL.BLU]]}),note:'Outer arms make a straight line → 180°.'}]},
{id:'F-A15',m:'A15',cap:'Round a point = 360°; on a line = 180°',panels:[
 {t:'info',lab:'On one side of a line',f:AF({A:[15,130],O:[120,130],B:[225,130],C:flR([120,130],60,95)},{s:'AOB OC',a:[['COB','60°',24],['AOC','120°',32,FL.BLU]]}),note:'Half turn: 180°.'},
 {t:'right',lab:'All the way round',f:AF({O:[120,95],A:flR([120,95],0,100),B:flR([120,95],90,68),C:flR([120,95],190,100),D:flR([120,95],270,68)},{s:'OA OB OC OD',a:[['AOB','90°',22],['BOC','100°',28,FL.BLU],['COD','80°',22,FL.PUR],['DOA','90°',28,FL.AMB]]}),note:'Full turn: 90 + 100 + 80 + 90 = 360°.'}]},
{id:'F-A16',m:'A16',cap:'Vertically opposite = across the X',panels:[
 {t:'wrong',lab:'Neighbours equal?',f:AF({O:[120,90],A:flR([120,90],20,110),B:flR([120,90],60,70),C:flR([120,90],200,110),D:flR([120,90],240,70)},{s:'AC BD',a:[['AOB','40°',22],['BOC','140°',30,FL.BLU]],txt:[flT(120,170,'40° ≠ 140°',FL.RED,14)]}),note:'Angles next to each other add to 180°.'},
 {t:'right',lab:'Across the crossing',f:AF({O:[120,90],A:flR([120,90],20,110),B:flR([120,90],60,70),C:flR([120,90],200,110),D:flR([120,90],240,70)},{s:'AC BD',a:[['AOB','40°',22],['COD','40°',22],['BOC','140°',30,FL.BLU],['DOA','140°',30,FL.BLU]]}),note:'Opposite corners of the X are equal.'}]},
{id:'F-A17',m:'A17',cap:'Complementary makes a corner; supplementary makes a line',panels:[
 {t:'info',lab:'Complementary: 90°',f:AF({O:[50,150],A:flR([50,150],0,160),B:flR([50,150],90,130),C:flR([50,150],30,150)},{s:'OA OB OC',ra:'AOB',a:[['AOC','30°',40],['COB','60°',52,FL.BLU]]}),note:'30° + 60° = 90°: a corner.'},
 {t:'info',lab:'Supplementary: 180°',f:AF({A:[15,140],O:[120,140],B:[225,140],C:flR([120,140],30,105)},{s:'AOB OC',a:[['COB','30°',34],['AOC','150°',26,FL.BLU]]}),note:'30° + 150° = 180°: a straight line.'}]},
{id:'F-A18',m:'A18',cap:'Alternate angles are equal only with parallel lines',panels:[]},
{id:'F-A19',m:'A19',cap:'An angle bisector halves the angle, not the side',panels:[
 {t:'wrong',lab:'To the midpoint?',f:AF({A:A19.A,B:A19.B,C:A19.C,M:{m:'BC'}},{s:'ABCA AM',t:'BM MC',a:[['BAM','#',40],['MAC','#',56,FL.BLU]]}),note:'The line to the midpoint M splits the angle unequally.'},
 {t:'right',lab:'Bisector meets at D',f:AF({A:A19.A,B:A19.B,C:A19.C,D:A19.D,M:{m:'BC'}},{s:'ABCA AD',d:'AM',a:[['BAD','30°',40],['DAC','30°',56,FL.BLU]]}),note:'Equal angles at A, but D is not the midpoint M.'}]},
{id:'F-A20',m:'A20',cap:'A turn can be more than 360°',panels:[
 {t:'info',lab:'A drawn angle',f:AF({V:[120,100],A:flR([120,100],0,95),B:flR([120,100],120,80)},{s:'VA VB',a:[['AVB','120°',24]],hide:'AB'}),note:'Drawn angles are between 0° and 360°.'},
 {t:'right',lab:'A wheel turning 1½ times',f:AF({W:[120,88],S:flR([120,88],0,62)},{c:[[120,88,62]],s:'WS',dots:'W',hide:'WS',raw:flArc(120,88,26,0,359.9,FL.BLU,3.5)+flArc(120,88,40,0,180,FL.RED,3.5),txt:[flT(120,58,'360°',FL.BLU,12),flT(120,42,'+180°',FL.RED,12),flT(120,168,'1 turn + ½ turn = 540°',FL.RED,14)]}),note:'Each full turn adds 360°.'}]},
{id:'F-A21',m:'A21',cap:'Equal only when marked, given or proved',panels:[
 {t:'wrong',lab:'Look equal — no reason',f:AF({V:[20,140],A:flR([20,140],0,90),B:flR([20,140],44,90),W:[130,140],C:flR([130,140],0,95),D:flR([130,140],47,95)},{s:'VA VB WC WD',a:[['AVB','',20],['CWD','',20]],hide:'ABCD',txt:[flT(120,40,'equal?',FL.RED,14)]}),note:'They are 44° and 47°.'},
 {t:'right',lab:'Proved: vertically opposite',f:AF({O:[120,90],A:flR([120,90],25,110),B:flR([120,90],70,68),C:flR([120,90],205,110),D:flR([120,90],250,68)},{s:'AC BD',a:[['AOB','',18],['AOB','',23],['COD','',18],['COD','',23]],txt:[flT(190,170,'same double marks',FL.GRN,12.5)]}),note:'A rule (or matching marks) makes them equal.'}]},

/* --------------------------- C2 · Angles in circles --------------------------- */
{id:'F-C2-1',m:'C2-1',c:['m5c1'],cap:'The arc is not an arm of the angle',panels:[
 {t:'wrong',lab:'The curve as an arm?',f:CF({A:cp(210),B:cp(330),P:cp(90)},{s:'PA',hide:'O',raw:flArc(150,118,88,90,210,FL.RED,6),txt:[flT(70,36,'arm? ✗',FL.RED,14)]}),note:'The curve from P to A is part of the circle, never an arm.'},
 {t:'right',lab:'Arms red, arc green',f:CF({A:cp(210),B:cp(330),P:cp(90)},{s:'PA PB',col:{PA:FL.RED,PB:FL.RED},hide:'O',raw:flArc(150,118,88,210,330,FL.GRN,7),a:[['APB','60°',26]]}),note:'Two straight arms PA, PB make ∠APB. The green arc only shows which arc lies between them.'},
 {t:'right',lab:'Rub out the circle',f:CF({A:cp(210),B:cp(330),P:cp(90)},{c:[[150,118,88,'none']],s:'PA PB',col:{PA:FL.RED,PB:FL.RED},hide:'O',a:[['APB','60°',26]]}),note:'The angle is still there: it never needed the curve.'}]},
{id:'F-C2-2',m:'C2-2',c:['m5c1'],cap:'The centre angle is the double one',panels:[
 {t:'wrong',lab:'Swapped',f:CF({A:cp(220),B:cp(320),P:cp(100)},{s:'PA PB OA OB',a:[['AOB','?',20],['APB','?',24]],txt:[flT(150,226,'∠APB = 2 × ∠AOB? ✗',FL.RED,13)]}),note:'The angle on the circle is the smaller one.'},
 {t:'right',lab:'The centre sees double',f:CF({A:cp(220),B:cp(320),P:cp(100)},{s:'PA PB OA OB',a:[['AOB','100°',20],['APB','50°',26]],raw:flArc(150,118,88,220,320,FL.GRN,6)}),note:'Both stand on the green arc: ∠AOB = 2 × ∠APB.'}]},
{id:'F-C2-3',m:'C2-3',c:['m5c4','m5c1'],cap:'Measure the centre angle on the side that faces the arc',panels:[
 {t:'right',lab:'P on the major arc',f:CF({A:cp(220),B:cp(320),P:cp(100)},{s:'PA PB OA OB',a:[['AOB','100°',20],['APB','50°',26]],raw:flArc(150,118,88,220,320,FL.GRN,7)}),note:'P’s arms hold the small (green) arc → use the small ∠AOB.'},
 {t:'right',lab:'P on the minor arc',f:CF({A:cp(220),B:cp(320),P:cp(270)},{s:'PA PB OA OB',a:[['AOB>','260°',22,FL.BLU],['APB','130°',20]],raw:flArc(150,118,88,320,220,FL.GRN,7)}),note:'P’s arms hold the big (green) arc → use the reflex ∠AOB: 260° ÷ 2 = 130°.'}]},
{id:'F-C2-4',m:'C2-4',c:['m5c1'],cap:'The double rule needs P exactly on the circle',panels:[
 {t:'wrong',lab:'P inside',f:CF({A:cp(220),B:cp(320),P:[150,60]},{s:'PA PB OA OB',a:[['AOB','100°',20],['APB','#',22]]}),note:'Inside: more than half of 100°.'},
 {t:'right',lab:'P on the circle',f:CF({A:cp(220),B:cp(320),P:cp(90)},{s:'PA PB OA OB',a:[['AOB','100°',20],['APB','50°',24]]}),note:'On the circle: exactly half.'},
 {t:'wrong',lab:'P outside',f:CF({A:cp(220),B:cp(320),P:[150,24]},{s:'PA PB OA OB',a:[['AOB','100°',20],['APB','#',30]]}),note:'Outside: less than half.'}]},
{id:'F-C2-5',m:'C2-5',c:['m5c1'],cap:'Both angles must stand on the same arc',panels:[
 {t:'wrong',lab:'Different arcs',f:CF({A:cp(200),B:cp(260),C:cp(330),D:cp(20),P:cp(120)},{s:'OA OB PC PD',a:[['AOB','60°',20],['CPD','#',26,FL.BLU]],txt:[flT(236,16,'∠AOB = 2∠CPD? ✗',FL.RED,13)]}),note:'Arms end at different points: the rule does not link them.'},
 {t:'right',lab:'Same arc AB',f:CF({A:cp(200),B:cp(260),P:cp(120)},{s:'OA OB PA PB',a:[['AOB','60°',20],['APB','30°',30]],raw:flArc(150,118,88,200,260,FL.GRN,7)}),note:'Both angles’ arms end at A and B.'}]},
{id:'F-C2-6',m:'C2-6',c:['m5c3'],cap:'The 90° is at the point on the circle',panels:[
 {t:'wrong',lab:'At the centre or at A?',f:CF({A:cp(180),B:cp(0),C:cp(60)},{s:'AB AC CB',dots:'O',txt:[flT(150,138,'90°?',FL.RED,13),flT(78,100,'90°?',FL.RED,13)]}),note:'O and A are not the corner of the semicircle angle.'},
 {t:'right',lab:'Corner at C',f:CF({A:cp(180),B:cp(0),C:cp(60)},{s:'AB AC CB',col:{AC:FL.RED,CB:FL.RED},ra:'ACB',a:[['AOB','180°',18,FL.BLU]]}),note:'Path A → C → B: the corner C is 90°. It is half of the straight 180° at O.'}]},
{id:'F-C2-7',m:'C2-7',c:['m5c2','m6c1'],cap:'Same segment equal; other segment 180° minus',panels:[
 {t:'wrong',lab:'R across the chord',f:CF({A:cp(200),B:cp(340),P:cp(70),R:cp(270)},{s:'AB PA PB RA RB',hide:'O',a:[['APB','70°',22],['ARB','?',22]],txt:[flT(150,14,'∠ARB = 70°? ✗',FL.RED,13)]}),note:'R is on the other side of AB.'},
 {t:'right',lab:'Two segments',f:CF({A:cp(200),B:cp(340),P:cp(70),Q:cp(120),R:cp(270)},{s:'AB PA PB QA QB RA RB',hide:'O',seg:[[0,'B','A','#FDE68A']],a:[['APB','70°',20],['AQB','70°',20],['ARB','110°',20,FL.BLU]]}),note:'P and Q share a segment: equal. R: 180° − 70° = 110°.'}]},
{id:'F-C2-8',m:'C2-8',c:['m5c4'],cap:'P on the small arc gives an obtuse angle',panels:[
 {t:'wrong',lab:'Half of the small angle?',f:CF({A:cp(210),B:cp(330),P:cp(270)},{s:'PA PB OA OB',a:[['AOB','120°',20],['APB','?',20]],txt:[flT(150,14,'∠APB = 60°? ✗',FL.RED,13)]}),note:'P’s arms do not hold the small arc.'},
 {t:'right',lab:'Half of the reflex angle',f:CF({A:cp(210),B:cp(330),P:cp(270)},{s:'PA PB OA OB',a:[['AOB>','240°',22,FL.BLU],['APB','120°',18]],raw:flArc(150,118,88,330,210,FL.GRN,7)}),note:'240° ÷ 2 = 120° (= 180° − 60°).'}]},
{id:'F-C2-9',m:'C2-9',c:['m5c5'],cap:'∠OAB has a radius arm: use the isosceles triangle',panels:[
 {t:'wrong',lab:'Halve the centre angle?',f:CF({A:cp(210),B:cp(330)},{s:'OA OB AB',a:[['AOB','120°',20],['OAB','?',26]],txt:[flT(150,224,'∠OAB = 60°? ✗',FL.RED,13)]}),note:'AO goes to the centre, not to the circle.'},
 {t:'right',lab:'OA = OB → equal base angles',f:CF({A:cp(210),B:cp(330)},{s:'OA OB AB',t:'OA OB',a:[['AOB','120°',20],['OAB','30°',30],['ABO','30°',30]]}),note:'(180° − 120°) ÷ 2 = 30°.'}]},
{id:'F-C2-10',m:'C2-10',c:['m5c2'],cap:'Moving P along the same arc keeps the angle',panels:[
 {t:'right',lab:'P here',f:CF({A:cp(220),B:cp(320),P:cp(60)},{s:'PA PB',hide:'O',a:[['APB','50°',30]]}),note:'Arms of different lengths…'},
 {t:'right',lab:'P moved',f:CF({A:cp(220),B:cp(320),P:cp(150)},{s:'PA PB',hide:'O',a:[['APB','50°',30]],name:{P:'P′'}}),note:'…same angle, because P stays on the same arc.'}]},
{id:'F-C2-11',m:'C2-11',c:['m5c1'],cap:'“AB subtends an angle at P” — the arms go to A and B',panels:[
 {t:'right',lab:'At P',f:CF({A:cp(210),B:cp(330),P:cp(100)},{s:'AB PA PB',col:{PA:FL.RED,PB:FL.RED},hide:'O',a:[['APB','60°',26]]}),note:'Corner at P, arms to A and to B.'},
 {t:'right',lab:'At the centre',f:CF({A:cp(210),B:cp(330)},{s:'AB OA OB',col:{OA:FL.RED,OB:FL.RED},a:[['AOB','120°',20]]}),note:'Corner at O, arms to A and to B.'}]},
{id:'F-C2-12',m:'C2-12',c:['m5c3','m5c1'],cap:'A diameter makes 180° at the centre',panels:[
 {t:'info',lab:'A chord',f:CF({A:cp(210),B:cp(330),P:cp(90)},{s:'OA OB PA PB',a:[['AOB','120°',20],['APB','60°',26]]}),note:'120° at the centre, 60° on the circle.'},
 {t:'right',lab:'Turn it into a diameter',f:CF({A:cp(180),B:cp(0),P:cp(90)},{s:'AB PA PB',a:[['AOB','180°',20,FL.BLU]],ra:'APB'}),note:'180° at the centre → 90° on the circle.'}]},
{id:'F-C2-13',m:'C2-13',c:['m4c1','m3c1'],cap:'Same degrees, different arc lengths',panels:[
 {t:'right',lab:'Two 60° arcs',f:{w:300,h:236,c:[[150,118,88],[150,118,44]],p:{O:[150,118],A:'0@20',B:'0@80',C:'1@20',D:'1@80'},s:'OA OB',a:[['AOB','60°',18]],raw:flArc(150,118,88,20,80,FL.GRN,7)+flArc(150,118,44,20,80,FL.AMB,7)},note:'Both arcs are 60°, but the outer (green) one is twice as long.'}]},
{id:'F-C2-14',m:'C2-14',c:['m4c1'],cap:'Equal chords give equal angles only in equal circles',panels:[
 {t:'info',lab:'Small circle',f:{w:240,h:180,c:[[120,90,40]],p:{O:[120,90],A:'0@180',B:'0@0'},s:'AB',a:[['AOB','180°',16]],len:[['AB','80',14]]},note:'Chord 80 is a diameter here: 180°.'},
 {t:'info',lab:'Big circle',f:{w:240,h:180,c:[[120,90,80]],p:{O:[120,90],A:flR([120,90],240,80),B:flR([120,90],300,80)},s:'AB OA OB',a:[['AOB','#',18]],len:[['AB','80',-14]]},note:'The same chord 80 in a bigger circle: a much smaller angle.'}]},
{id:'F-C2-15',m:'C2-15',c:['m7c5'],cap:'Tangent-chord angle = angle in the OTHER segment',panels:[
 {t:'wrong',lab:'Same side?',f:CF({A:cp(270),B:cp(30),Q:cp(330),T:{tan:[0,'A',70]},U:{tan:[0,'A',-70]}},{s:'TU AB QA QB',hide:'OTU',a:[['TAB','#',22,FL.BLU],['AQB','?',18]],txt:[flT(150,20,'∠AQB = tangent angle? ✗',FL.RED,13)]}),note:'Q is in the segment next to the tangent angle.'},
 {t:'right',lab:'Alternate segment',f:CF({A:cp(270),B:cp(30),P:cp(150),T:{tan:[0,'A',70]},U:{tan:[0,'A',-70]}},{s:'TU AB PA PB',hide:'OTU',a:[['TAB','#',22,FL.BLU],['APB','60°',26]],seg:[[0,'B','A','#FDE68A']]}),note:'P is across the chord from the tangent angle: equal angles.'}]},
{id:'F-C2-16',m:'C2-16',c:['m7c5','m7c1'],cap:'Tangent-chord angle is half the centre angle',panels:[
 {t:'wrong',lab:'Equal to ∠AOB?',f:CF({A:cp(270),B:cp(30),T:{tan:[0,'A',70]},U:{tan:[0,'A',-70]}},{s:'TU AB OA OB',hide:'TU',a:[['AOB','120°',20],['TAB','?',22,FL.BLU]],txt:[flT(150,20,'tangent angle = 120°? ✗',FL.RED,13)]}),note:'The centre angle is the double one.'},
 {t:'right',lab:'90° − 30° = 60°',f:CF({A:cp(270),B:cp(30),T:{tan:[0,'A',70]},U:{tan:[0,'A',-70]}},{s:'TU AB OA OB',hide:'TU',ra:'OAT',a:[['AOB','120°',20],['OAB','30°',30],['TAB','#',44,FL.BLU]]}),note:'Radius ⟂ tangent (90°), ∠OAB = 30°, so the tangent angle is 60° = ½ × 120°.'}]}
];
/* A18 needs real intersection geometry: built here */
(()=>{const e=FIGLIB.find(x=>x.id=='F-A18');const X=A18.X,Y=A18.Y;
 const tilt=(x)=>[x,40+(x-10)*Math.tan(10*Math.PI/180)];/* top line going right and down 10° */
 const U=tilt(10),V=tilt(230);
 e.panels=[
 {t:'wrong',lab:'Not parallel',f:AF({L:[10,140],R:[230,140],U,V,X,K:Y,Y:{x:['UV','XK']},P:flR(X,45,10),Q:flR(X,225,30)},{s:'LR UV QY',hide:'LRUVKPQ',name:{X:'X',Y:'Y'},a:[['RXY','#',22],['UYX','#',22,FL.BLU]],txt:[flT(120,170,'no arrows → not equal',FL.RED,13)]}),note:'Lines not parallel: the Z angles differ.'},
 {t:'right',lab:'Parallel (arrows)',f:AF({L:[10,140],R:[230,140],U:[10,60],V:[230,60],X,Y,Q:flR(X,225,30),Z:flR(Y,45,30)},{s:'LR UV QZ',pa:'LR UV',hide:'LRUVQZ',a:[['RXY','45°',22],['UYX','45°',22,FL.BLU]]}),note:'With parallel lines the Z (alternate) angles are equal.'}]})();
/* measure every '#' label, once */
function flAngle(P,k){const V=P[k[1]],A=P[k[0]],B=P[k[2]],a=[A[0]-V[0],A[1]-V[1]],b=[B[0]-V[0],B[1]-V[1]];let g=Math.acos(Math.max(-1,Math.min(1,(a[0]*b[0]+a[1]*b[1])/Math.hypot(...a)/Math.hypot(...b))))*180/Math.PI;return k.endsWith('>')?360-g:g}
FIGLIB.forEach(e=>e.panels.forEach(p=>{if(!p.f.a)return;let P=null;p.f.a.forEach(x=>{if(x[1]!='#')return;P=P||figPts(p.f).P;x[1]=Math.round(flAngle(P,x[0]))+'°'})}));
const FIGBY={};FIGLIB.forEach(e=>FIGBY[e.id]=e);
/* one picture card: panels side by side, each tagged ✗ / ✓ */
const FTAG={wrong:['✗','The wrong idea','fl-w'],right:['✓','What is true','fl-r'],info:['•','Compare','fl-i']};
function figCard(e,opt){opt=opt||{};const mi=typeof MISC!='undefined'?MISC.find(x=>x.id==e.m):null;
 return`<figure class="flc" data-fig="${e.id}"><figcaption><span class="fl-id">${e.id}</span> <b>${e.cap}</b>${mi&&!opt.bare?` <small>· fixes ${e.m}: “${tEsc(mi.title)}”</small>`:''}</figcaption><div class="fl-row">${e.panels.map(p=>`<div class="fl-p ${FTAG[p.t][2]}"><div class="fl-h">${FTAG[p.t][0]} ${p.lab}</div>${fig(p.f,'flfig')}<p>${p.note}</p></div>`).join('')}</div></figure>`}
