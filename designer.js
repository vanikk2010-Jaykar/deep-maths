'use strict';
/* =====================================================================
   Designer notes: a switch that shows WHY each part of the site is built
   the way it is, beside the part itself. Off by default; for parents,
   teachers and anyone reviewing the design. One note per kind of part on
   a page, so the page never fills with notes.
   Also: the "Ask Asha Ma'am" button shrinks to Asha's picture once the
   page scrolls, so it never covers buttons; lesson goals open by default.
   ===================================================================== */
const DN=[
 ['.l5-bq','Inquiry-based learning','Each lesson opens with a question the child wants answered, before any rule is given.'],
 ['.l5-goal','Backward design','The goal is written first. Every step and check in the lesson is built to reach it.'],
 ['.l5-path','Spiral curriculum','The core path first. The deeper steps come back to the same idea at a higher level.'],
 ['.l5-nav','CPA: concrete, pictorial, abstract','Each lesson moves from doing with hands, to the figure, to the rule and its formula.'],
 ['.qb','Constructivism','The child draws the figure himself and finds the hidden facts by doing, not by being told.'],
 ['.dw-say','Gagné: feedback and guidance','Asha Ma’am checks the drawing and guides one step at a time. Her hints point and name the rule; they never give the value.'],
 ['[data-a=th]','Inquiry-based learning · Gagné: guide the learning','One thought at a time. Each thought asks a question; none gives the answer away.',b=>b.parentElement],
 ['.fabtns [data-fa=sol]','Struggle first, solution last','The solution video opens only after every thinking step, or after a correct answer.',b=>b.parentElement],
 ['.wi','Misconceptions first','A wrong answer opens the wrong idea behind it, with a picture and a fix, so the thinking is corrected, not only the answer.'],
 ['.rulebox','Concept-based learning','The rule is learnt as an idea with its reason, not as a formula to remember.'],
 ['.fap','Gagné: present the content clearly','Each step names the rule, gives its formula, then works it out, while the figure draws the same part.']
];
const dnOn=()=>!!(typeof ST!='undefined'&&ST.dn);
function dnPaint(root){root=root||document.getElementById('view');if(!root)return;root.querySelectorAll('aside.dn').forEach(x=>x.remove());if(!dnOn())return;
 DN.forEach(([sel,tag,txt,anchor])=>{const el=root.querySelector(sel);if(!el)return;const at=anchor?anchor(el):el;if(!at||!at.parentNode)return;
  const n=document.createElement('aside');n.className='dn';n.setAttribute('role','note');n.innerHTML=`<b>${typeof uiIco=='function'?uiIco('note'):''} Designer note · ${tag}</b> ${txt}`;at.parentNode.insertBefore(n,at.nextSibling)})}
function dnUI(){const b=document.getElementById('dnBtn');if(b)b.setAttribute('aria-pressed',dnOn())}
document.addEventListener('DOMContentLoaded',()=>{
 /* the switch, beside "Bigger text" */
 const row=document.querySelector('.s-foot .s-row');if(row&&!document.getElementById('dnBtn')){row.insertAdjacentHTML('beforeend','<button id="dnBtn" class="s-chip" aria-pressed="false" title="Show why each part is designed this way">✎ Designer notes</button>');
  document.getElementById('dnBtn').onclick=()=>{ST.dn=!ST.dn;try{save()}catch(e){}dnUI();dnPaint();if(typeof toast=='function')toast(ST.dn?'Designer notes are on':'Designer notes are off')}}
 const links=document.querySelector('.s-foot .s-links');if(links&&!links.querySelector('[href="#about-project"]'))links.insertAdjacentHTML('afterbegin','<a href="#about-project">The design story</a>');
 dnUI();
 const v=document.getElementById('view');let t=0;
 if(v)new MutationObserver(ms=>{if(ms.every(m=>[...m.addedNodes].every(n=>n.nodeType==1&&n.matches&&n.matches('aside.dn'))))return;clearTimeout(t);t=setTimeout(()=>{dnPaint(v);dnGoals(v)},120)}).observe(v,{childList:true,subtree:true});
 /* the Ask Asha button: full at the top of a page, just Asha's picture once scrolled */
 const fab=()=>document.body.classList.toggle('fab-mini',window.scrollY>160);addEventListener('scroll',fab,{passive:true});fab()});
/* lesson goals open by default, in the words of backward design */
function dnGoals(root){root.querySelectorAll('details.l5-goal:not([data-dg])').forEach(d=>{d.dataset.dg='1';d.open=true;const s=d.querySelector('summary');if(s)s.innerHTML=(typeof uiIco=='function'?uiIco('goal'):'')+' By the end of this lesson, you can…'})}

/* phones: a bottom tab bar for the four places a child goes most, plus the full menu */
function tabBar(){if(document.getElementById('tabBar'))return;const H=h=>typeof tpHref=='function'?tpHref(h):'#'+h;
 const T=[['home','Today','goal'],['all','Lessons','note'],['practice','Questions','think'],['asha','Asha','hint']];
 const n=document.createElement('nav');n.id='tabBar';n.className='tabbar';n.setAttribute('aria-label','Main places');
 n.innerHTML=T.map(([h,t,i])=>`<a href="${H(h)}" data-tb="${h}">${typeof uiIco=='function'?uiIco(i):''}<span>${t}</span></a>`).join('')+`<button type="button" data-tb="menu" aria-label="Open the full menu">${'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'}<span>Menu</span></button>`;
 document.body.appendChild(n);n.querySelector('[data-tb=menu]').onclick=()=>{const m=document.getElementById('menuBtn');m&&m.click()};
 const mark=()=>{const h=(location.hash||'#home').slice(1).replace(/^[a-z0-9]+-(?=(home|all|practice|asha)$)/,'');n.querySelectorAll('a').forEach(a=>{const on=a.dataset.tb==h||(a.dataset.tb=='all'&&/^m\d/.test(h));a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  n.querySelectorAll('a').forEach(a=>a.href=H(a.dataset.tb))};
 addEventListener('hashchange',mark);mark()}
document.addEventListener('DOMContentLoaded',tabBar);
window.dnPaint=dnPaint;
