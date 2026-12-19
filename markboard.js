'use strict';
/* ===== Mark the solid: the board for Surface area and volume =====
   The same idea as the Circles board (board.js), made for solids:
   1 Solid  – for a word problem the child first picks the solid (or solids) the words describe.
   2 Mark   – Asha Ma’am draws the solid; the child taps each part (l, b, h, r, slant …) and writes
              what the question gives, or ? for what must be found. The drawing shows the child’s own words.
   3 Find   – the hidden facts, one at a time (outer length, slant height, area of the base …).
              Each one is checked; its rule is named only after the child has found it.
   Facts live in QSV (topics/sav7/qsv.js), keyed by the book reference. Work is saved in ST.mb. */
(function(){
const KIND={box:['Cuboid',['l','b','h','d','t']],cube:['Cube',['a','d']],cyl:['Cylinder',['r','d','h']],cone:['Cone',['r','d','h','l']],
 sph:['Sphere',['r','d']],hemi:['Hemisphere',['r','d']],pipe:['Pipe (hollow cylinder)',['R','r','h','t']],prism:['Prism',['a','h']],pyr:['Pyramid',['a','h']]};
const PART={l:'length',b:'breadth',h:'height',d:'diagonal',t:'thickness',a:'edge',r:'radius',R:'outer radius'};
const partName0=(k,p)=>k=='cyl'||k=='sph'||k=='hemi'||k=='cone'?({r:'radius',d:'diameter',h:'height',l:'slant height'}[p]):k=='pipe'?({R:'outer radius',r:'inner radius',h:'length',t:'thickness'}[p]):k=='prism'||k=='pyr'?({a:'side of the base',h:'height'}[p]):PART[p]||p;
/* a solid can rename a part for its question (the b of a wall is its thickness) */
const partName=(k,p,S)=>(S&&S.pn&&S.pn[p])||partName0(k,p);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IC=k=>typeof uiIco=='function'?uiIco(k):'';
const on=q=>!!(q&&q.ref&&typeof QSV!='undefined'&&QSV[q.ref]&&typeof TPK!='undefined'&&TPK.cur=='sav7'&&/practice(-|$)/.test(location.hash));
const st=q=>{ST.mb=ST.mb||{};return ST.mb[q.ref]=ST.mb[q.ref]||{pick:[],marks:{},found:{}}};
const keep=()=>{try{save()}catch(e){}};
const vOK=(t,v)=>window.QB&&QB.vOK?QB.vOK(t,v):String(t).trim()==String(v);
const keyOf=(F,i,p)=>F.s.length>1?(i+1)+'.'+p:p;
const solidName=(F,i)=>F.s[i].n||(F.s.length>1?'solid '+(i+1):'the solid');
/* ---------- the drawing, with the child's own words on each part ---------- */
function draw(F,i,marks){const S=F.s[i],d=S.d||{},lab=p=>{const t=marks[keyOf(F,i,p)];return t?p+' = '+t:p},o={w:230,h:180};
 try{switch(S.k){
  case'box':return fBox(d.l||6,d.b||4,d.h||3,Object.assign({lbl:{l:lab('l'),b:lab('b'),h:lab('h')}},o)).raw;
  case'cube':return fBox(d.a||4,d.a||4,d.a||4,Object.assign({lbl:{l:lab('a'),b:'',h:''}},o)).raw;
  case'cyl':return fCyl(d.r||3,d.h||6,{r:lab('r'),h:lab('h')},o).raw;
  case'cone':return fCone(d.r||3,d.h||6,{r:lab('r'),h:lab('h'),l:lab('l')},o).raw;
  case'sph':return fSph(d.r||3,{r:lab('r')},o).raw;
  case'hemi':return fHemi(d.r||3,{r:lab('r')},o).raw;
  case'pipe':return fPipe(d.R||4,d.r||3,d.h||7,{R:lab('R'),r:lab('r'),h:lab('h')},o).raw;
  case'prism':return fSol(SOL.prism(d.base||ngonSide(3,3),d.h||5),o).raw;
  case'pyr':return fSol(SOL.pyramid(d.base||ngonSide(4,3),d.h||4),o).raw}}catch(e){return''}return''}
/* ---------- the check ---------- */
function check(q){const F=QSV[q.ref],B=st(q),pick=[],giv=[],fnd=[];
 if(F.pick)F.s.forEach((S,i)=>pick.push([B.pick[i]==S.k,i]));
 (F.g||[]).forEach(g=>{const t=B.marks[g.p];giv.push([t!=null&&t!==''&&vOK(t,g.v),g])});
 (F.p||[]).forEach((f,i)=>{const t=B.found[i];fnd.push([t!=null&&t!==''&&vOK(t,f.v),f,i])});
 return{pick,giv,fnd,F}}
const ruleOf=f=>(f.r&&typeof R_!='undefined'&&R_[f.r])||'Which rule from this chapter fits here?';
/* ---------- the board ---------- */
function open(card,q){if(card.querySelector('.mb'))return card.querySelector('.mb');
 const F=QSV[q.ref],h=document.createElement('div');h.className='mb';const tools=card.querySelector('.qc-think .qc-tools');tools.parentNode.insertBefore(h,tools.nextSibling);
 h._u={step:F.pick&&!st(q).pick.every((k,i)=>k==F.s[i]&&F.s[i].k)?'solid':'mark',cur:null,hint:{}};
 if(F.pick&&st(q).pick.length==F.s.length&&st(q).pick.every((k,i)=>k==F.s[i].k))h._u.step='mark';
 h.addEventListener('click',e=>click(e,h,q));h.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.matches('input')){e.preventDefault();const b=e.target.closest('[data-row]')||e.target.closest('.mb-ask');if(b){const ok=b.querySelector('[data-ok]');ok&&ok.click()}}});
 paint(h,q);return h}
function paint(h,q){const F=QSV[q.ref],B=st(q),u=h._u,R=check(q);
 const pickOK=!F.pick||R.pick.every(x=>x[0]),gN=R.giv.filter(x=>x[0]).length,fN=R.fnd.filter(x=>x[0]).length;
 if(!pickOK&&u.step!='solid')u.step='solid';
 const steps=(F.pick?[['solid','Solid']]:[]).concat([['mark','Mark'],['find','Find']]);
 let body='';
 if(u.step=='solid'){
  body=`<p class="mb-cap">${F.s.length>1?`This question has ${F.s.length} solids. Pick them in the order the question tells you about them.`:'Read the question. Which solid does it describe?'}</p>`+
   F.s.map((S,i)=>`<div class="mb-pick" role="group" aria-label="${esc(F.s.length>1?'Solid '+(i+1):'The solid')}">${F.s.length>1?`<b>Solid ${i+1}:</b>`:''}${Object.entries(KIND).map(([k,[nm]])=>`<button class="mb-k" data-pick="${i}:${k}" aria-pressed="${B.pick[i]==k}">${nm}</button>`).join('')}</div>`).join('')+
   (B.pick.length&&!pickOK?`<p class="mb-no">${B.pick.some((k,i)=>k&&k!=F.s[i].k)?'Not quite. Find the words in the question that tell you the shape.':''}</p>`:'');
 }else if(u.step=='mark'){
  body=`<p class="mb-cap">Tap a part. Write what the question says about it, or <b>?</b> if you must find it.</p><div class="mb-figs">`+
   F.s.map((S,i)=>`<figure class="mb-fig"><svg viewBox="0 0 230 180" class="geo" role="img" aria-label="${esc(KIND[S.k][0])}">${draw(F,i,B.marks)}</svg><figcaption>${esc(F.s.length>1?(i+1)+'. '+(S.n||KIND[S.k][0]):(S.n||KIND[S.k][0]))}</figcaption>
    <div class="mb-parts">${KIND[S.k][1].filter(p=>!(S.only)||S.only.includes(p)).map(p=>{const k=keyOf(F,i,p),t=B.marks[k];return`<button class="mb-pt${t?' has':''}" data-part="${k}" aria-label="${esc(partName(S.k,p,S))}${t?': '+esc(t):''}">${p}${t?` = ${esc(t)}`:''}</button>`}).join('')}</div></figure>`).join('')+`</div>`+
   (u.cur?`<div class="mb-ask"><label>${(()=>{const S=F.s[u.cur.includes('.')?+u.cur.split('.')[0]-1:0];return esc(partName(S.k,u.cur.split('.').pop(),S))})()} <input class="mb-in" value="${esc(B.marks[u.cur]||'')}" placeholder="e.g. 14 cm, ?, 2r" aria-label="Write the ${esc(u.cur)}"></label> <button class="btn sm" data-ok data-save="${u.cur}">OK</button> <button class="btn sm alt" data-clear="${u.cur}">Clear</button></div>`:'');
 }else{
  const next=R.fnd.findIndex(x=>!x[0]);
  body=`<p class="mb-cap">Now find what the rules give, one at a time.</p><ol class="mb-find">`+R.fnd.map(([ok,f,i])=>{
   if(ok)return`<li class="ok">${IC('check')} <b>${esc(f.q)}</b> = ${esc(B.found[i])}<small>${esc(f.why)} <i>Rule: ${esc(ruleOf(f))}</i></small></li>`;
   if(i>next)return`<li class="later">${esc(f.q)}: <i>next</i></li>`;
   const hl=u.hint[i]||0,tried=B.found[i]!=null&&B.found[i]!=='';
   return`<li data-row="${i}"><b>Find ${esc(f.q)}</b><div class="mb-row"><input class="mb-in" value="${esc(B.found[i]||'')}" aria-label="${esc(f.q)}"> <button class="btn sm" data-ok data-find="${i}">Check</button> <button class="btn sm alt" data-hint="${i}">${IC('hint')} Hint</button></div>${tried?'<p class="mb-no">Not yet. Look again at your marks, then try once more.</p>':''}${hl>0?`<p class="mb-h">${esc(f.look)}</p>`:''}${hl>1?`<p class="mb-h"><b>Rule:</b> ${esc(ruleOf(f))}</p>`:''}</li>`}).join('')+`</ol>`;
  if(R.fnd.length&&R.fnd.every(x=>x[0]))body+=`<p class="mb-done">${IC('check')} You found every fact. Now answer the question below.</p>`;
 }
 const all=pickOK&&gN==R.giv.length&&fN==R.fnd.length;
 if(all&&typeof award=='function'&&!B.paid){B.paid=1;award(5,'mb'+q.ref);keep()}
 h.innerHTML=`<div class="qb-steps mb-steps" role="tablist" aria-label="Steps of the board" style="grid-template-columns:repeat(${steps.length},1fr)">${steps.map(([k,t],n)=>`<button role="tab" data-step="${k}" aria-selected="${u.step==k}"><span>${n+1}</span> ${t}</button>`).join('')}</div>
  <div class="mb-body">${body}</div>
  <div class="dw-say qb-asha${all?' ok':''}">${typeof asha=='function'?asha(all?'point':'talk'):''}<div class="dw-sb"><p class="qb-prog">${F.pick?`<span class="${pickOK?'ok':''}">Solid ${pickOK?'✓':'…'}</span> · `:''}<span class="${gN==R.giv.length?'ok':''}">Given ${gN}/${R.giv.length}</span> · <span class="${fN==R.fnd.length?'ok':''}">Found ${fN}/${R.fnd.length}</span></p><p>${say(R,pickOK,u)}</p></div></div>`;
 const inp=h.querySelector('.mb-ask .mb-in')||(u.step=='find'&&h.querySelector('.mb-find .mb-in'));if(inp&&u.focus){inp.focus({preventScroll:true});u.focus=0}}
function say(R,pickOK,u){if(!pickOK)return'First, which solid is it? The question’s words tell you.';
 const miss=R.giv.filter(x=>!x[0]);if(miss.length){const g=miss[0][1];return u.step=='mark'?`The question tells you about <b>${esc(g.p.split('.').pop())}</b>${R.F.s.length>1?` of solid ${g.p.split('.')[0]}`:''}. Tap it and write what it says.`:'Go back to Mark: some of what the question gives is not on your solid yet.'}
 const f=R.fnd.find(x=>!x[0]);if(f)return u.step=='find'?'Work out the next fact. Stuck? Press Hint.':'Everything the question gives is marked. Now go to Find.';
 return'Well done! Every fact is found. Use them to answer.'}
function click(e,h,q){const b=e.target.closest('button');if(!b||!h.contains(b))return;const F=QSV[q.ref],B=st(q),u=h._u;
 if(b.dataset.step){u.step=b.dataset.step;u.cur=null;paint(h,q);return}
 if(b.dataset.pick){const [i,k]=b.dataset.pick.split(':');B.pick[+i]=k;keep();if(F.s.every((S,j)=>B.pick[j]==S.k))u.step='mark';paint(h,q);return}
 if(b.dataset.part){u.cur=b.dataset.part;u.focus=1;paint(h,q);return}
 if(b.dataset.save){const v=h.querySelector('.mb-ask .mb-in').value.trim();if(v)B.marks[b.dataset.save]=v;else delete B.marks[b.dataset.save];u.cur=null;keep();
  if(check(q).giv.every(x=>x[0])&&u.step=='mark'&&(F.p||[]).length)u.step='find',u.focus=1;paint(h,q);return}
 if(b.dataset.clear){delete B.marks[b.dataset.clear];u.cur=null;keep();paint(h,q);return}
 if(b.dataset.find){const i=+b.dataset.find,inp=b.closest('li').querySelector('.mb-in');B.found[i]=inp.value.trim();keep();u.focus=1;paint(h,q);return}
 if(b.dataset.hint){const i=+b.dataset.hint;u.hint[i]=Math.min(2,(u.hint[i]||0)+1);paint(h,q);return}}
/* ---------- hooks used by the Question bank (arena.js) ---------- */
const btn=q=>on(q)?`<div class="fabtns"><button class="btn sm qb-open" data-mbopen>${IC('draw')} ${QSV[q.ref].pick?'Build it from the words':'Mark the solid'}</button></div>`:'';
const old=window.qbBtn;window.qbBtn=q=>(old&&old(q))||btn(q);
document.addEventListener('click',e=>{const b=e.target.closest('[data-mbopen]');if(!b)return;const card=b.closest('.q');if(!card)return;const q=Q.find(x=>x.id==+card.dataset.id);if(!q)return;
 const h=open(card,q);b.closest('.fabtns').remove();h.scrollIntoView({behavior:'smooth',block:'nearest'})});
const oldBan=window.qbBanner;
window.qbBanner=mod=>(oldBan&&oldBan(mod))||(typeof TPK!='undefined'&&TPK.cur=='sav7'&&/practice(-|$)/.test(location.hash)&&typeof QSV!='undefined'?
 `<div class="qb-ban">${typeof asha=='function'?asha('point'):''}<div><b>${IC('draw')} Mark the solid</b><p>Under a book question, press <b>Mark the solid</b> (or <b>Build it from the words</b>). Pick the solid, mark what the question gives, then find what the rules give, one fact at a time.</p><button class="btn sm" data-qb5>Show the book questions</button></div></div>`:'');
window.MB={check,open,on};
})();
