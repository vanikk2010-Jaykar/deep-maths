'use strict';
/* ===== Figure skills, and wrong ideas in pictures =====
   #figures  every Draw it and Label it task in the chapter, with what is done
   #pictures the Picture Library: each common wrong idea ✗ drawn next to what is true ✓
   figBadge(k) marks a lesson that has Draw it; figsFor(id) gives a mistake's pictures,
   shown in the lesson's "Watch out" step and on its Common mistakes page. */
const figHref=k=>{const m=String(k).match(/^m(\d+)c(\d+)$/);return m?`#m${m[1]}-c${m[2]}`:'#all'};
const figName=k=>{try{const I=cinfo(k);return`${I.n}.${+String(k).slice(3)} ${I.title}`}catch(e){return k}};
const hasDraw=k=>typeof DRAW!='undefined'&&!!DRAW[k];
const hasLabel=k=>typeof LBL!='undefined'&&!!LBL[k];
function figBadge(k){if(!hasDraw(k))return'';const d=ST.drawn&&ST.drawn[k];
 return`<span class="fg-b${d?' ok':''}" title="This lesson has Draw it yourself">✏️ Draw it${d?' ✓':''}</span>`}
/* open a lesson at one step: lessonMount reads ST.jump */
function figGo(k,id){ST.jump={k,id};save();location.hash=figHref(k).slice(1)}
function figuresView(){const D=CKEYS.filter(hasDraw),Lb=CKEYS.filter(hasLabel);
 const row=(k,id,done,what)=>`<li><button type="button" class="fg-r${done?' dn':''}" data-k="${k}" data-id="${id}"><span class="fg-c" aria-hidden="true">${done?'✓':'○'}</span><span class="fg-t">${tEsc(figName(k))}</span><small>${what}${done?' · done':''}</small></button></li>`;
 const dd=D.filter(k=>ST.drawn&&ST.drawn[k]).length,ld=Lb.filter(k=>ST.lbl&&ST.lbl[k]).length;
 VW().innerHTML=PG('Figure skills','Many children understand a rule but cannot find it in a figure, or cannot draw the figure a question describes. These tasks practise exactly that.',
  `${D.length?`<section class="fg-s"><h2>✏️ Draw it yourself <span>${dd} of ${D.length} done</span></h2><p class="intro">Read the question, picture it, then draw it and put the numbers on it. Asha Ma’am checks your figure.</p><ul class="fg-l">${D.map(k=>row(k,'draw',ST.drawn&&ST.drawn[k],DRAW[k].kind?'Build the solid':'Draw the figure')).join('')}</ul></section>`:''}
   ${Lb.length?`<section class="fg-s"><h2>🏷️ Label it <span>${ld} of ${Lb.length} done</span></h2><p class="intro">Drag each word, or each number, onto the right part of the figure.</p><ul class="fg-l">${Lb.map(k=>{const num=LBL[k].mode=='num';return row(k,num?'given':'label',ST.lbl&&ST.lbl[k],num?'Put the numbers on it':'Name the parts')}).join('')}</ul></section>`:''}
   ${!D.length&&!Lb.length?'<p>This chapter has no figure tasks yet.</p>':''}`);
 VW().onclick=e=>{const b=e.target.closest('.fg-r');if(b)figGo(b.dataset.k,b.dataset.id)}}
/* the wrong-idea pictures that belong to this chapter's common mistakes */
const figsHere=()=>typeof FIGLIB=='undefined'||typeof MISBY=='undefined'?[]:FIGLIB.filter(e=>MISBY[e.m]);
function figsFor(id){if(typeof FIGLIB=='undefined'||typeof figCard!='function')return'';const F=FIGLIB.filter(e=>e.m==id);
 return F.length?`<div class="fg-pics"><p class="fg-ph">See it in a picture</p>${F.map(e=>figCard(e,{bare:1})).join('')}</div>`:''}
function picturesView(){const F=figsHere();
 VW().innerHTML=PG('Wrong ideas, in pictures','Each picture puts a common wrong idea ✗ next to what is true ✓. Look at the ✗ first: can you see why it feels right?',
  F.length?`<div class="fg-gal">${F.map(e=>`${figCard(e)}<p class="fg-more"><a href="#mistakes-${e.m}">Read about this mistake →</a></p>`).join('')}</div>`:'<p>This chapter has no pictures of wrong ideas yet. Its common mistakes are under <a href="#mistakes">Common mistakes</a>.</p>')}
function FIG_ROUTE(h){if(h=='figures'){figuresView();return true}if(h=='pictures'){picturesView();return true}return false}
if(typeof IC!='undefined')Object.assign(IC,{
 figures:'<path d="M4 20l4-1 10-10-3-3L5 16z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M13.5 7.5l3 3" stroke="currentColor" stroke-width="1.8"/>',
 pictures:'<rect x="3" y="5" width="8" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="13" y="5" width="8" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 10l4 4M9 10l-4 4" stroke="currentColor" stroke-width="1.6"/><path d="M15 12l2 2 3-4" fill="none" stroke="currentColor" stroke-width="1.6"/>'});
window.figBadge=figBadge;window.figsFor=figsFor;window.figsHere=figsHere;window.FIG_ROUTE=FIG_ROUTE;
