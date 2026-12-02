'use strict';
/* =====================================================================
   Circle kit: helpers for movies and Try-it widgets.
   Angles are in degrees, measured anticlockwise (maths convention, y up on screen).
   ===================================================================== */
const CK={circ:'#7C3AED',rad:'#10B981',chord:'#4F46E5',arc:'#F59E0B',tan:'#0EA5E9',ang:'#F4634E',ink:'#1B1B2F',mute:'#8A8AA3',fill:'#7C3AED'};
const on=(c,r,a)=>[c[0]+r*Math.cos(rad(a)),c[1]-r*Math.sin(rad(a))];
const angOf=(c,p)=>{let a=deg(Math.atan2(c[1]-p[1],p[0]-c[0]));return(a+360)%360};
const nrm=a=>((a%360)+360)%360;
/* arc from angle a0 sweeping by sw degrees (positive = anticlockwise) */
const arcD=(c,r,a0,sw)=>{if(Math.abs(sw)>=359.99){const p=on(c,r,a0),q=on(c,r,a0+180);return`M${p[0].toFixed(1)},${p[1].toFixed(1)} A${r},${r} 0 1 ${sw>0?0:1} ${q[0].toFixed(1)},${q[1].toFixed(1)} A${r},${r} 0 1 ${sw>0?0:1} ${p[0].toFixed(1)},${p[1].toFixed(1)}`}
 const p=on(c,r,a0),q=on(c,r,a0+sw);return`M${p[0].toFixed(1)},${p[1].toFixed(1)} A${r},${r} 0 ${Math.abs(sw)>180?1:0} ${sw>0?0:1} ${q[0].toFixed(1)},${q[1].toFixed(1)}`};
const K={
 circle:(c,r,amt=1,col=CK.circ,w=4,a0=90,ex='')=>amt<=0?'':`<path d="${arcD(c,r,a0,360*Math.min(1,amt))}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`,
 disc:(c,r,col=CK.fill,op=.08)=>`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${r}" fill="${col}" fill-opacity="${op}"/>`,
 arc:(c,r,a0,sw,col=CK.arc,w=7,op=1)=>`<path d="${arcD(c,r,a0,sw)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`,
 sector:(c,r,a0,sw,col=CK.arc,op=.35)=>`<path d="M${c[0].toFixed(1)},${c[1].toFixed(1)} L${arcD(c,r,a0,sw).slice(1)} Z" fill="${col}" fill-opacity="${op}"/>`,
 segment:(c,r,a0,sw,col=CK.arc,op=.35)=>`<path d="${arcD(c,r,a0,sw)} Z" fill="${col}" fill-opacity="${op}"/>`,
 /* angle mark at V between rays to A and B; lbl placed on the bisector */
 ang:(V,A,B,lbl='',amt=1,r=28,col=CK.ang,refl=false)=>{if(amt<=0)return'';const a1=Math.atan2(A[1]-V[1],A[0]-V[0]),a2=Math.atan2(B[1]-V[1],B[0]-V[0]);let d=a2-a1;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;if(refl)d=d>0?d-2*PI:d+2*PI;
  let s=S.arcRaw(V,a1,d*amt,r,col,.22);if(lbl&&amt>=.6){const m=a1+d/2,R=r+(String(lbl).replace(/<[^>]+>/g,'').length>3?20:14);s+=G.fade(G.t([V[0]+R*Math.cos(m),V[1]+R*Math.sin(m)],lbl,col,15),clamp((amt-.6)/.4,0,1))}return s},
 lab:(p,c,t,d=18,col=CK.ink)=>{const u=dist(p,c)<1?[0,-1]:unit(sub(p,c));return G.t(add(p,mul(u,d)),t,col,17)},
 pt:(p,col=CK.ink,r=5.5)=>G.dot(p,col,r),
 cen:(c,amt=1,nm='O')=>G.fade(G.dot(c,CK.ink,6)+G.t([c[0]+14,c[1]+16],nm,CK.ink,16),amt),
 /* compass: pivot at c, pencil at angle a */
 compass:(c,r,a)=>{const p=on(c,r,a),m=add(mid(c,p),mul([Math.cos(rad(a+90)),-Math.sin(rad(a+90))],-r*.45));return`<g opacity=".95"><line x1="${c[0]}" y1="${c[1]}" x2="${m[0].toFixed(1)}" y2="${m[1].toFixed(1)}" stroke="#64748B" stroke-width="5" stroke-linecap="round"/><line x1="${m[0].toFixed(1)}" y1="${m[1].toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="#64748B" stroke-width="5" stroke-linecap="round"/><circle cx="${m[0].toFixed(1)}" cy="${m[1].toFixed(1)}" r="7" fill="#334155"/><circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#334155"/>${G.dot(p,'#F59E0B',5)}</g>`},
 len:(a,b,t,col='#475569',off=14)=>{const m=mid(a,b),u=unit(sub(b,a)),n=[u[1],-u[0]];return G.t(add(m,mul(n,off)),t,col,15)},
 line:(a,b,col=CK.tan,w=4,ext=60)=>{const u=unit(sub(b,a));return G.seg(sub(a,mul(u,ext)),add(b,mul(u,ext)),1,col,w)}
};
/* ---------- Try-it widget factory: draggable points on (or off) a circle ----------
   opt = {w,h,c,r, pts:{A:{a:deg}|{p:[x,y]}|{a:deg,free:true}}, controls, draw(P,v,S), read(P,v), fix(name,p,P) } */
function circLab(host,opt){const W=opt.w||460,H=opt.h||320,c=opt.c||[230,160],R=opt.r||110;
 const {svg,rd}=mk(host,{w:W,h:H,controls:opt.controls||''});const P={},vals0={};
 Object.entries(opt.pts||{}).forEach(([n,s])=>{P[n]=s.p?s.p.slice():on(c,R*(s.k||1),s.a)});
 let V={};const redraw=()=>{try{svg.innerHTML=opt.draw(P,V,{c,R})+Object.keys(opt.pts||{}).filter(n=>!opt.pts[n].lock).map(n=>S.hd(P[n],opt.pts[n].col||CK.ink)).join('');rd.innerHTML=opt.read?opt.read(P,V,{c,R}):''}catch(e){rd.textContent=e.message;console.error(e)}};
 drag(svg,P,Object.keys(opt.pts||{}).filter(n=>!opt.pts[n].lock),()=>redraw(),(n,p)=>{const s=opt.pts[n];if(opt.fix)return opt.fix(n,p,P,{c,R});if(s.free)return p;return on(c,R*(s.k||1),angOf(c,p))});
 live(host,v=>{V=v;if(opt.onVals)opt.onVals(v,P,{c,R});redraw()});return{P,redraw,svg}}
const fmt=x=>{const r=Math.round(x*10)/10;return(Math.abs(r-Math.round(r))<1e-9?Math.round(r):r).toString()};
const dg=x=>fmt(x)+'°';
/* inscribed / central angle helpers */
const angAt=(V,A,B)=>ang3(V,A,B);
const chip=(t,ok)=>`<span class="bd ${ok===undefined?'nt':ok?'on':'off'}">${t}</span>`;
