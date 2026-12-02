'use strict';
/* ===== Start here: why learn circles · how to look at a problem (S·C·A·N·C) · clue finder ===== */
WG.whyCards=h=>{
h.innerHTML=`<div class="spark" style="grid-template-columns:repeat(3,1fr)">
<div><span>🚲</span><b>In the real world</b><br>Wheels and gears, clocks, round tables, roads and roundabouts, bridges with arches, belts on pulleys, satellite orbits, the lens in your eye — all circles. Engineers use tangents to make roads and railway curves smooth.</div>
<div><span>🎯</span><b>In exams &amp; later classes</b><br>IIT Foundation, NTSE and Olympiad papers love circle angle-chasing: centre angles, cyclic quadrilaterals and tangents. In Classes 9 and 10 these become full proofs, and later they power trigonometry and coordinate geometry.</div>
<div><span>🧠</span><b>In your thinking</b><br>Circle problems train you to <b>spot hidden isosceles triangles</b> (two radii!), hidden right angles (diameter, tangent) and to give a <b>reason for every step</b>.</div></div>
<div class="card"><h3 style="font-size:1.15rem">Where each module shows up</h3><div style="overflow:auto"><table class="t" style="text-align:left"><tr><th>Module</th><th>Where you will use it</th></tr>
<tr><td style="text-align:left"><b>1 · Meet the circle</b></td><td style="text-align:left">Wheels, clocks, drawing with a compass, rings and bangles</td></tr>
<tr><td style="text-align:left"><b>2 · Parts of a circle</b></td><td style="text-align:left">Pizza slices (sectors), rainbows (arcs), cut fruit (segments)</td></tr>
<tr><td style="text-align:left"><b>3 · Circumference &amp; area</b></td><td style="text-align:left">Running tracks, fencing a round garden, how far a wheel travels</td></tr>
<tr><td style="text-align:left"><b>4 · Chords</b></td><td style="text-align:left">Finding the centre of a broken plate or an arch, round windows</td></tr>
<tr><td style="text-align:left"><b>5 · Angles in a circle</b></td><td style="text-align:left">Theatre seats, the best spot to shoot at goal, camera angles</td></tr>
<tr><td style="text-align:left"><b>6 · Cyclic quadrilaterals</b></td><td style="text-align:left">Four points on a round table or track; checking if four points lie on one circle</td></tr>
<tr><td style="text-align:left"><b>7 · Tangents</b></td><td style="text-align:left">A wheel touching the road, belts round pulleys, the horizon from a tall tower</td></tr></table></div></div>`};
WG.playbook=h=>{
const S5=[['S','Sketch &amp; label','Draw a BIG circle and mark the centre O. Put every given angle and length on the figure. Mark equal radii with ticks.'],['C','Clue-hunt','Underline clue words: <i>diameter, centre, tangent, chord, cyclic, same arc</i>. Each word points to a tool (try the Clue Finder below).'],['A','Aim','Circle what you must find. Is it an angle at the centre, an angle on the circle, a length?'],['N','Name the tool &amp; work','Which property links what I <em>know</em> to what I <em>need</em>? Write it in words first, then calculate one step at a time.'],['C','Check','Do the angles of each triangle add to 180°? Do opposite angles of a cyclic quadrilateral add to 180°? Does it look right?']];
h.innerHTML=`<div class="tabs" style="gap:10px;align-items:stretch">${S5.map((s,i)=>`<div class="card" style="flex:1;min-width:170px;margin:0;border-top:4px solid ${['#7C3AED','#F59E0B','#F4634E','#10B981','#0EA5E9'][i]}"><div class="big">${s[0]}</div><b>${s[1]}</b><p style="font-size:.9rem;margin:.3em 0 0">${s[2]}</p></div>`).join('')}</div><p style="color:#6B6B85;margin-top:8px">🔁 If you are stuck: <b>join the centre</b> to the points on the circle (radii make isosceles triangles!), <b>name unknown angles x, y</b>, and write down every circle fact you know about that figure — one of them will connect.</p>`};
const CL=[
['cen','The centre O is joined to points','Two radii make an <b>isosceles triangle</b>: the base angles are equal. The angle at the centre = 2 × the angle on the circle (same arc).','Mark OA = OB with ticks and find the base angles.',[5,4]],
['dia','“Diameter” or “semicircle”','The angle in a semicircle is <b>90°</b>. The perpendicular from the centre bisects a chord.','Look for the right angle at the point on the circle.',[5]],
['seg','Two angles stand on the same arc','<b>Angles in the same segment are equal.</b> If one point is on the other side, the two angles add to 180°.','Shade the arc; find every angle that “looks at” it.',[5]],
['cyc','“Cyclic quadrilateral” / four points on a circle','Opposite angles add to <b>180°</b>. An exterior angle = the interior opposite angle.','Pair up opposite corners.',[6]],
['tan','“Tangent”','Tangent ⟂ radius at the point of contact (90°). Two tangents from one point are <b>equal</b>. Tangent–chord angle = angle in the alternate segment.','Draw the radius to the point of contact and mark 90°.',[7]],
['chd','Chord + distance from the centre','Drop a perpendicular from O: it bisects the chord. Then <b>r² = d² + (half-chord)²</b>.','Draw the right triangle: radius as the long side.',[4]],
['rad','Radius / radii / isosceles','All radii are equal — every triangle with two radii is isosceles.','Join O to each point and tick the equal sides.',[1,4]],
['par','Parallel lines (∥) in a circle','Alternate and co-interior angles, and: a cyclic trapezium is isosceles.','Find the transversal and mark the equal angles.',[6,5]],
['are','Area, circumference, perimeter, π','C = 2πr = πd, area = πr². Remember the straight edges of a semicircle or quadrant.','List the pieces, then add or subtract.',[3]]];
WG.clueFinder=h=>{
h.innerHTML=`<p style="color:#6B6B85;margin:0 0 8px">Tick the clues you see in a problem — I’ll tell you which tool to reach for and what to try first.</p><div class="tabs" id="cl">${CL.map(c=>`<label class="pill ck" style="cursor:pointer"><input type="checkbox" data-c="${c[0]}"> ${c[1]}</label>`).join('')}</div><div id="clo"></div>`;
const out=()=>{const onn=$$('[data-c]:checked',h).map(x=>CL.find(c=>c[0]==x.dataset.c));$('#clo',h).innerHTML=onn.length?onn.map(c=>`<div class="card" style="border-left:5px solid #10B981"><b>${c[1]}</b><p style="margin:.3em 0">🔧 <b>Tool:</b> ${c[2]}</p><p style="margin:.3em 0">👉 <b>First move:</b> ${c[3]}</p>${c[4].map(m=>`<a class="btn alt sm" href="#m${m}">Learn it · Module ${m}</a>`).join(' ')}</div>`).join(''):'<div class="rd">No clues ticked yet. Try ticking two together — real problems usually combine them!</div>'};
h.addEventListener('change',out);out()};
const RP=[
{q:'AB is a <mark class="m-dia">diameter</mark> of a circle with centre O and P is a point on the circle. If ∠PBA = 42°, find ∠PAB.',steps:['<b>Clue:</b> “diameter” → the angle at P is 90° (angle in a semicircle).','<b>Aim:</b> an angle in △APB.','<b>Tool:</b> angle sum of a triangle.','<b>Work:</b> ∠PAB = 180° − 90° − 42° = 48°.','<b>Check:</b> 48 + 42 + 90 = 180 ✓']},
{q:'PA and PB are <mark class="m-tan">tangents</mark> from P to a circle with centre O. ∠APB = 70°. Find ∠AOB.',steps:['<b>Clue:</b> tangents → the radius meets each tangent at 90°.','<b>Sketch:</b> quadrilateral OAPB with two right angles.','<b>Tool:</b> angles of a quadrilateral add to 360°.','<b>Work:</b> ∠AOB = 360° − 90° − 90° − 70° = 110°.']},
{q:'ABCD is a <mark class="m-cyc">cyclic quadrilateral</mark> with ∠A = 3x and ∠C = x. Find x.',steps:['<b>Clue:</b> cyclic → opposite angles add to 180°.','<b>Set up:</b> 3x + x = 180°.','<b>Work:</b> 4x = 180° → x = 45°.','<b>Check:</b> 135° + 45° = 180° ✓']},
{q:'A <mark class="m-chd">chord</mark> 16 cm long is 6 cm from the centre. Find the radius.',steps:['<b>Clue:</b> chord + distance from centre → drop the perpendicular; it bisects the chord.','<b>Sketch:</b> right triangle with legs 8 and 6, radius as hypotenuse.','<b>Work:</b> r² = 8² + 6² = 100 → r = 10 cm.']}];
WG.readProblem=h=>{
h.innerHTML=`<p style="color:#6B6B85;margin:0 0 8px">See how an expert <em>reads</em> a problem before calculating. Pick a problem, then reveal the thinking one step at a time.</p><div class="tabs">${RP.map((r,i)=>`<button class="pill" data-i="${i}">Problem ${i+1}</button>`).join('')}</div><div id="rpb"></div>`;
const show=i=>{const r=RP[i];$$('.pill',h).forEach((b,j)=>b.classList.toggle('on',i==j));$('#rpb',h).innerHTML=`<div class="card"><div style="font-size:1.05rem">${r.q}</div><div id="rps"></div><button class="btn sm" id="rpn">Reveal next thought →</button></div>`;let k=0;$('#rpn',h).onclick=()=>{if(k<r.steps.length){$('#rps',h).insertAdjacentHTML('beforeend',`<div class="st" style="background:#fafaff;border-left:4px solid #10B981;padding:8px 12px;margin:8px 0;border-radius:0 10px 10px 0">${r.steps[k++]}</div>`);if(k==r.steps.length){$('#rpn',h).disabled=true;award(3,'rp'+i)}}}};
$$('.pill',h).forEach(b=>b.onclick=()=>show(+b.dataset.i));show(0)};
/* the S·C·A·N·C movie: one book problem solved slowly */
{const O=[300,165],R=105,A=on(O,R,180),B=on(O,R,0),P=on(O,R,60),Qq=on(O,R,250);
MV.look={title:'Solve a problem the S·C·A·N·C way',steps:[
 {c:'<b>Problem:</b> AB is a diameter, P is on the circle and ∠PBA = 42°. Q is on the other side. Find ∠PQB.',d:1.6},
 {c:'<b>S — Sketch:</b> draw it big. Mark the 42° at B.',d:2.4},
 {c:'<b>C — Clue:</b> “diameter” → the angle at P in △APB is <b>90°</b>.',d:1.6},
 {c:'<b>A — Aim:</b> ∠PQB. It stands on arc PB… and so does ∠PAB!',d:2},
 {c:'<b>N — Name the tool &amp; work:</b> ∠PAB = 180° − 90° − 42° = 48°. Angles in the same segment are equal → ∠PQB = <b>48°</b>.',d:2},
 {c:'<b>C — Check:</b> 90 + 42 + 48 = 180 ✓. The answer is 48°.',d:1.2}],keys:[4,5],
 draw:(k,t,p)=>{let s=G.fade(G.tag([120,40],'Find ∠PQB',CK.ink),1);s+=K.circle(O,R,k==0?p(0):1)+K.cen(O,1);
  if(k>=1){s+=G.seg(A,B,p(1),CK.chord,4)+G.seg(A,P,p(1),CK.chord,4)+G.seg(P,B,p(1),CK.chord,4)+G.seg(P,Qq,p(1),CK.chord,3)+G.seg(Qq,B,p(1),CK.chord,3)+G.fade(K.lab(A,O,'A')+K.lab(B,O,'B')+K.lab(P,O,'P')+K.lab(Qq,O,'Q')+K.ang(B,A,P,'42°',1,34),p(1))}
  if(k>=2)s+=G.fade(S.rt(P,A,B,14)+G.t(add(P,[-6,30]),'90°',CK.ang,15),p(2));
  if(k>=3)s+=G.fade(K.arc(O,R,0,60,CK.arc,8),p(3))+K.ang(Qq,P,B,k>=4?'48°':'?',p(3),30,'#7C3AED');
  if(k>=4)s+=K.ang(A,P,B,'48°',p(4),36,'#7C3AED');
  if(k>=5)s+=G.ok([120,90],p(5));return s}};
MVKEY.look=[4,5];}
