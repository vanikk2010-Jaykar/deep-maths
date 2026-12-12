/* For teachers: a one-session observation sheet for trying the Circles chapter with real children.
   It checks the goal of the site: can a Grade 7 child use it alone, and move from understanding
   a concept to reasoning through a problem they have never seen? */
const TRIAL=[
 {t:'Find the way',min:5,ask:'Open the site and find <b>Module 4, Lesson 2</b> (the perpendicular from the centre bisects a chord).',watch:['Did the child find it without help?','Which way did they go: the menu, All lessons, or search?'],rec:['Found it: alone / with a hint / not found','Time taken: ____ min']},
 {t:'Learn one lesson alone',min:15,ask:'Work through all eight stages of the lesson. Do not help unless the child is stuck for more than 2 minutes.',watch:['Did they try the Explore puzzle before looking at the rule?','In Notice, did they make a guess before the rule appeared?','Did they read the “Property” box and the “When to use it” card?','Did they pass the 3-question check?'],rec:['Check: ___ of 3 right the first time','Where they slowed down or skipped: ________________']},
 {t:'Say it back',min:2,ask:'Close the screen. Ask: “What did you learn? Which concepts is it built on?”',watch:['Did they say it is a property (always true), not just a formula?','Did they mention the chord, the centre and the 90° angle?','Could they say WHY it is true (two congruent right triangles)?'],rec:['Said it correctly: yes / partly / no','Their words: ________________']},
 {t:'Use it in a new problem (on paper)',min:10,ask:'<b>Problem 1.</b> A circle has radius 10 cm. A chord is 12 cm long. How far is the chord from the centre?<br><b>Problem 2 (unfamiliar).</b> Two parallel chords, 16 cm and 12 cm long, are on <b>opposite sides</b> of the centre of a circle of radius 10 cm. How far apart are they?',watch:['Did they draw and label a figure first (S·C·A·N·C)?','Did they use HALF the chord?','In Problem 2, did they find each distance and then add them?'],rec:['Problem 1: ____ (answer 8 cm)','Problem 2: ____ (answer 6 + 8 = 14 cm)']},
 {t:'When stuck',min:3,ask:'Note what the child did the moment they got stuck.',watch:['Did they open “Which formula do I need?”, ask Asha Ma’am, or use a hint?','Did that help them to continue on their own?'],rec:['Used: ________________','It helped: yes / partly / no']},
 {t:'IIT Foundation challenge',min:8,ask:'Back on the site, open the IIT Foundation challenge at the end of the lesson.',watch:['Did they attempt all three questions?','Did they read the working after a wrong answer?'],rec:['Challenge: ___ of 3 right the first time (2 = mastered)']}
];
const PILOT={
 before:[['What is a chord? Draw one in a circle.','Any segment joining two points on the circle.'],['A right triangle has sides 6 cm and 8 cm next to the right angle. How long is the longest side?','10 cm'],['What is √64?','8'],['Two angles of a triangle are 90° and 35°. Find the third.','55°'],['Draw a circle. Mark its centre O, a radius and a diameter.','Check the labels are in the right places.']],
 after:[['Concept','In your own words: what does the perpendicular from the centre do to a chord? Why?','It cuts the chord into two equal halves, because the two right triangles are congruent (RHS).'],
  ['Application','A circle has radius 13 cm. A chord is 24 cm long. How far is the chord from the centre?','Half the chord is 12 cm. d² = 13² − 12² = 25, so d = 5 cm.'],
  ['Unfamiliar problem','In a circle, a chord 16 cm long is 6 cm from the centre. Another chord of the same circle is 12 cm long. How far is it from the centre?','First find r: r² = 8² + 6² = 100, so r = 10 cm. Then d² = 10² − 6² = 64, so d = 8 cm.']],
 week:[['Without opening the lesson: a circle has radius 5 cm and a chord is 8 cm long. How far is the chord from the centre?','3 cm'],
  ['Two parallel chords, 6 cm and 8 cm long, are on the same side of the centre of a circle of radius 5 cm. How far apart are they?','Distances 4 cm and 3 cm, so 1 cm apart.'],
  ['Which property did you use? Say it in one sentence.','The perpendicular from the centre bisects the chord (then Pythagoras).']]};
Object.assign(TXT,{trialLesson:'<b>Module 4, Lesson 2</b> (the perpendicular from the centre bisects a chord)'});
function trialView(){
 VW().innerHTML=`<section class="simple trial"><h1 class="ptitle">Try it with children: a small pilot</h1>
  <p class="lead">A pilot kit for the ${TXT.name} chapter: a check before, an observation sheet for one session of about 45 minutes, a check straight after, and one a week later. It tests the main goal of Deep Maths: can a Grade 7 child use the chapter <b>alone</b>, and move from understanding a concept to <b>reasoning through a problem they have never seen</b>?</p>
  <div class="rowb tr-bar"><button class="btn alt" data-pr>Print or save as PDF</button></div>
  <h2 class="tr-h">The pilot in four steps</h2>
  <p>Try the chapter with <b>6 to 10 Grade 7 children</b> with different levels of maths. This is a small pilot to learn what to improve, not a formal study. All the problems use one lesson: ${TXT.trialLesson}.</p>
  <ol class="tr-steps"><li><b>Before:</b> a 5-minute check on paper (step A).</li><li><b>During:</b> one session on the site with the observation sheet (step B).</li><li><b>Straight after:</b> three questions on paper (step C).</li><li><b>One week later:</b> three questions, without opening the lesson again (step D).</li></ol>
  <h2 class="tr-h">A. Before: what the child already knows <small>about 5 min</small></h2>
  <table class="tr-q"><thead><tr><th scope="col">Question</th><th scope="col">Answer to look for</th><th scope="col">✓ / ✗</th></tr></thead><tbody>${PILOT.before.map(([q,a])=>`<tr><td>${q}</td><td>${a}</td><td></td></tr>`).join('')}</tbody></table>
  <h2 class="tr-h">B. During: the observation sheet</h2>
  <div class="tr-meta"><span>Child: ____________</span><span>Date: ________</span><span>Device: phone / tablet / computer</span><span>Observer: ____________</span></div>
  <h2 class="tr-h">Before you start</h2><ul class="tr-l"><li>Tell the child: “You are testing the website, not yourself.”</li><li>Do not teach or help unless they are stuck for more than 2 minutes. Write down where you helped.</li><li>Have a notebook and pencil ready for task 4.</li></ul>
  ${TRIAL.map((x,i)=>`<article class="tr-t"><h2><span>${i+1}</span>${x.t} <small>about ${x.min} min</small></h2><p class="tr-ask">${x.ask}</p>
   <div class="tr-g"><div><h3>Watch for</h3><ul>${x.watch.map(w=>`<li>${w}</li>`).join('')}</ul></div><div><h3>Record</h3><ul class="tr-rec">${x.rec.map(r=>`<li>${r}</li>`).join('')}</ul></div></div></article>`).join('')}
  <h2 class="tr-h">C. Straight after: three questions on paper <small>about 10 min</small></h2>
  <table class="tr-q"><thead><tr><th scope="col">Type</th><th scope="col">Question</th><th scope="col">Answer to look for</th><th scope="col">✓ / ✗</th></tr></thead><tbody>${PILOT.after.map(([t,q,a])=>`<tr><td><b>${t}</b></td><td>${q}</td><td>${a}</td><td></td></tr>`).join('')}</tbody></table>
  <h2 class="tr-h">D. One week later: does it stay? <small>about 10 min</small></h2>
  <table class="tr-q"><thead><tr><th scope="col">Question</th><th scope="col">Answer to look for</th><th scope="col">✓ / ✗</th></tr></thead><tbody>${PILOT.week.map(([q,a])=>`<tr><td>${q}</td><td>${a}</td><td></td></tr>`).join('')}</tbody></table>
  <h2 class="tr-h">At the end, ask the child</h2><ul class="tr-rec"><li>What was easiest? ________________</li><li>What confused you? ________________</li><li>Would you use it again on your own? Why? ________________</li></ul>
  <h2 class="tr-h">Your summary</h2><table class="tr-sum"><thead><tr><th scope="col">Area</th><th scope="col">1 not yet</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4 fully</th></tr></thead><tbody>
   ${['Finds their way without help','Understands the concept (can say it and why)','Uses it in a new problem','Gets unstuck on their own','Stays interested to the end'].map(a=>`<tr><td>${a}</td><td>☐</td><td>☐</td><td>☐</td><td>☐</td></tr>`).join('')}</tbody></table>
  <p class="tr-note"><b>One change I would make to the site:</b> ______________________________________________</p>
  <h2 class="tr-h">E. The whole group: five measures</h2>
  <p>One row per child. Score each from 1 (not yet) to 4 (fully). <b>Transfer</b> matters most: if children solve the lesson’s own questions but not the unfamiliar one, the learning is not deep enough yet.</p>
  <table class="tr-sum tr-grp"><thead><tr><th scope="col">Child</th><th scope="col">Independence<br><small>learns without help</small></th><th scope="col">Understanding<br><small>says it and why</small></th><th scope="col">Application<br><small>C, question 2</small></th><th scope="col">Transfer<br><small>C, question 3</small></th><th scope="col">Retention<br><small>D, one week later</small></th></tr></thead>
   <tbody>${Array.from({length:10},(_,i)=>`<tr><td>${i+1}. ____________</td><td></td><td></td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>
  <p class="tr-note"><b>What the group tells me to change:</b> ______________________________________________</p></section>`;
 if(typeof prBtn=='function')prBtn()}
window.TRIAL_ROUTE=h=>{if(h=='trial'){trialView();return true}return false};
