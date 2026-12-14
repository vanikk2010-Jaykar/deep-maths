'use strict';
/* =====================================================================
   Watch children learn: a one-page sheet for trying one lesson with
   5 to 10 children. What they do says more than whether they liked it.
   ===================================================================== */
{
const OBS_Q=[['Where do they get stuck?','Note the screen and the words they were reading.'],
 ['Which instructions do they misread?','Note what they did instead of what was asked.'],
 ['Do they drag the figures on their own?','Or do they wait to be told?'],
 ['Can they say why the rule is true?','In their own words, without looking.'],
 ['Can they solve a question they have never seen?','The Challenge stage, first try.']];
const OBS_ASK=['Tell me the rule in your own words.','Why is it always true? Show me on the figure.','When would you use it? When would you not?','Can you draw a figure where it does not work?'];
function observeView(){
 VW().innerHTML=PG('Watch children learn','Try one lesson with 5 to 10 children of different levels. For the first 10 minutes, watch and do not help. Note what you see.',
 `<div class="obs">
  <section class="obs-s"><h2>Before you start</h2><ol class="obs-l"><li>Pick one lesson that the class has not done yet.</li><li>Children work alone or in pairs, for about 20 minutes.</li><li>Keep this sheet beside you. One row for each child.</li></ol></section>
  <section class="obs-s"><h2>Watch for five things</h2><ol class="obs-l">${OBS_Q.map(([t,d])=>`<li><b>${t}</b> <span>${d}</span></li>`).join('')}</ol></section>
  <section class="obs-s"><h2>Notes for each child</h2><div class="obs-tw"><table class="obs-t"><thead><tr><th>Child</th><th>Got stuck at</th><th>Explored alone?</th><th>Said why?</th><th>New question?</th><th>Notes</th></tr></thead>
   <tbody>${Array.from({length:8},()=>'<tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>').join('')}</tbody></table></div></section>
  <section class="obs-s"><h2>Afterwards, ask each child</h2><ol class="obs-l">${OBS_ASK.map(x=>`<li>“${x}”</li>`).join('')}</ol>
   <p class="obs-n">A child who can answer these has understood. Liking the site is good, but it is not the test.</p></section>
  <div class="rowb noprint"><button type="button" class="btn" id="obsPrint">Print this sheet</button><a class="btn alt" href="#trial">Try it with children</a></div></div>`);
 $('#obsPrint').onclick=()=>print()}
window.OBSERVE_ROUTE=h=>{if(h!='observe')return false;observeView();return true};
}
