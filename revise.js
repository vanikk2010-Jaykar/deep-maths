'use strict';
/* ===== Quick revision: every property on one page, with its picture and its video ===== */
/* one sentence per line: easier to read, nothing gets skipped */
const rvL=s=>String(s).replace(/([.?!])\s+(?=[^\sa-z])/g,'$1<br>');
WG.revise=h=>{
 const all=[];MODS.forEach(m=>CM[m.n].forEach((c,i)=>{const k='m'+m.n+'c'+(i+1);all.push({k,n:m.n,i,title:c[0],key:KEY[m.n][i],lay:LAY[k]||{},vid:VIDC[k]})}));
 const thumb=k=>{const M=MV[k];if(!M)return'';let s='';try{const L=M.steps.length-1;s=M.draw(L,1,()=>1,0)}catch(e){s=''}return`<svg viewBox="0 0 ${M.w||480} ${M.h||320}" class="rv-fig" aria-hidden="true">${s}</svg>`};
 h.innerHTML=`<div class="rv-bar"><div class="tabs rv-tabs"><button class="pill on" data-m="0">All (${all.length})</button>${MODS.map(m=>`<button class="pill" data-m="${m.n}">${m.n} · ${m.short}</button>`).join('')}<button class="pill" data-m="9">Tools</button></div>
  <div class="rv-tools"><label class="pill ck"><input type="checkbox" id="rvHide"> 🙈 Hide the answers (test myself)</label><input type="search" id="rvFind" placeholder="Search: tangent, chord, 90°…" aria-label="Search the properties"></div></div>
  <div class="rv-sum"></div>
  ${MODS.map(m=>`<section class="rv-mod" data-m="${m.n}"><h2 class="rv-h"><span>Module ${m.n}</span> ${m.title}</h2><div class="rv-grid">${all.filter(a=>a.n==m.n).map(a=>`
   <article class="rv" data-k="${a.k}" data-txt="${(a.title+' '+a.key[0]+' '+a.key[1]+' '+(a.lay.say||'')).replace(/<[^>]+>/g,' ').replace(/"/g,'').toLowerCase()}">
    <div class="rv-top"><div class="rv-pic">${thumb(a.k)}</div><div class="rv-main"><div class="rv-n">${a.n}.${a.i+1}</div><h3>${a.title}</h3>
     <div class="rv-ans"><p class="rv-rule">${rvL(fm(a.key[1]))}</p>${a.lay.say?`<p class="rv-say">💡 ${rvL(a.lay.say)}</p>`:''}<p class="rv-trick">🧠 <b>Memory trick:</b><br>${rvL(a.key[2])}</p>${typeof WHEN!='undefined'&&WHEN[a.k]?'':a.lay.spot?`<p class="rv-spot">🔎 <b>In a figure:</b><br>${rvL(a.lay.spot)}</p>`:''}</div>
     <button class="btn sm rv-show" hidden>👀 Show the answer</button></div></div>
    ${typeof WHEN!='undefined'&&WHEN[a.k]?`<div class="rv-when">${whenCard(a.k,1)}</div>`:''}
    <div class="rv-act">${a.vid?`<button class="btn sm rv-vb" data-src="${a.vid[0]}">▶ Watch video</button>`:''}<a class="btn alt sm" href="#m${a.n}-c${a.i+1}">Open the lesson →</a><label class="rv-ok"><input type="checkbox" data-ok="${a.k}"> I know this ✓</label></div>
    <div class="rv-v"></div></article>`).join('')}</div></section>`).join('')}
  <section class="rv-mod" data-m="9"><h2 class="rv-h"><span>Tools</span> To refresh first</h2><div class="rv-grid">${(globalThis.TOOLS||[]).map((x,i)=>`<article class="rv" data-k="${x.k}" data-txt="${(x.t+' '+x.say+' '+x.rule).toLowerCase()}"><div class="rv-top"><div class="rv-pic">${thumb(x.k)}</div><div class="rv-main"><div class="rv-n">T${i+1}</div><h3>${x.t}</h3><div class="rv-ans"><p class="rv-rule">${rvL(x.rule)}</p><p class="rv-say">💡 ${rvL(x.say)}</p><p class="rv-trick">🧠 <b>Memory trick:</b><br>${rvL(x.trick)}</p></div><button class="btn sm rv-show" hidden>👀 Show the answer</button></div></div><div class="rv-act">${x.novid?'':`<button class="btn sm rv-vb" data-src="videos/${x.k}.mp4">▶ Watch video</button>`}<a class="btn alt sm" href="#start-tools">Open the refresher →</a><label class="rv-ok"><input type="checkbox" data-ok="${x.k}"> I know this ✓</label></div><div class="rv-v"></div></article>`).join('')}</div></section>`;
 let got={};try{got=JSON.parse(localStorage.getItem(('g7circRev'+(typeof TPK!='undefined'&&TPK.cur!='circles'?'-'+TPK.cur:'')))||'{}')}catch(e){}
 const sum=()=>{const n=all.filter(a=>got[a.k]).length;$('.rv-sum',h).innerHTML=`<div class="rv-prog"><i style="width:${n/all.length*100}%"></i></div><span><b>${n}</b> of ${all.length} properties ticked “I know this”${n==all.length?' — you are ready! 🏆':''}</span>`};
 $$('[data-ok]',h).forEach(c=>{c.checked=!!got[c.dataset.ok];c.closest('.rv').classList.toggle('known',c.checked);c.onchange=()=>{got[c.dataset.ok]=c.checked;c.closest('.rv').classList.toggle('known',c.checked);try{localStorage.setItem(('g7circRev'+(typeof TPK!='undefined'&&TPK.cur!='circles'?'-'+TPK.cur:'')),JSON.stringify(got))}catch(e){}sum();if(c.checked)award(1,'rv'+c.dataset.ok)}});sum();
 const filt=()=>{const m=+$('.rv-tabs .on',h).dataset.m,q=$('#rvFind',h).value.trim().toLowerCase();$$('.rv-mod',h).forEach(sec=>{let vis=0;$$('.rv',sec).forEach(c=>{const ok=(!m||+sec.dataset.m==m)&&(!q||c.dataset.txt.includes(q));c.hidden=!ok;if(ok)vis++});sec.hidden=!vis})};
 $$('.rv-tabs .pill',h).forEach(b=>b.onclick=()=>{$$('.rv-tabs .pill',h).forEach(x=>x.classList.toggle('on',x==b));filt()});$('#rvFind',h).oninput=filt;
 $('#rvHide',h).onchange=e=>{h.classList.toggle('rv-test',e.target.checked);$$('.rv',h).forEach(c=>{c.classList.remove('shown');$('.rv-show',c).hidden=!e.target.checked})};
 $$('.rv-show',h).forEach(b=>b.onclick=()=>{b.closest('.rv').classList.add('shown');b.hidden=true});
 $$('.rv-vb',h).forEach(b=>b.onclick=()=>{const box=$('.rv-v',b.closest('.rv'));if(box.innerHTML){box.innerHTML='';b.textContent='▶ Watch video';return}
  $$('.rv-v',h).forEach(x=>{if(x!==box&&x.innerHTML){x.innerHTML='';const bb=$('.rv-vb',x.closest('.rv'));if(bb)bb.textContent='▶ Watch video'}});
  b.textContent='✕ Close video';box.innerHTML='<div class="vload">⏳ Loading the video…</div>';const src=b.dataset.src;
  vblob(src).then(u=>{box.innerHTML=`<video class="vplayer" src="${u}" controls autoplay playsinline></video>`;$('video',box).play().catch(()=>{})}).catch(()=>{box.innerHTML=`<video class="vplayer" src="${src}" controls playsinline></video>`})})};
