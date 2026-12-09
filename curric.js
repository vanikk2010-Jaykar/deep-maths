/* Curriculum map for Circles (Grade 7, IIT Foundation from the school level).
   Every lesson has a level:
     core  = Grade 7 core: what a Grade 7 child meets in school (Grades 6–7)
     fdn   = Foundation: a theorem schools teach in Grade 9 or 10, built here step by step; new tools are refreshed first (Tools section)
     ext   = Extension: beyond most school books
   g = the grade where most Indian school books (NCERT/CBSE) first teach it.
   tools = the Grade 7 ideas the lesson is built on. */
const CUR={
 m1c1:['core','6'],m1c2:['core','6'],m1c3:['core','6'],m1c4:['core','6'],
 m2c1:['core','6'],m2c2:['core','6'],m2c3:['core','6'],m2c4:['fdn','10','what a line can do: miss, touch or cut'],
 m3c1:['core','7'],m3c2:['core','7'],m3c3:['core','7'],m3c4:['core','7'],m3c5:['core','7'],m3c6:['core','7'],
 m4c1:['fdn','9','congruent triangles'],m4c2:['fdn','9','congruent triangles (RHS)'],m4c3:['fdn','9','perpendicular bisectors'],
 m4c4:['fdn','9','Pythagoras'],m4c5:['fdn','9','Pythagoras'],m4c6:['ext',null,'similar triangles'],m4c7:['fdn','9','Pythagoras'],
 m5c1:['fdn','9','isosceles triangles and the exterior angle'],m5c2:['fdn','9','angle at the centre'],m5c3:['fdn','9','angle sum of a triangle'],
 m5c4:['fdn','9','angles round a point (360°)'],m5c5:['fdn','9','isosceles triangles'],
 m6c1:['fdn','9','angle at the centre'],m6c2:['fdn','9','angles on a straight line'],m6c3:['fdn','9','properties of quadrilaterals'],m6c4:['fdn','9','opposite angles'],
 m7c1:['fdn','10','the shortest distance is the perpendicular'],m7c2:['fdn','10','Pythagoras'],m7c3:['fdn','10','congruent triangles (RHS)'],
 m7c4:['fdn','10','equal tangents',1],m7c5:['ext',null,'the angle in a semicircle and the angle sum of a triangle'],m7c6:['ext',null,'similar triangles'],
 m7c7:['fdn','10','tangent ⟂ radius'],m7c8:['fdn','10','tangent ⟂ radius',1],m7c9:['ext',null,'distances along a line'],
 m7c10:['ext',null,'touching circles'],m7c11:['fdn','10','area of a triangle = ½ × base × height',1]
};
/* The essential journey is 32 lessons. These 9 are "Explore further": optional, for children
   who are ready. The chapter is complete without them. */
const EXPLORE=['m4c6','m4c7','m7c4','m7c5','m7c6','m7c8','m7c9','m7c10','m7c11'];
const isXF=k=>EXPLORE.includes(k);
const xfTag=k=>isXF(k)?'<span class="xf" title="Optional: the chapter is complete without it">Explore further</span>':'';
window.EXPLORE=EXPLORE;window.isXF=isXF;window.xfTag=xfTag;
const CUR_NAME={core:'Grade 7 core',fdn:'Foundation',ext:'Extension'};
function curTag(k){const c=CUR[k];if(!c)return'';const t=c[0]=='ext'?'Extension':'Grade '+c[1]+(c[3]?' exercise':'');return`<span class="lt lt-${c[0]}" title="${c[0]=='core'?'Taught in school by Grade 7':c[0]=='fdn'?'Taught in school in Grade '+c[1]+': built here step by step, with any new tool refreshed first':'Beyond most school books'}">${t}</span>`}
function curNote(k){const c=CUR[k];if(!c)return'';const xf=isXF(k)?' <b>Explore further:</b> this lesson is optional. You can finish the chapter without it. Try it when the essential lessons feel easy.':'';let r=curNote0(k);if(xf)r=r.replace(' Try it when the lessons before it feel easy.','');return r+xf}
function curNote0(k){const c=CUR[k];if(!c)return'';
 const [lv,g,tools]=c;
 if(lv=='core')return`Every school teaches this, by Grade 7.`;
 if(lv=='fdn'&&c[3])return`In school books this is an exercise problem in Grade ${g}, not a main theorem. Here you build it from ${tools}.`;
 if(lv=='fdn')return`Most schools teach this in Grade ${g}. Here you build it from ${tools}.${/Pythagoras|congruent|isosceles|exterior|similar/.test(tools)?' New to you? <a href="#start-tools">Refresh the tools first</a>.':''}`;
 return`This goes beyond most school books. It uses ${tools}.${/similar|congruent|Pythagoras/.test(tools)?' <a href="#start-tools">Refresh the tools first</a>.':''} Try it when the lessons before it feel easy.`}

/* For teachers: for each module, what must be secure first, the reasoning it builds,
   and how it reaches IIT Foundation level. */
const CUR_MOD={
 1:{pre:'Measuring length with a ruler; using a compass.',tools:[],from:[],reason:'A circle is all the points at one fixed distance from the centre. Children use that single idea to decide if a point is inside, on or outside.',ext:'Compare a distance with the radius in problems where neither is given directly.'},
 2:{pre:'Points, lines and line segments; what an angle is.',tools:[],from:['m1c1','m1c2'],reason:'Name each part by how it is built (two radii make a sector, a chord makes a segment), not by how it looks. Explain why the diameter is the longest chord.',ext:'Count how a line can meet a circle (0, 1 or 2 points) and justify why never 3.'},
 3:{pre:'Perimeter and area of rectangles and triangles; multiplying decimals and fractions.',tools:[],from:['m1c2'],reason:'Discover that C ÷ d is the same for every circle; see πr² by cutting a circle into sectors and rearranging them.',ext:'Doubling the radius doubles C but makes the area 4 times bigger. Explain why, and combine areas in shaded regions.'},
 4:{pre:'Angle sum of a triangle; right angles; squares and square roots.',tools:['tool1','tool6'],from:['m2c1','m1c2'],reason:'Spot the hidden right triangle: radius, distance from the centre and half the chord.',ext:'Two parallel chords on the same or opposite sides; the common chord of two circles; crossing chords.'},
 5:{pre:'Angles on a straight line and round a point.',tools:['tool2','tool3'],from:['m2c2'],reason:'Prove that the angle at the centre is double the angle on the circle, then use it for every other angle fact.',ext:'Chains of three or more steps, the reflex-angle case, and figures turned round or drawn untidily.'},
 6:{pre:'Angles on a straight line; the names of quadrilaterals (parallelogram, rhombus, trapezium).',tools:['tool2'],from:['m5c1'],reason:'Prove that opposite angles add to 180°, and use the reverse to test whether four points lie on a circle.',ext:'Mix cyclic quadrilaterals with isosceles triangles and extended sides.'},
 7:{pre:'Angles on a straight line; squares and square roots.',tools:['tool1','tool6','tool5'],from:['m2c4','m1c2'],reason:'Use tangent ⟂ radius (taught in Lesson 1 of this module) and equal tangents to turn any tangent figure into right triangles and equal lengths.',ext:'Circles inside polygons, touching circles, common tangents, and the alternate segment theorem.'}
};
window.CUR=CUR;window.curTag=curTag;window.curNote=curNote;window.CUR_MOD=CUR_MOD;

/* Next steps for a module, from what the child has actually done */
function modNext(n){const ks=CM[n].map((c,i)=>'m'+n+'c'+(i+1)),T=i=>CM[n][i][0];
 const left=ks.map((k,i)=>[k,i]).filter(([k])=>!ST.seen[k]&&!isXF(k)),xfl=ks.map((k,i)=>[k,i]).filter(([k])=>!ST.seen[k]&&isXF(k)),chal=ks.map((k,i)=>[k,i]).filter(([k])=>ST.seen[k]&&!(ST.chal&&ST.chal[k])&&CUR[k]&&CUR[k][0]!='core');
 const li=[];
 if(left.length)li.push(`Finish ${left.length==1?'this lesson':'these lessons'}: ${left.slice(0,3).map(([k,i])=>`<a href="#m${n}-c${i+1}">${T(i)}</a>`).join(', ')}${left.length>3?` and ${left.length-3} more`:''}.`);
 else li.push('Every essential lesson in this module is understood. ✓');
 if(chal.length)li.push(`Try an IIT Foundation challenge: <a href="#m${n}-c${chal[0][1]+1}">${T(chal[0][1])}</a>${chal.length>1?` (${chal.length} challenges not tried yet)`:''}.`);
 li.push('Then practise below, starting at Level I. Level III questions are IIT Foundation level.');
 if(xfl.length&&!left.length)li.push(`Ready for more? Explore further (optional): ${xfl.slice(0,2).map(([k,i])=>`<a href="#m${n}-c${i+1}">${T(i)}</a>`).join(', ')}${xfl.length>2?` and ${xfl.length-2} more`:''}.`);
 return`<div class="mn-next"><h3>Your next steps</h3><ul>${li.map(x=>`<li>${x}</li>`).join('')}</ul></div>`}
window.modNext=modNext;

/* ---------- What each lesson teaches ----------
   kind: C = concept (what something is), P = property (what is always true, and why),
         S = skill (how to use it in problems)
   say: the idea in one sentence;  on: the lessons it is built on;  rel: the relation it shows
   wi: a "What if?" question and its answer */
const IKIND={C:['Concept','What something is: its name and its definition.'],P:['Property','What is always true about it, and why.'],S:['Skill','How to use it in problems.']};
const IDEA={
 m1c1:{k:'C',say:'A circle is all the points that are the same distance from one fixed point, the centre.<br>The circle is the curve, not the inside.'},
 m1c2:{k:'C',say:'The radius joins the centre to the circle.<br>The diameter goes right across through the centre.<br><b>Always true:</b> the diameter is two radii, d = 2r.',rel:'diam'},
 m1c3:{k:'C',say:'Compare the distance from the centre with the radius:<br>Less → inside<br>Equal → on the circle<br>More → outside',rel:'pos'},
 m1c4:{k:'C',say:'Concentric circles → the same centre.<br>Congruent circles → the same radius.'},
 m2c1:{k:'C',say:'A chord is a line segment joining two points on the circle.<br><b>Always true:</b> the diameter is the longest chord.',rel:'chord'},
 m2c2:{k:'C',say:'An arc is a piece of the circle.<br>Less than half → minor arc<br>More than half → major arc<br>Exactly half → semicircle',rel:'arc'},
 m2c3:{k:'C',say:'Sector → cut off by two radii, like a pizza slice.<br>Segment → cut off by a chord, like the edge of a watermelon slice.',rel:'arc'},
 m2c4:{k:'C',say:'A line and a circle can meet at:<br>0 points → the line misses<br>1 point → a tangent<br>2 points → a secant<br>Never at three.'},
 m3c1:{k:'C',say:'The circumference is the distance round the circle.<br><b>Always true:</b> for every circle, circumference ÷ diameter is the same number, π (about 3.14 or 22/7).',rel:'circ'},
 m3c2:{k:'S',say:'Find the radius first, then use C = 2πr. If the diameter is given, C = πd.',on:['m3c1','m1c2'],rel:'circ',wi:['What if the question gives the diameter?','Use C = πd straight away. Or halve the diameter to get r, then use 2πr. Both give the same answer.']},
 m3c3:{k:'S',say:'The perimeter of a semicircle is the curved part plus the straight edge: πr + 2r. For a quadrant it is ½πr + 2r.',on:['m3c2','m2c2'],rel:'circ',wi:['What if the shape is three quarters of a circle?','Curved part = ¾ × 2πr, plus the two straight radii: ¾ × 2πr + 2r.']},
 m3c4:{k:'S',say:'In one full turn, a wheel that rolls without slipping moves forward one circumference.<br>Distance = number of turns × circumference.',on:['m3c2'],rel:'wheel',wi:['What if the wheel is bigger?','Each turn covers more ground, so it needs fewer turns for the same distance.']},
 m3c5:{k:'P',say:'The area of a circle is πr². It depends on the radius multiplied by itself.',on:['m1c2','m3c1'],rel:'area',wi:['What if the radius is halved?','The area becomes one quarter, because ½ × ½ = ¼.']},
 m3c6:{k:'S',say:'For a ring or a shaded region, find the big area and take away the small one. For a ring: π(R² − r²).',on:['m3c5','m1c4'],rel:'area',wi:['What if both radii grow by 1 cm?','The ring gets bigger, even though its width stays the same, because the outer edge is now longer.']},
 m4c1:{k:'P',say:'In the same circle, equal chords cut off equal arcs and make equal angles at the centre. The reverse is true too.',on:['m2c1','m2c2'],rel:'chord',wi:['What if the two chords are in circles of different sizes?','Then equal chords do not give equal arcs. The property needs the same circle, or circles of the same size.']},
 m4c2:{k:'P',say:'The perpendicular from the centre to a chord cuts the chord into two equal halves.',on:['m2c1','m1c2'],rel:'chord',wi:['What if the line from the centre meets the chord at some other angle, not 90°?','It does not reach the midpoint. Only the perpendicular cuts the chord in half.']},
 m4c3:{k:'P',say:'The perpendicular bisector of every chord passes through the centre.<br>So the bisectors of two chords that are <b>not parallel</b> meet at the centre.',on:['m2c1','m1c1'],wi:['What if you have only one chord?','Its perpendicular bisector passes through the centre, but you cannot tell where on that line. You need a second chord.']},
 m4c4:{k:'P',say:'In the same circle (or circles of the same size):<br>Equal chords are the same distance from the centre.<br>Chords the same distance from the centre are equal.',on:['m2c1','m4c2'],rel:'chord',wi:['What if one chord is closer to the centre than the other?','The closer chord is longer. The diameter, at distance 0, is the longest of all.']},
 m4c5:{k:'S',say:'When a chord and the radius appear together, draw the perpendicular from the centre. You get a right triangle: r² = d² + (half the chord)².',on:['m4c2'],rel:'chord',wi:['What if you know the chord and its distance, but not the radius?','Use the same right triangle the other way: r² = d² + (half the chord)².']},
 m4c6:{k:'P',say:'When two chords AB and CD cross at P, PA × PB = PC × PD.',on:['m2c1'],wi:['What if the two lines meet outside the circle?','The rule still works, measured from P: PA × PB = PC × PD.']},
 m4c7:{k:'P',say:'When two circles cross, the line joining their centres is the perpendicular bisector of their common chord.',on:['m2c1','m4c2'],wi:['What if the two circles are the same size?','Then the common chord also cuts the line of centres in half: the two lines bisect each other.']},
 m5c1:{k:'P',say:'The angle an arc makes at the centre is double the angle it makes at any point on the rest of the circle.',on:['m2c2','m1c2'],rel:'centre',wi:['What if the point moves along the major arc?','The angle at the point does not change. It is always half the angle at the centre.']},
 m5c2:{k:'P',say:'Angles standing on the same arc, from the same side, are equal.',on:['m2c2','m5c1'],rel:'centre',wi:['What if the two points are on opposite sides of the chord?','Then the angles are not equal. They add up to 180°.']},
 m5c3:{k:'P',say:'The angle in a semicircle is 90°. A diameter always makes a right angle at the circle.',on:['m1c2','m5c1'],rel:'semi',wi:['What if the chord is not a diameter?','The angle is no longer 90°: less than 90° on the major arc, more than 90° on the minor arc.']},
 m5c4:{k:'P',say:'When the point is on the minor arc, use the reflex angle at the centre: the angle on the circle is half of (360° − ∠AOB).',on:['m2c2','m5c1'],rel:'centre',wi:['What if ∠AOB is exactly 180°?','Then both arcs are semicircles, and the angle on the circle is 90° from either side.']},
 m5c5:{k:'S',say:'Join the centre to points on the circle. Two radii are equal, so the triangle is isosceles and its base angles are equal.',on:['m1c2'],wi:['What if the angle at the centre is 60°?','The base angles are (180° − 60°) ÷ 2 = 60° each, so the triangle is equilateral.']},
 m6c1:{k:'P',say:'In a cyclic quadrilateral, opposite angles add up to 180°.',on:['m5c1','m2c2'],rel:'cyclic',wi:['What if the quadrilateral is not cyclic?','Opposite angles need not add up to 180°. All four angles still add up to 360°.']},
 m6c2:{k:'P',say:'If a side of a cyclic quadrilateral is extended, the exterior angle equals the interior opposite angle.',on:['m6c1'],rel:'cyclic',wi:['What if you extend a different side?','The rule works at every corner: each exterior angle equals the interior opposite angle.']},
 m6c3:{k:'P',say:'Among the special quadrilaterals, only rectangles, squares and isosceles trapeziums fit in a circle.<br>A cyclic parallelogram is always a rectangle.<br>Many quadrilaterals with no special name are cyclic too.',on:['m6c1'],wi:['What if you try to draw a rhombus in a circle?','It only fits if it is a square. Any other rhombus cannot be cyclic.']},
 m6c4:{k:'P',say:'If the opposite angles of a quadrilateral add up to 180°, its four corners lie on one circle.',on:['m6c1'],rel:'cyclic',wi:['What if the opposite angles add up to 170°?','Then the four corners are not on one circle.']},
 m7c1:{k:'P',say:'A tangent is perpendicular to the radius at the point where it touches the circle.',on:['m2c4','m1c2'],wi:['What if a line meets the end of the radius at 80°?','It is not a tangent. It cuts the circle again at a second point.']},
 m7c2:{k:'S',say:'Join the centre to the outside point and to the touching point. You get a right triangle: PT² = OP² − r².',on:['m7c1'],rel:'tangent',wi:['What if P is on the circle?','Then OP = r, so the tangent length is 0.']},
 m7c3:{k:'P',say:'The two tangents from an outside point are equal in length.',on:['m7c1','m2c4'],rel:'tangent',wi:['What if P moves farther away from the circle?','Both tangents get longer, but they always stay equal to each other.']},
 m7c4:{k:'S',say:'For a circle inside a quadrilateral, split each side into two tangent pieces. Equal tangents give AB + CD = AD + BC.',on:['m7c3']},
 m7c5:{k:'P',say:'The angle between a tangent and a chord equals the angle in the alternate segment.',on:['m2c4','m5c2'],wi:['What if the chord is a diameter?','The angle in the alternate segment is 90°, so the tangent meets the diameter at 90°, as it should.']},
 m7c6:{k:'P',say:'For a tangent PT and a secant PAB from the same point: PT² = PA × PB.',on:['m2c4','m4c6'],wi:['What if the secant passes through the centre?','Then PA = OP − r and PB = OP + r, so PT² = OP² − r²: Pythagoras again.']},
 m7c7:{k:'P',say:'A line at 90° to a radius, at its end on the circle, is a tangent. This is the reverse of tangent ⟂ radius.',on:['m7c1'],wi:['What if the line is at 90° to the radius, but crosses it before the end?','It cuts the circle at two points. It is a secant, not a tangent.']},
 m7c8:{k:'P',say:'For any line, exactly two tangents are parallel to it, at the two ends of the diameter that is perpendicular to it.',on:['m7c1','m2c1'],wi:['What if the given line is itself a tangent?','There are still two: the line itself and one on the opposite side of the circle.']},
 m7c9:{k:'P',say:'When two circles touch, the distance between their centres is:<br>R + r → touching outside<br>R − r → touching inside',on:['m1c2','m1c4'],wi:['What if two circles of the same size touch inside?','That is impossible: R − r = 0, so they would be the same circle.']},
 m7c10:{k:'P',say:'Two different circles can have 4, 3, 2, 1 or 0 common tangents, depending on how far apart their centres are.<br>(The same circle drawn twice would have endless common tangents.)',on:['m2c4','m7c9'],wi:['What if one circle is completely inside the other, without touching?','They have no common tangents at all.']},
 m7c11:{k:'P',say:'For the circle inside a triangle (the incircle):<br>r = the inradius, the radius of that circle.<br>s = the semiperimeter, half the perimeter: s = (a + b + c) ÷ 2.<br>Area of the triangle = r × s.<br>Why: join the centre to the three corners. You get three triangles, each with height r and bases a, b and c. Area = ½ r a + ½ r b + ½ r c = r × (a + b + c) ÷ 2 = r × s.',on:['m7c3','m7c1'],wi:['What if you know the area and the perimeter, but not r?','Divide: r = area ÷ s.']}
};
const kindCount=k=>Object.values(IDEA).filter(x=>x.k==k).length;
window.IDEA=IDEA;window.IKIND=IKIND;window.kindCount=kindCount;

/* ---------- pieces shown inside a lesson ---------- */
function kindTag(k){const I=IDEA[k];return I?`<span class="kd kd-${I.k}">${IKIND[I.k][0]}</span>`:''}
function stageName(k){const I=IDEA[k];return!I?'The rule & why':I.k=='C'?'The concept':I.k=='P'?'The property & why':'The skill & why'}
function ideaBox(k){const I=IDEA[k];if(!I)return'';const[nm,mean]=IKIND[I.k];
 const on=(I.on||[]).filter(x=>IDEA[x]).map(x=>{const n=x[1],c=x.slice(3);return`<a href="#m${n}-c${c}">${CM[n][c-1][0]}</a>`});
 return`<div class="ib ib-${I.k}"><p class="ib-k"><span class="kd kd-${I.k}">${nm}</span> ${mean}</p><p class="ib-s">${String(I.say).replace(/([.?!])\s+(?=[^\sa-z])/g,'$1<br>')}</p>
  ${I.k=='P'?'<p class="ib-x">Stuck on a problem? Use this property to get out.</p>':''}
  ${on.length?`<div class="ib-on"><b>Built on:</b><ul>${on.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}</div>`}
function guessCard(){return`<ol class="guess"><li><b>What changes?</b></li><li><b>What stays the same?</b></li><li><b>Make a guess.</b></li><li><b>Test it</b> on a new figure. Is your guess still true?</li></ol>`}
function whatIf(k){const I=IDEA[k];if(!I||!I.wi)return'';return`<details class="whatif"><summary><b>What if</b> ${I.wi[0].replace(/^What if /,'')}<span class="wi-t">Think first, then tap</span></summary><p>${I.wi[1]}</p></details>`}
function relBox(k){const I=IDEA[k];return I&&I.rel&&typeof RELS!='undefined'?`<div data-lw="rel" data-r="${I.rel}"></div>`:''}
Object.assign(window,{kindTag,stageName,ideaBox,guessCard,whatIf,relBox});
