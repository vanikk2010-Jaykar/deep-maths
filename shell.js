'use strict';
/* =====================================================================
   App shell: sidebar navigation, breadcrumb, search palette (Ctrl K),
   mobile drawer + tab bar, language picker, and the Today dashboard.
   ===================================================================== */
const IC={observe:'<circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/>',trial:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4v2h6V4M8.5 11l2 2 4-4M8.5 17h7"/>',which:'<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20"/><path d="M8 10h4M10 8v4"/>',map:'<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',relations:'<circle cx="6" cy="7" r="2.6"/><circle cx="18" cy="7" r="2.6"/><circle cx="12" cy="18" r="2.6"/><path d="M8.4 8.4l2.4 7.2M15.6 8.4l-2.4 7.2M8.6 7h6.8"/>',topics:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><circle cx="16.5" cy="16.5" r="3.5"/>',home:'<circle cx="12" cy="12" r="8"/><path d="M12 12l5-3"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
 all:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',revise:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',path:'<path d="M5 19c3 0 3-6 7-6s4-6 7-6"/><circle cx="5" cy="19" r="1.8"/><circle cx="19" cy="7" r="1.8"/>',practise:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',explore:'<circle cx="12" cy="12" r="8"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',ready:'<path d="M4 12l5 5L20 6"/><path d="M4 4h16v16H4z" opacity=".35"/>',start:'<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',mods:'<path d="M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z"/>',
 journey:'<path d="M5 19c3 0 3-6 7-6s4-6 7-6"/><circle cx="5" cy="19" r="1.8"/><circle cx="19" cy="7" r="1.8"/>',
 mistakes:'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',review:'<path d="M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
 coach:'<circle cx="12" cy="12" r="8"/><path d="M15 9l-2 4-4 2 2-4z"/>',mock:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
 practice:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',games:'<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 11v4M6 13h4"/><circle cx="16" cy="12" r=".8" fill="currentColor"/><circle cx="17.5" cy="14.5" r=".8" fill="currentColor"/>',
 _old_revise:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',videos:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',lab:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
 asha:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',check:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/>',
 pretest:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 10.5l2 2 3.5-4"/>',report:'<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
 teacher:'<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20l4-4 4 4"/>',lessons:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',activities:'<path d="M6 20l6-16 6 16M8.5 14h7"/><circle cx="12" cy="4" r="1.5"/>',qsets:'<path d="M4 6h10M4 12h10M4 18h10"/><path d="M17 5l1.5 1.5L21 4M17 11l1.5 1.5L21 10"/>'};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="ic">${IC[k]||''}</svg>`;
/* the child's menu: few items, in the order a child uses them. Extras live on two hub pages. */
const NAV=[
 {g:null,items:[['home','Today','#home']]},
 {g:'Learn',items:[['all','All lessons','#all'],['map','The big picture','#map']]},
 {g:null,items:[['explore','Explore','#explore'],['practise','Practise','#practise','due'],['report','My progress','#report']]},
 {g:'Stuck?',items:[['asha','Ask Asha Ma’am','#asha'],['check','Check my working','#check']]},
 {g:'For teachers',t:'fold',items:[['teacher','Classroom guide','#teacher'],['lessons','Lesson plans','#lessons'],['activities','Learn by doing','#activities'],['qsets','Question sets','#qsets'],['trial','Try it with children','#trial'],['observe','Watch children learn','#observe']]}];
/* pages reached from the hubs */
const HUBS={
 practise:{t:'Practise',d:'Choose how you want to practise. Today’s 5 is the most important; do it every day.',items:[
  ['review','Today’s 5','Five quick questions that bring back what you are about to forget.','#review'],
  ['coach','Coach','Practise one rule at a time, taught the way that suits your mistakes.','#coach'],
  ['mock','Mock test','50 questions in 60 minutes, like the real test. Builds your Coach plan.','#mock'],
  ['practice','Question bank','Every question from the book, by module and level.','#practice'],
  ['figures','Figure skills','Label it and Draw it yourself: find the rule in a figure, and draw the question.','#figures'],
  ['pretest','Find my hidden mistakes','True-or-false statements with “how sure are you?”. Finds ideas that feel right but are wrong.','#pretest'],
  ['games','Games','Quick games to practise the rules.','#games'],
  ['revise','Remember the rules','Short reminders of every rule, so nothing slips away.','#revise']]},
 explore:{t:'Explore',d:'Play with the ideas. See how the rules connect, find the right tool, and look at it in a new way.',items:[
  ['relations','How parts are related','What changes when one part changes, and which rules link them.','#relations'],
  ['which','Which formula do I need?','The clue words and pictures that tell you which rule to use.','#which'],
  ['start','How to read a circle figure','The S·C·A·N·C routine: what to look for before you start a question.','#start'],
  ['videos','Videos','Short videos that show why each rule is true.','#videos'],
  ['lab','3D lab','Turn real objects round and find the circles in them.','#lab'],
  ['mistakes','Common mistakes','The mistakes children make most often, and how to avoid them.','#mistakes'],
  ['pictures','Wrong ideas, in pictures','Each common wrong idea drawn next to what is true.','#pictures',()=>typeof figsHere=='function'&&figsHere().length>0]]}};
Object.assign(TXT,{startT:'How to read a circle figure',startD:'The S·C·A·N·C routine: what to look for before you start a question.',labD:'Turn real objects round and find the circles in them.'});
window.HUB_ROUTE=h=>{if(h=='all'){allView();return true}const H=HUBS[h];if(!H)return false;
 const own={start:[TXT.startT,TXT.startD],lab:[TXT.labT||'3D lab',TXT.labD]};
 VW().innerHTML=PG(H.t,H.d,`<div class="hub">${H.items.filter(x=>!x[4]||x[4]()).map(([k,t,d,href])=>own[k]?[k,own[k][0],own[k][1],href]:[k,t,d,href]).map(([k,t,d,href])=>`<a class="hub-c" href="${href}"><span class="hub-i">${ico(k)}</span><b>${t}</b><span>${d}</span></a>`).join('')}</div>`);return true};
/* which nav key a route belongs to */
function navKey(h){if(/^(lessons|activities|qsets)/.test(h))return h.split('-')[0];if(/^(chapters|chapter-|topics)/.test(h))return'topics';
 if(/^(all|ready|journey|m\d|deep-)/.test(h))return'all';if(/^revise/.test(h))return'practise';if(/^(start|videos|lab|mistakes|explore|relations|which)/.test(h))return'explore';
 if(/^(review|coach|mock|practice|games|pretest|practise)/.test(h))return'practise';return(h||'home').split('-')[0]}
const ring=p=>{const r=7,C=2*Math.PI*r;return`<svg viewBox="0 0 18 18" class="ring" aria-hidden="true"><circle cx="9" cy="9" r="${r}"/><circle cx="9" cy="9" r="${r}" class="rg" stroke-dasharray="${(C*p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 9 9)"/></svg>`};
function drawNav(){const due=typeof dueList=='function'?dueList().length:0;
 const item=([k,l,href,x])=>`<a href="${href}" class="s-a" data-k="${k}" title="${l}">${ico(k)}<span class="s-l">${l}</span>${x=='due'&&due?`<span class="s-badge" aria-label="${due} questions due in Today’s 5">${Math.min(due,9)}</span>`:''}</a>`;
 $('#sNav').innerHTML=NAV.map(G=>G.t=='fold'?`<details class="s-g s-fold" ${document.body.classList.contains('teacher')||/^#(teacher|lessons|activities|qsets|trial|observe)/.test(location.hash)?'open':''}><summary class="s-gh">${G.g}</summary>${G.items.map(item).join('')}</details>`
  :`<div class="s-g">${G.g?`<div class="s-gh">${G.g}</div>`:''}${G.items.map(item).join('')}</div>`).join('')}
function crumbFor(h){let m;const pg=(g,t)=>`<span class="cg">${g}</span><span class="cs" aria-hidden="true">/</span><b>${t}</b>`;if(/^ready/.test(h))return pg('Learn','Am I ready?');
 if(m=h.match(/^m(\d)(?:-(.+))?$/)){const M=MODS[+m[1]-1];const s=m[2]&&screens(+m[1]).find(x=>x.id==m[2]);return pg('Module '+M.n,M.title+(s?' · '+s.t:''))}
 if(/^start/.test(h))return pg('Explore',TXT.startT||'How to read a figure');if(m=h.match(/^deep-(m\dc\d+)/))return pg('Lesson',cinfo(m[1]).title);
 if(m=h.match(/^coach-(m\dc\d+)/))return pg('Coach',cinfo(m[1]).title);if(m=h.match(/^mistakes-(.+)/))return pg('Common mistakes',MISBY[m[1]]?MISBY[m[1]].title:m[1]);
 const T={figures:['Practise','Figure skills'],pictures:['Explore','Wrong ideas, in pictures'],trial:['For teachers','Try it with children'],which:['Explore','Which formula do I need?'],map:['Learn','The big picture'],relations:['Explore','How the parts are related'],all:['Learn','All lessons'],practise:['Practise','Practise'],explore:['Explore','Explore'],topics:['Geometry','All chapters'],chapters:['Geometry','All chapters'],chapter:['Geometry','Chapter preview'],welcome:['Deep Maths','Welcome'],home:['Today','Your day'],journey:['Learn','My path'],mistakes:['Explore','Common mistakes'],review:['Practise','Today’s 5'],coach:['Practise','Coach'],mock:['Practise','Mock test'],practice:['Practise','Question bank'],games:['Practise','Games'],
  revise:['Practise','Remember the rules'],videos:['Explore','Videos'],lab:['Explore','3D lab'],asha:['Stuck?','Ask Asha Ma’am'],check:['Stuck?','Check my working'],pretest:['Practise','Find my hidden mistakes'],report:['My progress','My report'],observe:['For teachers','Watch children learn'],teacher:['For teachers','Classroom guide'],lessons:['For teachers','Lesson plans'],activities:['For teachers','Learn by doing'],qsets:['For teachers','Question sets']};
 const k=Object.keys(T).find(k=>h==k||h.startsWith(k+'-'))||'home';return k=='home'?'<b>Today</b>':pg(T[k][0],T[k][1])}
/* a slim picture banner over the title of a few pages (pictures in pics/site) */
const PBAN={map:'tree',practice:'patterns',mock:'patterns',which:'layers',check:'desk'};
function addBanner(h){const B=PBAN[h];const v=VW();if(!B||!v||v.querySelector('.pban'))return;const h1=v.querySelector('h1');if(!h1)return;
 const ban=document.createElement('div');ban.className='pban';ban.style.backgroundImage=`url(pics/site/${B}.webp)`;
 const box=h1.closest('header.ph');if(box){box.replaceWith(ban);ban.appendChild(box);return}
 const lead=h1.nextElementSibling&&h1.nextElementSibling.matches('p')?h1.nextElementSibling:null;h1.before(ban);ban.appendChild(h1);if(lead)ban.appendChild(lead)}
function shellSync(h){h=h||(location.hash||'').slice(1)||'home';if(/^(teacher|lessons|activities|qsets|trial)/.test(h)&&!document.body.classList.contains('teacher')&&window.setMode){setMode('teacher');toast('Teacher mode is on: every module now shows its lesson plan')}drawNav();const k=navKey(h);
 $$('#sNav .s-a').forEach(a=>{const on=a.dataset.k==k;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const mm=h.match(/^m(\d)/);$$('#sNav .s-m').forEach(a=>a.classList.toggle('on',!!mm&&a.dataset.m==mm[1]));
 const TP=curTopic();document.body.classList.toggle('landing',h=='welcome'||/^(four-|about)/.test(h));document.body.dataset.route=h.split('-')[0];$('#crumb').innerHTML=(/^(topics|chapters|chapter-)/.test(h)?'':`<a class="cp" href="#topics" title="All topics">${TP.name}</a><span class="cs" aria-hidden="true">/</span>`)+crumbFor(h);const sw=$('#topicSw');if(sw)sw.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${topicGlyph(TP.glyph,TP.hue)}</svg><span><b>${TP.name}</b><small>${TP.grades||TP.grade} · change chapter</small></span>`;document.body.classList.toggle('compact',false);
 const tab={topics:'learn',home:'home',all:'learn',map:'learn',explore:'explore',practise:'practise',report:'me'}[k];
 $$('.tabs-m a').forEach(a=>a.classList.toggle('on',a.dataset.t==tab));closeSide();addBanner(h);
 const t=$('#crumb b');document.title=(t?t.textContent+' · ':'')+'Deep Maths'}
/* mobile drawer */
function openSide(){document.body.classList.add('side-open');$('#scrim').hidden=false;$('#menuBtn').setAttribute('aria-expanded','true');const a=$('#sNav .s-a');if(a)a.focus()}
function closeSide(){document.body.classList.remove('side-open');const s=$('#scrim');if(s)s.hidden=true;const b=$('#menuBtn');if(b)b.setAttribute('aria-expanded','false')}

/* ---------- search palette ---------- */
let PALX=null;
function palIndex(){if(PALX)return PALX;const L=[];
 NAV.forEach(G=>G.items.forEach(([k,l,href])=>{if(k!='mods')L.push({t:l,s:G.g||'Page',h:href})}));
 CHAPTERS.filter(c=>c.status=='live').forEach(c=>L.push({t:c.name,s:'Chapter · '+c.grade,h:c.status=='live'?'#chapters':'#chapter-'+c.id,x:c.covers.join(' ')}));
 MODS.forEach(m=>{L.push({t:`Module ${m.n}: ${m.title}`,s:'Module',h:'#m'+m.n});screens(m.n).forEach(x=>{if(x.i===undefined)L.push({t:x.t,s:'Module '+m.n,h:`#m${m.n}-${x.id}`})})});
 CKEYS.forEach(c=>{const I=cinfo(c);L.push({t:I.title,s:'Rule · Module '+I.n,h:(typeof DEEP!='undefined'&&DEEP[c])?'#deep-'+c:`#m${I.n}-c${I.i+1}`,x:tPlain(I.rule)+' '+tPlain(I.ask)});L.push({t:'Practise: '+I.title,s:'Coach',h:'#coach-'+c})});
 MISC.forEach(m=>L.push({t:m.title,s:'Common mistake · '+m.id,h:'#mistakes-'+m.id,x:m.think}));
 L.forEach(o=>o.k=(o.t+' '+(o.x||'')+' '+o.s).toLowerCase());return PALX=L}
function palFind(q){const L=palIndex();q=q.toLowerCase().trim();if(!q)return L.filter(o=>o.s!='Coach'&&o.s.indexOf('Module ')!=0).slice(0,9);
 const ws=q.split(/\s+/);return L.map(o=>{let s=0;ws.forEach(w=>{const i=o.k.indexOf(w);if(i<0)s-=100;else s+=(o.t.toLowerCase().indexOf(w)>=0?10:3)-(i/200)});if(o.t.toLowerCase().startsWith(q))s+=8;return[s,o]}).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,12).map(x=>x[1])}
function palOpen(){const P=$('#pal'),inp=$('#palIn'),ul=$('#palList');P.hidden=false;document.body.classList.add('noscroll');inp.value='';let sel=0,res=[];
 const draw=()=>{res=palFind(inp.value);sel=Math.min(sel,Math.max(0,res.length-1));ul.innerHTML=res.length?res.map((o,i)=>`<li role="option" id="po${i}" aria-selected="${i==sel}" data-i="${i}"><b>${tEsc(o.t)}</b><small>${tEsc(o.s)}</small></li>`).join(''):'<li class="pal-none">Nothing matches. Try one word, like “tangent”.</li>';inp.setAttribute('aria-activedescendant','po'+sel)};
 const go=o=>{palClose();if(o)location.hash=o.h.slice(1)};
 inp.oninput=()=>{sel=0;draw()};inp.onkeydown=e=>{if(e.key=='ArrowDown'){sel=Math.min(sel+1,res.length-1);draw();e.preventDefault()}else if(e.key=='ArrowUp'){sel=Math.max(sel-1,0);draw();e.preventDefault()}else if(e.key=='Enter'){go(res[sel])}else if(e.key=='Escape')palClose()};
 ul.onclick=e=>{const li=e.target.closest('[data-i]');if(li)go(res[+li.dataset.i])};P.onclick=e=>{if(e.target.id=='pal')palClose()};draw();setTimeout(()=>inp.focus(),20)}
function palClose(){$('#pal').hidden=true;document.body.classList.remove('noscroll');const b=$('#findBtn');if(b)b.focus({preventScroll:true})}

/* ---------- Today dashboard ---------- */
function dialSVG(){const N=MODS.length,R=96,cx=120,cy=120,gap=4;let parts='';
 MODS.forEach((m,i)=>{const a0=-90+i*360/N+gap/2,a1=-90+(i+1)*360/N-gap/2,p=modPct(m.n),pt=a=>[cx+R*Math.cos(a*Math.PI/180),cy+R*Math.sin(a*Math.PI/180)];
  const [x0,y0]=pt(a0),[x1,y1]=pt(a1),am=(a0+a1)/2,[lx,ly]=[cx+(R+20)*Math.cos(am*Math.PI/180),cy+(R+20)*Math.sin(am*Math.PI/180)];
  const d=`M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`,len=(a1-a0)*Math.PI*R/180;
  parts+=`<a href="#m${m.n}" aria-label="Module ${m.n}: ${tEsc(m.title)}, ${Math.round(p*100)}% done"><path d="${d}" class="dl-t"/><path d="${d}" class="dl-p" style="--len:${len.toFixed(1)};--on:${(len*p).toFixed(1)}"/><text x="${lx.toFixed(1)}" y="${(ly+4).toFixed(1)}" class="dl-n">${m.n}</text></a>`});
 const all=MODS.reduce((s,m)=>s+modPct(m.n),0)/N;
 return`<svg viewBox="0 0 240 240" class="dial" role="group" aria-label="Course progress: ${Math.round(all*100)}%">${parts}<circle cx="${cx}" cy="${cy}" r="62" class="dl-in"/><line x1="${cx}" y1="${cy}" x2="${cx+62*Math.cos((-90+360*all)*Math.PI/180)}" y2="${cy+62*Math.sin((-90+360*all)*Math.PI/180)}" class="dl-hand"/><circle cx="${cx}" cy="${cy}" r="4" class="dl-pin"/><text x="${cx}" y="${cy+30}" class="dl-pc">${Math.round(all*100)}%</text></svg>`}
/* ---------- All lessons: every lesson of the chapter on one page ---------- */
function allView(){const NS=nextStep(),R=ST.ready||{},ESS=CKEYS.filter(k=>!isXF(k)),tot=ESS.length,dn=ESS.filter(k=>ST.seen[k]).length,xft=CKEYS.length-tot,xfd=CKEYS.filter(k=>isXF(k)&&ST.seen[k]).length,ms=CKEYS.filter(k=>ST.chal&&ST.chal[k]).length;
 const card=M=>{const L=screens(M.n),all=L.filter(x=>x.i!==undefined),les=all.filter(x=>!x.xf),xl=all.filter(x=>x.xf),d=les.filter(x=>scrDone(M.n,x)).length,pct=Math.round(100*d/les.length);
  return`<article class="al-m" style="--mc:var(--tp)"><header><span class="al-no">${M.n}</span><div><h2>${M.title}</h2><p>${d} of ${les.length} essential understood${xl.length?` · ${xl.length} to explore further`:''}${les.filter(x=>ST.chal&&ST.chal['m'+M.n+'c'+(x.i+1)]).length?` · ${les.filter(x=>ST.chal&&ST.chal['m'+M.n+'c'+(x.i+1)]).length} mastered`:''}</p></div><span class="al-pc" aria-hidden="true">${ring(d/les.length)}</span></header>
   <ol class="al-l">${all.map(x=>{const k='m'+M.n+'c'+(x.i+1),ok=scrDone(M.n,x),nx=NS.h=='#m'+M.n+'-'+x.id;return`<li><a href="#m${M.n}-${x.id}" class="${ok?'dn':''} ${nx?'nx':''}"><span class="al-c ${ST.chal&&ST.chal[k]?'ms':''}" aria-hidden="true">${ST.chal&&ST.chal[k]?'★':ok?'✓':ST.vis['m'+M.n+'-'+x.id]?'•':x.i+1}</span><span class="al-t">${x.t}</span>${typeof figBadge=="function"?figBadge(k):""}${typeof xfTag=="function"?xfTag(k):""}${typeof kindTag=="function"?kindTag(k):""}${typeof curTag=="function"?curTag(k):""}${nx?'<span class="al-tag">Next</span>':ST.skip&&ST.skip[k]?'<span class="al-tag sk">Skipped</span>':''}<span class="sr">${ST.chal&&ST.chal[k]?' (mastered)':ok?' (understood)':ST.vis['m'+M.n+'-'+x.id]?' (started)':''}</span></a></li>`}).join('')}</ol>
   <footer><a class="btn sm alt" href="#m${M.n}-why">Why this matters</a><a class="btn sm" href="#m${M.n}-class">Practise this module</a></footer></article>`};
 VW().innerHTML=`<section class="simple al"><div class="al-top"><div><p class="td-hi">${TXT.name} · ${(typeof TOPIC=='function'&&TOPIC(TPK.cur).grades)||'Grade 7 · IIT Foundation'}</p><h1 class="ptitle">All lessons</h1><p class="lead">Essential journey: ${dn} of ${tot} lessons understood${ms?`, ${ms} mastered`:''}. Explore further: ${xfd} of ${xft} (optional). Tap any lesson to open it.</p></div>
  <a class="al-next" href="${NS.h}"><small>Your next step</small><b>${NS.t}</b><span>${NS.d}</span></a></div>
  <div class="al-start">
   <a class="al-s" href="#ready"><span class="al-si">${ico('ready')}</span><b>Am I ready?</b><span>${R.done?`Done${R.gaps&&R.gaps.length?` · ${R.gaps.length} refreshed`:' · all ready'}`:'A 5-minute check before Module 1'}</span></a>
   <a class="al-s" href="#revise"><span class="al-si">${ico('revise')}</span><b>Remember</b><span>Every rule in one place, with a memory trick</span></a>
   <a class="al-s" href="#practise"><span class="al-si">${ico('practise')}</span><b>Practise</b><span>Today’s 5, the Coach, mock tests and more</span></a></div>
  <div class="al-key"><p><span class="kd kd-C">Concept</span> what something is: its name and its definition <span class="kd kd-P">Property</span> what is always true, and why <span class="kd kd-S">Skill</span> how to use it in problems</p>
   <p><span class="lt lt-core">Grade 6–7</span> taught in school by Grade 7 <span class="lt lt-fdn">Grade 9–10</span> built here step by step, with any new tool refreshed first <span class="lt lt-ext">Extension</span> for children who want more</p>
   <p><span class="xf">Explore further</span> optional: the chapter is complete without these</p>
   <p><span class="al-c">•</span> started <span class="al-c dn">✓</span> understood (check passed) <span class="al-c ms">★</span> mastered (2 of 3 IIT Foundation challenges solved) · <a href="#map">See the big picture</a></p></div>
  <div class="al-grid">${MODS.map(card).join('')}</div></section>`}
window.allView=allView;
/* the one next step on the must-do path */
function nextStep(){if(!(ST.ready&&ST.ready.done))return{h:'#ready',t:'Am I ready?',d:'A 5-minute check of what you need from earlier grades.',first:1};
 for(const M of MODS){const x=screens(M.n).filter(s=>!s.ex&&!s.xf).find(s=>!scrDone(M.n,s));if(x)return{h:`#m${M.n}-${x.id}`,t:x.i!==undefined?`Lesson ${x.i+1}: ${x.t}`:x.t,d:`Module ${M.n} · ${M.title}`}}
 return{h:'#mock',t:'Mock test',d:'You have finished the essential journey. Test yourself, or try the Explore further lessons.'}}
window.nextStep=nextStep;
function todayView(){if(typeof mockStop=='function')mockStop();appSetCur(null);
 const hr=new Date().getHours(),hi=hr<12?'Good morning':hr<17?'Good afternoon':'Good evening';
 const last=ST.last,lastLbl=last?(()=>{const [p,id]=last.split('-');const n=p=='start'?0:+p.slice(1),s=screens(n).find(x=>x.id==id);return s?(n?'Module '+n+': ':'Start here: ')+s.t:''})():'';
 const due=dueList(),pre=TS.pre&&TS.pre.done,P=TS.plan,left=P?P.items.filter(c=>!cst(c).done):[],M=TS.mocks||[],W=statsWeek(),revDone=TS.rev&&TS.rev.day==dayKey()&&TS.rev.i>=TS.rev.items.length;
 const NS=nextStep();
 const steps=[
  {done:false,t:'Your next step',d:`${NS.t} <small>(${NS.d})</small>`,h:NS.h,b:'Go'},
  {done:revDone,t:'Today’s 5',d:revDone?`Done today: ${TS.rev.res.filter(Boolean).length} of 5 right.`:due.length?`${due.length} thing${due.length==1?' is':'s are'} due for a quick check.`:'Nothing due. Five warm-up questions keep you sharp.',h:'#review',b:revDone?'See result':'Start'},
  {done:P&&!left.length,t:'Coach',d:P?(left.length?`Next: ${cinfo(left[0]).title}. ${P.items.length-left.length} of ${P.items.length} fixed.`:'Every property in your plan is fixed.'):'Starts after your first mock test.',h:P&&left.length?'#coach-'+left[0]:'#coach',b:P&&left.length?'Continue':'Open'},
  {done:false,t:'Mock test '+(M.length+1),d:M.length?`Last score ${M[M.length-1].res.score} out of 150. A new paper checks what stuck.`:'50 questions in 60 minutes, like the real test. Your report builds the Coach plan.',h:'#mock',b:'Open'}];
 const notes=memActive().filter(n=>n.type=='misconception'&&!['fixed','done'].includes(n.st)).slice(0,4);
 VW().innerHTML=`<section class="npg today">
 <div class="td-hero"><div class="td-txt"><p class="td-hi">${hi}.</p><h1>${NS.first?TXT.hero:'Welcome back.'}</h1>
  <p class="td-lead">Your next step: <b>${NS.t}</b><br><small>${NS.d}</small></p>
  <div class="rowb"><a class="btn big" href="${NS.h}">${NS.first?'Start':'Continue'}</a><a class="btn big alt" href="#all">All lessons</a></div></div>
  <div class="td-dial">${dialSVG()}<p class="td-dl">${TXT.dial}</p></div></div>
 <div class="aud">
  <section class="aud-c"><h2>For you</h2><div class="aud-l"><a href="${NS.h}">${ico('home')}<span><b>Continue</b><small>${NS.t}</small></span></a><a href="#all">${ico('all')}<span><b>All lessons</b><small>Every lesson of the chapter</small></span></a><a href="#review">${ico('review')}<span><b>Today’s 5</b><small>Five quick questions</small></span></a><a href="#asha">${ico('asha')}<span><b>Ask Asha Ma’am</b><small>When you are stuck</small></span></a></div></section>
  <section class="aud-c"><h2>For parents</h2><div class="aud-l"><a href="#report">${ico('report')}<span><b>Progress report</b><small>What is done, and the mistakes being fixed</small></span></a><a href="#revise">${ico('revise')}<span><b>Remember</b><small>All the rules, to revise together</small></span></a><a href="#welcome">${ico('home')}<span><b>How the site teaches</b><small>The learning path, explained</small></span></a></div></section>
  <section class="aud-c"><h2>For teachers</h2><div class="aud-l"><a href="#teacher">${ico('teacher')}<span><b>Classroom guide</b><small>Lesson by lesson</small></span></a><a href="#lessons">${ico('lessons')}<span><b>Lesson plans</b><small>For every module</small></span></a><a href="#activities">${ico('activities')}<span><b>Learn by doing</b><small>${LABS.length} CBSE activities</small></span></a><a href="#qsets">${ico('qsets')}<span><b>Question sets</b><small>With answer keys</small></span></a></div></section></div>
 <div class="td-grid"><section class="td-plan"><h2>Your plan for today</h2><ol class="td-steps">${steps.map(s=>`<li class="${s.done?'dn':''}"><span class="td-mk" aria-hidden="true"></span><div><b>${s.t}</b><p>${s.d}</p></div><a class="btn sm ${s.done?'alt':''}" href="${s.h}">${s.b}</a></li>`).join('')}</ol></section>
  <aside class="td-side"><section class="td-box"><h2>This week</h2><div class="td-nums"><div><b>${W.n}</b><span>questions</span></div><div><b>${W.n?Math.round(100*W.r/W.n)+'%':'–'}</b><span>right</span></div><div><b>${ST.streak}</b><span>streak</span></div></div><a class="linka" href="#report">My report</a></section>
  <section class="td-box"><h2>Asha Ma’am is watching for</h2>${notes.length?`<ul class="td-notes">${notes.map(n=>`<li><span>${noteLabel(n)}</span><small>${n.st}</small></li>`).join('')}</ul>`:`<p class="intro">Nothing yet. ${pre?'Practise in the Coach and she will learn more.':'The mistakes check tells her where to start.'}</p>`}<a class="linka" href="#asha">Ask Asha Ma’am</a></section></aside></div></section>`;
 const d=$('.dial',VW());if(d)requestAnimationFrame(()=>d.classList.add('go'))}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded',()=>{
 applyTopic();
 const ls=$('#langSel');if(!LANG_ON()){const lb=ls.closest('.s-lang');if(lb)lb.hidden=true}ls.innerHTML=Object.entries(LANGS).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join('');ls.value=TS.lang||'en';
 ls.onchange=()=>{TS.lang=ls.value;tsSave();toast('Asha Ma’am will answer in '+LANGS[ls.value].n)};
 document.addEventListener('tsload',()=>{ls.value=TS.lang||'en';shellSync()});
 $('#menuBtn').onclick=()=>document.body.classList.contains('side-open')?closeSide():openSide();$('#scrim').onclick=closeSide;
 $('#findBtn').onclick=palOpen;$('#tBtn').onclick=()=>{const on=!document.body.classList.contains('teacher');setMode(on?'teacher':'student');toast(on?'Teacher mode is on: every module now shows its lesson plan':'Teacher mode is off')};if(window.setMode)setMode(ST.mode||'student');$('#tourBtn').onclick=()=>{closeSide();if(/^(welcome|chapters|chapter-)/.test(location.hash.slice(1)))location.hash='home';setTimeout(tourStart,400)};
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();$('#pal').hidden?palOpen():palClose()}
  else if(e.key=='/'&&!/input|textarea|select/i.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();palOpen()}
  else if(e.key=='Escape'){if(!$('#pal').hidden)palClose();closeSide()}});
 $('#sNav').addEventListener('click',e=>{const s=e.target.closest('summary');if(s&&!document.body.classList.contains('compact'))return;if(s&&document.body.classList.contains('compact')){e.preventDefault();location.hash='m1'}})});
