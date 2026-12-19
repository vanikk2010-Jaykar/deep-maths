'use strict';
/* the games on the Play & Test page: [widget, name]. A chapter gives its own. */
const GAMES=[['gParts','🔎 Parts Detective'],['gPi','🥧 π Race'],['gAngle','🕵️ Angle Chase'],['gTan','🚀 Tangent Trek']];window.GAMES=GAMES;
'use strict';
/* ===== Games ===== */
/* 1 · Parts Detective: name the highlighted part */
WG.gParts=h=>{const c=[120,95],r=68,P=a=>on(c,r,a);const L=(a,b,col,w=5)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
 const base=`<circle cx="120" cy="95" r="68" fill="none" stroke="#D4CCC0" stroke-width="3"/><circle cx="120" cy="95" r="3.5" fill="#2A2433"/>`;
 const R=[['radius',()=>{const a=Math.random()*360;return base+L(c,P(a),'#B5414F')}],['diameter',()=>{const a=Math.random()*180;return base+L(P(a),P(a+180),'#B5414F')}],['chord',()=>{const a=Math.random()*360,w=60+Math.random()*90;return base+L(P(a),P(a+w),'#B5414F')}],
  ['arc',()=>{const a=Math.random()*360;return base+K.arc(c,r,a,70+Math.random()*80,'#B5414F',8)}],['sector',()=>{const a=Math.random()*360;return base+K.sector(c,r,a,60+Math.random()*60,'#B5414F',.55)}],['segment',()=>{const a=Math.random()*360,w=80+Math.random()*80;return base+K.segment(c,r,a,w,'#B5414F',.55)+L(P(a),P(a+w),'#B5414F',3)}],
  ['tangent',()=>{const a=Math.random()*360,T=P(a),u=[Math.sin(rad(a)),Math.cos(rad(a))];return base+L(add(T,mul(u,-90)),add(T,mul(u,90)),'#B5414F',4)}],['secant',()=>{const a=Math.random()*360,w=70+Math.random()*80,A=P(a),B=P(a+w),u=unit(sub(B,A));return base+L(sub(A,mul(u,40)),add(B,mul(u,40)),'#B5414F',4)}],
  ['semicircle',()=>{const a=Math.random()*360;return base+K.arc(c,r,a,180,'#B5414F',8)}]];
 const names=R.map(x=>x[0]);let i=0,sc=0;const N=10;
 const round=()=>{if(i>=N){h.innerHTML=`<div class="game"><div class="gtop"><b>🔎 Parts Detective</b></div><p class="big">${sc}/${N} ${sc>=9?'🏆':'👍'}</p><button class="btn" id="pr">Play again</button></div>`;if(sc>=9)award(15,'gParts');$('#pr',h).onclick=()=>{i=0;sc=0;round()};return}
  const k=Math.floor(Math.random()*R.length),ans=R[k][0];h.innerHTML=`<div class="game"><div class="gtop"><b>🔎 Parts Detective</b><span>Round ${i+1}/${N} · score ${sc}</span></div><p>What is the <b style="color:#B5414F">red</b> part called?</p><svg viewBox="0 0 240 190" class="geo" style="max-width:340px" role="img" aria-label="A circle with one part drawn in red. Name the red part.">${R[k][1]()}</svg><div class="tabs">${names.map(n=>`<button class="pill" data-n="${n}">${n}</button>`).join('')}</div><div class="fb"></div></div>`;
  $$('[data-n]',h).forEach(b=>b.onclick=()=>{const ok=b.dataset.n==ans;$$('[data-n]',h).forEach(x=>x.disabled=true);if(ok)b.classList.add('on');const fb=$('.fb',h);fb.className='fb '+(ok?'ok':'no');fb.innerHTML=(ok?'✅ Yes — ':'❌ It is a <b>'+ans+'</b>. ')+`<button class="btn sm" id="pn">Next →</button>`;if(ok){sc++;award(1)}else miss();$('#pn',h).onclick=()=>{i++;round()}})};round()};
/* 2 · π Race */
WG.gPi=h=>quick(h,'🥧 π Race',()=>{const r=pick([7,14,21,3.5,10.5,28,35]),t=pick(['C','A','S','R','W']);
 if(t=='C')return{q:`r = ${r} cm. Circumference? (π = 22/7, in cm)`,a:2*22/7*r,w:`2 × 22/7 × ${r} = ${r2(44/7*r)}.`};
 if(t=='A')return{q:`r = ${r} cm. Area? (π = 22/7, in cm²)`,a:22/7*r*r,w:`22/7 × ${r} × ${r} = ${r2(22/7*r*r)}.`};
 if(t=='S')return{q:`Perimeter of a semicircle of radius ${r} cm? (π = 22/7)`,a:22/7*r+2*r,w:`πr + 2r = ${r2(22/7*r)} + ${2*r}.`};
 if(t=='R'){const C=2*22/7*r;return{q:`Circumference = ${r2(C)} cm. Radius? (π = 22/7)`,a:r,w:`r = C ÷ (2π) = ${r2(C)} × 7 ÷ 44.`}}
 const n=pick([10,50,100]);return{q:`A wheel of radius ${r} cm turns ${n} times. Distance in cm? (π = 22/7)`,a:n*2*22/7*r,w:`${n} × 2 × 22/7 × ${r}.`}},8);
/* 3 · Angle Chase (with figures) */
WG.gAngle=h=>quick(h,'🕵️ Angle Chase',()=>{const t=pick(['cen','seg','semi','cyc','minor','iso']),x=pick([30,35,40,45,50,55,60,65,70]);
 if(t=='cen'){const A=200,B=A+2*x;return{q:`∠AOB = ${2*x}°. Find ∠APB.`,a:x,w:'Half of the angle at the centre.',fig:fig({c:[[120,95,62]],p:{O:[120,95],A:'0@'+(270-x),B:'0@'+(270+x),P:'0@90'},s:'OA OB PA PB',a:[['AOB',2*x+'°',16],['APB','?',22]]},'gfig')}}
 if(t=='seg')return{q:`∠APB = ${x}°. Q is on the same arc. ∠AQB = ?`,a:x,w:'Angles in the same segment are equal.',fig:fig({c:[[120,95,62]],p:{A:'0@210',B:'0@330',P:'0@120',Q:'0@60'},s:'PA PB QA QB AB',a:[['APB',x+'°',22],['AQB','?',22]]},'gfig')};
 if(t=='semi')return{q:`AB is a diameter and ∠PAB = ${x}°. ∠PBA = ?`,a:90-x,w:'∠APB = 90°, so the other two add to 90°.',fig:fig({c:[[120,95,62]],p:{O:[120,95],A:'0@180',B:'0@0',P:'0@'+(180-2*x)},s:'AB PA PB',a:[['PAB',x+'°',22],['PBA','?',22]]},'gfig')};
 if(t=='cyc'){const a=x+50;return{q:`ABCD is cyclic and ∠A = ${a}°. ∠C = ?`,a:180-a,w:'Opposite angles add to 180°.',fig:fig({c:[[120,95,62]],p:{A:'0@200',B:'0@110',C:'0@20',D:'0@290'},s:'ABCDA',a:[['DAB',a+'°',20],['BCD','?',20]]},'gfig')}}
 if(t=='minor')return{q:`∠AOB = ${2*x}° and P is on the MINOR arc. ∠APB = ?`,a:180-x,w:'½ × reflex ∠AOB = ½(360° − '+2*x+'°).',fig:fig({c:[[120,85,62]],p:{O:[120,85],A:'0@'+(270-x),B:'0@'+(270+x),P:'0@270'},s:'OA OB PA PB',a:[['AOB',2*x+'°',14],['APB','?',12]]},'gfig')};
 return{q:`O is the centre and ∠OAB = ${x}°. ∠AOB = ?`,a:180-2*x,w:'OA = OB → ∠OBA = ∠OAB too.',fig:fig({c:[[120,95,62]],p:{O:[120,95],A:'0@'+(270-(90-x)),B:'0@'+(270+(90-x))},s:'OA OB AB',a:[['OAB',x+'°',24],['AOB','?',16]]},'gfig')}},8);
/* 4 · Tangent Trek */
WG.gTan=h=>quick(h,'🚀 Tangent Trek',()=>{const T=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15]]),t=pick(['len','rad','ang','quad','in']);
 if(t=='len')return{q:`r = ${T[0]} cm, OP = ${T[2]} cm. Length of the tangent from P? (cm)`,a:T[1],w:`√(${T[2]}² − ${T[0]}²) = ${T[1]}.`};
 if(t=='rad')return{q:`Tangent from P = ${T[1]} cm, OP = ${T[2]} cm. Radius? (cm)`,a:T[0],w:`√(${T[2]}² − ${T[1]}²) = ${T[0]}.`};
 if(t=='ang'){const a=pick([40,50,60,70,80,100]);return{q:`PA, PB are tangents and ∠APB = ${a}°. ∠AOB = ?`,a:180-a,w:'∠APB + ∠AOB = 180°.'}}
 if(t=='quad'){const a=pick([8,9,10,11]),b=pick([5,6,7]),c=pick([4,5,6]);return{q:`A circle touches all sides of ABCD. AB = ${a}, BC = ${b}, CD = ${c}. AD = ?`,a:a+c-b,w:`AB + CD = AD + BC → AD = ${a} + ${c} − ${b}.`}}
 return{q:`A right triangle has legs ${T[0]*2} and ${T[1]*2} (hypotenuse ${T[2]*2}). Radius of the circle inside? `,a:T[0]+T[1]-T[2],w:`r = (a + b − c) ÷ 2 = (${T[0]*2} + ${T[1]*2} − ${T[2]*2}) ÷ 2.`}},8);
