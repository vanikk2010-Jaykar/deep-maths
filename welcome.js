'use strict';
/* =====================================================================
   Welcome page (first visit), the first-visit tour, and the floating
   "Ask Asha Ma’am" button.
   ===================================================================== */
/* ---------- the live demo: one question, four different children ---------- */
const DEMO={q:'O is the centre. ∠AOB = 100°. Find ∠APB.',
 opts:[{v:'50°',ok:1,who:'Meera',said:'50°',reads:'Right. You looked from P at the same two points A and B, and halved the angle at the centre.',way:'Next: a two-step question',teach:'Asha Ma’am moves you up a level. Next time the figure hides the centre angle and you find it first.',ty:'ok'},
  {v:'200°',who:'Arjun',said:'200°',reads:'You doubled 100° instead of halving it. You know a “2 times” rule exists, but not which angle is the big one.',way:'Find it yourself',teach:'You drag P round the circle and watch: the angle at the centre is always twice ∠APB. You discover the rule with your own hands.',ty:'idea'},
  {v:'130°',who:'Kavya',said:'130°',reads:'You worked out (360° − 100°) ÷ 2. That is the answer for a point on the small arc, but P is on the big arc. The rule is right; you looked at the wrong part of the figure.',way:'Read the figure',teach:'Quick drills first: trace the two arms from P, find which arc they hold, then use the rule.',ty:'read'},
  {v:'25°',who:'Rahul',said:'25°',reads:'You halved 100° to get 50°, then halved again. You know the rule; the working slipped.',way:'Small steps',teach:'Each question is done one step at a time, with a box for each number, until the working is steady.',ty:'calc'}]};
const TYC={ok:'var(--ok)',idea:'#D6336C',read:'#7A4DB6',calc:'#C27C00'};
function demoFig(sel){const cx=150,cy=128,r=92,pt=a=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)];const A=pt(220),B=pt(320),P=pt(90);
 const big=sel===2;/* Kavya: show the other arc */
 const arcO=`M${cx+24*Math.cos(220*Math.PI/180)} ${cy-24*Math.sin(220*Math.PI/180)}A24 24 0 0 0 ${cx+24*Math.cos(320*Math.PI/180)} ${cy-24*Math.sin(320*Math.PI/180)}`;
 const f=n=>n.toFixed(1);
 return`<svg viewBox="0 0 300 250" class="wd-fig" role="img" aria-label="Circle with centre O, points A and B below, P at the top. Angle AOB is 100 degrees.">
 <circle cx="${cx}" cy="${cy}" r="${r}" class="wd-c"/>
 ${big?`<path d="M${f(A[0])} ${f(A[1])}A${r} ${r} 0 0 0 ${f(B[0])} ${f(B[1])}" class="wd-hi"/>`:sel===0?`<path d="M${f(A[0])} ${f(A[1])}A${r} ${r} 0 0 0 ${f(B[0])} ${f(B[1])}" class="wd-ok"/>`:''}
 <path d="M${f(A[0])} ${f(A[1])}L${cx} ${cy}L${f(B[0])} ${f(B[1])}" class="wd-r"/><path d="M${f(A[0])} ${f(A[1])}L${f(P[0])} ${f(P[1])}L${f(B[0])} ${f(B[1])}" class="wd-p"/>
 <path d="${arcO}" class="wd-a"/><text x="${cx}" y="${cy+40}" class="wd-t">100°</text>
 <path d="M${f(P[0]-9)} ${f(P[1]+17)}A20 20 0 0 0 ${f(P[0]+9)} ${f(P[1]+17)}" class="wd-a2"/><text x="${cx}" y="${f(P[1]+42)}" class="wd-t q">?</text>
 <circle cx="${cx}" cy="${cy}" r="3.2" class="wd-d"/>${[[A,'A',-16,10],[B,'B',10,10],[P,'P',-5,-10],[[cx,cy],'O',8,-6]].map(([p,n,dx,dy])=>`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="3.2" class="wd-d"/><text x="${f(p[0]+dx)}" y="${f(p[1]+dy)}" class="wd-n">${n}</text>`).join('')}</svg>`}
/* the six highlights on the first page; each opens its own page (about.js) */
const HL=[['discover','think','Discover, don’t memorise','Every rule starts as a puzzle. Children find the pattern, then learn why it is true.'],
 ['journey','book','A journey, not a question bank','Am I ready → learn → practise → test. The Today page always shows the next step.'],
 ['mistakes','find','Every mistake has a reason','Asha Ma’am finds the thinking behind a wrong answer and teaches to that thinking.'],
 ['tutor','heart','A tutor for every child','Ask Asha Ma’am by typing, talking or sending a photo of your working.'],
 ['sticks','mem','Learning that sticks','Five questions a day bring back what you are about to forget.'],
 ['exact','check','Exact maths you can trust','Every figure is computed from real geometry; every answer key is checked.']];
const wlHead=back=>`<header class="wl-top"><a class="wl-brand" href="#welcome">${BRAND()}</a>
  <nav><a href="#wl-try">Try it</a><a href="#wl-jr">The journey</a><a href="#wl-hl">Why Deep Maths</a><a href="#about">About</a><a href="#about-teachers">For teachers</a></nav><button class="btn" data-go2="chapters">${back?'Back to my chapter':'Start my journey'}</button></header>`;
const wlFoot=()=>`<footer class="wl-foot2"><a class="wl-brand" href="#welcome">${BRAND()}</a>
  <nav><a href="#about">About Deep Maths</a><a href="#about-discover">How children learn</a><a href="#about-teachers">For parents and teachers</a><a href="#chapters">Chapters</a></nav>
  <p>${MOTIF()} Every figure is computed from real geometry, so the numbers you see are always exact.</p></footer>`;
/* the first page: the version 3 layout, with the DM logo, the bridge picture and every ready chapter */
function welcomeView(){if(typeof mockStop=='function')mockStop();document.body.classList.add('landing');
 const back=ST.welcomed&&ST.topic,live=CHAPTERS.filter(c=>c.status=='live');
 VW().innerHTML=`<div class="wl">
 <header class="wl-top"><a class="wl-brand" href="#welcome">${BRAND()}</a>
  <nav><a href="#wl-why">Why Deep Maths</a><a href="#wl-path">How to learn</a><a href="#wl-lesson">A lesson</a><a href="#wl-grown">Parents and teachers</a><a href="#about">About</a></nav><button class="btn" data-go2="chapters">${back?'Back to my chapter':'Choose my chapter'}</button></header>
 <figure class="wl-banner"><img src="pics/site/bridge.webp" alt="A schoolboy stands at the start of a glowing bridge; its pillars are built from cubes, cylinders, cones and spheres" width="1920" height="1080" fetchpriority="high"></figure>
 <section class="wl-hero"><div class="wl-copy"><h1>Strong basics. Deep thinking.</h1>
  <p class="wl-sub">Grade 7 IIT Foundation Mathematics</p>
  <p>Discover why properties work, and learn to solve problems you have never seen.</p>
  <p class="wl-fact">Ready now: ${live.map(t=>t.name).join(' · ')}</p>
  <div class="rowb"><button class="btn big" data-go2="chapters">Choose my chapter</button><a class="btn big alt" href="#wl-path">See how it works</a></div></div>
  <div class="wl-right"><h2 class="wl-pers">Every child is special. So is the way they learn.</h2>
  <p class="wl-pp">Every child understands differently. Every child does not make the same mistake. Then why should the explanation be the same? Here, Asha Ma’am gives every child teaching made for <em>them</em>.</p>
  <p class="wl-try">Try it now: answer the question, then see how Asha Ma’am explains it to four children who answered it four different ways.</p>
  <h3 class="wl-qh">One question. Four children. Four different lessons.</h3><div class="wl-demo" id="wlDemo"><div class="wd-h"><span class="wd-badge">Try it</span><b>${DEMO.q}</b></div><div class="wd-body"><div class="wd-figw">${demoFig(-1)}</div>
   <div class="wd-opts">${DEMO.opts.map((o,i)=>`<button class="wd-o" data-o="${i}">${o.v}</button>`).join('')}</div></div><div class="wd-out" aria-live="polite"><p class="wd-hint">Pick an answer. There is no wrong way to try. Then see how Asha Ma’am explains it.</p></div></div></div></section>
 <section class="wl-sec" id="wl-why"><h2>Why Deep Maths</h2><p class="wl-lead wl-goal">The goal is not only the right answer. It is to help every child think.</p>
  <div class="wl-belief"><p class="wl-bh">Concepts first. Then thinking.</p><p>Schools say “understand the concept”, but rarely show what the concept is. Here, every concept is named, shown and explained. Then children learn to use it in problems they have never seen.</p><p><b>To understand a concept fully, you need all four: what it is, what is always true, how it is related, and when to use it.</b></p><p><a href="#map">See the whole chapter on one page</a></p></div>
  ${WGRP.map(([g,items])=>`<h3 class="wl-gh">${g}</h3><div class="wl-str">${items.map(([i,t,d])=>`<div class="ws"><svg viewBox="0 0 32 32" aria-hidden="true">${WICO[i]}</svg><b>${t}</b><p>${d}</p></div>`).join('')}</div>`).join('')}</section>
 <section class="wl-sec" id="wl-path"><h2>How to learn here</h2><p class="wl-lead">Your path has six steps. The Today page always shows your next one, so you never have to remember.</p><ol class="wl-path">
  ${[['Am I ready?','A 5-minute check of what you need from earlier grades. If something is missing, Asha Ma’am fixes it first.'],['Discover each rule','Every lesson has eight stages: connect it to real life → explore with a puzzle and your hands → discover the pattern in a picture → understand the rule and why it is true → reason about traps → apply it → an IIT Foundation challenge → reflect. Already know it? Skip it with a quick check.'],['Find my hidden mistakes','True-or-false statements with “how sure are you?”. Asha Ma’am finds ideas that feel right but are wrong.'],['Practise 5 a day','Today’s 5 brings back what you are about to forget.'],['Stuck? Ask Asha Ma’am','The pink button is always there. Type, talk, or send a photo.'],['Test yourself, then fix the thinking','A timed mock test, then the Coach teaches each weak rule in the way that suits your mistake.']].map(([t,d],i)=>`<li><span class="wp-n">${i+1}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol></section>
 <section class="wl-sec" id="wl-lesson"><h2>How every lesson works</h2><p class="wl-lead">Eight stages, the same in every lesson. Real life first, discover next, name it last. Concrete, then pictorial, then abstract. Every lesson teaches one <b>concept</b> (what something is: its name and its definition), <b>property</b> (what is always true, and why) or <b>skill</b> (how to use it).</p>
  <ol class="wl-six">${[['Connect','Where do you meet this in real life, and why is it worth learning?'],['Explore','Try a puzzle before you know the rule, then do it with a roti, a bangle or a thread.'],['Discover','Drag the figure, make a guess, test it: find the pattern.'],['Understand','Only now is the concept, property or skill named, with the reason it is true.'],['Reason','Traps, exceptions and what-ifs: where the rule stops working.'],['Apply','When to use it, the rule in disguise, then three questions. Two right and the lesson is understood.'],['Challenge','Three IIT Foundation questions you have not seen before. Two right and the lesson is mastered.'],['Reflect','Say it in your own words, say how sure you are, and name what is still unclear.']].map(([t,d],i)=>`<li><span>${i+1}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
  <p class="wl-cta"><a class="btn" href="#m5-c3">See one full lesson: why is the angle in a semicircle 90°?</a></p>
  <h3 class="wl-gh">Stuck on a question? Use S·C·A·N·C</h3><p class="wl-lead">Five moves in the same order every time, so a child always knows how to start.</p>
  <ol class="wl-scanc">${[['S','Sketch','Draw the figure big and label everything you are given.'],['C','Clue-hunt','Find the clue words: diameter, centre, tangent, chord, cyclic.'],['A','Aim','Circle what you must find.'],['N','Name the tool','Say which rule links what you know to what you need, then work one step at a time.'],['C','Check','Does the answer make sense? Do the angles add up?']].map(([l,t,d])=>`<li><span>${l}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol></section>
 <section class="wl-sec wl-grown" id="wl-grown"><h2>For parents and teachers</h2><div class="wl-g3">
  <div><b>See real progress</b><p>A report shows mock scores, rules fixed, and the misconceptions still being worked on. Asha Ma’am can write a short note for parents.</p></div>
  <div><b>Teach with it in class</b><p>A lesson plan for every module, 11 hands-on “learn by doing” activities, and the textbook’s Teacher Task and Student Task sets with answer keys.</p><a class="wl-tlink" href="#lessons" data-teach>Open the lesson plans</a></div>
  <div><b>Built on how children think</b><p>A bank of 121 common misconceptions in angles, triangles, quadrilaterals and circles, each with why it feels right, what is true, and how to fix it.</p></div>
  <div><b>How the maths is checked</b><p>Practice questions and answer keys are worked out by the site’s own code, not written by AI, so every answer is exact. Every figure is drawn from real geometry, so the angles and lengths you see are true. Asha Ma’am uses AI and can make mistakes; when she and the answer key disagree, trust the answer key.</p></div></div></section>
 <section class="wl-end"><h2>Start with the chapter you are studying now.</h2><p>${live.length==2?'Two chapters are':live.length+' chapters are'} ready now. Every chapter is taught the same way, from “Am I ready?” to IIT Foundation challenges.</p>
  <div class="wl-chs">${live.map(t=>`<button class="wl-chc" data-ch="${t.id}" style="--h:${t.hue};--t:${t.tint};--d:${t.deep}"><span class="chp-ic"><svg viewBox="0 0 48 48" aria-hidden="true">${topicGlyph(t.glyph,t.hue)}</svg></span><span class="wl-cht"><b>${t.name}</b><small>${t.grades}</small><span class="wl-cov">${t.covers.slice(0,4).join(' · ')}</span></span><span class="btn sm">Start</span></button>`).join('')}</div></section>
 <footer class="wl-foot">Deep Maths · every figure is computed from real geometry, so the numbers you see are always exact. · <a href="#about">About Deep Maths</a></footer></div>`;
 const d=$('#wlDemo');d.onclick=e=>{const b=e.target.closest('.wd-o');if(!b)return;location.hash='four-'+b.dataset.o};
 VW().onclick=e=>{if(e.target.closest('[data-teach]')){ST.welcomed=1;save();return}const c=e.target.closest('[data-ch]');if(c){ST.welcomed=1;save();openChapter(c.dataset.ch);return}const g=e.target.closest('[data-go2]');if(g){ST.welcomed=1;save();location.hash=back?'home':'chapters'}
   const a=e.target.closest('a[href^="#wl-"]');if(a){e.preventDefault();const t=$(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'})}}}
/* the learning journey, shown on the first screen */
const JR=[['Am I ready?','check the basics'],['Learn','8 stages a lesson'],['Hidden mistakes','find wrong beliefs'],['Practise','5 a day'],['Ask Asha Ma’am','when stuck'],['Test and fix','mock test + coach']];
const WGRP=[
 ['Shaping the thinking',[['think','Think before you are told','Every rule starts with a puzzle or a question. Children notice the pattern themselves before Asha Ma’am names it.'],['why','Always ask “why?”','Every rule comes with the reason it is true, shown step by step, so children understand it instead of memorising it.'],['eye','Read, then reason, then calculate','Read the figure first: what is given, what is asked, which rule links them. S·C·A·N·C helps when stuck.'],['check','Check if it makes sense','“Can an angle in a triangle be 200°?” “Does my answer work backwards?” Checking becomes a habit.']]],
 ['Correcting mistakes with the right teaching',[['find','Finds the thinking behind a mistake','A wrong answer shows how the child was thinking: a wrong idea, a misread figure, or a small slip.'],['hand','The right teaching for that mistake','A wrong idea is rediscovered by hand, a misread figure is practised with reading drills, and a slip is worked step by step.'],['heart','Finds hidden beliefs','The mistakes check asks “How sure are you?” A wrong answer given with confidence is a belief that needs new teaching, not just more practice.'],['mem','Remembers and comes back','Asha Ma’am remembers each child’s mistakes and checks them again on later days, until they are truly fixed.']]],
 ['Learning that sticks',[['ear','See it, touch it, hear it','Animations, figures to drag, and Asha Ma’am reads every page aloud.'],['dice','Never the same question twice','Fresh numbers and figures every time, so children learn the idea, not the answer.'],['cam','Check your notebook','Photograph your working, and Asha Ma’am finds the first step that went wrong without giving away the answer.'],['book','Ready for the exam','Every question type, Level I to III, with timed mock tests.']]]];
const WICO={think:'<path d="M16 4a8 8 0 00-5 14.3V22h10v-3.7A8 8 0 0016 4z"/><path d="M12 26h8M13 29h6"/>',check:'<circle cx="16" cy="16" r="12"/><path d="M10.5 16.5l4 4 7-8"/>',find:'<circle cx="14" cy="14" r="8"/><path d="M20 20l7 7M11 14h6"/>',heart:'<path d="M16 27s-11-6.5-11-14a6 6 0 0111-3.4A6 6 0 0127 13c0 7.5-11 14-11 14z"/>',ear:'<path d="M9 13a7 7 0 0114 0c0 5-5 6-5 10a3 3 0 01-6 0"/><path d="M13 13a3 3 0 016 0"/>',eye:'<path d="M3 16s5-9 13-9 13 9 13 9-5 9-13 9S3 16 3 16z"/><circle cx="16" cy="16" r="4"/>',hand:'<path d="M11 17V7a2 2 0 014 0v8M15 14v-2a2 2 0 014 0v3M19 15a2 2 0 014 0v4c0 5-3 9-8 9s-7-3-9-7l-2-4a2 2 0 013.5-2l2.5 3"/>',
 dice:'<rect x="5" y="5" width="22" height="22" rx="5"/><circle cx="11" cy="11" r="1.6"/><circle cx="21" cy="21" r="1.6"/><circle cx="16" cy="16" r="1.6"/>',why:'<circle cx="16" cy="16" r="12"/><path d="M12.5 12.5a3.5 3.5 0 117 0c0 2.5-3.5 3-3.5 5.5M16 22v.5"/>',
 mem:'<path d="M9 5h14a2 2 0 012 2v20l-9-5-9 5V7a2 2 0 012-2z"/>',cam:'<rect x="4" y="9" width="24" height="17" rx="3"/><path d="M11 9l2-4h6l2 4"/><circle cx="16" cy="17.5" r="4.5"/>',
 lang:'<path d="M4 7h14M11 4v3M7 7c1 5 5 8 9 9M15 7c-1 5-5 8-9 10M18 27l5-12 5 12M20 23h6"/>',book:'<path d="M5 6h9a3 3 0 013 3v17a2 2 0 00-2-2H5zM27 6h-7a3 3 0 00-3 3v17a2 2 0 012-2h8z"/>'};


/* ---------- four children, four videos ----------
   The same question opens every video: the circle is traced, the radii
   grow, then P's arms grow. Each child's video then shows what that child
   thought and how Asha Ma'am teaches that kind of thinking. */
{
const KC=[150,178],KR=100,KA=on(KC,KR,220),KB=on(KC,KR,320),KP=on(KC,KR,90),PX=375,RED='#C0262D',GRN='#0E8A6E',INK='#2E1A3D',PNK='#D6336C',TEAL='#0E8A8C',GOLD='#F2A007';
const base=(k,p,opt={})=>{const P=opt.P||KP,full=k>2;let s=K.circle(KC,KR,p(0),INK,3)+K.cen(KC,p(0));
 if(k>=1)s+=G.seg(KC,KA,p(1),TEAL,4)+G.seg(KC,KB,p(1),TEAL,4)+G.fade(K.pt(KA)+K.pt(KB)+K.lab(KA,KC,'A')+K.lab(KB,KC,'B'),p(1))+K.ang(KC,KA,KB,'100°',p(1),26,TEAL);
 if(k>=2){s+=G.seg(P,KA,p(2),PNK,4)+G.seg(P,KB,p(2),PNK,4)+G.fade(K.pt(P)+K.lab(P,KC,opt.Pn||'P'),p(2));if(!opt.noQ)s+=K.ang(P,KA,KB,opt.pl||'?',p(2),30,PNK)}
 return s};
const intro=[{c:'O is the centre of the circle.',say:'Here is a circle with centre O.',d:2},
 {c:'A and B are on the circle. ∠AOB = 100°.',say:'A and B are on the circle. The angle at the centre, angle A O B, is 100 degrees.',d:2},
 {c:'P is on the big arc. Find ∠APB.',say:'P is on the big arc. Find angle A P B.',d:1.8}];
const who=(name,ans,good)=>G.tag([PX,42],name+': '+ans,good?GRN:RED,'#fff',16)+(good?G.ok([PX+88,42],1,24):G.no([PX+88,42],1,24));
const habit=(txt,a)=>G.fade(G.tag([240,300],'Thinking habit: '+txt,GOLD,INK,14),a);
const minor=(a,col=GOLD,w=9,op=.75)=>a<=0?'':K.arc(KC,KR,220,100*a,col,w,op);
MV.kidMeera={title:'Meera answers 50°',steps:[...intro,
 {c:'Meera answers 50°. Correct! But can she explain why?',say:'Meera says 50 degrees. Correct! But Asha Ma’am asks her: tell me why.',d:1.4},
 {c:'P and the centre O both look at the same arc AB.',say:'Meera explains. Point P looks at the arc A B, and the centre O looks at the same arc A B.',d:2.4},
 {c:'The centre sees double: 100° = 2 × 50°. So ∠APB = 50°.',say:'The centre always sees double. 100 degrees is two times 50. So angle A P B is 50 degrees.',d:2},
 {c:'Thinking habit: explain your answer, don’t just give it.',say:'A right answer you can explain is real understanding. Next, Meera will try one where the centre angle is hidden. Thinking habit: explain your answer, don’t just give it.',d:1.4}],
 draw:(k,t,p)=>{let s=minor(k>=4?p(4):0)+base(k,p,{pl:k>=5?'50°':'?'});if(k>=3)s+=G.pop(who('Meera','50°',1),p(3),[PX,42]);
  if(k>=4)s+=G.seg(KP,KA,p(4),PNK,8,'opacity=".35"')+G.seg(KP,KB,p(4),PNK,8,'opacity=".35"')+G.seg(KC,KA,p(4),TEAL,8,'opacity=".35"')+G.seg(KC,KB,p(4),TEAL,8,'opacity=".35"')+G.fade(G.tag([PX,120],'same arc AB',GOLD,INK,15),p(4));
  if(k>=5)s+=G.fade(G.tag([PX,170],'100° = 2 × 50°',TEAL,'#fff',16)+G.tag([PX,214],'∠APB = 50°',PNK,'#fff',16),p(5));
  if(k>=6)s+=habit('explain your answer',p(6));return s}};
MV.kidArjun={title:'Arjun answers 200°',steps:[...intro,
 {c:'Arjun answers 200°. He knows a “double” rule, but not which way round.',say:'Arjun says 200 degrees. He knows there is a rule with “double” in it.',d:1.4},
 {c:'200° is more than a straight line (180°). Can it fit inside this small triangle?',say:'200 degrees? Look: a straight line is only 180 degrees. Can an angle inside this small triangle be that big?',d:2.6},
 {c:'Move P along the circle: ∠APB stays 50°, ∠AOB stays 100°. Which one is the double?',say:'Let’s move P and watch. Angle A P B stays 50 degrees. Angle A O B stays 100 degrees. Which angle is bigger, the one at the centre, or the one at P?',d:2,loop:true},
 {c:'The centre angle is the double. So ∠APB = 100° ÷ 2 = 50°.',say:'The centre angle is always the double. So angle A P B is half of 100 degrees: 50 degrees.',d:1.8},
 {c:'Thinking habit: check if your answer makes sense.',say:'Thinking habit: check if your answer makes sense.',d:1.4}],
 draw:(k,t,p,T)=>{const th=k==5?90+48*Math.sin(Math.min(T,60)*1.1):90,P=on(KC,KR,th);let s=base(k,p,{P,noQ:k==5,pl:k>=6?'50°':'?'});if(k>=3)s+=G.pop(who('Arjun','200°',0),p(3),[PX,42]);
  if(k==4){const L=[300,170],R2=[450,170],M=[375,170];s+=G.seg(L,R2,p(4),INK,3)+(p(4)>.3?K.arc(M,36,0,180*clamp((p(4)-.3)/.7,0,1),GOLD,4,1):'')+G.fade(G.t([375,112],'straight line = 180°',INK,15)+G.t([375,206],'200° is even bigger!',RED,15),clamp((p(4)-.6)/.4,0,1))}
  if(k==5)s+=K.ang(P,KA,KB,'50°',1,30,PNK)+G.fade(G.tag([PX,120],'∠APB = 50°',PNK,'#fff',16)+G.tag([PX,166],'∠AOB = 100°',TEAL,'#fff',16),p(5));
  if(k>=6)s+=G.fade(G.tag([PX,140],'centre angle = double',TEAL,'#fff',15)+G.tag([PX,186],'∠APB = 100° ÷ 2 = 50°',PNK,'#fff',15),p(6));
  if(k>=7)s+=habit('does my answer make sense?',p(7));return s}};
MV.kidKavya={title:'Kavya answers 130°',steps:[...intro,
 {c:'Kavya answers 130°: (360° − 100°) ÷ 2. The rule is right; the arc is wrong.',say:'Kavya says 130 degrees. Her working is neat: 360 minus 100 is 260, and half of that is 130.',d:1.6},
 {c:'Follow P’s arms: they open onto the small arc AB at the bottom.',say:'But which arc do P’s arms hold? Follow them down. They open onto the small arc A B, at the bottom.',d:2.8},
 {c:'130° is the angle for a point Q on the small arc, not for P.',say:'130 degrees is the angle for a point down here, Q, on the small arc. Not for P.',d:2.4},
 {c:'P’s arc AB has a centre angle of 100°. So ∠APB = 50°.',say:'The arc that P looks at has a centre angle of 100 degrees. So angle A P B is half of it: 50 degrees.',d:1.8},
 {c:'Thinking habit: read the figure before choosing the rule.',say:'Thinking habit: read the figure before choosing the rule. Always ask first: which arc does my angle stand on?',d:1.4}],
 draw:(k,t,p)=>{let s=base(k,p,{pl:k>=6?'50°':'?'});if(k>=3)s+=G.pop(who('Kavya','130°',0),p(3),[PX,42])+G.fade(G.t([PX,82],'(360° − 100°) ÷ 2',RED,15),p(3));
  if(k>=4){const a=p(4),u=clamp(a/.55,0,1),v=clamp((a-.55)/.45,0,1);s+=G.dot([lerp(KP[0],KA[0],u),lerp(KP[1],KA[1],u)],GOLD,7)+G.dot([lerp(KP[0],KB[0],u),lerp(KP[1],KB[1],u)],GOLD,7)+minor(v)+G.fade(G.tag([PX,130],'P’s arms → small arc',GOLD,INK,15),v)}
  if(k>=5){const Q=on(KC,KR,270);s+=G.seg(Q,KA,p(5),'#7A4DB6',3.5)+G.seg(Q,KB,p(5),'#7A4DB6',3.5)+G.fade(K.pt(Q,'#7A4DB6')+G.t([Q[0],Q[1]+20],'Q','#7A4DB6',16),p(5))+K.ang(Q,KA,KB,'130°',p(5),24,'#7A4DB6')+G.fade(G.tag([PX,176],'130° is Q’s angle',' #7A4DB6'.trim(),'#fff',15),p(5))}
  if(k>=6)s+=G.fade(G.tag([PX,222],'∠APB = ½ × 100° = 50°',PNK,'#fff',15),p(6));
  if(k>=7)s+=habit('read the figure first',p(7));return s}};
MV.kidRahul={title:'Rahul answers 25°',steps:[...intro,
 {c:'Rahul answers 25°. He knows the rule; the working slipped.',say:'Rahul says 25 degrees. He chose the right rule, but the working slipped.',d:1.4},
 {c:'Step 1. Which rule? ∠APB = ½ × ∠AOB',say:'Step one. Which rule? Angle A P B is half of angle A O B.',d:1.6},
 {c:'Step 2. ½ × 100° = 50°. Rahul halved twice and got 25°.',say:'Step two. Half of 100 degrees is 50 degrees. Rahul halved twice, and got 25.',d:1.6},
 {c:'Step 3. Check backwards: 2 × 50° = 100° ✓, but 2 × 25° = 50° ✗.',say:'Step three. Check backwards: double your answer. Two times 50 is 100. Correct! But two times 25 is only 50, not 100.',d:2},
 {c:'Thinking habit: one step per line, then check backwards.',say:'Thinking habit: write one step per line, then check backwards. That check catches the slip every time.',d:1.4}],
 draw:(k,t,p)=>{let s=base(k,p,{pl:k>=5?'50°':'?'});if(k>=3)s+=G.pop(who('Rahul','25°',0),p(3),[PX,42]);
  const box=(y,a,txt,col)=>a<=0?'':G.move(G.fade(G.tag([PX,y],txt,col,'#fff',15),a),(1-ease(a))*24,0);
  if(k>=4)s+=box(100,p(4),'1. ∠APB = ½ × ∠AOB',INK);
  if(k>=5)s+=box(146,p(5),'2. ½ × 100° = 50°',PNK);
  if(k>=6)s+=box(192,clamp(p(6)/.6,0,1),'3. 2 × 50° = 100° ✓',GRN)+box(236,clamp((p(6)-.4)/.6,0,1),'2 × 25° = 50° ✗',RED);
  if(k>=7)s+=habit('check backwards',p(7));return s}};
}

/* ---------- first-visit tour ---------- */
const TOUR=[
 {sel:['#topicSw','#menuBtn'],t:'Your chapter',d:'This is the chapter you are learning. Tap it to change chapter at any time.'},
 {sel:['.s-a[data-k=home]','.tabs-m a[data-t=home]'],t:'Today',d:'Your next step is always here, with clear cards for you, your parents and your teachers.'},
 {sel:['.s-a[data-k=all]','.tabs-m a[data-t=learn]'],t:'All lessons',d:'Every lesson of the chapter on one page. Start with “Am I ready?”, then open any lesson. You can skip a lesson you already know.'},
 {sel:['.s-a[data-k=practise]','.tabs-m a[data-t=practise]'],t:'Practise',d:'Today’s 5 (five quick questions every day), the Coach and mock tests are all here.'},
 {sel:['#findBtn'],t:'Search',d:'Looking for a rule or a lesson? Search for it here. On a computer, press Ctrl and K.'},
 {sel:['#ashaFab'],t:'Ask Asha Ma’am',d:'Stuck? This button is always here. Type, talk, or send a photo of your question.'}];
let TI=0;
function tourStart(){if(document.body.classList.contains('landing'))return;TI=0;let o=$('#tour');if(!o){document.body.insertAdjacentHTML('beforeend',`<div id="tour" class="tour" role="dialog" aria-modal="true" aria-label="A quick tour"><div class="tour-hole"></div><div class="tour-b"><div class="tour-a">${asha('talk')}</div><div class="tour-x"><p class="tour-n"></p><b class="tour-t"></b><p class="tour-d"></p><div class="tour-btns"><button class="btn sm alt" data-t="skip">Skip tour</button><span></span><button class="btn sm alt" data-t="back">Back</button><button class="btn sm" data-t="next">Next</button></div></div></div></div>`);o=$('#tour');
  o.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const k=b.dataset.t;if(k=='skip')return tourEnd();if(k=='back'&&TI>0){TI--;tourShow()}if(k=='next'){if(TI>=TOUR.length-1)return tourEnd();TI++;tourShow()}};
  addEventListener('resize',()=>{if(!$('#tour').hidden)tourShow()});document.addEventListener('keydown',e=>{const t=$('#tour');if(t&&!t.hidden&&e.key=='Escape')tourEnd()})}
 o.hidden=false;tourShow()}
function tourTarget(s){for(const q of s.sel){const el=$(q);if(!el||el.offsetParent===null)continue;const r=el.getBoundingClientRect();if(r.width&&r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight)return el}return null}
function tourShow(){const s=TOUR[TI],o=$('#tour'),el=tourTarget(s),hole=$('.tour-hole',o),box=$('.tour-b',o);
 $('.tour-n',o).textContent=`${TI+1} of ${TOUR.length}`;$('.tour-t',o).textContent=s.t;$('.tour-d',o).textContent=s.d;$('[data-t=next]',o).textContent=TI==TOUR.length-1?'Start learning':'Next';$('[data-t=back]',o).hidden=TI==0;
 if(!el){hole.style.cssText='left:50%;top:40%;width:0;height:0';box.style.cssText='left:50%;top:40%;transform:translate(-50%,0)';$('[data-t=next]',o).focus();return}
 const r=el.getBoundingClientRect(),p=8;hole.style.cssText=`left:${r.left-p}px;top:${r.top-p}px;width:${r.width+2*p}px;height:${r.height+2*p}px`;
 const W=innerWidth,H=innerHeight,bw=Math.min(360,W-24);let x=r.right+20,y=r.top-10;
 if(x+bw>W-12){x=Math.max(12,Math.min(W-bw-12,r.left+r.width/2-bw/2));y=r.top>H/2?r.top-20-190:r.bottom+20}
 box.style.cssText=`left:${x}px;top:${Math.max(12,Math.min(H-220,y))}px;width:${bw}px`;$('[data-t=next]',o).focus()}
function tourEnd(){const o=$('#tour');if(o)o.hidden=true;ST.toured=1;save()}

/* ---------- floating Ask Asha Ma’am ---------- */
document.addEventListener('DOMContentLoaded',()=>{document.body.insertAdjacentHTML('beforeend',`<a href="#asha" id="ashaFab" class="fab" aria-label="Ask Asha Ma’am">${asha('talk')}<span>Ask Asha Ma’am</span></a>`)});

/* ---------- page: one question, four children (opens after the child answers) ---------- */
const KIDS=['kidMeera','kidArjun','kidKavya','kidRahul'],HAB=['Explain your answer, don’t just give it.','Check if your answer makes sense.','Read the figure before choosing the rule.','Check your answer by working backwards.'];
function kidShow(i){$$('.wk-tabs button').forEach((b,j)=>{b.setAttribute('aria-selected',j==i);b.classList.toggle('on',j==i)});const o=DEMO.opts[i];
 $('.wk-panel').innerHTML=`<div class="wk-p" style="--c:${TYC[o.ty]}"><div class="wk-v"><div data-w="movie" data-mv="${KIDS[i]}"></div></div><aside class="wk-s"><p class="wk-who"><b>${o.who}</b> answered <b>${o.said}</b></p><h4>What the answer shows</h4><p>${o.reads}</p><h4>${o.ok?'Asha Ma’am’s next step':'How Asha Ma’am teaches it'}</h4><p><b>${o.way}.</b> ${o.teach}</p><h4>Thinking habit</h4><p class="wk-hab">${HAB[i]}</p></aside></div>`;mountAll($('.wk-panel'))}
function fourView(i){if(typeof mockStop=='function')mockStop();document.body.classList.add('landing');
 i=Math.max(0,Math.min(3,i|0));const o=DEMO.opts[i];
 VW().innerHTML=`<div class="wl">
 <header class="wl-top"><a class="wl-brand" href="#welcome">${BRAND()}</a>
  <nav><a href="#welcome">← Back to the welcome page</a></nav><button class="btn" data-go2="chapters">Choose my chapter</button></header>
 <section class="wl-four fv"><h1 class="fv-h">One question. Four children. Four different lessons.</h1>
  <div class="fv-you" style="--c:${TYC[o.ty]}"><div class="fv-fig">${demoFig(i)}</div><div class="fv-r"><p class="fv-q">${DEMO.q}</p><p class="fv-a">You answered <b>${o.v}</b>${o.ok?' ✓':''}</p>
   <h2>${o.ok?'Correct.':'Here is what your answer tells Asha Ma’am.'}</h2><p>${o.reads}</p><p class="wd-w">${o.ok?'Asha Ma’am’s next step':'Asha Ma’am would teach you with'}: <b>${o.way}</b></p><a class="btn alt sm" href="#welcome">Try the question again</a></div></div>
  <h2 class="fv-h2">Now see the other three answers</h2><p class="wl-lead">Most websites mark three of these answers “wrong” and show all three children the same solution. Asha Ma’am asks: what was each child thinking? Then she teaches to that thinking.</p>
  <div class="wk-tabs" role="tablist">${DEMO.opts.map((x,j)=>`<button role="tab" data-kid="${j}" style="--c:${TYC[x.ty]}" aria-selected="false"><b>${x.who}${j==i?' <small>(like you)</small>':''}</b><span>answered ${x.said}</span></button>`).join('')}</div>
  <div class="wk-panel"></div>
  <div class="rowb fv-end"><button class="btn big" data-go2="chapters">Choose my chapter</button><a class="btn big alt" href="#welcome">Back to the welcome page</a></div></section></div>`;
 kidShow((i+1)%4);$('.wk-tabs').onclick=e=>{const b=e.target.closest('[data-kid]');if(b)kidShow(+b.dataset.kid)};
 VW().onclick=e=>{const g=e.target.closest('[data-go2]');if(g){ST.welcomed=1;save();location.hash=ST.topic?'home':'chapters'}};
 window.scrollTo(0,0)}
window.fourView=fourView;
