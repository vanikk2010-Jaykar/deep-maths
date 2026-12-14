'use strict';
/* =====================================================================
   "We can do!" — hands-on activities with paper, thread, pins and scissors,
   each shown first as a short animation.
   ===================================================================== */
{
const PAP='#FDE68A',paperC=(c,r,f=PAP)=>`<circle cx="${c[0]+3}" cy="${c[1]+4}" r="${r}" fill="#0F172A" opacity=".12"/><circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${f}" stroke="#64748B" stroke-width="1.4"/>`;
const crease=(a,b,amt=1)=>G.seg(a,b,amt,'#475569',2.2,'stroke-dasharray="7 5"');
const O=[240,165],R=105;
MV.lab1={title:'Draw a circle with a pin and a thread',steps:[
 {c:'Push a pin into a sheet of paper. Tie a thread to it and a pencil to the other end.',d:1.6},
 {c:'Keep the thread tight and move the pencil all the way round.',d:4},
 {c:'You have drawn a circle! The pin is the centre and the tight thread is the radius.',d:1.2}],
 draw:(k,t,p)=>{let s=`<rect x="40" y="20" width="400" height="290" rx="8" fill="#fff" stroke="#CBD5E1"/>`;const a=k==0?60:k==1?60+360*p(1):420,q=on(O,R,a);s+=K.circle(O,R,k==0?0:k==1?p(1):1,CK.circ,4,60)+G.seg(O,q,1,'#92400E',2.5)+G.pencil(q)+`<circle cx="${O[0]}" cy="${O[1]}" r="7" fill="#DC2626"/>`;if(k==2)s+=G.pop(G.tag([240,40],'pin = centre · thread = radius',CK.circ),p(2),[240,40]);return s}};
MV.lab2={title:'Fold a paper circle to find its centre',steps:[
 {c:'Cut out a paper circle. Fold it exactly in half so the edges match.',d:2.2},
 {c:'Open it: the crease is a <b>diameter</b> — it divides the circle into two semicircles.',d:1.6},
 {c:'Fold in half another way and open again. The two creases cross at the <b>centre</b>.',d:2.2}],
 draw:(k,t,p)=>{let s=paperC(O,R);const A=on(O,R,160),B=on(O,R,340),C2=on(O,R,70),D=on(O,R,250);
  if(k==0){const f=ease(t);s+=`<path d="${arcD(O,R,340,180)} Z" fill="#FBBF24" opacity="${(.6*f).toFixed(2)}"/>`}
  if(k>=1)s+=crease(A,B,p(1));if(k>=2)s+=crease(C2,D,p(2))+G.fade(K.cen(O,1,'centre'),p(2));return s}};
MV.lab3={title:'Measure π with a thread',steps:[
 {c:'Wrap a thread once round a bangle (or a bottle). Mark where it meets.',d:2.4},
 {c:'Straighten the thread and measure it: that is the <b>circumference</b> C.',d:2.4},
 {c:'Now measure the diameter d. Divide: C ÷ d. Try other round objects — you always get about <b>3.14</b>!',d:1.4}],
 draw:(k,t,p)=>{let s='';const c=[140,140],r=70;s+=`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="#DB2777" stroke-width="12"/>`;
  if(k==0)s+=K.circle(c,r+8,p(0),'#1D4ED8',3,270);
  if(k>=1){const L=2*PI*(r+8)*.55,x0=60;s+=G.seg([x0,270],[x0+L*p(1),270],1,'#1D4ED8',3)+G.t([x0+L/2,292],'C',CK.ink,16);for(let i=0;i<=10;i++)s+=G.seg([x0+i*L/10,262],[x0+i*L/10,278],1,'#94A3B8',1.5)}
  if(k>=2)s+=G.seg([70,140],[210,140],1,CK.chord,4)+G.t([140,126],'d',CK.chord,16)+G.pop(G.tag([360,90],'C ÷ d ≈ 3.14 = π',CK.ang),p(2),[360,90]);return s}};
MV.lab4={title:'Cut a circle into sectors to find its area',steps:[
 {c:'Draw a circle on paper, fold it into 16 equal sectors and cut them out.',d:2},
 {c:'Lay them in a row, tips up and tips down, one after the other.',d:3},
 {c:'The shape is nearly a rectangle: length = half the circumference = πr, width = r. Area ≈ πr × r = <b>πr²</b>.',d:1.4}],
 draw:(k,t,p)=>{let s='';const n=16,r=62,c=[120,150],w=PI*r/(n/2);for(let i=0;i<n;i++){const a0=i*360/n,col=i%2?'#F59E0B':'#7C3AED';const u=k==0?0:k==1?clamp(p(1)*1.4-i*.025,0,1):1;
  const up=i%2==0,am=a0+180/n,tx=250+Math.floor(i/2)*w+(up?w/2:w),ty=up?210:210-r;const cx=lerp(c[0],tx,ease(u)),cy=lerp(c[1],ty,ease(u)),rot=lerp(0,up?(90-am):(270-am),ease(u));
  s+=`<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${(-rot).toFixed(1)})"><path d="M0,0 L${arcD([0,0],r,a0,360/n).slice(1)} Z" fill="${col}" fill-opacity=".55" stroke="#fff" stroke-width="1"/></g>`}
  if(k>=2)s+=G.fade(G.tag([360,40],'πr × r = πr²',CK.ang),p(2));return s}};
MV.lab5={title:'Find the centre of a round plate',steps:[
 {c:'Draw any two chords AB and BC on a round plate (or a circle you traced).',d:2},
 {c:'Fold A onto B: the crease is the perpendicular bisector of AB. Do the same for BC.',d:2.6},
 {c:'The two creases meet at one point — the <b>centre</b>! (Every perpendicular bisector of a chord passes through the centre.)',d:1.4}],
 draw:(k,t,p)=>{let s=paperC(O,R,'#E0F2FE');const A=on(O,R,200),B=on(O,R,110),Cc=on(O,R,20);s+=G.seg(A,B,p(0),CK.chord,4)+G.seg(B,Cc,p(0),CK.chord,4)+G.fade(K.lab(A,O,'A')+K.lab(B,O,'B')+K.lab(Cc,O,'C'),p(0));
  if(k>=1){const m1=mid(A,B),m2=mid(B,Cc),u1=unit(sub(O,m1)),u2=unit(sub(O,m2));s+=crease(add(m1,mul(u1,-30)),add(m1,mul(u1,200)),p(1))+crease(add(m2,mul(u2,-30)),add(m2,mul(u2,200)),p(1))}
  if(k>=2)s+=G.pop(K.cen(O,1,'centre'),p(2),O);return s}};
MV.lab6={title:'Fold to see the perpendicular bisect the chord',steps:[
 {c:'Draw a chord AB on a paper circle with centre O.',d:1.6},
 {c:'Fold the paper through O so that A lands exactly on B. Crease and open.',d:2.4},
 {c:'The crease meets AB at M with a <b>right angle</b>, and AM = MB. The perpendicular from the centre bisects the chord.',d:1.4}],
 draw:(k,t,p)=>{let s=paperC(O,R);const A=on(O,R,215),B=on(O,R,325),M=mid(A,B);s+=K.cen(O)+G.seg(A,B,p(0),CK.chord,4)+K.lab(A,O,'A')+K.lab(B,O,'B');
  if(k==1){const f=Math.sin(PI*ease(t));const A2=L2(A,B,f*.9);s+=K.pt(A2,CK.ang,7)}
  if(k>=1)s+=crease([O[0],O[1]-R],[O[0],O[1]+R],p(1));if(k>=2)s+=G.fade(G.right(M,B,O,13)+K.lab(M,O,'M',-16)+G.tick(A,M,1,CK.ang)+G.tick(M,B,1,CK.ang),p(2));return s}};
MV.lab7={title:'Check: the angle at the centre is double',steps:[
 {c:'On a circle mark A and B. Join them to the centre O and to a point P on the big arc.',d:2},
 {c:'Trace ∠APB on tracing paper. Place it inside ∠AOB, sharing a side.',d:2.4},
 {c:'Exactly two copies of ∠APB fill ∠AOB. So ∠AOB = 2∠APB.',d:1.4}],
 draw:(k,t,p)=>{let s=K.circle(O,R,1);const A=on(O,R,225),B=on(O,R,315),P=on(O,R,100);s+=K.cen(O)+G.seg(O,A,1,CK.rad,4)+G.seg(O,B,1,CK.rad,4)+G.seg(P,A,p(0),CK.chord,4)+G.seg(P,B,p(0),CK.chord,4)+K.lab(A,O,'A')+K.lab(B,O,'B')+K.lab(P,O,'P')+K.ang(P,A,B,'x',p(0),30);
  if(k>=1){const half=ang3(P,A,B),a1=angOf(O,A);s+=G.fade(K.sector(O,40,a1,half*p(1),CK.ang,.45),1);if(k>=2)s+=K.sector(O,40,a1+half,half*p(2),'#7C3AED',.45)+G.fade(G.tag([240,40],'∠AOB = x + x = 2x',CK.ang),p(2))}return s}};
MV.lab8={title:'The set-square trick: angle in a semicircle',steps:[
 {c:'Push two pins A and B into a board. Put the corner of a set square between them so its two edges touch the pins.',d:2},
 {c:'Slide the set square, always touching both pins, and mark where its corner is.',d:3.6},
 {c:'The corner marks trace a <b>semicircle</b> on AB! A right angle always sits on a semicircle — and the angle in a semicircle is 90°.',d:1.4}],
 draw:(k,t,p)=>{let s='';const A=on(O,R,180),B=on(O,R,0);s+=K.pt(A,'#DC2626',7)+K.pt(B,'#DC2626',7)+K.lab(A,O,'A')+K.lab(B,O,'B');const a=k==0?120:k==1?165-150*ease(t):15;
  const P=on(O,R,a);s+=K.arc(O,R,k>=1?165-150*(k==1?ease(t):1):165,k>=1?150*(k==1?ease(t):1):0,CK.circ,3);s+=`<polygon points="${pts([P,add(P,mul(unit(sub(A,P)),dist(A,P)+24)),add(P,mul(unit(sub(B,P)),dist(B,P)+24))])}" fill="#93C5FD" fill-opacity=".6" stroke="#1D4ED8" stroke-width="2"/>`+G.right(P,A,B,14)+K.pt(P,CK.ang,6);
  if(k==2)s+=G.pop(G.tag([240,40],'90° every time',CK.ang),p(2),[240,40]);return s}};
MV.lab9={title:'Tear off the opposite corners',steps:[
 {c:'Draw a circle and mark four points on it. Join them: a cyclic quadrilateral ABCD.',d:2},
 {c:'Cut out the quadrilateral. Tear off the corners A and C and place them side by side.',d:2.6},
 {c:'They make a straight line: ∠A + ∠C = 180°. Try B and D too!',d:1.4}],
 draw:(k,t,p)=>{let s=K.circle([150,165],95,1);const Q=[200,110,30,300].map(a=>on([150,165],95,a)),nm='ABCD';s+=G.shape(Q,p(0),CK.chord,CK.chord,4,.12)+Q.map((q,i)=>K.lab(q,[150,165],nm[i])).join('');
  if(k>=1){const aA=ang3(Q[0],Q[3],Q[1]),aC=ang3(Q[2],Q[1],Q[3]);const base=[370,200];const u=ease(p(1));s+=G.fade(K.sector(base,46,180-aA,aA,CK.ang,.5)+K.sector(base,46,0,180-aA,'#7C3AED',.5)+G.t([base[0]-40,base[1]-50],'A',CK.ang,16)+G.t([base[0]+40,base[1]-50],'C','#7C3AED',16),u)+K.ang(Q[0],Q[3],Q[1],'',p(1),22)+K.ang(Q[2],Q[1],Q[3],'',p(1),22,'#7C3AED');
   if(k>=2)s+=G.seg([310,200],[430,200],p(2),CK.ink,3)+G.fade(G.tag([370,260],'A + C = 180°',CK.ang),p(2))}return s}};
MV.lab10={title:'Fold to see two tangents are equal',steps:[
 {c:'Draw a circle with centre O and a point P outside. Draw the two tangents PA and PB with a ruler.',d:2.2},
 {c:'Fold the paper along the line PO.',d:2.4},
 {c:'PA lands exactly on PB, and A lands on B: <b>PA = PB</b>. The fold line also cuts ∠APB in half.',d:1.4}],
 draw:(k,t,p)=>{const c=[300,165],r=80,P=[70,165],d=dist(P,c),al=Math.acos(r/d),A=[c[0]+r*Math.cos(PI-al),c[1]-r*Math.sin(PI-al)],B=[A[0],2*c[1]-A[1]];let s=K.circle(c,r,1)+K.cen(c)+K.pt(P)+G.t(add(P,[-14,0]),'P',CK.ink,17);
  s+=G.seg(P,A,p(0),CK.tan,4)+G.seg(P,B,p(0),CK.tan,4)+G.fade(K.lab(A,c,'A')+K.lab(B,c,'B'),p(0));if(k>=1){s+=crease(P,add(c,[90,0]),p(1));if(k==1){const f=Math.sin(PI*ease(t))*.98;s+=G.seg(P,L2(A,B,f),1,'#F59E0B',3)}}
  if(k>=2)s+=G.fade(G.tick(P,A,2,CK.ang)+G.tick(P,B,2,CK.ang)+G.tag([240,40],'PA = PB',CK.tan),p(2));return s}};
MV.lab11={title:'A ruler on a coin: tangent ⟂ radius',steps:[
 {c:'Put a coin on paper and draw round it. Mark the centre O (fold, as in the earlier activity).',d:2},
 {c:'Lay a ruler so it just touches the circle at one point T. Draw the line: a tangent.',d:2},
 {c:'Join OT and measure the angle with a protractor: <b>90°</b>, every time.',d:1.4}],
 draw:(k,t,p)=>{let s=K.circle(O,90,p(0))+K.cen(O,p(0));const T=on(O,90,270);s+=G.fade(`<rect x="70" y="${T[1]}" width="340" height="26" fill="#FDE68A" stroke="#B45309"/>`,p(1))+G.seg([70,T[1]],[410,T[1]],p(1),CK.tan,4);if(k>=1)s+=G.fade(K.pt(T,CK.ang,6)+G.t(add(T,[0,40]),'T',CK.ink,17),p(1));
  if(k>=2)s+=G.seg(O,T,p(2),CK.rad,4)+G.fade(G.right(T,O,[400,T[1]],14)+G.tag([360,90],'OT ⟂ tangent',CK.ang),p(2));return s}};
}
const LABS=[
 {id:'lab1',mod:1,no:'Activity 1',title:'Draw a circle with a pin and a thread',obj:'Draw a circle without a compass, and see why every point is the same distance from the centre.',mat:['A sheet of paper on cardboard','A drawing pin','Thread (about 15 cm)','Pencil'],proc:['Push the pin into the middle of the paper.','Tie one end of the thread to the pin and the other end to the pencil.','Keep the thread tight and draw all the way round.','Measure from the pin to four different points on your circle.'],obs:'Are all four distances the same? What happens if you use a shorter thread?',learn:'Every point of a circle is the same distance (the radius) from the centre. A shorter thread gives a smaller circle.',links:[0]},
 {id:'lab2',mod:2,no:'Activity 2',title:'Fold a paper circle',obj:'Find diameters and the centre of a circle by folding.',mat:['A paper circle (trace round a plate)','Scissors','Pencil'],proc:['Cut out the paper circle.','Fold it exactly in half and crease it. Open it.','Fold it in half another way, crease and open.','Mark the point where the creases cross.'],obs:'What is each crease? Where do they cross? Measure each crease — which chord is longest?',learn:'Each crease is a diameter (it splits the circle into two semicircles). Diameters cross at the centre. The diameter is the longest chord.',links:[0,1]},
 {id:'lab3',mod:3,no:'Activity 3',title:'Find π with a thread',obj:'Discover that circumference ÷ diameter is the same for every circle.',mat:['Three round objects (bangle, bottle, plate)','Thread','Ruler'],proc:['Wrap the thread once round the object and mark it.','Straighten the thread and measure it: C.','Measure the diameter d across the middle.','Work out C ÷ d for each object. Fill a table.'],obs:'What do you notice about C ÷ d for the three objects?',learn:'C ÷ d is always about 3.14 — this number is called π (pi). So C = πd = 2πr.',links:[0]},
 {id:'lab4',mod:3,no:'Activity 4',title:'Area of a circle by cutting and pasting',obj:'Show that the area of a circle is πr².',mat:['Coloured paper','Compass','Scissors','Glue'],proc:['Draw a circle of radius 7 cm and cut it out.','Fold it in half 4 times to get 16 equal sectors. Cut along the creases.','Arrange the sectors in a row, tips up and tips down.','Glue them down and measure the length and width of the shape.'],obs:'What shape do the sectors make? How long is it? How wide?',learn:'The sectors make (nearly) a rectangle of length πr and width r, so the area of a circle = πr².',links:[4]},
 {id:'lab5',mod:4,no:'Activity 5',title:'Find the centre of a round plate',obj:'Use two chords to find the centre of any circle.',mat:['A round plate or lid','Paper','Pencil','Scissors'],proc:['Trace the plate and cut out the circle.','Mark three points A, B, C on the edge and draw chords AB and BC.','Fold A onto B and crease. Fold B onto C and crease.','Mark where the two creases meet.'],obs:'Fold the circle in half through your point — do the edges match?',learn:'The perpendicular bisector of every chord passes through the centre. Two of them meet exactly at the centre.',links:[2]},
 {id:'lab6',mod:4,no:'Activity 6',title:'The perpendicular from the centre bisects the chord',obj:'Show by folding that the perpendicular from the centre to a chord cuts it in half.',mat:['A paper circle with its centre marked','Pencil','Ruler'],proc:['Draw any chord AB.','Fold the circle through O so that A falls exactly on B.','Crease and open. Mark where the crease cuts AB: M.','Measure AM, MB and the angle at M.'],obs:'Is AM equal to MB? What is the angle at M?',learn:'The perpendicular from the centre to a chord bisects the chord (and the line from the centre to the midpoint is perpendicular).',links:[1]},
 {id:'lab7',mod:5,no:'Activity 7',title:'The angle at the centre is double',obj:'Compare the angle an arc makes at the centre with the angle it makes on the circle.',mat:['Compass','Tracing paper','Protractor'],proc:['Draw a circle. Mark A and B on it and join them to O.','Mark P on the big arc and draw PA and PB.','Trace ∠APB on tracing paper.','Fit the traced angle into ∠AOB twice.'],obs:'How many copies of ∠APB fill ∠AOB? Try a different P.',learn:'The angle at the centre is double the angle at any point on the remaining part of the circle.',links:[0]},
 {id:'lab8',mod:5,no:'Activity 8',title:'The set-square trick',obj:'Show that a right angle always sits on a semicircle.',mat:['Board or thick cardboard','Two pins','Set square','Pencil'],proc:['Push two pins A and B about 10 cm apart.','Place the set square so its two short edges touch the pins.','Mark the corner. Move the set square (still touching both pins) and mark again.','Do this 8–10 times, then join the marks.'],obs:'What shape do the marks make? Where is its centre?',learn:'The marks lie on a semicircle with AB as diameter: the angle in a semicircle is 90°.',links:[2]},
 {id:'lab9',mod:6,no:'Activity 9',title:'Tear off the opposite corners',obj:'Show that opposite angles of a cyclic quadrilateral add up to 180°.',mat:['Compass','Coloured paper','Scissors'],proc:['Draw a circle and mark four points A, B, C, D on it in order.','Join them and cut out quadrilateral ABCD.','Tear off corners A and C and place them next to each other at a point.','Do the same for B and D.'],obs:'Do A and C together make a straight line? And B and D?',learn:'In a cyclic quadrilateral, opposite angles add up to 180°.',links:[0]},
 {id:'lab10',mod:7,no:'Activity 10',title:'Two tangents are equal',obj:'Show by folding that the two tangents from an outside point are equal.',mat:['Paper','Compass','Ruler'],proc:['Draw a circle with centre O and mark a point P outside it.','With a ruler, draw the two lines from P that just touch the circle: PA and PB.','Fold the paper along PO.','Check where A and PA land.'],obs:'Does PA lie exactly on PB? Does A land on B?',learn:'The two tangents from an outside point are equal (PA = PB), and PO bisects the angle between them.',links:[2]},
 {id:'lab11',mod:7,no:'Activity 11',title:'Tangent and radius',obj:'Check that a tangent is perpendicular to the radius at the point of contact.',mat:['A coin','Paper','Ruler','Protractor'],proc:['Draw round the coin and find the centre O by folding.','Lay a ruler so it just touches the circle at T. Draw the line.','Join O to T.','Measure the angle between OT and your line.'],obs:'What angle do you get? Try three different points T.',learn:'The tangent at any point is perpendicular to the radius through that point.',links:[0]}];
WG.labs=h=>{const n=+h.dataset.mod,L=LABS.filter(x=>x.mod==n);
 h.innerHTML=L.map(x=>`<section class="wcd" id="${x.id}"><div class="wcd-h"><span class="wcd-badge">🧪 We can do! · ${x.no}</span><h2>${x.title}</h2><p class="wcd-obj"><b>Aim:</b> ${x.obj}</p><div class="wcd-need"><b>You need:</b> ${x.mat.map(m=>`<span>${m}</span>`).join('')}</div></div>
  <div class="stagehost"><div data-w="movie" data-mv="${x.mv||x.id}"></div></div>
  <div class="wcd-do"><h3 class="sec">Now you do it</h3><ol class="wcd-steps">${x.proc.map((s,i)=>`<li><label><input type="checkbox" data-i="${i}"><span>${s}</span></label></li>`).join('')}</ol><div class="wcd-fb" aria-live="polite"></div></div>
  <div class="wcd-obs"><h3 class="sec">What did you observe?</h3><p>${x.obs}</p><button class="btn alt" data-show>Show what we learnt</button><div class="wcd-learn" hidden>${say('rem','⭐ We learnt',`<p class="rem-k">${x.learn}</p>`)}</div></div></section>`).join('');
 $$('.wcd',h).forEach(sec=>{const id=sec.id,boxes=$$('input[type=checkbox]',sec),fb=$('.wcd-fb',sec);
  boxes.forEach(b=>b.onchange=()=>{const done=boxes.filter(x=>x.checked).length;fb.textContent=done==boxes.length?'🎉 Well done — you did the whole activity!':done?`${done} of ${boxes.length} steps done`:'';if(done==boxes.length)award(5,'lab'+id)});
  $('[data-show]',sec).onclick=e=>{$('.wcd-learn',sec).hidden=false;e.target.remove()}});mountAll(h)};
