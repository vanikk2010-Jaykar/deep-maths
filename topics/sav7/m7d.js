'use strict';
/* ================= SURFACE AREA AND VOLUME – 1 · MODULE 7 · the full lessons ================= */
topicPack('sav7',()=>{
const sm={w:220,h:170};
const sp=(r,lbl,o)=>fSph(r,{r:lbl},o||{});
const hm=(r,lbl,o)=>fHemi(r,{r:lbl},o||{});
const ballCyl=(o={})=>SVF((()=>{const C=SOL.cylinder(2.5,5),vw=fitView(C.V,300,236,{pad:30});return solidSVG(C,vw,{op:.06})+solidSVG(SOL.sphere(2.5),view({s:vw.s,c:vw.P([0,2.5,0]),tilt:vw.tilt}),{op:.3})})(),300,236);
const ballCube=()=>SVF((()=>{const B=SOL.box(4,4,4),vw=fitView(B.V,300,236,{pad:30});return solidSVG(B,vw,{op:.06})+solidSVG(SOL.sphere(2),view({s:vw.s,c:vw.P([2,2,2]),tilt:vw.tilt}),{op:.3})+boxDims(vw,B,{l:'a',b:false,h:false})})(),300,236);

Object.assign(DL,{
m7c1:{title:'Sphere and hemisphere',
 puzzle:{f:sp(3,'r'),q:'A football has diameter 22 cm. How far is any point of its surface from its centre?',ans:11,u:' cm',a:'Every point of a sphere is one radius from the centre: 22 ÷ 2 = <b>11 cm</b>.'},
 notice:{task:'Switch between sphere, hemisphere and hollow ball.',q:'What does a hemisphere have that a sphere does not?',o:[['A flat circular face',1],['A vertex',0],['An edge of length r',0],['Nothing',0]],found:'A hemisphere is half a sphere: it has a curved surface and a <b>flat circle</b> of radius r where it was cut.'},
 rules:{cards:[['Rule 1 · Sphere','All points <b>in space</b> at distance r from a fixed point, the centre.'],['Rule 2 · Solid sphere','The sphere and all the space inside it (a ball).'],['Rule 3 · Hemisphere','Half a sphere, cut by a plane through its centre: a curved surface and a flat circle. A hollow sphere or bowl has outer R and inner r.']],
  warn:'A circle is flat (in a plane); a sphere is in space.',steps:['Find r (half the diameter).','Decide: whole sphere, hemisphere, solid or hollow?'],
  frames:[{f:sp(3,'r'),t:'A ball: centre and radius.'},{f:hm(3,'r'),t:'Cut through the centre: a hemisphere.'}],
  say:'Same distance in every direction.',check:'radius, not diameter.'},
 why:[{f:sp(3,'r'),t:'Turn a semicircle round its diameter: every point stays r from the centre.'},{f:sp(3,'r'),t:'<span class="dk-win">So the surface it sweeps is all points at distance r in space: a sphere.</span>'}],
 traps:[{t:'Trap 1 — sphere vs circle',x:'A circle is a flat curve; a sphere is a curved surface in space.'},{t:'Trap 2 — hemisphere vs dome',x:'A solid hemisphere has a flat face; a bowl has none filled in.'}],
 disCh:{ok:'✅ Sphere / hemisphere',no:'❌ Something else'},
 dis:[{f:sp(2,false,sm),q:'A cricket ball.',a:'ok',w:'✅ A sphere.'},{f:hm(2,false,sm),q:'Half a coconut shell.',a:'ok',w:'✅ A (hollow) hemisphere.'},{f:fCyl(2,3,{r:false,h:false},sm),q:'A drum.',a:'no',w:'❌ A cylinder.'}],
 make:{moves:['Turning a semicircle makes a sphere.'],frames:[{f:sp(3,'r'),t:'A semicircle of radius 7 cm is turned round its diameter.'},{f:sp(3,'7 cm'),t:'It makes a sphere of radius <b>7 cm</b>.'}]},
 fam:[['Curved solids','Module 1.','#sav7-m1-c5'],['Surface area','4πr².','#sav7-m7-c2']],
 think:[['How is a sphere like a circle, and how is it different?','Both are all the points at one distance from a centre. A circle lies in a flat plane; a sphere takes every direction in space.']],
 chk:['say what a sphere and a hemisphere are','find r from a diameter']},

m7c2:{title:'Surface area',
 puzzle:{f:sp(3,'7 cm'),q:'A ball has radius 7 cm. How much leather covers it?',ans:616,u:' cm²',a:'4πr² = 4 × 22/7 × 49 = <b>616 cm²</b>.'},
 notice:{task:'Change r and the solid.',q:'A solid hemisphere has total surface…',o:[['3πr²',1],['2πr²',0],['4πr²',0],['πr²',0]],found:'Curved 2πr² (half of 4πr²) + flat circle πr² = <b>3πr²</b>. A bowl with no lid has only 2πr².'},
 rules:{cards:[['Rule 1 · Sphere','<b>4πr²</b>.'],['Rule 2 · Hemisphere, curved','<b>2πr²</b>.'],['Rule 3 · Solid hemisphere, total','<b>3πr²</b>.']],
  warn:'Painting the inside of a bowl: 2πr² (the inner radius).',steps:['Find r.','Pick 4πr², 2πr² or 3πr².'],
  frames:[{f:sp(3,'r'),t:'The surface area of a sphere is 346.5 cm². Radius? (book, Level II, T10)'},{f:sp(3,'5.25 cm'),t:'4 × 22/7 × r² = 346.5 → r² = 27.5625 → r = <b>5.25 cm</b>.'}],
  say:'Ball 4πr²; half 2πr²; solid half 3πr².',check:'bowl or solid?'},
 why:[{f:ballCyl(),t:'Archimedes: a ball has the same surface area as the curved surface of the cylinder that just fits round it.'},{f:ballCyl(),t:'<span class="dk-win">That cylinder has radius r and height 2r: 2πr × 2r = 4πr².</span>'}],
 traps:[{t:'Trap 1 — 4πr² for a hemisphere',x:'Half: 2πr².'},{t:'Trap 2 — the flat face',x:'A solid hemisphere has it (3πr²); a bowl has not.'},{t:'Trap 3 — % change',x:'r + P% → area × (1 + P/100)² → increase (2P + P²/100)%.'}],
 disCh:{ok:'✅ True',no:'❌ False'},
 dis:[{f:sp(2,false,sm),q:'r 7: area 616.',a:'ok',w:'✅'},{f:hm(2,false,sm),q:'A katori (no lid), r 7: 308 cm².',a:'ok',w:'✅ 2πr².'},{f:hm(2,false,sm),q:'Solid hemisphere: 2πr².',a:'no',w:'❌ 3πr².'}],
 make:{moves:['Area ratio = (radius ratio)².'],frames:[{f:sp(3,'r'),t:'Volumes of two spheres are 64 : 27 and their radii add to 7. Difference of surface areas? (book, Level II, T3)'},{f:sp(3,'4, 3'),t:'Radii 4 : 3 → 4 and 3. 4π(16 − 9) = <b>28π</b>.'}]},
 fam:[['Cylinder CSA','2πrh.','#sav7-m5-c2'],['Volume','4/3πr³.','#sav7-m7-c3']],
 think:[['The surface area of B is 300% more than that of A. How do their volumes compare?','B’s area is 4 times A’s, so B’s radius is 2 times and its volume 8 times. A’s volume is ⅛ of B’s: 87.5% less.']],
 chk:['find the surface area of a sphere and hemisphere','find r from the area','handle percentage changes']},

m7c3:{title:'Volume',
 puzzle:{f:sp(3,'10.5 cm'),q:'A sphere has radius 10.5 cm. What is its volume?',ans:4851,u:' cm³',a:'4/3 × 22/7 × 10.5³ = <b>4851 cm³</b>.'},
 notice:{task:'Change r.',q:'Cone : sphere : cylinder (all with radius r and height 2r) is…',o:[['1 : 2 : 3',1],['1 : 3 : 2',0],['1 : 1 : 1',0],['2 : 3 : 4',0]],found:'<b>1 : 2 : 3</b>. The cylinder is 2πr³, so the sphere is ⅔ of it: <b>4/3 πr³</b>.'},
 rules:{cards:[['Rule 1 · Sphere','<b>V = 4/3 πr³</b>.'],['Rule 2 · Hemisphere','<b>V = ⅔ πr³</b>.'],['Rule 3 · Ratios','Radius ratio k → volume ratio k³.']],
  warn:'Use r³, not r².',steps:['Find r.','4/3 π r³ (or ⅔ for a hemisphere).'],
  frames:[{f:sp(2.5,'5 cm'),t:'A ball of diameter 10 cm weighs 4.4 kg. One of diameter 6 cm? (book, Level II, T4)'},{f:sp(1.5,'3 cm'),t:'Mass ∝ volume ∝ r³: 4.4 × (3/5)³ = <b>0.9504 kg</b>.'}],
  say:'Four thirds pi r cubed.',check:'r cubed.'},
 why:[{f:ballCyl(),t:'A ball fits in a cylinder of radius r and height 2r: volume 2πr³.'},{f:ballCyl(),t:'<span class="dk-win">Archimedes showed the ball is exactly ⅔ of that cylinder: ⅔ × 2πr³ = 4/3 πr³.</span>'}],
 traps:[{t:'Trap 1 — r²',x:'4/3 πr² is not a volume.'},{t:'Trap 2 — diameter',x:'d = 21 → r = 10.5.'}],
 disCh:{ok:'✅ True',no:'❌ False'},
 dis:[{f:sp(2,false,sm),q:'Largest sphere in a cube of side 5: 125π/6.',a:'ok',w:'✅ r = 2.5: 4/3 π × 15.625.'},{f:hm(2,false,sm),q:'Hemisphere r 21: 19 404 cm³.',a:'ok',w:'✅ ⅔ × 22/7 × 9261.'},{f:sp(2,false,sm),q:'Volume ratio 64 : 27 → radius ratio 64 : 27.',a:'no',w:'❌ 4 : 3 (cube roots).'}],
 make:{moves:['Ratio of volumes → cube roots for radii.'],frames:[{f:sp(2,'4 cm'),t:'How many bullets 4 cm across from a lead cube of edge 44 cm? (book, Level I, S3)'},{f:sp(2,'2 cm'),t:'One bullet 4/3 × 22/7 × 8 = 704/21 cm³. Cube 85 184 cm³. 85 184 × 21 ÷ 704 = <b>2541</b>.'}]},
 fam:[['Cone','⅓πr²h.','#sav7-m6-c3'],['Melting','Volume kept.','#sav7-m3-c2']],
 think:[['Why is the volume of a hemisphere ⅔πr³ and not half of 4πr²?','Volume uses r³: half of 4/3 πr³ is ⅔πr³. 4πr² is the surface area.']],
 chk:['find the volume of a sphere and hemisphere','use volume ratios','solve melting questions with spheres']},

m7c4:{title:'Hollow spheres and bowls',
 puzzle:{f:hm(3,'R'),q:'A hemispherical bowl has outer radius 7 cm and inner radius 5 cm. What is the area of its rim (the flat ring on top)?',ans:'75 3/7',u:' cm²',a:'π(R² − r²) = 22/7 × (49 − 25) = 22/7 × 24 = <b>75 3/7 cm²</b> (≈ 75.43).'},
 notice:{task:'Change R and r.',q:'The total surface of the bowl is…',o:[['π(3R² + r²)',1],['2πR²',0],['π(R² − r²)',0],['4π(R² − r²)',0]],found:'Outer 2πR² + inner 2πr² + rim π(R² − r²) = <b>π(3R² + r²)</b>.'},
 rules:{cards:[['Rule 1 · Hollow sphere','<b>V = 4/3 π(R³ − r³)</b>.'],['Rule 2 · Bowl surfaces','Outer 2πR²; inner 2πr²; rim ring <b>π(R² − r²)</b>.'],['Rule 3 · Bowl total','<b>π(3R² + r²)</b>.']],
  warn:'R³ − r³, not (R − r)³.',steps:['R and r.','Volume: 4/3π(R³ − r³) (half for a bowl).','Surfaces as needed.'],
  frames:[{f:sp(3,'4 cm'),t:'A hollow sphere: external diameter 8 cm, internal 4 cm, is melted into a cone of base diameter 8 cm. Height? (book, Level II, integer 15)'},{f:fCone(4,14,{r:'4',h:'h',l:false}),t:'4/3 π(64 − 8) = 224π/3. Cone ⅓π × 16 × h.'},{f:fCone(4,14,{r:'4',h:'14',l:false}),t:'16h/3 = 224/3 → <b>h = 14 cm</b>.'}],
  say:'Big minus small.',check:'cubes for volume, squares for area.'},
 why:[{f:sp(3,'R'),t:'A hollow ball is a big solid ball with a smaller one removed.'},{f:hm(3,'R'),t:'<span class="dk-win">A bowl has three surfaces: outside, inside and the flat rim. Adding them gives π(3R² + r²).</span>'}],
 traps:[{t:'Trap 1 — (R − r)³',x:'(4 − 2)³ = 8, but 4³ − 2³ = 56.'},{t:'Trap 2 — the rim',x:'The rim is a ring, not a circle.'}],
 disCh:{ok:'✅ True',no:'❌ False'},
 dis:[{f:hm(2,false,sm),q:'Bowl R 7, r 5: total ≈ 540.57 cm².',a:'ok',w:'✅'},{f:sp(2,false,sm),q:'Hollow ball R 4, r 2: V = 4/3π × 8.',a:'no',w:'❌ 4/3π × 56.'}],
 make:{moves:['Capacity of a bowl uses the inner radius.'],frames:[{f:hm(3,'14 cm'),t:'A hemispherical bowl has inner radius 14 cm. Capacity in litres? (book, Level III, S14)'},{f:hm(3,'14 cm'),t:'⅔ × 22/7 × 2744 = 5749.33 cm³ = <b>5.749 L</b>.'}]},
 fam:[['Pipes','π(R² − r²)h.','#sav7-m5-c5']],
 think:[['Why does a thicker bowl have a larger rim but a smaller inside surface?','The rim is π(R² − r²): a smaller r makes it bigger; the inside 2πr² shrinks with r.']],
 chk:['find the metal in a hollow sphere','find the surfaces of a bowl','use the inner radius for capacity']},

m7c5:{title:'Spheres with other solids',
 puzzle:{f:ballCube(),q:'The biggest ball is cut from a cube of edge 7 cm. What is its radius?',ans:3.5,u:' cm',a:'It touches all six faces: its diameter is the edge, so r = <b>3.5 cm</b>.'},
 notice:{task:'Try each case and change r.',q:'A ball that just fits in a cylinder: cylinder : ball =',o:[['3 : 2',1],['2 : 3',0],['4 : 3',0],['1 : 1',0]],found:'Cylinder πr² × 2r = 2πr³; ball 4/3 πr³: <b>3 : 2</b>.'},
 rules:{cards:[['Rule 1 · Ball in a cube','r = a/2; V = 4/3 π(a/2)³ = πa³/6.'],['Rule 2 · Ball in a cylinder','Cylinder h = 2r: volumes 3 : 2; curved surfaces equal (4πr²).'],['Rule 3 · 1 : 2 : 3','Cone : hemisphere : cylinder, same base, height r.'],['Rule 4 · Equal volume, equal radius','Cylinder and sphere: h = 4r/3.']],
  warn:'Draw the two solids together first: the ball sets the other sizes.',steps:['Draw them together.','Write each size in terms of r.','Use the formulas; π cancels.'],
  frames:[{f:ballCube(),t:'A cube of side 4 cm holds a sphere touching its sides (book, example 20).'},{f:ballCube(),t:'Gap = 64 − 4/3 × 22/7 × 8 = 64 − 704/21 = <b>640/21 ≈ 30.48 cm³</b>.'}],
  say:'The ball sets the size of the others.',check:'r = a/2 in a cube.'},
 why:[{f:ballCyl(),t:'A ball fitting in a cylinder touches its top, bottom and side: h = 2r.'},{f:ballCyl(),t:'<span class="dk-win">2πr³ : 4/3 πr³ = 6 : 4 = 3 : 2. This is the result Archimedes asked for on his tomb.</span>'}],
 traps:[{t:'Trap 1 — r = a in a cube',x:'The diameter equals the edge.'},{t:'Trap 2 — the ratio order',x:'Cylinder : sphere = 3 : 2; sphere : cylinder = 2 : 3.'}],
 disCh:{ok:'✅ True',no:'❌ False'},
 dis:[{f:ballCyl(),q:'Cylinder : ball = 3 : 2.',a:'ok',w:'✅'},{f:ballCube(),q:'Ball in a cube of edge 7: r = 7.',a:'no',w:'❌ 3.5.'},{f:fCyl(2,2.7,{r:false,h:false},sm),q:'Same r, same V as a ball: h = 4r/3.',a:'ok',w:'✅ Diameter exceeds height by 50%.'}],
 make:{moves:['Same surface area: compare volumes with ratios.'],frames:[{f:sp(2,'r'),t:'A sphere and a cube have the same surface area. Ratio of volumes? (book, example 19)'},{f:sp(2,'r'),t:'4πr² = 6a² → V ratio = <b>√6 : √π</b> (the book prints √6 : π, which is wrong).'}]},
 fam:[['Cone','⅓πr²h.','#sav7-m6-c3'],['Cylinder','πr²h.','#sav7-m5-c3']],
 think:[['Why does a sphere hold more than a cube with the same surface area?','A sphere is the most “round” shape: for a fixed amount of surface it encloses the most space.']],
 chk:['fit a ball in a cube or cylinder','use 1 : 2 : 3','compare a sphere with a cylinder or cube']},

m7c6:{title:'The torus (ring)',
 puzzle:{f:fTorus(1,3,{a:'a'}),q:'A rubber ring is made by bending a tube of radius 1 cm into a circle; the centre of the tube is 7 cm from the middle of the ring. About how much rubber? (π² ≈ 9.87)',ans:138.18,u:' cm³',a:'2π²R²a = 2 × 9.87 × 1 × 7 ≈ <b>138.18 cm³</b>.'},
 notice:{task:'Change R and a.',q:'If a doubles (same R), the volume…',o:[['doubles',1],['is 4 times',0],['stays the same',0],['halves',0]],found:'<b>V = 2π²R²a</b>: a appears once, so doubling a doubles the volume.'},
 rules:{cards:[['Rule 1 · What a torus is','A circle of radius R turned round a line in its plane, at distance a from its centre (a > R).'],['Rule 2 · Volume','<b>V = 2π²R²a</b> = πR² × 2πa.'],['Rule 3 · Surface (bonus)','A = 4π²Ra = 2πR × 2πa.']],
  warn:'R is the radius of the small circle (the tube); a is the distance from its centre to the axis.',steps:['Find R and a.','2π²R²a.'],
  frames:[{f:fTorus(1,3,{a:'a'}),t:'A bangle: tube radius 0.5 cm, a = 3 cm.'},{f:fTorus(1,3,{a:'3 cm'}),t:'V = 2π² × 0.25 × 3 = 1.5π² ≈ <b>14.8 cm³</b>.'}],
  say:'A bent cylinder: πR² × 2πa.',check:'R is the tube.'},
 why:[{f:fTorus(1,3,{a:'a'}),t:'Cut the ring once and straighten it: nearly a cylinder of radius R.'},{f:fCyl(1,6,{r:'R',h:'2πa'}),t:'<span class="dk-win">Its length is the path of the tube’s centre: 2πa. Volume = πR² × 2πa = 2π²R²a.</span>'}],
 traps:[{t:'Trap 1 — swapping R and a',x:'R is squared; a is not.'}],
 disCh:{ok:'✅ True',no:'❌ False'},
 dis:[{f:fTorus(1,3,{a:false},sm),q:'R 1, a 5 → V = 10π².',a:'ok',w:'✅'},{f:fTorus(1,3,{a:false},sm),q:'V = 2π²Ra².',a:'no',w:'❌ 2π²R²a.'}],
 make:{moves:['Volume known → solve for R or a.'],frames:[{f:fTorus(1,3,{a:'a'}),t:'A torus has V = 18π² cm³ and R = 1.5 cm. Find a.'},{f:fTorus(1,3,{a:'4 cm'}),t:'2π² × 2.25 × a = 18π² → a = <b>4 cm</b>.'}]},
 fam:[['Cylinder','πr²h.','#sav7-m5-c3']],
 think:[['Why do we use the path of the centre of the tube for the length?','The inside of the ring is shorter and the outside longer; the centre line is exactly in between, and it gives the true volume.']],
 chk:['say what R and a mean','find the volume of a torus']}
});
Object.assign(LAY,{
 m7c1:{cap:['All points r from the centre.','A solid ball.','Half: a hemisphere.','A bowl: R and r.','Semicircle → sphere.'],say:'Sphere: same distance every way.',life:'A cricket ball, a katori.',spot:'“Sphere”, “ball”, “hemisphere”, “bowl”.'},
 m7c2:{cap:['A ball in a cylinder.','Same area!','4πr².','Half: 2πr².','Solid half: 3πr².'],say:'Sphere 4πr².',life:'Covering a ball with leather.',spot:'“Surface area”, “paint”, “leather”.'},
 m7c3:{cap:['Cone, sphere, cylinder.','1 : 2 : 3.','Sphere 4/3πr³.','Hemisphere ⅔πr³.','4851 cm³.'],say:'Volume 4/3 πr³.',life:'Laddoos from a ball of dough.',spot:'“Volume”, “melted into balls”.'},
 m7c4:{cap:['Outer R, inner r.','4/3π(R³ − r³).','Outer 2πR², inner 2πr².','Rim π(R² − r²).','Bowl π(3R² + r²).'],say:'Hollow: big minus small.',life:'A steel katori.',spot:'“Hollow”, “bowl”, “thickness”, “internal/external”.'},
 m7c5:{cap:['Ball in a cube: r = a/2.','In a cylinder: 3 : 2.','1 : 2 : 3.','Same V: h = 4r/3.','Same area: the sphere holds more.'],say:'The ball sets the other sizes.',life:'A ball in a tin.',spot:'“Largest sphere”, “touching the sides”, “just fits”.'},
 m7c6:{cap:['A bangle: a torus.','R and a.','Straighten it.','Length 2πa.','2π²R²a.'],say:'Torus: πR² × 2πa.',life:'A bangle, a medu vada.',spot:'“Ring”, “torus”.'}});
Object.assign(IDEA,{
 m7c1:{k:'C',say:'A sphere is all points in space at one distance from the centre; a hemisphere is half of it.',on:['m1c5'],wi:['What if r doubles?','Every length doubles; the ball looks the same but bigger.']},
 m7c2:{k:'P',say:'Surface area: sphere 4πr²; hemisphere curved 2πr², total 3πr².',on:['m7c1','m5c2'],wi:['What if r doubles?','The area becomes 4 times.']},
 m7c3:{k:'P',say:'Volume: sphere 4/3 πr³; hemisphere ⅔ πr³.',on:['m7c1','m6c3'],wi:['What if r doubles?','The volume becomes 8 times.']},
 m7c4:{k:'S',say:'Hollow sphere 4/3π(R³ − r³); bowl total π(3R² + r²).',on:['m7c2','m7c3'],wi:['What if the bowl gets thinner?','The rim shrinks; the metal shrinks.']},
 m7c5:{k:'P',say:'A ball in a cube has r = a/2; in a cylinder the volumes are 3 : 2; cone : hemisphere : cylinder = 1 : 2 : 3.',on:['m7c3','m5c3','m6c3'],wi:['What if the cylinder is taller than 2r?','The ball no longer touches the top: the 3 : 2 no longer holds.']},
 m7c6:{k:'S',say:'A torus has volume 2π²R²a.',on:['m5c3'],wi:['What if R doubles?','The volume becomes 4 times.']}});
Object.assign(HOOK,{
 m7c1:{q:'Why does a ball roll the same way whichever way you turn it?',use:'Balls, bearings, domes and bowls.'},
 m7c2:{q:'How much leather covers a cricket ball?',use:'Covering balls, painting domes, plating bowls.'},
 m7c3:{q:'How many laddoos of radius 2 cm from a ball of dough of radius 6 cm?',use:'Melting, moulding and filling round things.'},
 m7c4:{q:'How much steel makes a katori?',use:'Bowls, hollow balls, domes with thickness.'},
 m7c5:{q:'Why do tennis balls come in tubes that fit them exactly?',use:'Packing balls, and the IIT 1 : 2 : 3 questions.'},
 m7c6:{q:'How much rubber is in a swim ring?',use:'Rings, bangles, tyres.'}});
Object.assign(WHEN,{
 m7c2:{t:'4πr² · 2πr² · 3πr²',g:'area',see:'A ball or a hemisphere to cover.',find:'Surface area.',words:'surface area, paint, leather',care:'Bowl 2πr²; solid hemisphere 3πr².'},
 m7c3:{t:'4/3 πr³ · ⅔ πr³',g:'vol',see:'A ball or a hemisphere to fill.',find:'Volume.',words:'volume, melted, capacity',care:'r cubed.'},
 m7c4:{t:'4/3π(R³ − r³) · π(3R² + r²)',g:'vol',see:'A hollow ball or a bowl.',find:'Metal or surfaces.',words:'hollow, internal, external',care:'R³ − r³.'},
 m7c5:{t:'r = a/2 · 3 : 2 · 1 : 2 : 3',g:'vol',see:'A ball with a cube, cylinder or cone.',find:'Sizes and ratios.',words:'largest, just fits, touching',care:'Draw them together.'},
 m7c6:{t:'V = 2π²R²a',g:'vol',see:'A ring.',find:'Volume.',words:'ring, torus',care:'R is the tube.'}});
});
