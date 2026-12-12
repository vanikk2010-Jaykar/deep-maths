'use strict';
/* =====================================================================
   Chapter map: Geometry, Grades 6 to 10. Every chapter is one entry.
   Chapters of the same family share a colour (FAM), so the site stays
   calm as chapters are added. To add a chapter's content, set
   status:'live' and home to its first page (see README.md).
   ===================================================================== */
const FAM={
 lines:{n:'Lines, angles and shapes',hue:'#C27C00',tint:'#FFF1D1',deep:'#4D3100',glyph:'angle'},
 tri:{n:'Triangles',hue:'#2E8B47',tint:'#E2F3E6',deep:'#10391B',glyph:'tri'},
 quad:{n:'Quadrilaterals and polygons',hue:'#DD5A22',tint:'#FDE8DE',deep:'#561F06',glyph:'quad'},
 circ:{n:'Circles',hue:'#D6336C',tint:'#FCE4EC',deep:'#5A0F2B',glyph:'circle'},
 coord:{n:'Coordinate geometry',hue:'#0E8A8C',tint:'#DCF2F2',deep:'#063A3B',glyph:'axes'},
 mens:{n:'Measurement: area and volume',hue:'#7A4DB6',tint:'#EEE6F8',deep:'#2D1850',glyph:'cube'},
 trig:{n:'Trigonometry',hue:'#B04A33',tint:'#F7E4DF',deep:'#461B10',glyph:'trig'},
 build:{n:'Constructions and symmetry',hue:'#5F7A14',tint:'#ECF2D8',deep:'#263208',glyph:'compass'}};
const CHAPTERS=[
 {id:'basics',g:6,f:'lines',name:'Basic geometrical ideas',covers:['Points, lines, rays and segments','Curves and polygons','Angles and their parts','Circles: centre, radius, diameter']},
 {id:'shapes',g:6,f:'lines',name:'Understanding elementary shapes',covers:['Measuring line segments','Types of angles','Perpendicular lines','Classifying triangles and quadrilaterals']},
 {id:'sym6',g:6,f:'build',name:'Symmetry',covers:['Lines of symmetry','Reflection','Symmetry in letters and shapes']},
 {id:'cons6',g:6,f:'build',name:'Practical geometry',covers:['Constructing a circle','Copying a segment','Perpendicular bisector','Constructing angles']},
 {id:'mens6',g:6,f:'mens',name:'Perimeter and area',covers:['Perimeter of shapes','Area by counting squares','Area of rectangles and squares']},
 {id:'lines7',g:7,f:'lines',name:'Lines and angles',covers:['Complementary and supplementary angles','Linear pairs and vertically opposite angles','Parallel lines and transversals']},
 {id:'tri7',g:7,f:'tri',name:'Triangles and their properties',covers:['Angle sum property','Exterior angle property','Isosceles and equilateral triangles','Pythagoras theorem']},
 {id:'cong7',g:7,f:'tri',name:'Congruence of triangles',covers:['SSS, SAS, ASA and RHS','Congruent parts','Using congruence in figures']},
 {id:'circles',g:7,f:'circ',name:'Circles',grades:'Grade 7 · IIT Foundation',status:'live',home:'#home',covers:['Parts of a circle, chords and arcs','Circumference and area','Chord properties','Angles in a circle','Cyclic quadrilaterals','Tangents']},
 {id:'sav7',g:7,f:'mens',name:'Surface area and volume – 1',grades:'Grade 7 · IIT Foundation',status:'soon',pilot:'Modules 1 to 7',home:'#sav7-home',files:['topics/sav7/kit.js','topics/sav7/m1.js','topics/sav7/m1d.js','topics/sav7/m2.js','topics/sav7/m2d.js','topics/sav7/m3.js','topics/sav7/m3d.js','topics/sav7/m4.js','topics/sav7/m4d.js','topics/sav7/m5.js','topics/sav7/m5d.js','topics/sav7/m6.js','topics/sav7/m6d.js','topics/sav7/m7.js','topics/sav7/m7d.js','topics/sav7/gen.js','topics/sav7/gen2.js','topics/sav7/bank.js','topics/sav7/bank2.js','topics/sav7/pages.js','topics/sav7/teach.js','topics/sav7/start.js','topics/sav7/mis.js'],pages:['start','trial','lab','games','teacher','lessons','activities','qsets','map','relations','which','explore','ready','pretest'],covers:['Solids: faces, edges and vertices; prisms, pyramids, cylinders, cones and spheres','Cuboid and cube: surface area, volume and diagonal','Boxes, walls, tanks and bricks','Prisms','Cylinders and pipes','Cones','Spheres and hemispheres; melting and recasting']},
 {id:'mens7',g:7,f:'mens',name:'Perimeter and area',covers:['Area of parallelograms and triangles','Circumference and area of a circle','Paths and borders']},
 {id:'quad8',g:8,f:'quad',name:'Understanding quadrilaterals',covers:['Polygons and their angle sums','Parallelogram, rhombus, rectangle, square','Kite and trapezium']},
 {id:'cons8',g:8,f:'build',name:'Practical geometry',covers:['Constructing quadrilaterals','Special cases']},
 {id:'solid8',g:8,f:'mens',name:'Visualising solid shapes',covers:['Faces, edges and vertices','Nets of solids','Views of 3-D shapes']},
 {id:'mens8',g:8,f:'mens',name:'Mensuration',covers:['Area of trapezium and polygons','Surface area of cube, cuboid, cylinder','Volume']},
 {id:'coord8',g:8,f:'coord',name:'Introduction to graphs',covers:['Plotting points','Reading line graphs','Linear graphs']},
 {id:'euclid9',g:9,f:'lines',name:'Euclid’s geometry',covers:['Axioms and postulates','Definitions','Proof as reasoning']},
 {id:'lines9',g:9,f:'lines',name:'Lines and angles',covers:['Pairs of angles','Parallel lines and a transversal','Angle sum of a triangle (proof)']},
 {id:'tri9',g:9,f:'tri',name:'Triangles',covers:['Congruence rules with proof','Properties of isosceles triangles','Inequalities in a triangle']},
 {id:'quad9',g:9,f:'quad',name:'Quadrilaterals',covers:['Properties of a parallelogram','Mid-point theorem']},
 {id:'coord9',g:9,f:'coord',name:'Coordinate geometry',covers:['Cartesian system','Quadrants','Plotting points']},
 {id:'heron9',g:9,f:'mens',name:'Heron’s formula',covers:['Area of a triangle from its sides','Area of quadrilaterals']},
 {id:'sa9',g:9,f:'mens',name:'Surface areas and volumes',covers:['Cone and sphere','Hemisphere','Volume of solids']},
 {id:'sim10',g:10,f:'tri',name:'Triangles: similarity',covers:['Similar figures','Basic proportionality theorem','Criteria for similarity']},
 {id:'coord10',g:10,f:'coord',name:'Coordinate geometry',covers:['Distance formula','Section formula','Midpoint']},
 {id:'trig10',g:10,f:'trig',name:'Introduction to trigonometry',covers:['Trigonometric ratios','Ratios of special angles','Identities']},
 {id:'height10',g:10,f:'trig',name:'Heights and distances',covers:['Angle of elevation and depression','Solving real problems']},
 {id:'arc10',g:10,f:'mens',name:'Areas related to circles',covers:['Area of sector and segment','Combinations of figures']},
 {id:'sv10',g:10,f:'mens',name:'Surface areas and volumes',covers:['Combinations of solids','Converting one solid to another']}];
CHAPTERS.forEach(c=>{const F=FAM[c.f];Object.assign(c,{hue:F.hue,tint:F.tint,deep:F.deep,glyph:F.glyph,status:c.status||(['tri7','quad8'].includes(c.id)?'soon':'planned'),grade:c.grades||'Grade '+c.g})});
const TOPICS=CHAPTERS;   /* older code calls them topics */
const TOPIC=id=>CHAPTERS.find(t=>t.id==id)||CHAPTERS.find(t=>t.id=='circles');
/* the open chapter (topic.js); before any switch, the saved one if it is live */
const curTopic=()=>TOPIC(typeof TPK!='undefined'&&TPK.cur?TPK.cur:ST.topic&&TOPIC(ST.topic).status=='live'?ST.topic:'circles');
function topicGlyph(g,c){const s=`stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
 return{circle:`<circle cx="24" cy="24" r="15" ${s}/><path d="M24 24L36 15" ${s}/><circle cx="24" cy="24" r="2.4" fill="${c}"/>`,
  axes:`<path d="M8 40V8M8 40h32" ${s}/><circle cx="30" cy="16" r="3" fill="${c}"/><path d="M8 16h22M30 40V16" ${s} stroke-dasharray="3 3" opacity=".6"/>`,
  quad:`<path d="M12 36L17 12h22l-5 24z" ${s}/>`,
  tri:`<path d="M24 9L40 37H8z" ${s}/><path d="M33 37a9 9 0 0 1 2.6-6.3" ${s} opacity=".7"/>`,
  angle:`<path d="M8 38H40M8 38L34 12" ${s}/><path d="M20 38a12 12 0 0 0-3.5-8.5" ${s} opacity=".7"/>`,
  cube:`<path d="M10 17l14-7 14 7v16l-14 7-14-7z" ${s}/><path d="M10 17l14 7 14-7M24 24v16" ${s} opacity=".7"/>`,
  trig:`<path d="M8 38H40V12z" ${s}/><path d="M34 38v-6h6" ${s} opacity=".7"/><path d="M17 38a9 9 0 0 0-1.6-5" ${s}/>`,
  compass:`<path d="M24 8l-9 30M24 8l9 30M18 26h12" ${s}/><circle cx="24" cy="8" r="2.4" fill="${c}"/>`}[g]||''}
function applyTopic(t){t=t||curTopic();const r=document.documentElement.style;
 r.setProperty('--tp',t.hue);r.setProperty('--tp-tint',t.tint);r.setProperty('--tp-deep',t.deep);
 r.setProperty('--side',t.hue);r.setProperty('--soft',t.tint);r.setProperty('--band',t.deep);document.body.dataset.topic=t.id}
function openChapter(id){const t=TOPIC(id);if(t.status!='live'){location.hash='chapter-'+id;return}
 ST.topic=t.id;ST.welcomed=1;save();location.hash=t.id=='circles'?'circles-'+t.home.slice(1):t.home.slice(1);setTimeout(()=>{if(!ST.toured&&typeof tourStart=='function')tourStart()},700)}

/* ---------- the chapters page ---------- */
function chaptersView(){if(typeof mockStop=='function')mockStop();ST.welcomed=1;save();
 const pct=t=>t.status!='live'?0:t.id==(typeof TPK!='undefined'?TPK.cur:'circles')?MODS.reduce((s,m)=>s+modPct(m.n),0)/(MODS.length||1):(typeof tpPct=='function'?tpPct(t.id):0);const cur=ST.topic&&TOPIC(ST.topic);
 const grades=[6,7,8,9,10];
 VW().innerHTML=`<section class="npg chp"><header class="ph"><h1>Geometry, Grade 6 to 10</h1><p>One journey, from points and lines to circles and trigonometry. Each chapter builds the ideas the next one needs. Pick the chapter you are studying now.</p></header>
 <div class="chp-key">${Object.values(FAM).map(F=>`<span style="--h:${F.hue};--t:${F.tint}"><i></i>${F.n}</span>`).join('')}</div>
 <section class="chp-g chp-now"><h2><span>Available now</span></h2><div class="chp-row">${CHAPTERS.filter(c=>c.status=='live').map(t=>{const p=pct(t);return`<button class="chp-c live" data-ch="${t.id}" style="--h:${t.hue};--t:${t.tint};--d:${t.deep}"><span class="chp-ic"><svg viewBox="0 0 48 48" aria-hidden="true">${topicGlyph(t.glyph,t.hue)}</svg></span><span class="chp-t"><b>${t.name}</b><small>${t.grades} · ${p>0?Math.round(p*100)+'% done':'ready to start'}</small><span class="chp-bar"><i style="width:${Math.round(p*100)}%"></i></span></span><span class="chp-go">${p>0?'Continue':'Start'}</span></button>`}).join('')}</div></section>
 ${grades.map(g=>{const L=CHAPTERS.filter(c=>c.g==g||(c.id=='circles'&&g==7));return`<section class="chp-g"><h2><span>Grade ${g}</span><small>${L.some(c=>c.status=='live')?'':L.some(c=>c.status=='soon')?'some coming soon':'planned'}</small></h2>
  <div class="chp-row">${L.map(t=>{const live=t.status=='live',p=pct(t);return`<button class="chp-c ${live?'live':'soon'} ${t.status=='planned'?'plan':''} ${cur&&cur.id==t.id?'cur':''}" data-ch="${t.id}" style="--h:${t.hue};--t:${t.tint};--d:${t.deep}">
   <span class="chp-ic"><svg viewBox="0 0 48 48" aria-hidden="true">${topicGlyph(t.glyph,t.hue)}</svg></span>
   <span class="chp-t"><b>${t.name}</b><small>${live?(t.grades||'')+(p>0?' · '+Math.round(p*100)+'% done':' · ready to start'):t.status=='soon'?'Coming soon':'Planned'}</small>${live?`<span class="chp-bar"><i style="width:${Math.round(p*100)}%"></i></span>`:''}</span>
   <span class="chp-go">${live?(p>0?'Continue':'Start'):'Preview'}</span></button>`}).join('')}</div></section>`}).join('')}</section>`;
 VW().onclick=e=>{const b=e.target.closest('[data-ch]');if(b){VW().onclick=null;openChapter(b.dataset.ch)}}}
function chapterPreview(id){const t=TOPIC(id);if(t.id!=id)return chaptersView();
 VW().innerHTML=`<section class="npg chpv" style="--h:${t.hue};--t:${t.tint};--d:${t.deep}"><div class="chpv-h"><svg viewBox="0 0 48 48" aria-hidden="true">${topicGlyph(t.glyph,t.hue)}</svg><div><p>${t.grade} · ${FAM[t.f].n}</p><h1>${t.name}</h1></div></div>
  <p class="chpv-s">${t.status=='soon'?'This chapter is being built now.':'This chapter is planned: it is not built yet.'} It will be taught the same way as Circles: watch it, drag it, try it, and ask Asha Ma’am, with its own mistakes check and practice.</p>
  <h2>What it will cover</h2><ul class="chpv-l">${t.covers.map(x=>`<li>${x}</li>`).join('')}</ul>
  ${t.pilot?`<p class="chpv-s"><b>Ready to try:</b> ${t.pilot}. The rest is being built.</p>`:''}
  <div class="rowb">${t.pilot?`<a class="btn" href="${t.home}">Try ${t.pilot}</a>`:''}<a class="btn${t.pilot?' alt':''}" href="#chapters">Back to all chapters</a><button class="btn alt" data-ch="circles">Learn Circles now</button></div></section>`;
 VW().onclick=e=>{const b=e.target.closest('[data-ch]');if(b){VW().onclick=null;openChapter(b.dataset.ch)}}}
const topicsView=chaptersView;
