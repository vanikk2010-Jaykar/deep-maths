/* For teachers: a one-session observation sheet for trying the Circles chapter with real children.
   It checks the goal of the site: can a Grade 7 child use it alone, and move from understanding
   a concept to reasoning through a problem they have never seen? */
const TRIAL=[
 {t:'Find the way',min:5,ask:'Open the site and find <b>Module 4, Lesson 2</b> (the perpendicular from the centre bisects a chord).',watch:['Did the child find it without help?','Which way did they go: the menu, All lessons, or search?'],rec:['Found it: alone / with a hint / not found','Time taken: ____ min']},
 {t:'Learn one lesson alone',min:15,ask:'Work through all six stages of the lesson. Do not help unless the child is stuck for more than 2 minutes.',watch:['Did they try the Wonder puzzle before looking at the rule?','In Notice, did they make a guess before the rule appeared?','Did they read the “Property” box and the “When to use it” card?','Did they pass the 3-question check?'],rec:['Check: ___ of 3 right the first time','Where they slowed down or skipped: ________________']},
 {t:'Say it back',min:2,ask:'Close the screen. Ask: “What did you learn? Which concepts is it built on?”',watch:['Did they say it is a property (always true), not just a formula?','Did they mention the chord, the centre and the 90° angle?','Could they say WHY it is true (two congruent right triangles)?'],rec:['Said it correctly: yes / partly / no','Their words: ________________']},
 {t:'Use it in a new problem (on paper)',min:10,ask:'<b>Problem 1.</b> A circle has radius 10 cm. A chord is 12 cm long. How far is the chord from the centre?<br><b>Problem 2 (unfamiliar).</b> Two parallel chords, 16 cm and 12 cm long, are on <b>opposite sides</b> of the centre of a circle of radius 10 cm. How far apart are they?',watch:['Did they draw and label a figure first (S·C·A·N·C)?','Did they use HALF the chord?','In Problem 2, did they find each distance and then add them?'],rec:['Problem 1: ____ (answer 8 cm)','Problem 2: ____ (answer 6 + 8 = 14 cm)']},
 {t:'When stuck',min:3,ask:'Note what the child did the moment they got stuck.',watch:['Did they open “Which formula do I need?”, ask Asha Ma’am, or use a hint?','Did that help them to continue on their own?'],rec:['Used: ________________','It helped: yes / partly / no']},
 {t:'IIT Foundation challenge',min:8,ask:'Back on the site, open the IIT Foundation challenge at the end of the lesson.',watch:['Did they attempt all three questions?','Did they read the working after a wrong answer?'],rec:['Challenge: ___ of 3 right the first time (2 = mastered)']}
];
function trialView(){
 VW().innerHTML=`<section class="simple trial"><h1 class="ptitle">Try it with children: an observation sheet</h1>
  <p class="lead">Use this sheet with one child (or a pair) for one session of about 45 minutes. It checks the main goal of Deep Maths: can a Grade 7 child use the chapter <b>alone</b>, and move from understanding a concept to <b>reasoning through a problem they have never seen</b>?</p>
  <div class="rowb tr-bar"><button class="btn alt" data-pr>Print or save as PDF</button></div>
  <div class="tr-meta"><span>Child: ____________</span><span>Date: ________</span><span>Device: phone / tablet / computer</span><span>Observer: ____________</span></div>
  <h2 class="tr-h">Before you start</h2><ul class="tr-l"><li>Tell the child: “You are testing the website, not yourself.”</li><li>Do not teach or help unless they are stuck for more than 2 minutes. Write down where you helped.</li><li>Have a notebook and pencil ready for task 4.</li></ul>
  ${TRIAL.map((x,i)=>`<article class="tr-t"><h2><span>${i+1}</span>${x.t} <small>about ${x.min} min</small></h2><p class="tr-ask">${x.ask}</p>
   <div class="tr-g"><div><h3>Watch for</h3><ul>${x.watch.map(w=>`<li>${w}</li>`).join('')}</ul></div><div><h3>Record</h3><ul class="tr-rec">${x.rec.map(r=>`<li>${r}</li>`).join('')}</ul></div></div></article>`).join('')}
  <h2 class="tr-h">At the end, ask the child</h2><ul class="tr-rec"><li>What was easiest? ________________</li><li>What confused you? ________________</li><li>Would you use it again on your own? Why? ________________</li></ul>
  <h2 class="tr-h">Your summary</h2><table class="tr-sum"><thead><tr><th scope="col">Area</th><th scope="col">1 not yet</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4 fully</th></tr></thead><tbody>
   ${['Finds their way without help','Understands the concept (can say it and why)','Uses it in a new problem','Gets unstuck on their own','Stays interested to the end'].map(a=>`<tr><td>${a}</td><td>☐</td><td>☐</td><td>☐</td><td>☐</td></tr>`).join('')}</tbody></table>
  <p class="tr-note"><b>One change I would make to the site:</b> ______________________________________________</p></section>`;
 if(typeof prBtn=='function')prBtn()}
window.TRIAL_ROUTE=h=>{if(h=='trial'){trialView();return true}return false};
