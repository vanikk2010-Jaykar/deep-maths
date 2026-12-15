'use strict';
/* =====================================================================
   🎯 Mock test · 150 marks · 50 questions · +3 / −1 / 0 · 90 minutes.
   Every mock is freshly generated (Mock 2 has the same difficulty as
   Mock 1 but different numbers and figures). The report finds the CAUSE
   of each wrong answer from the trap option chosen, and builds a plan.
   ===================================================================== */
const MOCKBP=[['m1c1',2],['m1c2',3],['m1c3',3],['m1c4',3],
 ['m2c1',2],['m2c2',3],['m2c3',1],['m2c4',3],
 ['m3c1',2],['m3c2',3],['m3c3',3],['m3c4',3],['m3c5',2],['m3c5',3],['m3c6',2],['m3c6',3],
 ['m4c1',3],['m4c2',3],['m4c3',2],['m4c4',3],['m4c5',2],['m4c5',3],['m4c6',3],['m4c7',2],
 ['m5c1',2],['m5c1',3],['m5c2',3],['m5c3',2],['m5c3',3],['m5c4',2],['m5c4',3],['m5c5',3],
 ['m6c1',2],['m6c1',3],['m6c2',2],['m6c2',3],['m6c3',2],['m6c4',3],
 ['m7c1',3],['m7c2',3],['m7c3',3],['m7c4',2],['m7c4',3],['m7c5',3],['m7c6',3],['m7c7',3],['m7c8',3],['m7c9',3],['m7c10',2],['m7c11',3]];
const MOCKMIN=90,MQ={};
function mockQs(seed){if(MQ[seed])return MQ[seed];return MQ[seed]=MOCKBP.map(([c,L],i)=>GEN[c](L,RNG(seed*101+i*7+3)))}
const mockSeed=n=>TS.seedBase*50+n;
let mockTick=0;
function mockStop(){clearInterval(mockTick);mockTick=0}
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const mLeft=()=>TS.cur?TS.cur.dur-(Date.now()-TS.cur.start)/1000:0;
function mockView(sub){mockStop();
 if(sub=='run')return mockRun();
 const m=sub&&sub.match(/^report-(\d+)$/);if(m)return mockReport(+m[1]);
 const next=TS.mocks.length+1,cur=TS.cur;
 VW().innerHTML=`<section class="simple tut"><a href="#home" class="back">← Journey</a><h1 class="ptitle">🎯 Mock test · 150 marks</h1>
 <div class="mk-hero"><div class="mk-rules"><div class="mk-big"><b>50</b><span>questions</span></div><div class="mk-big"><b>+3</b><span>right</span></div><div class="mk-big neg"><b>−1</b><span>wrong</span></div><div class="mk-big"><b>0</b><span>skipped</span></div><div class="mk-big"><b>${MOCKMIN}</b><span>minutes</span></div></div>
 <p class="intro">Questions from all 7 modules at <b>IIT-JEE Foundation level</b> (most are two- or three-step). Every mock is <b>new</b>: fresh numbers and freshly drawn figures, so nothing is remembered from practice.</p>
 ${cur?`<a class="btn big" href="#mock-run">▶ Continue Mock ${cur.n} · ${mmss(mLeft())} left</a>`:`<button class="btn big" id="mkGo">▶ Start Mock ${next}</button>`}
 <p class="syncst">${syncLabel()}</p></div>
 ${say('why','Before you start — one smart habit','When you are <b>not sure</b>, tick <b>“🤔 I’m guessing”</b> under your answer. It does not change your marks, but it tells your coach which answers were real and which were lucky.<br><br><b>Negative marking:</b> a blind guess between 4 options earns <b>0 on average</b> (¼ × 3 − ¾ × 1). If you can cross out even <b>one</b> option for sure, guessing among the other three earns about +⅓ mark on average — so guess only after you have crossed something out.')}
 ${TS.mocks.length?`<h3 class="sec">Your mocks</h3><div class="mk-list">${TS.mocks.map(x=>`<a class="mk-row" href="#mock-report-${x.n}"><b>Mock ${x.n}</b><span>${new Date(x.end).toLocaleDateString()}</span><span class="mk-sc">${x.res.score} / 150</span><span>✅ ${x.res.r} · ❌ ${x.res.w} · ⏭ ${x.res.s}</span><span>Report →</span></a>`).join('')}</div>`:''}
 ${TS.mocks.length>1?mockTrend():''}
 </section>`;
 const g=$('#mkGo');if(g)g.onclick=()=>{TS.cur={n:next,seed:mockSeed(next),start:Date.now(),dur:MOCKMIN*60,at:0,ans:MOCKBP.map(()=>({o:-1,g:0,f:0,v:0,t:0}))};tsSave();location.hash='mock-run'}}
function mockTrend(){const xs=TS.mocks,mx=150;return`<div class="card"><b>Your scores so far</b><div class="mk-trend">${xs.map(x=>`<div class="mk-tb"><i style="height:${Math.max(4,100*Math.max(0,x.res.score)/mx)}%"></i><b>${x.res.score}</b><span>Mock ${x.n}</span></div>`).join('')}</div></div>`}
/* ---------- the test ---------- */
function mockRun(){const cur=TS.cur;if(!cur){location.hash='mock';return}
 const qs=mockQs(cur.seed);let t0=Date.now();
 VW().innerHTML=`<section class="simple tut mk-run"><div class="mk-bar"><b>Mock ${cur.n}</b><span id="mkQn"></span><span class="mk-time" id="mkTime"></span><button class="btn sm" id="mkSub">Submit test</button></div>
 <div class="mk-grid"><div class="card mk-q" id="mkQ"></div><aside class="card mk-pal"><b>Question palette</b><div class="mk-leg"><span class="pq ans">answered</span><span class="pq gs">guessing</span><span class="pq rv">review</span><span class="pq">not answered</span></div><div id="mkPal"></div><p class="syncst">${syncLabel()}</p></aside></div><div id="mkDlg"></div></section>`;
 const book=()=>{const a=cur.ans[cur.at];a.t+=(Date.now()-t0)/1000;t0=Date.now()};
 const pal=()=>{let h='',lastM=0;qs.forEach((q,i)=>{const mm=+q.c[1];if(mm!=lastM){h+=`${lastM?'</div>':''}<div class="pq-m"><small>Module ${mm}</small>`;lastM=mm}const a=cur.ans[i];h+=`<button class="pq ${a.o>=0?(a.g?'gs':'ans'):''} ${a.f?'rv':''} ${i==cur.at?'cur':''} ${a.v&&a.o<0?'seen':''}" data-i="${i}" aria-label="Question ${i+1}">${i+1}</button>`});$('#mkPal').innerHTML=h+'</div>'};
 const show=()=>{const i=cur.at,q=qs[i],a=cur.ans[i];a.v=1;$('#mkQn').textContent=`Question ${i+1} of 50`;
  $('#mkQ').innerHTML=qBody(q,i+1,true)+`<div class="mk-opts">${q.o.map((o,k)=>`<button class="mk-o ${a.o==k?'on':''}" data-o="${k}"><span>${optL[k]}</span>${fm(o)}</button>`).join('')}</div>
  <div class="mk-tools"><label class="mk-g"><input type="checkbox" ${a.g?'checked':''} ${a.o<0?'disabled':''} id="mkG"> 🤔 I’m guessing</label><button class="btn sm alt" data-x="clr">Clear answer</button><button class="btn sm alt" data-x="rv">${a.f?'⚑ Unmark review':'⚑ Mark for review'}</button></div>
  <div class="mk-nav"><button class="btn alt" data-x="prev" ${i==0?'disabled':''}>← Previous</button><button class="btn" data-x="next">${i==49?'Finish → Submit':'Save &amp; next →'}</button></div>`;pal();tsSave()};
 const go=i=>{book();cur.at=Math.max(0,Math.min(49,i));show();window.scrollTo({top:0})};
 $('#mkQ').onclick=e=>{const b=e.target.closest('[data-o],[data-x]');if(!b)return;const a=cur.ans[cur.at];
  if(b.dataset.o!==undefined){a.o=+b.dataset.o;show();return}
  const x=b.dataset.x;if(x=='clr'){a.o=-1;a.g=0;show()}if(x=='rv'){a.f=a.f?0:1;show()}if(x=='prev')go(cur.at-1);if(x=='next'){if(cur.at==49)ask();else go(cur.at+1)}};
 $('#mkQ').onchange=e=>{if(e.target.id=='mkG'){cur.ans[cur.at].g=e.target.checked?1:0;pal();tsSave()}};
 $('#mkPal').onclick=e=>{const b=e.target.closest('[data-i]');if(b)go(+b.dataset.i)};
 const ask=()=>{book();const n=cur.ans.filter(a=>a.o>=0).length,f=cur.ans.filter(a=>a.f).length,g=cur.ans.filter(a=>a.o>=0&&a.g).length;
  $('#mkDlg').innerHTML=`<div class="dlg-bg"><div class="dlg card" role="dialog" aria-modal="true"><h3>Submit Mock ${cur.n}?</h3><p>Answered <b>${n}</b> · Not answered <b>${50-n}</b> · Marked for review <b>${f}</b> · Guessing <b>${g}</b></p><p>Time left: <b>${mmss(mLeft())}</b></p><div class="tabs"><button class="btn" id="dlgY">Yes, submit</button><button class="btn alt" id="dlgN">Go back</button></div></div></div>`;
  $('#dlgN').onclick=()=>$('#mkDlg').innerHTML='';$('#dlgY').onclick=()=>mockSubmit()};
 $('#mkSub').onclick=ask;
 const tick=()=>{const l=mLeft(),e=$('#mkTime');if(!e){mockStop();return}e.textContent='⏱ '+mmss(l);e.classList.toggle('low',l<300);if(l<=0){book();mockSubmit(true)}};
 tick();mockTick=setInterval(tick,1000);show()}
function mockSubmit(timeUp){mockStop();const cur=TS.cur;if(!cur)return;const res=mockScore(cur);
 const rec={n:cur.n,seed:cur.seed,start:cur.start,end:Date.now(),used:Math.min(cur.dur,(Date.now()-cur.start)/1000),ans:cur.ans.map(a=>({o:a.o,g:a.g,t:Math.round(a.t)})),res,timeUp:!!timeUp};
 TS.mocks.push(rec);if(typeof memFromMock=='function')memFromMock(res,rec.n);TS.cur=null;if(typeof clMock=='function')clMock(rec);
 /* the coach plan */
 TS.plan={from:rec.n,items:res.plan.map(p=>p.c)};res.plan.forEach(p=>{const old=TS.coach[p.c]||{};TS.coach[p.c]={lv:p.way=='discover'?0:1,run:0,done:false,way:p.way,cause:p.cause,from:rec.n,hist:(old.hist||[]).slice(-20),best:old.best||0}});
 tsSave();location.hash='mock-report-'+rec.n}
function mockScore(m){const qs=mockQs(m.seed);const R={r:0,w:0,s:0,gr:0,gw:0,byT:{idea:0,read:0,calc:0,guess:0,skip:0},byC:{},byM:{}};
 qs.forEach((q,i)=>{const a=m.ans[i],c=q.c,C=R.byC[c]=R.byC[c]||{r:0,w:0,s:0,g:0,cause:{}},M=R.byM[c[1]]=R.byM[c[1]]||{r:0,w:0,s:0,n:0};M.n++;
  if(a.o<0){R.s++;C.s++;M.s++;R.byT.skip++;C.cause.skip=(C.cause.skip||0)+1}
  else if(a.o==q.a){R.r++;C.r++;M.r++;if(a.g){R.gr++;C.g++}}
  else{R.w++;C.w++;M.w++;const ty=a.g?'guess':((q.tr[a.o]||{}).ty||'idea');R.byT[ty]++;C.cause[ty]=(C.cause[ty]||0)+1;if(a.g)R.gw++}});
 R.score=3*R.r-R.w;R.plan=[];
 CKEYS.forEach(c=>{const C=R.byC[c];if(!C)return;C.st=(C.w||C.s)?'weak':C.g?'shaky':'strong';
  if(C.st!='strong'){const cs=Object.entries(C.cause).sort((a,b)=>b[1]-a[1]),cause=cs.length?cs[0][0]:'guess';R.plan.push({c,cause,way:wayFor(cause)})}});
 return R}
/* ---------- the report ---------- */
function mockReport(n){const m=TS.mocks.find(x=>x.n==n);if(!m){location.hash='mock';return}const R=m.res,qs=mockQs(m.seed),tot=R.w||1,acc=R.r+R.w?Math.round(100*R.r/(R.r+R.w)):0;
 const lost=R.w,guessNet=3*R.gr-R.gw,modN=MODS.map(x=>x.n).filter(k=>R.byM[k]);
 const plan=R.plan.map(p=>{const I=cinfo(p.c),st=TS.coach[p.c]||{};return`<li><a href="#coach-${p.c}"><span class="pl-w">${WAY[p.way][0]}</span><span><b>${I.title}</b><small>Module ${I.n} · ${CAUSE[p.cause][0]} → ${WAY[p.way][1]}</small></span><span class="pl-s">${st.done?'✅ fixed':'Level '+(st.lv||0)+' / 3'}</span></a></li>`}).join('');
 VW().innerHTML=`<section class="simple tut"><a href="#mock" class="back">← Mock tests</a><h1 class="ptitle">Mock ${m.n} · your report</h1>
 ${typeof clMockLine=='function'?clMockLine(m.n):''}<div class="rp-hero card"><div class="rp-score"><b>${R.score}</b><span>/ 150</span></div><div class="rp-nums"><div><b>${R.r}</b><span>✅ right · +${3*R.r}</span></div><div><b>${R.w}</b><span>❌ wrong · −${R.w}</span></div><div><b>${R.s}</b><span>⏭ skipped · 0</span></div><div><b>${acc}%</b><span>accuracy (of attempted)</span></div><div><b>${mmss(m.used)}</b><span>time used${m.timeUp?' (time ran out)':''}</span></div></div></div>
 <div class="rp-cols"><div class="card"><h3>Why the marks were lost</h3><p class="intro" style="margin:0 0 .6em">Each wrong option in the test was built to catch one kind of mistake, so your choices tell us <b>why</b>, not just <b>that</b>.</p>${['idea','read','calc','guess','skip'].map(k=>`<div class="rp-bar"><span>${CAUSE[k][0]}</span><div class="bar"><i style="width:${(R.w+R.s)?100*R.byT[k]/(R.w+R.s):0}%;background:${CAUSE[k][1]}"></i></div><b>${R.byT[k]}</b></div>`).join('')}
  <p class="rp-note">${R.gr+R.gw?`🤔 You marked <b>${R.gr+R.gw}</b> answers as guesses: ${R.gr} came out right, ${R.gw} wrong. Guessing ${guessNet>=0?'gained':'cost'} you <b>${Math.abs(guessNet)}</b> mark${Math.abs(guessNet)==1?'':'s'}.`:'You did not mark any guesses. Next time, tick “I’m guessing” when you are not sure — your coach learns more.'} Negative marking took away <b>${lost}</b> mark${lost==1?'':'s'}.</p></div>
  <div class="card"><h3>Module by module</h3>${modN.map(k=>{const M=R.byM[k];return`<div class="rp-bar"><span>${k} · ${MODS[k-1].title}</span><div class="bar"><i style="width:${100*M.r/M.n}%"></i></div><b>${M.r}/${M.n}</b></div>`}).join('')}</div></div>
 <div class="card" data-ai ${aiOn()?'':'hidden'}><div class="tabs"><button class="btn" id="rpAI">💌 Ask Asha Ma’am to look at this test</button></div><div id="rpAIo"></div></div>
 <h3 class="sec">Your coach plan · ${R.plan.length} propert${R.plan.length==1?'y':'ies'} to fix</h3>
 ${R.plan.length?`<p class="intro">Work from the top: earlier modules are the building blocks for later ones. For each property the coach picks a <b>different way of teaching</b>, based on the kind of mistake you made, then gives you <b>brand-new</b> questions that climb from easy to test level.</p><ol class="planl">${plan}</ol><a class="btn big" href="#coach">Start my plan →</a>`:`<div class="card">🏆 Nothing to fix — every property was right without guessing. Try the next mock for a new set!</div>`}
 <h3 class="sec">Every property in this test</h3><div class="rp-props">${CKEYS.filter(c=>R.byC[c]).map(c=>{const C=R.byC[c];return`<span class="rp-p ${C.st}" title="${tEsc(cinfo(c).title)}">${C.st=='strong'?'✅':C.st=='shaky'?'🟡':'❌'} ${tEsc(cinfo(c).title)}</span>`}).join('')}</div>
 <h3 class="sec">Check every question</h3><p class="intro">Tap a question to see your answer, the right one, why your option was wrong, and the full working.</p>
 <div class="tabs" id="rvF"><button class="pill on" data-f="all">All 50</button><button class="pill" data-f="w">❌ Wrong (${R.w})</button><button class="pill" data-f="s">⏭ Skipped (${R.s})</button><button class="pill" data-f="g">🤔 Guessed (${R.gr+R.gw})</button></div><div id="rvL"></div>
 <div class="card"><b>For parents and teachers</b><p style="margin:.3em 0 .6em">A plain-text summary you can paste into a message.</p><button class="btn sm alt" id="rpCopy">Copy the report</button><pre class="rp-pre" id="rpPre" hidden></pre></div></section>`;
 const L=$('#rvL'),stOf=i=>{const a=m.ans[i],q=qs[i];return a.o<0?'s':a.o==q.a?'r':'w'};
 const list=f=>{L.innerHTML=qs.map((q,i)=>{const a=m.ans[i],s=stOf(i);if(f=='w'&&s!='w'||f=='s'&&s!='s'||f=='g'&&!(a.o>=0&&a.g))return'';return`<details class="rv rv-${s}" data-i="${i}"><summary><span class="rv-i">${s=='r'?'✅':s=='w'?'❌':'⏭'}</span><b>Q${i+1}</b> <span>${tEsc(cinfo(q.c).title)}</span>${a.g&&a.o>=0?' <small>🤔 guessed</small>':''}<small class="rv-m">${s=='r'?'+3':s=='w'?'−1':'0'}</small></summary><div class="rv-b"></div></details>`}).join('')||'<p>None here.</p>'};
 list('all');$('#rvF').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;$$('#rvF .pill').forEach(x=>x.classList.toggle('on',x==b));list(b.dataset.f)};
 L.addEventListener('toggle',e=>{const d=e.target;if(!d.classList.contains('rv')||!d.open||d.dataset.done)return;d.dataset.done=1;const i=+d.dataset.i,q=qs[i],a=m.ans[i],b=$('.rv-b',d);
  b.innerHTML=qBody(q)+`<div class="mk-opts rv-o">${q.o.map((o,k)=>`<div class="mk-o ${k==q.a?'good':''} ${k==a.o&&k!=q.a?'bad':''}"><span>${optL[k]}</span>${fm(o)}${k==q.a?' <b>✓ correct</b>':''}${k==a.o?' <i>(your answer)</i>':''}</div>`).join('')}</div><details class="fullsol" open><summary>📜 Full working</summary>${solHTML(q)}</details><div class="rv-help"></div><a class="btn sm alt" href="#coach-${q.c}">🎯 Practise this property →</a>`;
  if(a.o>=0&&a.o!=q.a)helpPanel($('.rv-help',b),q,a.o)},true);
 const txt=()=>`Circles · Guided — Mock ${m.n} report (${new Date(m.end).toLocaleDateString()})\nScore: ${R.score}/150  (right ${R.r} × 3 = ${3*R.r}, wrong ${R.w} × −1, skipped ${R.s})\nAccuracy on attempted questions: ${acc}%   Time used: ${mmss(m.used)}\n\nWhy marks were lost: rule not known ${R.byT.idea} · figure misread ${R.byT.read} · calculation slips ${R.byT.calc} · guesses ${R.byT.guess} · skipped ${R.byT.skip}\n\nBy module:\n${modN.map(k=>`  ${k}. ${MODS[k-1].title}: ${R.byM[k].r}/${R.byM[k].n}`).join('\n')}\n\nCoach plan (${R.plan.length}):\n${R.plan.map((p,i)=>`  ${i+1}. ${cinfo(p.c).title} — ${CAUSE[p.cause][0]} → ${WAY[p.way][1]}`).join('\n')||'  nothing to fix'}`;
 $('#rpCopy').onclick=()=>{const t=txt(),pre=$('#rpPre');try{navigator.clipboard.writeText(t).then(()=>toast('Copied!'),()=>{pre.textContent=t;pre.hidden=false})}catch(e){pre.textContent=t;pre.hidden=false}};
 const ai=$('#rpAI');if(ai)ai.onclick=()=>{ai.disabled=true;aiRun($('#rpAIo'),`${RULES}

The student just finished a 150-mark mock test on circles (50 questions, +3 right, −1 wrong, 0 skipped). The website computed these results:
Score ${R.score}/150. Right ${R.r}, wrong ${R.w}, skipped ${R.s}. Accuracy ${acc}%. Time used ${mmss(m.used)} of ${MOCKMIN} minutes.
Wrong answers by cause: did not know the rule ${R.byT.idea}, read the figure wrongly ${R.byT.read}, calculation slips ${R.byT.calc}, guesses ${R.byT.guess}; skipped ${R.byT.skip}.
By module: ${modN.map(k=>`${MODS[k-1].title} ${R.byM[k].r}/${R.byM[k].n}`).join('; ')}.
The coach plan the website made (in this order): ${R.plan.map(p=>`${cinfo(p.c).title} (${WAY[p.way][1]})`).join('; ')||'nothing to fix'}.

Write a short, warm letter to the student (under 150 words): one real strength you can see in these numbers, what the mistakes show in kind words, the 2–3 most important things from the plan to start with (use only items from the plan), and one tip about negative marking or time. Sign it "— Asha Ma'am".`)}}
