'use strict';
(function(){
const INK='#12353B',KUM='#D6336C',MAR='#F2A007',PEA='#0E8A8C',PAPER='#FBF6EC';
const T=(x,y,s,t,c,w,a)=>`<text x="${x}" y="${y}" font-family="Lexend" font-size="${s}" fill="${c||INK}" font-weight="${w||400}" text-anchor="${a||'middle'}">${t}</text>`;
/* small drawings for pages without a picture */
const SVG={
 letter:`<rect x="70" y="60" width="260" height="180" rx="14" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M70 74 L200 160 L330 74" fill="none" stroke="${INK}" stroke-width="4"/>
  <rect x="250" y="30" width="110" height="80" rx="6" fill="#fff4dc" stroke="${MAR}" stroke-width="3" transform="rotate(8 305 70)"/>${T(305,66,15,'Prerequisites?',INK,600)}${T(305,90,15,'Mastery?',INK,600)}
  <rect x="40" y="190" width="120" height="76" rx="6" fill="#fde7ef" stroke="${KUM}" stroke-width="3" transform="rotate(-7 100 228)"/>${T(100,222,15,'Check what',KUM,600)}${T(100,244,15,'comes first',KUM,600)}`,
 chord:`<circle cx="200" cy="140" r="100" fill="none" stroke="#B86E00" stroke-width="5"/><line x1="100" y1="140" x2="300" y2="140" stroke="${KUM}" stroke-width="6"/><circle cx="200" cy="140" r="6" fill="${INK}"/>${T(200,164,16,'O')}
  <line x1="135.7" y1="63.4" x2="290.6" y2="97.7" stroke="${PEA}" stroke-width="5"/>${T(212,112,16,'a chord',PEA,600)}
  ${T(200,186,14,'a diameter:',KUM,600)}${T(200,204,14,'the longest chord',KUM,600)}
  <circle cx="100" cy="140" r="5" fill="${INK}"/><circle cx="300" cy="140" r="5" fill="${INK}"/>${T(84,146,18,'A')}${T(318,146,18,'B')}
  <rect x="125" y="254" width="150" height="38" rx="19" fill="#e2f3ea" stroke="#1C8C5A" stroke-width="3"/>${T(200,279,17,'✓ also true',"#1C8C5A",600)}`,
 notes:`<rect x="30" y="30" width="340" height="240" rx="12" fill="#d9b98c" stroke="#a9835a" stroke-width="4"/>
  ${[['Already done','#e2f3ea','#1C8C5A',55],['Do next','#fff4dc',MAR,155],['We disagree','#efe4f3','#B86E00',255]].map(([t,f,s,x])=>`${T(x+45,62,15,t,INK,600)}${[0,1,2].map(i=>`<rect x="${x+8}" y="${75+i*58}" width="78" height="48" rx="4" fill="${f}" stroke="${s}" stroke-width="2.5" transform="rotate(${(i%2?3:-3)} ${x+47} ${99+i*58})"/><line x1="${x+18}" y1="${92+i*58}" x2="${x+74}" y2="${92+i*58}" stroke="${s}" stroke-width="2"/><line x1="${x+18}" y1="${104+i*58}" x2="${x+62}" y2="${104+i*58}" stroke="${s}" stroke-width="2"/>`).join('')}`).join('')}`,
 grow:`${[0,1,2,3,4,5,6].map(i=>{const x=28+i*50,y=236-i*29,c=[KUM,MAR,PEA][i%3];return`<rect x="${x}" y="${y}" width="44" height="${268-y}" rx="4" fill="${c}" opacity=".22"/><rect x="${x}" y="${y}" width="44" height="7" rx="3" fill="${c}"/>${T(x+22,y-10,19,i+1,c,800)}`}).join('')}
  <path d="M40 150 Q110 60 250 34" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="6 6"/><polygon points="250,26 266,34 250,42" fill="${INK}"/>
  ${T(200,292,15,'one setback, one step up',KUM,600)}`,
 ladder:`<line x1="140" y1="280" x2="170" y2="20" stroke="${INK}" stroke-width="7"/><line x1="260" y1="280" x2="230" y2="20" stroke="${INK}" stroke-width="7"/>
  ${[0,1,2,3,4,5,6,7].map(i=>{const y=255-i*31,f=(y-20)/260,x1=170-30*f+4,x2=230+30*f-4;return`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${[KUM,MAR,PEA][i%3]}" stroke-width="7" stroke-linecap="round"/>`}).join('')}
  <circle cx="200" cy="30" r="14" fill="${MAR}"/>${T(200,300,16,'each note, one rung higher',INK,600)}`,
 tree:`<line x1="200" y1="160" x2="200" y2="70" stroke="#7a5230" stroke-width="16" stroke-linecap="round"/>
  <circle cx="200" cy="60" r="56" fill="#cfe9d9"/><circle cx="160" cy="80" r="34" fill="#b8e0c8"/><circle cx="242" cy="78" r="34" fill="#b8e0c8"/>
  <circle cx="175" cy="50" r="11" fill="${MAR}"/><polygon points="225,40 239,64 211,64" fill="${KUM}"/><rect x="190" y="82" width="20" height="20" fill="${PEA}"/>
  ${T(320,60,16,'skills',PEA,600,'start')}<line x1="200" y1="168" x2="200" y2="168"/>
  <rect x="0" y="168" width="400" height="4" fill="#a9835a"/>
  ${[[-90,60],[-40,95],[0,110],[40,95],[90,60]].map(([dx,dy])=>`<path d="M200 172 Q${200+dx/2} ${172+dy/2} ${200+dx} ${172+dy}" fill="none" stroke="${MAR}" stroke-width="5"/>`).join('')}
  ${T(200,300,17,'concepts are the roots',KUM,600)}${T(320,130,16,'properties',INK,600,'start')}<line x1="215" y1="125" x2="312" y2="125" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 4"/>`,
 stones:`<path d="M0 190 Q100 150 200 190 T400 190 V300 H0Z" fill="#cfe6ef"/><path d="M0 205 Q100 170 200 205 T400 205" fill="none" stroke="#fff" stroke-width="3"/>
  ${[['Wonder',MAR,50],['Try',PEA,140],['Why',KUM,240],['Use','#B86E00',330]].map(([t,c,x],i)=>`<ellipse cx="${x}" cy="${215-i*14}" rx="40" ry="18" fill="${c}"/>${T(x,221-i*14,16,t,'#fff',600)}`).join('')}
  ${T(200,70,20,'four moves in every lesson',INK,600)}`,
 threads:`${[[MAR,60],[PEA,150],[KUM,240]].map(([c,y])=>`<path d="M140 ${y} C210 ${y}, 220 150, 262 150" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`).join('')}
  <path d="M255 150 H385" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M260 150 H380" stroke="${MAR}" stroke-width="3" stroke-dasharray="10 8"/>
  ${T(128,65,16,'my son',MAR,600,'end')}${T(128,155,16,'the reviewers',PEA,600,'end')}${T(128,245,16,'my own eye',KUM,600,'end')}${T(320,185,15,'one strong rope',INK,600)}`,
 skills:`${[['Curriculum',MAR,90,80],['Instructional',PEA,200,60],['Assessment',KUM,310,80],['Misconceptions','#B86E00',90,190],['Experience',MAR,200,215],['Quality',PEA,310,190]].map(([t,c,x,y])=>`<circle cx="${x}" cy="${y}" r="52" fill="${c}" opacity=".16"/><circle cx="${x}" cy="${y}" r="52" fill="none" stroke="${c}" stroke-width="4"/>${T(x,y+4,11.5,t,INK,600)}`).join('')}
  <circle cx="200" cy="138" r="22" fill="${INK}"/>${T(200,144,15,'DM','#fff',600)}${T(200,292,16,'design skills built at home',KUM,600)}`,
 stats:`<circle cx="120" cy="150" r="80" fill="none" stroke="${KUM}" stroke-width="8"/><line x1="120" y1="150" x2="190" y2="110" stroke="${MAR}" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="150" r="8" fill="${INK}"/>
  <rect x="235" y="120" width="70" height="110" rx="6" fill="#cfe9ec" stroke="${PEA}" stroke-width="5"/><ellipse cx="270" cy="120" rx="35" ry="12" fill="#e7f6f7" stroke="${PEA}" stroke-width="5"/>
  <polygon points="330,230 395,230 362,90" fill="#fff0cc" stroke="${MAR}" stroke-width="5"/>${T(200,280,18,'2 chapters · 83 lessons',INK,600)}`
};
const SITE='https://vanikk2010-jaykar.github.io/deep-maths/';
const ALT={cghome:'The first version: a dark game screen with a journey map, points and levels',v1wel:'Version 1: Every child makes different mistakes. Asha Ma’am finds yours.',v2wel:'Version 2: Every child is special. So is the way they learn.',v3wel:'Version 3: Strong basics. Deep thinking.',v4bridge:'Version 4: a learning journey with a bridge picture',name:'Version 5: the Today page, one idea at a time',
 logoideas:'Eight logo ideas tried before the DM mark',canyon:'A picture with two bars both labelled one half, but one is longer',deeper:'A lesson with all 19 steps shown',core2:'The same lesson on its core path of 9 steps',
 bigq:'A lesson opening with a big question about the label of a tin',objects:'Everyday objects: rotis, bangles, tins, tanks and tents',howknow:'The How do I know? step: clue words that point to a rule',watch:'Someone says: a wrong idea the child decides about',label:'Label it: dragging each word onto the figure',drawc:'Draw it: the child draws the question and the site checks it',
 arjun:'Asha Ma’am explains what one wrong answer says about the child’s thinking',v2think:'Think it through: does the question give the radius or the diameter?',keyfix:'Notes on the textbook chapter: every wrong answer key, fixed with a note'};
const narrow=window.innerWidth<760;document.body.classList.toggle('narrow',narrow);
const L=window.BOOK;const pages=[];let num=0,partOf=[],titles=[];
const SHEET=new Set(['logos2','colours','logoideas','pictries','firstpics','bridges','objects','canyon']);document.title='The Journey of Deep Maths';
const shotHTML=(ids,caps)=>`<div class="shots n${ids.length}">${ids.map((s,k)=>`<div class="shot${SHEET.has(s)?' sheet':''}">${SHEET.has(s)?'':`<div class="bar${caps?' cap':''}"><i></i><i></i><i></i>${caps?`<span class="c${k}">${caps[k]}</span>`:''}</div>`}<img src="img/${s}.webp" alt="${ALT[s]||''}" loading="lazy"></div>`).join('')}</div>`;
/* cover */
pages.push(`<div class="page cover hard" data-density="hard"><img class="ill" src="img/cover.webp" alt="A mother and her son at a table, a glowing circle rising from the book"><div class="shade"></div>
 <div class="ttl"><img class="logo" src="img/logo-mark.svg" alt=""><div class="pre">The journey of</div><h1>Deep Maths</h1><div class="sub">My child asked “why?”<br>This is how I answered.</div></div><div class="by">by Krishna Vani K</div></div>`);
/* dedication and contents */
const parts=L.filter(x=>x.part);
pages.push(`<div class="page d ded"><div class="tx"><div class="q">For my son,<br>who asked <span>“why?”</span><br>and taught me<br>how to answer it.</div><div class="a">A storybook of how a question at home became Deep Maths.</div></div></div>`);
pages.push(`<div class="page t intro"><div class="tx"><div class="kick">Contents</div><h2>The journey in five parts</h2><ol id="tocList">${parts.map((p,i)=>`<li data-part="${p.part}">${p.title}</li>`).join('')}</ol></div></div>`);
let curPart=0;const partStart={};
L.forEach((e,i)=>{
 if(e.part){curPart=e.part;partStart[e.part]=pages.length;
  const inPart=[];for(let j=i+1;j<L.length&&!L[j].part;j++)inPart.push(L[j].title);
  pages.push(`<div class="page part"><div class="orn"></div><div class="tx"><div class="pl">Part</div><div class="no">${e.part}</div><h2>${e.title}</h2></div></div>`);
  pages.push(`<div class="page t intro"><div class="tx"><div class="lead">${e.intro}</div><ol>${inPart.map(t=>`<li>${t}</li>`).join('')}</ol></div></div>`);return}
 /* left: the picture */
 let left;
 if(e.pic&&e.shots)left=`<div class="page p"><img class="ill" src="img/${e.pic}.webp" alt="" loading="lazy"><div class="inset"><img src="img/${e.shots[0]}.webp" alt="" loading="lazy"></div></div>`;
 else if(e.pic||(e.wide&&narrow))left=`<div class="page p"><img class="ill" src="img/${e.pic||e.wide}.webp" alt="${e.alt||''}" loading="lazy"><div class="pcap"><span>${e.kick||'Part '+curPart}</span>${e.title}</div></div>`;
 else if(e.wide)left=`<div class="page p wideL"><img class="wimg" src="img/${e.wide}.webp" alt="${e.alt||''}" loading="lazy"><div class="wtitle"><div class="kick">${e.kick||'Part '+curPart}</div><h2>${e.title}</h2></div></div>`;
 else if(e.timeline)left=`<div class="page p tl"><div class="tlg">${e.timeline.map(([s,v,c])=>`<figure><img src="img/${s}.webp" alt="${ALT[s]||c}" loading="lazy"><figcaption><b>${v}</b>${c}</figcaption></figure>`).join('')}</div></div>`;
 else if(e.evidence)left=`<div class="page p evp"><div class="shots n1"><div class="shot"><div class="bar cap"><i></i><i></i><i></i><span class="c0">Wrong answer keys, fixed with a note</span></div><img src="img/keyfix.webp" alt="${ALT.keyfix}" loading="lazy"></div></div><div class="tiles"><div><b>181</b><span>pages opened by a test before every update</span></div><div><b>24,600</b><span>questions the site makes, checked</span></div><div><b>143</b><span>textbook questions re-solved</span></div><div><b>83</b><span>lessons read step by step</span></div></div></div>`;
 else if(e.shots)left=`<div class="page p">${shotHTML(e.shots,e.caps).replace('class="shots','class="shots'+(e.row?' row':''))}</div>`;
 else left=`<div class="page d"><svg viewBox="0 0 400 300" aria-hidden="true">${SVG[e.svg]||''}</svg></div>`;
 pages.push(left);
 const pn=pages.length+1;
 const live=e.live!=null?`<a class="live" href="${SITE}${e.live?'#'+e.live:''}" target="_blank" rel="noopener">${e.liveText||'See it live'} →</a>`:'';
 const head=`<div class="kick">${e.kick||'Part '+curPart}${e.steps&&live?live.replace('class="live"','class="live sm"'):''}</div><h2>${e.title}</h2>`;
 if(e.wide&&!narrow){pages.push(`<div class="page p wideR"><img class="wimg" src="img/${e.wide}.webp" alt="" loading="lazy"><div class="wcard"><div class="body">${e.text}</div></div><div class="pn">${pn}</div></div>`);return}
 pages.push(`<div class="page t"><div class="tx">${head}${e.shift?`<div class="shift"><span>My thinking:</span> <s>${e.shift[0]}</s> → <b>${e.shift[1]}</b></div>`:''}<div class="body">${e.steps?`<dl class="st">${['What I tried','What went wrong','What I changed'].map((h,i)=>`<dt class="s${i}">${h}</dt><dd>${e.steps[i]}</dd>`).join('')}</dl>`:e.text}</div>${e.bridge?`<p class="bridge">${e.bridge}</p>`:''}${e.steps?'':live}${e.learned?`<div class="learn"><b>${e.lab||'What I learned'}</b><span>${e.learned}</span></div>`:''}</div><div class="pn">${pn}</div></div>`);
});
pages.push(`<div class="page hard back" data-density="hard"><div class="tx"><img src="img/logo-mark.svg" alt=""><h2>Deep Maths</h2><p>Strong basics. Deep thinking.</p><p>IIT Foundation from the school level.</p><p style="margin-top:3cqw"><a href="https://vanikk2010-jaykar.github.io/deep-maths/" target="_blank" rel="noopener">vanikk2010-jaykar.github.io/deep-maths</a></p></div></div>`);
const book=document.getElementById('book');book.innerHTML=pages.join('');
const els=[...book.querySelectorAll('.page')];
els.forEach((p,i)=>{if(i>0&&i<els.length-1)p.classList.add(i%2?'left':'right')});
const pf=new St.PageFlip(book,narrow?{width:400,height:600,size:'stretch',minWidth:260,maxWidth:600,minHeight:390,maxHeight:900,showCover:true,maxShadowOpacity:.45,mobileScrollSupport:false,usePortrait:true,flippingTime:800}:{width:640,height:480,size:'stretch',minWidth:300,maxWidth:1000,minHeight:225,maxHeight:750,showCover:true,maxShadowOpacity:.45,mobileScrollSupport:false,usePortrait:true,flippingTime:900});
pf.loadFromHTML(els);
const N=els.length,pg=document.getElementById('pg');
const bar=document.getElementById('progBar');
const show=()=>{const i=pf.getCurrentPageIndex();if(bar)bar.style.width=Math.round(100*(i+1)/N)+'%';const port=pf.getOrientation&&pf.getOrientation()==='portrait';
 pg.textContent=i==0?'Cover':i==N-1?'Back cover':port||i%2==0?`Page ${i+1} of ${N}`:`Pages ${i+1}–${Math.min(i+2,N)} of ${N}`};
pf.on('flip',show);pf.on('changeOrientation',show);show();
document.getElementById('next').onclick=()=>pf.flipNext();
document.getElementById('prev').onclick=()=>pf.flipPrev();
document.getElementById('first').onclick=()=>pf.flip(0);
document.getElementById('toc').onclick=()=>pf.flip(1);
document.getElementById('fs').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}};
book.addEventListener('click',e=>{const li=e.target.closest('#tocList li');if(li){e.stopPropagation();pf.flip(partStart[li.dataset.part])}},true);
document.addEventListener('keydown',e=>{if(document.body.classList.contains('textmode'))return;if(e.key==='ArrowRight')pf.flipNext();if(e.key==='ArrowLeft')pf.flipPrev()});
/* the same story as one plain page: for screen readers, slow phones and printing */
const tv=document.getElementById('txtView');
function textView(){if(tv.dataset.ok)return;tv.dataset.ok=1;let h=`<h1><small>The journey of</small> Deep Maths</h1><p class="sub">My child asked “why?” This is how I answered. · by Krishna Vani K</p>`;let part=0;
 L.forEach(e=>{if(e.part){part=e.part;h+=`<h2><span>Part ${e.part}</span>${e.title}</h2><p class="lead">${e.intro}</p>`;return}
  const im=e.pic||e.wide?`<img src="img/${e.pic||e.wide}.webp" alt="${e.alt||''}" loading="lazy">`:e.shots?`<div class="tshots">${e.shots.map(x=>`<img src="img/${x}.webp" alt="${ALT[x]||''}" loading="lazy">`).join('')}</div>`:e.timeline?`<div class="tshots">${e.timeline.map(([x,v,c])=>`<figure><img src="img/${x}.webp" alt="${ALT[x]||c}" loading="lazy"><figcaption><b>${v}:</b> ${c}</figcaption></figure>`).join('')}</div>`:e.evidence?`<img src="img/keyfix.webp" alt="${ALT.keyfix}" loading="lazy">`:'';
  h+=`<section>${e.kick?`<p class="kick">${e.kick}</p>`:''}<h3>${e.title}</h3>${e.shift?`<p class="shift">My thinking: <s>${e.shift[0]}</s> → <b>${e.shift[1]}</b></p>`:''}${im}${e.steps?`<dl class="st">${['What I tried','What went wrong','What I changed'].map((x,i)=>`<dt>${x}</dt><dd>${e.steps[i]}</dd>`).join('')}</dl>`:e.text}${e.bridge?`<p class="bridge">${e.bridge}</p>`:''}${e.learned?`<p class="learn"><b>${e.lab||'What I learned'}:</b> ${e.learned}</p>`:''}${e.live!=null?`<p><a href="${SITE}${e.live?'#'+e.live:''}" target="_blank" rel="noopener">${e.liveText||'See it live'} →</a></p>`:''}</section>`});
 h+=`<p class="end"><a href="${SITE}" target="_blank" rel="noopener">vanikk2010-jaykar.github.io/deep-maths</a></p>`;tv.innerHTML=h}
function mode(){const t=location.hash=='#text';document.body.classList.toggle('textmode',t);if(t){textView();window.scrollTo(0,0)}const b=document.getElementById('txt');b.textContent=t?'📖 Back to the book':'☰ Read as text';b.setAttribute('aria-pressed',t)}
document.getElementById('txt').onclick=()=>{location.hash=location.hash=='#text'?'':'text'};
window.addEventListener('hashchange',mode);mode();
window.__pf=pf;
})();
