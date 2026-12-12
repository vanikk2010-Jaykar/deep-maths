'use strict';
/* =====================================================================
   Surface area and volume – 1 (Grade 7 · IIT Foundation)
   Chapter kit: figure builders used by lessons, questions and movies,
   and the chapter's words on shared pages (TXT).
   Every figure is computed from the measurements given.
   ===================================================================== */
{
/* a figure for fig(): an SVG drawing in the usual figure frame */
const SF=(svg,w=300,h=236)=>({w,h,c:[],p:{},raw:svg});
/* a labelled box: o = {lbl:{l,b,h}|false, hl:[faces], fill, yaw, tilt, extra(vw,B)} */
const fBox=(l,b,h,o={})=>{const B=SOL.box(l,b,h),w=o.w||300,H=o.h||236,vw=fitView(o.fitPts||B.V,w,H,{yaw:o.yaw,tilt:o.tilt,pad:o.pad||46});
 return SF(solidSVG(B,vw,{hl:o.hl,fill:o.fill,op:o.op})+(o.lbl===false?'':boxDims(vw,B,o.lbl))+(o.extra?o.extra(vw,B):''),w,H)};
const fSol=(S0,o={})=>{const w=o.w||300,H=o.h||236,vw=fitView(solPts(S0),w,H,{yaw:o.yaw,tilt:o.tilt,pad:o.pad||40});return SF(solidSVG(S0,vw,{hl:o.hl,fill:o.fill,op:o.op})+(o.extra?o.extra(vw,S0):''),w,H)};
/* the net of a box, flat, with each face's measurements */
const fNet=(l,b,h,o={})=>{const B=SOL.box(l,b,h),F=boxNet(B,1),all=Object.values(F).flat(),w=o.w||300,H=o.h||236,vw=fitView(all,w,H,{yaw:0,tilt:90,pad:o.pad||18});
 return SF(netSVG(B,vw,1,{hl:o.hl,names:o.names,fill:o.fill}),w,H)};
/* a regular polygon base for prisms and pyramids (circumradius from the side a) */
const ngonSide=(n,a,a0)=>SOL.ngon(n,a/(2*Math.sin(PI/n)),a0==null?-90+180/n:a0);
const pName=n=>({3:'triangular',4:'square',5:'pentagonal',6:'hexagonal',7:'heptagonal',8:'octagonal'}[n]||n+'-sided');
const polyName=n=>({3:'triangle',4:'quadrilateral',5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon'}[n]||n+'-gon');
/* ---------- round solids with their measurements ----------
   lbl: {r,h,l,R} texts (false to hide one); o: {w,h,yaw,tilt,op,fill,extra} */
const YAW=32;
const rimPt=(vw,r,y,side=1)=>{const t=vw.yaw*PI/180;return[side*r*Math.cos(t),y,-side*r*Math.sin(t)]};
const roundFig=(S0,pts,o,lab)=>{const w=o.w||300,H=o.h||236,vw=fitView(o.fitPts||pts,w,H,{yaw:o.yaw==null?YAW:o.yaw,tilt:o.tilt==null?22:o.tilt,pad:o.pad||44});return SF(solidSVG(S0,vw,{op:o.op,fill:o.fill,hl:o.hl})+(lab?lab(vw):'')+(o.extra?o.extra(vw,S0):''),w,H)};
const fCyl=(r,h,lbl={},o={})=>{const S0=SOL.cylinder(r,h);return roundFig(S0,S0.V,o,vw=>{const c=[0,h/2,0];let s='';
 if(lbl.r!==false){s+=G.dot(vw.P([0,h,0]),SK.ink,4)+dimSVG(vw,[0,h,0],rimPt(vw,r,h,-1),lbl.r||'r',SK.r,[0,h+1,0],14)}
 if(lbl.h!==false)s+=dimSVG(vw,rimPt(vw,r,0,1),rimPt(vw,r,h,1),lbl.h||'h',SK.h,c);return s})};
const fCone=(r,h,lbl={},o={})=>{const S0=SOL.cone(r,h);return roundFig(S0,S0.V,o,vw=>{let s='';const c=[0,h/2,0];
 if(lbl.h!==false)s+=G.dash(vw.P([0,0,0]),vw.P([0,h,0]),1,SK.h,2.6)+G.t(add(vw.P([0,h*.45,0]),[12,0]),lbl.h||'h',SK.h,14)+G.dot(vw.P([0,0,0]),SK.ink,4);
 if(lbl.r!==false)s+=dimSVG(vw,[0,0,0],rimPt(vw,r,0,-1),lbl.r||'r',SK.r,[0,-1,0],14);
 if(lbl.l!==false)s+=dimSVG(vw,rimPt(vw,r,0,1),[0,h,0],lbl.l||'l',SK.sl,c);return s})};
const fSph=(r,lbl={},o={})=>{const S0=SOL.sphere(r);return roundFig(S0,solPts(S0),o,vw=>lbl.r===false?'':G.dot(vw.P([0,0,0]),SK.ink,4)+G.seg(vw.P([0,0,0]),add(vw.P([0,0,0]),[r*vw.s,0]),1,SK.r,4)+G.t(add(vw.P([0,0,0]),[r*vw.s/2,-12]),lbl.r||'r',SK.r,14))};
const fHemi=(r,lbl={},o={})=>{const S0=SOL.hemi(r);return roundFig(S0,solPts(S0),o,vw=>lbl.r===false?'':G.dot(vw.P([0,0,0]),SK.ink,4)+G.seg(vw.P([0,0,0]),add(vw.P([0,0,0]),[r*vw.s,0]),1,SK.r,4)+G.t(add(vw.P([0,0,0]),[r*vw.s/2,-12]),lbl.r||'r',SK.r,14))};
/* a pipe: outer radius R, inner radius r, length h (standing up) */
const fPipe=(R,r,h,lbl={},o={})=>{const S0=SOL.cylinder(R,h);return roundFig(S0,S0.V,o,vw=>{const I=SOL.ngon(56,r,0).map(p=>vw.P([p[0],h,p[1]]));let s=`<polygon points="${I.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="#fff" stroke="${SK.edge}" stroke-width="2.2"/>`;
 if(lbl.R!==false)s+=dimSVG(vw,[0,h,0],rimPt(vw,R,h,-1),'',SK.r,[0,h+1,0],0)+G.t(add(vw.P(rimPt(vw,R,h,-1)),[-14,-10]),lbl.R||'R',SK.r,14);
 if(lbl.r!==false)s+=G.seg(vw.P([0,h,0]),vw.P(rimPt(vw,r,h,1)),1,SK.b,3.5)+G.t(add(vw.P([0,h,0]),[r*vw.s/2,-10]),lbl.r||'r',SK.b,14)+G.dot(vw.P([0,h,0]),SK.ink,3.5);
 if(lbl.h!==false)s+=dimSVG(vw,rimPt(vw,R,0,1),rimPt(vw,R,h,1),lbl.h||'h',SK.h,[0,h/2,0]);return s})};
const fFrust=(R,r,h,lbl={},o={})=>{const S0=SOL.frustum(R,r,h);return roundFig(S0,S0.V,o,vw=>{let s='';
 if(lbl.R!==false)s+=dimSVG(vw,[0,h,0],rimPt(vw,R,h,-1),lbl.R||'R',SK.r,[0,h+1,0],14);
 if(lbl.r!==false)s+=dimSVG(vw,[0,0,0],rimPt(vw,r,0,-1),lbl.r||'r',SK.b,[0,-1,0],14);
 if(lbl.l!==false)s+=dimSVG(vw,rimPt(vw,r,0,1),rimPt(vw,R,h,1),lbl.l||'l',SK.sl,[0,h/2,0]);
 if(lbl.h!==false)s+=G.dash(vw.P([0,0,0]),vw.P([0,h,0]),1,SK.h,2.4)+G.t(add(vw.P([0,h*.5,0]),[12,0]),lbl.h||'h',SK.h,14);return s})};
const fTorus=(R,a,lbl={},o={})=>{const S0=SOL.torus(R,a);return roundFig(S0,solPts(S0),Object.assign({tilt:35},o),vw=>{if(lbl===false)return'';const c=vw.P([0,0,0]);return G.dot(c,SK.ink,4)+G.seg(c,add(c,[a*vw.s,0]),1,SK.sl,3)+G.t(add(c,[a*vw.s/2,14]),lbl.a||'a',SK.sl,14)})};
Object.assign(window,{SVF:SF,fBox,fSol,fNet,ngonSide,pName,polyName,fCyl,fCone,fSph,fHemi,fPipe,fFrust,fTorus,rimPt});
}
topicPack('sav7',()=>{
 Object.assign(TXT,{name:'Surface area and volume – 1',
  hero:'Let’s learn surface area and volume, one idea at a time.',
  lead:'Turn every solid, unfold it, fill it with cubes, and see <em>why</em> each formula is true. By the end you will solve every question in your book’s Surface Area and Volume chapter — Level I, II and III — on your own.',
  legend:'<b>Colour code used in every solid:</b><span><i style="background:var(--sk-l,#4F46E5)"></i>length</span><span><i style="background:var(--sk-b,#10B981)"></i>breadth</span><span><i style="background:var(--sk-h,#F4634E)"></i>height</span><span><i style="background:var(--sk-r,#7C3AED)"></i>radius</span><span><i style="background:var(--sk-sl,#F59E0B)"></i>slant height</span>',
  lab:'',
  practice:'Every question from your book’s Surface Area and Volume chapter (Level I, II, III · Teacher Task and Student Task), plus extra practice. Filter by module, level, format or task. Stuck? Tap <b>🧠 Reveal next thought</b>.',
  revise:'All the formulas of surface area and volume in one place — the rule, a picture, a memory trick and how to spot it. Perfect for the night before the exam. Tick “I know this” as you go, or hide the answers to test yourself.',
  ask:'Ask Asha Ma’am anything about surface area and volume',askPh:'Ask anything about surface area and volume — or say “test me on my weakest topic”',
  starters:['Plan my practice for today','Test me on my weakest property','Why is the volume of a cuboid l × b × h?','What is the difference between lateral and total surface area?','How many faces, edges and vertices does a hexagonal prism have?']});
});
