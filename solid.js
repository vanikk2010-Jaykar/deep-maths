'use strict';
/* =====================================================================
   Solid kit: 3D solids drawn from their real measurements.
   A solid is a list of 3D vertices and faces. It is turned (yaw, tilt),
   projected to the page, and drawn with hidden edges dashed.
   Axes: x = length (left–right), y = height (up), z = breadth (front–back).
   Used by the Surface area and volume chapter; no maths content is drawn
   with fixed pixel positions: every point comes from the measurements.
   ===================================================================== */
/* figure colours, like CK in kit.js: one tint per pair of equal faces */
const SK={ink:'#1B1B2F',edge:'#3B3355',hid:'#9A94B0',l:'#4F46E5',b:'#10B981',h:'#F4634E',r:'#7C3AED',sl:'#F59E0B',
 top:'#F59E0B',front:'#4F46E5',side:'#10B981',base:'#7C3AED',lat:'#0EA5E9',curve:'#0EA5E9',diag:'#E5484D',unit:'#6366F1'};
const V3={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],
 dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 len:a=>Math.hypot(a[0],a[1],a[2]),unit:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},
 mid:(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],
 /* turn point p about the line through o with direction d by angle t (radians) */
 turn:(p,o,d,t)=>{const k=V3.unit(d),v=V3.sub(p,o),c=Math.cos(t),s=Math.sin(t),kv=V3.cross(k,v),kd=V3.dot(k,v);
  return V3.add(o,[v[0]*c+kv[0]*s+k[0]*kd*(1-c),v[1]*c+kv[1]*s+k[1]*kd*(1-c),v[2]*c+kv[2]*s+k[2]*kd*(1-c)])}};

/* ---------- building solids ----------
   outward() turns every face of a convex solid so it is listed anticlockwise seen from outside;
   the drawing uses that to know which faces are in front. */
function outward(S0){const V=S0.V,c=V.reduce((m,p)=>V3.add(m,V3.mul(p,1/V.length)),[0,0,0]);
 S0.F.forEach(f=>{let n=[0,0,0];const v=f.v;for(let i=0;i<v.length;i++){const a=V[v[i]],b=V[v[(i+1)%v.length]];n[0]+=(a[1]-b[1])*(a[2]+b[2]);n[1]+=(a[2]-b[2])*(a[0]+b[0]);n[2]+=(a[0]-b[0])*(a[1]+b[1])}
  const fc=v.reduce((m,k)=>V3.add(m,V3.mul(V[k],1/v.length)),[0,0,0]);if(V3.dot(n,V3.sub(fc,c))<0)f.v=v.slice().reverse()});return S0}
const SOL={
 /* cuboid with one corner at the origin; faces named so each pair shares a tint */
 box:(l,b,h)=>{const V=[[0,0,0],[l,0,0],[l,0,b],[0,0,b],[0,h,0],[l,h,0],[l,h,b],[0,h,b]];
  return{V,F:[{v:[0,1,2,3],n:'bottom',pair:'top'},{v:[4,7,6,5],n:'top',pair:'top'},{v:[3,2,6,7],n:'front',pair:'front'},{v:[0,4,5,1],n:'back',pair:'front'},
   {v:[0,3,7,4],n:'left',pair:'side'},{v:[1,5,6,2],n:'right',pair:'side'}],dims:{l,b,h},kind:'box'}},
 /* right prism on a base polygon given in the floor (x,z) plane, anticlockwise seen from above */
 prism:(base,h,smooth,sh)=>{const n=base.length,d=sh||[0,0],V=[...base.map(p=>[p[0],0,p[1]]),...base.map(p=>[p[0]+d[0],h,p[1]+d[1]])],F=[];
  /* the bottom faces down, so its order is reversed */
  F.push({v:base.map((_,i)=>i).reverse(),n:'bottom',pair:'base'},{v:base.map((_,i)=>n+i),n:'top',pair:'base'});
  for(let i=0;i<n;i++){const j=(i+1)%n;F.push({v:[i,j,n+j,n+i].reverse(),n:'lat'+i,pair:'lat',smooth})}
  return outward({V,F,kind:smooth?'cyl':'prism',n,h})},
 pyramid:(base,h,smooth,apex)=>{const n=base.length,c=apex||[base.reduce((s,p)=>s+p[0],0)/n,base.reduce((s,p)=>s+p[1],0)/n];
  const V=[...base.map(p=>[p[0],0,p[1]]),[c[0],h,c[1]]],F=[{v:base.map((_,i)=>i).reverse(),n:'bottom',pair:'base'}];
  for(let i=0;i<n;i++){const j=(i+1)%n;F.push({v:[i,n,j],n:'lat'+i,pair:'lat',smooth})}return outward({V,F,kind:smooth?'cone':'pyramid',n,h})},
 /* regular n-gon of circumradius R centred at the origin, in the floor plane, anticlockwise from above */
 ngon:(n,R,a0=-90)=>Array.from({length:n},(_,i)=>{const t=(a0+360*i/n)*PI/180;return[R*Math.cos(t),-R*Math.sin(t)]}),
 cylinder:(r,h,seg=56)=>SOL.prism(SOL.ngon(seg,r,0),h,true),
 /* a frustum (a bucket): radius R at the top (the rim), r at the bottom */
 frustum:(R,r,h,seg=56)=>{const B=SOL.ngon(seg,r,0),T=SOL.ngon(seg,R,0),n=seg,V=[...B.map(p=>[p[0],0,p[1]]),...T.map(p=>[p[0],h,p[1]])],F=[{v:B.map((_,i)=>i).reverse(),n:'bottom',pair:'base'},{v:T.map((_,i)=>n+i),n:'top',pair:'top'}];
  for(let i=0;i<n;i++){const j=(i+1)%n;F.push({v:[i,j,n+j,n+i],n:'lat'+i,pair:'lat',smooth:true})}return outward({V,F,kind:'cyl',n,h})},
 torus:(R,a)=>({V:[[0,0,0]],F:[],kind:'torus',r:R,a}),
 cone:(r,h,seg=56)=>SOL.pyramid(SOL.ngon(seg,r,0),h,true),
 /* sphere and hemisphere are drawn as outlines (see solidSVG); this holds their size */
 sphere:r=>({V:[[0,r,0]],F:[],kind:'sphere',r}),hemi:r=>({V:[[0,0,0]],F:[],kind:'hemi',r})};

/* ---------- the view: turn, tilt, scale, centre ---------- */
function view(o){const yaw=(o.yaw==null?32:o.yaw)*PI/180,tilt=(o.tilt==null?22:o.tilt)*PI/180,s=o.s||20,c=o.c||[230,170],ctr=o.ctr||[0,0,0];
 const cy=Math.cos(yaw),sy=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt);
 const r3=p=>{const q=V3.sub(p,ctr),x=q[0]*cy-q[2]*sy,z=q[0]*sy+q[2]*cy,y=q[1]*ct-z*st,d=q[1]*st+z*ct;return[x,y,d]};
 const P=p=>{const q=r3(p);return[c[0]+s*q[0],c[1]-s*q[1]]};return{P,r3,s,c,yaw:o.yaw==null?32:o.yaw,tilt:o.tilt==null?22:o.tilt}}
/* a view that fits points (3D) into a w × h box with a margin; used by figures and movies */
function fitView(pts,w,h,o={}){const ctr=o.ctr||pts.reduce((m,p)=>V3.add(m,V3.mul(p,1/pts.length)),[0,0,0]);
 const v1=view({yaw:o.yaw,tilt:o.tilt,s:1,c:[0,0],ctr}),Q=pts.map(v1.P),xs=Q.map(q=>q[0]),ys=Q.map(q=>q[1]),pad=o.pad==null?34:o.pad;
 const bw=Math.max(...xs)-Math.min(...xs)||1,bh=Math.max(...ys)-Math.min(...ys)||1,s=Math.min((w-2*pad)/bw,(h-2*pad)/bh,o.max||1e9);
 const cx=w/2-s*(Math.max(...xs)+Math.min(...xs))/2,cy=h/2-s*(Math.max(...ys)+Math.min(...ys))/2+(o.dy||0);return view({yaw:o.yaw,tilt:o.tilt,s,c:[cx,cy],ctr})}
/* points that enclose a solid (for round solids, the corners of the box round them) */
const boxCorners=(a,b)=>[0,1,2,3,4,5,6,7].map(i=>[i&1?b[0]:a[0],i&2?b[1]:a[1],i&4?b[2]:a[2]]);
const solPts=S0=>S0.kind=='torus'?boxCorners([-S0.a-S0.r,-S0.r,-S0.a-S0.r],[S0.a+S0.r,S0.r,S0.a+S0.r]):S0.kind=='sphere'?boxCorners([-S0.r,-S0.r,-S0.r],[S0.r,S0.r,S0.r]):S0.kind=='hemi'?boxCorners([-S0.r,-S0.r,-S0.r],[S0.r,0,S0.r]):S0.V;
/* centre of a solid's vertices: the view turns about it */
const solCtr=S0=>{if(S0.kind=='sphere')return[0,0,0];if(S0.kind=='hemi')return[0,S0.r/2,0];const V=S0.V,m=[0,0,0];V.forEach(p=>{m[0]+=p[0];m[1]+=p[1];m[2]+=p[2]});return[m[0]/V.length,m[1]/V.length,m[2]/V.length]};
const area2=Q=>{let a=0;for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length];a+=p[0]*q[1]-q[0]*p[1]}return a/2};
const ptsS=Q=>Q.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');

/* ---------- drawing a solid ----------
   o: {fill:{pairName|faceName:colour}, op, edge, noHidden, hl:[faceName…] (bright), dim:true} */
function solidSVG(S0,vw,o={}){
 if(S0.kind=='sphere'||S0.kind=='hemi'||S0.kind=='torus')return roundSVG(S0,vw,o);
 const V2=S0.V.map(vw.P),V3d=S0.V.map(vw.r3);
 const faces=S0.F.map((f,i)=>{const Q=f.v.map(k=>V2[k]),vis=area2(Q)<-1e-6,dep=f.v.reduce((s,k)=>s+V3d[k][2],0)/f.v.length;return{f,i,Q,vis,dep}});
 /* which faces meet along each edge */
 const E=new Map();faces.forEach(F=>{const v=F.f.v;for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length],k=a<b?a+'-'+b:b+'-'+a;if(!E.has(k))E.set(k,{a,b,fs:[]});E.get(k).fs.push(F)}});
 let back='',front='',hid='',edg='';const hidE=[];
 const col=F=>(o.fill&&(o.fill[F.f.n]||o.fill[F.f.pair]))||(F.f.pair=='top'?SK.top:F.f.pair=='front'?SK.front:F.f.pair=='side'?SK.side:F.f.pair=='base'?SK.base:SK.lat);
 const opF=F=>o.hl?(o.hl.includes(F.f.n)||o.hl.includes(F.f.pair)?.5:.06):(o.op==null?.16:o.op);
 faces.slice().sort((A,B)=>A.dep-B.dep).forEach(F=>{if(!F.vis)return;front+=`<polygon points="${ptsS(F.Q)}" fill="${col(F)}" fill-opacity="${opF(F).toFixed(2)}" stroke="none"/>`});
 E.forEach(e=>{const vis=e.fs.some(F=>F.vis),smooth=e.fs.every(F=>F.f.smooth),sil=e.fs.length>1&&e.fs.some(F=>F.vis)&&e.fs.some(F=>!F.vis);
  const a=V2[e.a],b=V2[e.b],ln=(c,w,x)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x||''}/>`;
  if(smooth&&!sil)return;/* the side of a cylinder or cone has no edges, only its outline */
  if(vis)edg+=ln(o.edge||SK.edge,2.6);else if(!o.noHidden)hidE.push([e.a,e.b])});
 /* join the hidden edges into long lines, so the dashes of a curved rim do not restart at every small step */
 if(hidE.length){const adj=new Map();hidE.forEach(([a,b],i)=>{[a,b].forEach(v=>{if(!adj.has(v))adj.set(v,[]);adj.get(v).push(i)})});const used=new Set();let d='';
  hidE.forEach((e0,i0)=>{if(used.has(i0))return;used.add(i0);let path=[e0[0],e0[1]];
   for(const end of [1,0]){let v=end?path[path.length-1]:path[0];for(;;){const nx=(adj.get(v)||[]).find(i=>!used.has(i));if(nx==null)break;used.add(nx);const w=hidE[nx][0]==v?hidE[nx][1]:hidE[nx][0];if(end)path.push(w);else path.unshift(w);v=w}}
   d+='M'+path.map(k=>V2[k][0].toFixed(1)+','+V2[k][1].toFixed(1)).join(' L')});
  hid=`<path d="${d}" fill="none" stroke="${SK.hid}" stroke-width="1.8" stroke-dasharray="6 5" stroke-linejoin="round"/>`}
 return`<g class="sol">${back}${hid}${front}${edg}</g>`}
/* spheres and hemispheres: an outline, an equator (back half dashed) and a soft shine */
function roundSVG(S0,vw,o){const r=S0.r*vw.s,c=vw.P([0,0,0]),t=vw.tilt*PI/180,ry=Math.abs(r*Math.sin(t)),f=(o.fill&&o.fill.curve)||SK.curve;
 const eqF=`<path d="M${(c[0]-r).toFixed(1)},${c[1].toFixed(1)} A${r.toFixed(1)},${ry.toFixed(1)} 0 0 0 ${(c[0]+r).toFixed(1)},${c[1].toFixed(1)}" fill="none" stroke="${SK.edge}" stroke-width="2.2"/>`,
  eqB=`<path d="M${(c[0]-r).toFixed(1)},${c[1].toFixed(1)} A${r.toFixed(1)},${ry.toFixed(1)} 0 0 1 ${(c[0]+r).toFixed(1)},${c[1].toFixed(1)}" fill="none" stroke="${SK.hid}" stroke-width="1.8" stroke-dasharray="6 5"/>`;
 if(S0.kind=='torus'){const A=S0.a*vw.s,Rr=S0.r*vw.s,sn=Math.abs(Math.sin(t)),cs=Math.cos(t),ox=A+Rr,oy=A*sn+Rr*cs,ix=A-Rr,iy=Math.max(2,A*sn-Rr*cs);
  return`<g class="sol"><ellipse cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" rx="${ox.toFixed(1)}" ry="${oy.toFixed(1)}" fill="${f}" fill-opacity="${o.op==null?.2:o.op}" stroke="${SK.edge}" stroke-width="2.6"/><ellipse cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" rx="${A.toFixed(1)}" ry="${(A*sn).toFixed(1)}" fill="none" stroke="${SK.hid}" stroke-width="1.6" stroke-dasharray="6 5"/><ellipse cx="${c[0].toFixed(1)}" cy="${(c[1]-Rr*cs*.35).toFixed(1)}" rx="${ix.toFixed(1)}" ry="${iy.toFixed(1)}" fill="#fff" stroke="${SK.edge}" stroke-width="2.4"/></g>`}
 if(S0.kind=='sphere')return`<g class="sol"><circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${r.toFixed(1)}" fill="${f}" fill-opacity="${o.op==null?.16:o.op}" stroke="${SK.edge}" stroke-width="2.6"/>${eqB}${eqF}<ellipse cx="${(c[0]-r*.35).toFixed(1)}" cy="${(c[1]-r*.4).toFixed(1)}" rx="${(r*.22).toFixed(1)}" ry="${(r*.12).toFixed(1)}" fill="#fff" fill-opacity=".55"/></g>`;
 /* hemisphere, flat face up: the bowl below the rim */
 return`<g class="sol"><path d="M${(c[0]-r).toFixed(1)},${c[1].toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 0 0 ${(c[0]+r).toFixed(1)},${c[1].toFixed(1)}" fill="${f}" fill-opacity="${o.op==null?.16:o.op}" stroke="${SK.edge}" stroke-width="2.6"/><ellipse cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" rx="${r.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${(o.fill&&o.fill.top)||SK.top}" fill-opacity=".22" stroke="${SK.edge}" stroke-width="2.4"/></g>`}

/* ---------- labels ---------- */
/* a measurement along the 3D edge a→b, pushed away from the solid's centre */
function dimSVG(vw,a,b,txt,col=SK.ink,ctr,off=22){const A=vw.P(a),B=vw.P(b),m=[(A[0]+B[0])/2,(A[1]+B[1])/2],C=ctr?vw.P(ctr):vw.c;
 /* the label sits beside the edge, on the side away from the solid */
 let e=unit(sub(B,A));if(!isFinite(e[0]))e=[1,0];let u=[e[1],-e[0]];if(u[0]*(m[0]-C[0])+u[1]*(m[1]-C[1])<0)u=[-u[0],-u[1]];
 const w=String(txt).replace(/<[^>]+>/g,'').length*4.2;const p=add(m,mul(u,off+Math.abs(u[0])*w));return`<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${col}" stroke-width="4.5" stroke-linecap="round" opacity=".85"/>`+G.t(p,txt,col,15)}
const dotS=(vw,p,col=SK.ink,r=5)=>G.dot(vw.P(p),col,r);
const labS=(vw,p,t,ctr,col=SK.ink,d=16)=>{const A=vw.P(p),C=ctr?vw.P(ctr):vw.c;let u=unit(sub(A,C));if(!isFinite(u[0]))u=[0,-1];return G.t(add(A,mul(u,d)),t,col,15)};
/* the box's own measurements on three visible edges */
function boxDims(vw,B,lbl,ctr){const {l,b,h}=B.dims;lbl=lbl||{};const Cn=ctr||[l/2,h/2,b/2];
 /* choose the edges nearest the viewer so the labels sit outside the box */
 const near=p=>vw.r3(p)[2];const zf=near([0,0,b])>near([0,0,0])?b:0,xf=near([l,0,0])>near([0,0,0])?l:0;
 return(lbl.l===false?'':dimSVG(vw,[0,0,zf],[l,0,zf],lbl.l||('l = '+fmt(l)),SK.l,Cn))+(lbl.b===false?'':dimSVG(vw,[xf,0,0],[xf,0,b],lbl.b||('b = '+fmt(b)),SK.b,Cn))+(lbl.h===false?'':dimSVG(vw,[xf,0,zf],[xf,h,zf],lbl.h||('h = '+fmt(h)),SK.h,Cn))}

/* ---------- unit cubes inside a box (for volume = counting cubes) ----------
   k = how many cubes to show, filled layer by layer from the bottom */
function cubesSVG(vw,l,b,h,k){let s='';const all=[];for(let y=0;y<h;y++)for(let z=0;z<b;z++)for(let x=0;x<l;x++)all.push([x,y,z]);
 const show=all.slice(0,Math.max(0,Math.min(all.length,Math.round(k))));
 /* draw far cubes first */
 const cube=p=>({...SOL.box(1,1,1),V:SOL.box(1,1,1).V.map(v=>V3.add(v,p))});
 show.sort((p,q)=>vw.r3(V3.add(p,[.5,.5,.5]))[2]-vw.r3(V3.add(q,[.5,.5,.5]))[2]).forEach(p=>{s+=solidSVG(cube(p),vw,{op:1,noHidden:true,edge:'#fff',fill:{top:'#C7D2FE',front:'#818CF8',side:'#A5B4FC'}})});return s}

/* ---------- the net of a box: t = 0 folded, 1 flat ----------
   The bottom stays down; front, back, left, right turn out about the bottom's edges; the top rides on the back. */
function boxNet(B,t){const {l,b,h}=B.dims,a=t*PI/2;let V=B.V.map(p=>p.slice());
 const F={};B.F.forEach(f=>F[f.n]=f.v.map(k=>V[k].slice()));
 const turnF=(pts,o,d,ang)=>pts.map(p=>V3.turn(p,o,d,ang));
 F.front=turnF(F.front,[0,0,b],[1,0,0],a);F.left=turnF(F.left,[0,0,0],[0,0,1],a);F.right=turnF(F.right,[l,0,0],[0,0,1],-a);
 F.back=turnF(F.back,[0,0,0],[1,0,0],-a);
 /* top: first turn about the back's top edge, then ride with the back */
 F.top=turnF(F.top,[0,h,0],[1,0,0],-a);F.top=turnF(F.top,[0,0,0],[1,0,0],-a);
 return F}
function netSVG(B,vw,t,o={}){const F=boxNet(B,t),pair={bottom:'top',top:'top',front:'front',back:'front',left:'side',right:'side'};
 const list=Object.entries(F).map(([n,P])=>{const Q=P.map(vw.P),d=P.reduce((s,p)=>s+vw.r3(p)[2],0)/P.length;return{n,Q,d}}).sort((A,B2)=>A.d-B2.d);
 return list.map(f=>{const c=(o.fill&&(o.fill[f.n]||o.fill[pair[f.n]]))||(pair[f.n]=='top'?SK.top:pair[f.n]=='front'?SK.front:SK.side);
  return`<polygon points="${ptsS(f.Q)}" fill="${c}" fill-opacity="${o.hl?(o.hl.includes(f.n)||o.hl.includes(pair[f.n])?.5:.08):.3}" stroke="${SK.edge}" stroke-width="2.2" stroke-linejoin="round"/>`+(o.names?G.t(cen(f.Q),o.names[f.n]||'',SK.ink,13):'')}).join('')}

/* ---------- Try-it widget: turn a solid with the mouse, a finger or the arrow keys ----------
   opt = {w,h, controls, yaw, tilt, s, draw(v,vw,st) → svg, read(v,st) → html, fit(v) → {ctr, size} }
   The figure is focusable: arrows turn it, + and − zoom, Enter resets. */
function solidLab(host,opt){const W=opt.w||460,H=opt.h||320;const {svg,rd}=mk(host,{w:W,h:H,controls:(opt.controls||'')+`<p class="sl-help"><small>Drag the solid, or click it and use the arrow keys, to turn it.</small></p>`});
 const st={yaw:opt.yaw==null?32:opt.yaw,tilt:opt.tilt==null?22:opt.tilt,zoom:1};let V={};
 svg.setAttribute('tabindex','0');svg.setAttribute('role','img');svg.classList.add('sl-fig');
 const redraw=()=>{try{const f=opt.fit?opt.fit(V):{};const sz=f.size||10,s=(opt.s||Math.min(W,H)*0.52/sz)*st.zoom;
   const vw=view({yaw:st.yaw,tilt:st.tilt,s,c:f.c||[W/2,H/2+8],ctr:f.ctr||[0,0,0]});svg.innerHTML=opt.draw(V,vw,st);
   svg.setAttribute('aria-label',(opt.label?opt.label(V):'A solid')+`, turned ${Math.round(st.yaw)} degrees`);rd.innerHTML=opt.read?opt.read(V,st):''}catch(e){rd.textContent=e.message;console.error(e)}};
 let d0=null;svg.addEventListener('pointerdown',e=>{d0=[e.clientX,e.clientY,st.yaw,st.tilt];svg.setPointerCapture(e.pointerId)});
 svg.addEventListener('pointermove',e=>{if(!d0)return;st.yaw=d0[2]+(e.clientX-d0[0])*.6;st.tilt=clamp(d0[3]+(e.clientY-d0[1])*.4,-10,80);redraw()});
 ['pointerup','pointercancel'].forEach(ev=>svg.addEventListener(ev,()=>{d0=null}));
 svg.addEventListener('keydown',e=>{const k=e.key;if(k=='ArrowLeft')st.yaw-=8;else if(k=='ArrowRight')st.yaw+=8;else if(k=='ArrowUp')st.tilt=clamp(st.tilt+6,-10,80);else if(k=='ArrowDown')st.tilt=clamp(st.tilt-6,-10,80);
  else if(k=='+'||k=='=')st.zoom=clamp(st.zoom*1.1,.5,2);else if(k=='-')st.zoom=clamp(st.zoom/1.1,.5,2);else if(k=='Enter'){st.yaw=opt.yaw==null?32:opt.yaw;st.tilt=opt.tilt==null?22:opt.tilt;st.zoom=1}else return;e.preventDefault();redraw()});
 live(host,v=>{V=v;redraw()});return{redraw,st,svg}}
Object.assign(window,{SK,V3,SOL,view,fitView,solPts,outward,solCtr,solidSVG,roundSVG,dimSVG,dotS,labS,boxDims,cubesSVG,boxNet,netSVG,solidLab});
