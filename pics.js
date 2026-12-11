'use strict';
/* ===== Picture cards: illustrated posters shown on the matching lesson ===== */
const PICS={
 m1c2:{quiz:1,src:'pics/parts-quiz.webp',ans:'pics/parts-labelled.webp',w:900,h:900,
  t:'Name the three lines',
  q:'One line is a <b>radius</b>, one is a <b>diameter</b> and one is a <b>chord</b>. Which is which? Decide first, then check.',
  alt:'A glass circle with three coloured lines: a yellow line straight across through the centre, a blue line from the centre to the edge, and a pink line joining two points low on the circle.',
  altA:'The same circle, labelled. Yellow: diameter, a line through the centre joining two points on the circle. Blue: radius, a line from the centre to a point on the circle. Pink: chord, a line joining two points on the circle that does not pass through the centre.',
  c:'The diameter goes <b>through the centre</b>, the radius goes <b>from the centre</b>, and a chord just joins two points on the circle.'},
 m2c1:{src:'pics/parts-labelled.webp',w:900,h:900,t:'Chord, diameter, radius',
  alt:'A circle labelled with a diameter through the centre, a radius from the centre to the circle, and a chord joining two points on the circle away from the centre.',
  c:'A diameter is also a chord: the one that passes through the centre. That is why it is the <b>longest chord</b>.'},
 m2c4:{src:'pics/tangent-radius.webp',w:1100,h:619,t:'A tangent touches at one point',
  alt:'A circle with centre O resting on a straight line that touches it only at point P. The radius OP meets the tangent line at a right angle.',
  c:'A tangent meets the circle at exactly <b>one</b> point, P. You will meet its most useful property in Module 7.'},
 m3c5:{src:'pics/area-doubles.webp',w:1100,h:619,t:'Double the radius, four times the area',
  alt:'A small circle of radius r with area πr², and a larger circle of radius 2r with area π(2r)² = 4πr². The area becomes 4 times the original.',
  c:'Area depends on r <b>squared</b>. Double r and the area becomes 2² = <b>4 times</b> as big; triple r and it becomes 9 times as big.'},
 m4c4:{src:'pics/equal-chords.webp',w:900,h:900,t:'Equal chords, equal distances',
  alt:'A circle with two equal parallel chords, one above and one below the centre. A dashed line from the centre meets each chord at a right angle, and the two dashed parts are the same length.',
  c:'The two chords are the same length, so the perpendiculars from the centre to them are the <b>same length</b> too. The distance is always measured at 90°.'},
 m7c1:{src:'pics/tangent-radius.webp',w:1100,h:619,t:'Tangent ⟂ radius',
  alt:'A circle with centre O touching a straight tangent line at point P. The radius OP is marked at a right angle to the tangent.',
  c:'Whenever you see a tangent, join the centre to the point of contact: you get a <b>90°</b> angle for free.'}};
/* extra concept videos, shown under the lesson's picture and on the Video shelf */
const XVIDS={m3c5:{src:'videos/area-sectors.mp4',t:'Cut a circle into sectors, make a rectangle',c:'The sectors are rearranged into a near-rectangle: base πr (half the circumference), height r, so the area is πr × r = πr².'}};
if(typeof VIDEOS!='undefined')Object.entries(XVIDS).forEach(([k,v])=>{const i=VIDEOS.findIndex(x=>x.k==k);VIDEOS.splice(i<0?VIDEOS.length:i+1,0,{k,src:v.src,t:v.t,c:v.c,m:+k[1]})});
function picCard(k){const P=PICS[k],X=XVIDS[k],xv=X&&typeof vid=='function'?vid(X.src,'Video: '+X.t,X.c):'';if(!P)return xv;
 const img=(s,a)=>`<img class="pic-img" src="${s}" alt="${a}" width="${P.w}" height="${P.h}" loading="lazy" decoding="async">`;
 return`<figure class="pic-card${P.w>P.h?' wide':''}" data-pic="${k}"><figcaption class="pic-h"><span class="pic-k">🖼️ Picture it</span><b>${P.t}</b></figcaption>
  ${P.quiz?`<p class="pic-q">${P.q}</p><button type="button" class="pic-zoom" data-pic-zoom aria-label="Enlarge picture: ${P.t}">${img(P.src,P.alt)}</button>
   <div class="pic-ans" hidden><button type="button" class="pic-zoom" data-pic-zoom aria-label="Enlarge the labelled picture">${img(P.ans,P.altA)}</button><p class="pic-c">${P.c}</p></div>
   <button type="button" class="btn sm pic-rev" data-pic-reveal>Show the answer</button>`
  :`<button type="button" class="pic-zoom" data-pic-zoom aria-label="Enlarge picture: ${P.t}">${img(P.src,P.alt)}</button><p class="pic-c">${P.c}</p>`}</figure>${xv}`}
window.picCard=picCard;
document.addEventListener('click',e=>{
 const r=e.target.closest('[data-pic-reveal]');
 if(r){const f=r.closest('.pic-card'),a=f.querySelector('.pic-ans'),q=f.querySelector(':scope > .pic-zoom');a.hidden=false;if(q)q.hidden=true;r.remove();const b=a.querySelector('button');if(b)b.focus();if(typeof award=='function')award(2,'pic'+f.dataset.pic);return}
 const z=e.target.closest('[data-pic-zoom]');
 if(z){const im=z.querySelector('img'),d=document.createElement('div');d.className='pic-lb';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',im.alt);
  d.innerHTML=`<img src="${im.getAttribute('src')}" alt="${im.alt.replace(/"/g,'&quot;')}"><button type="button" class="pic-x" aria-label="Close">✕</button>`;
  const back=z,close=()=>{d.remove();document.removeEventListener('keydown',key);back.focus()},key=ev=>{if(ev.key=='Escape')close()};
  d.addEventListener('click',ev=>{if(ev.target===d||ev.target.closest('.pic-x'))close()});document.addEventListener('keydown',key);
  document.body.appendChild(d);d.querySelector('.pic-x').focus()}});
