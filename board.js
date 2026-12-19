'use strict';
/* ===== Draw and mark: a board beside each book question in the Question bank =====
   The child redraws the book figure with tools (circle, point, join), then marks what the
   question gives and what the properties give. A free pen is there for rough work (not checked).
   "Reveal next thought" points at the board; "Send to Asha Ma'am" checks the figure and the marks,
   says what is right and what to look at again, and never gives a hidden value.
   Facts live in QBF (qfacts.js). Drawings are saved in ST.qb, by book reference. */
(function(){
const W=400,H=320,TOL=8;
const FG=q=>q.fig||q.bfig;
/* the book's own name for a point (O′ is stored as X) */
const DN=(q,n)=>((FG(q)||{}).name||{})[n]||n;
const qbOn=q=>!!(q&&FG(q)&&q.ref&&typeof QBF!='undefined'&&QBF[q.ref]&&(typeof TPK=='undefined'||TPK.cur=='circles')&&/^#?(practice)(-|$)/.test(location.hash.replace(/^#/,'')));
const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),R2D=180/Math.PI;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const st=q=>{ST.qb=ST.qb||{};return ST.qb[q.ref]=ST.qb[q.ref]||{c:[],pts:[],seg:[],ang:[],sid:[],pen:[]}};
const keep=()=>{try{save()}catch(e){}};
/* ---------- geometry helpers on the child's board ---------- */
const P=(B,n)=>B.pts.find(p=>p.n==n);
const lineDist=(p,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy)||1;return Math.abs((p.x-a.x)*dy-(p.y-a.y)*dx)/L};
const proj=(p,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy||1,t=((p.x-a.x)*dx+(p.y-a.y)*dy)/L2;return{x:a.x+t*dx,y:a.y+t*dy,t}};
const lineX=(a,b,c,d)=>{const r={x:b.x-a.x,y:b.y-a.y},s={x:d.x-c.x,y:d.y-c.y},den=r.x*s.y-r.y*s.x;if(Math.abs(den)<1e-6)return null;const t=((c.x-a.x)*s.y-(c.y-a.y)*s.x)/den;return{x:a.x+t*r.x,y:a.y+t*r.y}};
const circX=(C,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,fx=a.x-C.x,fy=a.y-C.y,A=dx*dx+dy*dy,Bq=2*(fx*dx+fy*dy),Cq=fx*fx+fy*fy-C.r*C.r,disc=Bq*Bq-4*A*Cq;if(disc<0||!A)return[];const s=Math.sqrt(disc);return[(-Bq-s)/(2*A),(-Bq+s)/(2*A)].map(t=>({x:a.x+t*dx,y:a.y+t*dy}))};
const segsOf=B=>B.seg.map(([m,n])=>[P(B,m),P(B,n)]).filter(s=>s[0]&&s[1]);
/* where a tap lands: snap to the centre, crossings, mid-points, the far end of a diameter, the circle, a line */
function snap(B,x,y,skip){const p={x,y},near=(q,r)=>D(p,q)<r;
 for(const C of B.c){if(near(C,14))return{x:C.x,y:C.y}}
 const L=segsOf(B).filter(s=>s[0].n!=skip&&s[1].n!=skip),cand=[];
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const X=lineX(L[i][0],L[i][1],L[j][0],L[j][1]);if(X&&near(X,13))cand.push(X)}
 for(const C of B.c)for(const s of L)circX(C,s[0],s[1]).forEach(X=>{if(near(X,13))cand.push(X)});
 if(cand.length)return cand.sort((a,b)=>D(p,a)-D(p,b))[0];
 for(const s of L){const m={x:(s[0].x+s[1].x)/2,y:(s[0].y+s[1].y)/2};if(near(m,9))return m}
 for(const C of B.c){const d=D(p,C);if(Math.abs(d-C.r)<13){
   for(const q of B.pts){if(q.n==skip)continue;if(Math.abs(D(q,C)-C.r)<2){const A={x:2*C.x-q.x,y:2*C.y-q.y};if(near(A,14))return A}}
   return{x:C.x+(x-C.x)*C.r/(d||1),y:C.y+(y-C.y)*C.r/(d||1)}}}
 for(const s of L){if(lineDist(p,s[0],s[1])<9){const f=proj(p,s[0],s[1]);return{x:f.x,y:f.y}}}
 return{x,y}}
const hitPt=(B,x,y,r)=>B.pts.map(p=>[p,Math.hypot(p.x-x,p.y-y)]).filter(a=>a[1]<(r||16)).sort((a,b)=>a[1]-b[1]).map(a=>a[0])[0];
/* ---------- the book figure, as facts ---------- */
function model(q){const f=FG(q),{P:FP,cs}=figPts(f),hide=f.hide||'',c=cs[0],O={x:c[0],y:c[1]},r=c[2];
 const pt=n=>({x:FP[n][0],y:FP[n][1]}),names=Object.keys(FP).filter(n=>!hide.includes(n));
 const toks=x=>(x||'').split(/\s+/).filter(Boolean),segs=[];
 toks(f.s).concat(toks(f.d),toks(f.l),toks(f.r)).forEach(t=>{for(let i=0;i<t.length-1;i++)segs.push([t[i],t[i+1]])});
 const onC=names.filter(n=>Math.abs(D(pt(n),O)-r)<1.5),ctr=names.find(n=>D(pt(n),O)<1.5);
 const onLine=[];segs.forEach(([a,b])=>names.forEach(z=>{if(z==a||z==b)return;const A=pt(a),Bp=pt(b),Z=pt(z),pr=proj(Z,A,Bp);if(lineDist(Z,A,Bp)<1.5&&pr.t>-.02&&pr.t<1.02)onLine.push([z,a,b])}));
 const mids=Object.entries(f.p||{}).filter(([n,v])=>v&&v.m).map(([n,v])=>[n,v.m[0],v.m[1]]);
 const par=toks(f.pa).map(t=>[t.slice(0,2),t.slice(2,4)]).filter(x=>x[1].length==2);
 const ang=n=>Math.atan2(-(FP[n][1]-c[1]),FP[n][0]-c[0]);
 const order=onC.slice().sort((a,b)=>ang(a)-ang(b));
 const circ=cs.map(k=>{const Ok={x:k[0],y:k[1]};return{x:k[0],y:k[1],r:k[2],on:names.filter(n=>Math.abs(D(pt(n),Ok)-k[2])<1.5),ctr:names.find(n=>D(pt(n),Ok)<1.5)}});
 return{names,segs,onC,ctr,onLine,mids,par,order,FP,cs,circ,multi:cs.length>1,words:!q.fig}}
/* ---------- values the child writes ---------- */
const num=s=>{s=String(s).trim();let m;
 if((m=s.match(/^(-?\d+(?:\.\d+)?)\s+(\d+)\/(\d+)$/)))return+m[1]+ +m[2]/+m[3];
 if((m=s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/)))return+m[1]/+m[2];
 if(/^-?\d+(?:\.\d+)?$/.test(s))return+s;return null};
const norm=s=>String(s).toLowerCase().replace(/°|deg(rees?)?/g,'').replace(/[×*·\s]/g,'').replace(/−/g,'-');
const parts=t=>String(t||'').split('=').map(x=>x.trim()).filter(Boolean);
/* a written value: drop thousands separators, ₹ and units (14 cm, 3.5 m², 2.5 litres), so the number is checked */
const clean=p=>String(p).replace(/(\d)[,\s](?=\d{2,3}\b)/g,'$1').replace(/(\d)[,\s](?=\d)/g,'$1').replace(/^\s*(₹|rs\.?)\s*/i,'').replace(/(\d)\s*(cu\.?\s*|sq\.?\s*)?(cm|mm|km|dm|m|kg|litres?|units?|hours?|hrs?|min)(²|³|2|3)?\.?\s*$/i,'$1').replace(/(\d)\s+[lL]\s*$/,'$1').trim();
function vOK(t,v){const ps=parts(t).map(clean);if(!ps.length)return false;if(v=='?')return true;
 return String(v).split('|').some(alt=>{const n=num(alt.replace(/°/g,''));
  return ps.some(p=>{const pn=num(p.replace(/°|\s*deg.*$/gi,'').trim());return n!=null?(pn!=null&&Math.abs(pn-n)<.02*Math.max(1,Math.abs(n)/50)):norm(p)==norm(alt)})})}
/* find the child's mark on angle XYZ (by its two arms, so ∠PRS and ∠QRS on the same arm match) */
const dirs=(V,A)=>Math.atan2(A.y-V.y,A.x-V.x),dd=(a,b)=>{let d=Math.abs(a-b)%(2*Math.PI);return Math.min(d,2*Math.PI-d)};
function findAng(B,k){const refl=k.endsWith('>'),[x,y,z]=k.replace('>','');const V=P(B,y),X=P(B,x),Z=P(B,z);if(!V||!X||!Z)return null;
 const a1=dirs(V,X),a2=dirs(V,Z),tol=6/R2D;
 return B.ang.find(m=>{if(m.p[1]!=y||!!m.r!=refl)return false;const A=P(B,m.p[0]),C=P(B,m.p[2]);if(!A||!C)return false;const b1=dirs(V,A),b2=dirs(V,C);
  return(dd(a1,b1)<tol&&dd(a2,b2)<tol)||(dd(a1,b2)<tol&&dd(a2,b1)<tol)})||null}
const findSide=(B,s)=>B.sid.find(m=>[m.p[0],m.p[1]].sort().join('')==s.split('').sort().join(''))||null;
const same=ts=>{if(ts.some(t=>!parts(t).length))return false;const nums=ts.map(t=>parts(t).map(p=>num(p.replace(/°/g,''))).find(v=>v!=null));
 if(nums.every(v=>v!=null))return nums.every(v=>Math.abs(v-nums[0])<.02);const sets=ts.map(t=>parts(t).map(norm));return sets[0].some(p=>sets.every(s=>s.includes(p)))};
const nm=k=>(k.endsWith('>')?'reflex ∠':'∠')+k.replace('>','');
/* ---------- the check ---------- */
function check(q,B){const M=model(q),draw=[],giv=[],pro=[],C=B.c[0];
 if(!C)draw.push([false,'Start with the circle: choose ○ Circle, press where the centre goes, and drag out.']);
 else{const tol=Math.max(TOL,.06*C.r),miss=M.names.filter(n=>!P(B,n));
  draw.push([true,'You drew the circle.']);
  if(miss.length)draw.push([false,`Put ${miss.length==1?'point':'these points'} on your figure: ${miss.join(', ')}.`]);else draw.push([true,'Every point is there and named.']);
  if(!M.multi){
  if(M.ctr&&P(B,M.ctr))draw.push([D(P(B,M.ctr),C)<tol,`${M.ctr} is the centre: put it exactly at the middle of your circle.`]);
  M.onC.filter(n=>P(B,n)).forEach(n=>{const ok=Math.abs(D(P(B,n),C)-C.r)<tol;if(!ok)draw.push([false,`${n} should be on the circle.`])});
  }else{
  if(B.c.length<M.circ.length)draw.push([false,`This figure has ${M.circ.length} circles. Draw ${M.circ.length-B.c.length==1?'one more circle':(M.circ.length-B.c.length)+' more circles'}.`]);
  else draw.push([true,`You drew all ${M.circ.length} circles.`]);
  /* match each circle of the figure to the child's circle that fits its points best */
  const used=new Set();
  M.circ.forEach((k,i)=>{const fit=Cc=>{let e=0,n=0;k.on.forEach(m=>{const p=P(B,m);if(p){e+=Math.abs(D(p,Cc)-Cc.r);n++}});if(k.ctr&&P(B,k.ctr)){e+=D(P(B,k.ctr),Cc);n++}return n?e/n:1e9};
   const cand=B.c.map((Cc,j)=>[j,fit(Cc)]).filter(x=>!used.has(x[0])).sort((a,b)=>a[1]-b[1])[0];if(!cand)return;const Cc=B.c[cand[0]];used.add(cand[0]);
   const tl=Math.max(TOL,.06*Cc.r),nmC=k.ctr?`the circle with centre ${k.ctr}`:`circle ${i+1}`;
   if(k.ctr&&P(B,k.ctr)&&D(P(B,k.ctr),Cc)>=tl)draw.push([false,`${k.ctr} is the centre of one circle: put it exactly at that circle’s middle.`]);
   k.on.filter(n=>P(B,n)).forEach(n=>{if(Math.abs(D(P(B,n),Cc)-Cc.r)>=tl)draw.push([false,`${n} should be on ${nmC}.`])})})}
  const S=segsOf(B),noSeg=[];
  M.segs.forEach(([a,b])=>{const A=P(B,a),Bp=P(B,b);if(!A||!Bp)return;const L=D(A,Bp);if(L<1)return;
   const iv=S.filter(s=>lineDist(s[0],A,Bp)<tol&&lineDist(s[1],A,Bp)<tol).map(s=>{const t=[proj(s[0],A,Bp).t,proj(s[1],A,Bp).t].sort((u,v)=>u-v);return t}).sort((u,v)=>u[0]-v[0]);
   let reach=0;for(const [u,v] of iv){if(u>reach+.05)break;reach=Math.max(reach,v)}if(reach<.95)noSeg.push(a+b)});
  if(noSeg.length)draw.push([false,`Join ${noSeg.join(', ')}.`]);else if(M.segs.length)draw.push([true,'Every line in the figure is drawn.']);
  M.onLine.forEach(([z,a,b])=>{const Z=P(B,z),A=P(B,a),Bp=P(B,b);if(Z&&A&&Bp&&lineDist(Z,A,Bp)>=tol)draw.push([false,`${z} should be on the line ${a}${b}.`])});
  M.mids.forEach(([n,a,b])=>{const X=P(B,n),A=P(B,a),Bp=P(B,b);if(X&&A&&Bp&&D(X,{x:(A.x+Bp.x)/2,y:(A.y+Bp.y)/2})>=tol)draw.push([false,`${n} is the mid-point of ${a}${b}: put it exactly halfway.`])});
  M.par.forEach(([u,v])=>{const a=P(B,u[0]),b=P(B,u[1]),c=P(B,v[0]),d=P(B,v[1]);if(!a||!b||!c||!d)return;const t=dd(dirs(a,b),dirs(c,d));if(Math.min(t,Math.PI-t)>5/R2D)draw.push([false,`${u} should be parallel to ${v}.`])});
  const have=(M.multi||M.words)?[]:M.order.filter(n=>P(B,n)&&Math.abs(D(P(B,n),C)-C.r)<tol);
  if(have.length==M.order.length&&have.length>3){const ca=n=>Math.atan2(-(P(B,n).y-C.y),P(B,n).x-C.x),mine=have.slice().sort((a,b)=>ca(a)-ca(b)).join('');
   const rots=s=>[...s].map((_,i)=>s.slice(i)+s.slice(0,i)),ref=M.order.join(''),rv=[...ref].reverse().join('');
   if(!rots(mine).some(r=>r==ref||r==rv))draw.push([false,`Go round your circle: the points should come in this order: ${M.order.join(', ')} (either way round).`])}}
 const Q=QBF[q.ref];
 const one=(f,given)=>{
  if(f.a){const m=findAng(B,f.a);if(!m)return[false,given?(f.v=='?'?`Mark the angle you must find, ${nm(f.a)}, with a ? or its letter.`:`The question tells you about ${nm(f.a)}. Mark it on your figure.`):null];
   return vOK(m.t,f.v)?[true,`${nm(f.a)} = ${esc(m.t)}`]:[false,given?`Read the question again: what does it say about ${nm(f.a)}?`:`Check ${nm(f.a)} again. ${f.look}`,1]}
  if(f.s){const L=f.s.split(' '),ms=L.map(s=>findSide(B,s));if(ms.some(m=>!m))return[false,given?`The question says ${L.join(' = ')}. Mark these sides with the same letter.`:null];
   return same(ms.map(m=>m.t))?[true,L.join(' = ')]:[false,given?`${L.join(' = ')}: write the same letter on each of these sides.`:`Check ${L.join(', ')} again. ${f.look}`,1]}
  if(f.l){const m=findSide(B,f.l);if(!m)return[false,given?(f.v=='?'?`Mark the length you must find, ${f.l}, with a ? or its letter.`:`The question gives the length of ${f.l}. Mark it on your figure.`):null];
   return vOK(m.t,f.v)?[true,`${f.l} = ${esc(m.t)}`]:[false,given?`Read the question again: how long is ${f.l}?`:`Check ${f.l} again. ${f.look}`,1]}
  if(f.e){const L=f.e.split(' '),ms=L.map(k=>findAng(B,k));if(ms.some(m=>!m))return[false,given?`The question tells you ${L.map(nm).join(' = ')}. Mark these angles with the same letter.`:null];
   return same(ms.map(m=>m.t))?[true,L.map(nm).join(' = ')]:[false,given?`${L.map(nm).join(' = ')}: write the same letter on each.`:`Check ${L.map(nm).join(' and ')} again. ${f.look}`,1]}
  return[true,'']};
 (Q.g||[]).forEach(f=>giv.push(one(f,true)));
 (Q.p||[]).forEach(f=>{const r=one(f,false);pro.push({f,ok:r[0],tried:!r[0]&&r[1]!=null,msg:r[1]})});
 return{draw,giv,pro,M}}
/* ---------- Asha Ma'am's reply ---------- */
/* the rule a fact uses, by name only (never its value): read from its "why" */
const RULES=[[/same segment/i,'Angles in the same segment are equal'],[/semicircle/i,'The angle in a semicircle is 90°'],[/centre is double|at the centre is double|½ × ∠|half of (it|the reflex)|2 × ∠/i,'The angle at the centre is double the angle on the circle'],
 [/vertically opposite/i,'Vertically opposite angles are equal'],[/cyclic quadrilateral/i,'Opposite angles of a cyclic quadrilateral add up to 180°'],[/alternate/i,'Alternate angles on parallel lines are equal'],[/corresponding/i,'Corresponding angles on parallel lines are equal'],
 [/exterior angle/i,'The exterior angle of a triangle = the two opposite inside angles'],[/mid-point/i,'The mid-point theorem'],[/equal chords/i,'Equal chords make equal angles at the centre'],[/straight line/i,'Angles on a straight line add up to 180°'],
 [/round (O|a point)|360°/i,'Angles round a point add up to 360°'],[/radii/i,'All radii of a circle are equal'],[/isosceles|opposite them are equal/i,'Equal sides make equal base angles'],[/triangle add up/i,'The angles of a triangle add up to 180°'],[/= ∠\w+ [+−] ∠|side by side/i,'The parts add up to the whole angle']];
const RK={iso:'Equal sides make equal base angles',pt:'Angles round a point add up to 360°',eqc:'Equal chords make equal angles at the centre'};
const ruleOf=f=>{if(f.r&&RK[f.r])return RK[f.r];if(f.r&&typeof R_!='undefined'&&R_[f.r])return R_[f.r];for(const [re,t] of RULES)if(re.test(f.why||''))return t;return'Which rule from this lesson fits here?'};
const factName=f=>f.a?nm(f.a):f.s?f.s.split(' ').join(' and '):f.e.split(' ').map(nm).join(' and ');
/* Asha Ma'am guides one step at a time. lvl = how many hints the child asked for on this step. */
function guide(q,R,lvl){const dBad=R.draw.filter(x=>!x[0]),gBad=R.giv.filter(x=>!x[0]),found=R.pro.filter(p=>p.ok),tried=R.pro.filter(p=>p.tried),n=R.pro.length,next=R.pro.find(p=>!p.ok&&!p.tried);
 const all=!dBad.length&&!gBad.length&&found.length==n;
 let head,body='',target=null,key='';
 const btns=(hint)=>`<div class="qb-gbtn"><button class="btn sm" data-x="send">✓ I have done it: check again</button>${hint?'<button class="btn sm alt" data-x="hint">Give me a hint</button>':''}</div>`;
 if(all){head='Well done! Your figure shows everything the question gives, and every hidden fact.';
  body=`<p>Here is what you found, and the rule behind each one:</p><ul class="qb-found">${found.map(p=>`<li><b>${p.msg}</b> · ${p.f.why}</li>`).join('')}</ul><p>Now look at what the question asks, and use your figure to work it out. Then choose your answer above.</p>`}
 else if(dBad.length){key='d:'+dBad[0][1];head=R.draw.some(x=>x[0])?'Good start. First, let’s make your figure match the book’s.':'Let’s draw the figure together.';
  body=`<p class="dw-look"><b>Next step:</b> ${dBad[0][1]}</p>${lvl>0?`<p class="dw-small">${typeof uiIco=='function'?uiIco('hint'):''} Look at the book’s figure beside your board, and copy just this one part.${lvl>1?' Use the tool named in the step above.':''}</p>`:''}${btns(lvl<2)}`}
 else if(gBad.length){key='g:'+gBad[0][1];head='Your drawing is right. Now mark what the question tells you.';
  body=`<p class="dw-look"><b>Next step:</b> ${gBad[0][1]}</p>${lvl>0?'<p class="dw-small">'+(typeof uiIco=='function'?uiIco('hint'):'')+' Read the question again, slowly. Every number in it belongs to one angle or one side of your figure.</p>':''}${btns(lvl<1)}`}
 else if(tried.length){const p=tried[0];target=p.f;key='t:'+factName(p.f);head=`You have found ${found.length} of ${n} hidden facts. One mark needs another look.`;
  body=`<p class="dw-look"><b>Look again at ${factName(p.f)}.</b> ${p.f.look}</p>${lvl>0?`<p class="dw-small">${typeof uiIco=='function'?uiIco('hint'):''} The rule to use: <b>${ruleOf(p.f)}</b>.</p>`:''}${btns(lvl<1)}`}
 else{const p=next;target=p.f;key='n:'+factName(p.f);head=found.length?`Yes! You have found ${found.length} of ${n} hidden facts. Let’s find the next one.`:`Your figure and the given facts are right. Now the rules can tell you ${n} more thing${n>1?'s':''}.`;
  body=(lvl==0?`<p class="dw-look"><b>Think:</b> what else do the rules tell you about this figure? Mark it on your board.</p>`:`<p class="dw-look"><b>Look here:</b> ${p.f.look}</p>`)
   +(lvl>1?`<p class="dw-small">${typeof uiIco=='function'?uiIco('hint'):''} The rule to use: <b>${ruleOf(p.f)}</b>.</p>`:'')+(lvl>2?`<p class="dw-small">${typeof uiIco=='function'?uiIco('hint'):''} Mark <b>${factName(p.f)}</b> on your board. What do you write there?</p>`:'')+btns(lvl<3)}
 const dOK=!dBad.length,gOk=R.giv.filter(x=>x[0]).length,gN=R.giv.length;
 const prog=`<p class="qb-prog"><span class="${dOK?'ok':''}">Figure ${dOK?'✓':'…'}</span> · <span class="${gOk==gN?'ok':''}">Given ${gOk}/${gN}</span> · <span class="${found.length==n?'ok':''}">Hidden facts ${found.length}/${n}</span></p>`;
 const L=R.draw.concat(R.giv.map(x=>[x[0],x[0]?'Given: '+x[1]:x[1]]));
 const det=`<details class="dw-all"><summary>See every check</summary>${found.length&&!all?`<ul class="qb-found">${found.map(p=>`<li>✓ <b>${p.msg}</b> · ${p.f.why}</li>`).join('')}</ul>`:''}<ul class="dw-res">${L.map(([o,m])=>`<li class="${o?'ok':'no'}">${o?'✓':'○'} ${m}</li>`).join('')}</ul></details>`;
 const html=`<div class="dw-say qb-asha${all?' ok':''}">${typeof asha=='function'?asha(all?'point':'talk'):''}<div class="dw-sb">${prog}${all?`<p class="dw-sh">${head}</p>`:''}${body}${det}</div></div>`;
 return{html,target:lvl>0?target:null,key,all}}
/* ---------- drawing ---------- */
function arcPath(V,A,C,refl,r){let a1=Math.atan2(A.y-V.y,A.x-V.x),a2=Math.atan2(C.y-V.y,C.x-V.x),d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<=-Math.PI)d+=2*Math.PI;if(refl)d=d>0?d-2*Math.PI:d+2*Math.PI;
 const e=a1+d,x1=V.x+r*Math.cos(a1),y1=V.y+r*Math.sin(a1),x2=V.x+r*Math.cos(e),y2=V.y+r*Math.sin(e),m=a1+d/2;
 return{d:`M${V.x.toFixed(1)},${V.y.toFixed(1)} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${Math.abs(d)>Math.PI?1:0} ${d>0?1:0} ${x2.toFixed(1)},${y2.toFixed(1)} Z`,m}}
function labOff(B,p){const C=B.c[0];let ref=C&&D(p,C)>3?C:null;if(!ref){const o=B.pts.filter(x=>x!=p);ref=o.length?{x:o.reduce((s,x)=>s+x.x,0)/o.length,y:o.reduce((s,x)=>s+x.y,0)/o.length}:{x:p.x-1,y:p.y-1}}
 let dx=p.x-ref.x,dy=p.y-ref.y,L=Math.hypot(dx,dy);if(L<1){dx=.6;dy=-.8;L=1}return{x:p.x+dx/L*14,y:p.y+dy/L*14}}
function render(h,q){const B=st(q),u=h._ui,s=[];
 B.pen.forEach(d=>s.push(`<path class="qb-pen" d="${d}"/>`));
 B.c.forEach(C=>s.push(`<circle class="qb-c" cx="${C.x.toFixed(1)}" cy="${C.y.toFixed(1)}" r="${C.r.toFixed(1)}"/>`));
 if(u.drag&&u.drag.c)s.push(`<circle class="qb-c qb-ghost" cx="${u.drag.c.x}" cy="${u.drag.c.y}" r="${u.drag.r||0}"/>`);
 segsOf(B).forEach(([a,b])=>s.push(`<line class="qb-s" x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}"/>`));
 B.ang.forEach((m,i)=>{const [A,V,C]=m.p.map(n=>P(B,n));if(!A||!V||!C)return;const r=m.r?16:22,{d,m:mid}=arcPath(V,A,C,m.r,r),R=r+(String(m.t).length>3?18:12);
  s.push(`<path class="qb-a" d="${d}"/><text class="qb-at" x="${(V.x+R*Math.cos(mid)).toFixed(1)}" y="${(V.y+R*Math.sin(mid)).toFixed(1)}">${esc(m.t)}</text>`)});
 B.sid.forEach(m=>{const a=P(B,m.p[0]),b=P(B,m.p[1]);if(!a||!b)return;const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,L=D(a,b)||1,nx=(b.y-a.y)/L,ny=-(b.x-a.x)/L;
  s.push(`<line class="qb-tk" x1="${(mx-nx*5).toFixed(1)}" y1="${(my-ny*5).toFixed(1)}" x2="${(mx+nx*5).toFixed(1)}" y2="${(my+ny*5).toFixed(1)}"/><text class="qb-st" x="${(mx+nx*14).toFixed(1)}" y="${(my+ny*14).toFixed(1)}">${esc(m.t)}</text>`)});
 if(u.hl)s.push(u.hl);
 if(u.rub)s.push(`<line class="qb-s qb-ghost" x1="${u.rub.a.x.toFixed(1)}" y1="${u.rub.a.y.toFixed(1)}" x2="${u.rub.x.toFixed(1)}" y2="${u.rub.y.toFixed(1)}"/>`);
 const big=['join','angle','side','move'].includes(u.tool);
 B.pts.forEach(p=>{const o=labOff(B,p),sel=u.sel.includes(p.n);s.push(`${big?`<circle class="qb-tgt" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="13"/>`:''}<circle class="qb-p${sel?' on':''}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${sel?7:big?5.5:4}"/>${p.n?`<text class="qb-pl" x="${o.x.toFixed(1)}" y="${o.y.toFixed(1)}">${esc(DN(q,p.n))}</text>`:''}`)});
 if(u.pen)s.push(`<path class="qb-pen" d="${u.pen}"/>`);
 if(u.kb)s.push(`<g class="qb-cur"><line x1="${u.cx-9}" y1="${u.cy}" x2="${u.cx+9}" y2="${u.cy}"/><line x1="${u.cx}" y1="${u.cy-9}" x2="${u.cx}" y2="${u.cy+9}"/></g>`);
 h.querySelector('.qb-svg g').innerHTML=s.join('')}
/* ---------- keep the figure in the middle of the board ----------
   A child cannot be expected to draw the circle in the centre. Whenever a circle is drawn (or "Centre" is pressed),
   everything slides so the circle sits in the middle, and a very small or very large circle is brought to a good size. */
function centre(h,q){const B=st(q),C=B.c[0];let cx,cy,k=1;const many=(model(q).circ||[]).length>1;
 if(C&&many&&B.c.length>1){const xs=B.c.flatMap(c=>[c.x-c.r,c.x+c.r]),ys=B.c.flatMap(c=>[c.y-c.r,c.y+c.r]);cx=(Math.min(...xs)+Math.max(...xs))/2;cy=(Math.min(...ys)+Math.max(...ys))/2;
  const wd=Math.max(...xs)-Math.min(...xs),ht=Math.max(...ys)-Math.min(...ys),f=Math.min((W-50)/wd,(H-50)/ht);if(f<1||f>1.6)k=Math.min(f,1.6)}
 else if(C){cx=C.x;cy=C.y;const want=many?62:105;if(C.r<want*.57||C.r>want*1.3)k=want/C.r}
 else if(B.pts.length){const xs=B.pts.map(p=>p.x),ys=B.pts.map(p=>p.y);cx=(Math.min(...xs)+Math.max(...xs))/2;cy=(Math.min(...ys)+Math.max(...ys))/2}
 else return;
 const dx=W/2-cx,dy=H/2-cy;if(Math.abs(dx)<1&&Math.abs(dy)<1&&k==1)return;
 const from=JSON.parse(JSON.stringify(B)),map=(x,y)=>({x:W/2+(x-cx)*k,y:H/2+(y-cy)*k}),t0=performance.now(),dur=matchMedia('(prefers-reduced-motion: reduce)').matches?0:420;
 const path=(d,f)=>d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g,(m,x,y)=>{const p=f(+x,+y);return p.x.toFixed(1)+','+p.y.toFixed(1)});
 const apply=t=>{const e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,f=(x,y)=>{const p=map(x,y);return{x:x+(p.x-x)*e,y:y+(p.y-y)*e}};
  B.c=from.c.map(c=>{const p=f(c.x,c.y);return{x:p.x,y:p.y,r:c.r*(1+(k-1)*e)}});
  B.pts.forEach((p,i)=>{const o=from.pts[i],n=f(o.x,o.y);p.x=n.x;p.y=n.y});B.pen=from.pen.map(d=>path(d,f));render(h,q)};
 if(!dur){apply(1);keep();return}
 const step=now=>{const t=Math.min(1,(now-t0)/dur);apply(t);if(t<1)requestAnimationFrame(step);else keep()};requestAnimationFrame(step)}
/* ---------- the board ---------- */
const TOOLS=[['circle','Circle','Press where the centre goes, and drag.','draw'],['point','Point','Tap to put a point, then pick its letter.','draw'],
 ['join','Join','Tap two points to join them, or drag from one to the other.','draw'],['angle','Angle','Tap three points, with the corner in the middle.','mark'],
 ['side','Side','Tap the two ends of a side. Equal sides get the same letter.','mark'],['move','Move','Drag a point to put it right.','x'],['pen','Pen','Rough work. Asha Ma’am does not check it.','x']];
const IC=k=>typeof uiIco=='function'?uiIco(k):'';
function open(card,q){if(card.querySelector('.qb'))return card.querySelector('.qb');
 let fw=card.querySelector('.qfigw');
 if(!fw){/* draw from the words: no book figure, so the left side holds the reading guide */
  const tools=card.querySelector('.qc-think .qc-tools');fw=document.createElement('div');fw.className='qfigw qb-words';
  fw.innerHTML=`<p class="qb-wh">${typeof uiIco=='function'?uiIco('eye'):''} Draw it from the words</p><p>There is no picture in the book. Read the question again, slowly, and draw what it says.</p>${q.bsay?`<p class="qb-wl"><b>Use these letters:</b> ${q.bsay}</p>`:''}<p class="qb-wt">Tip: draw one thing for each sentence of the question.</p>`;
  tools.parentNode.insertBefore(fw,tools)}
 const row=document.createElement('div');row.className='qb-row';fw.parentNode.insertBefore(row,fw);row.appendChild(fw);
 const h=document.createElement('div');h.className='qb';row.appendChild(h);
 h.innerHTML=`<button class="btn sm alt qb-back" data-x="full" aria-label="Close the big board and go back to the question">← Back to the question</button><div class="qb-steps" role="tablist" aria-label="Steps of the board"><button role="tab" data-step="draw" aria-selected="true"><span>1</span> Draw</button><button role="tab" data-step="mark" aria-selected="false"><span>2</span> Mark</button><button role="tab" data-step="check" aria-selected="false"><span>3</span> Check</button></div>
 <div class="qb-tools" role="toolbar" aria-label="Tools for this step">${TOOLS.filter(t=>t[3]!='x').map(([k,t,,g])=>`<button class="qb-t" data-t="${k}" data-g="${g}" aria-pressed="false">${t}</button>`).join('')}<button class="btn sm" data-x="send" data-g="check">Send to Asha Ma’am</button></div>
 <div class="qb-canvas"><svg class="qb-svg" viewBox="0 0 ${W} ${H}" tabindex="0" role="application" aria-label="Drawing board. Use the arrow keys to move the cross and Enter to tap."><rect width="${W}" height="${H}" class="qb-bg"/><g></g></svg>
  <div class="qb-corner"><button class="qb-ic" data-t="move" aria-pressed="false" aria-label="Move a point" title="Move a point">${IC('move')}</button><button class="qb-ic" data-x="undo" aria-label="Undo" title="Undo">${IC('undo')}</button><button class="qb-ic" data-x="centre" aria-label="Put my figure in the middle" title="Put my figure in the middle">${IC('centre')}</button><button class="qb-ic" data-x="more" aria-expanded="false" aria-label="More tools" title="More tools">${IC('more')}</button>
   <div class="qb-more" hidden><button class="qb-t" data-t="pen" aria-pressed="false">${IC('draw')} Pen (rough work)</button><button class="qb-t qb-full" data-x="full" aria-pressed="false">${IC('expand')} Big board</button><button class="qb-t" data-x="clear">${IC('trash')} Clear all</button></div></div>
  <p class="qb-hint qb-cap" aria-live="polite"></p></div>
 <div class="qb-pop" hidden></div><div class="qb-say" aria-live="polite"></div>`;
 const u=h._ui={tool:st(q).c.length?'point':'circle',sel:[],cx:W/2,cy:H/2,kb:false,hist:[]};
 const svg=h.querySelector('.qb-svg'),hint=h.querySelector('.qb-hint'),pop=h.querySelector('.qb-pop');
 const snapS=()=>{u.hist.push(JSON.stringify(st(q)));if(u.hist.length>60)u.hist.shift()};
 const setTool=t=>{u.tool=t;u.sel=[];pop.hidden=true;h.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==t));hint.textContent=(TOOLS.find(x=>x[0]==t)||[])[2]||'';render(h,q)};
 const setStep=(k,quiet)=>{u.step=k;h.dataset.step=k;h.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-selected',b.dataset.step==k));
  if(k=='draw'&&!['circle','point','join','move','pen'].includes(u.tool))setTool(st(q).c.length?'point':'circle');
  if(k=='mark'&&!['angle','side','move','pen'].includes(u.tool))setTool('angle');
  if(k=='check'){hint.textContent='Asha Ma’am’s notes are just below your board.';if(!quiet)h.querySelector('[data-x=send]').click()}};
 /* the board moves on by itself: all points placed → Join; figure right → Mark */
 const nudge=()=>{const B=st(q),M=model(q);if(u.step=='draw'&&u.tool=='point'&&M.names.every(n=>B.pts.some(p=>p.n==n))&&!u.joinHint){u.joinHint=1;setTool('join');hint.textContent='All the points are in. Now join them.'}
  if(u.step=='draw'&&!u.markHint){const R=check(q,B);if(R.draw.every(x=>x[0])){u.markHint=1;setStep('mark',1);hint.textContent='Your figure is right. Now mark what the question gives.'}}};
 const afterCircle=()=>{const need=(model(q).circ||[]).length,have=st(q).c.length;
  if(have<need){setTool('circle');hint.textContent=`Now draw circle ${have+1} of ${need}. `+((model(q).circ[have]||{}).ctr?`Its centre is ${model(q).circ[have].ctr}.`:'')}
  else{setTool('point');hint.textContent='Now put the points. '+TOOLS[1][2]}};
 const done=()=>{keep();render(h,q);if(typeof nudge=='function')setTimeout(nudge,0)};
 const used=()=>new Set(st(q).pts.map(p=>p.n));
 function ask(html,onOk,focus){pop.innerHTML=html;pop.hidden=false;const f=pop.querySelector(focus||'input,button');f&&f.focus({preventScroll:true});
  pop.onclick=e=>{const b=e.target.closest('button');if(!b)return;onOk(b,pop)};
  pop.onkeydown=e=>{if(e.key=='Enter'&&e.target.tagName=='INPUT'){e.preventDefault();const ok=pop.querySelector('[data-ok]');ok&&onOk(ok,pop)}if(e.key=='Escape'){pop.hidden=true;u.sel=[];render(h,q);svg.focus({preventScroll:true})}}}
 function name(p,isNew){const M=model(q),free=M.names.filter(n=>!used().has(n)||n==p.n);
  ask(`<p>Which letter is this point?</p><div class="qb-ls">${free.map(n=>`<button class="qb-l" data-n="${n}">${DN(q,n)}</button>`).join('')}</div><label>Another letter <input maxlength="2" size="3" class="qb-in"></label> <button class="btn sm" data-ok>OK</button>${isNew?' <button class="btn sm ghost2" data-cancel>Cancel</button>':''}`,
  (b,pp)=>{const B=st(q);if(b.dataset.cancel!=null){B.pts=B.pts.filter(x=>x!=p);pop.hidden=true;done();return}
   const n=(b.dataset.n||pp.querySelector('.qb-in').value||'').trim().toUpperCase();if(!n)return;
   const old=p.n;if(B.pts.some(x=>x!=p&&x.n==n)){pp.querySelector('p').textContent=`There is already a point ${n}. Choose another letter.`;return}
   p.n=n;if(old&&old!=n){B.seg=B.seg.map(s=>s.map(x=>x==old?n:x));B.ang.forEach(m=>m.p=m.p.map(x=>x==old?n:x));B.sid.forEach(m=>m.p=m.p.map(x=>x==old?n:x))}
   pop.hidden=true;done();svg.focus({preventScroll:true})},'.qb-l,input')}
 function markAng(sel){const B=st(q),ex=B.ang.find(m=>m.p[1]==sel[1]&&((m.p[0]==sel[0]&&m.p[2]==sel[2])||(m.p[0]==sel[2]&&m.p[2]==sel[0])));
  ask(`<p>∠${sel.join('')}: what do you know about it?</p><label>Write it <input class="qb-in" size="10" value="${ex?esc(ex.t):''}" placeholder="e.g. 40, x, x = 40"></label> <label class="qb-rf"><input type="checkbox" ${ex&&ex.r?'checked':''}> the big (reflex) angle</label> <button class="btn sm" data-ok>OK</button>${ex?' <button class="btn sm ghost2" data-del>Remove</button>':''}`,
  (b,pp)=>{const t=pp.querySelector('.qb-in').value.trim(),r=pp.querySelector('.qb-rf input').checked;snapS();
   B.ang=B.ang.filter(m=>m!=ex);if(b.dataset.del==null&&t)B.ang.push({p:sel.slice(),r,t});u.sel=[];pop.hidden=true;done();svg.focus({preventScroll:true})})}
 function markSide(sel){const B=st(q),ex=B.sid.find(m=>[...m.p].sort().join('')==[...sel].sort().join(''));
  ask(`<p>Side ${sel.join('')}: write its length, or a letter. Equal sides get the same letter.</p><label>Write it <input class="qb-in" size="8" value="${ex?esc(ex.t):''}" placeholder="e.g. r, 5 cm"></label> <button class="btn sm" data-ok>OK</button>${ex?' <button class="btn sm ghost2" data-del>Remove</button>':''}`,
  (b,pp)=>{const t=pp.querySelector('.qb-in').value.trim();snapS();B.sid=B.sid.filter(m=>m!=ex);if(b.dataset.del==null&&t)B.sid.push({p:sel.slice(),t});u.sel=[];pop.hidden=true;done();svg.focus({preventScroll:true})})}
 function tap(x,y){const B=st(q),t=u.tool;
  if(t=='point'){const hp=hitPt(B,x,y);if(hp){name(hp,false);return}snapS();const s=snap(B,x,y),p={n:'',x:s.x,y:s.y};B.pts.push(p);render(h,q);name(p,true);return}
  if(t=='join'||t=='angle'||t=='side'){const hp=hitPt(B,x,y,26);if(!hp){hint.textContent=B.pts.length?'That missed the points. Tap on one of the dots.':'There are no points yet. Choose • Point first and put the points.';return}
   if(!hp.n){hint.textContent='This point has no letter yet. Choose its letter first.';name(hp,false);return}
   if(u.sel[u.sel.length-1]==hp.n)return;u.sel.push(hp.n);render(h,q);
   const need=t=='angle'?3:2;if(u.sel.length<need)hint.textContent=`${u.sel.join(', ')} chosen. Now tap the ${t=='angle'&&u.sel.length==1?'vertex (the corner point)':u.sel.length==1?'second point':'third point'}.`;else hint.textContent=(TOOLS.find(x=>x[0]==t)||[])[2];
   if(t=='join'&&u.sel.length==2){const [a,b]=u.sel;if(!B.seg.some(s=>(s[0]==a&&s[1]==b)||(s[0]==b&&s[1]==a))){snapS();B.seg.push([a,b])}u.sel=[];hint.textContent=`Joined ${a}${b}. `+TOOLS[2][2];done()}
   else if(t=='angle'&&u.sel.length==3)markAng(u.sel);else if(t=='side'&&u.sel.length==2)markSide(u.sel);return}
  if(t=='circle'){if(!u.kbC){u.kbC={x,y};hint.textContent='Now move the cross to the edge of the circle and press Enter.';return}const c=u.kbC;u.kbC=null;const r=Math.hypot(x-c.x,y-c.y);if(r>15){snapS();B.c.push({x:c.x,y:c.y,r});afterCircle()}done();if(B.c.length==1||(model(q).circ||[]).length>1)centre(h,q)}}
 const xy=e=>{const m=svg.getScreenCTM().inverse(),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const r=p.matrixTransform(m);return{x:Math.max(0,Math.min(W,r.x)),y:Math.max(0,Math.min(H,r.y))}};
 svg.addEventListener('pointerdown',e=>{const p=xy(e),B=st(q);u.kb=false;svg.setPointerCapture(e.pointerId);
  if(u.tool=='circle'){u.drag={c:p,r:0};return}
  if(u.tool=='pen'){u.pen=`M${p.x.toFixed(1)},${p.y.toFixed(1)}`;return}
  if(u.tool=='move'){const hp=hitPt(B,p.x,p.y,26);if(hp){snapS();u.drag={p:hp}}return}
  if(u.tool=='join'){const hp=hitPt(B,p.x,p.y,26);if(hp&&hp.n&&!u.sel.length){u.rub={a:hp,x:p.x,y:p.y,sx:p.x,sy:p.y};return}}
  u.down=p});
 svg.addEventListener('pointermove',e=>{if(!u.drag&&!u.pen&&!u.rub)return;const p=xy(e);
  if(u.drag&&u.drag.c){u.drag.r=Math.round(Math.hypot(p.x-u.drag.c.x,p.y-u.drag.c.y));render(h,q)}
  else if(u.drag&&u.drag.p){u.drag.p.x=p.x;u.drag.p.y=p.y;render(h,q)}
  else if(u.pen){u.pen+=` L${p.x.toFixed(1)},${p.y.toFixed(1)}`;render(h,q)}
  else if(u.rub){u.rub.x=p.x;u.rub.y=p.y;render(h,q)}});
 svg.addEventListener('pointerup',e=>{const p=xy(e),B=st(q);
  if(u.drag&&u.drag.c){const d=u.drag;u.drag=null;if(d.r>15){snapS();B.c.push({x:d.c.x,y:d.c.y,r:d.r});afterCircle()}done();if(B.c.length==1||(model(q).circ||[]).length>1)centre(h,q);return}
  if(u.drag&&u.drag.p){const pt=u.drag.p;u.drag=null;const s=snap(B,pt.x,pt.y,pt.n);pt.x=s.x;pt.y=s.y;done();return}
  if(u.pen){if(u.pen.includes('L')){snapS();B.pen.push(u.pen)}u.pen=null;done();return}
  if(u.rub){const r=u.rub;u.rub=null;if(Math.hypot(p.x-r.sx,p.y-r.sy)<8){render(h,q);tap(r.sx,r.sy);return}const hp=hitPt(B,p.x,p.y,26);
   if(hp&&hp!=r.a){if(!hp.n){render(h,q);hint.textContent='This point has no letter yet. Choose its letter first.';name(hp,false);return}const a=r.a.n,b=hp.n;if(!B.seg.some(s=>(s[0]==a&&s[1]==b)||(s[0]==b&&s[1]==a))){snapS();B.seg.push([a,b])}hint.textContent=`Joined ${a}${b}. `+TOOLS[2][2];done();return}
   render(h,q);hint.textContent='Let go on the second point to join.';return}
  if(u.down){u.down=null;tap(p.x,p.y)}});
 svg.addEventListener('keydown',e=>{const k=e.key,stp=e.shiftKey?1:6;
  if(k.startsWith('Arrow')){e.preventDefault();u.kb=true;if(k=='ArrowLeft')u.cx-=stp;if(k=='ArrowRight')u.cx+=stp;if(k=='ArrowUp')u.cy-=stp;if(k=='ArrowDown')u.cy+=stp;u.cx=Math.max(0,Math.min(W,u.cx));u.cy=Math.max(0,Math.min(H,u.cy));render(h,q);return}
  if(k=='Enter'||k==' '){e.preventDefault();u.kb=true;if(u.tool=='move'){const B=st(q);if(u.mv){const s=snap(B,u.cx,u.cy,u.mv.n);u.mv.x=s.x;u.mv.y=s.y;u.mv=null;done()}else{const hp=hitPt(B,u.cx,u.cy);if(hp){snapS();u.mv=hp;hint.textContent='Move the cross to the new place and press Enter.'}}return}
   if(u.tool=='pen')return;tap(u.cx,u.cy);return}
  if(k=='Escape'){u.sel=[];u.kbC=null;pop.hidden=true;render(h,q)}});
 svg.addEventListener('focus',()=>{if(svg.matches(':focus-visible')){u.kb=true;render(h,q)}});
 svg.addEventListener('blur',()=>{u.kb=false;render(h,q)});
 h.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!h.contains(b)||pop.contains(b))return;
  if(b.dataset.step){setStep(b.dataset.step);return}
  if(b.dataset.x=='more'){const m=h.querySelector('.qb-more'),op=m.hidden;m.hidden=!op;b.setAttribute('aria-expanded',op);return}
  if(b.closest('.qb-more'))h.querySelector('.qb-more').hidden=true;
  if(b.dataset.t){setTool(b.dataset.t);return}
  if(b.dataset.x=='centre'){snapS();centre(h,q);return}
  if(b.dataset.x=='full'){const row=h.closest('.qb-row')||h,on=!row.classList.contains('qb-big');row.classList.toggle('qb-big',on);document.body.classList.toggle('qb-big-on',on);h.querySelectorAll('.qb-more [data-x=full]').forEach(x=>{x.setAttribute('aria-pressed',on);x.innerHTML=IC('expand')+(on?' Close big board':' Big board')});if(!on){const cd=h.closest('.q');cd&&cd.scrollIntoView({block:'start'})}return}
  if(b.dataset.x=='undo'){const s=u.hist.pop();if(s){ST.qb[q.ref]=JSON.parse(s);done()}return}
  if(b.dataset.x=='clear'){if(!st(q).pts.length&&!st(q).c.length)return;snapS();ST.qb[q.ref]={c:[],pts:[],seg:[],ang:[],sid:[],pen:[]};u.sel=[];setTool('circle');done();return}
  if(b.dataset.x=='send'||b.dataset.x=='hint'){const R=check(q,st(q)),probe=guide(q,R,0);
   if(b.dataset.x=='hint'&&u.gkey==probe.key)u.glvl=(u.glvl||0)+1;else u.glvl=0;u.gkey=probe.key;
   const G=guide(q,R,u.glvl);u.hl='';const card=h.closest('.q');card&&card.querySelectorAll('.qfigw .qb-hlg').forEach(x=>x.remove());if(G.target&&card)point(card,q,G.target);else render(h,q);
   const out=h.querySelector('.qb-say');out.innerHTML=G.html;const B=st(q);if(G.all&&!B.ok&&typeof award=='function'){try{award(5,'qb'+q.ref)}catch(e){}}B.sent=(B.sent||0)+1;B.hints=(B.hints||0)+(b.dataset.x=='hint'?1:0);B.ok=G.all;keep();out.scrollIntoView({behavior:'smooth',block:'nearest'})}});
 setTool(u.tool);setStep(st(q).c.length&&check(q,st(q)).draw.every(x=>x[0])?'mark':'draw',1);hint.textContent=st(q).c.length?TOOLS[1][2]:TOOLS[0][2];render(h,q);
 if(matchMedia('(max-width:760px)').matches){row.classList.add('qb-big');document.body.classList.add('qb-big-on');const fb=h.querySelector('.qb-more [data-x=full]');if(fb){fb.setAttribute('aria-pressed','true');fb.innerHTML=IC('expand')+' Close big board'}}
 return h}
/* ---------- pointers from "Reveal next thought" ---------- */
function hlSvg(f,pt,refl){const out=[];const A=k=>{const r=k.endsWith('>'),[x,y,z]=k.replace('>','').split('').map(pt);if(!x||!y||!z)return;out.push(`<path class="qb-hl" d="${arcPath(y,x,z,r,r?20:28).d}"/>`)};
 if(f.a)A(f.a);if(f.e)f.e.split(' ').forEach(A);if(f.s)f.s.split(' ').forEach(s=>{const a=pt(s[0]),b=pt(s[1]);if(a&&b)out.push(`<line class="qb-hl" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`)});return out.join('')}
function point(card,q,f){const {P:FP}=figPts(FG(q)),sv=q.fig?card.querySelector('.qfigw svg'):null;
 if(sv){sv.querySelectorAll('.qb-hlg').forEach(x=>x.remove());const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','qb-hlg');g.innerHTML=hlSvg(f,n=>FP[n]?{x:FP[n][0],y:FP[n][1]}:null);sv.appendChild(g)}
 const h=card.querySelector('.qb');if(h){const B=st(q);h._ui.hl=hlSvg(f,n=>P(B,n)||null);render(h,q)}}
/* ---------- hooks used by the Question bank (arena.js) ---------- */
window.qbBanner=mod=>{if(typeof QBF=='undefined'||(typeof TPK!='undefined'&&TPK.cur!='circles')||!/^#?practice(-|$)/.test(location.hash.replace(/^#/,'')))return'';
 const has=[3,4,5,6,7].includes(+mod)||!+mod;
 return`<div class="qb-ban">${typeof asha=='function'?asha('point'):''}<div><b>${typeof uiIco=='function'?uiIco('draw'):''} Draw and mark</b><p>${has?'Under each book question, press <b>Draw and mark</b> (or <b>Draw it from the words</b> when the book has no picture). Draw the figure, mark what the question gives and what the rules give, then send it to Asha Ma’am.':'The book questions are in Modules 3 to 7. Under each one you can draw the figure, mark what you know, and Asha Ma’am checks it.'}</p><button class="btn sm" data-qb5>Show the book questions</button></div></div>`};
window.qbBtn=q=>qbOn(q)?`<div class="fabtns"><button class="btn sm qb-open" data-qbopen>${typeof uiIco=='function'?uiIco('draw'):''} ${q.fig?'Draw and mark':'Draw it from the words'}</button></div>`:'';
window.qbThoughts=q=>{if(!qbOn(q))return null;const F=QBF[q.ref],n=(F.p||[]).length;
 return[['S · Draw and mark',q.fig?'Draw this figure again on the board, and mark everything the question gives.':'There is no picture. Draw the figure from the words on the board, then mark everything the question gives.',{open:1}],
  ...(F.p||[]).map((f,i)=>[`C · Hidden fact ${i+1} of ${n}`,f.look,{hl:f}]),
  ['A · Aim','Now look at what you must find. Which facts on your figure lead to it?'],
  ...(q.sol||[]).map((s,i)=>['N · Work it out · step '+(i+1),fm(s)]),
  ['C · Check it',(typeof CHKT!='undefined'&&(CHKT[q.f]||CHKT.int))||'Put your answer back into the figure. Does everything fit?']]};
window.qbThought=(card,q,t)=>{if(!t||!t[2])return;if(t[2].open){const h=open(card,q);h.scrollIntoView({behavior:'smooth',block:'nearest'})}if(t[2].hl)point(card,q,t[2].hl)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-qbopen]');if(!b)return;const card=b.closest('.q');if(!card)return;const q=Q.find(x=>x.id==+card.dataset.id);if(!q)return;
 const h=open(card,q);b.closest('.fabtns').remove();h.querySelector('.qb-svg').focus({preventScroll:true});h.scrollIntoView({behavior:'smooth',block:'nearest'})});
/* leaving the page never leaves a big board covering the screen */
addEventListener('hashchange',()=>{document.body.classList.remove('qb-big-on');document.querySelectorAll('.qb-row.qb-big').forEach(r=>r.classList.remove('qb-big'))});
window.QB={check,model,vOK,open,guide,ruleOf};
})();
