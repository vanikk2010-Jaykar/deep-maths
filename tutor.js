'use strict';
/* =====================================================================
   Tutor core: saved progress (this browser + the child's private online
   space), the live Claude helper ("Asha Ma'am"), reading aloud, listening,
   and the shared question card used by the Mock test and the Coach.
   ===================================================================== */
const VW=()=>document.getElementById('view');
const tEsc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tPlain=s=>String(s).replace(/<br>/g,' ').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ');
/* ---------- progress ---------- */
const TS={v:1,upd:0,mocks:[],coach:{},seedBase:0,cur:null,ctr:0};
try{const x=JSON.parse(localStorage.getItem('g7circTutor')||'null');if(x)Object.assign(TS,x)}catch(e){}
if(!TS.seedBase)TS.seedBase=1+Math.floor(Math.random()*90000);
const SYNC={on:false,doc:null,state:'local'};
let tsT=0,tsBusy=false,tsAgain=false;
function tsSave(){TS.upd=Date.now();try{localStorage.setItem('g7circTutor',JSON.stringify(TS))}catch(e){}if(SYNC.on){clearTimeout(tsT);tsT=setTimeout(tsWrite,1500)}}
async function tsWrite(){if(tsBusy){tsAgain=true;return}tsBusy=true;
 try{await SYNC.doc.set({json:JSON.stringify(TS),upd:TS.upd});syncState('online')}catch(e){if(e&&(e.code=='invalid_argument'||e.code=='revoked'||e.code=='not_granted'))SYNC.on=false;syncState('local')}
 tsBusy=false;if(tsAgain){tsAgain=false;tsWrite()}}
const syncLabel=()=>SYNC.state=='online'?'☁️ Progress is saved online — it follows you to any device where you open this site in Claude.':'💾 Progress is saved on this device.';
function syncState(s){SYNC.state=s;$$('.syncst').forEach(e=>e.textContent=syncLabel())}
async function tsInit(){const C=window.claude;if(!C||!C.use)return;
 try{const [db,user]=await Promise.all([C.use('db'),C.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
  SYNC.doc=db.collection('data/users/'+id).doc('tutor');
  const snap=await Promise.race([SYNC.doc.get(),new Promise((_,r)=>setTimeout(()=>r({code:'timeout'}),10000))]);
  SYNC.on=true;const d=snap.exists?snap.data():null;
  if(d&&d.upd>TS.upd){try{const x=JSON.parse(d.json);Object.keys(TS).forEach(k=>delete TS[k]);Object.assign(TS,x);localStorage.setItem('g7circTutor',d.json);document.dispatchEvent(new Event('tsload'))}catch(e){}}
  else if(TS.upd&&(!d||TS.upd>d.upd))tsWrite();
  syncState('online')}catch(e){}}
/* ---------- property facts ---------- */
const CKEYS=[];MODS.forEach(m=>CM[m.n].forEach((c,i)=>CKEYS.push('m'+m.n+'c'+(i+1))));
function cinfo(c){const n=+c[1],i=+c.slice(3)-1,L=(typeof LAY!='undefined'&&LAY[c])||{},K=KEY[n][i]||[],m=MODS[n-1];
 const car=[...((CAR[n]||{})[i]||[]).map(j=>m.t[j]),...((CMX[n]||{})[i]?[CMX[n][i]]:[])];
 const dl=typeof DL!='undefined'&&DL[c],dp=typeof DEEP!='undefined'&&DEEP[c],full=dl&&dl.rules&&dl.rules.cards?dl.rules.cards.map(x=>x[1]).join(' '):dp&&dp.rule?dp.rule:(K[0]?K[0]+' → ':'')+(K[1]||'');
 const short=(K[1]||'').replace(/<[^>]+>/g,'').length<48&&K[0]?K[0].replace(/\?$/,'?')+' → '+K[1]:(K[1]||'');
 return{c,n,i,full,short,title:CM[n][i][0],why:CM[n][i][1],rule:K[1]||'',trick:K[2]||'',ask:K[0]||'',say:L.say||'',life:L.life||'',spot:L.spot||'',key:(VIZ[n]||[])[i],careful:car,mod:m.title}}
const LVN=['Spot the rule','One step','Two steps','Challenge'];
const WAY={discover:['🔬','Find it yourself','You did not know this rule yet, so you will discover it with your own hands first — then fresh questions, from easy to test level.'],
 figure:['🔎','Read the figure','You knew the rule but used the wrong part of the figure. First a few quick “what am I looking at?” drills, then fresh questions.'],
 steps:['🪜','Small steps','You knew the idea but slipped while working it out. Every question is first done in small steps, then on your own.']};
const CAUSE={idea:['Didn’t know the rule','#E8553F'],read:['Read the figure wrongly','#7C3AED'],calc:['Calculation slip','#0284C7'],guess:['Guessed','#F59E0B'],skip:['Skipped','#94A3B8']};
const wayFor=cause=>cause=='read'?'figure':cause=='calc'?'steps':'discover';
/* level-0 question: “which rule do you need?” */
function genQ(c,L,seed){const R=RNG(seed);if(L>0)return GEN[c](L,R);
 const base=GEN[c](1,R),me=cinfo(c),others=R.shuf(CKEYS.filter(k=>k!=c&&(k[1]==c[1]||R()<.25)&&cinfo(k).short&&cinfo(k).short!=me.short)).slice(0,3).map(k=>cinfo(k).short),o=R.shuf([me.short,...others]);
 const isPool=/Which statement/.test(base.q)||!base.steps.some(x=>x.length>1)&&!base.fig;return{c,L:0,f:'mcq',q:isPool?`Which of these is the rule for <b>${me.title}</b>?`:base.q.replace(/Find[^.?]*[.?]?$|What[^.?]*\?$|How[^.?]*\?$|Which[^.?]*\?$/,'')+'<br><b>Before working anything out: which fact will you use?</b>',o,a:o.indexOf(me.short),tr:o.map(x=>x==me.short?null:{ty:'idea',why:'This question needs: '+me.short}),ans:me.short,u:'',steps:[['The rule here: '+me.short]],fig:base.fig,read:base.read}}
/* ---------- the shared question card ---------- */
function qBody(q,num,marks){return`<div class="tq-h">${num?`<span class="tq-n">Q${num}</span>`:''}${marks?`<span class="chip">+3 · −1</span>`:''}${q.L!==undefined&&!marks?`<span class="chip lv${q.L}">Level ${q.L} · ${LVN[q.L]}</span>`:''}</div><div class="tq-q">${fm(q.q)}</div>${q.fig?`<div class="tq-fig">${fig(q.fig,'qfig')}</div>`:''}`}
const optL='ABCD';
function stepLine(s){return s.length>1?`${fm(s[0])} = <b>${fmtN(s[1])}${s[2]||''}</b>`:fm(s[0])}
function solHTML(q){return`<ol class="tsol">${q.steps.map(s=>'<li>'+stepLine(s)+'</li>').join('')}</ol>`}
/* tiny-steps walkthrough: the child fills in each number */
function stepsWalk(host,q,done){const S=q.steps.filter(Boolean);let k=0;host.innerHTML=`<div class="walk"><div class="walk-t">🪜 Let’s do it in small steps</div><ol class="walk-l"></ol></div>`;const ol=$('.walk-l',host);
 const next=()=>{if(k>=S.length){ol.insertAdjacentHTML('beforeend',`<li class="wk-done">🎉 Answer: <b>${tEsc(typeof q.ans=='number'?fmtN(q.ans)+q.u:tPlain(q.ans))}</b></li>`);done&&done();return}
  const s=S[k],li=document.createElement('li');ol.appendChild(li);
  if(s.length<2){li.innerHTML=`${fm(s[0])} <button class="btn sm alt">Got it ✓</button>`;$('button',li).onclick=e=>{e.target.remove();k++;next()};return}
  li.innerHTML=`${fm(s[0])} = <input type="number" step="any" inputmode="decimal" aria-label="your number"> ${s[2]?tEsc(s[2].trim()):''} <button class="btn sm">Check</button> <span class="wk-fb"></span>`;
  const inp=$('input',li),fb=$('.wk-fb',li);let tries=0;inp.focus();
  const ck=()=>{const v=parseFloat(inp.value);if(isNaN(v)){fb.textContent='Type a number.';return}
   if(Math.abs(v-s[1])<0.011){li.innerHTML=stepLine(s)+' ✅';k++;next()}else{tries++;fb.innerHTML=tries<2?'Not yet — look at the rule in this line and try again.':`It is <b>${fmtN(s[1])}</b>. <button class="btn sm alt">OK, next</button>`;const b=$('button',fb);if(b)b.onclick=()=>{li.innerHTML=stepLine(s)+' ✍️';k++;next()}}};
  $('button',li).onclick=ck;inp.onkeydown=e=>{if(e.key=='Enter')ck()}};
 next()}
/* ---------- Asha Ma'am, live (Claude) ---------- */
const AI={s:null,tts:null,dict:null,ok:false,off:false,turns:[]};
(async()=>{const C=window.claude;if(!C||!C.use)return;try{AI.s=await C.use('sample');AI.ok=!!AI.s}catch(e){}try{AI.tts=await C.use('tts')}catch(e){}try{AI.dict=await C.use('dictation')}catch(e){}document.dispatchEvent(new Event('aiready'));$$('[data-ai]').forEach(e=>e.hidden=!aiOn());$$('[data-noai]').forEach(e=>e.hidden=aiOn());$$('[data-tts]').forEach(e=>e.hidden=!AI.tts)})();
const aiOn=()=>AI.ok&&!AI.off;
/* Asha's rules name the open chapter; topic.js calls ashaRules() again after a chapter switch */
const ashaRules=()=>`You are "Asha Ma'am", a warm, patient maths teacher. You are talking to a Grade 7 student in India who is learning the chapter ${(TXT.name||"Circles").toUpperCase()} for an IIT-JEE Foundation test.
How to talk: very simple English, short sentences, everyday words, as if to a 12-year-old. Be kind and encouraging; never scold. Use ∠, °, cm and numbers normally. No headings, no tables, no markdown except **bold** for at most two key words and short numbered steps (1. 2. 3.).
Stay on the maths in front of you. If the student asks about anything else, gently bring them back to ${(TXT.name||"circles").toLowerCase()}. Never ask for or mention personal information.
When this message gives you a correct answer or solution, it was computed by the website and is definitely right: never contradict it.`;
let RULES=ashaRules();
function aiHTML(t){let s=tEsc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');return s.split(/\n{2,}/).map(p=>'<p>'+p.replace(/\n/g,'<br>')+'</p>').join('')}
const AIERR={not_granted:'Asha Ma’am’s live help is switched off for this page. Everything else still works.',sampling_disabled:'Live help is not available on this account. Everything else still works.',rate_limited:'Asha Ma’am needs a short break — try again in a minute.',session_expired:'Please sign in to Claude again to use live help.',refused:'Asha Ma’am could not answer that one. Try asking in a different way.',images_unavailable:'Reading pictures is not switched on here — type the question instead.',image_rejected:'That picture could not be read (too big or an unusual type). Try a clearer photo or a screenshot.',empty_completion:'Asha Ma’am had nothing to say to that — try asking in a different way.'};
/* run one request into a box: thinking dots, streaming, stop, read-aloud */
async function aiRun(box,input,opt){opt=opt||{};if(typeof langWrap=='function')input=langWrap(input,opt);const ctl=new AbortController();
 box.innerHTML=`<div class="ai-box"><div class="ai-h">${asha('talk')}<b>Asha Ma’am</b><button class="btn sm alt ai-stop">Stop</button></div><div class="ai-t"><span class="ai-think">Asha Ma’am is thinking<i>.</i><i>.</i><i>.</i></span></div></div>`;
 const out=$('.ai-t',box),stop=$('.ai-stop',box);stop.onclick=()=>ctl.abort();
 const render=t=>{const parts=opt.answerSplit?t.split(/\n\s*Answer\s*:/i):[t];out.innerHTML=aiHTML(parts[0])+(parts[1]!==undefined?`<details class="ai-ans"><summary>Show the answer</summary>${aiHTML(parts[1].trim())}</details>`:'')};
 AI.lastErr=null;const o={signal:ctl.signal,modelTier:opt.tier||'default'};if(opt.images&&opt.images.length)o.images=opt.images;if(opt.tools)o.tools=opt.tools;else o.cache=opt.cache===undefined?true:opt.cache;
 try{const r=opt.json?await AI.s.json(input,Object.assign(o,{onText:()=>{out.innerHTML='<span class="ai-think">Writing<i>.</i><i>.</i><i>.</i></span>'}})):await AI.s(input,Object.assign(o,{onText:({text})=>render(text)}));
  stop.remove();if(opt.json){opt.json(r,out);}else{render(r.text);if(r.truncated)out.insertAdjacentHTML('beforeend','<p class="ai-note">(cut short)</p>')}
  if(AI.tts&&!opt.json){const sp=document.createElement('button');sp.className='btn sm alt ai-say';sp.textContent='🔊 Read aloud';sp.onclick=()=>{AI.tts.stop&&AI.tts.stop();AI.tts.speak(tPlain(out.innerText).slice(0,1990),{rate:.92}).catch(()=>{})};$('.ai-h',box).appendChild(sp)}
  return r}
 catch(e){stop.remove();AI.lastErr=e;if(e&&e.code=='tools_unavailable'){out.innerHTML='';return null}if(e&&e.code=='cancelled'){out.innerHTML=e.text?aiHTML(e.text):'<p class="ai-note">Stopped.</p>';return null}
  if(e&&['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e.code)){AI.off=true;$$('[data-ai]').forEach(x=>x.hidden=true);$$('[data-noai]').forEach(x=>x.hidden=false)}
  out.innerHTML=(e&&e.text&&e.code!='refused'?aiHTML(e.text):'')+`<p class="ai-note">${tEsc((e&&e.code=='proxy'&&e.message)||AIERR[e&&e.code]||'Asha Ma’am could not answer just now. Try again in a moment.')}</p>`;return null}}
function qText(q){return tPlain(q.q)+(q.o?'\nOptions: '+q.o.map((o,i)=>optL[i]+') '+tPlain(o)).join('   '):'')}
function qSol(q){return q.steps.map((s,i)=>(i+1)+'. '+tPlain(s[0])+(s.length>1?' = '+fmtN(s[1])+(s[2]||''):'')).join('\n')}
const STYLE={story:'Explain it as a short story with characters (a child, a friend, a pizza seller…) where the rule is the twist at the end.',object:'Explain it using ONE everyday object a child can hold or see at home (a bicycle wheel, a bangle, a clock, a roti, a door…). Describe what to do with it.',steps:'Explain it in tiny numbered steps, each one short, building up from what the student surely knows (radius, triangle angles add to 180°).',mistake:'Show a friend called Ravi solving a small question with a typical mistake for this rule. Ask the student to find Ravi’s mistake, then reveal it.',picture:'Explain how to SEE this rule in a question figure: which marks, lines and angles to look for, and what to ignore.'};
function aiExplain(box,c,style,prev){const I=cinfo(c);const p=`${RULES}

Topic: ${I.title}
The rule: ${tPlain(I.full)}
Memory trick: ${tPlain(I.trick)}
Where we see it: ${tPlain(I.life)}
Mistakes students make: ${I.careful.map(tPlain).join(' | ')||'—'}

The student already watched the normal lesson for this rule and still got it wrong, so the usual way did not work for them. Teach the same rule in a completely different way.
${STYLE[style]||STYLE.object}
${prev.length?'Do not repeat these earlier explanations: '+prev.map(x=>'«'+x.slice(0,140)+'»').join(' '):''}
Keep it under 130 words. Then add one line starting with "Try this:" giving a tiny question with easy numbers, and a final line starting with "Answer:" giving its answer in one short sentence.`;
 return aiRun(box,p,{answerSplit:true,cache:false})}
function aiWhy(box,q,chosen){const tr=q.tr&&q.tr[chosen];const p=`${RULES}

A question the student just answered:
${qText(q)}
The student chose ${optL[chosen]}) ${tPlain(q.o[chosen])}.
The correct answer is ${optL[q.a]}) ${tPlain(q.o[q.a])}.
Correct solution:
${qSol(q)}
${tr?'The website’s note on the student’s option: '+tPlain(tr.why):''}

In at most 90 words: say kindly what the student probably did to get ${tPlain(q.o[chosen])}, and which idea they missed. Then give the correct path in 2 to 4 short numbered steps.`;
 return aiRun(box,p)}
function aiThink(box,q,chosen,said){const p=`${RULES}

A question:
${qText(q)}
The correct answer is ${optL[q.a]}) ${tPlain(q.o[q.a])}.
Correct solution:
${qSol(q)}
${chosen>=0?'The student chose '+optL[chosen]+') '+tPlain(q.o[chosen])+'.':''}
The student explained their thinking like this:
"""${String(said).slice(0,1500)}"""

Find the exact place where their thinking went wrong (if it did). Reply with only a JSON object:
{"verdict":"right" | "partly" | "wrong", "good":"one thing they did well (max 20 words)", "slip":"the exact step where the thinking went wrong, in simple words (max 30 words; empty if none)", "fix":"what to do instead (max 40 words)"}`;
 return aiRun(box,p,{cache:false,json:(r,out)=>{const v=r&&typeof r=='object'?r:{};const V={right:['✅','Your thinking is right!'],partly:['🟡','Partly right'],wrong:['🔴','Your thinking went off track']}[v.verdict]||['💬','Here is what I see'];
  out.innerHTML=`<p class="think-v">${V[0]} <b>${V[1]}</b></p>${v.good?`<p>👍 <b>Good:</b> ${tEsc(v.good)}</p>`:''}${v.slip?`<p>🔎 <b>Where it slipped:</b> ${tEsc(v.slip)}</p>`:''}${v.fix?`<p>🛠️ <b>Do this instead:</b> ${tEsc(v.fix)}</p>`:''}`}})}
/* mic button for a textarea (one listener for the whole page) */
const MIC={ta:null,base:'',btn:null,on:false,wired:false};
function micWire(){if(MIC.wired||!AI.dict)return;MIC.wired=true;
 AI.dict.onState(({state})=>{MIC.on=state=='listening';if(MIC.btn)MIC.btn.textContent=MIC.on?'■ Stop':'🎤 Say it';if(MIC.after)MIC.after(state)});
 AI.dict.onFinal(({text})=>{if(!MIC.ta)return;MIC.base=(MIC.base?MIC.base+' ':'')+text;MIC.ta.value=MIC.base});
 AI.dict.onPartial(({text})=>{if(MIC.ta&&MIC.on)MIC.ta.value=(MIC.base?MIC.base+' ':'')+text})}
function micBtn(ta){if(!AI.dict)return null;micWire();const b=document.createElement('button');b.className='btn sm alt';b.type='button';b.textContent='🎤 Say it';
 b.onclick=()=>{if(MIC.on&&MIC.ta===ta){AI.dict.stop().catch(()=>{});return}if(MIC.btn&&MIC.btn!==b)MIC.btn.textContent='🎤 Say it';MIC.ta=ta;MIC.btn=b;MIC.base=ta.value;AI.dict.start().catch(e=>{if(e&&e.code=='not_granted')b.remove()})};return b}
/* the “wrong answer” help panel: why + tell me your thinking */
function helpPanel(host,q,chosen){host.innerHTML=`<div class="helpw">${q.tr&&q.tr[chosen]?`<div class="trapn"><span class="tag" style="background:${CAUSE[q.tr[chosen].ty][1]}">${CAUSE[q.tr[chosen].ty][0]}</span> ${fm(q.tr[chosen].why)}</div>`:''}
 <div class="tabs" data-ai ${aiOn()?'':'hidden'}><button class="btn sm" data-h="why">🤖 Ask Asha Ma’am: why is my answer wrong?</button><button class="btn sm alt" data-h="think">✍️ Tell her how you thought</button></div><div class="helpo"></div></div>`;
 const o=$('.helpo',host);host.onclick=e=>{const h=e.target.dataset.h;if(!h)return;
  if(h=='why'){const d=document.createElement('div');o.appendChild(d);aiWhy(d,q,chosen);e.target.disabled=true}
  if(h=='think'){e.target.disabled=true;const d=document.createElement('div');d.className='thinkbox';d.innerHTML=`<label>How did you get your answer? Write (or say) it the way you thought it.<textarea rows="3" placeholder="First I saw … so I …"></textarea></label><div class="tabs"><button class="btn sm" data-h="send">Send to Asha Ma’am</button></div><div class="thinko"></div>`;o.appendChild(d);const ta=$('textarea',d),m=micBtn(ta);if(m)$('.tabs',d).appendChild(m);ta.focus()}
  if(h=='send'){const d=e.target.closest('.thinkbox'),ta=$('textarea',d);if(!ta.value.trim()){ta.focus();return}aiThink($('.thinko',d),q,chosen,ta.value)}}}
document.addEventListener('DOMContentLoaded',()=>setTimeout(tsInit,50));
