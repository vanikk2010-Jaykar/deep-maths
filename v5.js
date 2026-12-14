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
Object.assign(FIGC,{circ:'#6A3F86',seg:'#2E1A3D',rad:'#0E8A8C',tan:'#2D5F8B',ang:'#D6336C',lab:'#2E1A3D',fillA:'#F2A007'});

/* chapter families: tints mixed from the brand, not a framework palette */
const FAM5={circ:['#D6336C','#F8E6EC','#5A0F2B'],mens:['#0E8A8C','#E0F0EF','#063A3B'],coord:['#2D5F8B','#E3ECF4','#14304A'],
 lines:['#B87800','#FBEFD6','#4D3100'],tri:['#3F7D4E','#E5F0E6','#163A1E'],quad:['#C2552B','#F8E7DE','#521F08'],
 trig:['#8E3B5F','#F3E3EA','#3A1426'],build:['#6A3F86','#EEE6F2','#2A1638']};
for(const k in FAM5)if(FAM[k])Object.assign(FAM[k],{hue:FAM5[k][0],tint:FAM5[k][1],deep:FAM5[k][2]});
CHAPTERS.forEach(c=>{const F=FAM[c.f];Object.assign(c,{hue:F.hue,tint:F.tint,deep:F.deep})});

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
