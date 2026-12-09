'use strict';
/* ===== Concept videos (MP4) — shown on the matching concept screen and on the Video shelf ===== */
const VIDEOS=[
 {k:'m3c1',src:'videos/pi.mp4',t:'Unrolling a wheel: where π comes from',c:'A wheel rolls one turn; its rim lies flat on a ruler. Three diameters and a bit fit along it.',m:3},
 {k:'m3c5',src:'videos/area.mp4',t:'Area of a circle = πr²',c:'Cut a circle into 8, 16, then 48 slices and line them up into a rectangle πr long and r wide.',m:3},
 {k:'m5c1',src:'videos/centre.mp4',t:'Why the angle at the centre is double',c:'Two isosceles triangles and the exterior-angle rule, slowly, with captions.',m:5},
 {k:'m5c3',src:'videos/semicircle.mp4',t:'The angle in a semicircle is 90°',c:'P travels round the circle while the angle stays exactly 90°.',m:5},
 {k:'m7c1',src:'videos/tangent.mp4',t:'A secant turns into a tangent',c:'Two crossing points merge into one, and the tangent meets the radius at 90°.',m:7}];
MODS.forEach(m=>CM[m.n].forEach((c,i)=>{const k='m'+m.n+'c'+(i+1);if(!VIDEOS.some(v=>v.k==k))VIDEOS.push({k,src:'videos/'+k+'.mp4',t:c[0],c:(LAY[k]&&LAY[k].say)||'',m:m.n})}));
VIDEOS.forEach(v=>{if(!v.src.includes('/m'))v.src='videos/'+v.k+'.mp4'});
VIDEOS.sort((a,b)=>a.k<b.k?-1:1);(globalThis.TOOLS||[]).filter(x=>!x.novid).forEach(x=>VIDEOS.push({k:x.k,src:'videos/'+x.k+'.mp4',t:'Tool: '+x.t,c:x.say,m:0}));VIDEOS.unshift({k:'read',src:'videos/read.mp4',t:'How to read a circle figure',c:'What every dot, line, square and dash in a question figure means.',m:0});
const VIDC={};VIDEOS.forEach(v=>VIDC[v.k]=[v.src,'Video: '+v.t,v.c]);
WG.videoShelf=h=>{h.innerHTML=`<div class="vshelf">${VIDEOS.map(v=>`<div class="card vcard"><span class="chip">${v.m?'Module '+v.m:'Start here'}</span><h4 style="font-family:Inter;margin:.4em 0 .2em">🎥 ${v.t}</h4><p style="margin:0 0 .6em;color:#6B6B85;font-size:.92rem">${v.c}</p><div data-w="video" data-src="${v.src}" data-title="${v.t}"></div>${v.m?`<a class="btn alt sm" href="#m${v.m}-${v.k.replace(/^m\d/,'')}" style="margin-top:8px">Go to this concept →</a>`:v.k.startsWith('tool')?`<a class="btn alt sm" href="#start-tools" style="margin-top:8px">Go to Tools →</a>`:''}</div>`).join('')}</div>`;mountAll(h)};
