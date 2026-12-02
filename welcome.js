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
function welcomeView(){if(typeof mockStop=='function')mockStop();document.body.classList.add('landing');
 const back=ST.welcomed&&ST.topic;
 VW().innerHTML=`<div class="wl">
 <header class="wl-top"><a class="wl-brand" href="#welcome"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="none" stroke="#2E1A3D" stroke-width="2.6"/><path d="M20 20L31.5 12" stroke="#D6336C" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="#F2A007"/></svg><b>Deep Maths</b></a>
  <nav><a href="#wl-why">Why Deep Maths</a><a href="#wl-path">How to learn</a><a href="#wl-grown">Parents and teachers</a></nav><button class="btn" data-go2="chapters">${back?'Back to my chapter':'Choose my chapter'}</button></header>
 <section class="wl-hero"><div class="wl-copy"><h1>Every child makes different mistakes. Asha Ma’am finds yours.</h1>
  <p>Geometry from Grade 6 to 10, taught the way <em>you</em> need it. Try it now: answer this question, then see how Asha Ma’am teaches four children who answered it four different ways.</p>
  <div class="rowb"><button class="btn big" data-go2="chapters">Choose my chapter</button><a class="btn big alt" href="#wl-path">See how it works</a></div></div>
  <div class="wl-demo" id="wlDemo"><div class="wd-h"><span class="wd-badge">Try it</span><b>${DEMO.q}</b></div><div class="wd-body"><div class="wd-figw">${demoFig(-1)}</div>
   <div class="wd-opts">${DEMO.opts.map((o,i)=>`<button class="wd-o" data-o="${i}">${o.v}</button>`).join('')}</div></div><div class="wd-out" aria-live="polite"><p class="wd-hint">Pick an answer. There is no wrong way to try.</p></div></div></section>
 <section class="wl-four" id="wlFour" hidden><h2>One question. Four children. Four different lessons.</h2><p class="wl-lead">A usual website marks three of them “wrong” and shows the same solution to all three. Asha Ma’am reads what each answer says about the child’s thinking, and teaches to that.</p>
  <div class="wl-kids">${DEMO.opts.map((o,i)=>`<article class="wk" style="--c:${TYC[o.ty]}"><header><b>${o.who}</b><span>answered ${o.said}</span></header><p>${o.reads}</p><div class="wk-way"><small>${o.ok?'Asha Ma’am’s next step':'Asha Ma’am teaches with'}</small><b>${o.way}</b><p>${o.teach}</p></div></article>`).join('')}</div></section>
 <section class="wl-sec" id="wl-why"><h2>Why learn here</h2><div class="wl-str">
  ${[['eye','See it move','Every rule comes alive in an animation, step by step, at your own speed.'],['hand','Touch the maths','Drag the points yourself. The numbers change as you move, and they are always exact.'],['dice','Never the same question twice','Fresh numbers and figures every time, so you learn the idea, not the answer.'],['why','Finds why you went wrong','Didn’t know the rule, read the figure wrongly, or a small slip? Each one is taught differently.'],
    ['mem','Remembers you','Asha Ma’am notes the mistakes you make and checks them again on later days until they are fixed.'],['cam','Checks your notebook','Take a photo of your working. Asha Ma’am finds the first step that went wrong, without giving away the answer.'],['lang','In your language','Ask in English and get explanations in Hindi, Telugu, Tamil and nine more languages.'],['book','Ready for the exam','Every question type in your chapter, from Level I to III, with timed mock tests.']].map(([i,t,d])=>`<div class="ws"><svg viewBox="0 0 32 32" aria-hidden="true">${WICO[i]}</svg><b>${t}</b><p>${d}</p></div>`).join('')}</div></section>
 <section class="wl-sec" id="wl-path"><h2>How to learn here</h2><p class="wl-lead">Five steps. The Today page keeps track of where you are, so you never have to remember.</p><ol class="wl-path">
  ${[['Find my hidden mistakes','8 minutes of true-or-false statements. Asha Ma’am learns where to start with you.'],['Learn one module at a time','Watch, read, drag the figure, then check yourself with a quick question.'],['Practise 5 a day','Today’s 5 brings back what you are about to forget.'],['Stuck? Ask Asha Ma’am','The pink button is always at the bottom of the screen. Ask by typing, talking, or with a photo.'],['Test yourself, then fix it','A timed mock test, then the Coach teaches each weak rule in the way that suits your mistake.']].map(([t,d],i)=>`<li><span class="wp-n">${i+1}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol></section>
 <section class="wl-sec wl-grown" id="wl-grown"><h2>For parents and teachers</h2><div class="wl-g3">
  <div><b>See real progress</b><p>A report shows mock scores, rules fixed, and the misconceptions still being worked on. Asha Ma’am can write a short note for parents.</p></div>
  <div><b>Teach with it in class</b><p>Teacher mode adds a lesson plan for every module, and a big-text mode for the smart board.</p></div>
  <div><b>Built on how children think</b><p>A bank of 121 common misconceptions in angles, triangles, quadrilaterals and circles, each with why it feels right, what is true, and how to fix it.</p></div></div></section>
 <section class="wl-end"><h2>Start with the chapter you are studying now.</h2><p>Grade 6 to 10. Circles is ready, and more chapters are on the way.</p><button class="btn big" data-go2="chapters">Choose my chapter</button></section>
 <footer class="wl-foot">Deep Maths · every figure is computed from real geometry, so the numbers you see are always exact.</footer></div>`;
 const d=$('#wlDemo');d.onclick=e=>{const b=e.target.closest('.wd-o');if(!b)return;const i=+b.dataset.o,o=DEMO.opts[i];
  $$('.wd-o',d).forEach((x,j)=>{x.classList.toggle('on',j==i);x.classList.toggle('good',j==0&&i!=0?false:j==i&&!!o.ok);x.classList.toggle('bad',j==i&&!o.ok)});
  $('.wd-figw',d).innerHTML=demoFig(i);
  $('.wd-out',d).innerHTML=`<div class="wd-r" style="--c:${TYC[o.ty]}"><b>${o.ok?'Correct.':'Here is what your answer tells Asha Ma’am.'}</b><p>${o.reads}</p><p class="wd-w">${o.ok?'Asha Ma’am’s next step':'Asha Ma’am would teach you with'}: <b>${o.way}</b></p></div><button class="linkb" data-see>See how she teaches the other three answers</button>`;
  $('#wlFour').hidden=false};
 VW().onclick=e=>{const g=e.target.closest('[data-go2]');if(g){ST.welcomed=1;save();location.hash=back?'home':'chapters'}
  if(e.target.closest('[data-see]'))$('#wlFour').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  const a=e.target.closest('a[href^="#wl-"]');if(a){e.preventDefault();const t=$(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'})}}}
const WICO={eye:'<path d="M3 16s5-9 13-9 13 9 13 9-5 9-13 9S3 16 3 16z"/><circle cx="16" cy="16" r="4"/>',hand:'<path d="M11 17V7a2 2 0 014 0v8M15 14v-2a2 2 0 014 0v3M19 15a2 2 0 014 0v4c0 5-3 9-8 9s-7-3-9-7l-2-4a2 2 0 013.5-2l2.5 3"/>',
 dice:'<rect x="5" y="5" width="22" height="22" rx="5"/><circle cx="11" cy="11" r="1.6"/><circle cx="21" cy="21" r="1.6"/><circle cx="16" cy="16" r="1.6"/>',why:'<circle cx="16" cy="16" r="12"/><path d="M12.5 12.5a3.5 3.5 0 117 0c0 2.5-3.5 3-3.5 5.5M16 22v.5"/>',
 mem:'<path d="M9 5h14a2 2 0 012 2v20l-9-5-9 5V7a2 2 0 012-2z"/>',cam:'<rect x="4" y="9" width="24" height="17" rx="3"/><path d="M11 9l2-4h6l2 4"/><circle cx="16" cy="17.5" r="4.5"/>',
 lang:'<path d="M4 7h14M11 4v3M7 7c1 5 5 8 9 9M15 7c-1 5-5 8-9 10M18 27l5-12 5 12M20 23h6"/>',book:'<path d="M5 6h9a3 3 0 013 3v17a2 2 0 00-2-2H5zM27 6h-7a3 3 0 00-3 3v17a2 2 0 012-2h8z"/>'};

/* ---------- first-visit tour ---------- */
const TOUR=[
 {sel:['#topicSw','#menuBtn'],t:'Your chapter',d:'This is the chapter you are learning. Tap it to change chapter at any time.'},
 {sel:['.s-a[data-k=home]','.tabs-m a[data-t=home]'],t:'Today',d:'Your plan for the day is here: what to learn, what to practise, and what Asha Ma’am is watching for.'},
 {sel:['.s-a[data-k=review]','.tabs-m a[data-t=practise]'],t:'Today’s 5',d:'Five quick questions every day on things you are about to forget.'},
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
