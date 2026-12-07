'use strict';
/* =====================================================================
   🧠 Understand it fully — the lesson engine for every property.
   Same order as the first lesson: puzzle → notice → exact rules + method
   → why → traps → disguises → make the pattern → family → think → check.
   Content lives in DL[key]; figures are fig() specs (computed geometry).
   ===================================================================== */
const DL={},DLS={};
/* a standard large figure: circle 0 centred at (150,118), radius 88 */
const FS=(p,x)=>Object.assign({w:300,h:236,c:[[150,118,88]],p:Object.assign({O:[150,118]},p)},x||{});
const hl=(s,col)=>{const o={};s.split(' ').forEach(t=>o[t]=col);return o};
const HC={o:'#0F9D7A',c:'#7C3AED',r:'#E8553F',b:'#0284C7',y:'#F59E0B'};
function fSteps(h,frames,lastLabel){let k=0;h.innerHTML=`<div class="dk-step"><div class="dk-fig"></div><div class="dk-side"><div class="dk-dots">${frames.map((_,i)=>`<i data-k="${i}"></i>`).join('')}</div><div class="dk-txt"></div><div class="tabs"><button class="btn alt" data-x="p">← Back</button><button class="btn" data-x="n">Next →</button></div></div></div>`;
 const show=()=>{const f=frames[k];smoothSwap($('.dk-fig',h),f.f?fig(f.f,'dkfig'):'');$('.dk-txt',h).innerHTML=f.t;$$('.dk-dots i',h).forEach((d,i)=>d.className=i==k?'on':i<k?'dn':'');$('[data-x="p"]',h).disabled=k==0;$('[data-x="n"]',h).textContent=k==frames.length-1?(lastLabel||'Start again ↺'):'Next →'};
 h.onclick=e=>{const b=e.target.closest('[data-x],[data-k]');if(!b||!h.contains(b))return;if(b.closest('.dk-step')!==$('.dk-step',h))return;if(b.dataset.k!==undefined)k=+b.dataset.k;else if(b.dataset.x=='p')k=Math.max(0,k-1);else k=k==frames.length-1?0:k+1;show()};show()}
const dlOf=h=>DL[h.dataset.c];
WG.dlPuzzle=h=>{const D=dlOf(h),P=D.puzzle;h.innerHTML=`<div class="dk-two"><div>${P.f?fig(P.f,'dkfig'):''}</div><div><p class="dk-big">${P.q}</p><p>You may not know the rule yet — that’s fine. Make a guess:</p><label class="dk-guess">My guess: <input type="text" inputmode="decimal" placeholder="?"> ${P.u||''}</label><p class="dk-note">By the end of this page you won’t need to remember the answer — you’ll be able to <b>work it out</b>.</p></div></div>`;
 $('input',h).oninput=e=>{DLS[h.dataset.c]=e.target.value}};
WG.dlNotice=h=>{const D=dlOf(h),N=D.notice,I=cinfo(h.dataset.c);let done=false;const o=RNG(7).shuf(N.o);
 h.innerHTML=`${I.key?`<div class="trycard"><div data-w="${I.key}"></div></div>`:''}<div class="dk-ask"><p class="dk-q"><b>${N.q}</b></p><div class="tabs">${o.map(([t,ok])=>`<button class="btn sm alt" data-ok="${ok?1:0}">${t}</button>`).join('')}</div><p class="dk-fb"></p></div>`;
 $('.dk-ask',h).onclick=e=>{const b=e.target.closest('[data-ok]');if(!b||done)return;const f=$('.dk-fb',h);if(b.dataset.ok=='1'){done=true;$$('[data-ok]',h).forEach(x=>x.disabled=true);b.classList.add('good');f.innerHTML=`🎉 <b>You found it yourself.</b><br>${N.found}<br>👇 Now read the <b>exact rules</b> in the next section.`}else{b.classList.add('bad');f.innerHTML=N.hint||'Look at the numbers again — does that hold every time you move a point?'}};mountAll(h)};
WG.dlRules=h=>{const D=dlOf(h),R=D.rules;
 h.innerHTML=`<div class="dk-rules">${R.cards.map(([t,x])=>`<div class="dk-r"><b>${t}</b><p>${x}</p></div>`).join('')}${R.warn?`<p class="dk-warnbox">⚠️ ${R.warn}</p>`:''}</div>
 <h3 class="dk-h3">🪜 ${R.mt||'How to use it — every time'}</h3><ol class="dk-method">${R.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
 ${R.frames?`<p class="dk-q"><b>Watch the steps on an example:</b></p><div class="dk-ex"></div>`:''}
 ${R.table?`<table class="dk-tab dk-sum"><thead><tr>${R.table[0].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${R.table.slice(1).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''}
 <div class="dk-one">🧠 <b>Say it:</b> “${R.say}”${R.check?`<br>✔️ <b>Quick check:</b> ${R.check}`:''}${R.back?`<br>↔️ <b>The other way round:</b> ${R.back}`:''}</div>`;
 if(R.frames)fSteps($('.dk-ex',h),R.frames)};
WG.dlWhy=h=>{const D=dlOf(h),c=h.dataset.c;fSteps(h,D.why);h.insertAdjacentHTML('beforeend',`<div class="dk-back"><button class="btn sm" data-x="pz">🧩 Back to the puzzle</button><p class="dk-fb"></p></div>`);
 $('[data-x="pz"]',h).onclick=e=>{e.stopPropagation();const P=D.puzzle,g=DLS[c];$('.dk-back .dk-fb',h).innerHTML=`${P.a}${g?` Your guess was ${tEsc(g)}${P.u||''}. ${(typeof P.ans=='string'?g.trim().toLowerCase().includes(P.ans):parseFloat(g)==P.ans)?'🎉 Right — and now you know <b>why</b>.':'Now you never need to guess.'}`:''}`}};
WG.dlTraps=h=>{const D=dlOf(h);h.innerHTML=D.traps.map(t=>`<div class="dk-trap ${t.rare?'rare':''}"><h4>${t.rare?'⚠️':'❌'} ${t.t}${t.rare?' <small>(rarely taught)</small>':''}</h4>${t.f?`<div class="dk-two"><div>${fig(t.f,'dkfig')}</div><div><p>${t.x}</p></div></div>`:`<p>${t.x}</p>`}</div>`).join('')};
const DLCH={ok:'✅ The rule works directly',make:'🔧 Draw a line first',no:'❌ Not this rule'};
WG.dlDisguise=h=>{const D=dlOf(h),ch=D.disCh||DLCH;let score=0,done=0;
 h.innerHTML=`<div class="dk-tiles">${D.dis.map((d,i)=>`<div class="dk-tile" data-i="${i}">${fig(d.f,'dkfig')}<p><b>${i+1}.</b> ${d.q}</p><div class="dk-ch">${Object.entries(ch).map(([k,t])=>`<button class="btn sm alt" data-c="${k}">${t}</button>`).join('')}</div><p class="dk-fb"></p></div>`).join('')}</div><p class="dk-score"></p>`;
 h.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const t=b.closest('.dk-tile');if(t.dataset.done)return;t.dataset.done=1;const d=D.dis[+t.dataset.i],ok=b.dataset.c==d.a;done++;if(ok)score++;
  $$('[data-c]',t).forEach(x=>{x.disabled=true;if(x.dataset.c==d.a)x.classList.add('good')});if(!ok)b.classList.add('bad');$('.dk-fb',t).innerHTML=d.w;
  if(done==D.dis.length)$('.dk-score',h).innerHTML=`You read <b>${score} of ${D.dis.length}</b> figures correctly. ${score==D.dis.length?'🏆 Sharp eyes!':'Look again at the ones you missed — these are exactly the figures that trick people in tests.'}`}};
WG.dlMake=h=>{const D=dlOf(h),M=D.make;h.innerHTML=`<div class="dk-moves">${M.moves.map((m,i)=>`<div><b>${i+1}</b> ${m}</div>`).join('')}</div><p>${M.intro||'Watch it turn a hard-looking question into an easy one:'}</p><div class="dk-ex"></div>`;fSteps($('.dk-ex',h),M.frames)};
WG.dlThink=h=>{const D=dlOf(h),c=h.dataset.c,I=cinfo(c);h.innerHTML=D.think.map(([q,a],i)=>`<div class="dk-th" data-i="${i}"><p><b>${i+1}.</b> ${q}</p><textarea rows="2" placeholder="My reason: … because …"></textarea><div class="tabs"><button class="btn sm alt" data-x="show">Show a good answer</button><button class="btn sm" data-x="ai" data-ai ${aiOn()?'':'hidden'}>🤖 Ask Asha Ma’am to check my reason</button></div><div class="dk-model" hidden>💡 ${a}</div><div class="dk-aio"></div></div>`).join('');
 $$('textarea',h).forEach(ta=>{const m=micBtn(ta);if(m)ta.nextElementSibling.appendChild(m)});
 h.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const box=b.closest('.dk-th'),[q,a]=D.think[+box.dataset.i],ta=$('textarea',box);
  if(b.dataset.x=='show'){$('.dk-model',box).hidden=false;b.remove()}
  if(b.dataset.x=='ai'){if(!ta.value.trim()){ta.focus();ta.placeholder='Write your reason first, then ask.';return}
   aiRun($('.dk-aio',box),`${RULES}\n\nThe student is learning this circle property: ${tPlain(I.title)}. This is a "think" question — the student must give a REASON, not just a number.\nQuestion: ${tPlain(q)}\nA good answer (written by the website, definitely correct): ${tPlain(a)}\nThe student wrote: """${ta.value.slice(0,1200)}"""\n\nIn under 80 words: say what is right in their reason, what is missing or wrong (if anything), and ask ONE short follow-up question that makes them think further. Do not just paste the good answer.`,{cache:false})}}};
WG.dlCheck=h=>{const D=dlOf(h),c=h.dataset.c;TS.deep=TS.deep||{};const L=D.chk,st=TS.deep[c]=(TS.deep[c]&&TS.deep[c].length==L.length)?TS.deep[c]:L.map(()=>0);
 const draw=()=>{const all=st.every(Boolean);h.innerHTML=`<div class="dk-chk">${L.map((t,i)=>`<label class="${st[i]?'on':''}"><input type="checkbox" data-i="${i}" ${st[i]?'checked':''}> I can ${t}</label>`).join('')}</div>${all?`<div class="cp-done">🏆 <b>You understand this property completely</b> — not just the rule, but why, where it stops, and how to find it. Now prove it on brand-new questions.<br><a class="btn" href="#coach-${c}">🎯 Fresh questions on this property →</a></div>`:'<p class="dk-note">Be honest — tick only what you could do with the page closed. If unsure, go back to that section.</p>'}`};
 h.onchange=e=>{const i=e.target.dataset.i;if(i===undefined)return;st[+i]=e.target.checked?1:0;tsSave();draw()};draw()};
WG.dlFam=h=>{const D=dlOf(h);h.innerHTML=`<div class="dk-fam">${D.fam.map(([t,w,l])=>`<div class="dk-fc"><b>${t}</b><p>${w}</p>${l?`<a href="${l}">See this property →</a>`:'<span class="chip">bonus fact</span>'}</div>`).join('')}</div>${D.famNote?`<p class="dk-note">${D.famNote}</p>`:''}`};
const DLSEC=[['🧩','A puzzle first','dlPuzzle'],['🔎','Notice it yourself','dlNotice'],['⭐','What you discovered — said exactly','dlRules'],['💡','Why it’s true','dlWhy'],['⚠️','Where it stops working','dlTraps'],['🎭','Spot it in disguise','dlDisguise'],['🔧','If it isn’t a pattern, make it one','dlMake'],['🌳','How it connects to other properties','dlFam'],['🤔','Think, don’t calculate','dlThink'],['✅','You have understood it when you can…','dlCheck']];
function dlView(c){const D=DL[c],I=cinfo(c);
 const secs=DLSEC.filter(s=>!(s[2]=='dlMake'&&!D.make));
 const intro={dlNotice:D.notice&&D.notice.task,dlWhy:D.whyIntro||'You don’t have to trust anyone. Here is where the rule comes from — using things you already know.',dlDisguise:'In questions the pattern rarely looks like the textbook picture. For each figure, decide — then check.',dlThink:'These ask for <b>reasons</b>, not numbers. Write “… because …”.',dlRules:'You noticed the pattern. Here are the <b>exact rules</b>, and a method that works every time.'};
 VW().innerHTML=`<section class="simple tut dk"><a href="#m${I.n}-c${I.i+1}" class="back">← Back to the lesson</a>
 <div class="dk-hero"><small>🧠 Understand it fully · Module ${I.n} · ${I.mod}</small><h1 class="ptitle">${D.title||I.title}</h1><p class="dk-sub">Not just the rule — <b>why</b> it is true, <b>where it stops</b>, and how to <b>find it</b> in any figure.</p></div>
 <nav class="dk-toc">${secs.map((s,i)=>`<button class="pill" data-go="${i}">${s[0]} ${i+1}</button>`).join('')}</nav>
 ${secs.map(([ic,t,w],i)=>`<div class="card dk-sec" id="dk${i}"><h2><span class="dk-n">${i+1}</span>${ic} ${t}</h2>${intro[w]?`<div class="dk-intro">${intro[w]}</div>`:''}<div data-w="${w}" data-c="${c}"></div></div>`).join('')}
 ${dlNextLink(c)}<p class="syncst">${syncLabel()}</p></section>`;
 $$('.dk-toc [data-go]',VW()).forEach(b=>b.onclick=()=>$('#dk'+b.dataset.go).scrollIntoView({behavior:'smooth',block:'start'}));
 mountAll(VW())}
function dlNextLink(c){const i=CKEYS.indexOf(c);for(let j=i+1;j<CKEYS.length;j++){const k=CKEYS[j];if(DL[k]||DEEP[k])return`<a class="btn alt" href="#deep-${k}">Next property: ${cinfo(k).title} →</a>`}return''}
/* register: every DL lesson becomes a deep page */
const dlReg=()=>Object.keys(DL).forEach(k=>{if(!DEEP[k])DEEP[k]={generic:true}});
