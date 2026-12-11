'use strict';
/* registries filled by the module files m1.js … m7.js */
const MODS=[],CM={},KEY={},VIZ={},CHKAT={},CAR={},CMX={},MVKEY={},PZ={},TG={},TC={};
/* the chapter's own words on shared pages. Another chapter sets its own TXT; keys it leaves out get plain defaults (topic.js) */
const TXT={name:'Circles',hero:'Let’s learn circles, one idea at a time.',dial:'Seven modules round the circle. Tap one to open it.',
 lead:'Watch every property come alive, drag it yourself, and see <em>why</em> it is true. By the end you will solve every question in your book’s Circles chapter — Level I, II and III — on your own.',
 legend:'<b>Colour code used in every diagram:</b><span><i style="background:#7C3AED"></i>circle</span><span><i style="background:#10B981"></i>radius</span><span><i style="background:#4F46E5"></i>chord / sides</span><span><i style="background:#F59E0B"></i>arc</span><span><i style="background:#0EA5E9"></i>tangent</span><span><i style="background:#F4634E"></i>angles</span>',
 lab:'Slice a ball, roll a can: circles in 3D',
 practice:'Every question from your book’s Circles chapter (Level I, II, III · Teacher Task and Student Task), plus extra practice. Filter by module, level, format or task. Stuck? Tap <b>🧠 Reveal next thought</b>.',
 revise:'All the circle properties in one place — the rule, a picture, a memory trick, how to spot it in a figure, and its video. Perfect for the night before the exam. Tick “I know this” as you go, or hide the answers to test yourself.',
 ask:'Ask Asha Ma’am anything about circles',askPh:'Ask anything about circles — or say “test me on my weakest topic”',
 starters:['Draw and explain: O is the centre, ∠AOB = 110° and P is on the major arc. Find ∠APB.','Plan my practice for today','Test me on my weakest property','I don’t understand tangents','Why is the angle in a semicircle 90°?','How do I start a question with crossing chords?']};
const STEPS=['Hook & real-world spark','Concept movie (watch)','Plain English → formal maths','Try it: drag the figure','Pause & think','Worked IIT-style examples','Game & practice'];
const MINS=[3,6,6,8,3,10,8];
/* module-builder helpers */
const pf=(p,f)=>`<div class="ln"><div class="pl"><small>Plain English</small>${fm(p)}</div><div class="fo"><small>Formal maths</small>${fm(f)}</div></div>`;
const sb=(t,p,w)=>`<div class="card"><h4 style="font-family:Inter;margin:0">${t}</h4><p style="margin:.2em 0 .6em;color:#6B6B85;font-size:.92rem">${p}</p><div data-w="${w}"></div></div>`;
const vid=(file,title,cap)=>`<div class="card vcard"><h4 style="font-family:Inter;margin:0 0 .3em">🎥 ${title}</h4><p style="margin:.1em 0 .6em;color:#6B6B85;font-size:.92rem">${cap}</p><div data-w="video" data-src="${file}" data-title="${title}"></div></div>`;
const mvc=(key,title,cap)=>`<div class="card"><h4 style="font-family:Inter;margin:0">🎬 ${title}</h4>${cap?`<p style="margin:.2em 0 .4em;color:#6B6B85;font-size:.92rem">${cap}</p>`:''}<div data-w="movie" data-mv="${key}"></div></div>`;
/* video player: a "Watch the video" button that opens the MP4 inline */
const VCACHE={};
const vblob=src=>VCACHE[src]||(VCACHE[src]=fetch(src).then(r=>{if(!r.ok)throw new Error(r.status);return r.blob()}).then(b=>URL.createObjectURL(b)));
WG.video=h=>{const src=h.dataset.src,t=h.dataset.title;h.innerHTML=`<button class="btn vbtn">▶ Watch the video</button>`;
 $('.vbtn',h).onclick=()=>{h.innerHTML=`<div class="vload">⏳ Loading the video…</div>`;
  vblob(src).then(u=>{h.innerHTML=`<video class="vplayer" src="${u}" controls autoplay playsinline preload="auto" aria-label="${t}"></video>`;const v=$('video',h);v.addEventListener('ended',()=>award(5,'vid'+src));v.play().catch(()=>{})})
  .catch(()=>{h.innerHTML=`<video class="vplayer" src="${src}" controls playsinline preload="auto" aria-label="${t}"></video>`})}};
/* quick-fire generator game (shared by every module) */
function quick(h,title,gen,n=6){let i=0,sc=0,cur;const r=()=>{if(i>=n){h.innerHTML=`<div class="game"><div class="gtop"><b>${title}</b></div><p class="big">${sc}/${n} ${sc>=n-1?'🏆':'👍'}</p><button class="btn" id="rs">Play again</button></div>`;if(sc>=n-1)award(15,'qf'+title);$('#rs',h).onclick=()=>{i=0;sc=0;r()};return}
cur=gen();h.innerHTML=`<div class="game"><div class="gtop"><b>${title}</b><span>Round ${i+1}/${n} · score ${sc}</span></div>${cur.fig||''}<p class="big" style="font-size:1.15rem">${fm(cur.q)}</p><input type="number" step="any" id="qa" style="width:130px" aria-label="your answer"> <button class="btn sm" id="qc">Check</button><div class="fb"></div></div>`;
const go=()=>{const v=+$('#qa',h).value,ok=Math.abs(v-cur.a)<=(cur.tol||.01),fb=$('.fb',h);if(ok){sc++;award(2)}else miss();fb.className='fb '+(ok?'ok':'no');fb.innerHTML=(ok?'✅ ':'❌ answer: '+cur.a+'. ')+fm(cur.w)+' <button class="btn sm" id="nx">Next →</button>';$('#qc',h).disabled=true;$('#nx',h).onclick=()=>{i++;r()};$('#nx',h).focus()};
$('#qc',h).onclick=go;$('#qa',h).onkeydown=e=>{if(e.key=='Enter')go()}};r()}
const pick=a=>a[Math.floor(Math.random()*a.length)];
