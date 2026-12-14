'use strict';
/* =====================================================================
   🧠 Understand it fully — deep lessons. One property, taught so the
   child NOTICES the pattern, knows WHY it is true, knows where it STOPS
   working, SPOTS it in disguise and can CREATE it when it is hidden.
   First lesson: m5c1 · The centre sees double.
   ===================================================================== */
const DK={x:200,y:160,r:115},dO=[DK.x,DK.y];
const dP=a=>[DK.x+DK.r*Math.cos(a*PI/180),DK.y-DK.r*Math.sin(a*PI/180)];
const dn=a=>(a%360+360)%360,df=v=>Math.round(v*10)/10,dpt=p=>df(p[0])+','+df(p[1]);
const dMa=(V,Q)=>Math.atan2(-(Q[1]-V[1]),Q[0]-V[0])*180/PI;
const dAng=(V,A,B)=>{const a=[A[0]-V[0],A[1]-V[1]],b=[B[0]-V[0],B[1]-V[1]];return Math.acos(Math.max(-1,Math.min(1,(a[0]*b[0]+a[1]*b[1])/Math.hypot(a[0],a[1])/Math.hypot(b[0],b[1]))))*180/PI};
const DCOL={c:'#7C3AED',o:'#0F9D7A',arc:'#F59E0B',t:'#0F9D7A',p:'#7C3AED',r:'#E8553F',ink:'#1B1B2F',mute:'#94A3B8'};
const dLn=(A,B,col,w,dash)=>`<line x1="${df(A[0])}" y1="${df(A[1])}" x2="${df(B[0])}" y2="${df(B[1])}" stroke="${col||DCOL.ink}" stroke-width="${w||2}" ${dash?'stroke-dasharray="6 5"':''} stroke-linecap="round"/>`;
const dPoly=(ps,col,op)=>`<polygon points="${ps.map(dpt).join(' ')}" fill="${col}" fill-opacity="${op||.16}" stroke="none"/>`;
const dDot=(Q,lab,big)=>{const v=[Q[0]-DK.x,Q[1]-DK.y],L=Math.hypot(v[0],v[1]),o=L<2?[15,-13]:[v[0]/L*18,v[1]/L*18];return`<circle cx="${df(Q[0])}" cy="${df(Q[1])}" r="${big?5:4}" fill="${DCOL.ink}"/>${lab?`<text x="${df(Q[0]+o[0])}" y="${df(Q[1]+o[1])}" class="dk-pl" text-anchor="middle" dominant-baseline="central">${lab}</text>`:''}`};
function dMark(V,A,B,rr,col,lab,refl){let a1=dMa(V,A),a2=dMa(V,B),d=dn(a2-a1);if((d>180)!==!!refl){const t=a1;a1=a2;a2=t;d=360-d}
 const s=[V[0]+rr*Math.cos(a1*PI/180),V[1]-rr*Math.sin(a1*PI/180)],e=[V[0]+rr*Math.cos((a1+d)*PI/180),V[1]-rr*Math.sin((a1+d)*PI/180)],m=a1+d/2,lp=[V[0]+(rr+16)*Math.cos(m*PI/180),V[1]-(rr+16)*Math.sin(m*PI/180)];
 return`<path d="M${dpt(V)} L${dpt(s)} A${rr} ${rr} 0 ${d>180?1:0} 0 ${dpt(e)} Z" fill="${col}" fill-opacity=".2" stroke="${col}" stroke-width="1.6"/>${lab?`<text x="${df(lp[0])}" y="${df(lp[1])}" class="dk-al" fill="${col}" text-anchor="middle" dominant-baseline="central">${lab}</text>`:''}`}
function dArc(aA,aB,aX,col,w){const d=dn(aB-aA),x=dn(aX-aA);let s=aA,sp=d;if(x<d){s=aB;sp=360-d}return`<path d="M${dpt(dP(s))} A${DK.r} ${DK.r} 0 ${sp>180?1:0} 0 ${dpt(dP(s+sp))}" fill="none" stroke="${col||DCOL.arc}" stroke-width="${w||7}" stroke-linecap="round" opacity=".6"/>`}
const dTick=(A,B,n)=>{const m=[(A[0]+B[0])/2,(A[1]+B[1])/2],u=[B[0]-A[0],B[1]-A[1]],L=Math.hypot(u[0],u[1]),p=[-u[1]/L*6,u[0]/L*6],t=[u[0]/L*4,u[1]/L*4];let s='';for(let k=0;k<(n||1);k++){const o=(k-((n||1)-1)/2);s+=dLn([m[0]-p[0]+t[0]*o,m[1]-p[1]+t[1]*o],[m[0]+p[0]+t[0]*o,m[1]+p[1]+t[1]*o],DCOL.ink,1.6)}return s};
const dLabel=(Q,t,col,dx,dy)=>`<text x="${df(Q[0]+(dx||0))}" y="${df(Q[1]+(dy||0))}" class="dk-al" fill="${col||DCOL.ink}" text-anchor="middle" dominant-baseline="central">${t}</text>`;
const dSvg=(inner,cls)=>`<svg viewBox="0 0 400 320" class="dk-svg ${cls||''}" role="img"><circle cx="${DK.x}" cy="${DK.y}" r="${DK.r}" fill="none" stroke="#7C6FE0" stroke-width="2.2"/>${inner}</svg>`;
const onMajor=(aA,aB,aC)=>{const d=dn(aB-aA),x=dn(aC-aA),inAB=x<d;return d<=180?!inAB:inAB};
/* a figure where angle ∠ACB and centre angle ∠AOB are shown */
function dArrow(aA,aB,aC,opt){opt=opt||{};const A=dP(aA),B=dP(aB),C=dP(aC),maj=onMajor(aA,aB,aC),aob=dAng(dO,A,B),acb=dAng(C,A,B);
 return (opt.arc!==false?dArc(aA,aB,aC):'')+dLn(C,A)+dLn(C,B)+(opt.noO?'':dLn(dO,A,DCOL.o)+dLn(dO,B,DCOL.o))+(opt.cd?dLn(C,dP(aC+180),DCOL.mute,1.6,1):'')
  +(opt.noMarks?'':dMark(C,A,B,26,DCOL.c,opt.lc===undefined?Math.round(acb)+'°':opt.lc)+(opt.noO?'':dMark(dO,A,B,24,DCOL.o,opt.lo===undefined?Math.round(maj?aob:360-aob)+'°':opt.lo,!maj&&opt.refl)))
  +dDot(A,'A')+dDot(B,'B')+dDot(C,'C')+(opt.noOdot?'':dDot(dO,'O',1))}
/* ---------- tiny stepper ---------- */
function dSteps(h,frames){let k=0;h.innerHTML=`<div class="dk-step"><div class="dk-fig"></div><div class="dk-side"><div class="dk-dots">${frames.map((_,i)=>`<i data-k="${i}"></i>`).join('')}</div><div class="dk-txt"></div><div class="tabs"><button class="btn alt" data-x="p">← Back</button><button class="btn" data-x="n">Next →</button></div></div></div>`;
 const show=()=>{smoothSwap($('.dk-fig',h),dSvg(frames[k].s()));$('.dk-txt',h).innerHTML=frames[k].t;$$('.dk-dots i',h).forEach((d,i)=>d.className=i==k?'on':i<k?'dn':'');$('[data-x="p"]',h).disabled=k==0;$('[data-x="n"]',h).textContent=k==frames.length-1?'Start again ↺':'Next →'};
 h.onclick=e=>{const b=e.target.closest('[data-x],[data-k]');if(!b)return;if(b.dataset.k!==undefined)k=+b.dataset.k;else if(b.dataset.x=='p')k=Math.max(0,k-1);else k=k==frames.length-1?0:k+1;show()};show()}
/* ---------- draggable circle points ---------- */
function dDrag(svg,S,draw,snap){let on=null;const pos=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())};
 svg.addEventListener('pointerdown',e=>{const t=e.target.closest('[data-h]');if(!t)return;on=t.dataset.h;svg.setPointerCapture(e.pointerId);e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(!on)return;const p=pos(e);let a=dn(Math.atan2(-(p.y-DK.y),p.x-DK.x)*180/PI);if(snap&&snap[on])a=Math.round(a/snap[on])*snap[on];S[on]=a;draw()});
 const up=()=>{on=null};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up)}
const dHandle=(a,k,col)=>{const Q=dP(a);return`<circle cx="${df(Q[0])}" cy="${df(Q[1])}" r="15" fill="${col||'#F59E0B'}" fill-opacity=".25" stroke="${col||'#F59E0B'}" stroke-width="2" data-h="${k}" style="cursor:grab"/>`};

/* =================== the lesson widgets =================== */
WG.dkPuzzle=h=>{h.innerHTML=`<div class="dk-two">${dSvg(dArrow(230,310,95,{lo:'?',lc:'40°'}))}<div><p class="dk-big">A, B and C are on a circle with centre O.<br><b>∠ACB = 40°.</b> What is <b>∠AOB</b>?</p><p>You don’t know a rule for this yet — and that’s fine. Make a guess:</p><label class="dk-guess">My guess: <input type="number" inputmode="numeric" id="dkGuess" placeholder="?"> °</label><p class="dk-note">By the end of this page you won’t need to remember the answer — you’ll be able to <b>work it out</b>, any time.</p></div></div>`;
 $('#dkGuess',h).oninput=e=>{DKS.guess=e.target.value}};
const DKS={guess:''};
WG.dkNotice=h=>{const S={A:214,B:326,C:96},rows=[];let asked=false;
 h.innerHTML=`<div class="dk-two"><div><svg viewBox="0 0 400 320" class="dk-svg dk-live" style="touch-action:none" role="img" aria-label="A figure you can drag. The readings next to it say what changes."></svg><p class="dk-hint">👆 Drag the orange handles. Try moving only C first.</p></div><div><div class="dk-read"></div><button class="btn" data-x="rec">📝 Record these two angles</button><table class="dk-tab"><thead><tr><th>#</th><th>∠ACB<br><small>on the circle</small></th><th>∠AOB<br><small>at the centre</small></th><th></th></tr></thead><tbody></tbody></table><div class="dk-ask"></div></div></div>`;
 const svg=$('svg',h),rd=$('.dk-read',h),tb=$('tbody',h),ask=$('.dk-ask',h);let cur={};
 const draw=()=>{const A=dP(S.A),B=dP(S.B),C=dP(S.C),maj=onMajor(S.A,S.B,S.C),aob=Math.round(dAng(dO,A,B)),acb=Math.round(dAng(C,A,B)*2)/2;cur={acb,aob,maj};
  svg.innerHTML=`<circle cx="${DK.x}" cy="${DK.y}" r="${DK.r}" fill="none" stroke="#7C6FE0" stroke-width="2.2"/>`+dArrow(S.A,S.B,S.C,{lc:acb+'°',lo:aob+'°'})+dHandle(S.A,'A')+dHandle(S.B,'B')+dHandle(S.C,'C');
  rd.innerHTML=`<div class="dk-nums"><div style="color:${DCOL.c}"><b>${acb}°</b><span>∠ACB</span></div><div style="color:${DCOL.o}"><b>${aob}°</b><span>∠AOB</span></div></div>`};
 dDrag(svg,S,draw,{A:2,B:2});draw();
 h.addEventListener('click',e=>{if(e.target.dataset.x!='rec')return;rows.push(cur);
  tb.innerHTML=rows.map((r,i)=>`<tr class="${r.maj?'':'odd'}"><td>${i+1}</td><td>${r.acb}°</td><td>${r.aob}°</td><td>${r.maj?'':'🤔 C was on the small arc'}</td></tr>`).join('');
  if(rows.filter(r=>r.maj).length>=3&&!asked){asked=true;const o=RNG(rows.length).shuf([['∠AOB is always double ∠ACB',1],['∠AOB is always 80°',0],['∠ACB and ∠AOB always add up to 180°',0],['∠ACB is always 40°',0]]);
   ask.innerHTML=`<p class="dk-q"><b>What stays the same?</b> Look at your table.</p><div class="tabs">${o.map(([t,ok])=>`<button class="btn sm alt" data-ok="${ok}">${t}</button>`).join('')}</div><p class="dk-fb"></p>`}});
 ask.addEventListener('click',e=>{const b=e.target.closest('[data-ok]');if(!b)return;const f=$('.dk-fb',ask);if(b.dataset.ok=='1'){$$('[data-ok]',ask).forEach(x=>x.disabled=true);b.classList.add('good');
  f.innerHTML=`🎉 <b>You found it yourself.</b><br>Discovery 1: the centre angle is always <b>twice</b> the angle at C.<br>Discovery 2: moving C along the big arc <b>does not change</b> ∠ACB at all — keep this one, it becomes its own rule later.<br>👇 Now read the <b>exact rules</b> in the next section.${rows.some(r=>!r.maj)?'<br>🤔 <b>And did you see the row where it broke?</b> When C went to the small arc, the pattern changed. Remember it — Trap 1 explains why.':'<br>💡 Now try dragging C onto the <b>small</b> arc between A and B, and record it. Something surprising happens…'}`}else{b.classList.add('bad');f.textContent='Check one row of your table: does that statement hold for every row?'}})};

/* the 4-step method, for all three cases */
WG.dkRules=h=>{const CASES=[{k:'big',n:'C on the big arc',aC:90,small:true},{k:'small',n:'C on the small arc',aC:270,small:false},{k:'dia',n:'AB is a diameter',aC:60,dia:true}];let ci=0,st=0;
 h.innerHTML=`<div class="dk-rules"><div class="dk-r"><b>Rule 1 · The centre sees double</b><p>The angle an arc makes at the <b>centre</b> is <b>double</b> the angle it makes at any point <b>on the rest of the circle</b>.</p><p class="dk-warn">⚠️ The corner C must be <b>on the circle</b>. If it is inside or outside the circle, this rule does not apply.</p></div><div class="dk-r"><b>Rule 2 · Same arc, same angle</b><p>Every point on the <b>same side</b> of the circle sees the arc at the <b>same angle</b> — that is why ∠ACB did not change when you moved C along the big arc.</p></div><div class="dk-r"><b>Rule 3 · Measure the centre angle on the side that faces the arc</b><p>C on the <b>big</b> arc looks at the <b>small</b> arc → use the <b>ordinary</b> angle at O (less than 180°).<br>C on the <b>small</b> arc looks at the <b>big</b> arc → use the <b>reflex</b> angle at O (more than 180°).</p></div></div>
 <h3 class="dk-h3">🪜 How to find the angle at C — 4 steps, every time</h3>
 <div class="tabs dk-cases">${CASES.map((c,i)=>`<button class="pill ${i?'':'on'}" data-c="${i}">${c.n}</button>`).join('')}</div>
 <div class="dk-step"><div class="dk-fig"></div><div class="dk-side"><div class="dk-dots">${[0,1,2,3].map(i=>`<i data-k="${i}"></i>`).join('')}</div><div class="dk-txt"></div><div class="tabs"><button class="btn alt" data-x="p">← Back</button><button class="btn" data-x="n">Next step →</button></div></div></div>
 <table class="dk-tab dk-sum"><thead><tr><th>Situation</th><th>Step 2: arc C looks at</th><th>Step 3: centre angle</th><th>Step 4: angle at C</th></tr></thead><tbody><tr><td>∠AOB = 100°, C on big arc</td><td>small arc AB</td><td>100°</td><td><b>50°</b></td></tr><tr><td>∠AOB = 100°, C on small arc</td><td>big arc AB</td><td>360° − 100° = 260°</td><td><b>130°</b></td></tr><tr><td>AB is a diameter</td><td>a semicircle</td><td>180°</td><td><b>90°</b></td></tr></tbody></table>
 <div class="dk-one">🧠 <b>Say it:</b> “C looks across the circle. Find what C sees, find what O sees of the same arc — then halve.”<br>✔️ <b>Quick check:</b> C on the big arc → answer <b>less than 90°</b>. C on the small arc → answer <b>more than 90°</b>. If it comes out the other way, you used the wrong side at O.<br>↔️ <b>The other way round:</b> if the angle at C is given, the centre angle facing that arc = 2 × the angle at C.</div>`;
 const fig=()=>{const c=CASES[ci],aA=c.dia?180:220,aB=c.dia?0:320,A=dP(aA),B=dP(aB),C=dP(c.aC);let s=dLn(C,A,st>=0?DCOL.c:DCOL.mute,st==0?4:2)+dLn(C,B,DCOL.c,st==0?4:2);
  if(st>=1)s=dArc(aA,aB,c.aC,DCOL.arc,9)+s;
  if(st>=2)s+=c.dia?dLn(A,B,DCOL.o,4)+dLabel(dO,'180°',DCOL.o,0,-20):dLn(dO,A,DCOL.o,3)+dLn(dO,B,DCOL.o,3)+dMark(dO,A,B,26,DCOL.o,c.small?'100°':'260°',!c.small);
  if(st>=3)s+=dMark(C,A,B,26,DCOL.c,c.dia?'90°':c.small?'50°':'130°');
  return dSvg(s+dDot(A,'A')+dDot(B,'B')+dDot(C,'C')+dDot(dO,'O',1))};
 const txt=()=>{const c=CASES[ci];return[`<b>Step 1 · Find the two points.</b><br>Follow the two arms of the angle at C until they meet the circle. They meet it at <b>A</b> and <b>B</b>.`,
  `<b>Step 2 · Find the arc C is looking at.</b><br>It is the piece of circle between A and B on the <b>other side</b> from C — shaded orange. ${c.dia?'Here it is a <b>semicircle</b>.':c.small?'Here C is on the big arc, so it looks at the <b>small arc</b>.':'Here C is on the small arc, so it looks at the <b>big arc</b>!'}`,
  `<b>Step 3 · Find the centre angle facing that same arc.</b><br>${c.dia?'AB goes straight through O, so the centre “angle” is a straight line: <b>180°</b>.':c.small?'The shaded arc is the small one → use the <b>ordinary</b> ∠AOB = <b>100°</b>.':'The shaded arc is the big one → use the <b>reflex</b> angle: 360° − 100° = <b>260°</b>.'}`,
  `<b>Step 4 · Halve it.</b><br>Angle at C = ½ × ${c.dia?'180°':c.small?'100°':'260°'} = <b>${c.dia?'90°':c.small?'50°':'130°'}</b>.<br><span class="dk-win">${c.dia?'That is the angle-in-a-semicircle rule — the same rule!':c.small?'Less than 90° — because C is on the big arc. ✓':'More than 90° — because C is on the small arc. ✓'}</span>`][st]};
 const show=()=>{$('.dk-fig',h).innerHTML=fig();$('.dk-txt',h).innerHTML=txt();$$('.dk-dots i',h).forEach((d,i)=>d.className=i==st?'on':i<st?'dn':'');$('[data-x="p"]',h).disabled=st==0;$('[data-x="n"]',h).textContent=st==3?'Try the next case →':'Next step →'};
 h.onclick=e=>{const b=e.target.closest('[data-x],[data-k],[data-c]');if(!b)return;
  if(b.dataset.c!==undefined){ci=+b.dataset.c;st=0}else if(b.dataset.k!==undefined)st=+b.dataset.k;else if(b.dataset.x=='p')st=Math.max(0,st-1);else if(st<3)st++;else{ci=(ci+1)%3;st=0}
  $$('.dk-cases .pill',h).forEach((x,i)=>x.classList.toggle('on',i==ci));show()};show()};
/* why: two isosceles triangles */
WG.dkWhy=h=>{const aA=205,aB=320,aC=100,A=dP(aA),B=dP(aB),C=dP(aC),D=dP(aC+180);
 const base=()=>dLn(C,A)+dLn(C,B)+dLn(dO,A,DCOL.o)+dLn(dO,B,DCOL.o)+dDot(A,'A')+dDot(B,'B')+dDot(C,'C')+dDot(dO,'O',1);
 const cd=()=>dLn(C,D,DCOL.mute,1.8,1)+dDot(D,'D');
 const t1=()=>dPoly([dO,C,A],DCOL.t),t2=()=>dPoly([dO,C,B],DCOL.p);
 const xs=()=>dMark(C,A,dO,30,DCOL.t,'x')+dMark(A,C,dO,30,DCOL.t,'x')+dTick(dO,A)+dTick(dO,C);
 const ys=()=>dMark(C,dO,B,38,DCOL.p,'y')+dMark(B,C,dO,30,DCOL.p,'y')+dTick(dO,B);
 dSteps(h,[{s:()=>base()+dMark(C,A,B,28,DCOL.c,'∠ACB')+dMark(dO,A,B,26,DCOL.o,'∠AOB'),t:'Here is our figure. ∠ACB sits on the circle at C. ∠AOB sits at the centre O. <b>Why</b> should one be exactly double the other?'},
  {s:()=>t1()+t2()+base()+cd(),t:'Draw just <b>one extra line</b>: from C, through the centre O, to the other side of the circle — call it D.<br>Look! The figure has split into <b>two triangles</b>, OCA and OCB.'},
  {s:()=>t1()+base()+cd()+xs(),t:'Look at the <b style="color:#0F9D7A">teal triangle OCA</b>. OA and OC are both <b>radii</b>, so they are equal (the ticks).<br>Equal sides → <b>equal base angles</b> (you learned this about isosceles triangles). Call each one <b>x</b>.'},
  {s:()=>t1()+base()+cd()+xs()+dMark(dO,A,D,22,DCOL.t,'2x'),t:'Now the angle at O between OA and OD. It is the <b>outside (exterior) angle</b> of triangle OCA.<br>You already know: an exterior angle = the two opposite inside angles added. So ∠AOD = x + x = <b>2x</b>.'},
  {s:()=>t1()+t2()+base()+cd()+xs()+ys()+dMark(dO,A,D,22,DCOL.t,'2x')+dMark(dO,D,B,22,DCOL.p,'2y'),t:'Do exactly the same in the <b style="color:#7C3AED">purple triangle OCB</b>: OB = OC, so both base angles are <b>y</b>, and its outside angle at O is <b>2y</b>.'},
  {s:()=>t1()+t2()+base()+cd()+xs()+ys()+dMark(dO,A,D,22,DCOL.t,'2x')+dMark(dO,D,B,22,DCOL.p,'2y'),t:'Put it together:<br>At C: <b>∠ACB = x + y</b><br>At O: <b>∠AOB = 2x + 2y = 2(x + y)</b><br><span class="dk-win">The centre angle is double — because of <b>equal radii</b> and the <b>exterior-angle rule</b>. Nothing new!</span><br>Forgot the rule one day? Draw the line through O and rebuild it in one minute.'}]);
 h.insertAdjacentHTML('beforeend',`<div class="dk-back"><button class="btn sm" data-x="pz">🧩 Back to the puzzle</button><p class="dk-fb"></p></div>`);
 $('[data-x="pz"]',h).onclick=e=>{const g=+DKS.guess;$('.dk-back .dk-fb',h).innerHTML=`∠AOB = 2 × ∠ACB = 2 × 40° = <b>80°</b>. ${DKS.guess===''?'':g==80?'🎉 Your guess was right — and now you know <b>why</b>.':`Your guess was ${tEsc(DKS.guess)}°. Now you never need to guess.`}`}};
/* follow the arms */
WG.dkArms=h=>{const aA=215,aB=325,aC=100,A=dP(aA),B=dP(aB),C=dP(aC);let sel='';
 const T={acb:'Start at the corner C. Follow its two arms, CA and CB: they land on the circle at <b>A</b> and <b>B</b>. The piece of circle between them, on the far side from C, is the <b style="color:#B45309">bottom arc AB</b>. So ∠ACB stands on arc AB.',aob:'Start at O. Its arms OA and OB land on <b>A</b> and <b>B</b> — the same two points. The piece of circle between the arms is again the <b style="color:#B45309">bottom arc AB</b>. Same points, same piece → <b>same arc ✓</b>. So the double rule works for this pair.',oab:'Start at A. One arm goes along AB, but the other arm, AO, goes to the <b>centre</b> and stops — it does not land on the circle. So ∠OAB does <b>not</b> stand on an arc this way. It is a <b>base angle</b> of the isosceles triangle OAB — a different rule (see Trap 2).'};
 h.innerHTML=`<div class="dk-two"><div class="dk-fig"></div><div><p><b>Tap an angle</b> and follow its arms:</p><div class="tabs"><button class="btn sm alt" data-a="acb">∠ACB</button><button class="btn sm alt" data-a="aob">∠AOB</button><button class="btn sm alt" data-a="oab">∠OAB</button></div><p class="dk-fb">Choose one.</p></div></div>`;
 const draw=()=>{let s=dLn(C,A,DCOL.mute,1.6)+dLn(C,B,DCOL.mute,1.6)+dLn(dO,A,DCOL.mute,1.6)+dLn(dO,B,DCOL.mute,1.6)+dLn(A,B,DCOL.mute,1.6);
  if(sel=='acb')s=dArc(aA,aB,aC)+s+dLn(C,A,DCOL.c,4)+dLn(C,B,DCOL.c,4)+dMark(C,A,B,26,DCOL.c,'');
  if(sel=='aob')s=dArc(aA,aB,aC)+s+dLn(dO,A,DCOL.o,4)+dLn(dO,B,DCOL.o,4)+dMark(dO,A,B,24,DCOL.o,'');
  if(sel=='oab')s+=dLn(A,dO,DCOL.r,4)+dLn(A,B,DCOL.r,4)+dMark(A,dO,B,26,DCOL.r,'')+dLabel(dO,'stops here',DCOL.r,0,-16);
  $('.dk-fig',h).innerHTML=dSvg(s+dDot(A,'A')+dDot(B,'B')+dDot(C,'C')+dDot(dO,'O',1))};
 h.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;sel=b.dataset.a;$$('[data-a]',h).forEach(x=>x.classList.toggle('on',x==b));$('.dk-fb',h).innerHTML=T[sel];draw()};draw()};
/* trap 1: the small arc */
WG.dkTrap1=h=>{let small=false;h.innerHTML=`<div class="dk-two"><div class="dk-fig"></div><div><div class="tabs"><button class="pill on" data-s="0">C on the big arc</button><button class="pill" data-s="1">C on the small arc</button></div><div class="dk-fb"></div></div></div>`;
 const draw=()=>{$('.dk-fig',h).innerHTML=dSvg(small?dArrow(220,320,270,{refl:true,lo:'260°',lc:'130°'}):dArrow(220,320,90,{lo:'100°',lc:'50°'}));
  $('.dk-fb',h).innerHTML=small?'Now C sits <b>between</b> A and B, on the small arc. Follow its arms: the far-side piece of circle is the <b style="color:#B45309">big arc</b>.<br>So ∠ACB is half of the <b>reflex</b> angle AOB (the angle going the long way round):<br>½ × (360° − 100°) = ½ × 260° = <b>130°</b> — not 50°!':'C is on the big arc, so ∠ACB stands on the small arc AB — the same arc as ∠AOB = 100°.<br>∠ACB = ½ × 100° = <b>50°</b>. ✓'};
 h.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;small=b.dataset.s=='1';$$('[data-s]',h).forEach(x=>x.classList.toggle('on',x==b));draw()};draw()};
WG.dkTrap2=h=>{const A=dP(220),B=dP(320);h.innerHTML=`<div class="dk-two">${dSvg(dLn(dO,A,DCOL.o)+dLn(dO,B,DCOL.o)+dLn(A,B)+dMark(dO,A,B,24,DCOL.o,'100°')+dMark(A,dO,B,30,DCOL.r,'?')+dTick(dO,A)+dTick(dO,B)+dDot(A,'A')+dDot(B,'B')+dDot(dO,'O',1))}<div><p>∠AOB = 100°. Riya says <b>∠OAB = 50°</b>, “because the angle on the circle is half”. Is she right?</p><button class="btn sm" data-x="r">Show me</button><p class="dk-fb"></p></div></div>`;
 $('[data-x="r"]',h).onclick=()=>{$('.dk-fb',h).innerHTML='❌ No. ∠OAB is <b>not half of ∠AOB</b>: its arms end at <b>O and B</b>, not at A and B, so it does not look at arc AB. It is a <b>base angle</b> of isosceles triangle OAB (OA = OB):<br>∠OAB = (180° − 100°) ÷ 2 = <b>40°</b>.<br><small>💡 Finer point: extend the arm AO past O until it meets the circle at D (opposite A). Then ∠OAB = ∠DAB, which looks at arc DB — so ∠OAB = ½ × ∠DOB, not ½ × ∠AOB.</small>'}};
/* case 4: centre outside the triangle */
WG.dkCase4=h=>{const S={C:100};h.innerHTML=`<div class="dk-two"><div class="dk-fig"></div><div><label class="dk-sl">Slide C towards A: <input type="range" min="96" max="214" value="100" step="1"></label><div class="dk-st"></div><p class="dk-fb">Proof when O is outside: draw C–O–D again. Now ∠ACB = ∠OCB − ∠OCA = y − x, and ∠AOB = ∠BOD − ∠AOD = 2y − 2x = 2(y − x). <b>Subtract instead of add — still exactly double.</b></p></div></div>`;
 const draw=()=>{const aA=235,aB=305,A=dP(aA),B=dP(aB),C=dP(S.C),angA=dAng(A,C,B),angB=dAng(B,A,C),inside=angA<90&&angB<90;
  $('.dk-fig',h).innerHTML=dSvg(dPoly([A,B,C],inside?'#10B981':'#E8553F',.1)+dArrow(aA,aB,S.C,{cd:true,lc:'35°',lo:'70°'}));
  $('.dk-st',h).innerHTML=inside?'<span class="tag ok">O is INSIDE triangle ACB</span> ∠ACB = 35°, ∠AOB = 70° → double ✓':'<span class="tag no">O is now OUTSIDE triangle ACB</span> ∠ACB = 35°, ∠AOB = 70° → <b>still double ✓</b>'};
 $('input',h).oninput=e=>{S.C=+e.target.value;draw()};draw()};
/* disguises */
const DKDIS=[
 {f:()=>dArrow(210,330,95),q:'The usual picture.',a:'ok',w:'✅ The plain arrowhead: both angles stand on the bottom arc AB. Double works.'},
 {f:()=>dArrow(232,302,205,{lc:'',lo:''}),q:'The lines cross over the centre.',a:'ok',w:'✅ O is outside triangle ACB, but both angles still stand on arc AB. Still double (Case 4).'},
 {f:()=>dArc(180,0,60)+dLn(dP(180),dP(0))+dLn(dP(60),dP(180))+dLn(dP(60),dP(0))+dMark(dP(60),dP(180),dP(0),26,DCOL.c,'?')+dDot(dP(180),'A')+dDot(dP(0),'B')+dDot(dP(60),'C')+dDot(dO,'O',1),q:'AB passes through O.',a:'ok',w:'✅ AB is a diameter, so the “centre angle” is a straight line, 180°. Half of it: ∠ACB = <b>90°</b>. The angle-in-a-semicircle rule is this same rule, stretched flat!'},
 {f:()=>dArrow(220,320,268,{lc:'?',lo:'100°'}),q:'C sits between A and B.',a:'refl',w:'⚠️ C is on the small arc, so use the reflex angle: ∠ACB = ½ × 260° = 130° (Trap 1).'},
 {f:()=>dArrow(215,325,100,{noO:true,lc:'50°',lo:''}),q:'∠ACB = 50°, O is marked. Find ∠OAB.',a:'make',w:'🔧 The pattern is hidden: OA and OB are not drawn. Join them first → ∠AOB = 100° → then isosceles: ∠OAB = 40°.'},
 {f:()=>{const A=dP(220),B=dP(320),C=dP(90);return dLn(C,A)+dLn(C,B)+dLn(dO,A,DCOL.o)+dLn(dO,B,DCOL.o)+dLn(A,B)+dMark(A,dO,B,30,DCOL.r,'?')+dMark(dO,A,B,24,DCOL.o,'100°')+dDot(A,'A')+dDot(B,'B')+dDot(C,'C')+dDot(dO,'O',1)},q:'Is ∠OAB half of ∠AOB?',a:'no',w:'❌ ∠OAB is not half of ∠AOB — its arms end at O and B, not A and B. It is a base angle: (180° − 100°) ÷ 2 = 40° (Trap 2).'}];
WG.dkDisguise=h=>{const ch=[['ok','✅ Double works'],['refl','⚠️ Use the reflex angle'],['make','🔧 Draw lines first'],['no','❌ Not this rule']];let score=0,done=0;
 h.innerHTML=`<div class="dk-tiles">${DKDIS.map((d,i)=>`<div class="dk-tile" data-i="${i}">${dSvg(d.f())}<p><b>${i+1}.</b> ${d.q}</p><div class="dk-ch">${ch.map(c=>`<button class="btn sm alt" data-c="${c[0]}">${c[1]}</button>`).join('')}</div><p class="dk-fb"></p></div>`).join('')}</div><p class="dk-score"></p>`;
 h.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const t=b.closest('.dk-tile');if(t.dataset.done)return;t.dataset.done=1;const d=DKDIS[+t.dataset.i],ok=b.dataset.c==d.a;done++;if(ok)score++;
  $$('[data-c]',t).forEach(x=>{x.disabled=true;if(x.dataset.c==d.a)x.classList.add('good')});if(!ok)b.classList.add('bad');$('.dk-fb',t).innerHTML=d.w;
  if(done==DKDIS.length)$('.dk-score',h).innerHTML=`You read <b>${score} of ${DKDIS.length}</b> disguises correctly. ${score==DKDIS.length?'🏆 Sharp eyes!':'Look again at the ones you missed — these are exactly the figures that trick people in tests.'}`}};
/* make the pattern: radius from an angle */
WG.dkMake=h=>{const A=dP(90),B=dP(240),C=dP(300),base=()=>dLn(A,B)+dLn(A,C)+dLn(B,C,'#B45309',3)+dMark(A,B,C,30,DCOL.c,'30°')+dLabel([(B[0]+C[0])/2,(B[1]+C[1])/2],'6 cm','#B45309',0,16)+dDot(A,'A')+dDot(B,'B')+dDot(C,'C')+dDot(dO,'O',1);
 const ob=()=>dLn(dO,B,DCOL.o,2.5)+dLn(dO,C,DCOL.o,2.5);
 dSteps(h,[{s:base,t:'A, B and C are on a circle. ∠BAC = 30° and the chord BC = 6 cm. <b>Find the radius.</b><br>At first nothing seems to connect an <i>angle</i> to a <i>radius</i>…'},
  {s:()=>base()+ob(),t:'<b>Make the pattern:</b> join O to B and to C. Now we have a centre angle standing on the same arc BC as ∠BAC.'},
  {s:()=>base()+ob()+dMark(dO,B,C,24,DCOL.o,'60°'),t:'The centre sees double: ∠BOC = 2 × 30° = <b>60°</b>.'},
  {s:()=>dPoly([dO,B,C],DCOL.o,.15)+base()+ob()+dMark(dO,B,C,24,DCOL.o,'60°')+dTick(dO,B)+dTick(dO,C)+dMark(B,dO,C,26,DCOL.o,'60°')+dMark(C,B,dO,26,DCOL.o,'60°'),t:'OB = OC (radii), so triangle OBC is isosceles: base angles = (180° − 60°) ÷ 2 = <b>60°</b> each. All three angles are 60° → the triangle is <b>equilateral</b>!'},
  {s:()=>dPoly([dO,B,C],DCOL.o,.15)+base()+ob()+dLabel([(dO[0]+B[0])/2,(dO[1]+B[1])/2],'6 cm',DCOL.o,-30,-4)+dLabel([(dO[0]+C[0])/2,(dO[1]+C[1])/2],'6 cm',DCOL.o,30,-4),t:'All sides equal, so <b>radius = BC = 6 cm</b>.<br><span class="dk-win">One rule + one line you drew = a length from an angle. That is “making the pattern”.</span>'}])};
/* think questions */
const DKTH=[['Ravi says: “If ∠AOB = 100°, then any angle ACB on the circle is 50°.” Is he always right? When is he wrong, and why?','No, not always. It is only true when C is on the BIG arc. If C is on the small arc between A and B, ∠ACB stands on the big arc, so it is half of the reflex angle: ½ × 260° = 130°.'],
 ['Which two facts that you already knew make this rule true?','1) Equal radii make isosceles triangles, so their base angles are equal. 2) The exterior angle of a triangle equals the sum of the two opposite interior angles.'],
 ['Can an angle on the circle that stands on the SMALL arc ever be 95°? Explain without calculating.','No. It is half of its centre angle, and the centre angle on a small arc is less than 180°. Half of something less than 180° is less than 90°, so 95° is impossible.'],
 ['A figure shows only the centre O and three points A, B, C on the circle. Which lines would you draw first, and why?','Join O to the points (draw the radii). Equal radii give isosceles triangles and centre angles, and then the double rule can be used.'],
 ['Riya says the rule fails when the centre is outside triangle ACB. Show her why it still works.','Draw C through O to D. Now ∠ACB = ∠OCB − ∠OCA = y − x, and ∠AOB = ∠BOD − ∠AOD = 2y − 2x = 2(y − x). We subtract instead of add, and it is still exactly double.']];
WG.dkThink=h=>{h.innerHTML=DKTH.map(([q,a],i)=>`<div class="dk-th" data-i="${i}"><p><b>${i+1}.</b> ${q}</p><textarea rows="2" placeholder="My reason: … because …"></textarea><div class="tabs"><button class="btn sm alt" data-x="show">Show a good answer</button><button class="btn sm" data-x="ai" data-ai ${aiOn()?'':'hidden'}>🤖 Ask Asha Ma’am to check my reason</button></div><div class="dk-model" hidden>💡 ${a}</div><div class="dk-aio"></div></div>`).join('');
 $$('textarea',h).forEach(ta=>{const m=micBtn(ta);if(m)ta.nextElementSibling.appendChild(m)});
 h.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const box=b.closest('.dk-th'),[q,a]=DKTH[+box.dataset.i],ta=$('textarea',box);
  if(b.dataset.x=='show'){$('.dk-model',box).hidden=false;b.remove()}
  if(b.dataset.x=='ai'){if(!ta.value.trim()){ta.focus();ta.placeholder='Write your reason first, then ask.';return}
   aiRun($('.dk-aio',box),`${RULES}\n\nThe student is learning WHY the angle at the centre is double the angle on the circle (same arc). This is a "think" question — the student must give a REASON, not just a number.\nQuestion: ${q}\nA good answer (written by the website, definitely correct): ${a}\nThe student wrote: """${ta.value.slice(0,1200)}"""\n\nIn under 80 words: say what is right in their reason, what is missing or wrong (if anything), and ask ONE short follow-up question that makes them think further. Do not just paste the good answer.`,{cache:false})}}};
const DKCHK=['Explain WHY it is true using two isosceles triangles, without looking','Find the arc C is looking at, and the centre angle facing it (the 4 steps)','Name the three traps and the centre-outside case','Spot the pattern in its disguises, including the diameter one','Make the pattern by joining O when it isn’t drawn','Explain how the 4 family properties come from this one'];
WG.dkCheck=h=>{const c=h.dataset.c;TS.deep=TS.deep||{};const st=TS.deep[c]=TS.deep[c]||DKCHK.map(()=>0);
 const draw=()=>{const all=st.every(Boolean);h.innerHTML=`<div class="dk-chk">${DKCHK.map((t,i)=>`<label class="${st[i]?'on':''}"><input type="checkbox" data-i="${i}" ${st[i]?'checked':''}> I can ${t.charAt(0).toLowerCase()+t.slice(1)}</label>`).join('')}</div>${all?`<div class="cp-done">🏆 <b>You understand this property completely</b> — not just the rule, but why, where it stops, and how to find it. Now prove it on brand-new questions.<br><a class="btn" href="#coach-${c}">🎯 Fresh questions on this property →</a></div>`:'<p class="dk-note">Be honest — tick only what you could do with the page closed. If unsure, go back to that section.</p>'}`};
 h.onchange=e=>{const i=e.target.dataset.i;if(i===undefined)return;st[+i]=e.target.checked?1:0;tsSave();draw()};draw()};

/* =================== the page =================== */
const DEEP={m5c1:{title:'The centre sees double',rule:'The angle at the <b>centre</b> is <b>double</b> the angle <b>on the circle</b>, when both stand on the <b>same arc</b>.',
 secs:[['🧩','A puzzle first','dkPuzzle'],['🔎','Notice it yourself','dkNotice','Drag C along the big arc and record the two angles a few times. Then move A or B and record again. <b>Before</b> answering the question that appears, say in your own words what stays the same.'],
  ['⭐','What you discovered — said exactly','dkRules','You noticed the pattern. Here are the <b>exact rules</b>, and a 4-step method that works every time.'],
  ['💡','Why it’s true — nothing new!','dkWhy','You don’t have to trust anyone. One extra line uncovers two things you already know.'],
  ['⚠️','Where it stops working','TRAPS'],
  ['🎭','Spot it in disguise','dkDisguise','In questions, the pattern rarely looks like the textbook picture. For each figure, decide — then check.'],
  ['🔧','If it isn’t a pattern, make it one','dkMake','<div class="dk-moves"><div><b>1</b> An angle on the circle and the centre O are given, but no centre angle → <b>join O to the two ends</b>.</div><div><b>2</b> A centre angle is given, but no angle on the circle → <b>imagine any point C</b> on the big arc: every such C gives the same angle.</div><div><b>3</b> You need a <b>length</b> but only angles are given → <b>join O</b>; the centre angle may make a special triangle.</div></div><p>Watch move 3 turn an impossible-looking question into an easy one:</p>'],
  ['🌳','What else this rule gives you — for free','FAMILY'],
  ['🤔','Think, don’t calculate','dkThink','These ask for <b>reasons</b>, not numbers. Write “… because …”.'],
  ['✅','You have understood it when you can…','dkCheck']]}};
function deepView(c){const D=DEEP[c];if(!D){location.hash='home';return}if(D.generic)return dlView(c);const I=cinfo(c);
 const traps=`<div class="dk-trap"><h4>❌ Trap 1 — the corner is on the wrong arc</h4><div data-w="dkTrap1"></div></div>
 <div class="dk-trap"><h4>❌ Trap 2 — it is the wrong angle</h4><div data-w="dkTrap2"></div></div>
 <div class="dk-trap"><h4>❌ Trap 3 — the direction is flipped</h4><p>The centre angle is the <b>big</b> one. Say it: <b>“Centre sees double, circle sees half.”</b> If your centre angle comes out smaller than the angle on the circle, you flipped it.</p></div>
 <div class="dk-trap rare"><h4>⚠️ Case 4 — the centre is OUTSIDE the triangle <small>(rarely taught)</small></h4><p>Many children think the rule only works when O is inside triangle ACB. It always works:</p><div data-w="dkCase4"></div></div>`;
 const fam=`<div class="dk-fam">${[['Angle in a semicircle = 90°','The centre “angle” is a straight line (180°). Half of it: 90°.','#m5-c3'],['Angles in the same segment are equal','Each one is half of the SAME centre angle — your Discovery 2!','#m5-c2'],['Opposite angles of a cyclic quadrilateral add to 180°','They stand on the two arcs; their centre angles make 360°, so the halves make 180°.','#m6-c1'],['An angle standing on a small arc is less than 90°','Its centre angle is less than 180°. Rarely stated — great for checking answers!','']].map(([t,w,l])=>`<div class="dk-fc"><b>${t}</b><p>${w}</p>${l?`<a href="${l}">See this property →</a>`:'<span class="chip">bonus fact</span>'}</div>`).join('')}</div><p class="dk-note">Most children learn these as five separate rules to memorise. You know them as <b>one idea</b>.</p>`;
 VW().innerHTML=`<section class="simple tut dk"><a href="#m${I.n}-c${I.i+1}" class="back">← Back to the lesson</a>
 <div class="dk-hero"><small>🧠 Understand it fully · Module ${I.n}</small><h1 class="ptitle">${D.title}</h1><p class="dk-sub">Not just the rule — <b>why</b> it is true, <b>where it stops</b>, and how to <b>find it</b> in any figure.</p></div>
 <nav class="dk-toc">${D.secs.map((s,i)=>`<button class="pill" data-go="${i}">${s[0]} ${i+1}</button>`).join('')}</nav>
 ${D.secs.map(([ic,t,w,intro],i)=>`<div class="card dk-sec" id="dk${i}"><h2><span class="dk-n">${i+1}</span>${ic} ${t}</h2>${intro&&w!='TRAPS'&&w!='FAMILY'?`<div class="dk-intro">${intro}</div>`:''}${w=='TRAPS'?traps:w=='FAMILY'?fam:`<div data-w="${w}" data-c="${c}"></div>`}</div>`).join('')}
 <p class="syncst">${syncLabel()}</p></section>`;
 $$('.dk-toc [data-go]',VW()).forEach(b=>b.onclick=()=>$('#dk'+b.dataset.go).scrollIntoView({behavior:'smooth',block:'start'}));
 mountAll(VW())}
