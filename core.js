'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PI=Math.PI,rad=d=>d*PI/180,deg=r=>r*180/PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const C={side:'#4F46E5',ang:'#F4634E',diag:'#10B981',par:'#F59E0B',ink:'#1B1B2F',mute:'#8A8AA3',soft:'#EEF0FF',circ:'#7C3AED',rad:'#10B981',chord:'#4F46E5',arc:'#F59E0B',tan:'#0EA5E9'};
const fr=(a,b)=>`<span class="fr"><i>${a}</i><b>${b}</b></span>`;
const fm=s=>String(s).replace(/\{\{(.+?)\/(.+?)\}\}/g,(m,a,b)=>fr(a,b)).replace(/\^\(([^)]+)\)/g,'<sup>$1</sup>').replace(/\^(\d)/g,'<sup>$1</sup>');
const r1=x=>String(Math.round(x*10)/10),r2=x=>String(Math.round(x*100)/100);
/* ---------- vectors & geometry ---------- */
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,k)=>[a[0]*k,a[1]*k],mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
const unit=a=>{const l=Math.hypot(a[0],a[1])||1;return[a[0]/l,a[1]/l]};
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const ang3=(P,A,B)=>deg(Math.acos(clamp(dot(sub(A,P),sub(B,P))/((dist(P,A)*dist(P,B))||1),-1,1)));
const area=p=>{let s=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]});return s/2};
const intAngles=p=>{const sg=Math.sign(area(p))||1,n=p.length;return p.map((c,i)=>{const pr=p[(i+n-1)%n],nx=p[(i+1)%n],e1=sub(c,pr),e2=sub(nx,c);return 180-deg(Math.atan2(cross(e1,e2),dot(e1,e2)))*sg})};
function inPoly(pt,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){if((p[i][1]>pt[1])!=(p[j][1]>pt[1])&&pt[0]<(p[j][0]-p[i][0])*(pt[1]-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c}return c}
function segDist(p,a,b){const ab=sub(b,a),t=clamp(dot(sub(p,a),ab)/(dot(ab,ab)||1),0,1);return dist(p,add(a,mul(ab,t)))}
function segInter(a,b,c,d){const r=sub(b,a),s=sub(d,c),den=cross(r,s);if(Math.abs(den)<1e-9)return null;const t=cross(sub(c,a),s)/den,u=cross(sub(c,a),r)/den;return(t>1e-6&&t<1-1e-6&&u>1e-6&&u<1-1e-6)?add(a,mul(r,t)):null}
function lineInter(p1,d1,p2,d2){const den=cross(d1,d2);if(Math.abs(den)<1e-9)return null;const t=cross(sub(p2,p1),d2)/den;return add(p1,mul(d1,t))}
function isSimple(p){const n=p.length;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){if(i==0&&j==n-1)continue;if(segInter(p[i],p[(i+1)%n],p[j],p[(j+1)%n]))return false}return true}
function regPoly(n,cx,cy,R,irr=false,start=-90){const o=[];for(let i=0;i<n;i++){let a=start+360*i/n;if(irr)a+=[0,14,-9,16,-12,10,-14,8,-6,13,-10,5][i%12]*(i%2?1:-1)*(n>3?0.9:0.5);o.push([cx+R*Math.cos(rad(a)),cy+R*Math.sin(rad(a))])}return o}
function interiorWedge(p,i){const n=p.length,P=p[i],N=p[(i+1)%n],Q=p[(i+n-1)%n],an=Math.atan2(N[1]-P[1],N[0]-P[0]),ap=Math.atan2(Q[1]-P[1],Q[0]-P[0]);let d=ap-an;while(d>PI)d-=2*PI;while(d<=-PI)d+=2*PI;const th=intAngles(p)[i];const delta=th<180?d:d-Math.sign(d)*2*PI;return{a1:an,delta}}
/* ---------- state / HUD ---------- */
const ST={xp:0,streak:0,best:0,done:{},mode:'student'};
try{Object.assign(ST,JSON.parse(localStorage.getItem('g7circ')||'{}'))}catch(e){}
function save(){try{localStorage.setItem('g7circ',JSON.stringify(ST))}catch(e){}}
function toast(t){const e=$('#toast');if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1400)}
function updHud(){const e=$('#hud');if(e)e.innerHTML=`<b>⭐ ${ST.xp} XP</b><b>🔥 ${ST.streak}</b><b>Lv ${Math.floor(ST.xp/100)+1}</b>`;$$('.mt').forEach(m=>{const d=ST.done['mod'+m.dataset.m];let x=m.querySelector('.dn');if(d&&!x){x=document.createElement('span');x.className='dn';x.textContent='✓';m.appendChild(x)}})}
function award(n,key){if(key){if(ST.done[key])return;ST.done[key]=1}ST.xp+=n;ST.streak++;ST.best=Math.max(ST.best,ST.streak);save();updHud();toast('+'+n+' XP')}
function miss(){ST.streak=0;save();updHud()}
/* ---------- SVG helpers ---------- */
const S={
svg:(w,h,inner,cls='')=>`<svg viewBox="0 0 ${w} ${h}" class="geo ${cls}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`,
line:(a,b,col=C.side,w=2.5,ex='')=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`,
poly:(p,fill='none',stroke=C.side,w=2.5,ex='')=>`<polygon points="${p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" ${ex}/>`,
dot:(p,col=C.ink,r=4,ex='')=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${col}" ${ex}/>`,
hd:(p,col=C.ink)=>`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#fff" stroke="${col}" stroke-width="3" class="hd"/>`,
txt:(p,t,col=C.ink,sz=14,anc='middle',ex='')=>`<text x="${p[0]}" y="${p[1]}" fill="${col}" font-size="${sz}" font-weight="600" text-anchor="${anc}" dominant-baseline="middle" ${ex}>${t}</text>`,
lab:(P,cen,t,d=16,col=C.ink)=>S.txt(add(P,mul(unit(sub(P,cen)),d)),t,col,15),
arcRaw:(P,a1,delta,r=22,col=C.ang,op=.2)=>{const a2=a1+delta,x1=P[0]+r*Math.cos(a1),y1=P[1]+r*Math.sin(a1),x2=P[0]+r*Math.cos(a2),y2=P[1]+r*Math.sin(a2);return`<path d="M${P[0]},${P[1]} L${x1},${y1} A${r},${r} 0 ${Math.abs(delta)>PI?1:0} ${delta>0?1:0} ${x2},${y2} Z" fill="${col}" fill-opacity="${op}" stroke="${col}" stroke-width="1.8"/>`},
arc:(P,A,B,r=22,col=C.ang,op=.2)=>{const a1=Math.atan2(A[1]-P[1],A[0]-P[0]),a2=Math.atan2(B[1]-P[1],B[0]-P[0]);let d=a2-a1;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;return S.arcRaw(P,a1,d,r,col,op)},
rt:(P,A,B,s=11)=>{const u=unit(sub(A,P)),v=unit(sub(B,P)),p1=add(P,mul(u,s)),p3=add(P,mul(v,s)),p2=add(p1,mul(v,s));return`<polyline points="${p1} ${p2} ${p3}" fill="none" stroke="${C.ang}" stroke-width="2"/>`},
tick:(a,b,n=1,col=C.side)=>{const m=mid(a,b),u=unit(sub(b,a)),nr=[-u[1],u[0]];let s='';for(let i=0;i<n;i++){const c=add(m,mul(u,(i-(n-1)/2)*6));s+=S.line(add(c,mul(nr,6)),add(c,mul(nr,-6)),col,2)}return s},
par:(a,b,n=1,col=C.par)=>{const m=mid(a,b),u=unit(sub(b,a)),nr=[-u[1],u[0]];let s='';for(let i=0;i<n;i++){const c=add(m,mul(u,(i-(n-1)/2)*8)),p1=add(sub(c,mul(u,4)),mul(nr,5)),p2=add(c,mul(u,3)),p3=sub(sub(c,mul(u,4)),mul(nr,5));s+=`<polyline points="${p1} ${p2} ${p3}" fill="none" stroke="${col}" stroke-width="2.2"/>`}return s},
verts:(p,names,col=C.ink,d=17)=>{const c=[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length];return p.map((q,i)=>S.lab(q,c,names[i],d,col)).join('')}
};
const bd=(ok,t)=>`<span class="bd ${ok?'on':'off'}">${ok?'✓':'✗'} ${t}</span>`;
const nt=t=>`<span class="bd nt">${t}</span>`;
/* ---------- widget kit ---------- */
function mk(host,{w=420,h=300,controls='',cls=''}={}){host.innerHTML=`<div class="wg"><div><svg viewBox="0 0 ${w} ${h}" class="geo ${cls}" role="img" aria-label="A figure you can change. Drag a point, or pick it with Enter and move it with the arrow keys. The readings next to it say what the figure shows."></svg></div><div class="wc">${controls}<div class="rd" aria-live="polite"></div></div></div>`;return{svg:$('svg',host),rd:$('.rd',host)}}
const rng=(k,l,min,max,v,step=1,u='')=>`<label class="rg">${l} <b data-v="${k}">${v}${u}</b><input type="range" data-k="${k}" data-u="${u}" min="${min}" max="${max}" value="${v}" step="${step}"></label>`;
const ckb=(k,l,on=false)=>`<label class="ck"><input type="checkbox" data-k="${k}" ${on?'checked':''}> ${l}</label>`;
const sel=(k,l,opts,v)=>`<label class="rg">${l}<select data-k="${k}">${opts.map(o=>`<option value="${o[0]}" ${o[0]==v?'selected':''}>${o[1]}</option>`).join('')}</select></label>`;
function vals(host){const o={};$$('[data-k]',host).forEach(i=>{if(i.type=='checkbox')o[i.dataset.k]=i.checked;else if(i.tagName=='SELECT')o[i.dataset.k]=isNaN(i.value)?i.value:+i.value;else{o[i.dataset.k]=+i.value;const v=$('[data-v="'+i.dataset.k+'"]',host);if(v)v.textContent=i.value+(i.dataset.u||'')}});return o}
function live(host,fn){host.addEventListener('input',()=>fn(vals(host)));host.addEventListener('change',()=>fn(vals(host)));fn(vals(host))}
function drag(svg,pts,names,cb,bounds){const vb=svg.viewBox.baseVal;let cur=null;const pos=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)*vb.width/r.width,(e.clientY-r.top)*vb.height/r.height]};
svg.addEventListener('pointerdown',e=>{const p=pos(e);let b=null,bd=30;names.forEach(n=>{const d=dist(pts[n],p);if(d<bd){bd=d;b=n}});if(b){cur=b;try{svg.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()}});
svg.addEventListener('pointermove',e=>{if(cur===null)return;let p=pos(e);p=[clamp(p[0],14,vb.width-14),clamp(p[1],14,vb.height-14)];if(bounds)p=bounds(cur,p);pts[cur]=p;cb(cur)});
['pointerup','pointercancel'].forEach(ev=>svg.addEventListener(ev,()=>cur=null));
 /* keyboard: Tab to the figure, Enter picks the next point, arrows move it (Shift = finer) */
 if(names&&names.length&&!svg.dataset.kb){svg.dataset.kb=1;svg.setAttribute('tabindex','0');svg.setAttribute('role','application');let kc=0;
  const lab=()=>svg.setAttribute('aria-label','Interactive figure. Point '+names[kc]+' is selected. Arrow keys move it; Enter picks the next point.');lab();
  svg.addEventListener('keydown',e=>{const n=names[kc];if(e.key=='Enter'||e.key==' '){e.preventDefault();kc=(kc+1)%names.length;lab();toast('Moving point '+names[kc]);return}
   const d=e.shiftKey?1:5,m={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]}[e.key];if(!m)return;e.preventDefault();
   let p=[clamp(pts[n][0]+m[0],14,vb.width-14),clamp(pts[n][1]+m[1],14,vb.height-14)];if(bounds)p=bounds(n,p);pts[n]=p;cb(n)})}}
function loop(host,fn){let last=performance.now(),run=true,id;const f=t=>{if(!document.body.contains(host)){return}if(run)fn(t,(t-last)/1000);last=t;id=requestAnimationFrame(f)};id=requestAnimationFrame(f);return{set:v=>run=v,get:()=>run}}
/* ---------- registries ---------- */
const WG={},CHK={},EX={};
function mountAll(root){$$('[data-w]',root).forEach(el=>{if(el.dataset.m)return;const f=()=>{if(el.dataset.m)return;el.dataset.m=1;try{WG[el.dataset.w](el)}catch(e){el.innerHTML='<p class="rd">Widget error: '+e.message+'</p>';console.error(el.dataset.w,e)}};if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();f()}},{rootMargin:'300px'});io.observe(el)}else f()});
$$('[data-chk]',root).forEach(el=>{if(el.dataset.m)return;el.dataset.m=1;renderCheck(el,CHK[el.dataset.chk],el.dataset.chk)});
$$('[data-ex]',root).forEach(el=>{if(el.dataset.m)return;el.dataset.m=1;renderEx(el,EX[el.dataset.ex])})}
function renderCheck(el,c,key){el.className='pt';el.innerHTML=`<h4>⏸ Pause &amp; Think</h4><div>${fm(c.q)}</div>${c.o.map((o,i)=>`<button class="opt" data-i="${i}">${fm(o)}</button>`).join('')}<div class="fb"></div>`;
$$('.opt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i,ok=i==c.a;$$('.opt',el).forEach(x=>x.classList.remove('ok','no'));b.classList.add(ok?'ok':'no');$('.fb',el).className='fb '+(ok?'ok':'no');$('.fb',el).innerHTML=(ok?'✅ Yes! ':'🤔 Not quite — ')+fm(c.w);ok?award(5,'chk'+key):miss()})}
function renderEx(el,e){el.innerHTML=`<details class="ex"><summary>🧠 Worked example: ${fm(e.q)}</summary><div class="exb">${e.fig?S.svg(e.fig.w||300,e.fig.h||180,e.fig.s,'cardshape'):''}</div><button class="btn sm">Show next thought →</button></details>`;
const body=$('.exb',el),b=$('button',el);let i=0;b.onclick=()=>{if(i<e.s.length){const s=e.s[i++];body.insertAdjacentHTML('beforeend',`<div class="st"><div class="th">${s[0]}</div>${fm(s[1])}</div>`);if(i==e.s.length){b.textContent='✔ Done (+5 XP)';b.disabled=true;award(5,'ex'+e.q)}}}}
/* ---------- hero morph ---------- */
function heroInit(){const host=$('#heroSvg');if(!host)return;
const SH=[['Square','4 equal sides · 4 right angles',[[100,50],[200,50],[200,150],[100,150]]],['Rectangle','Opposite sides equal · 4 right angles',[[75,60],[225,60],[225,140],[75,140]]],['Rhombus','4 equal sides · diagonals meet at 90°',[[150,35],[215,100],[150,165],[85,100]]],['Parallelogram','Opposite sides parallel & equal',[[100,60],[235,60],[200,140],[65,140]]],['Trapezium','One pair of parallel sides',[[115,60],[185,60],[240,140],[60,140]]],['Kite','Two pairs of equal adjacent sides',[[150,30],[205,95],[150,170],[95,95]]]];
host.innerHTML=S.svg(300,200,'<g id="hs"></g>');const g=$('#hs',host),nm=$('#heroNm'),pr=$('#heroPr');let k=0,t0=performance.now();const cols=[C.side,C.ang,C.diag,C.par];
loop(host,now=>{const T=2600,e=Math.max(0,(now-t0)/T);k=Math.floor(e)%SH.length;const f=e%1,m=clamp((f-.55)/.45,0,1),A=SH[k][2],B=SH[(k+1)%SH.length][2],t=ease(m);const P=A.map((p,i)=>[lerp(p[0],B[i][0],t),lerp(p[1],B[i][1],t)]);
let s=S.poly(P,'#4F46E51a',C.side,3)+S.line(P[0],P[2],C.diag,2,'stroke-dasharray="5 4"')+S.line(P[1],P[3],C.diag,2,'stroke-dasharray="5 4"');P.forEach((p,i)=>s+=S.dot(p,cols[i],6));g.innerHTML=s;const cur=t>.5?(k+1)%SH.length:k;nm.textContent=SH[cur][0];pr.textContent=SH[cur][1]});
const hc=$('.herocard');hc.addEventListener('pointermove',e=>{const r=hc.getBoundingClientRect();hc.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*14}deg)`});hc.addEventListener('pointerleave',()=>hc.style.transform='')}
