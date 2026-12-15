/* ---------- Build it first ----------
   A lesson starts with a task the child builds. The site keeps a log of
   what the child tried; Asha Ma'am talks about those attempts, the child
   picks the pattern, and only then is the rule named.
   BUILD[cardKey] = { run(host, done) }  — sample: m7c4 (circle inside a quadrilateral). */
{
const U=20;                          /* 20 px = 1 cm */
const cm=v=>(v/U).toFixed(1).replace(/\.0$/,'');
/* signed distance from p to the line a→b, positive on the inside of a clockwise (screen) polygon */
const sd=(p,a,b)=>((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))/Math.hypot(b[0]-a[0],b[1]-a[1]);
const foot=(p,a,b)=>{const u=unit(sub(b,a));return add(a,mul(u,(p[0]-a[0])*u[0]+(p[1]-a[1])*u[1]))};
/* the shapes: corners A, B, C, D clockwise on screen, sizes in whole or half centimetres */
const SH=[
 {k:'sq',name:'Square',P:[[100,40],[260,40],[260,200],[100,200]],sides:'8 cm each'},
 {k:'rh',name:'Rhombus',P:[[180,30],[300,120],[180,210],[60,120]],sides:'7.5 cm each'},
 {k:'re',name:'Rectangle',P:[[60,50],[300,50],[300,190],[60,190]],sides:'12 cm and 7 cm'},
 {k:'ki',name:'Kite',P:[[180,20],[260,80],[180,230],[100,80]],sides:'5 cm and 8.5 cm'}];
/* the best circle inside a convex shape: the point farthest from every side (found by refining a grid) */
function bestFit(P){const sides=P.map((a,i)=>[a,P[(i+1)%4]]),minD=p=>Math.min(...sides.map(([a,b])=>sd(p,a,b)));
 let best=[0,0],bd=-1e9,x0=Math.min(...P.map(p=>p[0])),x1=Math.max(...P.map(p=>p[0])),y0=Math.min(...P.map(p=>p[1])),y1=Math.max(...P.map(p=>p[1]));
 for(let it=0;it<6;it++){const sx=(x1-x0)/20,sy=(y1-y0)/20;for(let x=x0;x<=x1;x+=sx)for(let y=y0;y<=y1;y+=sy){const d=minD([x,y]);if(d>bd){bd=d;best=[x,y]}}
  x0=best[0]-sx*2;x1=best[0]+sx*2;y0=best[1]-sy*2;y1=best[1]+sy*2}
 return{c:best,r:bd}}

const B7={
 title:'Fit a circle inside the shape',
 run(h,done){
  const st=(ST.build=ST.build||{}).m7c4||{};const log=[];const t0=Date.now();
  const S0={};SH.forEach(s=>S0[s.k]={tries:0,moves:0,fit:false,shown:false,cantWrong:0,cant:false});
  let cur=0,c=[180,125],r=40,moved=false,hintShown={};
  h.innerHTML=`<div class="bld">
   <p class="bld-goal"><b>Your task:</b> make the circle touch <b>all four sides</b> of the shape. Drag the pink centre and change the size. Try every shape.</p>
   <div class="bld-tabs" role="tablist">${SH.map((s,i)=>`<button type="button" role="tab" data-s="${i}" aria-selected="${i==0}">${s.name}<i aria-hidden="true"></i></button>`).join('')}</div>
   <div class="bld-main"><div class="bld-fig"><svg viewBox="0 0 360 250" class="geo bld-svg" role="img" aria-label="Your construction. Each step you add is listed beside it."></svg></div>
    <div class="bld-side"><label class="rg bld-r">Size of the circle (radius) <b data-rv></b><input type="range" min="0.5" max="7" step="0.1" value="2" aria-label="Radius of the circle in centimetres"></label>
     <p class="bld-stat" aria-live="polite"></p><div class="bld-hint" aria-live="polite"></div>
     <div class="bld-btns"><button type="button" class="btn alt sm" data-x="cant">This shape can’t fit a circle</button><button type="button" class="btn alt sm" data-x="show">Show me</button></div></div></div>
   <div class="bld-after"></div>
   <p class="bld-skip"><button type="button" class="linkish" data-x="skip">Skip the task and read the lesson</button></p></div>`;
  const svg=$('svg',h),rIn=$('input[type=range]',h),stat=$('.bld-stat',h),hint=$('.bld-hint',h),after=$('.bld-after',h);
  const sh=()=>SH[cur],S=()=>S0[sh().k];
  const sides=()=>{const P=sh().P;return P.map((a,i)=>{const b=P[(i+1)%4],d=sd(c,a,b),diff=d-r;return{a,b,d,diff,st:Math.abs(diff)<=3?'t':diff<-3?'x':'g'}})};
  const fits=()=>sides().every(s=>s.st=='t');
  function draw(){const P=sh().P,ss=sides(),n=ss.filter(s=>s.st=='t').length,ok=n==4;
   let g=`<polygon points="${pts(P)}" class="bld-poly"/>`;
   ss.forEach((s,i)=>{g+=`<line x1="${s.a[0]}" y1="${s.a[1]}" x2="${s.b[0]}" y2="${s.b[1]}" class="bs bs-${s.st}"/>`;
    const m=mid(s.a,s.b),u=unit(sub(s.b,s.a)),nr=[u[1],-u[0]],q=add(m,mul(nr,14));
    if(s.st!='t')g+=`<text x="${q[0].toFixed(1)}" y="${q[1].toFixed(1)}" class="bs-l bs-l${s.st}">${s.st=='x'?'crosses':'gap '+cm(s.diff)+' cm'}</text>`;
    else{const f=foot(c,s.a,s.b);g+=`<circle cx="${f[0].toFixed(1)}" cy="${f[1].toFixed(1)}" r="4" class="bs-dot"/>`}});
   g+=`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${Math.max(1,r).toFixed(1)}" class="bld-c${ok?' ok':''}"/>`;
   g+='ABCD'.split('').map((nm,i)=>{const cg=[P.reduce((a,p)=>a+p[0],0)/4,P.reduce((a,p)=>a+p[1],0)/4],q=add(P[i],mul(unit(sub(P[i],cg)),14));return`<text x="${q[0].toFixed(1)}" y="${q[1].toFixed(1)}" class="bld-v">${nm}</text>`}).join('');
   g+=`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="7" class="bld-o"/>`;
   svg.innerHTML=g;$('[data-rv]',h).textContent=cm(r)+' cm';
   stat.innerHTML=ok?`<b class="bld-yes">✓ It fits! The circle touches all four sides.</b>`:`Touching <b>${n} of 4</b> sides. <small>${sh().name}: sides ${sh().sides}.</small>`;
   if(ok&&!S().fit){S().fit=true;log.push({k:sh().k,a:'fit',t:Date.now()});mark();setTimeout(next,900)}}
  function mark(){$$('.bld-tabs button',h).forEach((b,i)=>{const s=S0[SH[i].k];b.classList.toggle('done',s.fit||s.cant);b.querySelector('i').textContent=s.fit?' ✓':s.cant?' ✗':''})}
  function next(){const i=SH.findIndex(s=>!S0[s.k].fit&&!S0[s.k].cant);if(i<0)return finish();if(i!=cur)pick(i)}
  function pick(i){cur=i;setC([180,125]);r=40;rIn.value=2;hint.innerHTML='';$$('.bld-tabs button',h).forEach((b,j)=>b.setAttribute('aria-selected',j==i));log.push({k:sh().k,a:'shape',t:Date.now()});draw()}
  /* a "try" is one adjustment that ends without a fit */
  function tried(){if(fits())return;const s=S();s.tries++;
   if(s.tries>=2&&!hintShown[sh().k+'1']){hintShown[sh().k+'1']=1;hint.innerHTML=`<p>💡 Start in the middle of the shape. Then make the circle bigger until it touches a side, and move it until it touches the others.</p>`}
   if(sh().k=='re'&&s.tries>=4&&!hintShown.re2){hintShown.re2=1;hint.innerHTML=`<p>💡 Look at the short sides. Can the circle reach them while it still touches the long sides?</p>`}}
  rIn.oninput=()=>{r=+rIn.value*U;S().moves++;draw()};rIn.onchange=()=>{log.push({k:sh().k,a:'size',v:+rIn.value,t:Date.now()});tried()};
  /* drag() replaces DP.O when the centre moves; c always follows it */
  const DP={O:c};const setC=p=>{c=[p[0],p[1]];DP.O=c};
  drag(svg,DP,['O'],()=>{c=DP.O;moved=true;S().moves++;draw()},(n,p)=>p);
  svg.addEventListener('keydown',e=>{const d={'+':0.1,'=':0.1,'-':-0.1}[e.key];if(d==null)return;e.preventDefault();rIn.value=Math.min(7,Math.max(0.5,+rIn.value+d)).toFixed(1);r=+rIn.value*U;draw();tried()});
  svg.addEventListener('pointerup',()=>{if(moved){moved=false;log.push({k:sh().k,a:'move',t:Date.now()});tried()}});
  svg.addEventListener('keyup',e=>{if(e.key.startsWith('Arrow')){log.push({k:sh().k,a:'move',t:Date.now()});tried()}});
  $('.bld-tabs',h).onclick=e=>{const b=e.target.closest('[data-s]');if(b)pick(+b.dataset.s)};
  h.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;
   if(x=='skip'){log.push({a:'skip',t:Date.now()});save2(false);done&&done();return}
   if(x=='cant'){if(sh().k=='re'){S().cant=true;log.push({k:'re',a:'cant',t:Date.now()});hint.innerHTML=`<p class="bld-yes">You’re right! No circle can touch all four sides of this rectangle. Finding that out is a discovery too.</p>`;mark();setTimeout(next,1400)}
    else{S().cantWrong++;log.push({k:sh().k,a:'cantWrong',t:Date.now()});hint.innerHTML=`<p>This one <b>can</b> fit a circle. Keep trying: start in the middle and grow the circle slowly.</p>`}return}
   if(x=='show'){const f=bestFit(sh().P);S().shown=true;log.push({k:sh().k,a:'show',t:Date.now()});setC(f.c);r=f.r;rIn.value=(r/U).toFixed(1);
    if(sh().k=='re'){S().cant=true;draw();hint.innerHTML=`<p>Here is the biggest circle that fits. It touches the two long sides, but there is a gap at both short sides. <b>No size works</b> for this rectangle.</p>`;mark();setTimeout(next,2600)}
    else draw()}});
  function save2(fin){ST.build=ST.build||{};ST.build.m7c4={done:fin,secs:Math.round((Date.now()-t0)/1000),shapes:S0,log:log.slice(-60),t:Date.now(),notice:st.notice};try{save()}catch(e){}}
  /* ---- after the task: Asha Ma'am talks about the child's own attempts ---- */
  function finish(){if(after.dataset.on)return;after.dataset.on=1;save2(true);
   const nm=k=>'the '+SH.find(x=>x.k==k).name.toLowerCase(),list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
   const own=['sq','rh','ki'].filter(k=>!S0[k].shown).map(k=>`${nm(k)} in ${S0[k].tries+1} ${S0[k].tries?'tries':'try'}`),shown=['sq','rh','ki'].filter(k=>S0[k].shown).map(nm),re=S0.re;
   const fitTxt=(own.length?`You fitted ${list(own)} yourself. `:'')+(shown.length?`I showed you ${list(shown)}. `:'');
   const reTxt=re.shown?'With the rectangle, I showed you the biggest circle: it touched the long sides but never the short ones.'
    :`With the rectangle you tried ${re.tries} ${re.tries==1?'time':'times'}. The circle could touch the long sides, but never the short ones, so you decided it can’t fit.`;
   const wrongCant=['sq','rh','ki'].filter(k=>S0[k].cantWrong).length?' You once thought a shape could not fit, then you found it could. That is good thinking: you tested your idea.':'';
   const L=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])/U,f1=v=>(Math.round(v*10)/10).toString();
   const rows=SH.map(s=>{const[A,B,C,D]=s.P,ab=L(A,B),bc=L(B,C),cd=L(C,D),da=L(D,A),fitOk=s.k!='re';
    return`<tr class="${fitOk?'':'no'}"><th>${s.name}</th><td>${f1(ab)} + ${f1(cd)} = <b>${f1(ab+cd)}</b></td><td>${f1(da)} + ${f1(bc)} = <b>${f1(da+bc)}</b></td><td>${fitOk?'✓ fits':'✗ no'}</td></tr>`}).join('');
   after.innerHTML=say('why','What you found',`<p>${fitTxt}${reTxt}${wrongCant}</p><p>Now let’s measure. Here are the sides of each shape, in cm.</p>`)+
    `<table class="bld-tab"><thead><tr><th>Shape</th><th>AB + CD</th><th>AD + BC</th><th>Circle fits?</th></tr></thead><tbody>${rows}</tbody></table>
    <div class="bld-q"><p class="tk-q">What is true for every shape where the circle fits?</p><div class="tk-o">${['Opposite sides add to the same total: AB + CD = AD + BC','All four sides are equal','All four angles are 90°'].map((o,j)=>`<button type="button" class="tk-p" data-n="${j}">${o}</button>`).join('')}</div><div class="tk-f" aria-live="polite"></div></div>`;
   mountAll&&mountAll(after);after.scrollIntoView({behavior:'smooth',block:'start'});
   let picks=0;after.onclick=e=>{const b=e.target.closest('[data-n]');if(!b||b.disabled)return;picks++;const j=+b.dataset.n,f=$('.tk-f',after);
    if(j==0){$$('[data-n]',after).forEach(x=>x.disabled=true);b.classList.add('good');st.notice={picks};ST.build.m7c4.notice={picks};try{save()}catch(e){}rule()}
    else{b.disabled=true;b.classList.add('bad');f.classList.add('tk-fix');f.innerHTML=`<p>${j==1?'Look at the kite: its sides are 5, 8.5, 8.5 and 5 cm. They are not all equal, but the circle fits. Try again.':'Look at the rhombus and the kite: their angles are not 90°, but the circle fits. Try again.'}</p>`}}}
  /* the rule, and why it is true: equal tangent pieces from each corner */
  function rule(){pick(3);const f=bestFit(sh().P);setC(f.c);r=f.r;draw();
   const P=sh().P,T=P.map((a,i)=>foot(c,a,P[(i+1)%4]));/* touch points on AB, BC, CD, DA */
   const seg=(p,q,k)=>`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" class="tp tp${k}"/>`;
   let g=`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${r.toFixed(1)}" class="bld-c ok"/>`;
   P.forEach((v,i)=>{g+=seg(v,T[i],i)+seg(v,T[(i+3)%4],i)});
   g+='ABCD'.split('').map((nm,i)=>{const cg=[P.reduce((a,p)=>a+p[0],0)/4,P.reduce((a,p)=>a+p[1],0)/4],q=add(P[i],mul(unit(sub(P[i],cg)),14));return`<text x="${q[0].toFixed(1)}" y="${q[1].toFixed(1)}" class="bld-v">${nm}</text>`}).join('');
   $('.tk-f',after).classList.remove('tk-fix');
   $('.tk-f',after).innerHTML=say('rem','You found the rule!',`<p class="rem-k">If a circle touches all four sides of a quadrilateral, then <b>AB + CD = AD + BC</b>.</p>
    <div class="bld-why"><svg viewBox="0 0 360 250" class="geo" role="img" aria-label="Construction figure">${g}</svg><p><b>Why is it true?</b> From each corner, the two tangents to the circle are <b>equal</b>. The same colour shows each equal pair. Every side is made of two coloured pieces, and AB + CD uses one piece of every colour, just like AD + BC. So the two totals are always the same.</p></div>`)+
    `<button type="button" class="btn" data-x="go">Continue to the lesson</button>`;
   $('[data-x=go]',after).onclick=()=>{done&&done()}}
  draw();mark();
 }};
window.BUILD={m7c4:B7};
WG.build=h=>{const k=h.dataset.k,B=BUILD[k];if(!B)return;
 const rest=h.closest('.ls')?null:h.closest('.view, #view, body').querySelector('.bld-rest');
 B.run(h,()=>{if(rest){rest.hidden=false;rest.scrollIntoView({behavior:'smooth',block:'start'})}else h.dispatchEvent(new CustomEvent('blddone',{bubbles:true}))})};
}
