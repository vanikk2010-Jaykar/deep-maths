'use strict';
/* =====================================================================
   One lesson, six stages (CPA + discover first, rule next). Circles and
   Surface area use the version-5 shape in lesson5.js instead:
   four moves, a core path of about nine steps, and go-deeper steps.
   The older six-stage shape below is kept for other chapters:
   1 Wonder (try it before you know)  2 Hands-on (Concrete)
   3 Notice (Pictorial: drag and find the pattern)  4 The rule and why (Abstract)
   5 Use it (traps, figures in disguise)  6 Check (3 questions → lesson done)
   One stage is on screen at a time. Content comes from the lesson data
   that already exists (DL / DEEP, CM, KEY, LAY); HANDS adds the hands-on part.
   ===================================================================== */
const HANDS={
 m1c1:{need:'A pencil, a piece of thread, paper',do:['Tie one end of the thread to the pencil.','Hold the other end down on the paper with your finger.','Keep the thread tight and draw all the way round.'],ask:'Every point you drew: how far is it from your finger?'},
 m1c2:{need:'A roti or a paper circle, a ruler',do:['Fold the circle in half, then in half again. The corner of the folds is the centre.','Measure from the centre to the edge.','Measure straight across, through the centre.'],ask:'How do the two lengths compare? Try it from a different point on the edge.'},
 m1c3:{need:'A bangle, three coins, a ruler',do:['Put the bangle on the table.','Place one coin inside it, one touching its edge, and one outside.','Measure each coin’s distance from the bangle’s centre.'],ask:'How does each distance compare with the bangle’s radius?'},
 m1c4:{need:'Bangles of different sizes, two bottle caps that are the same',do:['Put the bangles one inside another so they share the same centre.','Put the two bottle caps side by side.'],ask:'What is the same about the bangles? What is the same about the two caps?'},
 m2c1:{need:'A paper circle, a ruler, a pencil',do:['Mark two points on the edge and join them with a straight line.','Draw five more such lines in different places.','Measure every line.'],ask:'Which line is the longest? Where does it pass?'},
 m2c2:{need:'A paper circle, two crayons',do:['Mark two points A and B on the edge.','Colour the short way round from A to B in one colour, and the long way in the other.','Move B until the two coloured parts look equal.'],ask:'When are the two parts equal? Where are A and B then?'},
 m2c3:{need:'Two paper circles (or a roti), scissors',do:['From the first circle, cut one slice with two straight cuts from the centre.','From the second, cut off one piece with a single straight cut.'],ask:'How are the two pieces different? Which edges does each one have?'},
 m2c4:{need:'A bangle, a ruler',do:['Lay the ruler across the bangle so it cuts through it.','Move it so it just touches the bangle.','Move it so it misses the bangle.'],ask:'How many points does the ruler share with the bangle each time?'},
 m3c1:{need:'Thread, a ruler, three round things (a bangle, a plate, a bottle)',do:['Wrap the thread once round each one and measure it: the circumference.','Measure each one straight across: the diameter.','Divide the circumference by the diameter.'],ask:'What do you notice about the three answers?',lab:'lab3'},
 m3c2:{need:'A bottle cap, thread, a ruler',do:['Measure the radius of the cap.','Wrap the thread once round it and measure.','Work out 2 × 3.14 × radius.'],ask:'How close are your two answers?'},
 m3c3:{need:'A paper circle, scissors, thread',do:['Fold the circle in half and cut along the fold: a semicircle.','Lay thread all round its edge: the curve and the straight side.','Straighten the thread and measure it.'],ask:'Which two parts make the whole edge of a semicircle?'},
 m3c4:{need:'A bicycle wheel (or a big coin), chalk',do:['Mark the point of the wheel touching the ground, and mark the ground there too.','Roll the wheel once, until the mark touches the ground again.','Measure how far it moved.'],ask:'How does that distance compare with the wheel’s circumference?'},
 m3c5:{need:'A paper circle, scissors, glue',do:['Fold the circle into 16 equal slices and cut them out.','Lay them in a row, pointing up and down in turn.'],ask:'What shape do the slices make? It is almost a rectangle: would thinner slices make it closer? How long is it, and how high?',lab:'lab4'},
 m3c6:{need:'Two bangles of different sizes, paper, a pencil',do:['Draw round both bangles so the circles share the same centre.','Shade the ring between the two circles.'],ask:'How could you find the shaded area from the two circles?'},
 m4c1:{need:'A paper circle, a ruler, a protractor',do:['Draw two chords of the same length (measure them).','Join both ends of each chord to the centre.','Measure the two angles at the centre.'],ask:'What do you notice about the two angles?'},
 m4c2:{need:'A paper circle, a pencil',do:['Draw any chord.','Fold the circle so the two ends of the chord meet exactly.','Open it and look at the fold.'],ask:'Where does the fold cut the chord? At what angle? Does it pass through the centre?',lab:'lab6'},
 m4c3:{need:'A round plate (thali), paper, a pencil',do:['Draw round the plate and cut out the circle.','Draw two chords that are not parallel.','Fold each chord end to end to make its perpendicular bisector.'],ask:'Where do the two folds cross?',lab:'lab5'},
 m4c4:{need:'A paper circle, a ruler, a set square',do:['Draw three chords of different lengths.','Measure each chord’s distance from the centre, at right angles to it.'],ask:'Which chord is nearest the centre?'},
 m4c5:{need:'A circle of radius 5 cm on paper, a ruler, a set square',do:['Draw a chord 8 cm long.','From the centre, draw a line at right angles to the chord.','Measure that line.'],ask:'Can you see a right triangle? Which of its sides is the radius?'},
 m4c6:{need:'A paper circle, a ruler',do:['Draw two chords AB and CD that cross at P.','Measure PA, PB, PC and PD.','Work out PA × PB and PC × PD.'],ask:'What do you notice?'},
 m4c7:{need:'Two bangles, paper, a ruler',do:['Draw round the two bangles so the circles overlap.','Join the two points where they cross: the common chord.','Join the two centres.'],ask:'How do the two lines meet?'},
 m5c1:{need:'A paper circle, a ruler, a protractor',do:['Mark A and B on the edge. Join them to the centre O and measure ∠AOB.','Mark P on the big arc. Join PA and PB and measure ∠APB.'],ask:'How do the two angles compare?',lab:'lab7'},
 m5c2:{need:'A paper circle, a protractor',do:['Mark A and B on the edge.','Mark three points on the same big arc, and join each one to A and B.','Measure the three angles.'],ask:'What do you notice?'},
 m5c3:{need:'A set square, two pins, paper',do:['Push the two pins into the paper, 8 cm apart.','Slide the set square so its two edges touch both pins, and mark its corner.','Do it again in many positions.'],ask:'What shape do the marks make? Where are the pins on it?',lab:'lab8'},
 m5c4:{need:'A paper circle, a protractor',do:['Mark A and B on the edge, quite close together.','Mark P on the small arc between them. Join PA and PB and measure ∠APB.','Measure ∠AOB too.'],ask:'Is ∠APB half of ∠AOB? What else could it be half of?'},
 m5c5:{need:'A paper circle, a ruler, a protractor',do:['Draw two radii OA and OB, and join AB.','Measure ∠OAB and ∠OBA.'],ask:'What do you notice? Why could that be?'},
 m6c1:{need:'A paper circle, a ruler, scissors',do:['Draw a quadrilateral with all four corners on the circle.','Cut it out. Tear off two opposite corners.','Put the two corners side by side.'],ask:'What do the two corners make together?',lab:'lab9'},
 m6c2:{need:'A paper circle, a ruler, a protractor',do:['Draw a quadrilateral ABCD with all four corners on the circle.','Extend side AB beyond B.','Measure the outside angle at B and the inside angle at D.'],ask:'What do you notice?'},
 m6c3:{need:'Paper circles, a ruler',do:['Try to draw a parallelogram with all four corners on a circle.','Now a rectangle.','Now a trapezium.'],ask:'Which ones could you draw? What do they have in common?'},
 m6c4:{need:'Paper, a ruler, a protractor, a compass',do:['Draw any quadrilateral and measure its opposite angles.','Try to draw one circle through all four corners.','Repeat with a quadrilateral whose opposite angles add to 180°.'],ask:'When can one circle pass through all four corners?'},
 m7c1:{need:'A bangle, a ruler, a protractor',do:['Lay the ruler so it just touches the bangle.','Draw a line from the bangle’s centre to the touching point.','Measure the angle between that line and the ruler.'],ask:'What angle do you get? Try a different touching point.',lab:'lab11'},
 m7c2:{need:'A circle of radius 3 cm on paper, a ruler',do:['Mark a point P that is 5 cm from the centre.','Draw a line from P that just touches the circle.','Measure it, and join the touching point to the centre.'],ask:'Can you see a right triangle? Which side is the longest?'},
 m7c3:{need:'A paper circle, a ruler',do:['Mark a point outside the circle.','Draw both lines from it that just touch the circle.','Measure both lines. Then fold along the line from the point to the centre.'],ask:'What do you notice?',lab:'lab10'},
 m7c4:{need:'Paper, a coin, a ruler',do:['Draw a square round the coin so each side just touches it.','Now try a long, thin rectangle.'],ask:'Could you do it for both shapes?'},
 m7c5:{need:'A paper circle, a ruler, a protractor',do:['Draw a line that just touches the circle at A, and a chord AB.','Mark C on the other side of the circle and join CA and CB.','Measure the angle between the touching line and AB, and ∠ACB.'],ask:'What do you notice?'},
 m7c6:{need:'A paper circle, a ruler',do:['From a point P outside, draw a line PT that just touches the circle.','From P, draw another line that cuts the circle at A and then B.','Measure PT, PA and PB. Work out PT × PT and PA × PB.'],ask:'What do you notice?'},
 m7c7:{need:'A coin, paper, a ruler, a set square',do:['Draw round the coin and mark its centre.','Draw a radius. At its end on the circle, draw a line at 90° using the set square.'],ask:'How many points does your line share with the circle?'},
 m7c8:{need:'A bangle, two rulers',do:['Lay one ruler on the table.','Slide the second ruler, always parallel to the first, until it just touches the bangle.','Find every place where it can touch.'],ask:'How many places did you find? Where are they?'},
 m7c9:{need:'Two coins of different sizes, a ruler',do:['Put the coins side by side so they just touch.','Measure from one centre to the other.','Measure the two radii.'],ask:'What do you notice?'},
 m7c10:{need:'Paper, a compass (or two coins), a ruler',do:['Draw two circles far apart. Count the straight lines that touch both.','Draw two circles that just touch, then two that cross. Count again.'],ask:'How does the number of lines change?'},
 m7c11:{need:'A paper triangle with sides 6, 8 and 10 cm, a ruler',do:['Fold each corner in half: the three folds meet at one point.','Draw the biggest circle round that point that touches all three sides, and measure its radius.','Work out radius × half the perimeter, and compare it with the triangle’s area.'],ask:'What do you notice?'}};
window.HANDS=HANDS;
const LSTG=[['connect','Connect','Why and where'],['explore','Explore','Try it'],['discover','Discover','Find the pattern'],['understand','Understand','The rule and why'],['reason','Reason','Traps and what-ifs'],['apply','Apply','3 questions'],['challenge','Challenge','IIT Foundation'],['reflect','Reflect','What did I learn?']];
/* the stages of lesson i of module n (older six-stage shape):
   1 Connect (real life, why learn it)  2 Explore (puzzle + hands-on: Concrete)  3 Discover (Pictorial: drag, find the pattern)
   4 Understand (Abstract: the rule and why it is true)  5 Reason (traps, exceptions, what-ifs)
   6 Apply (when to use it, disguises, 3-question check → understood)  7 Challenge (IIT Foundation → mastered)
   8 Reflect (own words, how sure, what is still unclear) */
function lessonBody(n,i){if(typeof L5_ON=='function'&&L5_ON())return lessonBody5(n,i);const k='m'+n+'c'+(i+1),D=(typeof DL!='undefined'&&DL[k])||null,SP=k=='m5c1'&&typeof DEEP!='undefined'&&DEEP.m5c1&&!DEEP.m5c1.generic,
  LY=(typeof LAY!='undefined'&&LAY[k])||{},K=KEY[n][i],H=HANDS[k],m=MODS[n-1],ck=CHKAT[n][i],BK=typeof BUILD!='undefined'&&BUILD[k];
 const lw=(w,x)=>`<div data-lw="${w}" data-c="${k}" ${x||''}></div>`;
 const lab=H&&H.lab&&typeof LABS!='undefined'&&LABS.find(x=>x.id==H.lab);
 const hk=typeof hookCard=='function'?hookCard(k):'';
 const st={
  connect:hk?`<p class="ls-in">Before any rule: where do you meet this in real life, and why is it worth learning?</p>${hk}`:'',
  explore:(BK?`<p class="ls-in">Build it first: discover the rule yourself. Afterwards Asha Ma’am talks about what you tried.</p>${lw('build',`data-k="${k}"`)}`
   :`<p class="ls-in">You may not know the rule yet. That’s fine: make a guess. By the end of this lesson you will be able to <b>work it out</b>.</p>${SP?lw('dkPuzzle'):D?lw('dlPuzzle'):''}`)+(H?`<h3 class="sec">Now with your hands</h3><div class="hand"><p class="ls-in">Do this with your hands, at home or in class. Then go on.</p>
    <p class="hand-need"><b>You need:</b> ${H.need}</p><ol class="hand-do">${H.do.map(x=>`<li>${x}</li>`).join('')}</ol>
    <p class="hand-ask">🤔 <b>Look:</b> ${H.ask}</p>
    ${lab?`<a class="wcd-link" href="#m${n}-wcd"><span class="wcd-badge">🧪 We can do!</span><span><b>${lab.title}</b>: the full classroom version (${lab.no}) →</span></a>`:''}
    <div class="rowb hand-b"><button type="button" class="btn" data-hand="1">I did it</button><button type="button" class="btn alt" data-hand="0">I’ll try it later</button></div></div>`:''),
  discover:`<div class="disc"><p class="ls-in">${SP?(DEEP.m5c1.secs[1][3]||''):(D&&D.notice&&D.notice.task)||'Drag the points and watch what changes and what stays the same.'} Then answer the question: what did you notice?</p>${typeof guessCard=='function'?guessCard():''}${SP?lw('dkNotice'):D?lw('dlNotice'):VIZ[n]&&VIZ[n][i]?`<div class="card trycard">${lw(VIZ[n][i])}</div>`:''}
   <div class="wcs" hidden aria-live="polite"></div></div>
   <div class="gp"><b>A guess, not yet a proof</b><p>You checked many figures and the pattern held every time. That makes it a good guess. Mathematicians call it a <i>conjecture</i>. But a new figure could still break it. Next, you will see <b>why</b> it is true for every figure.</p></div>`,
  understand:`${typeof ideaBox=='function'&&IDEA[k]?ideaBox(k):`<div class="simple1"><div class="s1-k">💡 In one sentence</div><div class="s1-t">${LY.say||''}</div></div>`}
    ${typeof picCard=='function'?picCard(k):''}
    ${SP?lw('dkRules'):D?lw('dlRules'):''}
    <h3 class="sec">Watch why it is true</h3><div class="stagehost">${lw('movie',`data-mv="${k}"`)}</div>
    <h3 class="sec">Why it’s true, step by step</h3><p class="ls-in gp-in">This is the proof. Examples made you believe it; this shows it must be true for <b>every</b> figure.</p>${SP?lw('dkWhy'):D?lw('dlWhy'):''}
    ${typeof relBox=='function'?relBox(k):''}
`,
  reason:`<p class="ls-in">A rule is only useful if you know where it stops working. Find the traps, then test it in new situations.</p>
    <h3 class="sec">Where it stops working</h3>${SP?`<div class="dk-trap"><h4>❌ Trap 1: the corner is on the wrong arc</h4>${lw('dkTrap1')}</div><div class="dk-trap"><h4>❌ Trap 2: it is the wrong angle</h4>${lw('dkTrap2')}</div><div class="dk-trap rare"><h4>⚠️ The centre is outside the triangle</h4>${lw('dkCase4')}</div>`:D&&D.traps?lw('dlTraps'):''}
    ${typeof whatIf=='function'?whatIf(k):''}
    ${SP?`<h3 class="sec">Think, don’t calculate</h3>${lw('dkThink')}`:D&&D.think?`<h3 class="sec">Think, don’t calculate</h3>${lw('dlThink')}`:''}
    ${SP?`<h3 class="sec">If it isn’t a pattern, make it one</h3>${lw('dkMake')}`:D&&D.make?`<h3 class="sec">If it isn’t a pattern, make it one</h3>${lw('dlMake')}`:''}
    ${ck?`<h3 class="sec">Pause &amp; think</h3><div data-chk="${ck}"></div>`:''}`,
  apply:`<p class="ls-in">Now use it: first when to use it, then figures where it is hiding, then three questions. Get two right and you have <b>understood</b> this lesson.</p>${typeof whenCard=='function'?whenCard(k):''}
    <h3 class="sec">Spot it in disguise</h3>${SP?lw('dkDisguise'):D&&D.dis?lw('dlDisguise'):''}
    ${LY.spot?`<div class="spotbox">🔎 <b>How to spot it:</b> ${LY.spot}</div>`:''}
    <h3 class="sec">Three questions</h3>${lw('lessonCheck')}`,
  challenge:`<p class="ls-in">Three IIT Foundation questions you have not seen before, each needing two or more steps. Get two right the first time and you have <b>mastered</b> this lesson. ★</p>${lw('lessonChal')}`,
  reflect:`${lw('lessonReflect')}
    <details class="ls-more"><summary>More on this lesson <small>(optional)</small></summary>
     <h3 class="sec">In words: the plain English, then the maths</h3>${m.unpack[i]}
     ${LY.q?`<h3 class="sec">See it in a real book question</h3>${lw('seeInQ',`data-k="${k}"`)}`:''}
     ${D&&D.fam?`<h3 class="sec">How it connects to other rules</h3>${lw('dlFam')}`:''}
     ${SP?`<h3 class="sec">You have understood it when you can…</h3>${lw('dkCheck')}`:D&&D.chk?`<h3 class="sec">You have understood it when you can…</h3>${lw('dlCheck')}`:''}
    </details>${typeof tcBlock=='function'?tcBlock(n,i):''}`};
 const S=LSTG.filter(s=>st[s[0]]).map(s=>s[0]=='understand'&&typeof stageName=='function'?[s[0],s[1],stageName(k).replace(' & ',' and ')]:s);
 return`<div class="ls" data-key="${k}"><nav class="ls-tabs" aria-label="Stages of this lesson">${S.map((s,j)=>`<button type="button" data-st="${j}"><span class="ls-n">${j+1}</span><span class="ls-t"><b>${s[1]}</b><small>${s[2]}</small></span></button>`).join('')}</nav>
  ${S.map((s,j)=>`<section class="ls-p" data-st="${j}" data-id="${s[0]}" hidden><h2 class="ls-h"><span>${j+1}</span>${s[1]}</h2>${st[s[0]]}</section>`).join('')}
  <div class="ls-nav"><button type="button" class="btn alt" data-ls="-1">← Back</button><button type="button" class="btn" data-ls="1">Next</button></div></div>`}
/* show one stage; widgets are mounted the first time their stage opens */
function lessonMount(root,n,i,nextHref){const L=$('.ls',root);if(!L)return;const k=L.dataset.key,P=$$('.ls-p',L),T=$$('.ls-tabs button',L);
 ST.lstage=ST.lstage||{};let cur=Math.min(ST.lstage[k]||0,P.length-1);
 /* Figure skills opens a lesson at one step (ST.jump), switching to Go deeper if that step is not on the core path */
 if(ST.jump&&ST.jump.k==k){const ix=P.findIndex(p=>p.dataset.id==ST.jump.id);delete ST.jump;if(ix>=0){cur=ix;if(P[ix].dataset.core=='0'&&L.classList.contains('l5-core')){L.classList.replace('l5-core','l5-deepmode');ST.l5path='deep';$$('.l5-path [data-path]',L).forEach(x=>x.setAttribute('aria-pressed',x.dataset.path=='deep'))}}}
 /* in a version-5 lesson: the core path shows only core steps; Go deeper shows only the steps not on the core path */
 const mode=()=>L.classList.contains('l5-core')?'core':L.classList.contains('l5-deepmode')?'deep':'all';
 const shown=()=>{const md=mode();return P.map((p,x)=>x).filter(x=>md=='all'||(md=='core')==(P[x].dataset.core!='0'))};
 const step=(from,d)=>{const V=shown();if(!V.length)return from;if(d>0){const n=V.find(x=>x>from);return n==null?V[V.length-1]:n}const b=V.filter(x=>x<from);return b.length?b[b.length-1]:V[0]};
 const go=(j,scroll)=>{const was=cur;cur=Math.max(0,Math.min(P.length-1,j));if(cur!=was&&shown().includes(was))(ST.lsdone=ST.lsdone||{})[k+':'+was]=1;const V=shown();if(!V.includes(cur))cur=step(cur,1)<cur||!V.some(x=>x>cur)?step(cur,-1):step(cur,1);ST.lstage[k]=cur;save();
  P.forEach((p,x)=>p.hidden=x!=cur);T.forEach((b,x)=>{b.classList.toggle('on',x==cur);b.classList.toggle('dn',!!(ST.lsdone||{})[k+':'+x]);if(x==cur)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
  const p=P[cur];$$('[data-lw]',p).forEach(e=>{e.dataset.w=e.dataset.lw;e.removeAttribute('data-lw')});mountAll(p);
  const pos=V.indexOf(cur),last=pos==V.length-1,nb=$('[data-ls="1"]',L);$('[data-ls="-1"]',L).disabled=pos<=0;
  const cnt=$('.l5-count',L);if(cnt){const h=$('.l5-h',p),mv=h&&h.querySelector('small');cnt.innerHTML=`<b>${mode()=='deep'?'Go deeper · step':'Step'} ${pos+1} of ${V.length}</b>${mv?` · ${mv.textContent}: ${h.lastChild.textContent}`:''}`}
  const end=$('.l5-end',L);if(end)end.hidden=!(mode()=='core'&&last);
  if(last){nb.textContent=nextHref?'Next lesson →':'Done';nb.dataset.href=nextHref||''}else{nb.textContent='Next: '+$('.ls-t b',T[V[pos+1]]).textContent+' →';delete nb.dataset.href}
  if(scroll)L.scrollIntoView({behavior:'smooth',block:'start'})};
 L.addEventListener('click',e=>{const t=e.target.closest('[data-st]');if(t&&t.tagName=='BUTTON'){go(+t.dataset.st,false);return}
  const pa=e.target.closest('[data-path]');if(pa){const md=pa.dataset.path=='deep'?'deep':'core';ST.l5path=md;save();L.classList.toggle('l5-core',md=='core');L.classList.toggle('l5-deepmode',md=='deep');$$('.l5-path [data-path]',L).forEach(x=>x.setAttribute('aria-pressed',x.dataset.path==md));
   const V=shown(),todo=V.find(x=>!(ST.lsdone||{})[k+':'+x]);go(V.includes(cur)?cur:(todo!=null?todo:V[0]),!!pa.closest('.l5-end'));return}
  const b=e.target.closest('[data-ls]');if(b){if(b.dataset.href){location.hash=b.dataset.href.slice(1);return}const V=shown();if(b.dataset.ls=='1'&&V.indexOf(cur)==V.length-1)return;go(step(cur,+b.dataset.ls),true);return}
  const h=e.target.closest('[data-hand]');if(h){ST.hands=ST.hands||{};ST.hands[k]=+h.dataset.hand?'done':'later';save();toast(+h.dataset.hand?'Well done! Now let’s see it in a picture.':'OK. Try it when you can.');go(step(cur,1),true)}});
 L.addEventListener('blddone',()=>{const hd=$('.ls-p:not([hidden]) .hand',L);if(hd)hd.scrollIntoView({behavior:'smooth',block:'start'});else go(step(cur,1),true)});
 go(cur,false)}
window.lessonBody=lessonBody;window.lessonMount=lessonMount;
/* the check: three fresh questions; two right = lesson done */
WG.lessonCheck=h=>{const k=h.dataset.c,LV=[1,2,2];let i=0,right=0,att=0,seed=0;const reseed=()=>{seed=(Math.floor(Date.now()/864e5)%997)*31+k.length+att*977};reseed();
 if(typeof GEN=='undefined'||!GEN[k]){h.innerHTML='';return}
 const show=()=>{const q=genQ(k,LV[i],seed+i*131),t0=Date.now();
  h.innerHTML=`<div class="lc">${i==0&&ST.seen[k]?`<p class="lc-in">You have finished this lesson. <button type="button" class="btn sm" data-x="chal">Try the IIT Foundation challenge</button></p>`:''}<p class="lc-h">Question ${i+1} of 3</p><div class="tq lc-q">${qBody(q)}<div class="mk-opts">${q.o.map((o,j)=>`<button type="button" class="mk-o" data-o="${j}"><span>${optL[j]}</span>${fm(o)}</button>`).join('')}</div><div class="lc-tk"></div><div class="lc-fb" aria-live="polite"></div></div></div>`;mountAll(h);
  const box=$('.lc-q',h);box.onclick=e=>{const b=e.target.closest('.mk-o');if(!b||b.disabled||box.dataset.done)return;const j=+b.dataset.o;
   if(j!=q.a&&typeof thinkOnButtons=='function'&&thinkOnButtons(box,q,j,$('.lc-tk',box)))return;
   box.dataset.done=1;const ok=j==q.a,helped=!!box.dataset.tk;if(ok&&!helped)right++;if(typeof clAns=='function')clAns('Lesson check',q,box.dataset.first!=null?+box.dataset.first:j,helped,(Date.now()-t0)/1000);
   $$('.mk-o',box).forEach(x=>{x.disabled=true;const t=+x.dataset.o;if(t==q.a)x.classList.add('good');if(t==j&&!ok)x.classList.add('bad')});
   $('.lc-fb',box).innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?(helped?'✓ Right, after thinking it through.':'✓ Right!'):'The right answer is marked.'}</div>${ok&&!helped&&i==1&&typeof whyBox=='function'?whyBox(k,q,j):''}<button type="button" class="btn" data-x="next">${i<2?'Next question':'See my result'}</button>`;
   $('[data-x=next]',box).onclick=()=>{i++;i<3?show():end()}}};
 const end=()=>{const pass=right>=2;if(typeof clEv=='function')clEv(k,pass?'Understood':'Not yet understood','Lesson check: right the first time',right+' of 3');if(pass){ST.seen[k]=1;award(15,'lsn-'+k);if(typeof shellSync=='function')shellSync();const a=$('.stp a.on');if(a)a.classList.add('dn')}
  h.innerHTML=`<div class="lc-end ${pass?'ok':''}">${say(pass?'rem':'care',pass?'Understood!':'Almost there',pass?`<p>You got <b>${right} of 3</b> right the first time. You have <b>understood</b> this lesson. ✓</p>${IDEA[k]?`<p class="lc-say"><b>Say it in your own words, then check:</b> ${IDEA[k].say}</p>`:''}<p>Solve 2 of the 3 IIT Foundation challenges to <b>master</b> it. ★</p>`:`<p>You got <b>${right} of 3</b> right the first time. Look at the rule once more, then try three new questions.</p>`)}
   <div class="rowb">${pass?`<button type="button" class="btn" data-x="chal">Try the IIT Foundation challenge</button>`:''}${pass?'':`<button type="button" class="btn" data-x="again">Try three new questions</button><button type="button" class="btn alt" data-x="rule">See the rule again</button>`}<a class="btn alt" href="#coach-${k}">More practice on this rule</a></div></div>`;
  h.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x=='again'){i=0;right=0;att++;reseed();show()}if(b.dataset.x=='rule')lsGoto(h,'understand')}};
 h.addEventListener('click',e=>{const b=e.target.closest('[data-x=chal]');if(b){e.stopPropagation();lsGoto(h,'challenge')}},true);
 show()};
/* IIT Foundation challenge: three different Level 3 questions (two or more steps each).
   Mastered = at least 2 of the 3 right the first time, so one lucky guess is not enough. */
function lessonChallenge(h,k,round){round=round||0;ST.chal=ST.chal||{};
 const base=(Math.floor(Date.now()/864e5)%991)*53+k.length*7+round*1499,qs=[],seen=new Set();
 for(let s=0;qs.length<3&&s<40;s++){const q=genQ(k,3,base+s*389),key=String(q.q).replace(/\d+(\.\d+)?/g,'#')+'|'+q.q;if(seen.has(q.q))continue;seen.add(q.q);qs.push(q)}
 let i=0,right=0;
 const show=()=>{const q=qs[i],t0=Date.now();
  h.innerHTML=`<div class="lc lc-ch"><p class="lc-h"><span class="lt lt-fdn">IIT Foundation challenge</span> <b>Question ${i+1} of ${qs.length}</b></p><p class="lc-sub">Get 2 of the 3 right the first time to master this lesson. Each one needs two or more steps. Use S·C·A·N·C: sketch, hunt the clues, aim, name the tool, check.</p>
   <div class="tq lc-q">${qBody(q)}<div class="mk-opts">${q.o.map((o,j)=>`<button type="button" class="mk-o" data-o="${j}"><span>${optL[j]}</span>${fm(o)}</button>`).join('')}</div><div class="lc-tk"></div><div class="lc-fb" aria-live="polite"></div></div></div>`;mountAll(h);
  const box=$('.lc-q',h);box.onclick=e=>{const b=e.target.closest('.mk-o');if(!b||b.disabled||box.dataset.done)return;const j=+b.dataset.o;
   if(j!=q.a&&typeof thinkOnButtons=='function'&&thinkOnButtons(box,q,j,$('.lc-tk',box)))return;
   box.dataset.done=1;const ok=j==q.a,helped=!!box.dataset.tk;if(ok&&!helped)right++;if(typeof clAns=='function')clAns('IIT challenge',q,box.dataset.first!=null?+box.dataset.first:j,helped,(Date.now()-t0)/1000);
   $$('.mk-o',box).forEach(x=>{x.disabled=true;const t=+x.dataset.o;if(t==q.a)x.classList.add('good');if(t==j&&!ok)x.classList.add('bad')});
   $('.lc-fb',box).innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?(helped?'✓ Right, after thinking it through.':'✓ Right!'):'Not this time. Here is the working, step by step.'}</div>${q.steps&&q.steps.length&&typeof solHTML=='function'?`<details ${ok?'':'open'}><summary>See the working</summary>${solHTML(q)}</details>`:''}
    <div class="rowb"><button type="button" class="btn" data-y="next">${i<qs.length-1?'Next challenge':'See my result'}</button></div>`;
   $('[data-y=next]',box).onclick=()=>{i++;i<qs.length?show():end()}}};
 const end=()=>{const pass=right>=2;if(typeof clEv=='function')clEv(k,pass?'Mastered':'Not yet mastered','IIT challenge: right the first time',right+' of '+qs.length);if(pass&&!ST.chal[k]){ST.chal[k]=1;award(20,'chal-'+k);save()}
  h.innerHTML=`<div class="lc-end ${pass?'ok':''}">${say(pass?'rem':'care',pass?'Mastered! ★':'Not yet',pass?`<p>You got <b>${right} of ${qs.length}</b> challenges right the first time. You have <b>mastered</b> this lesson at IIT Foundation level. ★</p>`:`<p>You got <b>${right} of ${qs.length}</b> right the first time. Mastery needs 2. Look at the working again, then try three new challenges.</p>`)}
   <div class="rowb"><button type="button" class="btn ${pass?'alt':''}" data-y="again">Try three new challenges</button><a class="btn alt" href="#coach-${k}">More practice on this rule</a></div></div>`;
  $('[data-y=again]',h).onclick=()=>lessonChallenge(h,k,round+1)};
 show()}
window.lessonChallenge=lessonChallenge;
/* jump to a stage of the lesson this element sits in */
function lsGoto(el,id){const L=el.closest('.ls');if(!L)return;const p=$(`.ls-p[data-id="${id}"]`,L);if(!p)return;const t=$(`.ls-tabs button[data-st="${p.dataset.st}"]`,L);if(t){t.click();L.scrollIntoView({behavior:'smooth',block:'start'})}}
window.lsGoto=lsGoto;
/* stage 7: the IIT Foundation challenge, open once the Apply check is passed */
WG.lessonChal=h=>{const k=h.dataset.c;if(typeof GEN=='undefined'||!GEN[k]){h.innerHTML='';return}
 if(!ST.seen[k]){h.innerHTML=`<div class="lc-lock">${say('care','First, the three questions','<p>The challenge opens when you get 2 of the 3 questions in <b>Apply</b> right. That shows you have understood the rule; the challenge then tests whether you can use it in problems you have never seen.</p>')}<div class="rowb"><button type="button" class="btn" data-x="apply">Go to the three questions</button></div></div>`;
  $('[data-x=apply]',h).onclick=()=>lsGoto(h,'apply');return}
 h.innerHTML=`<div class="lc-start">${ST.chal&&ST.chal[k]?'<p class="lc-in">★ You have already mastered this lesson. Try three new challenges to keep it strong.</p>':''}<button type="button" class="btn" data-x="go">Start the challenge</button></div>`;
 $('[data-x=go]',h).onclick=()=>lessonChallenge(h,k)};
/* stage 8: reflect — own words, how sure, what is still unclear (saved on this device) */
WG.lessonReflect=h=>{const k=h.dataset.c,n=+k[1],i=+k.slice(3)-1;ST.refl=ST.refl||{};const R=ST.refl[k]=ST.refl[k]||{};
 const I=(typeof IDEA!='undefined'&&IDEA[k])||null,LY=(typeof LAY!='undefined'&&LAY[k])||{},model=(I&&I.say)||LY.say||'';
 const und=!!ST.seen[k],mas=!!(ST.chal&&ST.chal[k]);
 const SURE=[['yes','I can explain it to a friend'],['mostly','I mostly get it'],['no','I am still confused']];
 h.innerHTML=`<div class="rf">
  <p class="rf-st"><span class="${und?'on':''}">${und?'✓':'○'} Understood</span><span class="${mas?'on':''}">${mas?'★':'☆'} Mastered</span></p>
  <label class="rf-q"><b>1. Say the rule in your own words.</b><textarea rows="3" data-r="say" placeholder="Write it the way you would tell a friend…"></textarea></label>
  <div class="rowb"><button type="button" class="btn sm alt" data-x="cmp">Compare with the book’s words</button></div><div class="rf-model" hidden><b>The book’s words:</b> ${model}</div>
  <fieldset class="rf-q"><legend><b>2. How sure are you?</b></legend><div class="rowb">${SURE.map(([v,t])=>`<button type="button" class="btn sm alt rf-sure" data-s="${v}" aria-pressed="${R.sure==v}">${t}</button>`).join('')}</div></fieldset>
  <label class="rf-q"><b>3. What is still not clear? <small>(optional)</small></b><textarea rows="2" data-r="gap" placeholder="For example: I don’t see why the angle is halved…"></textarea></label>
  <div class="rf-help" hidden><p><b>Let’s fix it.</b> Pick one:</p><div class="rowb"><button type="button" class="btn sm" data-x="und">See the rule and why again</button><a class="btn sm alt" href="#coach-${k}">Practise this rule step by step</a><a class="btn sm alt" href="#asha">Ask Asha Ma’am</a></div></div>
  <p class="rf-save" aria-live="polite"></p></div>`;
 const ta=$$('textarea',h);ta.forEach(t=>{t.value=R[t.dataset.r]||'';t.oninput=()=>{R[t.dataset.r]=t.value.slice(0,600);save();help()}});
 const help=()=>{$('.rf-help',h).hidden=!(R.sure=='no'||R.sure=='mostly'||(R.gap||'').trim())};help();
 h.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.x=='cmp'){$('.rf-model',h).hidden=false;b.remove()}
  if(b.dataset.x=='und')lsGoto(h,'understand');
  if(b.dataset.s){R.sure=b.dataset.s;save();$$('.rf-sure',h).forEach(x=>x.setAttribute('aria-pressed',x.dataset.s==R.sure));help();
   if(!R.xp){R.xp=1;award(5,'refl-'+k)}$('.rf-save',h).textContent=R.sure=='yes'?'Saved. Great — try explaining it to someone at home today.':'Saved. That is honest, and honesty is how you learn.'}}};

/* ---------- say why: one optional line after a right answer ----------
   Getting it right is not the same as knowing why. After the second
   question the child may write one line; Asha Ma'am checks the reason,
   not the answer. Folded away, so it never gets in the way. */
function whyBox(k,q,j){const LY=(typeof LAY!='undefined'&&LAY[k])||{};
 return`<details class="why1"><summary>Can you say <b>why</b> it is right? <small>(one line, optional)</small></summary>
  <label class="why1-l" for="why-${k}">Because…</label><textarea id="why-${k}" rows="2" maxlength="300" placeholder="Because the rule says…"></textarea>
  <div class="rowb"><button type="button" class="btn sm" data-why="1">Check my reason</button></div><div class="why1-o" aria-live="polite"></div></details>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-why]');if(!b)return;const d=b.closest('.why1'),ta=d.querySelector('textarea'),out=d.querySelector('.why1-o'),t=ta.value.trim();
 if(t.length<6){out.innerHTML='<p class="why1-e">Write a few words first: why is it right?</p>';ta.focus();return}
 const L=d.closest('[data-c]'),k=L&&L.dataset.c,LY=(typeof LAY!='undefined'&&LAY[k])||{},qb=d.closest('.lc-q'),qt=qb?qb.querySelector('.tq, .lc-q')&&qb.innerText.split('\n').slice(0,6).join(' '):'',ans=qb&&qb.querySelector('.mk-o.good')?qb.querySelector('.mk-o.good').innerText.replace(/^[A-D]\s*/,''):'';
 ST.why=ST.why||{};ST.why[k]=(ST.why[k]||0)+1;save();
 if(typeof aiOn=='function'&&aiOn()&&typeof aiRun=='function'){b.disabled=true;
  aiRun(out,`${typeof RULES!='undefined'?RULES:''}\n\nA Grade 7 child answered a question correctly and then wrote WHY it is right. Check the REASON, not the answer.\nReply in at most 3 short sentences, warm and plain: say whether the reason is right; if it is partly right, name the one missing idea; never just repeat the answer. If the reason is only a calculation, ask which rule makes that calculation true.\n\nLESSON RULE: ${LY.say||''}\nQUESTION: ${qt}\nRIGHT ANSWER: ${ans}\nCHILD'S REASON: ${t}`,{cache:false}).finally(()=>b.disabled=false)}
 else out.innerHTML=`<p class="why1-r"><b>Compare with the rule:</b> ${LY.say||'Look back at the Understand stage.'}</p><p class="why1-r small">Does your reason use this rule? If not, what is missing?</p>`});
