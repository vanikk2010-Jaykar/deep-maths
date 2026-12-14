/* How the parts are related: what each formula or property needs, and what happens
   to one part when another changes. Each relation: predict first, then move the slider. */
const RELS={
 pos:{t:'Inside, on or outside?',needs:'the distance OP and the radius r',rel:'Compare OP with r.',
  x:['OP',0,10,0.5,3,' cm'],out:v=>[['OP',v+' cm'],['r','5 cm'],['P is',v<5?'inside':v==5?'on the circle':'outside']],
  ift:'OP less than r → inside<br>OP equal to r → on the circle<br>OP more than r → outside',
  q:['The radius is 5 cm and P is 5 cm from the centre. Where is P?',['Inside','On the circle','Outside'],1,'OP = r, so P is exactly on the circle.'],
  f:v=>({w:300,c:[[110,95,60]],p:{O:[110,95],P:[110+v*12,95]},s:'OP',dots:'P'})},
 diam:{t:'Radius and diameter',needs:'the radius r',rel:'d = 2r',
  x:['r',1,6,0.5,3,' cm'],out:v=>[['r',v+' cm'],['d = 2r',2*v+' cm']],
  ift:'The diameter is always double the radius. Double r → double d. Halve r → halve d.',
  q:['The radius doubles. What happens to the diameter?',['It stays the same','It doubles','It becomes 4 times as big','It halves'],1,'d = 2r, so whatever happens to r happens to d.'],
  f:v=>({c:[[120,95,v*13]],p:{O:[120,95],A:'0@180',B:'0@0',C:'0@70'},s:'AB OC'})},
 circ:{t:'Circumference and radius',needs:'the radius r and π',rel:'C = 2πr (or C = πd)',
  x:['r',1,7,1,3,' cm'],out:v=>[['r',v+' cm'],['C = 2πr',fx(2*22/7*v)+' cm'],['C ÷ d',fx(2*22/7*v/(2*v))+' = π']],
  ift:'The circumference depends only on the radius. Double r → double C. Triple r → triple C. C ÷ d never changes: it is always π.',
  q:['The radius is tripled. What happens to the circumference?',['It stays the same','It triples','It becomes 6 times as big','It becomes 9 times as big'],1,'C = 2πr: 2 and π never change, so C grows exactly as r grows.'],
  f:v=>({c:[[120,95,v*11]],p:{O:[120,95],A:'0@20'},s:'OA'})},
 area:{t:'Area and radius',needs:'the radius r and π',rel:'A = πr²',
  x:['r',1,6,1,2,' cm'],out:v=>[['r',v+' cm'],['A = πr²',fx(22/7*v*v)+' cm²'],['Area compared with r = 1',v*v+' times']],
  ift:'Area depends on r × r. Double r → area becomes 4 times. Triple r → 9 times. Area grows much faster than the radius.',
  q:['The radius doubles. What happens to the area?',['It doubles','It becomes 4 times as big','It becomes 8 times as big','It stays the same'],1,'A = π × r × r. Doubling r doubles BOTH r’s: 2 × 2 = 4.'],
  f:v=>({c:[[120,95,v*13]],p:{O:[120,95],A:'0@0',B:'0@359.9'},s:'OA',hide:'B',sec:[[0,'A','B']]})},
 arc:{t:'Arc, sector and angle',needs:'the angle at the centre θ and the radius r',rel:'arc = θ/360 × 2πr<br>sector = θ/360 × πr²',
  x:['θ',30,360,30,90,'°'],out:v=>[['θ',v+'°'],['Arc length (r = 7 cm)',fx(v/360*44)+' cm'],['Sector area',fx(v/360*154)+' cm²']],
  ift:'Arc length and sector area grow with the angle. Double θ → double the arc and double the sector.',
  q:['The angle at the centre doubles. What happens to the arc length?',['It stays the same','It doubles','It becomes 4 times as big','It halves'],1,'The arc is θ/360 of the whole circumference, so it grows exactly as θ grows.'],
  f:v=>({c:[[120,95,70]],p:{O:[120,95],A:'0@0',B:'0@'+(v>=360?359.9:v)},s:'OA OB',sec:[[0,'A','B']]})},
 chord:{t:'Chord length and distance from the centre',needs:'the radius r and the distance d of the chord from the centre',rel:'half chord² = r² − d²',
  x:['d',0,4.5,0.5,3,' cm'],out:v=>[['d',v+' cm'],['r','5 cm'],['Chord length',fx(2*Math.sqrt(25-v*v))+' cm']],
  ift:'The closer the chord is to the centre, the longer it is. At d = 0 it is the diameter, the longest chord. Equal distances → equal chords.',
  q:['A chord moves closer to the centre. What happens to its length?',['It gets longer','It gets shorter','It stays the same'],0,'Half the chord² = r² − d². A smaller d leaves more for the chord.'],
  f:v=>{const t=Math.asin(v/5)*180/Math.PI;return{c:[[120,95,70]],p:{O:[120,95],A:'0@'+(180+t),B:'0@'+(-t),M:{f:['O','AB']}},s:'AB',d:'OM',ra:v>0?'OMB':''}}},
 tangent:{t:'Tangent length and distance',needs:'the distance OP and the radius r',rel:'PT² = OP² − r²<br>PA = PB',
  x:['OP',3.5,8,0.5,5,' cm'],out:v=>[['OP',v+' cm'],['r','3 cm'],['PA = PB',fx(Math.sqrt(v*v-9))+' cm']],
  ift:'The farther P is from the circle, the longer the tangents. The two tangents from P are always equal.',
  q:['P moves farther away from the circle. What happens to the two tangents?',['They get shorter','They get longer and stay equal','They get longer, but one more than the other'],1,'PT² = OP² − r²: a bigger OP gives a bigger PT, and the same for both tangents.'],
  f:v=>({w:300,c:[[80,95,45]],p:{O:[80,95],P:[80+v*25,95],A:{t:['P',0,1]},B:{t:['P',0,-1]}},s:'PA PB OA OB',d:'OP',ra:'OAP OBP'})},
 centre:{t:'Angle at the centre and angle on the circle',needs:'the angle at the centre ∠AOB',rel:'∠APB = ½ ∠AOB',
  x:['∠AOB',20,160,10,100,'°'],out:v=>[['∠AOB',v+'°'],['∠APB',v/2+'°']],
  ift:'The angle on the circle is always half the angle at the centre. When ∠AOB grows by 20°, ∠APB grows by 10°.',
  q:['∠AOB grows by 20°. What happens to ∠APB?',['It grows by 20°','It grows by 10°','It grows by 40°','It does not change'],1,'∠APB is always half of ∠AOB, so it grows by half as much.'],
  f:v=>({c:[[120,95,70]],p:{O:[120,95],A:'0@'+(270-v/2),B:'0@'+(270+v/2),P:'0@90'},s:'OA OB PA PB',a:[['AOB',v+'°'],['APB',v/2+'°']]})},
 semi:{t:'Angle in a semicircle',needs:'a diameter AB',rel:'∠APB = 90°, wherever P is',
  x:['P',20,160,10,60,'° round the circle'],out:v=>[['∠APB','90°']],
  ift:'Some relations say what stays the same. However P moves, ∠APB stays 90°.',
  q:['P moves along the circle. What happens to ∠APB?',['It gets bigger','It gets smaller','It stays 90°'],2,'AB is a diameter, so the angle at the centre is 180° and ∠APB is half of it: 90°.'],
  f:v=>({c:[[120,95,70]],p:{O:[120,95],A:'0@180',B:'0@0',P:'0@'+v},s:'AB PA PB',ra:'APB'})},
 cyclic:{t:'Opposite angles of a cyclic quadrilateral',needs:'one angle, ∠A',rel:'∠A + ∠C = 180°',
  x:['∠A',50,130,5,70,'°'],out:v=>[['∠A',v+'°'],['∠C = 180° − ∠A',180-v+'°']],
  ift:'When ∠A goes up, ∠C goes down by exactly the same amount. Their sum never changes.',
  q:['∠A goes up by 15°. What happens to ∠C?',['It goes up by 15°','It goes down by 15°','It does not change'],1,'∠A + ∠C is always 180°, so one can only grow if the other shrinks.'],
  f:v=>({c:[[120,95,70]],p:{A:'0@90',B:'0@'+(270-v),C:'0@270',D:'0@'+(270+v)},s:'ABCDA',a:[['DAB',v+'°'],['BCD',180-v+'°']]})},
 wheel:{t:'Turns of a wheel and distance',needs:'the circumference of the wheel and the number of turns',rel:'distance = turns × C',
  x:['Turns',1,10,1,2,''],out:v=>[['Wheel diameter','70 cm'],['C = πd','220 cm'],['Distance',v*220+' cm = '+fx(v*2.2)+' m']],
  ift:'Twice as many turns → twice the distance. A bigger wheel goes farther in each turn.',
  q:['The wheel makes twice as many turns. What happens to the distance?',['It doubles','It stays the same','It becomes 4 times as big'],0,'Each turn adds one circumference, so the distance grows as the turns grow.'],
  f:v=>({c:[[120,95,60]],p:{O:[120,95],A:'0@'+(90-36*v)},s:'OA'})}
};
const RELORD=['pos','diam','circ','area','arc','wheel','chord','tangent','centre','semi','cyclic'];
function fx(n){return(Math.round(n*100)/100).toString()}
function relCard(id,full){const R=RELS[id];if(!R)return'';
 return`<div class="rel" data-rel="${id}">
  <h3 class="rel-t">${full?R.t:'How the parts are related'}</h3>
  <dl class="rel-d"><dt>Needs</dt><dd>${R.needs}</dd><dt>Relation</dt><dd><b>${R.rel}</b></dd></dl>
  <div class="rel-q"><p><b>Predict first:</b> ${R.q[0]}</p><div class="rel-o">${R.q[1].map((o,j)=>`<button type="button" class="btn alt sm" data-p="${j}">${o}</button>`).join('')}</div><p class="rel-fb" aria-live="polite"></p></div>
  <div class="rel-x" hidden><label class="rel-s"><span>Now test it. Move ${R.x[0]}:</span><input type="range" min="${R.x[1]}" max="${R.x[2]}" step="${R.x[3]}" value="${R.x[4]}" aria-label="${R.x[0]}"></label>
   <div class="rel-w"><div class="rel-f"></div><table class="rel-tb"></table></div><p class="rel-if">💡 ${R.ift}</p></div></div>`}
WG.rel=h=>{const id=h.dataset.r;h.innerHTML=relCard(id,h.dataset.full=='1');relWire(h)};
function relWire(h){const C=$('.rel',h);if(!C)return;const R=RELS[C.dataset.rel],X=$('.rel-x',C),inp=$('input',C);
 const draw=()=>{const v=+inp.value;$('.rel-f',C).innerHTML=fig(R.f(v));$('.rel-tb',C).innerHTML=R.out(v).map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')};
 $('.rel-o',C).onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const j=+b.dataset.p,ok=j==R.q[2];
  $$('[data-p]',C).forEach(x=>{x.disabled=true;if(+x.dataset.p==R.q[2])x.classList.add('good');if(x===b&&!ok)x.classList.add('bad')});
  $('.rel-fb',C).innerHTML=`<b>${ok?'✓ Right.':'Not quite.'}</b> ${R.q[3]}`;X.hidden=false;draw();ST.rel=ST.rel||{};if(!ST.rel[C.dataset.rel]){ST.rel[C.dataset.rel]=1;save()}};
 inp.oninput=draw}

/* ---------- page: How the parts are related ---------- */
/* the words on these two pages; a chapter gives its own in TXT */
Object.assign(TXT,{relLead:'Every formula needs some parts of the circle. When one part changes, another changes with it, or stays the same. For each one: <b>predict first</b>, then move the slider to test your guess.',
 bigLead:'Know where you are going. The chapter has five steps, from a shape you see every day to solving problems no one has shown you.',
 bigSteps:[{h:'See it',p:'Circles are all around you: a roti, a bangle, a wheel, a clock, a coin. What makes them all circles?',keys:['m1c1']},
  {h:'Name its parts',kd:'C',p:'<b>A concept is what something is: its name and its definition.</b> Centre, radius, chord, arc… You cannot use a part until you know exactly what it is.',by:'C',skip:['m1c1']},
  {h:'Find what is always true',kd:'P',p:'<b>A property is what is always true about it, and why.</b> Stuck on a problem? A property is your way out.',by:'P',perMod:1},
  {h:'See how the parts are related',p:'What does each formula need? If one part changes, what happens to the other? <b>This is where real thinking starts.</b>',rels:1},
  {h:'Use it to solve and design',kd:'S',p:'<b>A skill is how to use it in problems.</b> Fence a round garden, find how far a wheel goes, plan a running track.',by:'S',which:1}]});
function relationsView(focus){
 VW().innerHTML=`<section class="simple relp"><h1 class="ptitle">How the parts are related</h1>
  <p class="lead">${TXT.relLead}</p>
  <div class="relp-l">${RELORD.map(id=>`<article id="rel-${id}" class="relp-c"><div data-w="rel" data-r="${id}" data-full="1"></div></article>`).join('')}</div></section>`;
 mountAll(VW());if(focus){const e=$('#rel-'+focus);if(e)setTimeout(()=>e.scrollIntoView({block:'start'}),60)}}

/* ---------- page: the chapter's big picture ---------- */
function bigPicView(){const st=k=>{const s=ST.chal&&ST.chal[k]?'★':ST.seen[k]?'✓':'';return s?`<span class="bp-s" aria-label="${s=='★'?'mastered':'understood'}">${s}</span>`:''};
 const link=k=>{const n=k[1],c=k.slice(3);return`<li><a href="#m${n}-c${c}" class="${isXF(k)?'bp-xf':''}">${CM[n][c-1][0]}${isXF(k)?' <small>(explore further)</small>':''}${st(k)}</a></li>`};
 const by=kd=>CKEYS.filter(k=>IDEA[k]&&IDEA[k].k==kd);
 const KD={C:'Concepts',P:'Properties',S:'Skills'};
 const ess=CKEYS.filter(k=>!isXF(k)).length,xf=CKEYS.length-ess;
 const list=S=>{if(S.keys)return`<ul class="bp-l">${S.keys.map(link).join('')}</ul>`;
  if(S.rels)return`<ul class="bp-l">${RELORD.map(id=>`<li><a href="#relations-${id}">${RELS[id].t}${ST.rel&&ST.rel[id]?'<span class="bp-s">✓</span>':''}</a></li>`).join('')}</ul><p><a class="btn sm" href="#relations">Open: how the parts are related</a></p>`;
  const ks=by(S.by).filter(k=>!(S.skip||[]).includes(k));
  if(S.perMod){const pm=[...new Set(ks.map(k=>k[1]))];return pm.map(n=>`<h3 class="bp-m">Module ${n}: ${MODS[n-1].title}</h3><ul class="bp-l">${ks.filter(k=>k[1]==n).map(link).join('')}</ul>`).join('')}
  return`<ul class="bp-l">${ks.map(link).join('')}</ul>${S.which?'<p><a class="btn sm" href="#which">Stuck? Which formula do I need?</a></p>':''}`};
 VW().innerHTML=`<section class="simple bigp"><h1 class="ptitle">${TXT.name}: the big picture</h1>
  <p class="lead">${TXT.bigLead}<br>${ess} lessons make the essential journey.${xf?` ${xf} more are marked <i>explore further</i>: try them when you are ready.`:''}</p>
  <p class="bp-full">💡 To understand a concept fully, you need all four: what it is, what is always true, how it is related, and when to use it.</p>
  <ol class="bp">${TXT.bigSteps.map((S,i)=>`
   <li><span class="bp-n">${i+1}</span><div><h2>${S.h}${S.kd?` <span class="kd kd-${S.kd}">${KD[S.kd]}</span>`:''}</h2><p>${S.p}</p>${S.perMod?'\n    ':''}${list(S)}</div></li>`).join('')}
  </ol>
  <p class="bp-key"><span class="bp-s">✓</span> understood<br><span class="bp-s">★</span> mastered (2 of 3 IIT Foundation challenges solved)</p></section>`}
window.RELATE_ROUTE=h=>{let m;if(h=='map'){bigPicView();return true}if(h=='relations'){relationsView();return true}
 if((m=h.match(/^relations-([a-z]+)$/))){relationsView(m[1]);return true}return false};
window.relCard=relCard;window.RELS=RELS;
