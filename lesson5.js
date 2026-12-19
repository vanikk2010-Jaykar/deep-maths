'use strict';
/* =====================================================================
   The Circles lesson, redesigned (v5).
   Nothing is removed. Every lesson keeps all its content; it is shown as
   four moves, one small step at a time:
     Wonder  where we meet it, and the big question
     Try     find it yourself: puzzle, hands, drag and notice
     Why     the idea, why it is true, and the wrong ideas to watch out for
     Use     how do I know it is this rule? the hidden figure, questions,
             say it in your own words, then an optional challenge
   Each lesson answers one big question, written in a child's words.
   ===================================================================== */

/* the big question each Circles lesson answers */
const BIGQ={
 m1c1:'What exactly makes a shape a circle?',
 m1c2:'If you know the radius, how do you get the diameter, and the other way round?',
 m1c3:'How can you tell, without looking, whether a point is inside, on or outside a circle?',
 m1c4:'What is the difference between circles with the same centre and circles of the same size?',
 m2c1:'Which is the longest line you can draw inside a circle, and why?',
 m2c2:'When someone says “arc AB”, how do you know which arc they mean?',
 m2c3:'A pizza slice and a watermelon edge: what is the difference?',
 m2c4:'How many times can a straight line meet a circle?',
 m3c1:'Why is the distance round every circle “a bit more than 3 diameters”?',
 m3c2:'How do you find the length round a circle from its radius, or the radius from that length?',
 m3c3:'What is the border of a half or a quarter circle made of?',
 m3c4:'When a wheel turns once, how far does it move forward?',
 m3c5:'How much space is inside a circle, and why is it πr²?',
 m3c6:'How do you find the area of a ring or a shaded part?',
 m4c1:'If two chords are equal, what else must be equal?',
 m4c2:'Why does a line from the centre, at 90° to a chord, cut it exactly in half?',
 m4c3:'How can you find the centre of a broken plate?',
 m4c4:'Why are equal chords the same distance from the centre?',
 m4c5:'Where is the hidden right triangle in a chord problem?',
 m4c6:'When two chords cross, what stays the same?',
 m4c7:'Where does the shared chord of two circles get cut in half?',
 m5c1:'Why is the angle at the centre always twice the angle on the circle?',
 m5c2:'Why do all angles standing on the same arc look the same size?',
 m5c3:'Why is the angle in a semicircle always 90°?',
 m5c4:'What changes when the point is on the small arc?',
 m5c5:'Where is the hidden isosceles triangle in a circle?',
 m6c1:'Why do opposite angles of a quadrilateral in a circle add up to 180°?',
 m6c2:'Why is the outside angle equal to the opposite inside angle?',
 m6c3:'Which four-sided shapes can fit exactly in a circle?',
 m6c4:'How can you tell whether a circle passes through four given points?',
 m7c1:'Why does a tangent always meet the radius at 90°?',
 m7c2:'How long is a tangent from a point outside the circle?',
 m7c3:'Why are the two tangents from one point always equal?',
 m7c4:'For a shape drawn round a circle, why do opposite sides add up to the same?',
 m7c5:'Which angle does the tangent–chord angle equal, and why?',
 m7c6:'How are a tangent and a secant from the same point linked?',
 m7c7:'How can you tell that a line is a tangent?',
 m7c8:'How many tangents can be parallel to one line?',
 m7c9:'When two circles touch, how far apart are their centres?',
 m7c10:'How many common tangents can two circles have?',
 m7c11:'How is the circle inside a triangle linked to the triangle’s area?'};

/* "How do I know?" for the nine basic lessons that had no card yet:
   where you use the idea in questions, the words that point to it,
   and the look-alike to be careful of. g:'id' keeps them off the
   "Which formula do I need?" page, which is about formulas. */
Object.assign(WHEN,{
 m1c1:{t:'Every point is r from the centre',g:'id',see:'Any round shape in a question: a wheel, a ring, a clock, a plate.',find:'That a point is on the circle (its distance from O is exactly r).<br>That two lengths from the centre are equal: both are radii.',words:'circle, centre, “a point on the circle”, “O is the centre”',care:'The circle is only the round line. The space inside is the region (a disc).'},
 m1c2:{t:'d = 2r and r = d ÷ 2',g:'id',see:'A length given “across” the circle, or from the middle to the edge.',find:'The radius from the diameter, or the diameter from the radius.<br>Equal lengths: every radius of one circle is the same.',words:'radius, diameter, “across”, “through the centre”, “from the centre to the rim”, “wide”',care:'“56 cm across” or “wide” is the diameter. Halve it before using r.<br>Most formulas need r, not d.'},
 m1c3:{t:'Compare OP with r',g:'id',see:'A point and a circle, and a question about where the point is.',find:'Whether P is inside (OP < r), on (OP = r) or outside (OP > r).',words:'“lies inside”, “lies on”, “lies outside”, “distance from the centre”',care:'Never decide from how the picture looks. Compare the numbers.'},
 m1c4:{t:'Same centre or same size?',g:'id',see:'Two or more circles in one question: rings, a path round a park, two equal wheels.',find:'Which circles share a centre (concentric) and which share a radius (congruent).',words:'concentric, congruent, “same centre”, “equal circles”, ring, path',care:'Concentric circles have different sizes. Congruent circles can be anywhere.'},
 m2c1:{t:'The diameter is the longest chord',g:'id',see:'A line joining two points of a circle, or a question about the longest such line.',find:'That a chord through O is a diameter, so it is 2r long.<br>That no chord can be longer than 2r.',words:'chord, “joins two points on the circle”, “longest chord”, “passes through the centre”',care:'A radius is not a chord: one end is at the centre.<br>A chord near the middle is still not a diameter unless it passes through O.'},
 m2c2:{t:'Minor, major or semicircle?',g:'id',see:'Part of the curve between two points, or an angle “standing on” an arc.',find:'Which arc a question means: minor (less than half), major (more than half) or a semicircle (exactly half).',words:'arc, “minor arc”, “major arc”, semicircle, “arc AB”, “arc APB”',care:'Arc AB usually means the minor arc. If the question names three letters (arc APB), it is the arc through P.'},
 m2c3:{t:'Sector or segment?',g:'id',see:'A shaded part of a circle that is cut off by lines.',find:'Whether the part is a sector (two radii and an arc) or a segment (a chord and an arc).',words:'sector, segment, “slice”, “cut off by a chord”, “shaded region”',care:'A sector always touches the centre. A segment never needs the centre.'},
 m2c4:{t:'0, 1 or 2 meeting points',g:'id',see:'A straight line and a circle in the same figure.',find:'Whether the line is a secant (2 points), a tangent (1 point) or does not meet the circle (0 points).',words:'tangent, secant, “touches”, “cuts the circle”, “meets at one point”',care:'A line can never meet a circle at 3 points.<br>“Touches” means tangent: exactly one point.'},
 m3c1:{t:'C ÷ d = π (about 3.14 or 22/7)',g:'id',see:'A question about the length round a circle, or about π itself.',find:'That the length round is about 3.14 times the diameter.<br>Which value of π to use: 22/7 unless the question says 3.14.',words:'circumference, π, pi, “22/7”, “3.14”, “distance round”',care:'π is not exactly 22/7 or 3.14. They are close values that make the sums easier.'}});

/* steps of the new lesson; each belongs to one of the four moves */
const L5M=[['wonder','Wonder','Where we meet it'],['try','Try','Find it yourself'],['why','Why','Why it is true'],['use','Use','How do I know?']];
const L5S={feel:['wonder','Feel it first','Play with it before you read anything. The rule will come to you.'],
 connect:['wonder','Where we meet it','Look at the picture. Then think about the big question.'],
 explore:['try','Try it first','Try it before you know the rule. A guess is fine.'],
 hands:['try','With your hands','Do this with your hands. Then go on.'],
 discover:['try','Find the pattern','Drag the figure. What changes? What stays the same?'],
 understand:['why','The idea','Here is the idea, with its name.'],
 label:['why','Label it','Drag each word onto the right part of the figure.'],
 rules:['why','The rule, step by step','How to use it, then one worked example.'],
 movie:['why','Watch why','Watch why it is true.'],
 proof:['why','Why it is true','Follow the reason, one step at a time.'],
 mistakes:['why','Watch out','Many children believe these. Are they right?'],
 traps:['why','Where it stops working','A rule is only useful if you know where it fails.'],
 when:['use','How do I know?','How do you know this is the rule to use?'],
 draw:['use','Draw it yourself','Read the question. Picture it, then draw it and put the numbers on it.'],
 given:['use','Put the numbers on it','Drag each number in the question onto the right part of the figure, and mark what you must find.'],
 hidden:['use','Spot the hidden figure','The rule is often hiding. Find it.'],
 make:['use','Make the hidden figure','No pattern in sight? Draw one line and make it appear.'],
 think:['use','Explain your reason','Answer with a reason, not a number.'],
 book:['use','In a book question','Find it in a real textbook question.'],
 apply:['use','Three questions','Get two right and you have understood it.'],
 reflect:['use','Say it your way','Say the rule in your own words.'],
 challenge:['use','Challenge','Optional: three IIT Foundation questions.']};

/* the core path: about nine steps every child does (a lesson shows the
   label step or the given step, never both). The rest are "go deeper". */
const L5CORE=['feel','connect','discover','understand','label','given','rules','proof','mistakes','when','apply'];

/* the new shape is on for the chapters listed here */
const L5_ON=()=>typeof TPK=='undefined'||['circles','sav7'].includes(TPK.cur);

function lessonBody5(n,i){const k='m'+n+'c'+(i+1),D=(typeof DL!='undefined'&&DL[k])||null,SP=k=='m5c1'&&typeof DEEP!='undefined'&&DEEP.m5c1&&!DEEP.m5c1.generic,
  LY=(typeof LAY!='undefined'&&LAY[k])||{},H=HANDS[k],m=MODS[n-1],ck=CHKAT[n][i],BK=typeof BUILD!='undefined'&&BUILD[k],ttl=CM[n]&&CM[n][i]||['',''];
 const lw=(w,x)=>`<div data-lw="${w}" data-c="${k}" ${x||''}></div>`;
 const lab=H&&H.lab&&typeof LABS!='undefined'&&LABS.find(x=>x.id==H.lab);
 const hk=typeof hookCard=='function'?hookCard(k):'';
 const goals=SP?null:D&&D.chk;
 const mis=(typeof MISC!='undefined'?MISC:[]).filter(x=>(x.c||[]).includes(k));
 const st={
  feel:typeof m3dFor=='function'?m3dFor(k):'',
  connect:hk||'',
  explore:BK?lw('build',`data-k="${k}"`):SP?lw('dkPuzzle'):D?lw('dlPuzzle'):'',
  hands:H?`<div class="hand"><p class="hand-need"><b>You need:</b> ${H.need}</p><ol class="hand-do">${H.do.map(x=>`<li>${x}</li>`).join('')}</ol>
    <p class="hand-ask"><b>Look:</b> ${H.ask}</p>
    ${lab?`<a class="wcd-link" href="#m${n}-wcd"><span class="wcd-badge">We can do!</span><span><b>${lab.title}</b>: the full classroom version (${lab.no})</span></a>`:''}
    <div class="rowb hand-b"><button type="button" class="btn" data-hand="1">I did it</button><button type="button" class="btn alt" data-hand="0">I’ll try it later</button></div></div>`:'',
  discover:`<div class="disc">${(SP?(DEEP.m5c1.secs[1][3]||''):(D&&D.notice&&D.notice.task))?`<p class="l5-task">${SP?DEEP.m5c1.secs[1][3]:D.notice.task}</p>`:''}${SP?lw('dkNotice'):D?lw('dlNotice'):VIZ[n]&&VIZ[n][i]?`<div class="card trycard">${lw(VIZ[n][i])}</div>`:''}
   <div class="wcs" hidden aria-live="polite"></div></div>
   <div class="gp"><b>A guess, not yet a proof</b><p>You checked many figures and the pattern held every time. That makes it a good guess. Mathematicians call it a <i>conjecture</i>. A new figure could still break it, so next you will see <b>why</b> it is true for every figure.</p></div>`,
  understand:`${typeof ideaBox=='function'&&IDEA[k]?ideaBox(k):`<div class="simple1"><div class="s1-k">In one sentence</div><div class="s1-t">${LY.say||''}</div></div>`}
    ${typeof picCard=='function'?picCard(k):''}`,
  rules:SP?lw('dkRules'):D?lw('dlRules'):'',
  label:typeof LBL!='undefined'&&LBL[k]&&LBL[k].mode!='num'?lw('labelIt'):'',
  draw:typeof DRAW!='undefined'&&DRAW[k]?lw('drawIt'):'',
  given:typeof LBL!='undefined'&&LBL[k]&&LBL[k].mode=='num'?lw('labelIt'):'',
  movie:`<div class="stagehost">${lw('movie',`data-mv="${k}"`)}</div>`,
  proof:`<p class="l5-task">This is the proof. Examples made you believe it; this shows it must be true for <b>every</b> figure.</p>${SP?lw('dkWhy'):D?lw('dlWhy'):''}${typeof relBox=='function'?relBox(k):''}`,
  mistakes:mis.length?lw('lessonMis'):'',
  traps:`${SP?`<div class="dk-trap"><h4>Trap 1: the corner is on the wrong arc</h4>${lw('dkTrap1')}</div><div class="dk-trap"><h4>Trap 2: it is the wrong angle</h4>${lw('dkTrap2')}</div><div class="dk-trap rare"><h4>The centre is outside the triangle</h4>${lw('dkCase4')}</div>`:D&&D.traps?lw('dlTraps'):''}
    ${typeof whatIf=='function'?whatIf(k):''}`,
  think:`${SP?lw('dkThink'):D&&D.think?lw('dlThink'):''}${ck?`<h3 class="sec">Pause and think</h3><div data-chk="${ck}"></div>`:''}`,
  make:SP?lw('dkMake'):D&&D.make?lw('dlMake'):'',
  when:`${typeof whenCard=='function'?whenCard(k):''}${LY.spot?`<div class="spotbox"><b>How to spot it:</b> ${LY.spot}</div>`:''}`,
  hidden:SP?lw('dkDisguise'):D&&D.dis?lw('dlDisguise'):'',
  book:LY.q&&typeof qByRef=='function'&&(qByRef(LY.q)||{}).fig?lw('seeInQ',`data-k="${k}"`):'',
  apply:lw('lessonCheck'),
  reflect:`${lw('lessonReflect')}
    ${SP?`<h3 class="sec">You have understood it when you can…</h3>${lw('dkCheck')}`:''}
    <details class="ls-more"><summary>More on this lesson <small>(optional)</small></summary>
     <h3 class="sec">In words: the plain English, then the maths</h3>${m.unpack[i]}
     ${D&&D.fam?`<h3 class="sec">How it connects to other rules</h3>${lw('dlFam')}`:''}
    </details>${typeof tcBlock=='function'?tcBlock(n,i):''}`,
  challenge:`<p class="l5-task">Three questions you have not seen before, each needing two or more steps. Get two right the first time and you have <b>mastered</b> this lesson.</p>${lw('lessonChal')}`};
 const ids=Object.keys(L5S).filter(s=>st[s]&&st[s].replace(/<[^>]*>|\s/g,'').length+(/data-lw|data-chk/.test(st[s])?1:0)>0);
 /* the core path: what every child does. The other steps are "go deeper". */
 const core=new Set(L5CORE.filter(s=>ids.includes(s)));
 if(!core.has('proof')&&ids.includes('movie'))core.add('movie');
 if(!core.has('mistakes')&&ids.includes('traps'))core.add('traps');
 /* drawing the question is a core skill: where a lesson has Draw it, it replaces Put the numbers on it */
 if(ids.includes('draw')){core.add('draw');core.delete('given')}
 const deep=(typeof ST!='undefined'&&ST.l5path=='deep'),more=ids.filter(s=>!core.has(s));
 const bq=BIGQ[k]||'';
 return`<div class="ls ls5 ${deep?'l5-deepmode':'l5-core'}" data-key="${k}">
  <div class="l5-head">${bq?`<p class="l5-bq"><span>The big question</span>${bq}</p>`:''}
   <div class="l5-path" role="group" aria-label="How much of this lesson to show"><button type="button" data-path="core" aria-pressed="${!deep}">Core path <small>${core.size} steps</small></button>${more.length?`<button type="button" data-path="deep" aria-pressed="${deep}">Go deeper <small>${more.length} more step${more.length>1?'s':''}</small></button>`:''}</div>
   ${goals&&goals.length?`<details class="l5-goal"><summary>You have got it when you can…</summary><ul>${goals.map(g=>`<li>${g}</li>`).join('')}</ul></details>`:''}</div>
  <p class="l5-count" aria-live="polite"></p>
  <nav class="ls-tabs l5-nav" aria-label="Steps of this lesson">${L5M.map(([mv,mt,md])=>{const sts=ids.filter(s=>L5S[s][0]==mv);if(!sts.length)return'';
   return`<div class="l5-m" data-m="${mv}"><span class="l5-mt"><b>${mt}</b><small>${md}</small></span><span class="l5-dots">${sts.map(s=>{const j=ids.indexOf(s);return`<button type="button" data-st="${j}" data-core="${core.has(s)?1:0}" aria-label="${mt}: ${L5S[s][1]}"><span class="ls-t"><b>${L5S[s][1]}</b></span></button>`}).join('')}</span></div>`}).join('')}</nav>
  ${ids.map((s,j)=>{const [mv,t,ins]=L5S[s],mt=L5M.find(x=>x[0]==mv)[1];return`<section class="ls-p" data-st="${j}" data-id="${s}" data-m="${mv}" data-core="${core.has(s)?1:0}" hidden><h2 class="ls-h l5-h"><small>${mt}</small>${t}</h2><p class="l5-ins">${ins}</p>${st[s]}</section>`}).join('')}
  ${more.length?`<div class="l5-end" hidden><p class="l5-end-h"><span aria-hidden="true">✓</span> You have finished the core path.</p><p>Want to go deeper? ${more.length} more step${more.length>1?'s':''}, none of them repeated:</p><ul class="l5-end-l">${more.map(s=>`<li>${L5S[s][1]}</li>`).join('')}</ul><button type="button" class="btn alt" data-path="deep">Go deeper →</button></div>`:''}
  <div class="ls-nav"><button type="button" class="btn alt" data-ls="-1">← Back</button><button type="button" class="btn" data-ls="1">Next</button></div></div>`}

/* ---------- Watch out: this lesson's common wrong ideas ----------
   The child judges first ("Is this true?"), then sees why it feels right,
   what is true, a quick check and the fix. Saying "true" to a wrong idea
   is remembered, so Asha Ma'am and Coach can come back to it. */
WG.lessonMis=h=>{const k=h.dataset.c,L=(typeof MISC!='undefined'?MISC:[]).filter(x=>(x.c||[]).includes(k));if(!L.length){h.innerHTML='';return}
 ST.misl=ST.misl||{};
 h.innerHTML=`<div class="l5-mis">${L.map((m,j)=>{const said=ST.misl[m.id];return`<div class="l5-mc" data-id="${m.id}">
   <p class="l5-mt2"><span class="l5-mi">${j+1}</span>Someone says: <q>${(t=>/^["“][^"“”]*["”]$/.test(t)?t.slice(1,-1):t.replace(/"([^"]*)"/g,'“$1”'))(m.think.trim())}</q></p>
   <div class="rowb l5-mb" role="group" aria-label="Is this true?"><span>Is this true?</span><button type="button" class="btn sm alt" data-v="t" aria-pressed="${said=='t'}">True</button><button type="button" class="btn sm alt" data-v="f" aria-pressed="${said=='f'}">Not true</button></div>
   <div class="l5-mr" ${said?'':'hidden'}>${misBody(m,said)}</div></div>`}).join('')}</div>`;
 h.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const c=b.closest('.l5-mc'),id=c.dataset.id,m=L.find(x=>x.id==id),v=b.dataset.v;
  if(ST.misl[id]!=v&&typeof clEv=='function')clEv(k,v=='t'?'Agreed with a wrong idea':'Said a wrong idea is not true',m.title);ST.misl[id]=v;save();$$('[data-v]',c).forEach(x=>x.setAttribute('aria-pressed',x===b));const r=$('.l5-mr',c);r.innerHTML=misBody(m,v);r.hidden=false;
  if(v=='t'&&typeof memAdd=='function')memAdd({type:'misconception',c:k,code:id,text:'In the lesson, agreed with: '+m.title,st:'suspected',src:'lesson'})}};
function misBody(m,v){return`<p class="fb ${v=='f'?'ok':'no'}">${v=='f'?'Right: it is <b>not</b> true.':v=='t'?'It feels true, but it is <b>not</b>. Many children think so.':''}</p>
  <dl class="l5-md"><dt>Why it feels right</dt><dd>${m.feels}</dd><dt>What is true</dt><dd>${m.truth}</dd><dt>Check yourself</dt><dd>${m.check}</dd></dl>
  ${typeof figsFor=='function'?figsFor(m.id):''}<details class="l5-fix"><summary>How to fix it for good</summary><p>${m.fix}</p></details>`}
window.lessonBody5=lessonBody5;window.L5_ON=L5_ON;
