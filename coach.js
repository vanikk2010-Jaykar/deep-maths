'use strict';
/* =====================================================================
   🧭 Coach. For each weak property: a DIFFERENT way of teaching (chosen
   from the kind of mistake), then a ladder of brand-new questions:
   Level 0 spot the rule → 1 one step → 2 two steps → 3 test level.
   Two right in a row → up a level. A miss → we walk through that same
   question in small steps, then drop one level. Clearing Level 3 = fixed.
   ===================================================================== */
const cst=c=>TS.coach[c]||(TS.coach[c]={lv:0,run:0,done:false,way:'discover',cause:null,from:0,hist:[],best:0});
const pips=s=>`<span class="pips">${[0,1,2,3].map(l=>`<i class="${s.done||l<s.lv?'on':l==s.lv?'cur':''}"></i>`).join('')}</span>`;
function coachView(sub){mockStop();if(sub)return coachProp(sub);
 const P=TS.plan,items=P?P.items:[],left=items.filter(c=>!cst(c).done),nextC=left[0];
 VW().innerHTML=`<section class="simple tut"><a href="#home" class="back">← Journey</a><h1 class="ptitle">🧭 Coach · fix what went wrong</h1>
 ${P?`<div class="card cp-plan"><div class="cp-h"><div><b>Your plan from Mock ${P.from}</b><small>${items.length-left.length} of ${items.length} fixed</small></div><div class="bar big"><i style="width:${items.length?100*(items.length-left.length)/items.length:100}%"></i></div></div>
  ${items.length?`<ol class="planl">${items.map(c=>{const I=cinfo(c),s=cst(c);return`<li class="${s.done?'dn':''}"><a href="#coach-${c}"><span class="pl-w">${s.done?'✅':WAY[s.way][0]}</span><span><b>${I.title}</b><small>Module ${I.n} · ${s.cause?CAUSE[s.cause][0]+' → ':''}${WAY[s.way][1]}</small></span><span class="pl-s">${pips(s)}${s.done?'fixed':LVN[s.lv]}</span></a></li>`}).join('')}</ol>`:''}
  ${nextC?`<a class="btn big" href="#coach-${nextC}">${items.length==left.length?'Start':'Continue'}: ${cinfo(nextC).title} →</a>`:`<div class="cp-done">🎉 <b>Every property in your plan is fixed.</b> You have solved test-level questions on each one by yourself. Time to check it on a brand-new paper.<br><a class="btn big" href="#mock">Take Mock ${TS.mocks.length+1} →</a></div>`}</div>`
 :`${say('why','How the coach works','Take a <a href="#mock">🎯 mock test</a> first. Your report tells the coach which properties went wrong and <b>why</b> — and the coach teaches each one in a new way, with fresh questions. You can also pick any property below to practise right now.')}`}
 <div class="card" data-ai ${aiOn()?'':'hidden'}><h3>💬 ${TXT.ask}</h3><div data-w="ashaChat"></div></div>
 <p class="ai-off" data-noai ${aiOn()?'hidden':''}>💡 Asha Ma’am’s live help (new explanations, “why is my answer wrong?”, checking your thinking) is not switched on in this copy of the site right now. Everything else on this page works anywhere.</p>
 <h3 class="sec">Practise any property</h3><p class="intro">Fresh questions every time — the numbers and figures change, so you can never just remember the answer.</p>
 ${MODS.map(m=>`<div class="cp-mod"><b>${m.n} · ${m.title}</b><div class="cp-props">${CM[m.n].map((x,i)=>{const c='m'+m.n+'c'+(i+1),s=TS.coach[c];return`<a href="#coach-${c}" class="cp-p ${s&&s.done?'dn':''}">${s?pips(s):''}<span>${x[0]}</span></a>`}).join('')}</div></div>`).join('')}
 <p class="syncst">${syncLabel()}</p></section>`;
 mountAll(VW())}
function coachProp(c){if(!GEN[c]){location.hash='coach';return}const I=cinfo(c),s=cst(c),P=TS.plan,inPlan=P&&P.items.includes(c);
 const nextC=P?P.items.find(k=>k!=c&&!cst(k).done):null;
 VW().innerHTML=`<section class="simple tut cp"><a href="#coach" class="back">← Coach</a><div class="cp-top"><div><small>Module ${I.n} · ${I.mod}</small><h1 class="ptitle">${I.title}</h1></div><div class="cp-lv">${pips(s)}<b>${s.done?'✅ Fixed':'Level '+s.lv+' · '+LVN[s.lv]}</b></div></div>
 <div class="rulebox"><div><span class="rb-k">⭐ The rule</span><p>${I.full}</p><p class="rb-t"><b>Memory trick:</b> ${I.trick}</p></div><div class="rb-b"><button class="btn sm alt" data-tts hidden id="cpSay">🔊 Read aloud</button><a class="btn sm alt" href="#m${I.n}-c${I.i+1}">📺 The lesson</a></div></div>
 <div class="tabs cp-ways" role="tablist">${Object.entries(WAY).map(([k,w])=>`<button class="pill ${s.way==k?'on':''}" data-way="${k}">${w[0]} ${w[1]}</button>`).join('')}</div>
 <div id="cpAW"></div>
 <details class="card cp-new" ${s.hist.length&&s.wayBy!='asha'?'':'open'}><summary><b>${WAY[s.way][0]} A new way to see it · ${WAY[s.way][1]}</b><small>${s.wayBy=='asha'?'🤖 <b>Asha Ma’am chose this way for you:</b> '+tEsc(s.wayWhy||'')+(s.wayFirst?' 👉 First: '+tEsc(s.wayFirst):''):(inPlan&&s.cause?'Your mock: '+CAUSE[s.cause][0]+'. ':'')+WAY[s.way][2]}</small></summary><div id="cpWay"></div></details>
 <div class="card cp-lad"><div class="cp-lh"><b>Fresh questions</b><span class="lvtabs">${LVN.map((n,l)=>`<span class="${s.done||l<s.lv?'on':l==s.lv?'cur':''}">${l} · ${n}</span>`).join('')}</span></div><div id="cpQ"></div></div>
 <div class="card" data-ai ${aiOn()?'':'hidden'}><h3>💬 Ask Asha Ma’am about this property</h3><div data-w="ashaChat" data-c="${c}"></div></div>
 <p class="ai-off" data-noai ${aiOn()?'hidden':''}>💡 Asha Ma’am’s live help is not switched on in this copy of the site right now.</p>
 ${nextC?`<a class="btn alt" href="#coach-${nextC}">Next in my plan: ${cinfo(nextC).title} →</a>`:''}<p class="syncst">${syncLabel()}</p></section>`;
 const sb=$('#cpSay');if(sb){sb.hidden=!AI.tts;sb.onclick=()=>AI.tts&&AI.tts.speak(tPlain(I.full+'. Memory trick: '+I.trick),{rate:.92}).catch(()=>{})}
 $$('.cp-ways [data-way]').forEach(b=>b.onclick=()=>{s.way=b.dataset.way;s.wayBy=null;tsSave();coachProp(c)});if(typeof ashaWayUI=='function')ashaWayUI($('#cpAW'),c);
 wayPanel($('#cpWay'),c,s);ladder($('#cpQ'),c);mountAll(VW())}
/* ---------- the new way of teaching ---------- */
function wayPanel(h,c,s){const I=cinfo(c),prev=[];
 const aiChips=styles=>`<div data-ai ${aiOn()?'':'hidden'}><p class="cp-ask">🤖 <b>Ask Asha Ma’am to explain it a different way:</b></p><div class="tabs">${styles.map(([k,t])=>`<button class="btn sm alt" data-st="${k}">${t}</button>`).join('')}</div><div class="cp-ai"></div></div>`;
 const life=`<div class="cp-life">${I.say?`<p>💡 <b>In one sentence:</b> ${I.say}</p>`:''}${I.life?`<p>🏠 <b>You have seen this:</b> ${I.life}</p>`:''}</div>`;
 const deep=(typeof DEEP!='undefined'&&DEEP[c])?`<a class="deep-cta" href="#deep-${c}"><span>🧠</span><span><b>Understand it fully</b><small>The complete lesson: discover it, why it’s true, the traps, the disguises.</small></span><b class="dc-go">Open →</b></a>`:'';
 if(s.way=='discover')h.innerHTML=`${deep}<div class="cp-step"><span>1</span><div><b>Predict first.</b> Before you touch anything, say out loud what you think the rule is: <i>“${I.ask}”</i></div></div><div class="cp-step"><span>2</span><div><b>Now test it.</b> Move the points below and watch the numbers. Was your guess right?</div></div>${I.key?`<div class="trycard"><div data-w="${I.key}"></div></div>`:''}<div class="cp-step"><span>3</span><div><b>Say the rule in your own words</b>, then check: <i>${I.full}</i></div></div>${life}${aiChips([['object','🏠 With something at home'],['story','📖 As a story'],['mistake','🕵️ Spot Ravi’s mistake'],['steps','🪜 In tiny steps']])}`;
 if(s.way=='figure'){const R=RNG(TS.seedBase*3+c.length*17+(s.hist.length||0)),drills=[];for(let t=0;t<12&&drills.length<3;t++){const q=GEN[c](1+(t%2),RNG(R.int(1,1e6)));if(q.read&&q.fig)q.read.forEach(r=>{if(drills.length<3&&!drills.some(d=>d.r.q==r.q))drills.push({q,r})})}
  h.innerHTML=`${I.spot?`<div class="spotbox">🔎 <b>How to spot it:</b> ${I.spot}</div>`:''}${drills.length?`<p class="cp-ask"><b>Quick figure drills</b> — no calculating, just look:</p><div class="drills">${drills.map((d,k)=>`<div class="drill" data-k="${k}">${fig(d.q.fig,'qfig')}<div><p>${d.r.q}</p><div class="tabs">${RNG(k+7).shuf(d.r.o.map((o,j)=>[o,j])).map(([o,j])=>`<button class="btn sm alt" data-ok="${j==d.r.a?1:0}">${o}</button>`).join('')}</div><p class="dfb"></p></div></div>`).join('')}</div>`:''}${(typeof VIDC!='undefined'&&VIDC.read)?`<a class="btn sm alt" href="#videos">🎥 Watch “How to read a circle figure”</a>`:''}${aiChips([['picture','🔎 What to look for in the figure'],['object','🏠 With something at home'],['mistake','🕵️ Spot Ravi’s mistake']])}`;
  h.onclick=e=>{const b=e.target.closest('[data-ok]');if(!b)return;const d=b.closest('.drill'),f=$('.dfb',d);$$('button',d).forEach(x=>{x.disabled=true;if(x.dataset.ok=='1')x.classList.add('good')});if(b.dataset.ok=='1'){f.innerHTML='✅ Yes!'}else{b.classList.add('bad');f.innerHTML='❌ Look again at the green one — that is what the figure shows.'}}}
 if(s.way=='steps')h.innerHTML=`<div class="cp-step"><span>🪜</span><div>Every question below has a <b>“Help me in small steps”</b> button. Use it on the first question of each level: fill in one number at a time. Then try the next one on your own.</div></div><div class="cp-step"><span>✋</span><div><b>Slip-stoppers:</b> write each step on a new line · say what each number <i>is</i> (radius? half chord?) · check the answer is sensible (an angle in a triangle is less than 180°; a half chord is shorter than the radius).</div></div>${life}${aiChips([['steps','🪜 Explain in tiny steps'],['mistake','🕵️ Spot Ravi’s mistake']])}`;
 h.addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;const d=document.createElement('div');$('.cp-ai',h).prepend(d);aiExplain(d,c,b.dataset.st,prev).then(r=>{if(r&&r.text)prev.push(r.text)})})}
/* ---------- the ladder ---------- */
function ladder(h,c){const s=cst(c);TS.ctr=(TS.ctr||0)+1;const seed=TS.seedBase*7919+TS.ctr*31+CKEYS.indexOf(c)*1009;const L=s.done?3:s.lv,q=genQ(c,L,seed);let answered=false;
 h.innerHTML=`${s.done?`<div class="cp-fixed">✅ <b>Fixed!</b> You solved test-level questions on this property by yourself. Keep practising if you like — every question is new.</div>`:''}<div class="tq">${qBody(q)}</div><div class="mk-opts">${q.o.map((o,k)=>`<button class="mk-o" data-o="${k}"><span>${optL[k]}</span>${fm(o)}</button>`).join('')}</div>
 <div class="tabs">${q.steps.some(x=>x.length>1)?`<button class="btn sm alt" data-x="walk">🪜 Help me in small steps</button>`:''}</div><div class="cp-walk"></div><div class="cp-tk"></div><div class="cp-fb"></div>`;
 const fb=$('.cp-fb',h),walk=$('.cp-walk',h);let walked=false;
 h.onclick=e=>{const b=e.target.closest('[data-o],[data-x]');if(!b)return;
  if(b.dataset.x=='walk'){walked=true;b.remove();stepsWalk(walk,q);return}
  if(b.dataset.x=='next'){ladder(h,c);h.scrollIntoView({behavior:'smooth',block:'start'});return}
  if(answered||b.disabled)return;{const k0=+b.dataset.o;if(k0!=q.a&&typeof thinkOnButtons=='function'&&thinkOnButtons(h,q,k0,$('.cp-tk',h),()=>{walked=true})){miss();return}}answered=true;const k=+b.dataset.o,ok=k==q.a;if(typeof clAns=='function'){clAns('Practice',q,h.dataset.first!=null?+h.dataset.first:k,walked,null);delete h.dataset.first}$$('.mk-o',h).forEach((x,j)=>{x.disabled=true;if(j==q.a)x.classList.add('good');if(j==k&&!ok)x.classList.add('bad')});
  const before=s.lv,wasDone=s.done;s.hist.push({L,ok:ok?1:0,w:walked?1:0,wy:s.way,t:Date.now(),ty:ok?null:((q.tr&&q.tr[k]||{}).ty||'idea')});if(s.hist.length>40)s.hist=s.hist.slice(-40);
  let msg='';
  if(ok){if(!walked)s.run++;const need=L==0?1:2;
   if(!s.done&&s.run>=need){s.run=0;if(s.lv>=3){s.done=true;msg='🏆 <b>Property fixed!</b> Two test-level questions right in a row.'}else{s.lv++;msg=`⬆️ <b>Level up!</b> Now: Level ${s.lv} · ${LVN[s.lv]}.`}}
   else if(!s.done)msg=walked?'Good — now try one on your own (small-steps answers don’t count towards levelling up).':`One more right at this level to move up (${s.run}/${need}).`;
   fb.innerHTML=`<div class="fb ok">${pick(['✅ Correct!','✅ Yes — well done!','✅ Spot on!'])} ${msg}<details class="fullsol"><summary>📜 See the working</summary>${solHTML(q)}</details></div><button class="btn" data-x="next">Next question →</button>`;award(L==3?12:L==2?8:5)}
  else{s.run=0;if(!s.done&&s.lv>0)s.lv--;
   fb.innerHTML=`<div class="fb no">❌ Not this one — that’s how we learn. ${!wasDone&&s.lv<before?`We’ll step down to Level ${s.lv} for a moment.`:''}</div><div class="cp-help"></div><div class="cp-wk2"></div><button class="btn" data-x="next">Next question →</button>`;
   helpPanel($('.cp-help',fb),q,k);{const H=s.hist,two=H.length>1&&!H[H.length-1].ok&&!H[H.length-2].ok;if(two&&typeof memFromMiss=='function')memFromMiss(c,L,(q.tr&&q.tr[k]||{}).ty||'idea','coach');if(two&&aiOn()&&typeof ashaChooseWay=='function'){const d=document.createElement('div');d.className='ag-2miss';d.innerHTML='<p>Two misses in a row — the way we are teaching this may not suit you. <button class="btn sm">🤖 Let Asha Ma’am pick a better way</button></p><div></div>';$('.cp-help',fb).before(d);$('button',d).onclick=e=>{e.target.disabled=true;ashaChooseWay($('div',d),c,'')}}}if(q.steps.some(x=>x.length>1)&&!walked){const w=$('.cp-wk2',fb);w.innerHTML='<p class="cp-ask">Let’s walk through <b>this same question</b> together:</p><div></div>';stepsWalk($('div',w),q)}else $('.cp-wk2',fb).innerHTML=solHTML(q);miss()}
  s.best=Math.max(s.best||0,s.lv+(s.done?1:0));tsSave();
  const t=$('.cp-lv');if(t)t.innerHTML=`${pips(s)}<b>${s.done?'✅ Fixed':'Level '+s.lv+' · '+LVN[s.lv]}</b>`;$$('.lvtabs span').forEach((x,l)=>{x.className=s.done||l<s.lv?'on':l==s.lv?'cur':''})}}
document.addEventListener('tsload',()=>{const h=(location.hash||'').slice(1);if(/^(mock|coach)/.test(h)&&!/^mock-run/.test(h))window.dispatchEvent(new HashChangeEvent('hashchange'))});
