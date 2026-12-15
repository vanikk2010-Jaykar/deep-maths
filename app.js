'use strict';
/* ===================== Guided learning shell ===================== */
{
ST.vis=ST.vis||{};ST.seen=ST.seen||{};

const STA=[{k:'start',h:'start',t:'Start here',s:'Why & how'},...MODS.map(m=>({k:m.n,h:'m'+m.n,t:'Module '+m.n,s:m.short})),{k:'practice',h:'practice',t:'Practice',s:Q.length+' questions'}];
/* ---------- screens of a module ---------- */
/* a chapter's own Start-here screens: [{id, t, body()}]. Circles uses the screens written below. */
const START=[];window.START=START;
function screens(n){
 if(n===0&&START.length)return START.map(x=>({id:x.id,t:x.t,g:'Before you start'}));
 if(n===0)return[{id:'why',t:'Why learn this?',g:'Before you start'},{id:'figread',t:'How to read a circle figure',g:'Before you start'},{id:'tools',t:'Tools you’ll need (quick refresher)',g:'Before you start'},{id:'look',t:'How to look at a problem',g:'Before you start'},{id:'clues',t:'Clue finder',g:'Before you start'},{id:'expert',t:'Watch an expert read',g:'Before you start'}];
 /* the must-do path: start, the lessons, remember board, practise. Everything else is ex (Explore more). */
 const M=MODS[n-1]||{};/* a chapter shows a screen only when it has content for it */
 return[{id:'why',t:'Why this matters',g:'Start'},...(PZ[n]?[{id:'spot',t:'Spot it: warm-up puzzles',g:'Explore more',ex:1}]:[]),
  ...CM[n].map((c,i)=>({id:'c'+(i+1),t:c[0],g:'Lessons',i,xf:typeof isXF=='function'&&isXF('m'+n+'c'+(i+1))})),
  {id:'recap',t:'Remember board',g:'Explore more',ex:1},
  ...(LABS.some(x=>x.mod==n)?[{id:'wcd',t:'We can do! (activities)',g:'Explore more',ex:1}]:[]),
  ...[['labs','Labs: play with it',M.sandbox],['movies','Proof movies & videos',M.anim],['examples','Worked examples',M.ex&&M.ex.length],['game','Game',M.game],['hunt','Hunt & check',window.HUNT&&HUNT[n]]].filter(x=>x[2]).map(([id,t])=>({id,t,g:'Explore more',ex:1})),{id:'class',t:'Practise this module',g:'Finish'}]}
const scrDone=(n,s)=>s.i!==undefined?!!ST.seen['m'+n+'c'+(s.i+1)]:!!ST.vis[(n?'m'+n:'start')+'-'+s.id];
const modPct=n=>{const L=screens(n).filter(x=>!x.ex&&!x.xf);return L.filter(s=>scrDone(n,s)).length/L.length};
/* ---------- the "look first" lens for worked examples (reuses the Clue Finder data) ---------- */
function lens(txt){txt=String(txt).replace(/<[^>]+>/g,' ');const sh=(txt.match(SHAPES)||[])[1],cl=CLK.filter(c=>c[1].test(txt)).slice(0,2).map(c=>CL.find(x=>x[0]==c[0])).filter(Boolean);
 return`<div class="lens"><div class="lens-h">Look before you solve</div><div class="lens-row">${sh?`<span class="lchip ls">Shape: <b>${sh.toLowerCase()}</b></span>`:''}${cl.map(c=>`<span class="lchip lc">Clue: <b>${c[1]}</b></span>`).join('')}</div>${cl.length?`<p><b>Tool:</b> ${cl[0][2]} <br><b>First move:</b> ${cl[0][3]}</p>`:'<p>Underline the shape names and the numbers. Circle exactly what is asked.</p>'}</div>`}
/* ---------- screen bodies ---------- */
function body(n,s){
 if(n===0&&START.length){const X=START.find(x=>x.id==s.id)||START[0];return X.body()}
 if(n===0){
  if(s.id=='why')return`${say('why','Hello! I am Asha Ma’am.','I will walk with you through every idea about circles. Watch each animation with me — and whenever I say <b>⭐ Important</b>, that is something to remember for life!')}<p class="intro">Circle geometry is not a list of formulas to memorise. It is a way of <b>seeing</b>: spotting the radius, the chord or the tangent hiding in a problem and giving a reason for every step. Here is where it takes you.</p><div data-w="whyCards"></div>`;
  if(s.id=='tools')return`${say('why','Six tools to refresh first','Circle questions often need a few facts about <b>triangles</b>. If any one is new to you, learn it here before you need it. Watch each one quickly — then you will never get stuck because of them.')}<div data-w="tools"></div>`;
  if(s.id=='figread')return`${say('why','Every mark in a figure is a message!','Before you can solve a circle question, you must <b>read its figure</b> — like reading a map. Watch the video, then let me read three real book figures with you. Notice how each mark tells you which rule to use.')}
  ${vid('videos/read.mp4','How to read a circle figure','What every dot, line, little square, dash and arrow means — and the rule it points to.')}
  <h3 class="sec">The picture dictionary</h3><div data-w="figDict"></div>
  <h3 class="sec">Read three book figures with me</h3><div data-w="figTour"></div>`;
  if(s.id=='look')return`<p class="intro">Experts don’t start calculating straight away. They follow the same five moves every time — <b>S·C·A·N·C</b>. Watch one problem solved this way, step by step.</p><div data-w="movie" data-mv="look"></div><h3 class="sec">The S·C·A·N·C routine</h3><div data-w="playbook"></div>`;
  if(s.id=='clues')return`<p class="intro">Certain words in a problem are signposts. Tick the ones you see and the finder tells you which tool to reach for.</p><div class="card"><div data-w="clueFinder"></div></div>`;
  return`<p class="intro">See how an expert reads a problem before touching a calculator.</p><div class="card"><div data-w="readProblem"></div></div>`}
 const m=MODS[n-1];
 if(s.id=='why')return`${say('why','Let’s begin!','Look at these real things around us. Tap <b>Spot the shape</b> on each picture to find the geometry hiding inside.')}<div class="hookbox">${m.hook}</div><div data-w="gallery" data-mod="${n}"></div><div class="tbox t-only"><h4>🧑‍🏫 Teacher / Mentor view · Module ${m.n}</h4><b>Lesson flow map</b> (≈ ${MINS.reduce((a,b)=>a+b,0)} min):<div class="tabs">${STEPS.map((x,k)=>`<span class="chip">${k+1}. ${x} · ${MINS[k]}′</span>`).join('')}</div><b>Common misconceptions to listen for</b><ul>${m.t.map(x=>'<li>'+x+'</li>').join('')}</ul><b>Concepts covered:</b> ${m.cov.join(' · ')}</div>${typeof tgBlock=='function'?tgBlock(n):''}
  <h3 class="sec">Your path through this module</h3><ol class="pathlist">${CM[n].map((c,i)=>`<li><a href="#m${n}-c${i+1}"><span class="pn">${i+1}</span><span><b>${c[0]}</b><small>${c[1]}</small></span></a></li>`).join('')}</ol>`;
 if(s.id=='spot')return`<p class="intro">Look closely, answer, then discover the idea yourself. No formulas needed yet.</p><div class="card spot"><div data-w="spot" data-mod="${n}"></div></div>`;
 if(s.i!==undefined&&typeof lessonBody=='function')return lessonBody(n,s.i);
 if(s.i!==undefined){const i=s.i,key=(VIZ[n]||[])[i],ck=CHKAT[n][i],K=KEY[n][i],car=[...((CAR[n]||{})[i]||[]).map(j=>m.t[j]),...((CMX[n]||{})[i]?[CMX[n][i]]:[])];
  const LY=(typeof LAY!='undefined'&&LAY['m'+n+'c'+(i+1)])||{};
  const BK=(typeof BUILD!='undefined')&&BUILD['m'+n+'c'+(i+1)],BD=BK&&ST.build&&ST.build['m'+n+'c'+(i+1)]&&ST.build['m'+n+'c'+(i+1)].done;
  return`${BK?`<h3 class="sec">Build it first <small>— discover the rule yourself before you read it</small></h3><div data-w="build" data-k="m${n}c${i+1}"></div><div class="bld-rest" ${BD?'':'hidden'}>`:''}${(typeof DEEP!='undefined'&&DEEP['m'+n+'c'+(i+1)])?`<a class="deep-cta" href="#deep-m${n}c${i+1}"><span>🧠</span><span><b>New · Understand it fully</b><small>Find the pattern yourself, see WHY it is true, the traps, and how to spot it in any figure.</small></span><b class="dc-go">Open →</b></a>`:''}<div class="simple1"><div class="s1-k">💡 In one sentence</div><div class="s1-t">${LY.say||''}</div>${LY.life?`<div class="s1-l">🏠 You have seen this: ${LY.life}</div>`:''}</div>
  ${say('why','Why do I need this?',CM[n][i][1])}
  ${typeof picCard=='function'?picCard('m'+n+'c'+(i+1)):''}
  <div class="stagehost"><div data-w="movie" data-mv="m${n}c${i+1}"></div></div>
  ${(typeof VIDC!='undefined'&&VIDC['m'+n+'c'+(i+1)])?(v=>vid(v[0],v[1],v[2]))(VIDC['m'+n+'c'+(i+1)]):''}
  ${car.length?say('care','Careful! Students often get this wrong',car.length>1?'<ul>'+car.map(x=>'<li>'+x+'</li>').join('')+'</ul>':car[0]):''}
  <h3 class="sec">In words <small>— read the plain English, then the maths</small></h3>${m.unpack[i]}
  ${LY.spot?`<h3 class="sec">How to spot it in a question figure</h3><div class="spotbox">🔎 ${LY.spot}</div>`:''}
  ${LY.q?`<h3 class="sec">See it in a real book question</h3><div data-w="seeInQ" data-k="m${n}c${i+1}"></div>`:''}
  ${key?`<h3 class="sec">Try it yourself</h3><div class="card trycard"><div data-w="${key}"></div></div>`:''}
  ${LABS.filter(x=>x.mod==n&&x.links.includes(i)).map(x=>`<a class="wcd-link" href="#m${n}-wcd"><span class="wcd-badge">🧪 We can do!</span><span><b>${x.title}</b> — ${x.no}. Try it with paper, thread and scissors →</span></a>`).join('')}
  ${say('rem','⭐ Remember this!',`<p class="rem-k">${K[1]}</p><p class="rem-t"><b>Memory trick:</b> ${K[2]}</p>`)}
  ${ck?`<h3 class="sec">Pause &amp; think</h3><div data-chk="${ck}"></div>`:''}<a class="wcd-link coach-link" href="#coach-m${n}c${i+1}"><span class="wcd-badge" style="background:#4F46E5">🎯 Fresh questions</span><span><b>Practise this property with brand-new questions</b> — from “spot the rule” up to test level. →</span></a>${typeof tcBlock=='function'?tcBlock(n,i):''}${BK?'</div>':''}`}
 if(s.id=='wcd')return`${say('why','Let’s do it with our own hands!','Watch each activity first, then take paper and scissors and do it yourself. When you <b>do</b> it, you <b>see</b> why it is true — and you never forget it.')}<div data-w="labs" data-mod="${n}"></div>`;
 if(s.id=='recap')return`${say('rem','Let’s revise Module '+n,'Read each question and say the answer out loud. Then tap the card to check. Be honest — mark the ones you need to look at again!')}<div data-w="recap" data-mod="${n}"></div>`;
 if(s.id=='labs')return`<p class="intro">Free play. Drag, slide and break things — every number is measured live from the drawing.</p>${m.sandbox}`;
 if(s.id=='movies')return`<p class="intro">Real videos and longer animations that show <b>why</b> each property is true. Watch, pause, and watch again.</p>${m.anim}`;
 if(s.id=='examples')return`${LABS.filter(x=>x.mod==n&&x.links.includes('examples')).map(x=>`<a class="wcd-link" href="#m${n}-wcd"><span class="wcd-badge">🧪 We can do!</span><span><b>${x.title}</b> — ${x.no}. Try it before the examples →</span></a>`).join('')}<p class="intro">Before each solution, <b>look first</b>: name the shape, find the clue words, decide the tool. Then reveal the thinking one step at a time.</p>${m.ex.map(k=>`<div class="exwrap">${lens(EX[k].q)}<div data-ex="${k}"></div></div>`).join('')}`;
 if(s.id=='game')return m.game;
 if(s.id=='hunt')return`<p class="intro">Find it, then prove it. Hunt for the idea in real figures, then take the mastery check.</p><div data-w="conceptLab" data-mod="${n}"></div>`;
 if(s.id=='class')return`${typeof modNext=='function'?modNext(n):''}<p class="intro">The practice questions for this module, Level 1 first. Stuck? Use <b>🧠 Reveal next thought</b> — or the <b>Stuck? S·C·A·N·C</b> button at the top of the screen.</p><div data-w="arena" data-cw="1" data-mod="${n}"></div><div class="finish"><button class="btn big" id="mdone">✔ I finished Module ${n} (+25 XP)</button>${n<MODS.length?`<a class="btn alt big" href="#m${n+1}">Next: Module ${n+1} →</a>`:`<a class="btn alt big" href="#practice">Go to the Practice Arena →</a>`}</div>`;
 return''}
/* ---------- views ---------- */
const V=$('#view');
function moduleView(n,sid){
 const L=screens(n),idx=Math.max(0,L.findIndex(s=>s.id==sid)),s=L[idx],pre=n?'m'+n:'start';
 ST.vis[pre+'-'+s.id]=1;ST.last=pre+'-'+s.id;save();
 /* one path to follow; extras have their own short sequence */
 const path=L.filter(x=>!x.ex),ex=L.filter(x=>x.ex),seq=s.ex?ex:path,k=seq.indexOf(s),prev=seq[k-1],next=seq[k+1];
 const ci=s.i!==undefined?`Lesson ${s.i+1} of ${CM[n].length}`:s.ex?'Explore more':s.g;
 const lab=x=>x.i!==undefined?'Lesson '+(x.i+1):x.id=='why'?'Start':x.id=='class'?'Practise':x.t;
 const stp=`<nav class="stp" aria-label="Your steps in ${n?'Module '+n:'Start here'}"><ol>${path.map(x=>`<li><a href="#${pre}-${x.id}" class="${x===s?'on':''} ${scrDone(n,x)?'dn':''}" title="${tEsc(x.t)}" ${x===s?'aria-current="step"':''}><span class="stp-d">${scrDone(n,x)&&x!==s?'✓':x.i!==undefined?x.i+1:x.id=='why'?'▶':x.id=='recap'?'★':'✎'}</span><span class="stp-t">${lab(x)}</span></a></li>`).join('')}</ol></nav>`;
 const back=`#all`;
 const nxt=next?`<a class="pg next" href="#${pre}-${next.id}"><small>Next →</small><b>${next.t}</b></a>`
  :s.ex?`<a class="pg next" href="${back}"><small>Done exploring →</small><b>All lessons</b></a>`
  :(n&&n<MODS.length?`<a class="pg next" href="#m${n+1}"><small>Next module →</small><b>${MODS[n].title}</b></a>`:n===0?`<a class="pg next" href="#m1"><small>Start learning →</small><b>Module 1 · ${MODS[0].title}</b></a>`:'<span></span>');
 const prv=prev?`<a class="pg prev" href="#${pre}-${prev.id}"><small>← Back</small><b>${prev.t}</b></a>`:s.ex?`<a class="pg prev" href="${back}"><small>← Back</small><b>All lessons</b></a>`:'<span></span>';
 const key=n&&s.i!==undefined?'m'+n+'c'+(s.i+1):null,canSkip=key&&GEN[key]&&!ST.seen[key];
 V.innerHTML=`<div class="mod one">
 <section class="pane">${n?stp:''}<div class="crumb"><a class="crumb-all" href="#all">← All lessons</a><span>${n?'Module '+n:'Start here'}</span><span>·</span><span>${ci}</span>${s.i!==undefined&&typeof kindTag=="function"?kindTag("m"+n+"c"+(s.i+1)):""}${s.i!==undefined&&typeof xfTag=="function"?xfTag("m"+n+"c"+(s.i+1)):""}${s.i!==undefined&&typeof curTag=="function"?curTag("m"+n+"c"+(s.i+1)):""}</div><h1 class="ptitle">${s.t}</h1>${s.i!==undefined&&typeof curNote=="function"?`<p class="lt-note">${curNote("m"+n+"c"+(s.i+1))}</p>`:""}
 ${canSkip?`<div class="skp"><span>Already know this?</span><button type="button" class="btn alt sm" data-skip="${key}">Skip it with a 3-question check</button></div><div class="skp-box" hidden></div>`:''}
 <div class="pbody">${body(n,s)}</div>
 ${s.i!==undefined&&typeof lessonBody=='function'?'':`<nav class="pager">${prv}${nxt}</nav>`}</section></div>`;
 mountAll(V);bindGo(V);const d=$('#mdone',V);if(d)d.onclick=()=>{award(25,'mod'+n);toast('Module '+n+' complete!')};
 if(s.i!==undefined&&typeof lessonMount=='function')lessonMount(V,n,s.i,next?`#${pre}-${next.id}`:(n<MODS.length?`#m${n+1}`:null));const sk=$('[data-skip]',V);if(sk)sk.onclick=()=>skipCheck($('.skp-box',V),key,n,next?`#${pre}-${next.id}`:null,sk);
 curN=n}
/* skip a lesson the child already knows: three questions on it, all right = skipped */
function skipCheck(box,key,n,nextHref,btn){box.hidden=false;btn.disabled=true;const LV=[1,2,2],seed=(Date.now()%90000)+7;let i=0;
 const show=()=>{const q=genQ(key,LV[i],seed+i*131);
  box.innerHTML=`<div class="skp-in"><p class="skp-h">Quick check · ${i+1} of 3 <button type="button" class="linkish" data-x="stop">Close</button></p><div class="tq">${qBody(q)}<div class="mk-opts">${q.o.map((o,j)=>`<button type="button" class="mk-o" data-o="${j}"><span>${optL[j]}</span>${fm(o)}</button>`).join('')}</div></div><div class="skp-fb" aria-live="polite"></div></div>`;
  mountAll(box);$('.mk-o',box).focus({preventScroll:true});
  box.onclick=e=>{if(e.target.closest('[data-x=stop]')){box.hidden=true;btn.disabled=false;return}
   if(e.target.closest('[data-x=learn]')){box.hidden=true;$('.pbody',V).scrollIntoView({behavior:'smooth'});return}
   const b=e.target.closest('.mk-o');if(!b||box.dataset.busy)return;const j=+b.dataset.o,ok=j==q.a;
   $$('.mk-o',box).forEach(x=>{x.disabled=true;const k=+x.dataset.o;if(k==q.a)x.classList.add('good');if(k==j&&!ok)x.classList.add('bad')});
   if(!ok){$('.skp-fb',box).innerHTML=`<div class="fb no">Not yet: the right answer is marked. This lesson will help, and it doesn’t take long.</div><button type="button" class="btn" data-x="learn">Learn this lesson</button>`;btn.disabled=false;return}
   i++;if(i<3){box.dataset.busy=1;setTimeout(()=>{delete box.dataset.busy;show()},450);return}
   ST.seen[key]=1;ST.skip=ST.skip||{};ST.skip[key]=Date.now();save();award(10,'skip-'+key);
   $('.skp-fb',box).innerHTML=`<div class="fb ok">✓ All 3 right. You know this one, so you can skip it.</div><div class="rowb">${nextHref?`<a class="btn" href="${nextHref}">Go to the next step</a>`:''}<button type="button" class="btn alt" data-x="learn">Read it anyway</button></div>`;
   if(typeof shellSync=='function')shellSync()}};
 show()}
let curN=null;V.addEventListener('mvdone',()=>{if(curN===null)return;const a=$('.stp a.on',V);if(a)a.classList.add('dn')});
function homeView(){curN=null;
 const last=ST.last,lastLbl=last?(()=>{const [p,id]=last.split('-');const n=p=='start'?0:+p.slice(1),s=screens(n).find(x=>x.id==id);return s?(n?'Module '+n+' · ':'Start here · ')+s.t:''})():'';
 V.innerHTML=`<section class="hero band"><div class="hero-in"><div class="hero-txt"><p class="kick">Grade 7 · IIT Foundation · self-paced</p><h1>${TXT.name}</h1><p class="lead">${TXT.lead}</p>
 <div class="hero-say">${say('why','Hello! I am Asha Ma’am.','Follow the path, one stop at a time. Every idea has a short animation — and the big ones have a real video too. Watch for my ⭐ Important notes!')}</div><div class="cta">${last?`<a class="btn big glow" href="#${last}">▶ Continue: ${lastLbl}</a><a class="btn big ghost" href="#start">Start here</a>`:`<a class="btn big glow" href="#start">▶ Start the journey</a><a class="btn big ghost" href="#m1">Jump to Module 1</a>`}</div></div>
 <div class="journey" id="journey" aria-label="Learning journey map"><svg></svg></div></div></section>
 <section class="band how"><h2>Every concept is taught the same way</h2><div class="howrow">${[['Why','Why do I need this? One line that tells you where the idea helps.','why'],['Watch','A step-by-step animation. Tap Next at your own speed — or Play all.','watch'],['Read','The same idea in plain English, then in formal maths.','read'],['Try','Drag and slide the figure yourself. Numbers update live.','try'],['Check','A quick question, then worked examples that show how to look at a problem.','check']].map((x,i)=>`<div class="how-c"><svg viewBox="0 0 64 64" class="how-i" aria-hidden="true">${howIcon(i)}</svg><b>${i+1}. ${x[0]}</b><p>${x[1]}</p></div>`).join('')}</div>
 ${TXT.legend?`<div class="legend">${TXT.legend}</div>`:''}</section>
 <section class="band mods"><h2>${MODS.length} modules, one idea at a time</h2><div class="mgrid">${MODS.map(m=>{const p=Math.round(modPct(m.n)*100);return`<article class="mcard">${MODART[m.n]?`<a class="mc-pic" href="#m${m.n}" tabindex="-1" aria-hidden="true">${artSVG(MODART[m.n][0])}</a>`:''}<a class="mc-top" href="#m${m.n}"><svg viewBox="-24 -24 48 48" class="mc-i" aria-hidden="true">${modIcon(m.n)}</svg><span><small>Module ${m.n}</small><b>${m.title}</b></span></a><div class="pbar"><i style="width:${p}%"></i></div><ol>${CM[m.n].map((c,i)=>`<li class="${ST.seen['m'+m.n+'c'+(i+1)]?'dn':''}"><a href="#m${m.n}-c${i+1}">${c[0]}</a></li>`).join('')}</ol></article>`}).join('')}</div></section>
 <section class="band trips"><h2>Side trips</h2><div class="tgrid"><a href="#asha" class="trip" style="border-color:#DB2777;background:#FDF2F8"><b>🤖 Asha Ma’am · your tutor</b><span>Looks things up in your lessons and textbook, tests you, and changes how she teaches you</span></a><a href="#mock" class="trip" style="border-color:#4F46E5;background:#EEF0FF"><b>🎯 Mock test · 150 marks</b><span>50 fresh JEE-Foundation questions · +3 / −1 · a report that finds WHY each answer went wrong</span></a><a href="#coach" class="trip" style="border-color:#10B981;background:#ECFDF5"><b>🧭 Coach</b><span>Fixes weak properties in a new way, with fresh questions from easy to test level · Asha Ma’am live</span></a><a href="#revise" class="trip" style="border-color:#F59E0B;background:#FFFBEB"><b>⚡ Quick revision</b><span>Every property on one page, with its video — for a quick look before the exam</span></a><a href="#practice" class="trip"><b>Practice Arena</b><span>${Q.length} questions · all your book’s questions + extra · hints and full solutions</span></a><a href="#games" class="trip"><b>Play &amp; Test</b><span>Four games to lock it in</span></a><a href="#videos" class="trip"><b>🎥 Video shelf</b><span>All the concept videos in one place</span></a>${TXT.lab?`<a href="#lab" class="trip"><b>3D Lab</b><span>${TXT.lab}</span></a>`:''}<a href="#teacher" class="trip t-only"><b>Teacher plan</b><span>Lesson flow, misconceptions, printable sets, notes on the book</span></a></div></section>`;
 drawJourney();bindGo(V)}
function howIcon(i){const s=[`<circle cx="32" cy="32" r="22" fill="#FEF3C7"/><text x="32" y="40" font-size="26" font-weight="800" text-anchor="middle" fill="#B45309">?</text>`,
 `<rect x="8" y="14" width="48" height="34" rx="6" fill="#EEF2FF" stroke="${C.side}" stroke-width="3"/><path d="M27 23 L41 31 L27 39 Z" fill="${C.side}"/>`,
 `<rect x="12" y="10" width="40" height="44" rx="5" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M19 22 H45 M19 30 H45 M19 38 H36" stroke="${C.mute}" stroke-width="3" stroke-linecap="round"/>`,
 `<polygon points="12,48 52,48 42,18 18,22" fill="#D1FAE5" stroke="${C.diag}" stroke-width="3"/><circle cx="42" cy="18" r="6" fill="#fff" stroke="${C.ink}" stroke-width="3"/>`,
 `<circle cx="32" cy="32" r="22" fill="#D1FAE5"/><path d="M21 33 L29 41 L44 24" fill="none" stroke="${C.diag}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`];return s[i]}
let jro=null;
function drawJourney(){const host=$('#journey');if(!host)return;const svg=$('svg',host);
 const draw=()=>{const W=host.clientWidth;if(!W)return;const vert=W<640,n=STA.length;let P=[];
  if(vert){const H=n*84+20;P=STA.map((_,i)=>[i%2?W*.62:W*.3,50+i*84]);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px'}
  else{const H=250;P=STA.map((_,i)=>[50+i*(W-100)/(n-1),i%2?165:80]);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px'}
  let d='M'+P[0];for(let i=1;i<n;i++){const a=P[i-1],b=P[i];d+=vert?` C${a[0]},${(a[1]+b[1])/2} ${b[0]},${(a[1]+b[1])/2} ${b[0]},${b[1]}`:` C${(a[0]+b[0])/2},${a[1]} ${(a[0]+b[0])/2},${b[1]} ${b[0]},${b[1]}`}
  const cur=(ST.last||'start').split('-')[0];let s=`<path d="${d}" fill="none" stroke="#ffffff30" stroke-width="14" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FCD34D" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>`;
  STA.forEach((st,i)=>{const p=P[i],pct=st.k=='start'?modPct(0):st.k=='practice'?Math.min(1,Object.keys(ST.done).filter(k=>/^q\d/.test(k)).length/Q.length):modPct(st.k),here=st.h==cur||(cur=='start'&&st.k=='start'&&ST.last),r=30;
   const lab=vert?[p[0]+(i%2?-46:46),p[1]]:[p[0],p[1]+(i%2?50:-50)],anc=vert?(i%2?'end':'start'):'middle';
   s+=`<g class="jst" data-h="${st.h}" tabindex="0" role="link" aria-label="${st.t}: ${st.s}"><circle cx="${p[0]}" cy="${p[1]}" r="${r+8}" fill="transparent"/>${here?`<circle cx="${p[0]}" cy="${p[1]}" r="${r+9}" fill="none" stroke="#FCD34D" stroke-width="3" class="jpulse"/>`:''}<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="#2E2A6B" stroke="#ffffff40" stroke-width="2"/><circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="none" stroke="#34D399" stroke-width="5" pathLength="100" stroke-dasharray="${(pct*100).toFixed(1)} 100" opacity="${pct>0?1:0}" transform="rotate(-90 ${p[0]} ${p[1]})" stroke-linecap="round"/><g transform="translate(${p[0]} ${p[1]})">${modIcon(st.k)}</g>
   <text x="${lab[0]}" y="${lab[1]-(vert?8:9)}" text-anchor="${anc}" class="jt1">${st.t}</text><text x="${lab[0]}" y="${lab[1]+(vert?12:11)}" text-anchor="${anc}" class="jt2">${st.s}</text></g>`});
  svg.innerHTML=s;$$('.jst',svg).forEach(g=>{g.onclick=()=>location.hash=g.dataset.h;g.onkeydown=e=>{if(e.key=='Enter')location.hash=g.dataset.h}})};
 if(jro)jro.disconnect();jro=new ResizeObserver(draw);jro.observe(host);draw()}
function simpleView(id){curN=null;
 const T={practice:['Practice Arena',TXT.practice,'<div data-w="arena"></div>'],
  games:['Play &amp; Test',`${['','One game','Two games','Three games','Four games','Five games','Six games','Seven games','Eight games'][GAMES.length]||GAMES.length+' games'} to lock it in.`,'<div class="tabs" id="gtabs"></div><div id="gbody"></div>'],
  lab:[TXT.labTitle,TXT.labLead,`<div class="card"><div data-w="${TXT.labW}"></div></div>`],
  revise:['Remember: all the rules in one place',TXT.revise,'<div data-w="revise"></div>'],
  videos:['🎥 Video shelf','Every concept video in one place. Each one is short — watch it, then try the matching screen.','<div data-w="videoShelf"></div>'],
  teacher:['Teacher / Mentor view','Lesson flow, misconceptions &amp; printable sets.','<div id="tvBody"></div>']}[id];
 V.innerHTML=`<section class="simple"><a href="#home" class="back">← Journey</a><h1 class="ptitle">${T[0]}</h1><p class="intro">${T[1]}</p>${T[2]}</section>`;
 if(id=='games'){const Gm=GAMES,t=$('#gtabs'),bd=$('#gbody');t.innerHTML=Gm.map(g=>`<button class="pill">${g[1]}</button>`).join('');const show=k=>{$$('#gtabs .pill').forEach((b,i)=>b.classList.toggle('on',i==k));bd.innerHTML=`<div data-w="${Gm[k][0]}"></div>`;mountAll(bd)};$$('.pill',t).forEach((b,i)=>b.onclick=()=>show(i));show(0)}
 if(id=='teacher')teacherView();
 mountAll(V);bindGo(V)}
function teacherView(){const b=$('#tvBody');b.innerHTML=`${typeof clTeacherCard=='function'?clTeacherCard():''}${TXT.howToTeach||''}<div class="card"><h3>The 7-step lesson rhythm (same in every module)</h3><div class="tabs">${STEPS.map((s,k)=>`<span class="chip">${k+1}. ${s} · ${MINS[k]}′</span>`).join('')}</div><p class="intro" style="margin:.6em 0 0">In this redesign each concept also has its own captioned animation (Why → Watch → Read → Try → Check), and each Pause &amp; Think sits right after the concept it checks.</p></div>
<div class="card"><h3>Site map &amp; ${MODS.length}-module curriculum blueprint</h3><div style="overflow:auto"><table class="t" style="text-align:left"><tr><th>#</th><th>Module</th><th>Concepts covered</th><th>Interactive widgets · 3D · video · game</th></tr>${MODS.map(m=>`<tr><td>${m.n}</td><td style="text-align:left"><b>${m.title}</b></td><td style="text-align:left">${m.cov.map(c=>'• '+c).join('<br>')}</td><td style="text-align:left">${m.wid.map(c=>'• '+c).join('<br>')}</td></tr>`).join('')}<tr><td>★</td><td style="text-align:left"><b>3D Lab</b></td><td style="text-align:left">${TXT.labRow}</td><td style="text-align:left">${TXT.labHow}</td></tr><tr><td>★</td><td style="text-align:left"><b>Arena</b></td><td style="text-align:left">${Q.length} questions · Level 1–3 · 6 formats</td><td style="text-align:left">Hint 1 → Hint 2 → full solution</td></tr></table></div></div>
<div class="card tg-links"><h3>More for teachers</h3><div class="tgl"><a href="#lessons"><b>Lesson plans</b><span>A full plan for each of the ${MODS.length} modules: objectives, timing, concept notes, exit ticket.</span></a><a href="#activities"><b>Learn by doing</b><span>All ${LABS.length} hands-on activities with materials and steps.</span></a><a href="#qsets"><b>Question sets</b><span>The textbook’s Teacher Task and Student Task questions, with answers.</span></a></div></div>`;if(typeof TNAV=='string'){b.insertAdjacentHTML('afterbegin',TNAV);const t=$('.tch-tabs a[data-tt=teacher]',b);if(t)t.classList.add('on')}mountAll(b)}
/* ---------- router ---------- */
let tpFirst=true;
function route(){const raw=(location.hash||'').slice(1);let h=raw||(ST.welcomed?'home':'welcome');
 /* which chapter? '#sav7-m1-c2' → sav7. A bare link: on first load it means Circles (old links keep working); inside a chapter it means that chapter. */
 if(typeof tpParse=='function'){const P=raw?tpParse(raw):{topic:null,h};let tp=P.topic;h=P.h;const first=tpFirst;tpFirst=false;
  if(!TP_GLOBAL.test(h)){if(!tp)tp=!raw?(ST.topic&&CHAPTERS.some(c=>c.id==ST.topic&&c.status=='live')?ST.topic:'circles'):first||!tpHas(h)?'circles':TPK.cur;
   if(tp!=TPK.cur){topicSwitch(tp).then(route,e=>{console.error(e);toast('This chapter could not be opened. Please try again.')});return}
   if(raw&&tp!='circles'&&!P.topic){location.replace('#'+tp+'-'+h);return}
   if(raw&&raw.startsWith('circles-')){location.replace('#'+h);return}}}
 closeHelp();if(typeof mockStop=='function')mockStop();
 if(typeof tpSoon=='function'&&tpSoon(h)){curN=null;tpSoonView(h);tpLinks();return}
 let m;if((m=h.match(/^m([1-9])(?:-([a-z0-9]+))?$/))&&+m[1]<=MODS.length)moduleView(+m[1],m[2]||'why');
 else if(m=h.match(/^start(?:-([a-z]+))?$/))moduleView(0,m[1]||'why');
 else if(m=h.match(/^mock(?:-(run|report-\d+))?$/))mockView(m[1]);
 else if(m=h.match(/^coach(?:-(m\dc\d+))?$/))coachView(m[1]);
 else if(m=h.match(/^deep-m(\d)c(\d+)$/)){location.replace('#m'+m[1]+'-c'+m[2]);return}
 else if(h=='asha')ashaView();
 else if(['practice','games','lab','teacher','videos','revise'].includes(h))simpleView(h);
 else if(h=='journey')homeView();
 else if(typeof PLUS_ROUTE=='function'&&PLUS_ROUTE(h)){}
 else todayView();
 $$('.topnav a').forEach(a=>{const k=a.getAttribute('href').slice(1);a.classList.toggle('on',h==k||h.startsWith(k+'-'))});
 window.scrollTo(0,0);updHud();if(typeof shellSync=='function')shellSync(h);if(typeof tpLinks=='function')tpLinks()}
/* ---------- compatibility with the original widgets ---------- */
window.renderMod=i=>{location.hash=i>=MODS.length?'practice':'m'+(i+1)};
window.go=id=>{const map={lab:'lab',play:'games',arena:'practice',why:'start',videos:'videos'};if(map[id])location.hash=map[id]};
window.openPractice=n=>{location.hash=n?'m'+n+'-class':'practice'};
window.bindGo=(r=document)=>{$$('[data-go]',r).forEach(a=>{if(a._g||a.closest('.mv'))return;a._g=1;a.addEventListener('click',e=>{e.preventDefault();go(a.dataset.go)})})};
function setMode(md){ST.mode=md;save();document.body.classList.toggle('teacher',md=='teacher');$$('#modeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.mode==md));const tb=$('#tBtn');if(tb){tb.setAttribute('aria-pressed',md=='teacher');tb.title=md=='teacher'?'Teacher mode is on: lesson plans show on every module. Click to switch it off.':'Switch on teacher mode: lesson plans and classroom tips on every module'}}
/* ---------- S·C·A·N·C help drawer ---------- */
function openHelp(){const d=$('#help');if(!d.dataset.ok){d.dataset.ok=1;$('#helpBody').innerHTML=`<p class="intro">Stuck on a problem? Run these five moves in order. Then tick the clue words you can see.</p><div data-w="playbook"></div><h3 class="sec">Clue finder</h3><div data-w="clueFinder"></div><p><a class="btn alt" href="#start-look">Watch the S·C·A·N·C animation →</a></p>`}d.hidden=false;document.body.classList.add('noscroll');mountAll(d);setTimeout(()=>$('#helpClose').focus(),30)}
function closeHelp(){const d=$('#help');if(d&&!d.hidden){d.hidden=true;document.body.classList.remove('noscroll')}}
document.addEventListener('DOMContentLoaded',()=>{
 setMode(ST.mode);$$('#modeSeg button').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
 try{if(localStorage.getItem('g7big')=='1')document.documentElement.classList.add('big')}catch(e){}
 $('#bigBtn').onclick=()=>{const on=document.documentElement.classList.toggle('big');$('#bigBtn').setAttribute('aria-pressed',on);try{localStorage.setItem('g7big',on?'1':'0')}catch(e){}};
 $('#helpBtn').onclick=openHelp;$('#helpClose').onclick=closeHelp;$('#help').addEventListener('click',e=>{if(e.target.id=='help')closeHelp()});document.addEventListener('keydown',e=>{if(e.key=='Escape')closeHelp()});
 $('#modNav').innerHTML=MODS.map(m=>`<a href="#m${m.n}" title="Module ${m.n}: ${m.title}" aria-label="Module ${m.n}: ${m.title}">${m.n}</a>`).join('');
 window.addEventListener('hashchange',route);route()});
/* rebuild what this file derived from the chapter's content (topic.js calls it on a chapter switch) */
window.appTopicReset=()=>{STA.length=0;STA.push({k:'start',h:'start',t:'Start here',s:'Why & how'},...MODS.map(m=>({k:m.n,h:'m'+m.n,t:'Module '+m.n,s:m.short})),{k:'practice',h:'practice',t:'Practice',s:Q.length+' questions'});
 const mn=$('#modNav');if(mn)mn.innerHTML=MODS.map(m=>`<a href="#m${m.n}" title="Module ${m.n}: ${m.title}" aria-label="Module ${m.n}: ${m.title}">${m.n}</a>`).join('');curN=1};
window.setMode=setMode;window.modPct=modPct;window.screens=screens;window.scrDone=scrDone;window.appSetCur=v=>{curN=v};
}
