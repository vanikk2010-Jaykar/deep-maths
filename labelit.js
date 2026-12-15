'use strict';
/* =====================================================================
   Label it: drag each word (or each number) onto the right part of the
   figure. It checks that a child can SEE the idea, not only name it, and
   it trains the first move of every problem: put what is given on the
   figure, and mark what must be found.
   - Drag with a finger or mouse, or tap a word then tap its place.
   - Keyboard: Tab to a word, Enter to pick it, Tab to a place, Enter.
   - A wrong drop gets a hint about that part, never just "wrong".
   Figures come from fig() (or the solid kit), so every place is exact.
   Each chapter fills LBL in its own files; Circles' table is below.
   ===================================================================== */
const LBL={};
{
/* ---------- where a target sits, from the figure's own points ---------- */
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
function lblAt(t,P,cs){if(Array.isArray(t))return t;
 const c0=cs[0];
 if(t.startsWith('dim:')){const q=(lblAt.dims||[])[+t.slice(4)];return q?q.m:[0,0]}
 if(t.startsWith('c@')){const d=+t.slice(2)*PI/180;return[c0[0]+c0[2]*Math.cos(d),c0[1]-c0[2]*Math.sin(d)]}
 if(t.startsWith('arc:')||t.startsWith('arcM:')){const[A,B]=[P[t.split(':')[1][0]],P[t.split(':')[1][1]]],c=[c0[0],c0[1]];
  let m=mid(sub(A,c),sub(B,c));let L=Math.hypot(m[0],m[1]);if(L<1e-6)m=[-(B[1]-A[1]),B[0]-A[0]],L=Math.hypot(m[0],m[1]);
  const s=t.startsWith('arcM:')?-1:1;return[c[0]+s*m[0]/L*c0[2],c[1]+s*m[1]/L*c0[2]]}
 if(t.startsWith('sg:')){const A=P[t[3]],B=P[t[4]],c=[c0[0],c0[1]],m=mid(A,B),u=sub(m,c),L=Math.hypot(u[0],u[1])||1,arc=[c[0]+u[0]/L*c0[2],c[1]+u[1]/L*c0[2]];return mid(m,arc)}
 if(t.startsWith('in:')){const ns=[...t.slice(3)];return ns.reduce((s,n)=>[s[0]+P[n][0]/ns.length,s[1]+P[n][1]/ns.length],[0,0])}
 if(t[0]=='<'){const refl=t.endsWith('>'),n=t.replace(/[<>]/g,''),A=P[n[0]],V=P[n[1]],B=P[n[2]],u=unit(sub(A,V)),w=unit(sub(B,V));let b=[u[0]+w[0],u[1]+w[1]];const L=Math.hypot(b[0],b[1]);b=L<1e-6?[-u[1],u[0]]:[b[0]/L,b[1]/L];
  const k=(refl?-1:1)*(t.includes('~')?22:30);return[V[0]+b[0]*k,V[1]+b[1]*k]}
 if(/^[A-Z]{2}@/.test(t)){const f=+t.slice(3),A=P[t[0]],Bq=P[t[1]];return[A[0]+(Bq[0]-A[0])*f,A[1]+(Bq[1]-A[1])*f]}
 if(t.length==1&&P[t])return P[t];
 if(t.length==2&&P[t[0]]&&P[t[1]])return mid(P[t[0]],P[t[1]]);
 return[0,0]}
const LT=(s,x,y,c,cls='')=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" class="${cls}" fill="${c}">${s}</text>`;
/* shuffle the same way each time for one lesson, so a child can come back to it */
const mix=(a,seed)=>{const r=a.slice();let s=seed;for(let i=r.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r};

/* one figure: the drawing, then a place to drop for each target */
function lblFigure(S){let svg,P,cs,W,H;
 if(S.s||S.solid){const r=(S.s||S.solid)();svg=r.svg;P=r.P;cs=[];W=r.w;H=r.h}
 else{const sp=S.f;({P,cs}=figPts(sp));svg=fig(Object.assign({},sp),'qfig lbl-fig');W=sp.w||240;H=sp.h||190;
  /* dimension lines: a bracket beside a whole length, so "the whole chord" and "half of it" have separate places */
  lblAt.dims=(S.dims||[]).map(([a,b,off])=>{const A=P[a],Bq=P[b],u=unit(sub(Bq,A)),n=[-u[1]*off,u[0]*off],p=add(A,n),q=add(Bq,n),t1=[n[0]/Math.abs(off)*6,n[1]/Math.abs(off)*6];
   return{m:[(p[0]+q[0])/2,(p[1]+q[1])/2],svg:`<g class="lbl-dim" stroke="#8A7F92" stroke-width="1.6"><line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/><line x1="${(p[0]-t1[0]).toFixed(1)}" y1="${(p[1]-t1[1]).toFixed(1)}" x2="${(p[0]+t1[0]).toFixed(1)}" y2="${(p[1]+t1[1]).toFixed(1)}"/><line x1="${(q[0]-t1[0]).toFixed(1)}" y1="${(q[1]-t1[1]).toFixed(1)}" x2="${(q[0]+t1[0]).toFixed(1)}" y2="${(q[1]+t1[1]).toFixed(1)}"/></g>`}});
  svg=svg.replace(/<\/svg>$/,lblAt.dims.map(d=>d.svg).join('')+'</svg>')}
 const at=S.t.map(([,t])=>lblAt(t,P,cs));
 const hot=at.map((q,i)=>`<g class="lbl-t" data-i="${i}" tabindex="0" role="button" aria-label="Place ${i+1}"><circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="11"/><text x="${q[0].toFixed(1)}" y="${(q[1]+5).toFixed(1)}" text-anchor="middle">${i+1}</text></g>`).join('');
 if(S.s||S.solid)svg=`<svg viewBox="0 0 ${W} ${H}" class="geo qfig lbl-fig" role="img" aria-label="${S.alt||'A solid shape'}">${svg}</svg>`;
 return{svg:svg.replace(/<\/svg>$/,`<g class="lbl-hot">${hot}</g><g class="lbl-done"></g></svg>`),at}}

WG.labelIt=h=>{const k=h.dataset.c,S=LBL[k];if(!S){h.innerHTML='';return}
 ST.lbl=ST.lbl||{};let lblMiss=0;
 const{svg,at}=lblFigure(S);
 const chips=mix([...S.t.map(([w],i)=>({w,i})),...(S.x||[]).map(w=>({w,i:-1}))],k.length*31+(S.t.length*7));
 const num=S.mode=='num';
 h.innerHTML=`<div class="lbl">${S.p?`<p class="lbl-p">${S.p}</p>`:''}
  <p class="lbl-how">${num?'Drag each number onto the part it measures, and the “Find” card onto what you must find.':'Some words may not belong in this figure.'} You can also tap a card, then tap its place.</p>
  <div class="lbl-g"><div class="lbl-fw">${svg}</div><div class="lbl-side"><div class="lbl-chips" role="group" aria-label="Cards to place">${chips.map((c,j)=>`<button type="button" class="lbl-c${/^Find/.test(c.w)?' find':''}" data-j="${j}" aria-pressed="false">${c.w}</button>`).join('')}</div>
  <p class="lbl-fb" aria-live="polite"></p></div></div></div>`;
 const F=$('.lbl-fig',h),fb=$('.lbl-fb',h),done=new Set();let sel=null;
 const words=S.t.map(([w])=>w);
 const hint=i=>S.t[i][2]||'Not this place. Look at where this part starts and ends, then try again.';
 const place=(j,i)=>{const c=chips[j],b=$(`.lbl-c[data-j="${j}"]`,h);
  if(done.has(i)){fb.innerHTML='<span class="no">That place already has its name. Try another one.</span>';return false}
  if(c.w===words[i]){done.add(i);b.disabled=true;b.classList.add('ok');b.setAttribute('aria-pressed','false');
   const g=$(`.lbl-t[data-i="${i}"]`,F);g.classList.add('ok');g.setAttribute('aria-label',`Place ${i+1}: ${c.w}`);
   b.innerHTML=`<span class="lbl-n">${i+1}</span>${c.w}`;
   fb.innerHTML=`<span class="ok">✓ ${num&&S.t[i][2]?S.t[i][2]:`Yes: that is ${/^Find/.test(c.w)?'what you must find':'the '+c.w.replace(/^the /,'')}.`}</span>`;
   if(done.size==S.t.length){if(!ST.lbl[k]&&typeof clEv=='function')clEv(k,'Label it: every part named',lblMiss?lblMiss+' wrong tr'+(lblMiss>1?'ies':'y')+' on the way':'No wrong tries',null);ST.lbl[k]=1;save();const ex=chips.filter(x=>x.i<0);
    fb.innerHTML=`<span class="ok">✓ Every part is named.</span>${ex.length?` ${ex.map(x=>`“${x.w}”`).join(' and ')} ${ex.length>1?'are':'is'} not in this figure. Can you say why?`:''}${num?' Now you can choose the rule: it links what you placed to what you must find.':''}`;
    $$('.lbl-c:not(.ok)',h).forEach(x=>{x.disabled=true;x.classList.add('out')})}
   return true}
  const also=S.t[i]&&S.t[i][3]&&S.t[i][3][c.w];if(also){fb.innerHTML=`<span class="half">${also}</span>`;return false}
  lblMiss++;b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);
  fb.innerHTML=`<span class="no">${c.i<0?`“${c.w}” is not in this figure. Look at the parts again.`:`Not quite. ${hint(i)}`}</span>`;return false};
 const pick=j=>{sel=sel===j?null:j;$$('.lbl-c',h).forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.j===sel)))};
 /* tap or keyboard */
 h.addEventListener('click',e=>{const c=e.target.closest('.lbl-c');if(c&&!c.disabled){if(!c.dataset.dragged)pick(+c.dataset.j);delete c.dataset.dragged;return}
  const t=e.target.closest('.lbl-t');if(t&&sel!=null){if(place(sel,+t.dataset.i))pick(sel)}});
 h.addEventListener('keydown',e=>{const t=e.target.closest('.lbl-t');if(t&&(e.key=='Enter'||e.key==' ')){e.preventDefault();if(sel==null){fb.innerHTML='<span class="no">First pick a card above.</span>';return}if(place(sel,+t.dataset.i))pick(sel)}});
 /* drag with finger or mouse */
 h.addEventListener('pointerdown',e=>{const c=e.target.closest('.lbl-c');if(!c||c.disabled)return;const j=+c.dataset.j;let gh=null,moved=false;const x0=e.clientX,y0=e.clientY;
  const mv=ev=>{if(!moved&&Math.hypot(ev.clientX-x0,ev.clientY-y0)<6)return;if(!moved){moved=true;gh=c.cloneNode(true);gh.className='lbl-c lbl-ghost';document.body.appendChild(gh)}
   gh.style.left=ev.clientX+'px';gh.style.top=ev.clientY+'px';$$('.lbl-t',F).forEach(x=>x.classList.remove('over'));const o=document.elementsFromPoint(ev.clientX,ev.clientY).find(x=>x.closest&&x.closest('.lbl-t'));if(o)o.closest('.lbl-t').classList.add('over')};
  const up=ev=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);if(!moved)return;c.dataset.dragged=1;gh.remove();$$('.lbl-t',F).forEach(x=>x.classList.remove('over'));
   const o=document.elementsFromPoint(ev.clientX,ev.clientY).find(x=>x.closest&&x.closest('.lbl-t'));if(o)place(j,+o.closest('.lbl-t').dataset.i)};
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up)});
};

/* ---------- Circles ---------- */
const C=[130,100,75],on=(d,r=75,c=C)=>[c[0]+r*Math.cos(d*PI/180),c[1]-r*Math.sin(d*PI/180)];
const B=(o)=>Object.assign({w:260,h:200,c:[C]},o);
const tan=(T,len=70)=>{const d=unit(sub(T,[C[0],C[1]])),u=[-d[1],d[0]];return[[T[0]-u[0]*len,T[1]-u[1]*len],[T[0]+u[0]*len,T[1]+u[1]*len]]};
const tA=tan(on(60)),tB=tan(on(90),80),tC=tan(on(270),80);
Object.assign(LBL,{
 m1c1:{f:B({p:{O:[130,100],A:'0@30'},s:'OA'}),t:[['centre','O','The centre is the middle point: every point of the circle is the same distance from it.'],['radius','OA','A radius goes from the centre to the circle.'],['circle','c@220','The circle is the round line itself, not the space inside.']],x:['diameter']},
 m1c2:{f:B({p:{O:[130,100],A:'0@160',B:'0@340',C:'0@75'},s:'AB OC'}),t:[['diameter','AB@0.25','A diameter goes from edge to edge through the centre.',{radius:'True: OA is a radius. But this place stands for the whole line from A to B. What is that called?',chord:'True: a diameter is a chord, the longest one. Which name tells us it passes through the centre?'}],['radius','OC','A radius goes from the centre to the edge: half a diameter.'],['centre','O','The centre is where every radius starts.']],x:['tangent']},
 m1c3:{f:B({p:{O:[130,100],P:[160,118],Q:'0@40',R:[232,36]},s:'OQ',d:'OP OR',dots:'P R'}),t:[['inside','P','Inside: the distance from O is less than r.'],['on the circle','Q','On: the distance from O is exactly r.'],['outside','R','Outside: the distance from O is more than r.']]},
 m1c4:{f:{w:280,h:200,c:[[90,100,62],[90,100,34],[218,100,34]],p:{O:[90,100],Q:[218,100]}},t:[['concentric circles',on(45,62,[90,100]),'Concentric circles share one centre but have different sizes.'],['congruent circle',on(45,34,[218,100]),'This circle has the same size as the small inner circle: congruent circles have the same radius.'],['common centre','O','Both rings are drawn round this one point.']]},
 m2c1:{f:B({p:{O:[130,100],A:'0@140',B:'0@30',C:'0@200',D:'0@20'},s:'AB CD'}),t:[['chord','AB','A chord joins two points on the circle. It need not pass through the centre.',{'diameter (longest chord)':'AB does not pass through the centre O, so it is not a diameter.'}],['diameter (longest chord)','CD@0.25','The longest chord passes through the centre.'],['centre','O','The centre is the middle point.']],x:['tangent']},
 m2c2:{f:B({p:{O:[130,100],A:'0@200',B:'0@340'},s:'AB'}),t:[['minor arc','arc:AB','The minor arc is the shorter piece of the curve between A and B.'],['major arc','arcM:AB','The major arc is the longer way round from A to B.'],['chord','AB','A chord is straight; an arc is curved.']]},
 m2c3:{f:B({p:{O:[130,100],A:'0@100',B:'0@170',C:'0@250',D:'0@330'},s:'OA OB CD',sec:[[0,'A','B']],seg:[[0,'C','D']]}),t:[['sector','in:OAB','A sector is bounded by two radii and an arc. It touches the centre.'],['segment','sg:CD','A segment is cut off by a chord. It does not touch the centre.'],['chord','CD@0.2','A chord is the straight cut.']]},
 m2c4:{f:{w:280,h:210,c:[[140,95,62]],p:{O:[140,95],P:[60,40],Q:[230,140],T:on(60,62,[140,95]),U:[66,190],V:[230,190]},s:'',l:'PQ',raw:'',hide:'PQUV'},t:[['secant',[70,47],'A secant cuts the circle at two points.'],['tangent',null,'A tangent touches the circle at exactly one point.'],['does not meet the circle',[148,190],'This line stays outside the circle: 0 meeting points.']],mk:'m2c4'},
 m3c1:{f:B({p:{O:[130,100],A:'0@180',B:'0@0'},s:'AB'}),t:[['diameter','AB@0.25','The diameter goes edge to edge through the centre.',{radius:'True: OA is a radius. This place stands for the whole line AB.'}],['circumference','c@60','The circumference is the length all the way round.'],['centre','O','The centre is the middle point.']],x:['tangent']},
 m3c2:{mode:'num',p:'A circular track has a radius of 35 m. How long is one round?',f:B({p:{O:[130,100],A:'0@30'},s:'OA'}),t:[['35 m','OA','35 m is the radius: from the centre to the edge.'],['Find: one round','c@220','One round is the length all the way round: the circumference.']]},
 m3c3:{mode:'num',p:'Find the perimeter of a semicircle of radius 7 cm.',f:{w:260,h:170,c:[[130,130,90,'none']],p:{A:[40,130],B:[220,130],O:[130,130],T:[130,40]},s:'AB',arcs:[[0,'B','A']],hide:'T'},dims:[['A','B',22]],t:[['7 cm',[175,130],'7 cm is the radius: from O to the end of the straight edge.'],['Find: curved part',[66,66],'The curved part is half of the circumference.'],['Find: straight part','dim:0','The straight part is the whole diameter AB: 2 × 7 = 14 cm.',{'7 cm':'Each half of AB is 7 cm. This bracket stands for the whole straight edge AB.'}]]},
 m3c4:{mode:'num',p:'A wheel of diameter 70 cm turns 10 times. How far does it go?',f:B({p:{O:[130,100],A:'0@200',B:'0@20'},s:'AB'}),t:[['70 cm','AB','70 cm goes right across the wheel through the centre: the diameter.'],['Find: one turn','c@110','One turn moves the wheel one circumference forward.']]},
 m3c5:{mode:'num',p:'A round garden has a radius of 14 m. Find its area.',f:B({p:{O:[130,100],A:'0@0'},s:'OA',fill:[]}),t:[['14 m','OA','14 m is the radius.'],['Find: area','in:OOO','The area is the space inside the circle.']],at3:[110,130]},
 m3c6:{mode:'num',p:'A path 3 m wide runs round a round garden of radius 10 m. Find the area of the path.',f:{w:260,h:200,c:[[130,100,67.6],[130,100,52]],p:{O:[130,100],A:on(0,52,[130,100])}},t:[['10 m','OA','10 m is the radius of the garden: the inner circle.'],['3 m',[189.8,100],'3 m is the width of the path: between the two circles.'],['Find: area of the path',on(135,59.8,[130,100]),'The path is the ring between the two circles.']],mk:'ring'},
 m4c1:{f:B({p:{O:[130,100],A:'0@150',B:'0@80',C:'0@330',D:'0@260'},s:'AB CD OA OB'}),t:[['chord','AB','A chord joins two points of the circle.'],['angle at the centre','<AOB~','The angle at the centre has its corner at O.'],['radius','OA@0.75','A radius goes from O to the circle.']]},
 m4c2:{f:B({p:{O:[130,100],A:'0@230',B:'0@310',M:{f:['O','AB']}},s:'AB',d:'OM',ra:'OMB'}),t:[['perpendicular from O','OM@0.3','The perpendicular goes from the centre to the chord at 90°.'],['half of the chord','AM','The perpendicular cuts the chord into two equal halves.'],['right angle','<OMB','The right angle is where the perpendicular meets the chord.']],x:['diameter']},
 m4c3:{f:B({p:{O:[130,100],A:'0@170',B:'0@100',D:'0@20',M:{m:'AB'},N:{m:'BD'}},s:'AB BD',d:'MO NO',ra:'OMB OND'}),t:[['chord','AB','A chord joins two points on the circle.'],['perpendicular bisector','MO','It cuts the chord in half at 90°, and it passes through the centre.'],['centre','O','The two perpendicular bisectors meet at the centre.']]},
 m4c4:{f:B({p:{O:[130,100],A:'0@160',B:'0@50',C:'0@340',D:'0@230',M:{f:['O','AB']},N:{f:['O','CD']}},s:'AB CD',d:'OM ON',ra:'OMA OND',t:'AB CD'}),t:[['distance from O to AB','OM','The distance to a chord is the perpendicular from O.'],['distance from O to CD','ON','The distance to a chord is the perpendicular from O.'],['equal chord','CD@0.25','The tick marks show the two chords are equal.']]},
 m4c5:{mode:'num',p:'A chord is 16 cm long and 6 cm from the centre. Find the radius.',f:B({p:{O:[130,100],A:'0@216.87',B:'0@323.13',M:{f:['O','AB']}},s:'AB OA',d:'OM',ra:'OMB'}),dims:[['A','B',18]],t:[['16 cm','dim:0','16 cm is the whole chord AB: the bracket.',{'8 cm':'AM is 8 cm, but this bracket stands for the whole chord AB.'}],['8 cm',null,'Half the chord: from A to M.',{'16 cm':'16 cm is the whole chord. AM is only half of it.'}],['6 cm','OM','6 cm is the distance from the centre: the perpendicular OM.'],['Find: radius','OA','The radius goes from O to the end of the chord.']],mk:'m4c5'},
 m4c6:{mode:'num',p:'Chords AB and CD cross at P. PA = 4, PB = 6 and PC = 3. Find PD.',f:{w:260,h:200,c:[C],p:{O:[130,100],P:[130,156.8],A:[90.64,163.84],B:[189.04,146.24],C:[156.94,170],D:[58.16,121.6]},s:'AB CD'},t:[['4','PA','PA is from P to A.'],['6','PB','PB is from P to B.'],['3','PC','PC is from P to C.'],['Find: PD','PD','PD is the piece from P to D.']]},
 m4c7:{f:{w:280,h:200,c:[[105,100,62],[185,100,52]],p:{A:[105,100],B:[185,100]},s:'AB'},t:[['common chord',null,'The common chord joins the two points where the circles cross.'],['line of centres','AB','The line of centres joins the two centres.'],['right angle',null,'The line of centres meets the common chord at 90°.']],mk:'m4c7'},
 m5c1:{f:B({p:{O:[130,100],A:'0@210',B:'0@330',P:'0@100'},s:'OA OB PA PB'}),t:[['angle at the centre','<AOB','Its corner is at O.'],['angle on the circle','<APB','Its corner is on the circle, at P.'],['the arc they stand on','arc:AB','Both angles look at this arc.']]},
 m5c2:{f:B({p:{O:[130,100],A:'0@200',B:'0@340',P:'0@120',Q:'0@60'},s:'AB PA PB QA QB'}),t:[['angle at P','<APB','The corner of this angle is at P.'],['angle at Q','<AQB','The corner of this angle is at Q.'],['the chord they stand on','AB','Both angles look at the same chord AB.']]},
 m5c3:{f:B({p:{O:[130,100],A:'0@180',B:'0@0',C:'0@120'},s:'AB AC BC'}),t:[['diameter','AB@0.25','The diameter passes through the centre.'],['angle in a semicircle (90°)','<ACB','The 90° angle is at the point on the circle, facing the diameter.'],['centre','O','The centre is the midpoint of the diameter.']]},
 m5c4:{f:B({p:{O:[130,100],A:'0@150',B:'0@30',P:'0@115'},s:'OA OB PA PB'}),t:[['reflex angle AOB','<AOB>','When P is on the small arc, use the big (reflex) angle at O, on the side away from P.'],['angle at P','<APB','Its corner is at P, on the small arc.'],['minor arc','arc:AB','The minor arc is the short piece of curve between A and B.']]},
 m5c5:{f:B({p:{O:[130,100],A:'0@215',B:'0@325'},s:'OA OB AB'}),t:[['radius','OA@0.25','Both sides from O are radii.'],['radius','OB@0.25','Both sides from O are radii.'],['equal base angle','<OAB~','The angles opposite the equal sides are equal.'],['equal base angle','<OBA~','The angles opposite the equal sides are equal.']]},
 m6c1:{f:B({p:{O:[130,100],A:'0@160',B:'0@70',C:'0@350',D:'0@250'},s:'ABCDA'}),t:[['angle A','<DAB','Its corner is at A.'],['opposite angle C','<BCD','The angle opposite A is at C.'],['cyclic quadrilateral','in:ABCD','All four corners of this shape are on the circle.']]},
 m6c2:{f:B({p:{O:[130,100],A:'0@200',B:'0@330',C:'0@60',D:'0@140',E:{e:['A','B',1.45]}},s:'ABCDA BE'}),t:[['exterior angle','<CBE','The exterior angle is outside, between BC and AB made longer.'],['interior opposite angle','<CDA','The interior opposite angle is at D, across the shape.'],['side made longer','BE','AB is made longer past B.']]},
 m6c3:{f:B({p:{O:[130,100],A:'0@145',B:'0@35',C:'0@325',D:'0@215'},s:'ABCDA AC'}),t:[['diagonal = diameter','AC@0.3','In a rectangle in a circle, each diagonal passes through the centre.'],['right angle','<BCD','Every corner of a rectangle is 90°.'],['centre','O','The diagonals cross at the centre.']]},
 m6c4:{mode:'num',p:'In ABCD, ∠A = 105° and ∠C = 75°. Is there a circle through A, B, C and D?',f:{w:260,h:200,c:[[130,100,75,'dash']],p:{A:'0@150',B:'0@75',C:'0@330',D:'0@225'},s:'ABCDA'},t:[['105°','<DAB','∠A is the angle at A.'],['75°','<BCD','∠C is the angle at C, opposite A.'],['Find: does ∠A + ∠C = 180°?','in:ABCD','Opposite angles decide it: check A and C.']]},
 m7c1:{f:{w:260,h:200,c:[C],p:{O:[130,100],T:on(60),P:tA[1],Q:tA[0]},s:'OT',l:'PQ',ra:'OTP',hide:'PQ'},t:[['tangent',tA[1],'The tangent touches the circle at one point and does not go inside.'],['radius to the point of contact','OT@0.25','This radius ends where the tangent touches.'],['point of contact','T','The tangent touches the circle here.'],['right angle','<OTP','The radius meets the tangent at 90°.']]},
 m7c2:{mode:'num',p:'P is 13 cm from the centre. The radius is 5 cm. Find the length of the tangent PT.',f:{w:260,h:200,c:[[100,100,51.92]],p:{O:[100,100],P:[235,100],T:{t:['P',0,1]}},s:'OP OT PT',ra:'OTP'},t:[['13 cm','OP@0.35','13 cm is from the centre to P.'],['5 cm','OT','5 cm is the radius to the point of contact.'],['Find: PT','PT','PT is the tangent, from P to the point of contact.']]},
 m7c3:{f:{w:260,h:200,c:[[95,100,55]],p:{O:[95,100],P:[235,100],A:{t:['P',0,1]},B:{t:['P',0,-1]}},s:'PA PB OA OB',t:'PA PB'},t:[['equal tangent','PA','Both tangents from P are the same length.'],['equal tangent','PB','Both tangents from P are the same length.'],['radius','OA@0.65','A radius goes to the point of contact.'],['centre','O','O is the centre.']]},
 m7c4:{f:{w:260,h:220,c:[[130,110,60]],p:{O:[130,110],A:[70,50],B:[190,50],C:[190,170],D:[70,170],P:[130,50],Q:[190,110],R:[130,170],S:[70,110]},s:'ABCDA',hide:'PQRS'},t:[['side AB','AB@0.2','AB is the top side.'],['opposite side','CD','The side opposite AB is DC, at the bottom.'],['point of contact',[130,50],'The circle touches each side at one point.'],['circle inside',on(225,60,[130,110]),'The circle touches all four sides from inside.']],mk:'m7c4'},
 m7c5:{f:{w:260,h:200,c:[C],p:{O:[130,100],A:on(270),B:on(20),C:on(140),T:[205,175],S:[55,175]},s:'AB AC BC',l:'ST',hide:'ST'},t:[['tangent',[205,175],'The tangent touches the circle only at A.'],['chord','AB','The chord starts at the point of contact.'],['angle between tangent and chord',null,'This angle is at A, between the tangent and the chord AB.'],['angle in the alternate segment','<ACB','It is on the other side of the chord, at C.']],mk:'m7c5'},
 m7c6:{mode:'num',p:'From P, a tangent PT and a secant PAB are drawn. PA = 4 and PB = 9. Find PT.',f:{w:270,h:200,c:[[150,100,40]],p:{O:[150,100],P:[59.93,152],T:{t:['P',0,-1]}},s:'PT PO',hide:''},t:[['4',null,'PA is the near part, from P to where the secant first meets the circle.'],['9',null,'PB is the whole secant, from P to the far side.'],['Find: PT','PT@0.65','PT is the tangent.']],mk:'m7c6'},
 m7c7:{f:{w:260,h:220,c:[[130,110,62]],p:{O:[130,110],A:[130,48],B:[130,172]},s:'AB',raw:''},t:[['diameter','AB','The diameter joins A and B through the centre.'],['tangent at A',[195,48],'The line at A is at 90° to the radius OA.'],['tangent at B',[195,172],'The line at B is at 90° to the radius OB.']],mk:'m7c7'},
 m7c8:{f:{w:260,h:220,c:[[130,110,58]],p:{O:[130,110]}},t:[['given line',null,'This is the line we start with.'],['tangent',[200,52],'This tangent is parallel to the given line, touching the top.'],['tangent',[200,168],'This tangent is parallel to the given line, touching the bottom.']],mk:'m7c8'},
 m7c9:{f:{w:290,h:200,c:[[85,100,75],[215,100,55]],p:{A:[85,100],B:[215,100],T:[160,100]},s:'AT TB'},t:[['r₁','AT','r₁ is the radius of the big circle.'],['r₂',[188,86],'r₂ is the radius of the small circle.'],['point of contact','T','The circles touch here, on the line of centres.']],x:['diameter']},
 m7c10:{f:{w:280,h:200,c:[[80,100,38],[200,100,38]],p:{A:[80,100],B:[200,100]},dots:'A B'},t:[['direct common tangent',[140,62],'A direct common tangent does not pass between the circles.'],['transverse common tangent',null,'A transverse common tangent crosses between the circles.'],['centre','A','A is the centre of the left circle.']],mk:'m7c10'},
 m7c11:{f:{w:260,h:220,c:[[130,125,42]],p:{O:[130,125]}},t:[['inradius r',null,'The inradius goes from the incentre to a side, at 90°.'],['side',null,'The sides touch the circle from outside.'],['incentre','O','The incentre is the centre of the circle inside the triangle.']],mk:'m7c11'}
});
/* figures that need a few more exact points, worked out here */
{const L=LBL;
 /* tangent line for m2c4 */
 {const c=[140,95],r=62,T=on(60,r,c),d=unit(sub(T,c)),u=[-d[1],d[0]],P1=[T[0]-u[0]*80,T[1]-u[1]*80],P2=[T[0]+u[0]*80,T[1]+u[1]*80];
  Object.assign(L.m2c4.f.p,{X:P1,Y:P2});L.m2c4.f.l='PQ XY UV';L.m2c4.f.hide='PQUVXY';L.m2c4.t[1][1]=[P2[0]-6,P2[1]+4];}
 /* half chord for m4c5 */
 {const P=figPts(L.m4c5.f).P;L.m4c5.t[1][1]=[(P.A[0]+P.M[0])/2,(P.A[1]+P.M[1])/2]}
 /* common chord for m4c7 */
 {const d=80,r1=62,r2=52,x=(d*d+r1*r1-r2*r2)/(2*d),h=Math.sqrt(r1*r1-x*x),M=[105+x,100];Object.assign(L.m4c7.f.p,{P:[M[0],100-h],Q:[M[0],100+h],M});L.m4c7.f.s='AB PQ';L.m4c7.f.ra='BMP';L.m4c7.t[0][1]=[M[0],100+h*.6];L.m4c7.t[1][1]='AB@0.2';L.m4c7.t[2][1]='<BMP'}
 /* tangent for m7c5: a line through A at the bottom of the circle is horizontal */
 {const P=figPts(L.m7c5.f).P;L.m7c5.t[2][1]='<TAB'}
 /* secant pieces for m7c6 */
 {const P=figPts(L.m7c6.f).P,O=[150,100],u=unit(sub(O,P.P)),b=dot(sub(O,P.P),u),cc=Math.sqrt(Math.max(0,b*b-(dot(sub(O,P.P),sub(O,P.P))-40*40))),A=[P.P[0]+u[0]*(b-cc),P.P[1]+u[1]*(b-cc)],Bq=[P.P[0]+u[0]*(b+cc),P.P[1]+u[1]*(b+cc)];
  Object.assign(L.m7c6.f.p,{A,B:Bq});L.m7c6.f.s='PT PB';L.m7c6.t[0][1]=[(P.P[0]+A[0])/2,(P.P[1]+A[1])/2+12];L.m7c6.t[1][1]=[(A[0]+Bq[0])/2,(A[1]+Bq[1])/2+14];
  L.m7c6.p='From P, a tangent PT and a secant through A and B are drawn. PA = 4 and PB = 9. Find PT.';L.m7c6.t[1][2]='PB is the whole secant, from P to the far point B.'}
 /* parallel tangents at the ends of a diameter */
 {Object.assign(L.m7c7.f.p,{E:[40,48],F:[220,48],G:[40,172],H:[220,172]});L.m7c7.f.l='EF GH';L.m7c7.f.hide='EFGH';L.m7c7.f.ra='OAF OBH'}
 /* the given line and the two tangents parallel to it */
 {Object.assign(L.m7c8.f.p,{E:[20,215],F:[240,195],A:[30,52],B:[230,52],C:[30,168],D:[230,168]});
  const s=(195-215)/(240-20),c=[130,110],r=58,n=unit([-s,1]),top=[c[0]-n[0]*r,c[1]-n[1]*r],bot=[c[0]+n[0]*r,c[1]+n[1]*r],dir=unit([1,s]);
  Object.assign(L.m7c8.f.p,{A:[top[0]-dir[0]*100,top[1]-dir[1]*100],B:[top[0]+dir[0]*100,top[1]+dir[1]*100],C:[bot[0]-dir[0]*100,bot[1]-dir[1]*100],D:[bot[0]+dir[0]*100,bot[1]+dir[1]*100]});
  L.m7c8.f.l='AB CD';L.m7c8.f.s='EF';L.m7c8.f.hide='ABCDEF';L.m7c8.t[0][1]=[130,205];L.m7c8.t[1][1]=[top[0]+dir[0]*70,top[1]+dir[1]*70];L.m7c8.t[2][1]=[bot[0]+dir[0]*70,bot[1]+dir[1]*70]}
 /* common tangents of two equal circles */
 {const a=[80,100],b=[200,100],r=38,m=[140,100],al=Math.asin(r/60),dir=[Math.cos(al),Math.sin(al)];
  Object.assign(L.m7c10.f.p,{E:[30,62],F:[250,62],G:[m[0]-dir[0]*110,m[1]-dir[1]*110],H:[m[0]+dir[0]*110,m[1]+dir[1]*110]});L.m7c10.f.l='EF GH';L.m7c10.f.hide='EFGH';L.m7c10.t[1][1]=[m[0]+dir[0]*70,m[1]+dir[1]*70]}
 /* triangle round a circle: equilateral, so its touching points are easy */
 {const c=[130,125],r=42,V=[90,210,330].map(d=>on(d,2*r,c)),T=[270,30,150].map(d=>on(d,r,c));
  Object.assign(L.m7c11.f.p,{A:V[0],B:V[1],C:V[2],D:T[0]});L.m7c11.f.s='ABCA OD';L.m7c11.f.ra='ODC';
  L.m7c11.t[0][1]='OD@0.7';L.m7c11.t[1][1]=[(V[1][0]+V[0][0])/2-8,(V[1][1]+V[0][1])/2];}
 /* area of a circle: the inside */
 L.m3c5.t[1][1]=[112,128];
 /* a ring: two concentric circles; the path is the ring */
 L.m3c6.f.s='OA';L.m3c6.f.d='';Object.assign(L.m3c6.f.p,{B:on(0,67.6,[130,100])});L.m3c6.f.s='OA AB';delete L.m3c6.f.p.Bp;
 /* tangential quadrilateral, opposite side CD */
 L.m7c4.t[1][1]=[130,170];
}
window.LBL=LBL;window.lblFigure=lblFigure;
}
