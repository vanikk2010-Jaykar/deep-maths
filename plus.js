'use strict';
/* =====================================================================
   New in this version
   1. Language: Asha Ma'am explains in the child's home language (off unless ASHA_CONFIG.languages is true)
   2. Smart search: BM25 finds 15 notes, Claude re-ranks the best ones
   3. Talk mode: speak to Asha Ma’am, she answers aloud, then listens again
   4. What works: success of each teaching way, used when Asha Ma’am chooses
   5. Find my mistakes: a two-tier (answer + confidence) diagnostic
   6. Today's 5: spaced revision of what is due
   7. My report: one page for the child, parent or teacher
   8. Check my working: photo of handwritten working → first wrong step
   9. Common mistakes: the misconception bank as browsable pages
   ===================================================================== */
const PG=(title,sub,body,cls)=>`<section class="npg ${cls||''}"><header class="ph"><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</header>${body}</section>`;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- 1 · language ---------- */
const LANGS={en:{n:'English',s:'Latin'},hi:{n:'Hindi',s:'Devanagari'},te:{n:'Telugu',s:'Telugu'},ta:{n:'Tamil',s:'Tamil'},kn:{n:'Kannada',s:'Kannada'},ml:{n:'Malayalam',s:'Malayalam'},mr:{n:'Marathi',s:'Devanagari'},bn:{n:'Bengali',s:'Bengali'},gu:{n:'Gujarati',s:'Gujarati'},pa:{n:'Punjabi',s:'Gurmukhi'},or:{n:'Odia',s:'Odia'},ur:{n:'Urdu',s:'Urdu'}};
const LANG_ON=()=>!!(window.ASHA_CONFIG&&ASHA_CONFIG.languages===true);
function langWrap(input,opt){if(!LANG_ON())return input;const L=LANGS[TS.lang];if(!L||TS.lang=='en')return input;
 const note=`\n\n[LANGUAGE: Write your reply in simple, everyday ${L.n} (${L.s} script), the way a kind teacher talks to a 12-year-old. Keep maths words (radius, diameter, chord, tangent, arc, angle, sector, segment, cyclic, perpendicular…), all numbers, letters and symbols in English.${opt&&opt.json?' Keep the JSON keys in English; write only the values in '+L.n+'.':''}]`;
 if(typeof input=='string')return input+note;
 if(Array.isArray(input)){const a=input.map(m=>Object.assign({},m));const m=a.find(x=>typeof x.content=='string');if(m)m.content+=note;return a}
 return input}

/* ---------- 2 · smart search: re-rank the BM25 shortlist with Claude ---------- */
const RRK={cache:{}};
async function kbRerank(query,list,k){const key=query.toLowerCase().trim()+'|'+k;if(RRK.cache[key])return RRK.cache[key];
 const p=`A Grade 7 student asked: """${query.slice(0,300)}"""
Below are ${list.length} passages from the course notes, found by keyword search. Pick the ${k} passages that would best help a teacher answer THIS question (the right rule, the right misconception, the right worked example). Prefer passages about the exact idea asked; drop ones that only share a word.
${list.map((d,i)=>`[${i}] (${KIND[d.kind][1]}) ${d.title}: ${d.text.slice(0,170).replace(/\s+/g,' ')}`).join('\n')}
Reply with only JSON: {"best":[index, index, …]} — at most ${k} numbers, best first.`;
 const r=await Promise.race([AI.s.json(p,{modelTier:'default',cache:true}),sleep(9000).then(()=>null)]);
 const ix=r&&Array.isArray(r.best)?r.best.map(Number).filter(i=>Number.isInteger(i)&&i>=0&&i<list.length):[];
 if(!ix.length)return null;const out=[...new Set(ix)].slice(0,k).map(i=>list[i]);RRK.cache[key]=out;return out}
async function kbSearchSmart(query,k,opt,ui){const wide=kbSearch(query,15,opt);if(!aiOn()||!AI.s||wide.length<=k)return wide.slice(0,k);
 try{const r=await kbRerank(query,wide,k);if(r){if(ui&&ui.step)ui.step('✨ Re-ranked '+wide.length+' keyword matches');return r}}catch(e){}
 return wide.slice(0,k)}
WG.kbFind=h=>{h.innerHTML=`<div class="kb-in"><input type="search" placeholder="e.g. tangent radius 90, cyclic quadrilateral, equal chords" aria-label="Search the notes"><button class="btn sm">Search</button></div>
 <label class="kb-smart" data-ai ${aiOn()?'':'hidden'}><input type="checkbox" checked> Smart sort: Claude re-ranks the keyword results</label><div class="kb-out"></div>`;
 const inp=$('input[type=search]',h),out=$('.kb-out',h),sm=$('.kb-smart input',h);
 const row=(d,i)=>`<div class="kb-r"><div class="kb-h"><span class="kb-n">${i+1}</span>${KIND[d.kind][0]} <b>${tEsc(d.title)}</b> <small>${tEsc(d.where)}</small>${d.link?` <a href="${d.link}">Open</a>`:''}</div><p>${tEsc(d.text.slice(0,240))}${d.text.length>240?'…':''}</p></div>`;
 const go=async()=>{const q=inp.value.trim();if(!q){out.innerHTML='';return}const base=kbSearch(q,8);
  out.innerHTML=base.length?base.map(row).join(''):'<p class="ai-note">Nothing found. Try other words.</p>';
  if(base.length&&sm&&sm.checked&&aiOn()){out.insertAdjacentHTML('afterbegin','<p class="kb-st">✨ Re-ranking…</p>');
   const r=await kbSearchSmart(q,6,{});const st=$('.kb-st',out);if(st)st.remove();
   if(r&&r.length)out.innerHTML=`<p class="kb-st">✨ Smart order. <button class="linkb" type="button">Show keyword order</button></p>`+r.map(row).join('');
   const b=$('.linkb',out);if(b)b.onclick=()=>{out.innerHTML=base.map(row).join('')}}};
 $('button',h).onclick=go;inp.onkeydown=e=>{if(e.key=='Enter')go()}};

/* ---------- 3 · talk mode ---------- */
function talkMode(h,ta,send){const tabs=$('.tabs',h);if(!tabs)return;
 const wrap=document.createElement('span');wrap.className='talk';wrap.hidden=true;
 wrap.innerHTML=`<button type="button" class="btn sm talk-b">🎙️ Talk with Asha Ma’am</button><button type="button" class="btn sm alt talk-x" hidden>End talk</button>`;
 tabs.insertBefore(wrap,tabs.firstChild);const b=$('.talk-b',wrap),x=$('.talk-x',wrap);let on=false,st='off';
 const set=s=>{st=s;b.classList.toggle('live',s=='listening');b.textContent={off:'🎙️ Talk with Asha Ma’am',listening:'■ I’m done, send it',thinking:'… Asha Ma’am is thinking',speaking:'🔊 Asha Ma’am is speaking (tap to stop)',idle:'🎙️ Tap to speak'}[s];x.hidden=s=='off'};
 const listen=()=>{if(!on)return;micWire();MIC.ta=ta;MIC.btn=null;MIC.base='';ta.value='';set('listening');
  MIC.after=state=>{if(!on||st!='listening'||state=='listening')return;const t=ta.value.trim();if(t){set('thinking');send(t)}else set('idle')};
  AI.dict.start().catch(e=>{set('idle');if(e&&e.code=='not_granted')toast('Microphone is not allowed here')})};
 const speak=async t=>{set('speaking');const txt=tPlain(t).slice(0,1990),t0=Date.now();
  try{await AI.tts.speak(txt,{rate:.92})}catch(e){}
  const est=Math.min(60000,txt.split(/\s+/).length*400);if(Date.now()-t0<1000)await sleep(est);if(on&&st=='speaking')listen()};
 b.onclick=()=>{if(!on){on=true;listen();return}
  if(st=='listening'){AI.dict.stop().catch(()=>{});return}
  if(st=='speaking'){try{AI.tts.stop&&AI.tts.stop()}catch(e){}listen();return}
  if(st=='idle')listen()};
 x.onclick=()=>{on=false;MIC.after=null;try{AI.dict.stop()}catch(e){}try{AI.tts.stop&&AI.tts.stop()}catch(e){}set('off')};
 h._afterReply=r=>{if(!on)return;if(r&&r.text)speak(r.text);else set('idle')};
 let n=0;const chk=()=>{if(AI.dict&&AI.tts&&aiOn()){wrap.hidden=false;return}if(++n<12)setTimeout(chk,600)};chk()}

/* ---------- 4 · what works: success while each teaching way was in use ---------- */
function wayStats(c){const S={discover:[0,0],figure:[0,0],steps:[0,0]};
 Object.entries(TS.coach||{}).forEach(([k,s])=>{if(c&&k!=c)return;(s.hist||[]).forEach(x=>{if(x.wy&&S[x.wy]){S[x.wy][1]++;if(x.ok)S[x.wy][0]++}})});return S}
function wayStatsText(c){const all=wayStats(),one=wayStats(c),f=S=>Object.entries(S).filter(([,v])=>v[1]).map(([w,v])=>`${w} ${v[0]}/${v[1]} right`).join(', ');
 const a=f(all),o=f(one);if(!a)return'';
 return`What has worked for this student so far (answers given while each way was in use): all properties: ${a}.${o?' This property: '+o+'.':''} Prefer a way with a clearly higher success rate, unless the evidence is under 4 answers.`}

/* ---------- 5 · find my mistakes (two-tier diagnostic) ---------- */
const PRE=[['A1','If you draw the arms of an angle longer, the angle becomes bigger.',0],
 ['A2','The little curved mark on an angle is only a label. The angle is made by the two straight lines.',1],
 ['A6','Two rays from the same point make only one angle.',0],
 ['A12','If an angle looks like 90° in the picture, it is 90°.',0],
 ['T4','O is the centre and OA, OB are radii. In triangle OAB, the angles at A and B are equal.',1],
 ['T9','In a² + b² = c², c can be whichever side you need to find.',0],
 ['C1-4','A diameter is not a chord.',0],
 ['C1-6','A circle has many radii, and all of them are the same length.',1],
 ['C1-12','If you double the radius, the area of the circle doubles.',0],
 ['C1-13','The perimeter of a semicircle is just πr.',0],
 ['C1-9','A sector has its corner at the centre. A segment is cut off by a chord.',1],
 ['C2-1','The angle at the centre is made by the two radii and the curved arc together.',0],
 ['C2-4','The angle at the centre is double the angle at any point, even a point inside the circle.',0],
 ['C2-6','An angle on the circle that stands on a diameter is always 90°.',1],
 ['C2-7','Two angles on opposite sides of a chord are always equal.',0],
 ['C3-1','Any line from the centre cuts a chord into two equal halves.',0],
 ['C3-5','A longer chord is farther from the centre.',0],
 ['C3-9','A tangent makes 90° with the radius at the point where it touches.',1],
 ['Q7','Opposite angles of a cyclic quadrilateral are equal.',0],
 ['Q2','A square is a special kind of rectangle.',1]];
const MISBY={};MISC.forEach(m=>MISBY[m.id]=m);
Object.assign(TXT,{preEg:'“Longer arms make a bigger angle.”',misPh:'Filter, e.g. tangent, radius, 180'});
function preView(sub){const P=TS.pre;
 if(sub!='run'&&P&&P.done)return preResult();
 if(sub!='run'){VW().innerHTML=PG('Find my hidden mistakes','20 short statements. For each one, say whether it is true or false, and how sure you are. There is no score and no time limit.',
  `<div class="pre-intro"><div class="pre-how"><div><b>Why “how sure”?</b><p>A wrong answer you were sure about is a <i>belief</i>, and it needs a new way of teaching. A wrong answer you were unsure about is just a gap. Asha Ma’am teaches the two differently.</p></div>
   <div class="pre-eg" aria-hidden="true"><span class="pre-s">${TXT.preEg}</span><span class="pre-b"><i>True</i><i class="on">False</i></span><span class="pre-b"><i class="on">I’m sure</i><i>I’m guessing</i></span></div></div>
   <button class="btn big" id="preGo">Start: 20 statements, about 8 minutes</button></div>`);
  $('#preGo').onclick=()=>{TS.pre={ans:{},i:0,t:Date.now()};tsSave();location.hash='pretest-run'};return}
 if(!P||P.done){TS.pre={ans:{},i:0,t:Date.now()};tsSave()}
 const Q=TS.pre;const i=Math.min(Q.i||0,PRE.length-1),it=PRE[i];
 VW().innerHTML=PG('Find my hidden mistakes',`Statement ${i+1} of ${PRE.length}`,`<div class="pre-bar"><i style="width:${100*i/PRE.length}%"></i></div>
  <div class="pre-card"><p class="pre-st">${tEsc(it[1])}</p>
   <div class="pre-q"><span>Is this true?</span><div class="pre-ch" data-g="v"><button data-v="1">True</button><button data-v="0">False</button></div></div>
   <div class="pre-q"><span>How sure are you?</span><div class="pre-ch" data-g="s"><button data-v="1">I’m sure</button><button data-v="0">I’m guessing</button></div></div>
   <div class="pre-nav">${i?'<button class="btn alt" data-nav="-1">Back</button>':''}<button class="btn" data-nav="1" disabled>${i==PRE.length-1?'See what we found':'Next statement'}</button></div></div>`);
 const a=Q.ans[it[0]]||{},nx=$('[data-nav="1"]',VW());
 const paint=()=>{$$('.pre-ch',VW()).forEach(g=>$$('button',g).forEach(b=>b.classList.toggle('on',a[g.dataset.g]===+b.dataset.v)));nx.disabled=!(a.v!==undefined&&a.s!==undefined)};paint();
 VW().onclick=e=>{const b=e.target.closest('.pre-ch button');if(b){a[b.closest('.pre-ch').dataset.g]=+b.dataset.v;Q.ans[it[0]]=a;tsSave();paint();return}
  const n=e.target.closest('[data-nav]');if(!n||n.disabled)return;const d=+n.dataset.nav;
  if(d>0&&i==PRE.length-1){VW().onclick=null;preFinish();return}Q.i=i+d;tsSave();preView('run')}}
function preFinish(){const Q=TS.pre;Q.done=Date.now();let bel=0,gap=0;
 PRE.forEach(([id,,tv])=>{const a=Q.ans[id];if(!a)return;const ok=a.v===tv;a.ok=ok?1:0;if(ok)return;const m=MISBY[id];
  if(a.s)bel++;else gap++;memAdd({type:'misconception',c:m&&m.c[0]||null,code:id,text:'Pre-test: '+(m?m.title:id),st:a.s?'confirmed':'suspected',src:'pretest'})});
 Q.bel=bel;Q.gap=gap;tsSave();award(20,'pretest');location.hash='pretest'}
function preResult(){const Q=TS.pre,rows=PRE.map(([id,st,tv])=>{const a=Q.ans[id]||{};return{id,st,tv,a,m:MISBY[id]}});
 const bel=rows.filter(r=>r.a.ok===0&&r.a.s),gap=rows.filter(r=>r.a.ok===0&&!r.a.s),lucky=rows.filter(r=>r.a.ok&&!r.a.s),solid=rows.filter(r=>r.a.ok&&r.a.s);
 const card=r=>`<li class="pre-r"><div><b>${tEsc(r.m.title)}</b><p class="pre-said">You said “${r.a.v?'true':'false'}” to: ${tEsc(r.st)}</p><p>${tEsc(r.m.truth)}</p>
   <details><summary>How to fix it</summary><p>${tEsc(r.m.fix)}</p><p class="pre-chk"><b>Quick check:</b> ${tEsc(r.m.check)}</p></details></div>
   <div class="pre-act">${r.m.c[0]?`<a class="btn sm" href="#coach-${r.m.c[0]}">Practise this</a>`:''}<a class="btn sm alt" href="#mistakes-${r.id}">Read more</a></div></li>`;
 const grp=(t,sub,list,cls)=>list.length?`<section class="pre-g ${cls}"><h2>${t} <span>${list.length}</span></h2><p class="intro">${sub}</p><ul class="pre-l">${list.map(card).join('')}</ul></section>`:'';
 VW().innerHTML=PG('What the check found',`Done ${ago(Q.done)}. Asha Ma’am has saved these to her notes, so she will watch for them.`,
  `<div class="pre-sum"><div class="ps ps-b"><b>${bel.length}</b><span>firm beliefs to change</span></div><div class="ps ps-g"><b>${gap.length}</b><span>gaps to fill</span></div><div class="ps ps-l"><b>${lucky.length}</b><span>right, but guessed</span></div><div class="ps ps-s"><b>${solid.length}</b><span>solid</span></div></div>
  ${grp('Firm beliefs to change','You were sure, but the idea is not right. These need a fresh way of teaching.',bel,'bel')}
  ${grp('Gaps to fill','You were not sure, and the answer was not right. A short lesson and practice will close these.',gap,'gap')}
  ${lucky.length?`<section class="pre-g"><h2>Right, but guessed <span>${lucky.length}</span></h2><p class="intro">Worth a second look so the guess becomes knowledge.</p><ul class="pre-mini">${lucky.map(r=>`<li><a href="#mistakes-${r.id}">${tEsc(r.m.title)}</a></li>`).join('')}</ul></section>`:''}
  <div class="pre-next"><a class="btn big" href="#review">Start Today’s 5</a><button class="btn alt" id="preAgain">Take the check again</button></div>`);
 $('#preAgain').onclick=()=>{TS.pre={ans:{},i:0,t:Date.now()};tsSave();location.hash='pretest-run'}}

/* ---------- 6 · Today's 5: spaced revision ---------- */
const GAPS=[0,1,3,7,14,30];
function revInfo(c){const h=(cst(c).hist||[]).filter(x=>x.t);if(!h.length)return null;const last=h[h.length-1].t;let run=0;for(let i=h.length-1;i>=0&&h[i].ok;i--)run++;
 const gap=GAPS[Math.min(run,5)],due=last+gap*DAY;return{last,run,gap,due,n:h.length}}
const noteLabel=n=>n.code&&MISBY[n.code]?`<a href="#mistakes-${n.code}">${tEsc(MISBY[n.code].title)}</a>`:n.c&&GEN[n.c]?`<a href="#coach-${n.c}">${tEsc(cinfo(n.c).title)}</a> <span class="nl-t">${tEsc(n.text.replace(/^Missed level \d questions — /,''))}</span>`:tEsc(n.text);
function dueList(){const now=Date.now(),out=[];const doneToday=TS.rev&&TS.rev.day==dayKey()?TS.rev.items.slice(0,TS.rev.i):[];
 Object.keys(TS.coach||{}).forEach(c=>{if(!GEN[c]||doneToday.includes(c))return;const r=revInfo(c);if(!r)return;if(r.due<=now)out.push({c,why:r.run?`Last right ${ago(r.last)}. Time to check it stuck.`:'You missed this last time.',pr:(now-r.last)/((r.gap||.5)*DAY)+(r.run?0:2)})});
 memActive().filter(n=>n.type=='misconception'&&n.c&&GEN[n.c]&&!['fixed','done'].includes(n.st)).forEach(n=>{if(doneToday.includes(n.c))return;if(out.find(o=>o.c==n.c)){out.find(o=>o.c==n.c).pr+=1;return}const r=revInfo(n.c);if(r&&r.due>now)return;out.push({c:n.c,why:'Asha Ma’am noted: '+n.text,pr:n.st=='confirmed'?3:2})});
 return out.sort((a,b)=>b.pr-a.pr)}
function nextDue(){let best=null;Object.keys(TS.coach||{}).forEach(c=>{const r=revInfo(c);if(r&&r.due>Date.now()&&(!best||r.due<best.due))best={c,due:r.due}});return best}
const dayKey=()=>new Date().toISOString().slice(0,10);
function revView(){const D=TS.rev&&TS.rev.day==dayKey()?TS.rev:null;
 if(D&&D.i<D.items.length)return revRun();if(D&&D.i>=D.items.length)return revDone();
 const due=dueList(),nd=nextDue();
 VW().innerHTML=PG('Today’s 5','Five quick questions on what is due today. Things you get right come back after 1, 3, 7, 14 and 30 days. Things you miss come back tomorrow.',
  due.length?`<ol class="rev-list">${due.slice(0,5).map(d=>{const I=cinfo(d.c);return`<li><b>${I.title}</b><small>Module ${I.n} · ${tEsc(d.why)}</small></li>`}).join('')}</ol>
   ${due.length<5?`<p class="intro">Only ${due.length} due, so ${5-due.length} warm-up question${5-due.length>1?'s':''} will be added.</p>`:''}<button class="btn big" id="revGo">Start Today’s 5</button>`
  :`<div class="empty"><p><b>Nothing is due today.</b> ${nd?`Next up: <b>${cinfo(nd.c).title}</b> on ${new Date(nd.due).toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'short'})}.`:'Today’s 5 fills itself from what you practise in the Coach, the mock test and the mistakes check.'}</p>
   <div class="rowb"><button class="btn" id="revGo">Do 5 warm-up questions anyway</button>${TS.pre&&TS.pre.done?'':'<a class="btn alt" href="#pretest">Find my hidden mistakes</a>'}</div></div>`);
 $('#revGo').onclick=()=>{const pick=due.slice(0,5).map(d=>d.c);const pool=CKEYS.filter(c=>!pick.includes(c));let s=TS.seedBase+Date.now()%9973;
  while(pick.length<5&&pool.length){s=(s*9301+49297)%233280;pick.push(pool.splice(s%pool.length,1)[0])}
  TS.rev={day:dayKey(),items:pick,i:0,res:[],seed:TS.seedBase*7919+Math.floor(Date.now()/DAY)};tsSave();revRun()}}
function revRun(){const R=TS.rev,c=R.items[R.i],s=cst(c),L=Math.min(3,Math.max(1,s.lv||1));let q;try{q=genQ(c,L,R.seed+R.i*101)}catch(e){R.i++;tsSave();return revView()}
 VW().innerHTML=PG('Today’s 5',`Question ${R.i+1} of ${R.items.length} · ${cinfo(c).title}`,`<div class="rev-dots">${R.items.map((x,i)=>`<i class="${i<R.i?(R.res[i]?'ok':'no'):i==R.i?'cur':''}"></i>`).join('')}</div>
  <div class="tq rev-q">${qBody(q)}<div class="mk-opts">${q.o.map((o,j)=>`<button class="mk-o" data-o="${j}"><span>${optL[j]}</span>${fm(o)}</button>`).join('')}</div><div class="rev-tk"></div><div class="rev-fb"></div></div>`);
 const box=$('.rev-q',VW());box.onclick=e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled||box.dataset.done)return;{const j0=+b.dataset.o;if(j0!=q.a&&typeof thinkOnButtons=='function'&&thinkOnButtons(box,q,j0,$('.rev-tk',box)))return}box.dataset.done=1;const j=+b.dataset.o,ok=j==q.a,tr=q.tr&&q.tr[j],helped=box.dataset.tk?1:0;if(typeof clAns=='function')clAns('Revision',q,box.dataset.first!=null?+box.dataset.first:j,helped,null);
  $$('.mk-o',box).forEach((x,i)=>{x.disabled=true;if(i==q.a)x.classList.add('good');if(i==j&&!ok)x.classList.add('bad')});
  s.hist.push({L,ok:ok?1:0,w:helped,wy:(s.cause||s.wayBy)?s.way:undefined,t:Date.now(),by:'review',ty:ok?null:((tr||{}).ty||'idea')});if(s.hist.length>40)s.hist=s.hist.slice(-40);
  R.res[R.i]=ok?1:0;R.i++;tsSave();if(ok)award(L==3?8:5);else{miss();memFromMiss(c,L,(tr||{}).ty||'idea','review')}
  $('.rev-fb',box).innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?(g=>'Correct. This comes back in '+(g==1?'1 day':g+' days')+'.')(GAPS[Math.min(revInfo(c).run,5)]):'Not this one. It comes back tomorrow.'}${!ok&&tr&&tr.why?`<p>${fm(tr.why)}</p>`:''}<details class="fullsol" ${ok?'':'open'}><summary>See the working</summary>${solHTML(q)}</details></div>
   <button class="btn" id="revNext">${R.i<R.items.length?'Next question':'See today’s result'}</button>`;$('#revNext').onclick=()=>R.i<R.items.length?revRun():revDone()}}
function revDone(){const R=TS.rev,n=R.res.filter(Boolean).length;
 VW().innerHTML=PG('Today’s 5 is done',`${n} of ${R.items.length} right. Come back tomorrow for the next five.`,`<ul class="rev-out">${R.items.map((c,i)=>{const r=revInfo(c);return`<li class="${R.res[i]?'ok':'no'}"><b>${R.res[i]?'✓':'✗'} ${cinfo(c).title}</b><small>Comes back ${r?new Date(r.due).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'}):'soon'}</small>${R.res[i]?'':`<a class="btn sm alt" href="#coach-${c}">Practise now</a>`}</li>`}).join('')}</ul>
  <div class="rowb"><a class="btn" href="#home">Back to Today</a><a class="btn alt" href="#report">See my report</a></div>`)}

/* ---------- 7 · my report ---------- */
function statsWeek(){let n=0,r=0,props=new Set();const since=Date.now()-7*DAY;Object.entries(TS.coach||{}).forEach(([c,s])=>(s.hist||[]).forEach(x=>{if(x.t>=since){n++;if(x.ok)r++;props.add(c)}}));return{n,r,props:props.size}}
/* How the child thinks: every wrong option was written to catch one kind of
   mistake, so the wrong answers themselves tell us where the thinking slips.
   Only what was measured is shown; nothing is guessed. */
const THK=[['idea','The idea','Knowing the rule and why it is true','A rule is misunderstood. Rediscover it by hand in the lesson, then try Coach.'],
 ['read','Reading the question','Seeing what is given and what is asked, in the words and the figure','Things in the figure or the words are missed. Use S·C·A·N·C before each question.'],
 ['calc','Working it out','Doing the steps without slips','The idea is right but a step slips. Write one step per line and check backwards.']];
function thinkCounts(M){const n={idea:0,read:0,calc:0};
 Object.values(TS.coach||{}).forEach(c=>(c.hist||[]).forEach(h=>{if(!h.ok&&n[h.ty]!=null)n[h.ty]++}));
 (M||[]).forEach(m=>{const b=m.res&&m.res.byT;if(b)for(const k in n)n[k]+=b[k]||0});return n}
function thinkBox(M){const n=thinkCounts(M),tot=n.idea+n.read+n.calc;
 if(tot<5)return`<section class="rp-s rp-think"><h2>How I think</h2><p class="intro">After a little more Coach practice or one mock test, this shows where mistakes come from: the idea, reading the figure, or working it out.</p></section>`;
 const top=THK.slice().sort((a,b)=>n[b[0]]-n[a[0]])[0];
 return`<section class="rp-s rp-think"><h2>How I think</h2><p class="intro">From ${tot} wrong answers. Each wrong option was written to catch one kind of mistake.</p>
  <ul class="thk">${THK.map(([k,t,d])=>{const p=Math.round(100*n[k]/tot);return`<li${k==top[0]?' class="top"':''}><span><b>${t}</b><small>${d}</small></span><span class="bar sm"><i style="width:${p}%"></i></span><em>${n[k]} <small>(${p}%)</small></em></li>`}).join('')}</ul>
  <p class="thk-next"><b>Most mistakes: ${top[1].toLowerCase()}.</b> ${top[3]}</p></section>`}
function reportView(){const W=statsWeek(),M=TS.mocks||[],mis=MEM().filter(x=>!x.arch&&x.type=='misconception'),open=mis.filter(x=>!['fixed','done'].includes(x.st)),fixed=mis.filter(x=>x.st=='fixed');
 const P=TS.plan,left=P?P.items.filter(c=>!cst(c).done):[],ws=wayStats();
 const wayRows=Object.entries(ws).filter(([,v])=>v[1]).map(([w,v])=>`<tr><td>${WAY[w][0]} ${WAY[w][1]}</td><td>${v[0]} of ${v[1]}</td><td><span class="bar sm"><i style="width:${100*v[0]/v[1]}%"></i></span></td></tr>`).join('');
 VW().innerHTML=PG('My report',`For ${new Date().toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})}. Share it with a parent or teacher.`,`${typeof clStatus=='function'?clStatus():''}<p class="rp-local"><b>For parents:</b> progress is saved in this browser on this device only. If your child uses another phone, computer or browser, the report there starts empty. Clearing the browser’s data also clears it.</p>`+
 `<div class="rp-top"><div class="rp-k"><b>${W.n}</b><span>questions this week</span></div><div class="rp-k"><b>${W.n?Math.round(100*W.r/W.n)+'%':'–'}</b><span>right this week</span></div><div class="rp-k"><b>${M.length?M[M.length-1].res.score+'<small>/150</small>':'–'}</b><span>last mock score</span></div><div class="rp-k"><b>${ST.xp}</b><span>XP · streak ${ST.streak}</span></div></div>
 ${thinkBox(M)}
 <div class="rp-grid">
  <section class="rp-s"><h2>Mock tests</h2>${M.length?`<ol class="rp-mock">${M.slice(-6).map(m=>`<li><span>Mock ${m.n}</span><span class="bar sm"><i style="width:${Math.max(0,100*m.res.score/150)}%"></i></span><b>${m.res.score}</b><small>${m.res.r} right · ${m.res.w} wrong · ${m.res.s} skipped</small></li>`).join('')}</ol>`:'<p class="intro">No mock test yet. <a href="#mock">Take the first one</a>.</p>'}</section>
  <section class="rp-s"><h2>Coach plan</h2>${P?`<p>${P.items.length-left.length} of ${P.items.length} properties fixed.</p>${left.length?`<ul class="rp-l">${left.slice(0,6).map(c=>`<li><a href="#coach-${c}">${cinfo(c).title}</a> <small>${LVN[cst(c).lv]}</small></li>`).join('')}</ul>`:''}`:'<p class="intro">The coach plan starts after the first mock test.</p>'}</section>
  <section class="rp-s"><h2>Misconceptions Asha Ma’am is watching</h2>${open.length?`<ul class="rp-l">${open.slice(0,8).map(n=>`<li>${noteLabel(n)} <small>${n.st}</small></li>`).join('')}</ul>`:'<p class="intro">None open.</p>'}<p class="rp-f">${fixed.length} fixed so far.</p></section>
  <section class="rp-s"><h2>Which way of teaching works</h2>${wayRows?`<table class="rp-t"><tbody>${wayRows}</tbody></table><p class="intro">Answers given while each way was in use. Asha Ma’am uses this when she picks a way.</p>`:'<p class="intro">Shows up after some Coach practice.</p>'}</section>
 </div>
 <section class="rp-s rp-ai" data-ai ${aiOn()?'':'hidden'}><h2>A note for parents</h2><p class="intro">Asha Ma’am writes a short, plain summary of this report${LANG_ON()&&TS.lang&&TS.lang!='en'?' in '+LANGS[TS.lang].n:''}.</p><button class="btn" id="rpAsk">Write the note</button><div id="rpOut"></div></section>
 <div class="rowb noprint"><button class="btn alt" id="rpPrint">Copy report as text</button></div>`,'rp');
 $('#rpPrint').onclick=()=>{const t=$$('.rp-top .rp-k,.rp-s',VW()).map(e=>e.innerText.replace(/\n{2,}/g,'\n').trim()).join('\n\n');navigator.clipboard.writeText('My report — '+TXT.name+'\n\n'+t).then(()=>toast('Report copied. Paste it into a message or document.'),()=>toast('Copying is not allowed here'))};
 const ask=$('#rpAsk');if(ask)ask.onclick=()=>{ask.disabled=true;const data={week:W,mocks:M.slice(-4).map(m=>({n:m.n,score:m.res.score,of:150,right:m.res.r,wrong:m.res.w,skipped:m.res.s})),plan:P?{fixed:P.items.length-left.length,total:P.items.length,still:left.slice(0,5).map(c=>cinfo(c).title)}:null,watching:open.slice(0,6).map(n=>n.code&&MISBY[n.code]?MISBY[n.code].title:n.text),fixed:fixed.length,ways:ws,pretest:TS.pre&&TS.pre.done?{firm_beliefs:TS.pre.bel,gaps:TS.pre.gap}:null,mistakes_come_from:thinkCounts(M)};
  aiRun($('#rpOut'),`${RULES}\n\nWrite a short note (about 120 words) to the PARENT of this Grade 7 student about their progress in the ${TXT.name} chapter. Plain words, warm and honest, no jargon, no percentages they cannot picture. Say: what is going well, the 1–2 ideas still being worked on (in everyday words), and one small thing the parent can do at home this week (e.g. ask the child to explain one rule with a bangle or a clock). Do not invent anything that is not in the data.\n\nDATA: ${JSON.stringify(data)}`,{cache:false}).then(()=>ask.disabled=false)}}

/* ---------- 8 · check my working ---------- */
function checkView(){VW().innerHTML=PG('Check my working','Take a photo of your handwritten working. Asha Ma’am reads it line by line and finds the first step that went wrong, so you can fix it yourself.',
 `<div class="ck-wrap"><div class="chat-in ck-in"><label class="ck-l">The question (optional, if it is not in the photo)<textarea id="ckQ" rows="2" placeholder="e.g. Find ∠ACB if ∠AOB = 110°"></textarea></label>
  <label class="ck-l">Or type your working<textarea id="ckW" rows="4" placeholder="Step 1: …&#10;Step 2: …"></textarea></label>
  <div class="tabs ck-tabs"></div><button class="btn big" id="ckGo" data-ai ${aiOn()?'':'hidden'}>Check my working</button></div>
  <ol class="ck-how"><li>Write your working neatly, one step per line.</li><li>Take a photo, or paste a screenshot.</li><li>Asha Ma’am marks each step ✓ or ✗ and gives a hint for the first wrong one. She does not give away the answer.</li></ol></div>
  <div id="ckOut"></div><p class="ai-off" data-noai ${aiOn()?'hidden':''}>Checking working needs Asha Ma’am, which is not switched on in this copy of the site right now.</p>`);
 const tabs=$('.ck-tabs',VW()),UPC=upControl(tabs);const m=micBtn($('#ckW'));if(m)tabs.appendChild(m);
 $('#ckGo').onclick=async()=>{const q=$('#ckQ').value.trim(),w=$('#ckW').value.trim(),files=UPC.take();if(!files.length&&!w){toast('Add a photo of your working, or type it');return}
  const out=$('#ckOut');out.innerHTML='<p class="ai-note">Reading your working…</p>';let imgs=[],extra='';
  if(files.length){const lim=await upLimits();try{const r=await upPrepare(files,lim?lim.maxCount:0);imgs=lim?r.images:[];if(r.text)extra='\n'+r.text;if(!lim&&r.images.length){out.innerHTML='<p class="ai-note">Reading photos is not switched on in this view. Type your working in the box instead.</p>';return}}catch(e){out.innerHTML=`<p class="ai-note">${tEsc(e.message||'That file could not be read.')}</p>`;return}}
  const p=`${RULES}\n\nThe student wants you to CHECK THEIR WORKING on a ${(TXT.name||"circles").toLowerCase()} question.${q?`\nThe question: """${q.slice(0,800)}"""`:' The question should be in the photo.'}${w?`\nTheir typed working:\n"""${w.slice(0,2500)}"""`:''}${extra}${imgs.length?'\nTheir handwritten working is in the attached picture(s).':''}\n\nRead the working line by line. For each step, say whether it is mathematically right. Find the FIRST wrong step. Do not solve the whole question for them and do not give the final answer. If a step is unreadable, say so.\nReply with only JSON:\n{"question":"the question as you read it (max 30 words)","steps":[{"text":"the step as the student wrote it","ok":true,"note":"max 18 words"}],"first_wrong":0,"hint":"one hint to fix the first wrong step, max 35 words, or empty if all right","praise":"one specific thing done well, max 15 words","misconception":"the bank code (e.g. C2-1, T9) if the mistake matches a common misconception, else empty"}\nUse -1 for first_wrong if every step is right.`;
  await aiRun(out,p,{images:imgs,cache:false,json:(r,o)=>{if(!r||!Array.isArray(r.steps)){o.innerHTML='<p class="ai-note">Asha Ma’am could not read that clearly. Try a sharper photo, or type the working.</p>';return}
   const fw=Number.isInteger(r.first_wrong)?r.first_wrong:-1,mc=r.misconception&&MISBY[String(r.misconception).toUpperCase()];
   o.innerHTML=`${r.question?`<p class="ck-qq"><b>Question:</b> ${tEsc(r.question)}</p>`:''}<ol class="ck-steps">${r.steps.map((s,i)=>`<li class="${i==fw?'bad':s.ok?'ok':'no'}"><span class="ck-m">${s.ok?'✓':'✗'}</span><div><p class="ck-t">${tEsc(s.text||'')}</p>${s.note?`<small>${tEsc(s.note)}</small>`:''}${i==fw?'<b class="ck-first">First wrong step</b>':''}</div></li>`).join('')}</ol>
    ${fw<0?'<div class="fb ok">Every step is right. Well done.</div>':`<div class="fb no"><b>Hint:</b> ${tEsc(r.hint||'')}</div>`}${r.praise?`<p class="ck-pr">👍 ${tEsc(r.praise)}</p>`:''}
    ${mc?`<p class="ck-mc">This looks like a common mistake: <a href="#mistakes-${mc.id}">${tEsc(mc.title)}</a></p>`:''}`;
   if(mc)memAdd({type:'misconception',c:mc.c[0]||null,code:mc.id,text:'Seen in handwritten working: '+mc.title,st:'suspected',src:'check'})}})}}

/* ---------- 9 · common mistakes bank ---------- */
function mistakesView(id){const m=id&&MISBY[id];
 if(m){const seen=MEM().find(n=>!n.arch&&n.code==m.id);
  VW().innerHTML=PG(tEsc(m.title),`${m.sec}${seen?` · Asha Ma’am has noted this for you (${seen.st})`:''}`,`<div class="mi-card">
   <div class="mi-row mi-think"><h3>What students think</h3><p>${tEsc(m.think)}</p></div>
   <div class="mi-row"><h3>Why it feels right</h3><p>${tEsc(m.feels)}</p></div>
   <div class="mi-row mi-true"><h3>What is true</h3><p>${tEsc(m.truth)}</p></div>
   <div class="mi-row"><h3>Quick check</h3><p>${tEsc(m.check.replace(/\s*\(([^()]*)\)\.?\s*$/,''))}</p>${/\(([^()]*)\)\.?\s*$/.test(m.check)?`<details><summary>Show the answer</summary><p>${tEsc(m.check.match(/\(([^()]*)\)\.?\s*$/)[1])}</p></details>`:''}</div>
   <div class="mi-row"><h3>How to fix it</h3><p>${tEsc(m.fix)}</p></div></div>${typeof figsFor=='function'?figsFor(m.id):''}
   <div class="rowb">${m.c.map(c=>`<a class="btn" href="#coach-${c}">Practise: ${cinfo(c).title}</a>`).join('')}<a class="btn alt" href="#mistakes">All common mistakes</a></div>`);return}
 const secs=[...new Set(MISC.map(x=>x.sec))];
 VW().innerHTML=PG('Common mistakes',`${MISC.length} ideas that trip students up, each with why it feels right, what is true, and how to fix it.`,
  `<input class="mi-find" type="search" placeholder="${TXT.misPh}" aria-label="Filter mistakes">
  ${secs.map(s=>`<section class="mi-sec"><h2>${s}</h2><ul class="mi-l">${MISC.filter(x=>x.sec==s).map(x=>`<li data-t="${tEsc((x.title+' '+x.think+' '+x.truth).toLowerCase())}"><a href="#mistakes-${x.id}"><span class="mi-id">${x.id}</span>${tEsc(x.title)}</a></li>`).join('')}</ul></section>`).join('')}`);
 const f=$('.mi-find',VW());f.oninput=()=>{const q=f.value.toLowerCase().trim();$$('.mi-l li',VW()).forEach(li=>li.hidden=q&&!li.dataset.t.includes(q));$$('.mi-sec',VW()).forEach(s=>s.hidden=!$$('li:not([hidden])',s).length)}}

/* ---------- routes ---------- */
function PLUS_ROUTE(h){let m;
 if(typeof CLASS_ROUTE=='function'&&CLASS_ROUTE(h))return true;
 if(typeof FIG_ROUTE=='function'&&FIG_ROUTE(h))return true;
 if(typeof TEACH_ROUTE=='function'&&TEACH_ROUTE(h))return true;
 if(typeof READY_ROUTE=='function'&&READY_ROUTE(h))return true;
 if(typeof HUB_ROUTE=='function'&&HUB_ROUTE(h))return true;
 if(typeof RELATE_ROUTE=='function'&&RELATE_ROUTE(h))return true;
 if(typeof WHICH_ROUTE=='function'&&WHICH_ROUTE(h))return true;
 if(typeof TRIAL_ROUTE=='function'&&TRIAL_ROUTE(h))return true;
 if(h=='welcome'){welcomeView();return true}
 if(typeof ABOUT_ROUTE=='function'&&ABOUT_ROUTE(h))return true;if(typeof OBSERVE_ROUTE=='function'&&OBSERVE_ROUTE(h))return true;
 if((m=h.match(/^four-([0-3])$/))){fourView(+m[1]);return true}
 if(h=='topics'||h=='chapters'){chaptersView();return true}
 if(m=h.match(/^chapter-([a-z0-9]+)$/)){chapterPreview(m[1]);return true}
 if(m=h.match(/^pretest(?:-(run))?$/)){preView(m[1]);return true}
 if(h=='review'){revView();return true}
 if(h=='report'){reportView();return true}
 if(h=='check'){checkView();return true}
 if(m=h.match(/^mistakes(?:-([A-Z]\d+(?:-\d+)?))?$/)){mistakesView(m[1]);return true}
 return false}
