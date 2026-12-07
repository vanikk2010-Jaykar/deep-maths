'use strict';
/* =====================================================================
   Concept Movies — step-by-step animated explanations with captions.
   Each movie = { steps:[{c:caption, d:seconds, loop:bool}], draw(k,t,p,T) }
   k = current step, t = 0..1 progress of the current step,
   p(i) = eased progress of the element introduced in step i (1 if past, 0 if future),
   T = seconds since the step started (for looping motion).
   ===================================================================== */
const MV={},MW=480,MH=320;
const RMO=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}})();
const easeOut=t=>1-Math.pow(1-t,3),easeBack=t=>{const c=1.6;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const L2=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
const morph=(P,Q,t)=>P.map((p,i)=>L2(p,Q[i],t));
const rot=(p,c,a)=>{const s=Math.sin(a),co=Math.cos(a),x=p[0]-c[0],y=p[1]-c[1];return[c[0]+x*co-y*s,c[1]+x*s+y*co]};
const refl=(p,a,b)=>{const d=unit(sub(b,a)),v=sub(p,a),pr=add(a,mul(d,dot(v,d)));return sub(mul(pr,2),p)};
const cen=P=>[P.reduce((s,q)=>s+q[0],0)/P.length,P.reduce((s,q)=>s+q[1],0)/P.length];
const plen=(P,closed)=>{let s=0;const n=P.length;for(let i=0;i<(closed?n:n-1);i++)s+=dist(P[i],P[(i+1)%n]);return s};
/* point at fraction f along a polyline (closed optional) */
function along(P,f,closed){const Q=closed?[...P,P[0]]:P,L=plen(P,closed)*clamp(f,0,1);let acc=0;for(let i=0;i<Q.length-1;i++){const d=dist(Q[i],Q[i+1]);if(acc+d>=L-1e-9){const u=d?(L-acc)/d:0;return{p:L2(Q[i],Q[i+1],u),i,dir:Math.atan2(Q[i+1][1]-Q[i][1],Q[i+1][0]-Q[i][0])}}acc+=d}const m=Q.length-1;return{p:Q[m],i:m-1,dir:Math.atan2(Q[m][1]-Q[m-1][1],Q[m][0]-Q[m-1][0])}}
function partial(P,f,closed){const Q=closed?[...P,P[0]]:P,L=plen(P,closed)*clamp(f,0,1);let acc=0;const out=[Q[0]];for(let i=0;i<Q.length-1;i++){const d=dist(Q[i],Q[i+1]);if(acc+d>=L){out.push(L2(Q[i],Q[i+1],d?(L-acc)/d:0));return out}out.push(Q[i+1]);acc+=d}return out}
const pts=P=>P.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');
const sample=(f,n=80)=>{const o=[];for(let i=0;i<=n;i++)o.push(f(i/n));return o};
/* ---------- drawing kit (all return SVG strings) ---------- */
const G={
 /* stroke a polyline progressively; amount a in 0..1 */
 trace:(P,a,col=C.side,w=4,closed=false,ex='')=>a<=0?'':`<polyline points="${pts(a>=1&&closed?[...P,P[0]]:partial(P,a,closed))}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`,
 /* closed shape: outline traced, fill fades in */
 shape:(P,a,fill='#4F46E5',col=C.side,w=3.5,fo=.14)=>a<=0?'':(a>=.6?`<polygon points="${pts(P)}" fill="${fill}" fill-opacity="${(fo*clamp((a-.6)/.4,0,1)).toFixed(3)}" stroke="none"/>`:'')+G.trace(P,a,col,w,true),
 fillp:(P,fill,op=.18,ex='')=>`<polygon points="${pts(P)}" fill="${fill}" fill-opacity="${op}" stroke="none" ${ex}/>`,
 seg:(a,b,amt,col=C.side,w=4,ex='')=>amt<=0?'':`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${lerp(a[0],b[0],amt).toFixed(1)}" y2="${lerp(a[1],b[1],amt).toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`,
 dash:(a,b,amt,col=C.mute,w=2.5)=>G.seg(a,b,amt,col,w,'stroke-dasharray="7 6"'),
 fade:(s,a)=>a<=0||!s?'':a>=1?s:`<g opacity="${a.toFixed(3)}">${s}</g>`,
 pop:(s,a,c)=>{if(a<=0)return'';if(a>=1)return s;const k=Math.max(0.001,easeBack(a));return`<g opacity="${Math.min(1,a*2).toFixed(2)}" transform="translate(${c[0]} ${c[1]}) scale(${k.toFixed(3)}) translate(${-c[0]} ${-c[1]})">${s}</g>`},
 move:(s,dx,dy)=>`<g transform="translate(${dx.toFixed(1)} ${dy.toFixed(1)})">${s}</g>`,
 spin:(s,c,deg)=>`<g transform="rotate(${deg.toFixed(2)} ${c[0].toFixed(1)} ${c[1].toFixed(1)})">${s}</g>`,
 dot:(p,col=C.ink,r=5)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${col}"/>`,
 ring:(p,col=C.ang,r=12,w=3,op=1)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${w}" opacity="${op}"/>`,
 /* text with a white halo so it stays readable over lines */
 t:(p,s,col=C.ink,sz=17,anc='middle',wt=700)=>(sz=Math.max(14,sz*1.05),`<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" fill="${col}" font-size="${sz}" font-weight="${wt}" text-anchor="${anc}" dominant-baseline="middle" paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">${s}</text>`),
 /* rounded label pill */
 tag:(p,s,bg=C.ink,fg='#fff',sz=15)=>{sz=Math.max(13.5,sz*1.02);const w=Math.max(28,String(s).replace(/<[^>]+>/g,'').length*sz*.56+18),h=sz+12;return`<g><rect x="${(p[0]-w/2).toFixed(1)}" y="${(p[1]-h/2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="${h/2}" fill="${bg}"/><text x="${p[0].toFixed(1)}" y="${(p[1]+1).toFixed(1)}" fill="${fg}" font-size="${sz}" font-weight="700" text-anchor="middle" dominant-baseline="middle">${s}</text></g>`},
 /* vertex labels pushed away from the centre */
 vl:(P,names,a=1,col=C.ink,d=19)=>{if(a<=0)return'';const c=cen(P);return G.fade(P.map((q,i)=>names[i]?G.t(add(q,mul(unit(sub(q,c)),d)),names[i],col,17):'').join(''),a)},
 /* angle arc at P between rays to A and B (smaller angle), swept by amount a */
 arc:(P,A,B,a=1,r=26,col=C.ang,op=.25)=>{if(a<=0)return'';const a1=Math.atan2(A[1]-P[1],A[0]-P[0]),a2=Math.atan2(B[1]-P[1],B[0]-P[0]);let d=a2-a1;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;return S.arcRaw(P,a1,d*a,r,col,op)},
 /* interior angle arc of polygon P at vertex i (handles reflex) */
 iarc:(P,i,a=1,r=26,col=C.ang,op=.25)=>{if(a<=0)return'';const w=interiorWedge(P,i);return S.arcRaw(P[i],w.a1,w.delta*a,r,col,op)},
 right:(P,A,B,s=13,col=C.ang)=>{const u=unit(sub(A,P)),v=unit(sub(B,P)),p1=add(P,mul(u,s)),p3=add(P,mul(v,s)),p2=add(p1,mul(v,s));return`<polyline points="${pts([p1,p2,p3])}" fill="none" stroke="${col}" stroke-width="2.5"/>`},
 tick:(a,b,n=1,col=C.side)=>S.tick(a,b,n,col),
 par:(a,b,n=1,col=C.par)=>S.par(a,b,n,col),
 ok:(p,a=1,sz=26)=>G.pop(`<circle cx="${p[0]}" cy="${p[1]}" r="${sz/2}" fill="#10B981"/><polyline points="${p[0]-sz*.22},${p[1]} ${p[0]-sz*.04},${p[1]+sz*.18} ${p[0]+sz*.25},${p[1]-sz*.16}" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,a,p),
 no:(p,a=1,sz=26)=>G.pop(`<circle cx="${p[0]}" cy="${p[1]}" r="${sz/2}" fill="#E5484D"/><path d="M${p[0]-sz*.18},${p[1]-sz*.18} L${p[0]+sz*.18},${p[1]+sz*.18} M${p[0]+sz*.18},${p[1]-sz*.18} L${p[0]-sz*.18},${p[1]+sz*.18}" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`,a,p),
 /* walking arrow (a little turtle) at p heading dir (radians) */
 walker:(p,dir,col=C.ink)=>`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${deg(dir).toFixed(1)})"><path d="M14,0 L-9,-10 L-4,0 L-9,10 Z" fill="${col}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g>`,
 ant:(p,dir)=>`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${deg(dir).toFixed(1)})"><ellipse cx="-8" cy="0" rx="7" ry="5" fill="#7C2D12"/><circle cx="1" cy="0" r="4" fill="#7C2D12"/><circle cx="8" cy="0" r="4.5" fill="#7C2D12"/><path d="M-4,-4 L-6,-11 M1,-3 L1,-11 M5,-3 L8,-10 M-4,4 L-6,11 M1,3 L1,11 M5,3 L8,10 M11,-2 L16,-7 M11,2 L16,7" stroke="#7C2D12" stroke-width="1.6"/></g>`,
 pencil:(p)=>`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(-35)"><rect x="2" y="-5" width="44" height="10" rx="2" fill="#F59E0B" stroke="#92400E" stroke-width="1.5"/><path d="M2,-5 L-10,0 L2,5 Z" fill="#FDE68A" stroke="#92400E" stroke-width="1.5"/><path d="M-10,0 L-5,-2 L-5,2 Z" fill="#1B1B2F"/></g>`,
 big:(p,s,col=C.ink,sz=26)=>G.t(p,s,col,sz,'middle',800),
 pulse:T=>.5+.5*Math.sin(T*5),
};
/* ---------- the player ---------- */
/* reading time for one caption: about 0.38 s a word, plus a breath; key steps get extra time */
const tPlainMv=h=>String(h).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const readMs=(html,isKey)=>clamp(String(html).replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length*.38+1.4,3.2,11)*1000+(isKey?1800:0);
const FADE=520;
/* Elements that are new in a step and that the step's own drawing shows at full size from the start
   are grown in smoothly: lines extend from their first point, arcs and outlines are traced, filled
   shapes and labels fade in. Elements the step already animates itself are left alone. */
const MV_RE=/<(line|path|polyline|polygon|circle|text|rect|ellipse)\b[^>]*?(?:\/>|>[\s\S]*?<\/\1>)/g;
const mvSet=s=>new Set(String(s).match(MV_RE)||[]);
function mvGrow(out,fresh,el){if(!fresh||!fresh.size)return{out,busy:false};let i=0,busy=false;
 out=out.replace(MV_RE,m=>{if(!fresh.has(m))return m;const tag=m.slice(1,m.indexOf(' ')),isTxt=tag=='text',g=clamp((el-Math.min(i++,5)*110-(isTxt?260:0))/(isTxt?380:620),0,1);if(g>=1)return m;busy=true;const e=ease(g);
  const stroked=/stroke="(?!none)/.test(m),filled=/fill="(?!none)/.test(m)&&!/fill-opacity="0"/.test(m);
  if(tag=='line'&&!/stroke-dasharray/.test(m)){const n=k=>+((m.match(new RegExp(' '+k+'="([-\\d.]+)"'))||[])[1]);const x1=n('x1'),y1=n('y1'),x2=n('x2'),y2=n('y2');
   if([x1,y1,x2,y2].every(isFinite))return m.replace(/ x2="[-\d.]+"/,` x2="${lerp(x1,x2,e).toFixed(1)}"`).replace(/ y2="[-\d.]+"/,` y2="${lerp(y1,y2,e).toFixed(1)}"`)}
  if(stroked&&!filled&&!/stroke-dasharray|pathLength/.test(m)&&tag!='text')return m.replace(/^<(\w+)/,`<$1 pathLength="1" stroke-dasharray="${e.toFixed(3)} 1"`);
  return m.replace(/^<(\w+)/,`<$1 opacity="${e.toFixed(3)}"`).replace(/(<\w+ opacity="[\d.]+")([^>]*?) opacity="([\d.]+)"/,(x,a,b,o)=>a.replace(/opacity="([\d.]+)"/,(y,v)=>`opacity="${(+v*+o).toFixed(3)}"`)+b)});
 return{out,busy}}
function Movie(host,key,M){
 const n=M.steps.length,W=M.w||MW,H=M.h||MH;let k=0,t0=performance.now(),auto=false,heldAt=0,raf=0,prev='',fade0=-1e9,started=false,resume=false,fresh=null,narr=false,narrAt=-1;
 host.innerHTML=`<div class="mv" tabindex="0" aria-label="Animation: ${M.title||'concept'}">
 <div class="mv-stage"><svg class="mv-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${M.title||'Animated diagram'}"></svg>
  <button class="mv-big" data-a="auto" aria-label="Play"><span>▶</span></button>
  <button class="mv-fs" data-a="fs" aria-label="Full screen" title="Full screen">⤢</button>
  <div class="mv-done" hidden>✓ Watched</div><div class="mv-prog" aria-hidden="true"><i></i></div></div>
 <div class="mv-teach"><div class="mv-av" aria-hidden="true">${typeof asha=='function'?asha('talk'):''}<span>Asha Ma'am</span></div><div class="mv-bub" aria-live="polite"><div class="mv-count"></div><div class="mv-key">⭐ Important — remember this!</div><p class="mv-cap"></p></div>
 <details class="mv-all"><summary>Show all steps</summary><ol class="mv-list">${M.steps.map((s,i)=>`<li data-i="${i}"><button data-go="${i}"><span class="mv-num">${i+1}</span><span class="mv-txt">${fm(s.c)}</span></button></li>`).join('')}</ol></details></div>
 <div class="mv-ctl"><button class="mv-b play" data-a="auto"></button><button class="mv-b mv-snd" data-a="snd" hidden></button><button class="mv-b" data-a="prev" aria-label="Previous step">◀<span> Back</span></button><div class="mv-dots" role="tablist">${M.steps.map((_,i)=>`<button data-go="${i}" aria-label="Step ${i+1}"></button>`).join('')}</div><button class="mv-b" data-a="replay" aria-label="Replay this step">↺<span> Replay</span></button><button class="mv-b pri" data-a="next">Next ▶</button></div></div>`;
 const box=$('.mv',host),svg=$('svg',host),lis=$$('.mv-list li',host),dots=$$('.mv-dots button',host),nx=$('[data-a=next]',host),cnt=$('.mv-count',host),pb=$('.mv-b.play',host),big=$('.mv-big',host),bar=$('.mv-prog i',host);
 const p_=(t)=>i=>k>i?1:k==i?ease(t):0;
 const markDone=()=>{try{ST.seen=ST.seen||{};if(!ST.seen[key]){ST.seen[key]=1;save();host.dispatchEvent(new CustomEvent('mvdone',{bubbles:true,detail:key}))}}catch(e){}$('.mv-done',host).hidden=false};
 const KEYS=M.keys||(typeof MVKEY!='undefined'&&MVKEY[key])||[n-1],cap=$('.mv-cap',host),av=$('.mv-av',host);let pose='talk';
 const dur=i=>(M.steps[i].d||1.6)*1000,hold=i=>Math.max(readMs(M.steps[i].c,KEYS.includes(i))-dur(i)*.5,1600);
 const ui=()=>{lis.forEach((li,i)=>{li.className=i<k?'past':i==k?'on':'fut'});dots.forEach((d,i)=>{d.className=i<k?'past':i==k?'on':''});cnt.textContent=`Step ${k+1} of ${n}`;cap.innerHTML=fm(M.steps[k].c);
  const isKey=KEYS.includes(k);box.classList.toggle('is-key',isKey);const want=isKey?'point':'talk';
  if(want!=pose&&typeof asha=='function'){pose=want;av.innerHTML=asha(want)+"<span>Asha Ma'am</span>"}
  av.classList.remove('talking');void av.offsetWidth;av.classList.add('talking');playUI()};
 const atEnd=()=>k==n-1&&performance.now()-t0>=dur(k);
 const playUI=()=>{pb.innerHTML=auto?'❚❚<span> Pause</span>':(atEnd()?'↺<span> Play again</span>':'▶<span> Play</span>');pb.setAttribute('aria-label',auto?'Pause':'Play');box.classList.toggle('playing',auto);
  nx.innerHTML=k<n-1?'Next ▶':'↺ Again';$('[data-a=prev]',host).disabled=k==0};
 const fin=j=>{try{return M.draw(j,1,p_(1),9)}catch(e){return''}};
 const freshFor=j=>{if(RMO)return null;const a=mvSet(fin(j)),b=j>0?mvSet(fin(j-1)):new Set();b.forEach(x=>a.delete(x));return a};
 const frame=now=>{raf=0;if(!document.body.contains(host)){io&&io.disconnect();if(narr&&typeof VO!='undefined')VO.stopIf(host);return}const st=M.steps[k],d=dur(k),el=now-t0,t=RMO?1:Math.min(1,el/d),T=el/1000;if(fresh===null)fresh=freshFor(k);
  let out;try{out=M.draw(k,t,p_(t),RMO&&st.loop?0:T)}catch(e){out=`<text x="20" y="40" fill="red">${e.message}</text>`;console.error(key,e)}
  const gr=mvGrow(out,fresh,el);out=gr.out;
  const f=RMO?1:Math.min(1,(now-fade0)/FADE);if(f<1&&prev)out+=`<g opacity="${(1-ease(f)).toFixed(3)}" pointer-events="none">${prev}</g>`;
  svg.innerHTML=out;if(f>=1)prev='';
  if(k==n-1&&t>=1)markDone();
  let ph=t;if(auto&&t>=1&&!narr){if(!heldAt)heldAt=now;const h=hold(k);ph=1;if(now-heldAt>h){if(k<n-1){go(k+1,true);return}auto=false;playUI()}}
  bar.style.width=((k+Math.min(1,auto?(t<1?t*.5:.5+.5*Math.min(1,(now-(heldAt||now))/hold(k))):t))/n*100).toFixed(2)+'%';
  if(t<1||f<1||gr.busy||(st.loop&&!RMO)||auto)raf=requestAnimationFrame(frame)};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
 const busy=()=>{const st=M.steps[k];return!RMO&&!st.loop&&performance.now()-t0<dur(k)};
 const finish=()=>{t0=performance.now()-dur(k)-1;kick()};
 const go=(i,keepAuto)=>{const j=clamp(i,0,n-1);if(j!=k||!keepAuto){prev=svg.innerHTML.replace(/<g opacity="[\d.]+" pointer-events="none">[\s\S]*$/,'');fade0=performance.now()}k=j;fresh=freshFor(k);t0=performance.now();heldAt=0;if(!keepAuto){auto=false;if(narr)stopNarr()}ui();kick()};
 const say=i=>{const st=M.steps[i];return st.say||tPlainMv(st.c)};
 const stopNarr=()=>{narr=false;if(typeof VO!='undefined')VO.stopIf(host)};
 /* Asha Ma'am reads the steps as one smooth reading; each line that starts moves the picture to its step */
 const startNarr=()=>{if(typeof VO=='undefined'||!VO.canSpeak()||!VO.mv())return;narr=true;const from=k;
  VO.read(M.steps.slice(from).map((s,i)=>({text:say(from+i),id:'s'+(from+i)})),{owner:host,onLine:id=>{const j=+String(id).slice(1);if(narr&&j!=k&&j<n)go(j,true)}}).then(ok=>{if(!narr)return;narr=false;if(ok){t0=Math.min(t0,performance.now()-dur(k));heldAt=performance.now()-hold(k)+700}kick()})};
 const play=(byUser)=>{auto=true;started=true;if(atEnd())go(0,true);else heldAt=0;playUI();kick();if(byUser||(typeof VO!='undefined'&&VO.on))startNarr()};
 const pause=()=>{auto=false;if(narr)stopNarr();playUI()};
 host.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-go]');if(!b){if(e.target.closest('.mv-stage')){auto?pause():play(true)}return}
  if(b.dataset.go!==undefined){go(+b.dataset.go);return}const a=b.dataset.a;
  if(a=='snd'){if(typeof VO!='undefined'){VO.setMv(!VO.mv());sndUI();if(!VO.mv()&&narr)stopNarr();else if(VO.mv()&&auto&&!narr)startNarr()}return}
  if(a=='next'){if(busy())finish();else go(k<n-1?k+1:0)}else if(a=='prev')go(k-1);else if(a=='replay')go(k);
  else if(a=='auto'){auto?pause():play(true)}
  else if(a=='fs'){try{if(document.fullscreenElement)document.exitFullscreen();else(box.requestFullscreen||box.webkitRequestFullscreen).call(box)}catch(x){box.classList.toggle('mv-max')}}});
 box.addEventListener('keydown',e=>{if(e.key=='ArrowRight'){e.preventDefault();if(busy())finish();else go(k+1)}else if(e.key=='ArrowLeft'){e.preventDefault();go(k-1)}else if(e.key==' '){e.preventDefault();auto?pause():play(true)}});
 /* plays by itself when it comes into view; pauses when scrolled away, resumes on return */
 let io=null;if('IntersectionObserver' in window&&!RMO){io=new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(!document.body.contains(host)){io.disconnect();return}
  if(v&&!started){started=true;play()}else if(!v&&auto){resume=true;pause()}else if(v&&resume){resume=false;play()}},{threshold:.55});io.observe($('.mv-stage',host))}
 if(ST.seen&&ST.seen[key])$('.mv-done',host).hidden=false;
 const sb=$('.mv-snd',host);const sndUI=()=>{if(typeof VO=='undefined')return;sb.hidden=!VO.canSpeak();sb.innerHTML=VO.mv()?'🔊<span> Voice on</span>':'🔇<span> Voice off</span>';sb.setAttribute('aria-pressed',VO.mv());sb.setAttribute('aria-label',VO.mv()?'Asha Ma’am’s voice is on. Turn it off':'Turn on Asha Ma’am’s voice')};sndUI();if(typeof VO!='undefined')VO.whenReady(sndUI);
 ui();kick()}
WG.movie=h=>{const key=h.dataset.mv,M=MV[key];if(!M){h.innerHTML='<p class="rd">Animation coming soon.</p>';return}
 if(!M.choose){Movie(h,key,M);return}
 const ch=M.choose;h.innerHTML=`<div class="mv-choose" role="group" aria-label="${ch.label}"><span>${ch.label}:</span>${ch.opts.map(o=>`<button data-v="${o[0]}" class="${o[0]==ch.def?'on':''}" aria-pressed="${o[0]==ch.def}">${o[1]}</button>`).join('')}</div><div class="mv-inner"></div>`;
 const run=(MM)=>{const old=$('.mv-inner',h),fresh=document.createElement('div');fresh.className='mv-inner';old.replaceWith(fresh);Movie(fresh,key,MM)};
 $$('.mv-choose button',h).forEach(b=>b.onclick=()=>{$$('.mv-choose button',h).forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});run(ch.make(+b.dataset.v))});
 Movie($('.mv-inner',h),key,M)};
