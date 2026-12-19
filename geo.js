'use strict';
/* =====================================================================
   Figure engine for circle diagrams (practice questions, examples, checks).
   fig(spec) → SVG string. Every figure is computed from the geometry.
   spec = {
     w,h            canvas (default 240×190)
     c:[[x,y,r],…]  circles (circle 0 is "the" circle). [x,y,r,'dash'] for dashed
     p:{A:…}        points: [x,y] | 'k@deg' (on circle k at angle deg, maths convention)
                    | {m:'AB'} midpoint | {f:['P','AB']} foot of perpendicular
                    | {x:['AB','CD']} intersection of lines | {e:['A','B',t]} A+t(B−A)
                    | {t:['P',k,±1]} tangent point from P to circle k | {o:['A','B',k]} other end of line AB on circle k
     s:'AB BC'      segments (a token longer than 2 letters is a path: 'ABCA')
     d:'OM'         dashed segments
     l:'AB'         line through A and B, extended both ways (tangent colour)
     r:'AB'         ray from A through B, extended past B (with arrow)
     a:[['ABC','30°',r]]  angle at B between BA and BC ('ABC>' = reflex side)
     ra:'ABC CDE'   right-angle marks at the middle letter
     t:'AB CD' t2:'..'  equal ticks (single / double)
     pa:'AB DC'     parallel arrows
     dots:'O'       extra-large dots; hide:'XY' points without a label/dot
     lab:{A:[dx,dy]} label offsets; name:{O:"O'"} display names
     txt:[[x,y,'7 cm',col]] free text;  len:[['AB','7 cm']] length label on a segment
     fill:[['OAB','#D4A02A']] filled polygon; sec:[[k,'A','B','#…']] shaded sector of circle k (A→B anticlockwise)
     seg:[[k,'A','B','#…']] shaded segment (region between chord AB and arc A→B anticlockwise)
   }
   ===================================================================== */
const FIGC={circ:'#34507A',seg:'#3F3D8F',rad:'#0E9F6E',tan:'#3D6B8F',ang:'#A8473F',lab:'#2A2433',fillA:'#D4A02A'};
function figPts(sp){
 const P={},cs=(sp.c||[[120,95,70]]).map(c=>Array.isArray(c)?c.slice():c);
 const L=n=>{if(!P[n])throw new Error('point '+n+' used before defined');return P[n]};
 const two=s=>[L(s[0]),L(s[1])];
 for(const [n,v] of Object.entries(sp.p||{})){
  if(Array.isArray(v)){P[n]=v;continue}
  if(typeof v=='string'){const [k,a]=v.split('@');const c=cs[+k];P[n]=[c[0]+c[2]*Math.cos(rad(+a)),c[1]-c[2]*Math.sin(rad(+a))];continue}
  if(v.m){const [a,b]=two(v.m);P[n]=mid(a,b);continue}
  if(v.f){const p=L(v.f[0]),[a,b]=two(v.f[1]),u=unit(sub(b,a));P[n]=add(a,mul(u,dot(sub(p,a),u)));continue}
  if(v.x){const [a,b]=two(v.x[0]),[c,d]=two(v.x[1]);P[n]=lineInter(a,sub(b,a),c,sub(d,c))||a;continue}
  if(v.e){const a=L(v.e[0]),b=L(v.e[1]);P[n]=add(a,mul(sub(b,a),v.e[2]));continue}
  if(v.t){const p=L(v.t[0]),c=cs[v.t[1]],O=[c[0],c[1]],d=dist(p,O),al=Math.acos(c[2]/d),b=Math.atan2(p[1]-O[1],p[0]-O[0])+(v.t[2]||1)*al;P[n]=[O[0]+c[2]*Math.cos(b),O[1]+c[2]*Math.sin(b)];continue}
  if(v.tt){const c=cs[v.tt[0]],a1=rad(v.tt[1]),a2=rad(v.tt[2]),R=c[2]/Math.cos((a2-a1)/2),m=(a1+a2)/2;P[n]=[c[0]+R*Math.cos(m),c[1]-R*Math.sin(m)];continue}
  if(v.inc){const [a,b,c]=[...v.inc].map(L),la=dist(b,c),lb=dist(a,c),lc=dist(a,b),t=la+lb+lc;P[n]=[(la*a[0]+lb*b[0]+lc*c[0])/t,(la*a[1]+lb*b[1]+lc*c[1])/t];continue}
  if(v.tan){const c=cs[v.tan[0]],p=L(v.tan[1]),u=unit(sub(p,[c[0],c[1]])),tg=[u[1],-u[0]];P[n]=add(p,mul(tg,v.tan[2]));continue}
  if(v.rot){const a=L(v.rot[0]),b=L(v.rot[1]),u=unit(sub(b,a)),th=rad(v.rot[2]),r=[u[0]*Math.cos(th)+u[1]*Math.sin(th),-u[0]*Math.sin(th)+u[1]*Math.cos(th)];P[n]=add(a,mul(r,v.rot[3]));continue}
  if(v.v){const p=L(v.v[0]),a=L(v.v[1]),b=L(v.v[2]);P[n]=add(p,mul(sub(b,a),v.v[3]));continue}
  if(v.ix){const c1=cs[v.ix[0]],c2=cs[v.ix[1]],d=dist(c1,c2),a=(c1[2]*c1[2]-c2[2]*c2[2]+d*d)/(2*d),h=Math.sqrt(Math.max(0,c1[2]*c1[2]-a*a)),u=unit(sub(c2,c1)),m=add(c1,mul(u,a));P[n]=add(m,mul([-u[1],u[0]],h*(v.ix[2]||1)));continue}
  if(v.o){const a=L(v.o[0]),b=L(v.o[1]),c=cs[v.o[2]||0],O=[c[0],c[1]],u=unit(sub(b,a)),f=sub(a,O),B=dot(f,u),Cc=dot(f,f)-c[2]*c[2],disc=Math.sqrt(Math.max(0,B*B-Cc)),t1=-B-disc,t2=-B+disc,t=Math.abs(t1)<0.5?t2:Math.abs(t2)<0.5?t1:(Math.abs(t1)>Math.abs(t2)?t1:t2);P[n]=add(a,mul(u,t));continue}
 }
 cs.forEach((c,i)=>{if(!Array.isArray(c)){const O=P[c.pc];cs[i]=[O[0],O[1],c.r||dist(O,P[c.pr]),c.st||'']}});
 return{P,cs}}
function fig(sp,cls='qfig'){
 const W=sp.w||240,H=sp.h||190,{P,cs}=figPts(sp);let s='';
 const toks=x=>(x||'').split(/\s+/).filter(Boolean);
 const isC=n=>/^O/.test(n)&&!sp.noRad;
 const colFor=(a,b)=>sp.col&&sp.col[a+b]?sp.col[a+b]:(isC(a)||isC(b))?FIGC.rad:FIGC.seg;
 // shading first
 (sp.sec||[]).forEach(([k,a,b,col])=>{const c=cs[k],A=P[a],B=P[b];let a1=Math.atan2(A[1]-c[1],A[0]-c[0]),a2=Math.atan2(B[1]-c[1],B[0]-c[0]);let d=a1-a2;while(d<0)d+=2*PI;s+=`<path d="M${c[0]},${c[1]} L${A[0].toFixed(1)},${A[1].toFixed(1)} A${c[2]},${c[2]} 0 ${d>PI?1:0} 0 ${B[0].toFixed(1)},${B[1].toFixed(1)} Z" fill="${col||FIGC.fillA}" fill-opacity=".28"/>`});
 (sp.seg||[]).forEach(([k,a,b,col])=>{const c=cs[k],A=P[a],B=P[b];let a1=Math.atan2(A[1]-c[1],A[0]-c[0]),a2=Math.atan2(B[1]-c[1],B[0]-c[0]);let d=a1-a2;while(d<0)d+=2*PI;s+=`<path d="M${A[0].toFixed(1)},${A[1].toFixed(1)} A${c[2]},${c[2]} 0 ${d>PI?1:0} 0 ${B[0].toFixed(1)},${B[1].toFixed(1)} Z" fill="${col||FIGC.fillA}" fill-opacity=".3"/>`});
 (sp.fill||[]).forEach(([ns,col])=>{s+=`<polygon points="${[...ns].map(n=>P[n].map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${col||FIGC.fillA}" fill-opacity=".22"/>`});
 cs.forEach(c=>{const st=c[3]||'';if(st=='none')return;const fl=st.startsWith('fill:')?st.slice(5):'none';s+=`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${c[2].toFixed(1)}" fill="${fl}" stroke="${c[4]||FIGC.circ}" stroke-width="2.4" ${st=='dash'?'stroke-dasharray="6 5"':''}/>`});
 (sp.arcs||[]).forEach(([k,a,b,col])=>{const c=cs[k],A=P[a],B=P[b];let a1=Math.atan2(A[1]-c[1],A[0]-c[0]),a2=Math.atan2(B[1]-c[1],B[0]-c[0]);let d=a1-a2;while(d<0)d+=2*PI;s+=`<path d="M${A[0].toFixed(1)},${A[1].toFixed(1)} A${c[2]},${c[2]} 0 ${d>PI?1:0} 0 ${B[0].toFixed(1)},${B[1].toFixed(1)}" fill="none" stroke="${col||FIGC.circ}" stroke-width="2.6"/>`});
 if(sp.raw)s+=sp.raw;
 const ext=(a,b,k1,k2)=>{const u=unit(sub(b,a));return[sub(a,mul(u,k1)),add(b,mul(u,k2))]};
 toks(sp.l).forEach(t=>{const a=P[t[0]],b=P[t[1]],[e1,e2]=ext(a,b,sp.lx||34,sp.lx||34);s+=S.line(e1,e2,FIGC.tan,2.4)+arrowHead(e2,unit(sub(b,a)),FIGC.tan)+arrowHead(e1,unit(sub(a,b)),FIGC.tan)});
 toks(sp.r).forEach(t=>{const a=P[t[0]],b=P[t[1]],[,e2]=ext(a,b,0,sp.rx||30);s+=S.line(a,e2,FIGC.seg,2.4)+arrowHead(e2,unit(sub(b,a)),FIGC.seg)});
 toks(sp.s).forEach(t=>{for(let i=0;i<t.length-1;i++){const a=t[i],b=t[i+1];s+=S.line(P[a],P[b],colFor(a,b),2.4)}});
 toks(sp.d).forEach(t=>{for(let i=0;i<t.length-1;i++)s+=S.line(P[t[i]],P[t[i+1]],'#6B6372',2,'stroke-dasharray="5 4"')});
 // marks
 toks(sp.t).forEach(t=>s+=S.tick(P[t[0]],P[t[1]],1,'#3D3646'));
 toks(sp.t2).forEach(t=>s+=S.tick(P[t[0]],P[t[1]],2,'#3D3646'));
 toks(sp.pa).forEach(t=>s+=S.par(P[t[0]],P[t[1]],1,FIGC.ang));
 toks(sp.ra).forEach(t=>s+=S.rt(P[t[1]],P[t[0]],P[t[2]],9).replace(C.ang,FIGC.ang));
 (sp.a||[]).forEach(([k,lb,r,col])=>{const refl=k.endsWith('>'),A=P[k[0]],V=P[k[1]],B=P[k[2]];r=r||20;col=col||FIGC.ang;
  const a1=Math.atan2(A[1]-V[1],A[0]-V[0]),a2=Math.atan2(B[1]-V[1],B[0]-V[0]);let d=a2-a1;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;if(refl)d=d>0?d-2*PI:d+2*PI;
  s+=S.arcRaw(V,a1,d,r,col,.16);
  if(lb){const m=a1+d/2,R=r+(String(lb).length>3?17:12);s+=`<text x="${(V[0]+R*Math.cos(m)).toFixed(1)}" y="${(V[1]+R*Math.sin(m)).toFixed(1)}" font-size="12.5" font-weight="700" fill="${col}" text-anchor="middle" dominant-baseline="middle" paint-order="stroke" stroke="#fff" stroke-width="3.5">${lb}</text>`}});
 (sp.len||[]).forEach(([ab,t,off])=>{const a=P[ab[0]],b=P[ab[1]],m=mid(a,b),u=unit(sub(b,a)),nr=[u[1],-u[0]],o=off||11;s+=`<text x="${(m[0]+nr[0]*o).toFixed(1)}" y="${(m[1]+nr[1]*o).toFixed(1)}" font-size="12" font-weight="700" fill="#4E4757" text-anchor="middle" dominant-baseline="middle" paint-order="stroke" stroke="#fff" stroke-width="3">${t}</text>`});
 // points & labels
 const hide=sp.hide||'',c0=cs[0];
 const all=Object.values(P),cg=[all.reduce((a,p)=>a+p[0],0)/all.length,all.reduce((a,p)=>a+p[1],0)/all.length];
 for(const [n,p] of Object.entries(P)){if(hide.includes(n))continue;
  const big=(sp.dots||'').includes(n)||/^O/.test(n);s+=S.dot(p,big?'#2A2433':'#2A2433',big?3.6:2.6);
  let off;if(sp.lab&&sp.lab[n])off=sp.lab[n];else{const onC=cs.find(c=>Math.abs(dist(p,[c[0],c[1]])-c[2])<1.5);const ref=onC?[onC[0],onC[1]]:(dist(p,[c0[0],c0[1]])<2?[p[0]+1,p[1]+1]:cg);let u=unit(sub(p,ref));if(!onC&&dist(p,[c0[0],c0[1]])<2)u=[0.6,0.8];off=mul(u,12)}
  const nm=(sp.name&&sp.name[n])||n;s+=`<text x="${(p[0]+off[0]).toFixed(1)}" y="${(p[1]+off[1]).toFixed(1)}" font-size="13.5" font-weight="700" fill="${FIGC.lab}" text-anchor="middle" dominant-baseline="middle" font-style="italic" font-family="Georgia,serif" paint-order="stroke" stroke="#fff" stroke-width="3">${nm}</text>`}
 (sp.txt||[]).forEach(([x,y,t,col,sz])=>s+=`<text x="${x}" y="${y}" font-size="${sz||12.5}" font-weight="700" fill="${col||'#4E4757'}" text-anchor="middle" dominant-baseline="middle" paint-order="stroke" stroke="#fff" stroke-width="3">${t}</text>`);
 return`<svg viewBox="0 0 ${W} ${H}" class="geo ${cls}" role="img" aria-label="${escA(sp.alt||figDesc(sp,P,cs))}">${s}</svg>`}
/* a plain description of the figure, built from the same spec that draws it,
   so a screen reader hears exactly what the picture shows */
const escA=t=>String(t).replace(/<[^>]+>/g,'').replace(/&/g,'and').replace(/"/g,"'");
function figDesc(sp,P,cs){const toks=x=>(x||'').split(/\s+/).filter(Boolean),hide=sp.hide||'',out=[];
 const onC=n=>cs.some(c=>c[3]!='none'&&Math.abs(dist(P[n],[c[0],c[1]])-c[2])<1.5);
 const ctr=c=>Object.keys(P).find(n=>!hide.includes(n)&&dist(P[n],[c[0],c[1]])<1.5);
 const vis=cs.filter(c=>(c[3]||'')!='none');
 vis.forEach((c,i)=>{const o=ctr(c);out.push((vis.length>1?(i?'another circle':'a circle'):'A circle')+(o?' with centre '+o:''))});
 const onPts=Object.keys(P).filter(n=>!hide.includes(n)&&onC(n));
 if(onPts.length)out.push((onPts.length==1?'point ':'points ')+onPts.join(', ')+' on the circle');
 const kind=(a,b)=>{const ca=vis.find(c=>ctr(c)==a||ctr(c)==b);if(ca&&(onC(a)||onC(b)))return'radius ';if(onC(a)&&onC(b)){const c=vis[0];if(c&&Math.abs(dist(P[a],P[b])-2*c[2])<2)return'diameter ';return'chord '}return''};
 const segs=[];toks(sp.s).forEach(t=>{for(let i=0;i<t.length-1;i++)segs.push(kind(t[i],t[i+1])+t[i]+t[i+1])});
 if(segs.length)out.push((segs.length==1?'line ':'lines ')+segs.join(', '));
 toks(sp.l).forEach(t=>out.push('a straight line through '+t[0]+' and '+t[1]));
 toks(sp.d).forEach(t=>out.push('a dashed line '+t));
 toks(sp.ra).forEach(t=>out.push('angle '+t+' is a right angle'));
 (sp.a||[]).forEach(([k,lb])=>out.push('angle '+k.replace('>','')+(lb?(String(lb).includes('?')?' is the angle to find':' is '+lb):' is marked')));
 (sp.len||[]).forEach(([ab,t])=>out.push(ab+' = '+t));
 toks(sp.t).forEach(t=>out.push(t+' has one tick mark'));toks(sp.t2).forEach(t=>out.push(t+' has two tick marks'));
 const s=out.map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join('. ').replace(/\s+/g,' ');return s?s+'.':'A figure.'}
function arrowHead(p,u,col){const nr=[-u[1],u[0]],a=sub(p,mul(u,9));return`<polygon points="${p[0].toFixed(1)},${p[1].toFixed(1)} ${(a[0]+nr[0]*4.5).toFixed(1)},${(a[1]+nr[1]*4.5).toFixed(1)} ${(a[0]-nr[0]*4.5).toFixed(1)},${(a[1]-nr[1]*4.5).toFixed(1)}" fill="${col}"/>`}
