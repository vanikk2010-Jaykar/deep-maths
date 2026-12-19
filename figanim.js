'use strict';
/* =====================================================================
   Figure animator
   · FA.read(spec)        → steps that explain, mark by mark, what a figure says
   · FA.solve(spec, sol)  → steps that light up the figure as a solution is read
   · figPlayer(host, spec, steps, opt) → a continuously-playing animated figure
   Works for every question figure (geo.js spec) without hand-written animation.
   ===================================================================== */
const FA={};
{
const distToSeg=(p,a,b)=>{const ab=sub(b,a),L2_=dot(ab,ab);if(L2_<1e-9)return dist(p,a);const t=clamp(dot(sub(p,a),ab)/L2_,0,1);return dist(p,add(a,mul(ab,t)))};
const toks=x=>(x||'').split(/\s+/).filter(Boolean);
const HL='#F2A007',KNOWN='#0E8A8C';  /* colour roles: marigold = look here, peacock = what we know */
FA.info=sp=>{const {P,cs}=figPts(sp),hide=sp.hide||'',nm=n=>(sp.name&&sp.name[n]!=null?sp.name[n]:n);
 const vis=n=>P[n]&&!hide.includes(n);
 const onCirc=(n,k)=>Math.abs(dist(P[n],[cs[k][0],cs[k][1]])-cs[k][2])<1.6;
 const circOf=n=>cs.findIndex((c,k)=>onCirc(n,k));
 const centreOf=n=>cs.findIndex(c=>dist(P[n],[c[0],c[1]])<2);
 const segs=[],seen={},addSeg=(a,b,dash)=>{const k=[a,b].sort().join('|');if(seen[k]||a==b)return;seen[k]=1;segs.push({a,b,dash})};
 toks(sp.s).forEach(t=>{for(let i=0;i<t.length-1;i++)addSeg(t[i],t[i+1])});toks(sp.d).forEach(t=>{for(let i=0;i<t.length-1;i++)addSeg(t[i],t[i+1],1)});
 const polys=toks(sp.s).filter(t=>t.length>=4&&t[0]==t[t.length-1]).map(t=>t.slice(0,-1));
 const lines=toks(sp.l).map(t=>({a:t[0],b:t[1]})),rays=toks(sp.r).map(t=>({a:t[0],b:t[1]}));
 return{P,cs,hide,nm,vis,onCirc,circOf,centreOf,segs,polys,lines,rays,angs:(sp.a||[]).map(x=>({k:x[0],lb:x[1]})),ras:toks(sp.ra),t1:toks(sp.t),t2:toks(sp.t2),pa:toks(sp.pa),lens:(sp.len||[]).map(x=>({ab:x[0],lb:x[1]}))}};
const an=(I,k)=>(k.endsWith('>')?'reflex ':'')+'∠'+I.nm(k[0])+I.nm(k[1])+I.nm(k[2]);
const sn=(I,a,b)=>I.nm(a)+I.nm(b);
const list=a=>a.length<=1?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const isNum=lb=>/^\s*[\d.,½⅓⅔¼¾ ]+\s*(°|cm|m)?\s*$/.test(String(lb).replace(/<[^>]+>/g,''))&&/\d/.test(lb);
/* ---------- 1 · read the figure ---------- */
FA.read=sp=>{const I=FA.info(sp),S=[],P=I.P;const st=(c,f)=>S.push({c,f:f||{}});
 st('Here is the figure. Let’s read it together, <b>one mark at a time</b>.');
 const drawnC=I.cs.map((c,k)=>k).filter(k=>I.cs[k][3]!='none'||(sp.arcs||[]).some(a=>a[0]==k));
 const cen=Object.keys(P).filter(n=>I.vis(n)&&I.centreOf(n)>=0);
 if(drawnC.length==1)st('The purple curve is the <b>circle</b>.'+(cen.length?` The dot <b>${I.nm(cen[0])}</b> is its <b>centre</b> — the middle point.`:''),{circ:drawnC,pts:cen});
 else if(drawnC.length>1)st(`There are <b>${drawnC.length} circles</b> here.`+(cen.length?` Their centres are marked ${list(cen.map(I.nm))}.`:''),{circ:drawnC,pts:cen});
 const radii=[],diams=[],chords=[],tans=[],other=[];
 I.segs.forEach(s=>{const {a,b}=s;if(!I.vis(a)&&!I.vis(b))return;const ka=I.centreOf(a),kb=I.centreOf(b),ca=I.circOf(a),cb=I.circOf(b);
  if((ka>=0&&cb==ka)||(kb>=0&&ca==kb)){radii.push(s);return}
  if(ca>=0&&cb==ca){const c=I.cs[ca],d=distToSeg([c[0],c[1]],P[a],P[b]);(d<2.5?diams:chords).push(s);return}
  const one=ca>=0?[a,ca,b]:cb>=0?[b,cb,a]:null;if(one){const c=I.cs[one[1]],u=unit(sub(P[one[2]],P[one[0]])),O=[c[0],c[1]],dd=Math.abs((O[0]-P[one[0]][0])*u[1]-(O[1]-P[one[0]][1])*u[0]);if(Math.abs(dd-c[2])<2.5){tans.push({s,at:one[0]});return}}
  other.push(s)});
 const fromC=other.filter(s=>I.centreOf(s.a)>=0||I.centreOf(s.b)>=0);
 if(radii.length){const byC={};radii.forEach(s=>{const o=I.centreOf(s.a)>=0?s.a:s.b;(byC[o]=byC[o]||[]).push(s)});Object.entries(byC).forEach(([o,ss])=>{const nmz=ss.map(s=>I.centreOf(s.a)>=0?sn(I,s.a,s.b):sn(I,s.b,s.a));
  st(ss.length>1?`${list(nmz)} go from the centre to the circle. They are <b>radii</b>, so they are all <b>equal</b>: ${nmz.join(' = ')}. ⭐ Two radii always make an <b>isosceles triangle</b> (two equal angles).`:`${nmz[0]} goes from the centre to the circle: it is a <b>radius</b>.`,{segs:ss})})}
 fromC.forEach(s=>{const o=I.centreOf(s.a)>=0?s.a:s.b,x=o==s.a?s.b:s.a;st(`${I.nm(o)}${I.nm(x)} is a line from the centre ${I.nm(o)} to the point ${I.nm(x)}${s.dash?' (dashed = a helper line we draw ourselves)':''}.`,{segs:[s]})});
 diams.forEach(s=>st(`${sn(I,s.a,s.b)} goes straight <b>through the centre</b>: it is a <b>diameter</b>. ⭐ Any angle drawn on a diameter from a point on the circle is <b>90°</b>.`,{segs:[s]}));
 I.lines.forEach(l=>{const k=I.cs.findIndex(c=>{const u=unit(sub(P[l.b],P[l.a])),dd=Math.abs((c[0]-P[l.a][0])*u[1]-(c[1]-P[l.a][1])*u[0]);return Math.abs(dd-c[2])<2.5});
  const touch=Object.keys(P).find(n=>I.vis(n)&&k>=0&&I.onCirc(n,k)&&distToSeg(P[n],sub(P[l.a],mul(unit(sub(P[l.b],P[l.a])),400)),add(P[l.b],mul(unit(sub(P[l.b],P[l.a])),400)))<2);
  st(`The blue line ${sn(I,l.a,l.b)} only <b>touches</b> the circle${touch?` at <b>${I.nm(touch)}</b>`:''}: it is a <b>tangent</b>.${touch&&cen.length?` ⭐ The radius ${I.nm(cen[0])}${I.nm(touch)} meets it at <b>90°</b>.`:''}`,{lines:[l]})});
 tans.forEach(({s,at})=>{const out=s.a==at?s.b:s.a;st(`${sn(I,out,at)} just <b>touches</b> the circle at ${I.nm(at)}: it is a <b>tangent</b> from the outside point ${I.nm(out)}.${cen.length?` ⭐ It makes 90° with the radius ${I.nm(cen[0])}${I.nm(at)}.`:''}`,{segs:[s]})});
 const cyc=I.polys.filter(pl=>[...pl].every(n=>I.circOf(n)>=0));
 cyc.forEach(pl=>{const nmz=[...pl].map(I.nm).join('');st(pl.length==4?`${nmz} has <b>all four corners on the circle</b>: it is a <b>cyclic quadrilateral</b>. ⭐ Opposite angles add up to 180°.`:pl.length==3?`Triangle ${nmz} has all three corners on the circle.`:`${nmz} has all its corners on the circle.`,{poly:[pl]})});
 const inCyc=s=>cyc.some(pl=>{const i=pl.indexOf(s.a),j=pl.indexOf(s.b);return i>=0&&j>=0&&(Math.abs(i-j)==1||Math.abs(i-j)==pl.length-1)});
 const ch2=chords.filter(s=>!inCyc(s));if(ch2.length)st(`${list(ch2.map(s=>sn(I,s.a,s.b)))} join${ch2.length>1?'':'s'} two points of the circle: ${ch2.length>1?'they are <b>chords</b>':'it is a <b>chord</b>'}.`,{segs:ch2});
 /* straight lines made of several pieces (a side "produced") */
 const all=[...I.segs,...I.lines.map(l=>({a:l.a,b:l.b})),...I.rays.map(r=>({a:r.a,b:r.b}))],done={};
 all.forEach(s1=>all.forEach(s2=>{if(s1===s2)return;const sh=[s1.a,s1.b].find(x=>x==s2.a||x==s2.b);if(!sh)return;const p=s1.a==sh?s1.b:s1.a,q=s2.a==sh?s2.b:s2.a;if(p==q)return;const u=unit(sub(P[p],P[sh])),v=unit(sub(P[q],P[sh]));if(dot(u,v)>-0.999)return;const key=[p,sh,q].sort().join('');if(done[key])return;done[key]=1;
  if(!I.vis(p)||!I.vis(q)||!I.vis(sh))return;st(`${I.nm(p)}, ${I.nm(sh)} and ${I.nm(q)} are on <b>one straight line</b>. ⭐ Angles next to each other on a straight line add up to <b>180°</b>.`,{segs:[s1,s2]})}));
 I.angs.filter(x=>isNum(x.lb)).forEach(x=>st(`The arc mark with <b>${x.lb}</b> tells us ${an(I,x.k)} = ${x.lb}.`,{angs:[x.k]}));
 I.ras.forEach(t=>st(`The little <b>square</b> at ${I.nm(t[1])} means a <b>right angle</b>: ∠${I.nm(t[0])}${I.nm(t[1])}${I.nm(t[2])} = 90°.`,{ras:[t]}));
 if(I.t1.length)st(`The small <b>dashes</b> on ${list(I.t1.map(t=>sn(I,t[0],t[1])))} mean these lengths are <b>equal</b>.`,{segs:I.t1.map(t=>({a:t[0],b:t[1]}))});
 if(I.t2.length)st(`The <b>double dashes</b> on ${list(I.t2.map(t=>sn(I,t[0],t[1])))} mean these are equal too.`,{segs:I.t2.map(t=>({a:t[0],b:t[1]}))});
 if(I.pa.length)st(`The <b>arrow marks</b> on ${list(I.pa.map(t=>sn(I,t[0],t[1])))} mean the lines are <b>parallel</b> (they never meet). ⭐ Look for equal alternate angles.`,{segs:I.pa.map(t=>({a:t[0],b:t[1]}))});
 I.lens.forEach(x=>st(isNum(x.lb)?`The number on ${sn(I,x.ab[0],x.ab[1])} tells us its length: <b>${x.lb}</b>.`:`The length ${sn(I,x.ab[0],x.ab[1])} is called <b>${x.lb}</b>.`,{segs:[{a:x.ab[0],b:x.ab[1]}]}));
 const unk=I.angs.filter(x=>!isNum(x.lb)&&x.lb);if(unk.length)unk.forEach(x=>st(x.lb=='?'?`The <b>?</b> marks ${an(I,x.k)} — that is what we must find.`:/^[a-z]$/.test(x.lb)?`The letter <b>${x.lb}</b> stands for ${an(I,x.k)}. It is an angle we don’t know yet.`:`${an(I,x.k)} is written as <b>${x.lb}</b>.`,{angs:[x.k]}));
 st('Now you know what every mark means. ✅ Read the question again — and look for the <b>property</b> that links what you know to what you need.',{all:1});
 return S};
/* ---------- 2 · animate a written solution ---------- */
const pointKey=(sp,name)=>{if(!sp.name)return name;const e=Object.entries(sp.name).find(([k,v])=>v==name);return e?e[0]:name};
FA.solve=(sp,sol,intro,hl)=>{hl=hl||[];const I=FA.info(sp),P=I.P,S=[],known={angs:[],lens:[],extra:[],tris:[]};
 S.push({c:intro||'Start with what the figure tells us.',f:{},k:JSON.parse(JSON.stringify(known))});
 (sol||[]).forEach((raw,ri)=>{if(hl[ri]&&!Array.isArray(raw))raw=['',raw,hl[ri]];const txt=String(Array.isArray(raw)?(raw[0]?'<b>'+raw[0]+':</b> ':'')+raw[1]:raw),plain=txt.replace(/<[^>]+>/g,'').replace(/\s+/g,' '),f={angs:[],segs:[],tris:[]};
  const canon=k=>{const r=k.endsWith('>');const b=k.slice(0,3);return b[1]+[b[0],b[2]].sort().join('')+(r?'>':'')};
  const setK=(key,lb)=>{const c=canon(key),ex=known.angs.find(a=>canon(a.k)==c);if(ex)ex.lb=lb;else known.angs.push({k:key,lb})};
  const grab=(idx,len)=>{const before=plain.slice(Math.max(0,idx-3),idx);if(/[+−\-×÷]\s*$/.test(before))return null;let rest=plain.slice(idx+len);if(!/^\s*=/.test(rest))return null;rest=rest.split(/[.;](?:\s|$)|→| so | and | but |,\s/)[0];const vals=[...rest.matchAll(/=\s*([\d.]+(?:\s?[½⅓⅔¼¾]|\s\d\/\d)?)°/g)];if(!vals.length)return null;const last=vals[vals.length-1],after=rest.slice(last.index+last[0].length);if(/[×+−\-÷]/.test(after))return null;return last[1].replace(/\s/g,'')+'°'};
  const re=/(reflex\s+)?∠\s?([A-Z][′']?)([A-Z][′']?)([A-Z][′']?)/g;let m;
  while((m=re.exec(plain))){const k=[m[2],m[3],m[4]].map(x=>pointKey(sp,x));if(!k.every(n=>P[n]))continue;const key=k.join('')+(m[1]?'>':'');if(!f.angs.some(a=>canon(a)==canon(key)))f.angs.push(key);const lb=grab(m.index,m[0].length);if(lb)setK(key,lb)}
  const r1=/∠([A-Z])(?![A-Z′'])/g;while((m=r1.exec(plain))){const n=pointKey(sp,m[1]);const pl=I.polys.find(p=>p.includes(n));if(!pl)continue;const i=pl.indexOf(n),key=pl[(i+pl.length-1)%pl.length]+n+pl[(i+1)%pl.length];f.angs.push(key);const lb=grab(m.index,m[0].length);if(lb)setK(key,lb)}
  const rs=/(?<![A-Za-z′'∠△])([A-Z][′']?)([A-Z][′']?)(?![A-Za-z′'])/g;while((m=rs.exec(plain))){const a=pointKey(sp,m[1]),b=pointKey(sp,m[2]);if(!P[a]||!P[b]||a==b)continue;if(I.hide.includes(a)||I.hide.includes(b))continue;f.segs.push({a,b});
   const drawn=I.segs.some(s=>(s.a==a&&s.b==b)||(s.a==b&&s.b==a))||I.lines.some(s=>(s.a==a&&s.b==b)||(s.a==b&&s.b==a));if(!drawn&&!known.extra.some(s=>(s.a==a&&s.b==b)||(s.a==b&&s.b==a)))known.extra.push({a,b});
   const after=plain.slice(m.index+m[0].length),v=after.match(/^\s*=\s*(\d+(?:\.\d+)?|√\d+)(\s?cm|\s?m)?(?![\d°a-zA-Z.]\d|[\d°a-zA-Z(])/);if(v&&!/^\s*=\s*[\d.√]+\s*[×+−÷]/.test(after)&&!known.lens.find(x=>x.ab==a+b))known.lens.push({ab:a+b,lb:v[1]+(v[2]||'')})}
  const rt=/△\s?([A-Z][′']?)([A-Z][′']?)([A-Z][′']?)/g;while((m=rt.exec(plain))){const k=[m[1],m[2],m[3]].map(x=>pointKey(sp,x));if(k.every(n=>P[n]))f.tris.push(k.join(''))}
  if(Array.isArray(raw)&&raw[2])toks(raw[2]).forEach(t=>{const n=[...t].map(x=>pointKey(sp,x));if(t.startsWith('c')&&/^c\d$/.test(t))(f.circ=f.circ||[]).push(+t[1]);else if(n.length==1&&P[n[0]])(f.pts=f.pts||[]).push(n[0]);else if(n.length==2&&P[n[0]]&&P[n[1]])f.segs.push({a:n[0],b:n[1]});else if(n.length>=3&&n.slice(0,3).every(x=>P[x]))f.angs.push(n.join(''))});
  S.push({c:txt,f,k:JSON.parse(JSON.stringify(known))})});
 return S};
/* ---------- render a figure with highlights ---------- */
FA.render=(sp,step,showKnown)=>{const I=FA.info(sp),P=I.P,f=step.f||{},kn=step.k||{};const sp2=Object.assign({},sp);
 if(showKnown!==false&&kn.angs&&kn.angs.length){const have=(sp.a||[]).map(x=>x[0]),cn=k=>k[1]+[k[0],k[2]].sort().join('')+(k.endsWith('>')?'>':'');sp2.a=(sp.a||[]).map(x=>{const k=kn.angs.find(a=>cn(a.k)==cn(x[0]));return k&&(!isNum(x[1]))?[x[0],x[1]+' = '+k.lb,x[2],KNOWN]:x}).concat(kn.angs.filter(a=>!have.some(h=>cn(h)==cn(a.k))).map(a=>[a.k,a.lb,22,KNOWN]))}
 if(kn.lens&&kn.lens.length)sp2.len=(sp.len||[]).concat(kn.lens.filter(x=>!(sp.len||[]).some(y=>y[0]==x.ab)).map(x=>[x.ab,x.lb]));
 if(kn.extra&&kn.extra.length)sp2.d=((sp.d||'')+' '+kn.extra.map(s=>s.a+s.b).join(' ')).trim();
 let svg=fig(sp2,'qfig fa-fig');const any=f.all||(f.segs&&f.segs.length)||(f.angs&&f.angs.length)||(f.circ&&f.circ.length)||(f.pts&&f.pts.length)||(f.lines&&f.lines.length)||(f.ras&&f.ras.length)||(f.poly&&f.poly.length)||(f.tris&&f.tris.length);
 if(!any||f.all)return svg;
 const W=sp.w||240,H=sp.h||190;let o='';const L=(a,b,w=6)=>`<line x1="${P[a][0].toFixed(1)}" y1="${P[a][1].toFixed(1)}" x2="${P[b][0].toFixed(1)}" y2="${P[b][1].toFixed(1)}" stroke="${HL}" stroke-width="${w}" stroke-linecap="round"/>`;
 (f.tris||[]).forEach(t=>o+=`<polygon points="${[...t].map(n=>P[n].map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${HL}" fill-opacity=".25" stroke="${HL}" stroke-width="2.5"/>`);
 (f.poly||[]).forEach(pl=>o+=`<polygon points="${[...pl].map(n=>P[n].map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${HL}" fill-opacity=".18" stroke="${HL}" stroke-width="5" stroke-linejoin="round"/>`);
 (f.circ||[]).forEach(k=>{const c=I.cs[k];o+=`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${c[2].toFixed(1)}" fill="none" stroke="${HL}" stroke-width="5"/>`});
 (f.segs||[]).forEach(s=>{if(P[s.a]&&P[s.b])o+=L(s.a,s.b)});
 (f.lines||[]).forEach(l=>{const u=unit(sub(P[l.b],P[l.a])),e1=sub(P[l.a],mul(u,sp.lx||34)),e2=add(P[l.b],mul(u,sp.lx||34));o+=`<line x1="${e1[0].toFixed(1)}" y1="${e1[1].toFixed(1)}" x2="${e2[0].toFixed(1)}" y2="${e2[1].toFixed(1)}" stroke="${HL}" stroke-width="6" stroke-linecap="round"/>`});
 (f.angs||[]).forEach(k=>{const refl=k.endsWith('>'),A=P[k[0]],V=P[k[1]],B=P[k[2]];if(!A||!V||!B)return;const a1=Math.atan2(A[1]-V[1],A[0]-V[0]),a2=Math.atan2(B[1]-V[1],B[0]-V[0]);let d=a2-a1;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;if(refl)d=d>0?d-2*PI:d+2*PI;o+=S.arcRaw(V,a1,d,24,HL,.45).replace(/stroke-width="[\d.]+"/,'stroke-width="4"').replace(/^<path /,`<path data-arc="${V[0].toFixed(1)},${V[1].toFixed(1)},${a1.toFixed(4)},${d.toFixed(4)},24" `)});
 (f.ras||[]).forEach(t=>o+=`<circle cx="${P[t[1]][0].toFixed(1)}" cy="${P[t[1]][1].toFixed(1)}" r="15" fill="${HL}" fill-opacity=".25" stroke="${HL}" stroke-width="3"/>`);
 (f.pts||[]).forEach(n=>o+=`<circle cx="${P[n][0].toFixed(1)}" cy="${P[n][1].toFixed(1)}" r="11" fill="none" stroke="${HL}" stroke-width="4"/>`);
 const labels=(svg.match(/<text[\s\S]*?<\/text>/g)||[]).join('');return svg.replace(/<\/svg>$/,`<rect width="${W}" height="${H}" fill="#fff" opacity=".6"/><g class="fa-hl">${o}</g>${labels}</svg>`)};
}
/* ---------- the player ---------- */
const faHold=html=>clamp(String(html).replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length*.42+2.2,3.6,13)*1000;
function figPlayer(host,sp,steps,opt={}){const n=steps.length;let k=0,playing=false,timer=0,t0=0,remain=0,started=false;
 host.innerHTML=`<div class="fap ${opt.cls||''}"><div class="fap-top"><b>${opt.title||''}</b><span class="fap-n"></span></div><div class="fap-stage"><div class="fap-a"></div><div class="fap-b"></div><button class="fap-big" aria-label="Play">▶</button></div>
 <div class="fap-cap"><span class="fap-av"><img src="teacher.webp" alt=""></span><div class="fap-t" aria-live="polite"></div></div>
 <div class="fap-bar">${steps.map(()=>'<i><b></b></i>').join('')}</div>
 <div class="fap-ctl"><button class="mv-b" data-f="prev" aria-label="Back">◀ Back</button><button class="mv-b play" data-f="play">▶ Play</button><button class="mv-b pri" data-f="next">Next ▶</button></div></div>`;
 const A=$('.fap-a',host),B=$('.fap-b',host),cap=$('.fap-t',host),bars=$$('.fap-bar i',host),pb=$('[data-f=play]',host),big=$('.fap-big',host),cnt=$('.fap-n',host);let front=A;
 const show=i=>{k=clamp(i,0,n-1);smoothSwap(A,FA.render(sp,steps[k]));A.classList.add('on');B.classList.remove('on');front=A;cap.innerHTML=fm(steps[k].c);cnt.textContent=`${k+1} / ${n}`;
  bars.forEach((b,j)=>{b.className=j<k?'done':j==k?'cur':'';$('b',b).style.transition='none';$('b',b).style.width=j<k?'100%':'0%'});opt.onStep&&opt.onStep(k);if(playing)runBar()};
 const runBar=()=>{clearTimeout(timer);const h=faHold(steps[k].c),adv=()=>{if(k<n-1)show(k+1);else{playing=false;ui();opt.onEnd&&opt.onEnd()}};const bb=$('b',bars[k]);bb.style.transition='none';bb.style.width='0%';void bb.offsetWidth;bb.style.transition=`width ${h}ms linear`;bb.style.width='100%';t0=performance.now();
  if(typeof VO!='undefined'&&VO.canSpeak()&&VO.mv()&&started){const mine=k;VO.say(steps[k].c,{owner:host}).then(ok=>{if(!ok||!playing||k!=mine)return;clearTimeout(timer);timer=setTimeout(adv,450)})}else timer=setTimeout(adv,h)};
 const ui=()=>{pb.innerHTML=playing?'❚❚ Pause':(k==n-1?'↺ Play again':'▶ Play');big.hidden=playing||started};
 const play=()=>{const first=!started;started=true;if(k==n-1&&!playing)show(0);else if(first&&k==0)smoothSwap(A,FA.render(sp,steps[0]),true);playing=true;ui();runBar()};
 const pause=()=>{playing=false;clearTimeout(timer);if(typeof VO!='undefined')VO.stopIf(host);const bb=$('b',bars[k]);const w=getComputedStyle(bb).width;bb.style.transition='none';bb.style.width=w;ui()};
 host.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){const a=b.dataset.f;if(a=='play')playing?pause():play();else if(a=='next'){pause();show(k+1)}else if(a=='prev'){pause();show(k-1)}return}if(e.target.closest('.fap-stage'))playing?pause():play()});
 show(0);ui();
 if(opt.autoplay!==false){if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(!document.body.contains(host)){io.disconnect();return}if(es.some(x=>x.isIntersecting)&&!started){play()}},{threshold:.35});io.observe($('.fap-stage',host))}else play()}
 return{show,play,pause}}
/* ---------- worked examples: the figure plays like a video beside the steps ---------- */
function renderEx(el,e){if(!e.fig){el.innerHTML=`<div class="exv"><div class="exq">${typeof uiIco=='function'?uiIco('think'):''} <b>Worked example:</b> ${fm(e.q)}</div><ol class="exsteps">${e.s.map(s=>`<li class="on"><b>${s[0]}:</b> ${fm(s[1])}</li>`).join('')}</ol></div>`;return}
 el.innerHTML=`<div class="exv"><div class="exq">${typeof uiIco=='function'?uiIco('think'):''} <b>Worked example:</b> ${fm(e.q)}</div><div class="exgrid"><div class="exfig"></div><ol class="exsteps">${e.s.map(s=>`<li><b>${s[0]}:</b> ${fm(s[1])}</li>`).join('')}</ol></div></div>`;
 const lis=$$('.exsteps li',el);const steps=FA.solve(e.fig,e.s,e.look||'Look at the figure. Find what is <b>given</b> and what we must <b>find</b>.');
 figPlayer($('.exfig',el),e.fig,steps,{title:'▶ Watch it solved',onStep:i=>lis.forEach((li,j)=>{li.className=j<i-1?'past':j==i-1?'on':''}),onEnd:()=>award(5,'ex'+e.q)})}
/* ---------- buttons for every practice question that has a figure ---------- */
/* The solution video stays locked until the child has opened every thinking step, or has answered correctly:
   thinking comes first, the solution last. */
const SOL_LOCK=(typeof uiIco=='function'?uiIco('lock'):'')+' Solution video: open all the thinking steps first';
const solOpen=q=>!!(ST.solok&&ST.solok[q.id])||!!(ST.done&&ST.done['q'+q.id]);
function solUnlock(el,q){ST.solok=ST.solok||{};if(!ST.solok[q.id]){ST.solok[q.id]=1;try{save()}catch(e){}}const b=el&&el.querySelector('[data-fa=sol]');if(b&&b.dataset.lock){delete b.dataset.lock;b.removeAttribute('aria-disabled');b.innerHTML=(typeof uiIco=='function'?uiIco('play'):'')+' Watch the solution';b.title='';const n=el.querySelector('.fa-lockmsg');n&&n.remove()}}
function faButtons(q){if(!q.fig)return'';const open=solOpen(q);return`<div class="fabtns"><button class="btn sm alt" data-fa="read">${typeof uiIco=='function'?uiIco('eye'):''} Read the figure</button><button class="btn sm ghost2" data-fa="sol"${open?'':` data-lock="1" aria-disabled="true" title="Open every 🧠 thinking step first, or answer the question"`}>${open?(typeof uiIco=='function'?uiIco('play'):'')+' Watch the solution':SOL_LOCK}</button></div><div class="fahost"></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fa]');if(!b)return;const cardEl=b.closest('.q');if(!cardEl)return;const id=+cardEl.dataset.id,q=Q.find(x=>x.id==id);if(!q||!q.fig)return;const host=$('.fahost',cardEl);
 if(b.dataset.lock){if(!cardEl.querySelector('.fa-lockmsg'))b.closest('.fabtns').insertAdjacentHTML('afterend','<p class="fa-lockmsg">Think first! Press <b>Reveal next thought</b> and open every step. The solution video opens after the last step, or as soon as you answer correctly.</p>');return}
 if(host.dataset.mode==b.dataset.fa){host.innerHTML='';host.dataset.mode='';return}host.dataset.mode=b.dataset.fa;
 if(b.dataset.fa=='read')figPlayer(host,q.fig,FA.read(q.fig),{title:(typeof uiIco=='function'?uiIco('eye'):'')+' Reading the figure'});else figPlayer(host,q.fig,FA.solve(q.fig,q.sol,'Here is the figure. Watch how each step uses it.',q.hl),{title:(typeof uiIco=='function'?uiIco('play'):'')+' The solution, step by step'});
 host.scrollIntoView({behavior:'smooth',block:'nearest'})});
