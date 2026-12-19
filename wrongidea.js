'use strict';
/* When a child picks a wrong option, show the wrong idea that most likely led there (QW in qsol.js),
   opened in place from Common mistakes (its one home), and let Asha Ma'am note it as "suspected". */
function wrongIdeaHTML(q,el){const W=q&&q.wrongIdea;if(!W||typeof MISBY=='undefined')return'';
 let picked=[];
 if(q.f=='multi'){const a=new Set(q.a);picked=[...el.querySelectorAll(`input[name=r${q.id}]:checked`)].map(x=>+x.value).filter(v=>!a.has(v))}
 else{const c=el.querySelector(`input[name=r${q.id}]:checked`);if(c)picked=[+c.value]}
 const ids=[...new Set(picked.map(i=>W[i]).filter(id=>id&&MISBY[id]))];if(!ids.length)return'';
 const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 ids.forEach(id=>{if(typeof memAdd=='function'){try{memAdd({type:'misconception',code:id,text:`Question bank (${q.ref||'#'+q.id}): chose an answer that comes from “${MISBY[id].title}”`,st:'suspected',src:'qbank'})}catch(e){}}});
 const href=id=>(typeof tpHref=='function'?tpHref('mistakes-'+id):'#mistakes-'+id);
 return ids.map(id=>{const m=MISBY[id];return`<div class="wi"><p class="wi-h">${typeof uiIco=='function'?uiIco('wrong'):''} <b>Maybe you thought:</b> ${esc(m.title)}</p><p class="wi-t">${esc(m.think)}</p>
  <details class="wi-d"><summary>Why it feels right, and what is true</summary><dl class="l5-md"><dt>Why it feels right</dt><dd>${esc(m.feels)}</dd><dt>What is true</dt><dd>${esc(m.truth)}</dd></dl>${typeof figsFor=='function'?figsFor(id):''}<p><b>How to fix it:</b> ${esc(m.fix)}</p></details>
  <a class="wi-a" href="${href(id)}">Open it in Common mistakes →</a></div>`}).join('')}
window.wrongIdeaHTML=wrongIdeaHTML;
