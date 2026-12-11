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
const fBox=(l,b,h,o={})=>{const B=SOL.box(l,b,h),w=o.w||300,H=o.h||236,vw=fitView(B.V,w,H,{yaw:o.yaw,tilt:o.tilt,pad:o.pad||46});
 return SF(solidSVG(B,vw,{hl:o.hl,fill:o.fill,op:o.op})+(o.lbl===false?'':boxDims(vw,B,o.lbl))+(o.extra?o.extra(vw,B):''),w,H)};
const fSol=(S0,o={})=>{const w=o.w||300,H=o.h||236,vw=fitView(solPts(S0),w,H,{yaw:o.yaw,tilt:o.tilt,pad:o.pad||40});return SF(solidSVG(S0,vw,{hl:o.hl,fill:o.fill,op:o.op})+(o.extra?o.extra(vw,S0):''),w,H)};
/* the net of a box, flat, with each face's measurements */
const fNet=(l,b,h,o={})=>{const B=SOL.box(l,b,h),F=boxNet(B,1),all=Object.values(F).flat(),w=o.w||300,H=o.h||236,vw=fitView(all,w,H,{yaw:0,tilt:90,pad:o.pad||18});
 return SF(netSVG(B,vw,1,{hl:o.hl,names:o.names,fill:o.fill}),w,H)};
/* a regular polygon base for prisms and pyramids (circumradius from the side a) */
const ngonSide=(n,a,a0)=>SOL.ngon(n,a/(2*Math.sin(PI/n)),a0==null?-90+180/n:a0);
const pName=n=>({3:'triangular',4:'square',5:'pentagonal',6:'hexagonal',7:'heptagonal',8:'octagonal'}[n]||n+'-sided');
const polyName=n=>({3:'triangle',4:'quadrilateral',5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon'}[n]||n+'-gon');
Object.assign(window,{SF,fBox,fSol,fNet,ngonSide,pName,polyName});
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
