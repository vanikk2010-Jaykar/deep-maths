'use strict';
/* =====================================================================
   v5 look: one brand, used with restraint.
   · plum leads, kumkum marks what matters, marigold is the highlighter,
     peacock belongs to the maths
   · figure colours, chapter colours and picture backgrounds all come
     from the four brand colours (no framework pastels)
   · the first page opens with a live figure drawn from its numbers
   Loaded last, so it re-tunes the shared tables before any page draws.
   ===================================================================== */
{
/* figure colours: circle, chord, radius, tangent, angle, shading */
/* the interactive figures use the same brand set */
/* colour roles: neel = the circle and lines, kajal = segments, sindoor = angles, peacock = radii, haldi = arcs and highlights, aasmani = tangents */
Object.assign(C,{side:'#2A2433',chord:'#2A2433',ang:'#B5414F',diag:'#2C7A78',rad:'#2C7A78',par:'#D4A02A',arc:'#D4A02A',ink:'#2A2433',mute:'#8C8494',soft:'#F1ECE3',circ:'#34507A',tan:'#4A7FA8'});
if(typeof DCOL!='undefined')Object.assign(DCOL,{c:'#34507A',o:'#2C7A78',arc:'#D4A02A',t:'#2C7A78',p:'#34507A',r:'#B5414F',ink:'#2A2433',mute:'#9A90A2'});
Object.assign(FIGC,{circ:'#34507A',seg:'#2A2433',rad:'#2C7A78',tan:'#4A7FA8',ang:'#B5414F',lab:'#2A2433',fillA:'#D4A02A'});

/* the real-object pictures sit on one warm paper tone, not a rainbow of tints */
if(typeof PH3!='undefined')for(const k in PH3)PH3[k].bg=['#FFFCF6','#EEE3EA'];

/* ---------- the live figure on the first page ----------
   Every frame is built by fig() from the angle, so the numbers shown are
   the numbers drawn. The angle changes each round; the rule holds. */
const ANG=[70,130,84,116,100];
function liveSpec(t){return{w:300,h:262,c:[[150,128,96]],
 p:{O:[150,128],A:'0@'+(270-t/2),B:'0@'+(270+t/2),P:'0@90'},
 s:'AO OB AP PB',lab:{O:[0,-13]},a:[['AOB',t+'°',24],['APB',t/2+'°',30]]}}
function liveDraw(host,t){
 host.innerHTML=fig(liveSpec(t),'v5-fig');
 const svg=host.querySelector('svg');svg.setAttribute('aria-label',`Circle with centre O. Angle AOB is ${t} degrees, so angle APB is ${t/2} degrees.`);
 const out=document.getElementById('v5read');if(out){out.innerHTML=`∠AOB = <b>${t}°</b><span>so</span>∠APB = <b class="k">${t/2}°</b>`;if(out.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)out.animate([{opacity:0},{opacity:1}],{duration:450,delay:2300,fill:'backwards'})}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let i=0;const go=(el,kf,dur,delay)=>el.animate(kf,{duration:dur*1000,delay:delay*1000,easing:'ease',fill:'backwards'});
 svg.querySelectorAll('circle,line,path,polyline,polygon').forEach(el=>{
  const r=+el.getAttribute('r')||0;
  if(el.tagName=='circle'&&r<6){go(el,[{opacity:0},{opacity:1}],.3,1.9);return}
  let L=0;try{L=el.getTotalLength()}catch(e){}
  if(!L){go(el,[{opacity:0},{opacity:1}],.4,2.2);return}
  const d=el.tagName=='circle'?0:.45+i++*.28;el.style.strokeDasharray=L+'px';
  go(el,[{strokeDashoffset:L+'px'},{strokeDashoffset:'0px'}],el.tagName=='circle'?1.1:.55,d);
  const fill=el.getAttribute('fill');if(fill&&fill!='none')go(el,[{fillOpacity:0},{fillOpacity:getComputedStyle(el).fillOpacity}],.5,d+.4)});
 svg.querySelectorAll('text').forEach(el=>go(el,[{opacity:0},{opacity:1}],.45,2.3));
}
function v5Live(){const host=document.getElementById('v5live');if(!host)return;let n=0;liveDraw(host,ANG[0]);
 clearInterval(window.__v5t);if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 window.__v5t=setInterval(()=>{const h=document.getElementById('v5live');if(!h){clearInterval(window.__v5t);return}
  if(document.hidden)return;n=(n+1)%ANG.length;liveDraw(h,ANG[n])},6500)}
window.v5Live=v5Live;
}

/* ---------- what changes, what stays the same ----------
   In a Discover stage, watch the figure's own readings as the child drags.
   Readings that move go under "Changes"; readings that keep one value
   through several different figures go under "Stays the same". This is
   the habit mathematicians use: look for what does not change. */
{
const RX=/([^\s=,:;()]+)\s*=\s*(-?\d+(?:\.\d+)?)\s*(°|cm²|cm³|cm|m²|m³|m)?(?![\dπ\w/×.])/g;
const NAME=/^(∠\s?[A-Z]{1,3}|[A-Z][A-Z′]{1,3}²?|[a-z][₁₂]?)$/;
function readings(root){const out={};
 root.querySelectorAll('.dk-nums>div').forEach(d=>{const b=d.querySelector('b'),l=d.querySelector('span');if(b&&l){const m=b.textContent.match(/-?\d+(?:\.\d+)?/);if(m&&NAME.test(l.textContent.trim()))out[l.textContent.trim()]=[+m[0],b.textContent.includes('°')?'°':'']}});
 root.querySelectorAll('.rd').forEach(rd=>{String(rd.innerText||'').split(/\n|→|,|;/).forEach(seg=>{let m;RX.lastIndex=0;while((m=RX.exec(seg))){const l=m[1].replace(/^\(|\)$/g,'');if(NAME.test(l)&&!(l in out))out[l]=[+m[2],m[3]||'']}})});
 return out}
const fmt=(v,u)=>(Math.round(v*100)/100)+(u=='°'?'°':u?' '+u:'');
function relations(S,ch){const R=[],near=(x,y,t)=>Math.abs(x-y)<=t;
 for(let i=0;i<ch.length;i++)for(let j=i+1;j<ch.length;j++){const a=ch[i],b=ch[j],P=S.filter(s=>a in s&&b in s);if(P.length<3)continue;
  const u=P[0][a][1];if(u!=P[0][b][1])continue;const A=P.map(s=>s[a][0]),B=P.map(s=>s[b][0]),t=u=='°'?.6:.06;
  if(A.every((x,k)=>near(x,B[k],t))){R.push(`${a} = ${b}`);continue}
  if(A.every((x,k)=>near(x,2*B[k],t*2))){R.push(`${a} = 2 × ${b}`);continue}
  if(B.every((x,k)=>near(x,2*A[k],t*2))){R.push(`${b} = 2 × ${a}`);continue}
  const sm=A[0]+B[0];if(A.every((x,k)=>near(x+B[k],sm,t*2))){R.push(`${a} + ${b} = ${fmt(sm,u)}`);continue}}
 return R}
function bind(host){if(host.dataset.wcs)return;host.dataset.wcs='1';const box=host.querySelector('.wcs');if(!box)return;
 const S=[],sigs=new Set();let t=0;
 const upd=()=>{const r=readings(host),keys=Object.keys(r);if(!keys.length)return;const sig=keys.map(k=>k+r[k][0]).join('|');if(sigs.has(sig))return;sigs.add(sig);S.push(r);draw()};
 const draw=()=>{const n=S.length;if(n<2)return;
  const all=[...new Set(S.flatMap(x=>Object.keys(x)))];
  const vals=k=>S.filter(x=>k in x).map(x=>x[k][0]);
  const ch=all.filter(k=>new Set(vals(k)).size>1),st=n>=3?all.filter(k=>vals(k).length==n&&new Set(vals(k)).size==1):[];
  const rel=n>=3?relations(S,ch):[];
  if(!ch.length)return;box.hidden=false;
  const stays=[...rel.map(x=>`<li class="rel">${x}, every time</li>`),...st.map(k=>`<li>${k} = ${fmt(S[0][k][0],S[0][k][1])}</li>`)];
  box.innerHTML=`<p class="wcs-t">What changes, and what stays the same? <small>${n} figures so far</small></p><div class="wcs-c"><div><b>Changes</b><ul>${ch.map(k=>`<li>${k}</li>`).join('')}</ul></div>
   <div><b>Stays the same</b>${!box.dataset.open?`<p>Make your own guess first.</p>${n>=3?'<button type="button" class="btn sm alt" data-wcs="1">Check my guess</button>':''}`:stays.length?`<ul>${stays.join('')}</ul>`:`<p>${n<3?'Try a few more figures.':'Look closely: is anything always equal, or always adding up to the same?'}</p>`}</div></div>`};
 box.addEventListener('click',e=>{if(e.target.closest('[data-wcs]')){box.dataset.open='1';draw()}});
 host.addEventListener('click',e=>{if(e.target.closest('[data-ok="1"]')&&!box.dataset.open){box.dataset.open='1';draw()}});
 new MutationObserver(()=>{clearTimeout(t);t=setTimeout(upd,350)}).observe(host,{subtree:true,childList:true,characterData:true});setTimeout(upd,600)}
new MutationObserver(()=>document.querySelectorAll('.disc').forEach(bind)).observe(document.getElementById('view')||document.body,{childList:true,subtree:true});
}
