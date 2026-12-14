/* ---------- Am I ready? ----------
   A quick check of 6 questions on what Circles needs most (about 5 minutes),
   and an optional full check of 12 for a child who wants or needs it. A wrong answer
   opens a short refresher: the rule, why it is true, two practice
   questions, then the first question again. Route: #ready, #ready-run. */
{
const pol=(V,len,deg)=>[V[0]+len*Math.cos(deg*Math.PI/180),V[1]-len*Math.sin(deg*Math.PI/180)];
const sinr=d=>Math.sin(d*Math.PI/180);
const F=(p,x)=>Object.assign({c:[[-20,-20,0]],p,w:320,h:230},x);   /* a figure with no circle */
/* figures, computed from the angles and lengths in each question */
const FIG={
 line:()=>{const O=[160,140];return F({A:[30,140],O,B:[290,140],C:pol(O,105,130)},{s:'AOB OC',a:[['BOC','130°',24],['COA','?',30]]})},
 point:()=>{const O=[160,120];return F({O,P:pol(O,90,0),Q:pol(O,90,120),R:pol(O,90,270)},{s:'OP OQ OR',a:[['POQ','120°',22],['QOR','150°',30],['ROP','x',26]]})},
 vert:()=>{const O=[160,115];return F({O,A:pol(O,120,200),B:pol(O,120,20),C:pol(O,95,90),D:pol(O,95,270)},{s:'AOB COD',a:[['BOC','70°',24],['AOD','?',24]]})},
 tri:()=>{const B=[50,200],C=[280,200],AB=230*sinr(60)/sinr(70);return F({A:pol(B,AB,50),B,C},{s:'ABCA',a:[['CBA','50°',24],['ACB','60°',24],['BAC','?',22]]})},
 ext:()=>{const B=[40,205],C=[170,205],AB=130*sinr(75)/sinr(40);return F({A:pol(B,AB,65),B,C,D:[290,205]},{s:'ABCA CD',a:[['CBA','65°',24],['BAC','40°',24],['DCA','?',24]]})},
 iso:()=>{const B=[100,205],C=[220,205];return F({A:[160,205-60*Math.tan(65*Math.PI/180)],B,C},{s:'ABCA',t:'AB AC',a:[['CBA','65°',22],['BAC','?',22]]})},
 par:()=>{const Q=[120,180],P=pol(Q,135,55);return F({A:[30,P[1]],B:[300,P[1]],C:[30,180],D:[300,180],P,Q},{s:'AB CD PQ',pa:'AB CD',a:[['APQ','55°',24],['DQP','?',24]],hide:'PQ'})},
 pyth:()=>{const C=[70,190];return F({A:[70,190-75],B:[70+180,190],C},{s:'ABCA',ra:'ACB',len:[['AB','13 cm',14],['CA','5 cm',14],['BC','?',14]]})},
 area:()=>{const A=[120,70];return F({A,B:[60,190],C:[260,190],H:[120,190]},{s:'ABCA',d:'AH',ra:'AHC',len:[['BC','10 cm',-14],['AH','6 cm',-26]],hide:'H'})}};
/* the 12 questions: [id, short name, question, options, right, figure, rule, why, [practice…]] */
const R=[
 ['line','Angles on a straight line','A, O and B are on a straight line and ∠BOC = 130°. Find ∠AOC.',['50°','130°','230°','40°'],0,'line',
  'Angles on a straight line add to <b>180°</b>.','A straight line is a half turn. A full turn is 360°, so half of it is 180°.',
  [['Two angles on a straight line are x and 75°. Find x.',['105°','75°','285°','15°'],0,'x = 180° − 75° = 105°.'],['Two angles on a straight line are 2x and x. Find x.',['60°','90°','30°','120°'],0,'3x = 180°, so x = 60°.']]],
 ['point','Angles round a point','Three angles meet at a point: 120°, 150° and x. Find x.',['90°','30°','270°','60°'],0,'point',
  'Angles round a point add to <b>360°</b>.','Going all the way round a point is one full turn: 360°.',
  [['Four angles round a point are 90°, 100°, 80° and x. Find x.',['90°','180°','270°','80°'],0,'x = 360° − 270° = 90°.'],['Three angles round a point are 2x, 3x and 4x. Find x.',['40°','45°','30°','60°'],0,'9x = 360°, so x = 40°.']]],
 ['vert','Vertically opposite angles','Two straight lines cross at O. One angle is 70°. Find the angle opposite to it.',['70°','110°','20°','290°'],0,'vert',
  'Vertically opposite angles are <b>equal</b>.','Each of them makes 180° with the same angle between them, on a straight line. So they must be equal.',
  [['Two lines cross. One angle is 125°. Find the angle next to it.',['55°','125°','235°','35°'],0,'Angles next to each other are on a straight line: 180° − 125° = 55°.'],['Two lines cross. One angle is 3x and the opposite angle is 105°. Find x.',['35°','105°','25°','45°'],0,'Opposite angles are equal: 3x = 105°, so x = 35°.']]],
 ['tri','Angles of a triangle','A triangle has angles 50° and 60°. Find the third angle.',['70°','110°','250°','80°'],0,'tri',
  'The three angles of a triangle add to <b>180°</b>.','Tear off the three corners of a paper triangle and put them side by side: they make a straight line.',
  [['Two angles of a triangle are 90° and 35°. Find the third.',['55°','45°','125°','65°'],0,'180° − 90° − 35° = 55°.'],['A triangle has angles x, x and 80°. Find x.',['50°','100°','40°','60°'],0,'2x = 100°, so x = 50°.']]],
 ['ext','The exterior angle of a triangle','∠A = 40° and ∠B = 65°. BC is extended to D. Find ∠ACD.',['105°','75°','140°','115°'],0,'ext',
  'An exterior angle = the <b>two opposite inside angles added</b>.','∠ACD + ∠ACB = 180° on the straight line, and ∠A + ∠B + ∠ACB = 180° in the triangle. Take ∠ACB away from both: ∠ACD = ∠A + ∠B.',
  [['The two inside opposite angles are 55° and 70°. Find the exterior angle.',['125°','55°','15°','110°'],0,'55° + 70° = 125°.'],['An exterior angle is 120° and one inside opposite angle is 50°. Find the other.',['70°','60°','130°','10°'],0,'120° − 50° = 70°.']]],
 ['iso','Isosceles triangles','AB = AC and ∠B = 65°. Find ∠A.',['50°','65°','115°','25°'],0,'iso',
  'Equal sides make <b>equal angles</b> opposite them.','Fold the triangle along its middle line: the two equal sides land on each other, and so do the two base angles.',
  [['AB = AC and ∠A = 40°. Find ∠B.',['70°','40°','140°','50°'],0,'∠B = ∠C and they share 140°: 70° each.'],['OA and OB are radii of a circle and ∠AOB = 100°. Find ∠OAB.',['40°','50°','80°','100°'],0,'Two radii → isosceles. The base angles share 80°: 40° each.']]],
 ['quad','Angles of a quadrilateral','A quadrilateral has angles 90°, 80° and 110°. Find the fourth angle.',['80°','100°','90°','260°'],0,null,
  'The four angles of a quadrilateral add to <b>360°</b>.','A diagonal cuts any quadrilateral into two triangles, and 2 × 180° = 360°.',
  [['A quadrilateral has angles 100°, 100°, 70° and x. Find x.',['90°','80°','110°','70°'],0,'360° − 270° = 90°.'],['A quadrilateral has two right angles and one angle of 60°. Find the fourth.',['120°','60°','90°','30°'],0,'360° − 90° − 90° − 60° = 120°.']]],
 ['par','Parallel lines','AB ∥ CD and a line cuts them. One angle of the Z shape is 55°. Find the other.',['55°','125°','35°','110°'],0,'par',
  'Alternate (Z) angles are <b>equal</b>. Co-interior (C) angles <b>add to 180°</b>.','Parallel lines point the same way, so the crossing line meets both of them at the same angle.',
  [['AB ∥ CD. Two co-interior (C-shaped) angles: one is 70°. Find the other.',['110°','70°','20°','290°'],0,'Co-interior angles add to 180°: 110°.'],['AB ∥ CD. Two corresponding (F-shaped) angles: one is 65°. Find the other.',['65°','115°','25°','130°'],0,'Corresponding angles are equal.']]],
 ['pyth','Pythagoras','A right triangle has hypotenuse 13 cm and one side 5 cm. Find the other side.',['12 cm','√194 cm','8 cm','18 cm'],0,'pyth',
  'The longest side is opposite the 90°: <b>longest² = side² + side²</b>.','So to find a shorter side, take the longest side squared and <b>subtract</b> the other side squared.',
  [['The two sides next to the right angle are 6 cm and 8 cm. Find the hypotenuse.',['10 cm','14 cm','√28 cm','48 cm'],0,'6² + 8² = 100, so 10 cm.'],['The hypotenuse is 10 cm and one side is 6 cm. Find the other side.',['8 cm','√136 cm','4 cm','16 cm'],0,'10² − 6² = 64, so 8 cm.']]],
 ['pi','Working with 22/7','2 × 22/7 × 7 = ?',['44','22','154','88'],0,null,
  '<b>Cancel first</b>: a 7 on top and a 7 below make 1.','Dividing by 7 and multiplying by 7 undo each other. So 2 × 22/7 × 7 = 2 × 22.',
  [['22/7 × 7 × 7 = ?',['154','49','22','44'],0,'Cancel one 7: 22 × 7 = 154.'],['22/7 × 14 = ?',['44','22','88','28'],0,'14 ÷ 7 = 2, so 22 × 2 = 44.']]],
 ['eqn','Simple equations','2x + 7 = x + 12. Find x.',['5','19','7','12'],0,null,
  'Do the <b>same thing to both sides</b>, so the two sides stay equal.','Think of a balance: take the same amount from both pans and it stays level. Take x from both sides: x + 7 = 12. Then take 7 from both: x = 5.',
  [['3x = 21. Find x.',['7','18','24','63'],0,'Divide both sides by 3: x = 7.'],['4x + 4 = 5x + 3. Find x.',['1','7','−1','3'],0,'Take 4x from both: 4 = x + 3. Take 3 from both: x = 1.']]],
 ['area','Area of a triangle','A triangle has base 10 cm and height 6 cm. Find its area.',['30 cm²','60 cm²','16 cm²','32 cm²'],0,'area',
  'Area of a triangle = <b>½ × base × height</b>.','Two copies of the triangle fit together to make a parallelogram of base × height. One triangle is half of it.',
  [['A triangle has base 8 cm and height 5 cm. Find its area.',['20 cm²','40 cm²','13 cm²','26 cm²'],0,'½ × 8 × 5 = 20 cm².'],['A triangle has area 24 cm² and base 8 cm. Find its height.',['6 cm','3 cm','16 cm','12 cm'],0,'½ × 8 × h = 24, so 4h = 24 and h = 6 cm.']]]];
window.READY=R;
/* the quick check: the six ideas the essential lessons use most */
const QUICK=['line','tri','iso','pyth','pi','eqn'];
const L='ABCD';
/* options appear in a mixed order (the same every time for a question); data-o keeps the original index */
const mix=(n,seed)=>{const a=[...Array(n).keys()];let s=seed*9301+49297;for(let i=n-1;i>0;i--){s=(s*9301+49297)%233280;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
let SEED=0;const opts=(o,cls)=>{const ord=mix(o.length,++SEED);return`<div class="mk-opts">${ord.map((j,k)=>`<button type="button" class="mk-o ${cls||''}" data-o="${j}"><span>${L[k]}</span>${o[j]}</button>`).join('')}</div>`};
/* a figure: an id in FIG (Circles), or a function a chapter gives that returns a figure spec */
const figH=id=>{const f=!id?null:typeof id=='function'?id():FIG[id]?FIG[id]():null;return f?`<div class="rdy-fig">${fig(f,'qfig')}</div>`:''};
/* the words on these pages; a chapter gives its own in TXT */
Object.assign(TXT,{readyLead:'6 quick questions on what Circles needs most from earlier grades: angles, triangles, Pythagoras, 22/7 and simple equations. About 5 minutes. If one is new to you, a short refresher opens right there.',
 readyWhy:'Every circle rule is built on these. If one of them is missing, Asha Ma’am fixes it first, so the circle lessons make sense.',
 readyFull:'including quadrilaterals, parallel lines and the area of a triangle',readyAll:'You know everything Circles needs. Let’s start the chapter.'});
function readyIntro(){const D=ST.ready;
 VW().innerHTML=PG('Am I ready?',TXT.readyLead,
  `${say('why','Why start here?',TXT.readyWhy)}
  ${D&&D.done?`<div class="rdy-res"><p><b>You did this check.</b> ${D.gaps.length?`Asha Ma’am refreshed: ${D.gaps.map(g=>R.find(r=>r[0]==g)[1]).join(', ')}.`:'You were ready for everything.'}</p></div>`:''}
  <div class="rowb"><button class="btn big" id="rdyGo">${D&&D.done?'Do the quick check again':'Start the quick check'}</button><a class="btn big alt" href="#m1">Go to Module 1</a></div>
  <p class="rdy-more">Want a fuller check? The <a href="#ready-full">full check</a> has ${R.length} questions, ${TXT.readyFull} (about ${Math.round(R.length*1.25)} minutes).</p>`)}
function readyRun(full){const Q=full?R:R.filter(r=>QUICK.includes(r[0])),st={i:0,gaps:[],first:[],full:!!full};
 const step=()=>{if(st.i>=Q.length)return readyEnd(st,Q);const r=Q[st.i];
  VW().innerHTML=PG('Am I ready?',`Question ${st.i+1} of ${Q.length} · ${r[1]}`,`<div class="rev-dots">${Q.map((x,i)=>`<i class="${i<st.i?(st.first[i]?'ok':'no'):i==st.i?'cur':''}"></i>`).join('')}</div>
   <div class="tq rdy-q"><p class="qt">${r[2]}</p>${figH(r[5])}${opts(r[3])}<div class="rdy-fb" aria-live="polite"></div></div>`);
  const box=$('.rdy-q',VW()),fb=$('.rdy-fb',box);
  box.onclick=e=>{const b=e.target.closest('.mk-o');if(!b||box.dataset.done)return;box.dataset.done=1;const j=+b.dataset.o,ok=j==r[4];
   $$('.mk-o',box).forEach(x=>{x.disabled=true;if(+x.dataset.o==j)x.classList.add(ok?'good':'bad')});st.first[st.i]=ok;
   if(ok){fb.innerHTML=`<div class="fb ok">✓ Right. You’re ready for this one.</div><button class="btn" data-x="next">Next question</button>`}
   else{st.gaps.push(r[0]);refresher(r,fb)}};
  box.addEventListener('click',e=>{if(e.target.closest('[data-x=next]')){st.i++;step()}})};
 /* the refresher: rule + why, two practice questions, then the first question again */
 function refresher(r,fb){let k=0;
  fb.innerHTML=say('care','Let’s fix this first',`<p class="rem-k">${r[6]}</p><p><b>Why?</b> ${r[7]}</p>`)+`<div class="rdy-pr"></div>`;
  const pr=$('.rdy-pr',fb);
  const one=()=>{if(k>=2)return again();const p=r[8][k];
   pr.insertAdjacentHTML('beforeend',`<div class="rdy-p" data-k="${k}"><p class="tk-q">Try ${k+1} of 2: ${p[0]}</p>${opts(p[1])}<div class="rdy-pf" aria-live="polite"></div></div>`);
   const box=pr.lastElementChild;$('.mk-o',box).focus({preventScroll:true});
   box.onclick=e=>{const b=e.target.closest('.mk-o');if(!b||box.dataset.done)return;box.dataset.done=1;const j=+b.dataset.o,ok=j==p[2];
    $$('.mk-o',box).forEach(x=>{x.disabled=true;const i=+x.dataset.o;if(i==p[2])x.classList.add('good');if(i==j&&!ok)x.classList.add('bad')});
    $('.rdy-pf',box).innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?'✓ Right.':'Not quite.'} ${p[3]}</div>`;k++;setTimeout(one,ok?500:900)}};
  const again=()=>{pr.insertAdjacentHTML('beforeend',`<div class="rdy-p rdy-again"><p class="tk-q">Now try the first question again: ${r[2]}</p>${opts(r[3])}<div class="rdy-pf" aria-live="polite"></div></div>`);
   const box=pr.lastElementChild;$('.mk-o',box).focus({preventScroll:true});
   box.onclick=e=>{const b=e.target.closest('.mk-o');if(!b||box.dataset.done)return;box.dataset.done=1;const j=+b.dataset.o,ok=j==r[4];
    $$('.mk-o',box).forEach(x=>{x.disabled=true;const i=+x.dataset.o;if(i==r[4])x.classList.add('good');if(i==j&&!ok)x.classList.add('bad')});
    $('.rdy-pf',box).innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?'✓ You’ve got it now.':'The right answer is marked. Read the rule above once more before you go on.'}</div><button class="btn" data-x="next">Next question</button>`}};
  one()}
 step()}
function readyEnd(st,Q){const n=st.first.filter(Boolean).length;ST.ready={done:true,gaps:st.gaps,score:n,of:Q.length,full:st.full,t:Date.now()};try{save()}catch(e){}
 const names=st.gaps.map(g=>R.find(r=>r[0]==g)[1]);
 VW().innerHTML=PG(n==Q.length?'You are ready!':'You are ready now',`${n} of ${Q.length} right the first time.`,
  say('rem',n==Q.length?'Well done!':'What we fixed today',n==Q.length?`<p>${TXT.readyAll}</p>`:`<p>We refreshed: <b>${names.join(', ')}</b>. You can do this check again any time.</p>`)+
  `${!st.full&&n<Q.length?'<p class="rdy-more">Want to check the other ideas too? The <a href="#ready-full">full check</a> has ${R.length} questions (about ${Math.round(R.length*1.25)} minutes).</p>':''}<div class="rowb"><a class="btn big" href="#m1">Start Module 1</a><a class="btn big alt" href="#ready">Back</a></div>`)}
window.READY_ROUTE=h=>{if(h=='ready'){readyIntro();$('#rdyGo').onclick=()=>{location.hash='ready-run'};return true}
 if(h=='ready-run'){readyRun();return true}
 if(h=='ready-full'){readyRun(true);return true}return false};
window.QUICK=QUICK;
}
