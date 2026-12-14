'use strict';
/* =====================================================================
   For teachers: lesson plans, learn-by-doing activities and the book's
   question sets, each on its own page.
     #lessons(-n)    full lesson plan for module n
     #activities     every hands-on "We can do!" activity, ready to run
     #qsets(-L-T|S)  the textbook's Teacher Task / Student Task questions
   ===================================================================== */
const TNAV=`<nav class="tch-tabs" aria-label="Teacher pages"><a href="#teacher" data-tt="teacher">Classroom guide</a><a href="#lessons" data-tt="lessons">Lesson plans</a><a href="#activities" data-tt="activities">Learn by doing</a><a href="#qsets" data-tt="qsets">Question sets</a></nav>`;
const tPage=(k,title,sub,body)=>{VW().innerHTML=`<section class="npg tch">${TNAV}<header class="ph"><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</header>${body}</section>`;$$('.tch-tabs a',VW()).forEach(a=>a.classList.toggle('on',a.dataset.tt==k));if(window.setMode&&!document.body.classList.contains('teacher'))setMode('teacher')};
const ul=a=>`<ul>${(a||[]).map(x=>`<li>${x}</li>`).join('')}</ul>`;

/* ---------- lesson plans ---------- */
function lessonsView(n){n=Math.min(MODS.length,Math.max(1,+n||1));const M=MODS[n-1],g=TG[n]||{},C=CM[n]||[],labs=(typeof LABS!='undefined'?LABS:[]).filter(x=>x.mod==n);
 const total=MINS.reduce((a,b)=>a+b,0);
 tPage('lessons','Lesson plans',`A complete plan for each module: objectives, what to prepare, a timed lesson flow, notes for every concept, the hands-on activity, an exit ticket, and help for every learner.`,
 `<div class="lp-pick" role="tablist">${MODS.map(m=>`<a role="tab" href="#lessons-${m.n}" class="${m.n==n?'on':''}" aria-selected="${m.n==n}"><b>${m.n}</b><span>${m.title}</span></a>`).join('')}</div>
 <article class="lp">
  <header class="lp-h"><div><p class="lp-k">Module ${n}</p><p class="lp-time">${String(g.time||'').replace(/\. /g,'.<br>')}<br><small>One period = 40 minutes.</small></p><h2>${M.title}</h2></div><a class="btn sm alt" href="#m${n}">Open the module</a></header>
  <section class="lp-s"><h3>Learning objectives</h3><p>By the end of the lesson, students can:</p><ol>${C.map((c,i)=>`<li>${c[0]} ${typeof curTag=='function'?curTag('m'+n+'c'+(i+1)):''}</li>`).join('')}</ol></section>
  ${typeof CUR_MOD!='undefined'&&CUR_MOD[n]?`<section class="lp-s lp-fdn"><h3>IIT Foundation design</h3><dl><dt>Ideas the child needs first</dt><dd>${CUR_MOD[n].pre}</dd>${CUR_MOD[n].tools.length?`<dt>Tools refreshed in the site</dt><dd>${CUR_MOD[n].tools.map(t=>{const x=(globalThis.TOOLS||[]).find(y=>y.k==t);return x?`<a href="#start-tools">${x.t}</a>`:''}).join('<br>')}</dd>`:''}${CUR_MOD[n].from.length?`<dt>Taught earlier in this chapter</dt><dd>${CUR_MOD[n].from.map(k=>`<a href="#m${k[1]}-c${k.slice(3)}">${CM[k[1]][k.slice(3)-1][0]}</a>`).join('<br>')}</dd>`:''}<dt>Reasoning this module builds</dt><dd>${CUR_MOD[n].reason}</dd><dt>Foundation extension</dt><dd>${CUR_MOD[n].ext}</dd></dl><p class="lp-m"><span class="lt lt-core">Grade 6–7</span> every child<br><span class="lt lt-fdn">Grade 9–10</span> built step by step, with any new tool refreshed first<br><span class="lt lt-ext">Extension</span> beyond most school books</p></section>`:''}
  <section class="lp-s lp-2"><div><h3>Prepare before class</h3>${ul(g.prep)}${labs.length?`<p class="lp-m"><b>For the activity:</b> ${[...new Set(labs.flatMap(x=>x.mat))].join(', ')}</p>`:''}</div>
   <div><h3>Open the lesson: ask the class</h3>${ul(g.open)}</div></section>
  <section class="lp-s"><h3>Lesson flow <small>(about ${total} minutes per concept block)</small></h3><ol class="lp-flow">${STEPS.map((s,k)=>`<li><b>${s}</b><span>${MINS[k]} min</span></li>`).join('')}</ol>
   <h4>Running the screens in class</h4>${ul(g.run)}</section>
  <section class="lp-s"><h3>Concept by concept</h3><div class="lp-cc">${C.map((c,i)=>{const t=(TC[n]||[])[i];return`<div class="lp-c"><b>${i+1}. ${c[0]}</b>${t?`<dl><dt>Ask</dt><dd>${t[0]}</dd><dt>Show on the board</dt><dd>${t[1]}</dd><dt>Listen for</dt><dd>${t[2]}</dd><dt>Quick check</dt><dd>${t[3]}</dd></dl>`:''}</div>`}).join('')}</div></section>
  <section class="lp-s"><h3>Learn by doing</h3><p>${g.pair||''}</p>${labs.length?`<ul class="lp-acts">${labs.map(x=>`<li><a href="#activities-${x.id}">${x.no}: ${x.title}</a> <small>${x.obj}</small></li>`).join('')}</ul>`:''}</section>
  <section class="lp-s lp-2"><div><h3>Exit ticket (last 5 minutes)</h3>${ul(g.exit)}</div><div><h3>Homework</h3><p>Today’s 5 on the site, plus the Level ${n<4?'I':'II'} Student Task questions for this module in <a href="#qsets">Question sets</a>.</p></div></section>
  <section class="lp-s lp-2"><div><h3>Students who need help</h3>${ul(g.support)}</div><div><h3>Students who finish early</h3>${ul(g.stretch)}</div></section>
 </article>
 <div class="rowb">${n>1?`<a class="btn alt" href="#lessons-${n-1}">Module ${n-1}</a>`:''}${n<MODS.length?`<a class="btn" href="#lessons-${n+1}">Next: Module ${n+1}</a>`:''}<button class="btn alt" data-pr>Print or save as PDF</button><button class="btn alt" data-cp>Copy this plan as text</button></div><div class="cp-out"></div>`);
 $('[data-cp]',VW()).onclick=()=>copyOut($('.lp',VW()).innerText,'Lesson plan copied.');prBtn()}

/* ---------- learn by doing ---------- */
function activitiesView(id){const L=typeof LABS!='undefined'?LABS:[];
 tPage('activities','Learn by doing',TXT.actSub,
 `<div class="act-idx">${MODS.map(m=>{const a=L.filter(x=>x.mod==m.n);return a.length?`<div><b>Module ${m.n}</b>${a.map(x=>`<a href="#activities-${x.id}">${x.no}: ${x.title}</a>`).join('')}</div>`:''}).join('')}</div>
 ${L.map(x=>`<article class="act" id="act-${x.id}"><header><p class="lp-k">${x.no} · Module ${x.mod}: ${MODS[x.mod-1].title}</p><h2>${x.title}</h2><p><b>Aim:</b> ${x.obj}</p></header>
  <div class="act-g"><section><h3>Materials (per group)</h3>${ul(x.mat)}</section><section><h3>Procedure</h3><ol>${x.proc.map(s=>`<li>${s}</li>`).join('')}</ol></section>
  <section><h3>Ask the class</h3><p>${x.obs}</p></section><section><h3>What they should find</h3><p>${x.learn}</p></section></div>
  <a class="linka" href="#m${x.mod}-wcd">Watch the animation in Module ${x.mod}</a></article>`).join('')}`);
 if(id){const e=$('#act-'+id);if(e)setTimeout(()=>e.scrollIntoView({block:'start'}),60)}}

/* ---------- question sets ---------- */
const QSL=['','I','II','III'];
Object.assign(TXT,{actSub:'Hands-on activities with paper, thread, pins and coins, one or two for every module. Do them with real materials before the proof. Each one also has a short animation students can watch on the site.'});
function qsetsView(k){const m=String(k||'').match(/^([123])-([TS])$/),L=m?+m[1]:1,T=m?m[2]:'T',set=Q.filter(q=>q.src=='P'&&q.L==L&&q.t==T);
 tPage('qsets','Question sets','The textbook’s questions in its own two groups. <b>Teacher Task</b> questions are solved together in class, with the teacher leading. <b>Student Task</b> questions are for students to try on their own, in class or as homework.',
 `<div class="qs-pick">${[1,2,3].map(l=>`<div><b>Level ${QSL[l]}</b>${['T','S'].map(t=>{const n=Q.filter(q=>q.src=='P'&&q.L==l&&q.t==t).length;return`<a href="#qsets-${l}-${t}" class="${l==L&&t==T?'on':''}">${t=='T'?'Teacher Task':'Student Task'} <small>${n}</small></a>`}).join('')}</div>`).join('')}</div>
 <div class="qs-bar"><p><b>Level ${QSL[L]} · ${T=='T'?'Teacher Task':'Student Task'}</b>: ${set.length} questions. Each has hints and a full worked solution.</p><button class="btn alt" data-pr>Print or save as PDF</button><button class="btn alt" data-cp>Copy as a worksheet</button><button class="btn alt" data-ak>Copy the answer key</button></div><div class="cp-out"></div>
 <div class="qs-list"></div>`);
 const box=$('.qs-list',VW());set.forEach(q=>{const d=document.createElement('div');box.appendChild(d);card(d,q)});mountAll(box);
 const P=s=>tPlain(String(s||'')).replace(/\s+/g,' ').trim();
 const ansOf=q=>q.f=='mcq'?'ABCD'[q.a]+') '+P(q.o[q.a]):q.f=='multi'?(Array.isArray(q.a)?q.a:[q.a]).map(i=>'ABCD'[i]).join(', '):q.f=='ar'?'Option '+(q.a+1):q.f=='int'?String(q.a):q.f=='comp'?q.subs.map((s,i)=>`(${i+1}) `+(s.o?P(s.o[s.a]):String(s.a))).join('  '):q.f=='match'?q.a.map((j,i)=>'PQRS'[i]+'–'+(j+1)).join(', '):'';
 $('[data-cp]',VW()).onclick=()=>copyOut(`Level ${QSL[L]} · ${T=='T'?'Teacher Task':'Student Task'}\n\n`+set.map((q,i)=>`${i+1}. ${P(q.q)}${q.pass?'\n   '+P(q.pass):''}${q.subs?'\n'+q.subs.map((s,j)=>`   (${j+1}) ${P(s.q)}`).join('\n'):''}${q.o&&q.f!='match'?'\n'+q.o.map((o,j)=>`   ${'ABCD'[j]}) ${P(o)}`).join('\n'):''}${q.f=='ar'?'\n   1) Both true, R explains A  2) Both true, R does not explain A  3) A true, R false  4) A false, R true':''}`).join('\n\n'),'Worksheet copied. Paste it into a document to print.');
 $('[data-ak]',VW()).onclick=()=>copyOut(`Answer key · Level ${QSL[L]} · ${T=='T'?'Teacher Task':'Student Task'}\n\n`+set.map((q,i)=>`${i+1}. ${ansOf(q)}`).join('\n'),'Answer key copied.');prBtn()}
/* copy, and if the browser blocks copying, show the text so it can be selected */
/* print: the browser's own dialog also offers Save as PDF */
function prBtn(){const b=$('[data-pr]',VW());if(!b)return;b.onclick=()=>{document.body.classList.add('printing');const done=()=>{document.body.classList.remove('printing');removeEventListener('afterprint',done)};addEventListener('afterprint',done);
 try{window.print()}catch(e){toast('Printing is blocked here. Open the site in its own browser tab to print.')}setTimeout(done,1500)}}
function copyOut(text,msg){const out=$('.cp-out',VW());const show=()=>{out.innerHTML=`<p class="intro">Copying is blocked here, so here is the text. Select it all (Ctrl A inside the box) and copy.</p><textarea readonly rows="12">${tEsc(text)}</textarea>`;$('textarea',out).focus()};
 try{navigator.clipboard.writeText(text).then(()=>{toast(msg);out.innerHTML=''},show)}catch(e){show()}}

function TEACH_ROUTE(h){let m;
 if(m=h.match(/^lessons(?:-(\d))?$/)){lessonsView(m[1]);return true}
 if(m=h.match(/^activities(?:-(lab\d+))?$/)){activitiesView(m[1]);return true}
 if(m=h.match(/^qsets(?:-([123]-[TS]))?$/)){qsetsView(m[1]);return true}
 return false}
