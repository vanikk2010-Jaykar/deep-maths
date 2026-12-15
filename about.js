'use strict';
/* =====================================================================
   The highlight pages and the About page (#about, #about-<key>).
   Each one: a picture banner, three or four short sections, and a
   "Try it" button that opens the real feature. Uses wlHead/wlFoot,
   WGRP, WICO and JR from welcome.js, and BRAND/MOTIF from brand.js.
   ===================================================================== */
{
const card=(ic,t,d)=>`<div class="ab-c">${ic?`<svg viewBox="0 0 32 32" aria-hidden="true">${WICO[ic]}</svg>`:''}<b>${t}</b><p>${d}</p></div>`;
const grid=L=>`<div class="ab-g">${L.map(x=>card(...x)).join('')}</div>`;
const sec=(h,body,lead)=>`<section class="ab-s"><h2>${MOTIF()}${h}</h2>${lead?`<p class="wl-lead">${lead}</p>`:''}${body}</section>`;
const STAGES=[['Connect','Where do you meet this in real life, and why is it worth learning?'],['Explore','Try a puzzle before you know the rule, then do it with your hands.'],['Discover','Drag the figure, make a guess, test it: find the pattern.'],['Understand','Only now is the idea named, with the reason it is true.'],['Reason','Traps, exceptions and what-ifs: where the rule stops working.'],['Apply','When to use it, the rule in disguise, then three questions.'],['Challenge','Three IIT Foundation questions you have not seen before.'],['Reflect','Say it in your own words, and name what is still unclear.']];
const SCANC=[['S','Sketch','Draw the figure big and label everything you are given.'],['C','Clue-hunt','Find the clue words that point to the rule, such as diameter and tangent in Circles, or litres and melted in Surface area.'],['A','Aim','Circle what you must find.'],['N','Name the tool','Say which rule links what you know to what you need.'],['C','Check','Does the answer make sense? Are the units right?']];
const ol=(cls,L,num)=>`<ol class="${cls}">${L.map((x,i)=>`<li><span>${num?x[0]:i+1}</span><b>${num?x[1]:x[0]}</b><p>${num?x[2]:x[1]}</p></li>`).join('')}</ol>`;
const PATH=[['Am I ready?','A 5-minute check of what you need from earlier grades. If something is missing, Asha Ma’am fixes it first.'],['Discover each rule','Eight stages in every lesson, from real life to an IIT Foundation challenge. Already know it? Skip it with a quick check.'],['Find my hidden mistakes','True-or-false statements with “how sure are you?”. Asha Ma’am finds ideas that feel right but are wrong.'],['Practise 5 a day','Today’s 5 brings back what you are about to forget.'],['Stuck? Ask Asha Ma’am','The pink button is always there. Type, talk, or send a photo.'],['Test yourself, then fix the thinking','A timed mock test, then the Coach teaches each weak rule in the way that suits your mistake.']];
const ABOUT={
 discover:{img:'tree',kick:'Discover, don’t memorise',h:'Concepts are the roots.',lead:'A child who knows only a formula is stuck the moment the question changes. A child who knows the concept can grow any answer from it.',
  body:()=>sec('Concepts first. Then thinking.',grid([['','What it is','The name and the exact definition. You cannot use a part until you know what it is.'],['','What is always true','The properties, and the reason each one is true.'],['','How it is related','What each formula needs, and what changes when one part changes.'],['','When to use it','The clue words and pictures that tell you this rule is the tool.']]),'Schools say “understand the concept”, but rarely show what the concept is. Here every concept is named, shown and explained. A concept is understood fully only when a child knows all four:')
   +sec('Shaping the thinking',grid(WGRP[0][1]))
   +sec('Eight stages in every lesson',ol('wl-six',STAGES),'Real life first, discover next, name it last. Concrete, then pictorial, then abstract.'),
  try:[['#map','See the whole chapter on one page'],['#m5-c3','See one full lesson']]},
 journey:{img:'bridge',kick:'A learning journey',h:'A journey, not a question bank.',lead:'Children do not need ten thousand questions. They need the next right step, every day, until the ideas hold.',
  body:()=>sec('Six steps',ol('wl-path',PATH),'The Today page always shows the next one, so a child never has to remember what to do.')
   +sec('One chapter at a time',grid([['book','Start where you are','Pick the chapter you are studying in school. Every chapter is taught the same way.'],['check','Understood, then mastered','Two of three right and a lesson is understood; two of three IIT Foundation challenges and it is mastered.'],['mem','Nothing is lost','Progress is saved for each chapter; points, streak and level carry across all of them.']])),
  try:[['#ready','Start with “Am I ready?”'],['#chapters','Choose my chapter']]},
 mistakes:{img:'patterns',kick:'Every mistake has a reason',h:'Look under the wrong answer.',lead:'A wrong answer is not the end of the story. It shows exactly how the child was thinking, and that tells Asha Ma’am what to teach.',
  body:()=>sec('Correcting mistakes with the right teaching',grid(WGRP[1][1]))
   +sec('One question, four children',`<p>Four children answer the same question four different ways. Most websites mark three of them “wrong” and show all three the same solution. Asha Ma’am asks what each child was thinking, and teaches to that thinking.</p><p><a class="btn alt sm" href="#four-0">See the four children</a></p>`)
   +sec('Find my hidden mistakes',`<p>Twenty short true-or-false statements, each with “how sure are you?”. A wrong answer given with confidence is a belief, and a belief needs new teaching, not more practice. Each chapter has its own list of common mistakes, each with why it feels right, what is true, and how to fix it.</p>`),
  try:[['#pretest','Find my hidden mistakes'],['#mistakes','See the common mistakes']]},
 tutor:{img:'desk',kick:'A tutor for every child',h:'Every child is special. So is the way they learn.',lead:'Every child understands differently, and no two children make the same mistake. Asha Ma’am gives every child teaching made for them.',
  body:()=>sec('Ask in any way',grid([['ear','Type or talk','Ask Asha Ma’am a question in your own words, by typing or by speaking.'],['cam','Send a photo','Photograph your working. Asha Ma’am finds the first step that went wrong, without giving away the answer.'],['ear','Listen','Every page can be read aloud, at the speed you choose.']]))
   +sec('Stuck? Use S·C·A·N·C',ol('wl-scanc',SCANC,1),'Five moves in the same order every time, so a child always knows how to start.')
   +sec('A note on AI',`<p>Asha Ma’am uses AI and can make mistakes. The practice questions and answer keys are worked out by the site’s own code, so when she and the answer key disagree, trust the answer key.</p>`),
  try:[['#asha','Ask Asha Ma’am'],['#check','Check my working']]},
 sticks:{img:'practice',kick:'Learning that sticks',h:'Every question hides an idea. Find it.',lead:'Practice is not about doing more questions. It is about seeing the idea underneath each one, again and again, until it is yours.',
  body:()=>sec('Built to remember',grid(WGRP[2][1]))
   +sec('Practise 5 a day',`<p>Every day, five questions come back just before you would forget them. Fresh numbers and figures every time, so children learn the idea, not the answer. Wrong options are built from real mistakes, so every wrong answer teaches something.</p>`)
   +sec('Test, then fix the thinking',`<p>Timed mock tests in the IIT Foundation format, including multi-answer, assertion-reason, comprehension and matching questions. After each test, the Coach teaches each weak rule in the way that suits the mistake.</p>`),
  try:[['#practice','Open the Practice Arena'],['#mock','Take a mock test']]},
 exact:{img:'iceberg',kick:'Exact maths you can trust',h:'What you see is true.',lead:'Children trust what they see. So every figure, number and answer on this site is worked out, never guessed.',
  body:()=>sec('Computed, not drawn by hand',grid([['eye','True figures','Every figure is drawn from its own numbers, so what you see is true: the angles, the lengths, the parts. Change a number or drag a point, and everything stays true.'],['dice','Answers by code','Practice questions and answer keys are worked out by the site’s own code, not written by AI, so every answer is exact.'],['check','Textbook keys checked','Every textbook question was worked again. Where the book’s key is wrong, the site gives the right answer with a short note explaining why.']]))
   +sec('Every textbook question is here',`<p>All the solved examples and all the Teacher Task and Student Task questions, Level I to III, are placed in the lesson they belong to. Multi-answer questions stay multi-answer, as in the IIT Foundation exam.</p>`),
  try:[['#practice','See the book questions'],['#map','See the big picture']]},
 teachers:{img:'desk',kick:'For parents and teachers',h:'See the thinking, not only the marks.',lead:'Parents see real progress. Teachers get a complete kit for every chapter.',
  body:()=>sec('For parents',grid([['mem','See real progress','A report shows mock scores, rules fixed, and the misconceptions still being worked on. Asha Ma’am can write a short note for parents.'],['heart','Built on how children think','A growing bank of common misconceptions, 150 so far, each with why it feels right and how to fix it.']]))
   +sec('For teachers',grid([['book','Lesson plans','A plan for every module: timing, materials, the opening question, the activity, exit questions, support and stretch.'],['hand','Learn by doing','Hands-on activities with paper, thread, sand, water and clay, each with a short animation to show the class.'],['check','Question sets','Every textbook question by level, Teacher Task and Student Task, with corrected answer keys, ready to print.'],['eye','Try it with children','A pilot kit: a check before, an observation sheet and a follow-up a week later.']]))
   +`<p class="ab-links"><a class="btn alt sm" href="#lessons">Lesson plans</a> <a class="btn alt sm" href="#activities">Learn by doing</a> <a class="btn alt sm" href="#qsets">Question sets</a> <a class="btn alt sm" href="#report">My report</a></p>`,
  try:[['#teacher','Open the teacher view'],['#report','See a progress report']]},
 '':{img:'lantern',kick:'About Deep Maths',h:'Most of maths is under the surface.',lead:'An answer is only the tip. Underneath are the concepts, the properties and the reasons that hold it up. Deep Maths teaches what lies underneath, so the answers come by themselves.',
  body:()=>sec('What is inside',`<div class="ab-n">${[['2','chapters ready to learn'],['83','lessons, each in eight stages'],['97','narrated videos'],['150','common mistakes, each with its fix'],['200+','textbook questions, with checked answer keys']].map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>`)
   +sec('How it is built',grid([['eye','Every figure computed','Every figure is drawn from its own numbers, so it is always exact.'],['ear','Made for every child','Pages can be read aloud, every figure works with the keyboard, and the text uses a font without a slashed zero, easy for young readers.'],['book','One framework for every chapter','Each chapter is taught the same way: the same eight stages, the same journey, the same tools.']]))
   +sec('The logo',`<div class="ab-logo"><div class="ab-lm">${LOGO_MARK()}</div><p>The <b>D</b> holds an <b>M</b>: Deep Maths. The M rises like a sprout from an open book, and with the marigold dot it is also a child with arms raised — a learner who has just understood. The small circle with its centre and radius, the first Deep Maths logo, appears across the site as a reminder of where it began.</p></div>`),
  try:[['#chapters','Start my journey'],['#about-discover','How children learn here']]}};
function aboutView(k){if(typeof mockStop=='function')mockStop();document.body.classList.add('landing');
 const A=ABOUT[k]||ABOUT[''];const others=Object.keys(ABOUT).filter(x=>x&&x!=k);
 VW().innerHTML=`<div class="wl wl2 ab">${wlHead(ST.welcomed&&ST.topic)}
  <section class="ab-ban"><img src="pics/site/${A.img}.webp" alt="" width="1600" height="900"><div class="ab-bc"><p class="wl-kick">${A.kick}</p><h1>${A.h}</h1><p>${A.lead}</p></div></section>
  <div class="ab-body">${A.body()}
  <section class="ab-try"><b>Try it</b>${A.try.map(([h,t],i)=>`<a class="btn ${i?'alt':''}" href="${h}">${t}</a>`).join('')}</section>
  <section class="ab-s"><h2>${MOTIF()}More about Deep Maths</h2><div class="ab-more">${others.map(x=>`<a href="#about-${x}">${ABOUT[x].kick}</a>`).join('')}${k?'<a href="#about">About Deep Maths</a>':''}</div></section></div>
  ${wlFoot()}</div>`;
 VW().onclick=e=>{const g=e.target.closest('[data-go2]');if(g){ST.welcomed=1;save();location.hash=ST.topic?'home':'chapters'}}}
window.ABOUT_ROUTE=h=>{const m=h.match(/^about(?:-([a-z]+))?$/);if(!m||(m[1]&&!ABOUT[m[1]]))return false;aboutView(m[1]||'');return true};
}
