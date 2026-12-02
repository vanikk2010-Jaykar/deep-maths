'use strict';
/* =====================================================================
   App shell: sidebar navigation, breadcrumb, search palette (Ctrl K),
   mobile drawer + tab bar, language picker, and the Today dashboard.
   ===================================================================== */
const IC={topics:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><circle cx="16.5" cy="16.5" r="3.5"/>',home:'<circle cx="12" cy="12" r="8"/><path d="M12 12l5-3"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
 start:'<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',mods:'<path d="M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z"/>',
 journey:'<path d="M5 19c3 0 3-6 7-6s4-6 7-6"/><circle cx="5" cy="19" r="1.8"/><circle cx="19" cy="7" r="1.8"/>',
 mistakes:'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',review:'<path d="M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
 coach:'<circle cx="12" cy="12" r="8"/><path d="M15 9l-2 4-4 2 2-4z"/>',mock:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
 practice:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',games:'<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 11v4M6 13h4"/><circle cx="16" cy="12" r=".8" fill="currentColor"/><circle cx="17.5" cy="14.5" r=".8" fill="currentColor"/>',
 revise:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',videos:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',lab:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
 asha:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',check:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/>',
 pretest:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 10.5l2 2 3.5-4"/>',report:'<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
 teacher:'<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20l4-4 4 4"/>'};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="ic">${IC[k]||''}</svg>`;
const NAV=[
 {g:null,items:[['topics','All chapters','#chapters'],['home','Today','#home']]},
 {g:'Learn',items:[['start','Start here','#start'],['mods','Modules','#m1','mods'],['journey','Journey map','#journey'],['mistakes','Common mistakes','#mistakes']]},
 {g:'Practise',items:[['review','Today’s 5','#review','due'],['coach','Coach','#coach'],['mock','Mock test','#mock'],['practice','Question bank','#practice'],['games','Games','#games']]},
 {g:'Revise',items:[['revise','Quick revision','#revise'],['videos','Videos','#videos'],['lab','3D lab','#lab']]},
 {g:'Asha Ma’am',items:[['asha','Ask Asha Ma’am','#asha'],['check','Check my working','#check']]},
 {g:'Me',items:[['pretest','Find my mistakes','#pretest'],['report','My report','#report']]},
 {g:'Teacher',t:1,items:[['teacher','Teacher plan','#teacher']]}];
/* which nav key a route belongs to */
function navKey(h){if(/^(chapters|chapter-|topics)/.test(h))return'topics';if(/^m\d/.test(h))return'mods';if(/^start/.test(h))return'start';if(/^deep-/.test(h))return'mods';if(/^coach/.test(h))return'coach';if(/^mock/.test(h))return'mock';
 if(/^pretest/.test(h))return'pretest';if(/^mistakes/.test(h))return'mistakes';return h||'home'}
const ring=p=>{const r=7,C=2*Math.PI*r;return`<svg viewBox="0 0 18 18" class="ring" aria-hidden="true"><circle cx="9" cy="9" r="${r}"/><circle cx="9" cy="9" r="${r}" class="rg" stroke-dasharray="${(C*p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 9 9)"/></svg>`};
function drawNav(){const due=typeof dueList=='function'?dueList().length:0;
 $('#sNav').innerHTML=NAV.map(G=>`<div class="s-g ${G.t?'t-only':''}">${G.g?`<div class="s-gh">${G.g}</div>`:''}${G.items.map(([k,l,href,x])=>x=='mods'?
  `<details class="s-mods" ${/^#m\d/.test(location.hash)?'open':''}><summary class="s-a" data-k="mods" title="${l}">${ico(k)}<span class="s-l">${l}</span></summary><div class="s-ml">${MODS.map(m=>`<a href="#m${m.n}" class="s-m" data-m="${m.n}" title="Module ${m.n}: ${tEsc(m.title)}">${ring(modPct(m.n))}<span>${m.n}. ${m.title}</span></a>`).join('')}</div></details>`
  :`<a href="${href}" class="s-a" data-k="${k}" title="${l}">${ico(k)}<span class="s-l">${l}</span>${x=='due'&&due?`<span class="s-badge" aria-label="${due} due">${Math.min(due,9)}</span>`:''}</a>`).join('')}</div>`).join('')}
function crumbFor(h){let m;const pg=(g,t)=>`<span class="cg">${g}</span><span class="cs" aria-hidden="true">/</span><b>${t}</b>`;
 if(m=h.match(/^m(\d)(?:-(.+))?$/)){const M=MODS[+m[1]-1];const s=m[2]&&screens(+m[1]).find(x=>x.id==m[2]);return pg('Module '+M.n,M.title+(s?' · '+s.t:''))}
 if(/^start/.test(h))return pg('Learn','Start here');if(m=h.match(/^deep-(m\dc\d+)/))return pg('Lesson',cinfo(m[1]).title);
 if(m=h.match(/^coach-(m\dc\d+)/))return pg('Coach',cinfo(m[1]).title);if(m=h.match(/^mistakes-(.+)/))return pg('Common mistakes',MISBY[m[1]]?MISBY[m[1]].title:m[1]);
 const T={topics:['Geometry','All chapters'],chapters:['Geometry','All chapters'],chapter:['Geometry','Chapter preview'],welcome:['Deep Maths','Welcome'],home:['Today','Your day'],journey:['Learn','Journey map'],mistakes:['Learn','Common mistakes'],review:['Practise','Today’s 5'],coach:['Practise','Coach'],mock:['Practise','Mock test'],practice:['Practise','Question bank'],games:['Practise','Games'],
  revise:['Revise','Quick revision'],videos:['Revise','Videos'],lab:['Revise','3D lab'],asha:['Asha Ma’am','Ask Asha Ma’am'],check:['Asha Ma’am','Check my working'],pretest:['Me','Find my mistakes'],report:['Me','My report'],teacher:['Teacher','Teacher plan']};
 const k=Object.keys(T).find(k=>h==k||h.startsWith(k+'-'))||'home';return k=='home'?'<b>Today</b>':pg(T[k][0],T[k][1])}
function shellSync(h){h=h||(location.hash||'').slice(1)||'home';drawNav();const k=navKey(h);
 $$('#sNav .s-a').forEach(a=>{const on=a.dataset.k==k;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const mm=h.match(/^m(\d)/);$$('#sNav .s-m').forEach(a=>a.classList.toggle('on',!!mm&&a.dataset.m==mm[1]));
 const TP=curTopic();document.body.classList.toggle('landing',h=='welcome');document.body.dataset.route=h.split('-')[0];$('#crumb').innerHTML=(/^(topics|chapters|chapter-)/.test(h)?'':`<a class="cp" href="#topics" title="All topics">${TP.name}</a><span class="cs" aria-hidden="true">/</span>`)+crumbFor(h);const sw=$('#topicSw');if(sw)sw.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${topicGlyph(TP.glyph,TP.hue)}</svg><span><b>${TP.name}</b><small>${TP.grades||TP.grade} · change chapter</small></span>`;document.body.classList.toggle('compact',/^(m\d|start)/.test(h));
 const tab={topics:'learn',home:'home',start:'learn',mods:'learn',journey:'learn',mistakes:'learn',review:'practise',coach:'practise',mock:'practise',practice:'practise',games:'practise',asha:'asha',check:'asha',pretest:'me',report:'me'}[k];
 $$('.tabs-m a').forEach(a=>a.classList.toggle('on',a.dataset.t==tab));closeSide();
 const t=$('#crumb b');document.title=(t?t.textContent+' · ':'')+'Deep Maths'}
/* mobile drawer */
function openSide(){document.body.classList.add('side-open');$('#scrim').hidden=false;$('#menuBtn').setAttribute('aria-expanded','true');const a=$('#sNav .s-a');if(a)a.focus()}
function closeSide(){document.body.classList.remove('side-open');const s=$('#scrim');if(s)s.hidden=true;const b=$('#menuBtn');if(b)b.setAttribute('aria-expanded','false')}

/* ---------- search palette ---------- */
let PALX=null;
function palIndex(){if(PALX)return PALX;const L=[];
 NAV.forEach(G=>G.items.forEach(([k,l,href])=>{if(k!='mods')L.push({t:l,s:G.g||'Page',h:href})}));
 CHAPTERS.forEach(c=>L.push({t:c.name,s:'Chapter · '+c.grade,h:c.status=='live'?'#chapters':'#chapter-'+c.id,x:c.covers.join(' ')}));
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
 return`<svg viewBox="0 0 240 240" class="dial" role="img" aria-label="Course progress: ${Math.round(all*100)}%">${parts}<circle cx="${cx}" cy="${cy}" r="62" class="dl-in"/><line x1="${cx}" y1="${cy}" x2="${cx+62*Math.cos((-90+360*all)*Math.PI/180)}" y2="${cy+62*Math.sin((-90+360*all)*Math.PI/180)}" class="dl-hand"/><circle cx="${cx}" cy="${cy}" r="4" class="dl-pin"/><text x="${cx}" y="${cy+30}" class="dl-pc">${Math.round(all*100)}%</text></svg>`}
function todayView(){if(typeof mockStop=='function')mockStop();appSetCur(null);
 const hr=new Date().getHours(),hi=hr<12?'Good morning':hr<17?'Good afternoon':'Good evening';
 const last=ST.last,lastLbl=last?(()=>{const [p,id]=last.split('-');const n=p=='start'?0:+p.slice(1),s=screens(n).find(x=>x.id==id);return s?(n?'Module '+n+': ':'Start here: ')+s.t:''})():'';
 const due=dueList(),pre=TS.pre&&TS.pre.done,P=TS.plan,left=P?P.items.filter(c=>!cst(c).done):[],M=TS.mocks||[],W=statsWeek(),revDone=TS.rev&&TS.rev.day==dayKey()&&TS.rev.i>=TS.rev.items.length;
 const steps=[
  {done:pre,t:'Find my hidden mistakes',d:pre?`Done. ${TS.pre.bel} firm belief${TS.pre.bel==1?'':'s'} and ${TS.pre.gap} gap${TS.pre.gap==1?'':'s'} found.`:'20 true-or-false statements, about 8 minutes. Asha Ma’am learns what to watch for.',h:pre?'#pretest':'#pretest',b:pre?'See results':'Start'},
  {done:revDone,t:'Today’s 5',d:revDone?`Done today: ${TS.rev.res.filter(Boolean).length} of 5 right.`:due.length?`${due.length} thing${due.length==1?' is':'s are'} due for a quick check.`:'Nothing due. Five warm-up questions keep you sharp.',h:'#review',b:revDone?'See result':'Start'},
  {done:P&&!left.length,t:'Coach',d:P?(left.length?`Next: ${cinfo(left[0]).title}. ${P.items.length-left.length} of ${P.items.length} fixed.`:'Every property in your plan is fixed.'):'Starts after your first mock test.',h:P&&left.length?'#coach-'+left[0]:'#coach',b:P&&left.length?'Continue':'Open'},
  {done:false,t:'Mock test '+(M.length+1),d:M.length?`Last score ${M[M.length-1].res.score} out of 150. A new paper checks what stuck.`:'50 questions in 60 minutes, like the real test. Your report builds the Coach plan.',h:'#mock',b:'Open'}];
 const notes=memActive().filter(n=>n.type=='misconception'&&!['fixed','done'].includes(n.st)).slice(0,4);
 VW().innerHTML=`<section class="npg today">
 <div class="td-hero"><div class="td-txt"><p class="td-hi">${hi}.</p><h1>${last?'Pick up where you stopped.':'Let’s learn circles, one idea at a time.'}</h1>
  <p class="td-lead">${last?`You were on <b>${lastLbl}</b>.`:'Every rule has an animation, a figure you can drag, and Asha Ma’am to ask when you get stuck.'}</p>
  <div class="rowb">${last?`<a class="btn big" href="#${last}">Continue</a><a class="btn big alt" href="#journey">Journey map</a>`:`<a class="btn big" href="#start">Start here</a><a class="btn big alt" href="#pretest">Find my hidden mistakes first</a>`}</div></div>
  <div class="td-dial">${dialSVG()}<p class="td-dl">Seven modules round the circle. Tap one to open it.</p></div></div>
 <div class="td-grid"><section class="td-plan"><h2>Your plan for today</h2><ol class="td-steps">${steps.map(s=>`<li class="${s.done?'dn':''}"><span class="td-mk" aria-hidden="true"></span><div><b>${s.t}</b><p>${s.d}</p></div><a class="btn sm ${s.done?'alt':''}" href="${s.h}">${s.b}</a></li>`).join('')}</ol></section>
  <aside class="td-side"><section class="td-box"><h2>This week</h2><div class="td-nums"><div><b>${W.n}</b><span>questions</span></div><div><b>${W.n?Math.round(100*W.r/W.n)+'%':'–'}</b><span>right</span></div><div><b>${ST.streak}</b><span>streak</span></div></div><a class="linka" href="#report">My report</a></section>
  <section class="td-box"><h2>Asha Ma’am is watching for</h2>${notes.length?`<ul class="td-notes">${notes.map(n=>`<li><span>${noteLabel(n)}</span><small>${n.st}</small></li>`).join('')}</ul>`:`<p class="intro">Nothing yet. ${pre?'Practise in the Coach and she will learn more.':'The mistakes check tells her where to start.'}</p>`}<a class="linka" href="#asha">Ask Asha Ma’am</a></section></aside></div></section>`;
 const d=$('.dial',VW());if(d)requestAnimationFrame(()=>d.classList.add('go'))}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded',()=>{
 applyTopic();
 const ls=$('#langSel');ls.innerHTML=Object.entries(LANGS).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join('');ls.value=TS.lang||'en';
 ls.onchange=()=>{TS.lang=ls.value;tsSave();toast('Asha Ma’am will answer in '+LANGS[ls.value].n)};
 document.addEventListener('tsload',()=>{ls.value=TS.lang||'en';shellSync()});
 $('#menuBtn').onclick=()=>document.body.classList.contains('side-open')?closeSide():openSide();$('#scrim').onclick=closeSide;
 $('#findBtn').onclick=palOpen;$('#tourBtn').onclick=()=>{closeSide();if(/^(welcome|chapters|chapter-)/.test(location.hash.slice(1)))location.hash='home';setTimeout(tourStart,400)};
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();$('#pal').hidden?palOpen():palClose()}
  else if(e.key=='/'&&!/input|textarea|select/i.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();palOpen()}
  else if(e.key=='Escape'){if(!$('#pal').hidden)palClose();closeSide()}});
 $('#sNav').addEventListener('click',e=>{const s=e.target.closest('summary');if(s&&!document.body.classList.contains('compact'))return;if(s&&document.body.classList.contains('compact')){e.preventDefault();location.hash='m1'}})});
