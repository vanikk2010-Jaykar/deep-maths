'use strict';
/* =====================================================================
   Draw it yourself: before seeing the site's figure, the child turns the
   words of a problem into a picture.
   - Flat figures (Circles, and a few in Surface area): a board with
     points, lines and circles. Then the numbers from the question, and
     "?" for what must be found, are put on the parts they belong to.
   - Solids (Surface area): choose the solid the words describe, stretch
     it to the right shape, then put the numbers on its parts.
   "Check my figure" tests what matters (is OM at 90° to the chord? is
   6 cm on OM?), not neatness, and gives a hint for each missing piece.
   Everything works with a finger, a mouse or the keyboard.
   Each chapter fills DRAW in its own files; Circles' table is below.
   ===================================================================== */
const DRAW={};
{
const NS='http://www.w3.org/2000/svg',W=320,H=250,SN=10;
const snap=v=>Math.round(v/SN)*SN;
const near=(p,q,t=9)=>Math.hypot(p[0]-q[0],p[1]-q[1])<=t;
const segD=(p,a,b)=>{const ab=sub(b,a),t=Math.max(0,Math.min(1,dot(sub(p,a),ab)/(dot(ab,ab)||1)));return dist(p,add(a,mul(ab,t)))};
const lineD=(p,a,b)=>{const ab=sub(b,a);return Math.abs((p[0]-a[0])*ab[1]-(p[1]-a[1])*ab[0])/(Math.hypot(ab[0],ab[1])||1)};
const ang=(a,b)=>{const u=unit(a),v=unit(b);return Math.acos(Math.min(1,Math.abs(dot(u,v))))*180/PI};

/* ---------- reading a drawing: what each part IS ---------- */
function reader(B){const C=B.circs;
 const P=i=>B.pts[i];
 const onC=(p,c)=>Math.abs(dist(p,c.c)-c.r)<=9,isCen=(p,c)=>near(p,c.c,7);
 const R={C,P,onC,isCen,_B:B,near,ang,segs:B.segs,
  seg:s=>[P(s.a),P(s.b)],
  /* the kind of a segment, compared with circle c */
  kind:(s,c)=>{if(!c)return'line';const[a,b]=R.seg(s);
   if((isCen(a,c)&&onC(b,c))||(isCen(b,c)&&onC(a,c)))return'radius';
   if(onC(a,c)&&onC(b,c))return segD(c.c,a,b)<=7?'diameter':'chord';
   return'line'},
  lab:t=>B.labels.find(l=>l.t===t),
  /* the object a label sits on */
  obj:l=>!l?null:l.on.type=='seg'?B.segs[l.on.i]:l.on.type=='circ'?B.circs[l.on.i]:B.pts[l.on.i],
  perp:(s1,s2)=>{const[a,b]=R.seg(s1),[c,d]=R.seg(s2);return Math.abs(90-ang(sub(b,a),sub(d,c)))<=8},
  touches:(s1,s2)=>{const[a,b]=R.seg(s1),[c,d]=R.seg(s2);return segD(a,c,d)<=7||segD(b,c,d)<=7},
  len:s=>{const[a,b]=R.seg(s);return dist(a,b)}};
 return R}

/* ---------- the flat board ---------- */
function planeBoard(h,k,D){
 const B={pts:[],segs:[],circs:[],labels:[]},hist=[];let tool='line',pend=null,sel=null,cur=[160,120];
 const letters='ABCDEFGHIJKLMNPQRSTUVWXYZ';
 const save=()=>hist.push(JSON.stringify(B));
 const chips=D.chips;
 h.innerHTML=`<div class="dw"><p class="dw-q">${D.p}</p>
  <div class="dw-tools" role="toolbar" aria-label="Drawing tools">
   ${[['point','Point'],['line','Line'],['circle','Circle'],['label','Put a number']].map(([t,n])=>`<button type="button" class="dw-t" data-t="${t}" aria-pressed="${t==tool}">${n}</button>`).join('')}
   <button type="button" class="dw-t" data-a="undo">Undo</button><button type="button" class="dw-t" data-a="clear">Clear</button></div>
  <p class="dw-how" aria-live="polite"></p>
  <div class="dw-chips" role="group" aria-label="Numbers from the question: pick one, then tap where it belongs"><span class="dw-cl">From the question:</span>${chips.map((c,j)=>`<button type="button" class="lbl-c${/^\?|^Find/.test(c)?' find':''}" data-j="${j}" aria-pressed="false">${c}</button>`).join('')}</div>
  <svg class="dw-svg" viewBox="0 0 ${W} ${H}" tabindex="0" role="application" aria-label="Drawing board. Use the arrow keys to move the cross, and Enter to place."><defs><pattern id="dwg-${k}" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1.1" fill="#CFC3D2"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#dwg-${k})"/><g class="dw-art"></g><g class="dw-cur"></g></svg>
  <div class="rowb dw-acts"><button type="button" class="btn" data-a="check">Check my figure</button><button type="button" class="btn alt" data-a="model" disabled title="Check your own figure first">Show the site’s figure</button><button type="button" class="btn alt" data-a="share">Share my drawing</button>${typeof aiOn=='function'&&aiOn()?'<button type="button" class="btn alt" data-a="asha">Ask Asha Ma’am about my figure</button>':''}</div>
  <div class="dw-out" aria-live="polite"></div><div class="dw-model" hidden></div></div>`;
 const svg=$('.dw-svg',h),art=$('.dw-art',svg),how=$('.dw-how',h),out=$('.dw-out',h);
 const HOW={point:'Tap the board to place a point.',line:'Tap where the line starts, then where it ends. A centre or a point you already made is joined exactly.',circle:'Tap the centre, then tap a point on the circle.',label:'Pick a number below, then tap the line, circle or point it belongs to.'};
 const setTool=t=>{tool=t;pend=null;$$('.dw-t[data-t]',h).forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==t));how.textContent=HOW[t];draw()};
 const ptAt=q=>{let i=B.pts.findIndex(p=>near(p,q,10));if(i<0){/* a tap on a circle sits exactly on it */
   let on=0;for(const c of B.circs){if(Math.abs(dist(q,c.c)-c.r)<10){const u=unit(sub(q,c.c));q=add(c.c,mul(u,c.r));on=1;break}}
   /* a tap on a line sits exactly on it: the foot of a distance line lands on the chord */
   if(!on)for(const g of B.segs){const a=B.pts[g.a],b=B.pts[g.b];if(segD(q,a,b)<9){const ab=sub(b,a),t=dot(sub(q,a),ab)/dot(ab,ab);q=add(a,mul(ab,t));break}}
   B.pts.push([q[0],q[1]]);B.pts[B.pts.length-1].n=letters[(B.pts.length-1)%letters.length];i=B.pts.length-1}return i};
 const nearest=q=>{let best=null,bd=14;B.segs.forEach((s,i)=>{const d=segD(q,B.pts[s.a],B.pts[s.b]);if(d<bd){bd=d;best={type:'seg',i}}});
  B.circs.forEach((c,i)=>{const d=Math.abs(dist(q,c.c)-c.r);if(d<bd){bd=d;best={type:'circ',i}}});B.pts.forEach((p,i)=>{const d=dist(q,p);if(d<bd-3){bd=d;best={type:'pt',i}}});return best};
 const lpos=on=>{if(on.type=='seg'){const s=B.segs[on.i],a=B.pts[s.a],b=B.pts[s.b],m=mid2(a,b),u=unit(sub(b,a));return add(m,[-u[1]*12,u[0]*12])}
  if(on.type=='circ'){const c=B.circs[on.i];return add(c.c,[c.r*.72,-c.r*.72])}const p=B.pts[on.i];return add(p,[12,-12])};
 const mid2=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const act=q=>{if(tool!='label')q=[snap(q[0]),snap(q[1])];
  if(tool=='point'){save();ptAt(q)}
  else if(tool=='line'){if(pend==null){pend=ptAt(q);save();how.textContent='Now tap where the line ends.'}else{const j=ptAt(q);if(j!=pend){B.segs.push({a:pend,b:j})}pend=null;how.textContent=HOW.line}}
  else if(tool=='circle'){if(pend==null){save();pend=ptAt(q);how.textContent='Now tap a point on the circle.'}else{const c=B.pts[pend],r=dist(c,q);if(r>8)B.circs.push({c:[c[0],c[1]],r,cn:pend});pend=null;how.textContent=HOW.circle}}
  else if(tool=='label'){if(sel==null){how.textContent='First pick a number below.';return}const o=nearest(q);if(!o){how.textContent='Tap closer to a line, a circle or a point.';return}
   save();B.labels=B.labels.filter(l=>l.t!==chips[sel]);B.labels.push({t:chips[sel],on:o});sel=null;$$('.dw-chips .lbl-c',h).forEach(b=>b.setAttribute('aria-pressed','false'))}
  draw()};
 function draw(){let s='';B.circs.forEach(c=>s+=`<circle cx="${c.c[0]}" cy="${c.c[1]}" r="${c.r.toFixed(1)}" fill="none" stroke="#6A3F86" stroke-width="2.2"/>`);
  B.segs.forEach(g=>{const a=B.pts[g.a],b=B.pts[g.b];s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#2E1A3D" stroke-width="2.2"/>`});
  B.pts.forEach((p,i)=>s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${i===pend?5.5:3.5}" fill="${i===pend?'#D6336C':'#2E1A3D'}"/><text x="${p[0]-12}" y="${p[1]-7}" class="dw-n">${p.n}</text>`);
  B.labels.forEach(l=>{const q=lpos(l.on),w=l.t.length*6.6+10;s+=`<rect x="${(q[0]-w/2).toFixed(1)}" y="${(q[1]-10).toFixed(1)}" width="${w.toFixed(1)}" height="18" rx="5" class="dw-lb${/^\?|^Find/.test(l.t)?' find':''}"/><text x="${q[0].toFixed(1)}" y="${(q[1]+3).toFixed(1)}" text-anchor="middle" class="dw-lt">${l.t}</text>`});
  art.innerHTML=s;$('.dw-cur',svg).innerHTML=svg.classList.contains('kb')?`<path d="M${cur[0]-8},${cur[1]}h16M${cur[0]},${cur[1]-8}v16" stroke="#D6336C" stroke-width="2"/>`:''}
 const toSvg=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
 svg.addEventListener('pointerdown',e=>{svg.classList.remove('kb');act(toSvg(e))});
 svg.addEventListener('keydown',e=>{const d={ArrowLeft:[-SN,0],ArrowRight:[SN,0],ArrowUp:[0,-SN],ArrowDown:[0,SN]}[e.key];
  if(d){e.preventDefault();svg.classList.add('kb');cur=[Math.max(0,Math.min(W,cur[0]+d[0])),Math.max(0,Math.min(H,cur[1]+d[1]))];draw()}
  else if(e.key=='Enter'||e.key==' '){e.preventDefault();svg.classList.add('kb');act(cur)}});
 h.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){setTool(t.dataset.t);return}
  const c=e.target.closest('.dw-chips .lbl-c');if(c){if(tool!='label')setTool('label');sel=+c.dataset.j;$$('.dw-chips .lbl-c',h).forEach(b=>b.setAttribute('aria-pressed',b===c));how.textContent=`Now tap the part “${chips[sel]}” belongs to.`;return}
  const a=e.target.closest('[data-a]');if(!a)return;
  if(a.dataset.a=='undo'){if(hist.length){Object.assign(B,JSON.parse(hist.pop()));B.pts.forEach((p,i)=>p.n=letters[i%letters.length])}pend=null;draw()}
  if(a.dataset.a=='clear'){save();B.pts=[];B.segs=[];B.circs=[];B.labels=[];pend=null;draw();out.innerHTML=''}
  if(a.dataset.a=='check')report(D.check(reader(B),B));
  if(a.dataset.a=='model')showModel(h,k);
  if(a.dataset.a=='asha')askAsha(D.p,describe(B),out);
  if(a.dataset.a=='share')dwShare(h,k)});
 const report=L=>{const ok=L.every(x=>x[0]);if(typeof clEv=='function')clEv(k,ok?'Draw it: figure correct':'Draw it: not yet',L.filter(x=>!x[0]).map(x=>x[1]).join('; '),L.filter(x=>x[0]).length+' of '+L.length);if(ok){ST.drawn=ST.drawn||{};ST.drawn[k]=1;save2()}
  out.innerHTML=dwSay(L,'figure');unlockModel(h)};
 setTool('line')}
const save2=()=>{if(typeof save=='function')save()};
/* the check, said the way Asha Ma'am would say it: what is right, then ONE thing to look at again (a hint, never the answer) */
function dwSay(L,what){const good=L.filter(x=>x[0]),bad=L.filter(x=>!x[0]),ok=!bad.length;
 return`<div class="dw-say${ok?' ok':''}">${typeof asha=='function'?asha(ok?'point':'talk'):''}<div class="dw-sb"><p class="dw-sh">${ok?`Well done! Your ${what} shows the whole question.`:good.length?`Good start: ${good.length} of ${L.length} things are right.`:`Let’s look at your ${what} together.`}</p>
  ${ok?`<p>Now you can see which rule links what you know to what you must find.</p>`:`<p class="dw-look"><b>Look again:</b> ${bad[0][1]}</p>${bad.length>1?`<p class="dw-small">Fix this first, then check again. ${bad.length-1} more thing${bad.length>2?'s':''} after that.</p>`:'<p class="dw-small">Fix it, then check again.</p>'}`}
  <details class="dw-all"><summary>Every check</summary><ul class="dw-res">${L.map(([o,m])=>`<li class="${o?'ok':'no'}">${o?'✓':'○'} ${m}</li>`).join('')}</ul></details></div></div>`}
/* the site's figure opens only after the child has checked their own */
function unlockModel(h){$$('[data-a=model]',h).forEach(b=>{b.disabled=false;b.removeAttribute('title')})}
/* the child's drawing as a picture, to send to a parent or teacher */
function dwShare(h,k){const sv=$('.dw-svg',h);if(!sv)return;const c=sv.cloneNode(true);const vb=(sv.getAttribute('viewBox')||'0 0 600 400').split(/\s+/).map(Number);
 c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.setAttribute('width',vb[2]*2);c.setAttribute('height',vb[3]*2);
 $$('[class*=dw-cur]',c).forEach(x=>x.remove());
 const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c));const im=new Image();
 im.onload=()=>{const cv=document.createElement('canvas');cv.width=vb[2]*2;cv.height=vb[3]*2;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(im,0,0,cv.width,cv.height);
  cv.toBlob(b=>{if(!b)return;const mm=String(k).match(/^m(\d+)c(\d+)$/),f=new File([b],'Deep Maths drawing'+(mm?' '+mm[1]+'.'+mm[2]:'')+'.png',{type:'image/png'});
   if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'My drawing',text:'My drawing for this question, from Deep Maths.'}).catch(()=>{});
   else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);if(typeof toast=='function')toast('Your drawing is saved as a picture. You can send it to your teacher or parent.')}},'image/png')};
 im.src=src}
function describe(B){const n=i=>B.pts[i].n;
 return[`${B.circs.length} circle(s)`+B.circs.map(c=>` centre ${n(c.cn)} radius ${Math.round(c.r)}`).join(';'),
  'segments: '+B.segs.map(s=>n(s.a)+n(s.b)+' length '+Math.round(dist(B.pts[s.a],B.pts[s.b]))).join(', '),
  'labels: '+B.labels.map(l=>`"${l.t}" on ${l.on.type=='seg'?'segment '+n(B.segs[l.on.i].a)+n(B.segs[l.on.i].b):l.on.type=='circ'?'the circle':'point '+n(l.on.i)}`).join(', ')].join('. ')}
function askAsha(p,d,out){const box=document.createElement('div');box.className='dw-asha';out.appendChild(box);
 aiRun(box,`${typeof RULES!='undefined'?RULES:''}\n\nA Grade 7 child drew a figure for this question before solving it. Look at how they pictured it. In at most 4 short sentences: say what they pictured well, then the ONE most important thing missing or wrong in the figure (not the calculation). Never solve the problem.\n\nQUESTION: ${p}\nTHE CHILD'S FIGURE (described): ${d}`,{cache:false})}
function showModel(h,k){const m=$('.dw-model',h);if(!m.hidden){m.hidden=true;return}
 const S=typeof LBL!='undefined'&&LBL[k];if(!S)return;const{svg,at}=lblFigure(S);
 /* the site's figure with every name and number in its place */
 const tags=S.t.map(([w],i)=>{const q=at[i],wd=w.length*5.3+8;return`<rect x="${(q[0]-wd/2).toFixed(1)}" y="${(q[1]-7.5).toFixed(1)}" width="${wd.toFixed(1)}" height="15" rx="4" class="dw-lb${/^Find|^\?/.test(w)?' find':''}"/><text x="${q[0].toFixed(1)}" y="${(q[1]+3.5).toFixed(1)}" text-anchor="middle" class="dw-lt dw-sm">${w}</text>`}).join('');
 m.innerHTML=`<p class="dw-mh">The site’s figure. Compare it with yours: is everything in the question on both?</p>${svg}`;
 const g=$('.lbl-hot',m);if(g)g.outerHTML=`<g>${tags}</g>`;m.hidden=false}

/* ---------- the solid board: choose, stretch, label ---------- */
const KINDS=[['cuboid','Cuboid'],['cube','Cube'],['cylinder','Cylinder'],['cone','Cone'],['sphere','Sphere'],['pyramid','Pyramid']];
const KDIM={cuboid:['l','b','h'],cube:['a'],cylinder:['r','h'],cone:['r','h'],sphere:['r'],pyramid:['a','h']};
const KDN={l:'length',b:'breadth',h:'height',a:'side',r:'radius'};
function solidBoard(h,k,D){let kind=null,dm={};const lab={};let sel=null;
 h.innerHTML=`<div class="dw"><p class="dw-q">${D.p}</p>
  <p class="dw-step"><b>1.</b> Which solid is it?</p><div class="dw-kinds" role="group" aria-label="Solids">${KINDS.map(([t,n])=>`<button type="button" class="dw-t" data-k="${t}" aria-pressed="false">${n}</button>`).join('')}</div>
  <div class="dw-s2" hidden><p class="dw-step"><b>2.</b> Make its shape match the question: drag the pink handles, or use the buttons. <b>3.</b> Put each number on the part it measures.</p>
   <div class="dw-sg"><svg class="dw-svg dw-sol" viewBox="0 0 ${W} ${H}" role="img" aria-label="Your solid"></svg>
    <div><div class="dw-dims"></div><div class="dw-chips" role="group" aria-label="Numbers to put on the solid">${D.chips.map((c,j)=>`<button type="button" class="lbl-c${/^\?|^Find/.test(c[0])?' find':''}" data-j="${j}" aria-pressed="false">${c[0]}</button>`).join('')}</div></div></div></div>
  <div class="rowb dw-acts"><button type="button" class="btn" data-a="check">Check my solid</button><button type="button" class="btn alt" data-a="model" disabled title="Check your own solid first">Show the site’s figure</button><button type="button" class="btn alt" data-a="share">Share my drawing</button></div>
  <div class="dw-out" aria-live="polite"></div><div class="dw-model" hidden></div></div>`;
 const svg=$('.dw-sol',h),out=$('.dw-out',h);
 /* one fixed scale for each solid (so stretching it shows), centred on the board */
 const mk=(t,d)=>t=='cuboid'?SOL.box(d.l,d.b,d.h):t=='cube'?SOL.box(d.a,d.a,d.a):t=='cylinder'?SOL.cylinder(d.r,d.h):t=='cone'?SOL.cone(d.r,d.h):t=='sphere'?SOL.sphere(d.r):SOL.pyramid([[0,0],[d.a,0],[d.a,d.a],[0,d.a]],d.h);
 const big=t=>fitView(solPts(mk(t,{l:12,b:12,h:12,a:12,r:t=='sphere'?7:6})),W,H,{yaw:32,tilt:22,pad:18}).s;
 const vw=()=>fitView(solPts(S0()),W,H,{yaw:32,tilt:22,pad:18,max:big(kind)});
 /* the parts a number can go on, for each solid */
 const parts=()=>{const v=vw(),l=dm.l||dm.a,b=dm.b||dm.a,hh=dm.h||dm.a,r=dm.r,P=v.P,m=(a,c,t=.5)=>[a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t],t=v.yaw*PI/180,rim=(rr,y,sd)=>P([sd*rr*Math.cos(t),y,-sd*rr*Math.sin(t)]);
  if(kind=='cuboid'||kind=='cube')return{l:m(P([0,0,b]),P([l,0,b])),b:m(P([l,0,b]),P([l,0,0])),h:m(P([l,0,b]),P([l,hh,b])),walls:P([l,hh*.5,b*.5]),diag:m(P([0,0,0]),P([l,hh,b]),.38),in:P([l*.35,hh*.62,b])};
  if(kind=='cylinder')return{r:m(P([0,dm.h,0]),rim(r,dm.h,-1)),d:m(rim(r,dm.h,-1),rim(r,dm.h,1),.75),h:m(rim(r,0,1),rim(r,dm.h,1)),curved:m(rim(r,0,-1),rim(r,dm.h,-1),.35),in:P([0,dm.h*.45,0])};
  if(kind=='cone')return{r:m(P([0,0,0]),rim(r,0,-1)),h:m(P([0,0,0]),P([0,dm.h,0]),.62),l:m(rim(r,0,1),P([0,dm.h,0])),curved:m(rim(r,0,-1),P([0,dm.h,0]),.4),in:P([0,dm.h*.2,0])};
  if(kind=='sphere'){const c=P([0,0,0]),s=v.s;return{r:[c[0]+r*s*.5,c[1]],curved:[c[0]-r*s*.62,c[1]-r*s*.62],in:[c[0]-r*s*.2,c[1]+r*s*.45]}}
  if(kind=='pyramid'){const a=dm.a;return{a:m(P([0,0,a]),P([a,0,a])),h:m(P([a/2,0,a/2]),P([a/2,dm.h,a/2]),.6),in:P([a/2,dm.h*.25,a/2])}}return{}};
 /* edge numbers sit just outside the solid, and no two places overlap */
 const spots=()=>{const pt=parts(),v=vw(),c=v.P(solCtr(S0())),ks=Object.keys(pt);
  ks.forEach(n=>{if(['l','b','h','r','a','d'].includes(n)&&!(kind=='cone'&&n=='h')&&!(kind=='sphere')){const u=unit(sub(pt[n],c));pt[n]=add(pt[n],mul(u,14))}});
  for(let it=0;it<30;it++)for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){const a=pt[ks[i]],b=pt[ks[j]],d=dist(a,b);if(d<25){const u=d<.1?[1,0]:unit(sub(b,a)),m=(25-d)/2;pt[ks[i]]=sub(a,mul(u,m));pt[ks[j]]=add(b,mul(u,m))}}
  ks.forEach(n=>{pt[n]=[Math.max(12,Math.min(W-12,pt[n][0])),Math.max(12,Math.min(H-12,pt[n][1]))]});return pt};
 const handles=()=>{const v=vw(),P=v.P,l=dm.l||dm.a,b=dm.b||dm.a,hh=dm.h||dm.a;
  if(kind=='cuboid')return[['l',P([l,0,b]),[1,0,0]],['b',P([0,0,b]),[0,0,1]],['h',P([0,hh,b]),[0,1,0]]];
  if(kind=='cube')return[['a',P([l,0,b]),[1,0,0]]];
  if(kind=='cylinder'||kind=='cone')return[['r',P([dm.r,0,0]),[1,0,0]],['h',P([0,dm.h,0]),[0,1,0]]];
  if(kind=='sphere')return[['r',P([dm.r,0,0]),[1,0,0]]];if(kind=='pyramid')return[['a',P([dm.a,0,dm.a]),[1,0,0]],['h',P([dm.a/2,dm.h,dm.a/2]),[0,1,0]]];return[]};
 const S0=()=>mk(kind,dm);
 const draw=()=>{const v=vw(),pt=spots();let s=solidSVG(S0(),v,{});
  if(kind=='cuboid'||kind=='cube'){const l=dm.l||dm.a,b=dm.b||dm.a,hh=dm.h||dm.a;s+=`<line x1="${v.P([0,0,0])[0]}" y1="${v.P([0,0,0])[1]}" x2="${v.P([l,hh,b])[0]}" y2="${v.P([l,hh,b])[1]}" stroke="#D6336C" stroke-width="1.6" stroke-dasharray="5 4"/>`}
  if(kind=='cylinder'){const t=v.yaw*PI/180,a=v.P([-dm.r*Math.cos(t),dm.h,dm.r*Math.sin(t)]),c=v.P([dm.r*Math.cos(t),dm.h,-dm.r*Math.sin(t)]);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#0E8A8C" stroke-width="2"/>`}
  if(kind=='cone'){const a=v.P([0,0,0]),c=v.P([0,dm.h,0]);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#D6336C" stroke-width="2" stroke-dasharray="5 4"/>`}
  if(kind=='sphere'){const c=v.P([0,0,0]);s+=`<line x1="${c[0]}" y1="${c[1]}" x2="${c[0]+dm.r*v.s}" y2="${c[1]}" stroke="#0E8A8C" stroke-width="2"/>`}
  const ks=Object.keys(pt);s+=ks.map((n,i)=>{const q=pt[n],L=lab[n];return`<g class="lbl-t${L!=null?' ok':''}" data-p="${n}" tabindex="0" role="button" aria-label="Place ${i+1}${L!=null?': '+D.chips[L][0]:''}"><circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="11"/><text x="${q[0].toFixed(1)}" y="${(q[1]+4).toFixed(1)}" text-anchor="middle">${L!=null?'✓':i+1}</text></g>`}).join('');
  s+=handles().map(([n,q])=>`<circle class="dw-h" data-h="${n}" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="8"/>`).join('');
  svg.innerHTML=s;
  $('.dw-dims',h).innerHTML=KDIM[kind].map(n=>`<div class="dw-dim"><span>${KDN[n]}</span><button type="button" class="dw-t" data-d="${n}" data-v="-1" aria-label="${KDN[n]} smaller">−</button><b>${dm[n]}</b><button type="button" class="dw-t" data-d="${n}" data-v="1" aria-label="${KDN[n]} larger">+</button></div>`).join('');
  $$('.dw-chips .lbl-c',h).forEach(b=>{const j=+b.dataset.j,on=Object.keys(lab).find(n=>lab[n]===j);b.classList.toggle('ok',!!on)})};
 const setDim=(n,v)=>{dm[n]=Math.max(1,Math.min(kind=='sphere'?7:12,Math.round(v*2)/2));draw()};
 const place=(p)=>{if(sel==null){out.innerHTML='<p class="dw-hint">First pick a number on the right.</p>';return}for(const n in lab)if(lab[n]===sel)delete lab[n];lab[p]=sel;sel=null;$$('.dw-chips .lbl-c',h).forEach(b=>b.setAttribute('aria-pressed','false'));draw()};
 h.addEventListener('click',e=>{const kb=e.target.closest('[data-k]');if(kb){kind=kb.dataset.k;dm=Object.fromEntries(KDIM[kind].map(n=>[n,n=='h'?5:n=='r'?3:4]));for(const n in lab)delete lab[n];
   $$('[data-k]',h).forEach(b=>b.setAttribute('aria-pressed',b===kb));$('.dw-s2',h).hidden=false;draw();return}
  const d=e.target.closest('[data-d]');if(d){setDim(d.dataset.d,dm[d.dataset.d]+ +d.dataset.v*.5);return}
  const c=e.target.closest('.dw-chips .lbl-c');if(c){sel=+c.dataset.j;$$('.dw-chips .lbl-c',h).forEach(b=>b.setAttribute('aria-pressed',b===c));return}
  const t=e.target.closest('.lbl-t');if(t){place(t.dataset.p);return}
  const a=e.target.closest('[data-a]');if(!a)return;
  if(a.dataset.a=='check'){const L=checkSolid(D,kind,dm,lab);if(typeof clEv=='function')clEv(k,L.every(x=>x[0])?'Draw it: solid correct':'Draw it: not yet',L.filter(x=>!x[0]).map(x=>x[1]).join('; '),L.filter(x=>x[0]).length+' of '+L.length);out.innerHTML=dwSay(L,'solid');unlockModel(h);if(L.every(x=>x[0])){ST.drawn=ST.drawn||{};ST.drawn[k]=1;save2()}}
  if(a.dataset.a=='model')showModel(h,k);
  if(a.dataset.a=='share')dwShare(h,k)});
 h.addEventListener('keydown',e=>{const t=e.target.closest('.lbl-t');if(t&&(e.key=='Enter'||e.key==' ')){e.preventDefault();place(t.dataset.p)}
  const hd=e.target.closest('.dw-h');if(hd){const s={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(s){e.preventDefault();setDim(hd.dataset.h,dm[hd.dataset.h]+s*.5)}}});
 /* drag a handle along its own direction */
 svg.addEventListener('pointerdown',e=>{const hd=e.target.closest('.dw-h');if(!hd)return;e.preventDefault();const n=hd.dataset.h,ax=handles().find(x=>x[0]==n)[2],v=vw(),o=v.P([0,0,0]),u=sub(v.P(ax),o),uu=dot(u,u),r=svg.getBoundingClientRect(),x0=e.clientX,y0=e.clientY,d0=dm[n];
  const mv=ev=>{const d=[(ev.clientX-x0)/r.width*W,(ev.clientY-y0)/r.height*H];setDim(n,d0+dot(d,u)/uu)};
  const up=()=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up)};document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up)})}
/* what a solid drawing must show: the right solid, the right shape, the numbers on the right parts */
/* the question's sizes scaled to what the board can make (1 to 12): a wall 10 m by 0.3 m becomes 12 by 1 */
function fitDims(D){const g=D.dims||{},mx=Math.max(...Object.values(g),1),o={};for(const n in g)o[n]=Math.max(1,Math.min(12,Math.round(g[n]/mx*12*2)/2));return o}
function checkSolid(D,kind,dm,lab){const L=[],ok=kind===D.kind||(D.kind=='cuboid'&&kind=='cube'&&D.cube);
 L.push([ok,ok?`It is a ${D.kind}.`:kind?`Look at the words again: ${D.why}`:'First choose the solid.']);if(!ok)return L;
 /* shape: compare the sizes the child made with the sizes in the question */
 const g=fitDims(D),ks=Object.keys(g).filter(n=>dm[n]!=null);let shapeOK=true,msg='';
 for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){const a=ks[i],b=ks[j],want=g[a]/g[b],have=dm[a]/dm[b];
  if(want/have>1.45||have/want>1.45){shapeOK=false;msg=`In the question the ${KDN[a]} is ${want>1?(want>1.15?'more than':'about the same as'):'less than'} the ${KDN[b]}. Make your ${D.kind} match.`}}
 if(ks.length>1)L.push([shapeOK,shapeOK?'Its shape matches the sizes in the question.':msg]);
 D.chips.forEach(([t,p],j)=>{const on=Object.keys(lab).find(n=>lab[n]===j),good=on===p||(Array.isArray(p)&&p.includes(on)),nm=x=>kind=='cone'&&x=='l'?'slant height':PN[x];
  L.push([good,good?`“${t}” is on the ${nm(Array.isArray(p)?p[0]:p)}.`:on?`“${t}” is not the ${nm(on)}. ${D.hint&&D.hint[t]||'Read the question again: which part does it measure?'}`:`Put “${t}” on your solid.`])});
 return L}
const PN={sl:'slant height',l:'length',b:'breadth',h:'height',a:'side',r:'radius',d:'diameter',walls:'side faces',diag:'diagonal',in:'inside (the space it holds)',curved:'curved surface'};

WG.drawIt=h=>{const k=h.dataset.c,D=DRAW[k];if(!D){h.innerHTML='';return}D.kind?solidBoard(h,k,D):planeBoard(h,k,D)};

/* ---------- Circles: ten word problems to draw ---------- */
const need=(o,yes,no)=>[!!o,o?yes:no];
const circ1=R=>R.C[0];
const segWith=(R,t)=>{const l=R.lab(t);return l&&l.on.type=='seg'?R.obj(l):null};
Object.assign(DRAW,{
 m3c2:{p:'A circular track has a radius of 35 m. How long is one round?',chips:['35 m','?'],check:R=>{const c=circ1(R),s=segWith(R,'35 m'),q=R.lab('?');
  return[need(c,'You drew the track: a circle.','Draw the track: a circle.'),need(s&&c&&R.kind(s,c)=='radius','35 m is on a radius, from the centre to the circle.','Put 35 m on a radius: a line from the centre to the circle.'),need(q&&q.on.type=='circ','“?” is on the circle: the length round.','Put “?” on the circle itself: one round is the length round.')]}},
 m3c3:{p:'Find the perimeter of a semicircle of radius 7 cm.',chips:['7 cm','?'],check:R=>{const c=circ1(R),d=c&&R.C&&R.seg&&B_segs(R).find(s=>R.kind(s,c)=='diameter'),s=segWith(R,'7 cm');
  return[need(c,'You drew the circle the semicircle comes from.','Draw a circle first; half of it is the semicircle.'),need(d,'You drew the straight edge: a diameter.','Draw the straight edge of the semicircle: a diameter through the centre.'),need(s&&c&&R.kind(s,c)=='radius','7 cm is on a radius.','7 cm is the radius: put it on a line from the centre to the circle.'),need(R.lab('?')&&R.lab('?').on.type=='circ','“?” is on the curve.','The perimeter includes the curved part: put “?” on the circle.')]}},
 m3c4:{p:'A wheel of diameter 70 cm turns 10 times. How far does it go?',chips:['70 cm','?'],check:R=>{const c=circ1(R),s=segWith(R,'70 cm');
  return[need(c,'You drew the wheel.','Draw the wheel: a circle.'),need(s&&c&&R.kind(s,c)=='diameter','70 cm is on a diameter, right across through the centre.','70 cm is the diameter: draw a line right across through the centre and put it there.'),need(R.lab('?')&&R.lab('?').on.type=='circ','“?” is on the rim: one turn rolls one circumference.','Put “?” on the circle: in one turn the wheel moves one circumference.')]}},
 m3c5:{p:'A round garden has a radius of 14 m. Find its area.',chips:['14 m','?'],check:R=>{const c=circ1(R),s=segWith(R,'14 m');
  return[need(c,'You drew the garden.','Draw the garden: a circle.'),need(s&&c&&R.kind(s,c)=='radius','14 m is on a radius.','14 m is the radius: from the centre to the edge.'),need(R.lab('?')&&R.lab('?').on.type=='circ','“?” is on the garden.','Put “?” on the circle: the area is the space it encloses.')]}},
 m3c6:{p:'A path 3 m wide runs round a round garden of radius 10 m. Find the area of the path.',chips:['10 m','3 m','?'],check:R=>{const C=R.C,cc=C.length>=2&&near(C[0].c,C[1].c,8),inner=cc&&(C[0].r<C[1].r?C[0]:C[1]),outer=cc&&(C[0].r<C[1].r?C[1]:C[0]),a=segWith(R,'10 m'),b=segWith(R,'3 m');
  const across=b&&inner&&outer&&(()=>{const[p,q]=R.seg(b);return(R.onC(p,inner)&&R.onC(q,outer))||(R.onC(q,inner)&&R.onC(p,outer))})();
  return[need(cc,'You drew two circles with the same centre: the garden and the outer edge of the path.','Draw the garden, then a bigger circle with the same centre for the outer edge of the path.'),need(a&&inner&&R.kind(a,inner)=='radius','10 m is the radius of the garden: the small circle.','10 m is the garden’s radius: from the centre to the small circle.'),need(across,'3 m is across the path, from the small circle to the big one.','3 m is the width of the path: a short line from the small circle out to the big one.'),need(R.lab('?'),'“?” marks what you must find.','Put “?” on your figure.')]}},
 m4c5:{p:'A chord is 16 cm long and 6 cm from the centre. Find the radius.',chips:['16 cm','6 cm','?'],check:R=>{const c=circ1(R),ch=segWith(R,'16 cm'),d=segWith(R,'6 cm'),r=segWith(R,'?');
  return[need(c,'You drew the circle.','Draw the circle.'),need(ch&&c&&R.kind(ch,c)=='chord','16 cm is on a chord.','16 cm is a chord: a line joining two points of the circle, not through the centre.'),
   need(d&&ch&&c&&R.seg(d).some(p=>R.isCen(p,c))&&R.touches(d,ch)&&R.perp(d,ch),'6 cm is on the line from the centre that meets the chord at 90°.','6 cm is the distance from the centre: draw a line from the centre to the chord, at 90° to it.'),
   need(r&&c&&R.kind(r,c)=='radius','“?” is on a radius.','The radius is what you must find: draw a line from the centre to the circle and put “?” on it. Best: to an end of the chord.')]}},
 m4c6:{p:'Chords AB and CD cross at P. PA = 4, PB = 6 and PC = 3. Find PD.',chips:['4','6','3','?'],check:R=>{const c=circ1(R),s=t=>segWith(R,t),a=s('4'),b=s('6'),d=s('3'),q=s('?');
  const ends=g=>g&&c&&R.seg(g).some(p=>R.onC(p,c)),line=(g,h2)=>g&&h2&&ang(sub(...R.seg(g).reverse()),sub(...R.seg(h2).reverse()))<10;
  return[need(c,'You drew the circle.','Draw the circle.'),need(ends(a)&&ends(b),'4 and 6 are on pieces that end on the circle.','PA and PB are pieces of one chord: each goes from the crossing point to the circle.'),
   need(line(a,b),'4 and 6 are on the same chord, on either side of P.','4 and 6 must be the two pieces of ONE chord, on either side of the crossing point.'),need(ends(d)&&ends(q)&&line(d,q),'3 and “?” are the two pieces of the other chord.','3 and “?” are the two pieces of the second chord.')]}},
 m6c4:{p:'In ABCD, ∠A = 105° and ∠C = 75°. Is there a circle through A, B, C and D?',chips:['105°','75°'],check:R=>{const a=R.lab('105°'),c=R.lab('75°'),quad=B_segs(R).length>=4;
  const opp=a&&c&&a.on.type=='pt'&&c.on.type=='pt'&&!B_segs(R).some(s=>(s.a==a.on.i&&s.b==c.on.i)||(s.b==a.on.i&&s.a==c.on.i));
  return[need(quad,'You drew the four sides.','Draw the quadrilateral: four sides.'),need(a&&a.on.type=='pt'&&c&&c.on.type=='pt','The angles are on corners.','An angle sits at a corner: tap a corner to put 105° and 75° there.'),need(opp,'105° and 75° are on opposite corners, A and C.','A and C are opposite corners: they are not joined by a side.')]}},
 m7c2:{p:'P is 13 cm from the centre. The radius is 5 cm. Find the length of the tangent PT.',chips:['13 cm','5 cm','?'],check:R=>{const c=circ1(R),op=segWith(R,'13 cm'),ot=segWith(R,'5 cm'),pt=segWith(R,'?');
  const tang=pt&&c&&Math.abs(lineD(c.c,...R.seg(pt))-c.r)<=9&&R.seg(pt).some(p=>R.onC(p,c));
  return[need(c,'You drew the circle.','Draw the circle.'),need(op&&c&&R.seg(op).some(p=>R.isCen(p,c))&&R.seg(op).some(p=>dist(p,c.c)>c.r+9),'13 cm goes from the centre to P, outside the circle.','13 cm is from the centre to P, a point outside the circle.'),
   need(ot&&c&&R.kind(ot,c)=='radius','5 cm is on a radius.','5 cm is the radius: from the centre to the circle (best: to the point where the tangent touches).'),need(tang,'“?” is on a line from P that just touches the circle: the tangent.','The tangent from P just touches the circle at one point. Draw it and put “?” on it.')]}},
 m7c6:{p:'From P, a tangent PT and a secant through A and B are drawn. PA = 4 and PB = 9. Find PT.',chips:['4','9','?'],check:R=>{const c=circ1(R),a=segWith(R,'4'),b=segWith(R,'9'),t=segWith(R,'?');
  const fromOut=g=>g&&c&&R.seg(g).some(p=>dist(p,c.c)>c.r+9)&&R.seg(g).some(p=>R.onC(p,c));
  const tang=t&&c&&Math.abs(lineD(c.c,...R.seg(t))-c.r)<=9;
  return[need(c,'You drew the circle.','Draw the circle.'),need(fromOut(a)&&fromOut(b),'4 and 9 go from P to the circle.','PA and PB both start at P outside, and end on the circle.'),
   need(a&&b&&R.len(a)<R.len(b)&&ang(sub(...R.seg(a)),sub(...R.seg(b)))<10,'4 is the near part, 9 the whole secant, on one line.','PA (4) is the near part and PB (9) the whole secant: both on the same line from P.'),need(tang,'“?” is on the tangent.','The tangent just touches the circle once: put “?” on it.')]}}
});
function B_segs(R){return R._B?R._B.segs:[]}
window.DRAW=DRAW;window.fitDims=fitDims;
}
