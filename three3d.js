'use strict';
/* =====================================================================
   Feel it first: 3D moments that open a lesson (desktop).
   The child plays with a real 3D scene and discovers the rule with
   their own hands; the reading comes after.
     ground3d  Circles m5c2  a cricket ground: walk a fielder round the
               boundary and the angle he sees between two floodlight towers
               never changes (angles on the same arc are equal); cross to
               the short arc (180° − θ); look from the centre (2θ).
     pour3d    SAV m6c3      pour cones of water into a cylinder with the
               same base and height: it always takes three.
   Colours come from CSS variables; three.js r128 is loaded in index.html.
   ===================================================================== */
(function(){
/* which lesson opens with which 3D moment, per chapter */
const M3D={circles:{m5c2:'ground3d'},sav7:{m6c3:'pour3d'}};
window.m3dFor=k=>{const cur=typeof TPK!='undefined'?TPK.cur:'circles',w=(M3D[cur]||{})[k];
 return w?`<p class="m3d-note">Best on a laptop or a desktop computer. Drag in the scene, or use the arrow keys.</p><div class="m3d" data-w="${w}"></div>`:''};
const css=n=>{const v=getComputedStyle(document.documentElement).getPropertyValue(n).trim();return v?parseInt(v.replace('#',''),16):0x2A2433};
const D2R=Math.PI/180,f1=x=>(Math.round(x*10)/10).toFixed(1);
const noThree=box=>{box.innerHTML='<p class="m3d-off">This 3D scene needs an internet connection to load. The rest of the lesson works without it.</p>'};
function stage(box,aspect){const W=box.clientWidth||720,H=Math.round(W/aspect);box.style.height=H+'px';
 const ren=new THREE.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));ren.setSize(W,H);box.appendChild(ren.domElement);
 return{ren,W,H}}
/* a flat strip on the ground from p to q (lines in WebGL are 1 px, strips are visible) */
function strip(color,w){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.userData.w=w;return m}
function setStrip(m,p,q,y){const dx=q.x-p.x,dz=q.z-p.z,L=Math.hypot(dx,dz);m.scale.set(L,m.userData.w,1);m.position.set((p.x+q.x)/2,y,(p.z+q.z)/2);m.rotation.set(-Math.PI/2,0,-Math.atan2(dz,dx))}
/* an angle wedge at v, from direction a1 to a2 (ground angles, radians) */
function wedge(scene,old,color,v,a1,a2,r,y){if(old){scene.remove(old);old.geometry.dispose()}let d=a2-a1;while(d<=-Math.PI)d+=2*Math.PI;while(d>Math.PI)d-=2*Math.PI;
 const g=new THREE.CircleGeometry(r,40,Math.min(a1,a1+d),Math.abs(d)),m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color,transparent:true,opacity:.55,side:THREE.DoubleSide}));
 m.rotation.x=-Math.PI/2;m.position.set(v.x,y,v.z);scene.add(m);return m}
/* ground angle of a point seen from v, in the same sense as the wedge (x right, z down = −y up) */
const gAng=(v,p)=>Math.atan2(-(p.z-v.z),p.x-v.x);
const angAt=(v,p,q)=>{const a=Math.atan2(p.z-v.z,p.x-v.x),b=Math.atan2(q.z-v.z,q.x-v.x);let d=Math.abs(a-b)/D2R;return d>180?360-d:d};

/* ===================== the cricket ground ===================== */
WG.ground3d=h=>{
 h.innerHTML=`<div class="g3"><div class="g3-stage"><div class="g3-cv" tabindex="0" role="application" aria-label="A cricket ground. Drag the fielder round the boundary, or use the left and right arrow keys. Press Enter to note his angle."></div>
  <div class="g3-hud" aria-live="polite"><span>His angle ∠APB</span><b class="g3-ang">–</b><small class="g3-where"></small></div>
  <div class="g3-view" role="group" aria-label="View"><button class="btn sm" data-view="top" aria-pressed="true">Above the ground</button><button class="btn sm alt" data-view="eye" aria-pressed="false">Through his eyes</button></div>
  <div class="g3-walk"><button class="btn sm alt" data-walk="-1" aria-label="Walk left">◀ Walk</button><button class="btn sm alt" data-walk="1" aria-label="Walk right">Walk ▶</button></div></div>
  <div class="g3-side" aria-live="polite"></div></div>`;
 const box=h.querySelector('.g3-cv');if(typeof THREE=='undefined')return noThree(box);
 const {ren,W,H}=stage(box,16/10),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,W/H,.1,200);
 scene.add(new THREE.HemisphereLight(0xffffff,0x445533,.85));const sun=new THREE.DirectionalLight(0xffffff,.55);sun.position.set(6,14,8);scene.add(sun);
 const C={grass:css('--grass'),grass2:css('--grass-2'),soil:css('--pitch-soil'),neel:css('--neel'),haldi:css('--marigold'),sindoor:css('--kumkum'),peacock:css('--peacock'),kajal:css('--ink'),paper:0xffffff};
 const R=10;
 /* ground, inner circle, boundary rope, pitch */
 const g0=new THREE.Mesh(new THREE.CircleGeometry(R+2.2,96),new THREE.MeshLambertMaterial({color:C.grass}));g0.rotation.x=-Math.PI/2;scene.add(g0);
 const g1=new THREE.Mesh(new THREE.RingGeometry(R*.55,R*.56,96),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}));g1.rotation.x=-Math.PI/2;g1.position.y=.01;scene.add(g1);
 const rope=new THREE.Mesh(new THREE.TorusGeometry(R,.07,8,160),new THREE.MeshLambertMaterial({color:0xffffff}));rope.rotation.x=Math.PI/2;rope.position.y=.07;scene.add(rope);
 const pitch=new THREE.Mesh(new THREE.BoxGeometry(.7,.02,4.4),new THREE.MeshLambertMaterial({color:C.soil}));pitch.position.y=.01;scene.add(pitch);
 [-2,2].forEach(z=>{for(let i=-1;i<=1;i++){const s=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.7,6),new THREE.MeshLambertMaterial({color:0xF5F2EB}));s.position.set(i*.1,.35,z);scene.add(s)}});
 const at=t=>new THREE.Vector3(R*Math.cos(t*D2R),0,-R*Math.sin(t*D2R));
 /* two floodlight towers, A and B, on the boundary */
 const tower=(lab)=>{const g=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.1,.16,6,10),new THREE.MeshLambertMaterial({color:C.kajal}));pole.position.y=3;g.add(pole);
  const head=new THREE.Mesh(new THREE.BoxGeometry(1.3,.7,.25),new THREE.MeshLambertMaterial({color:C.haldi,emissive:C.haldi,emissiveIntensity:.45}));head.position.y=6.2;g.add(head);
  g.add(label(lab,0,7.4));scene.add(g);return g};
 function label(t,x,y,col){const c=document.createElement('canvas');c.width=c.height=128;const x2=c.getContext('2d');x2.fillStyle='rgba(255,255,255,.92)';x2.beginPath();x2.arc(64,64,52,0,7);x2.fill();
  x2.fillStyle=col||'#2A2433';x2.font='bold 72px Lexend, Arial';x2.textAlign='center';x2.textBaseline='middle';x2.fillText(t,64,70);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false}));s.scale.set(1.1,1.1,1);s.position.set(x,y,0);return s}
 const TA=tower('A'),TB=tower('B');
 /* the fielder P */
 const P=new THREE.Group();const body=new THREE.Mesh(new THREE.CylinderGeometry(.28,.32,1.3,14),new THREE.MeshLambertMaterial({color:C.neel}));body.position.y=.95;P.add(body);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.24,16,12),new THREE.MeshLambertMaterial({color:0xC68B59}));head.position.y=1.85;P.add(head);
 const legs=new THREE.Mesh(new THREE.CylinderGeometry(.22,.2,.4,10),new THREE.MeshLambertMaterial({color:0xF5F2EB}));legs.position.y=.2;P.add(legs);P.add(label('P',0,2.75,'#B5414F'));scene.add(P);
 const O=label('O',0,1.2,'#2C7A78');O.visible=false;scene.add(O);
 const sPA=strip(C.haldi,.12),sPB=strip(C.haldi,.12),sOA=strip(C.peacock,.1),sOB=strip(C.peacock,.1),sAB=strip(0xffffff,.06);[sPA,sPB,sOA,sOB,sAB].forEach(s=>scene.add(s));sOA.visible=sOB.visible=false;
 let wP=null,wO=null;
 /* state: tower angles (deg), fielder angle, what has been found */
 const S={a:220,b:320,t:90,view:'top',notes:[],step:1,showO:false,minor:null,ok1:false,ok2:false,ok3:false};
 const theta=()=>(S.b-S.a)/2, onMinor=t=>{const u=((t%360)+360)%360;return u>S.a&&u<S.b};
 function place(){const A=at(S.a),B=at(S.b),p=at(S.t);TA.position.copy(A);TB.position.copy(B);P.position.copy(p);
  P.rotation.y=Math.atan2(-((A.x+B.x)/2-p.x),-((A.z+B.z)/2-p.z));
  setStrip(sPA,p,A,.03);setStrip(sPB,p,B,.03);setStrip(sAB,A,B,.025);setStrip(sOA,new THREE.Vector3(),A,.035);setStrip(sOB,new THREE.Vector3(),B,.035);
  wP=wedge(scene,wP,C.sindoor,p,gAng(p,A),gAng(p,B),1.6,.04);
  sOA.visible=sOB.visible=O.visible=S.showO;if(S.showO)wO=wedge(scene,wO,C.peacock,new THREE.Vector3(),gAng(new THREE.Vector3(),A),gAng(new THREE.Vector3(),B),1.3,.045);else if(wO){scene.remove(wO);wO=null}
  const ang=angAt(p,A,B);h.querySelector('.g3-ang').textContent=f1(ang)+'°';
  h.querySelector('.g3-where').textContent=onMinor(S.t)?'on the short arc, between the towers':'on the long arc';
  if(S.view=='eye'){const e=p.clone();e.y=1.8;cam.position.copy(e);cam.lookAt((A.x+B.x)/2,3.2,(A.z+B.z)/2)}}
 function topCam(){cam.position.set(0,25,19.5);cam.lookAt(0,0,.6)}
 /* ---------- the discovery, step by step ---------- */
 const side=h.querySelector('.g3-side');
 function paint(){const th=theta();let s='';
  s+=`<ol class="g3-steps">`;
  s+=`<li class="${S.ok1?'ok':'on'}"><b>1 · Walk and watch.</b> Walk the fielder P round the long side of the boundary. Each time, press <b>Note his angle</b>.
   <div class="g3-notes">${S.notes.map((n,i)=>`<span>Place ${i+1}: <b>${n}°</b></span>`).join('')||'<i>No notes yet.</i>'}</div>
   <button class="btn sm" data-note>Note his angle</button>
   ${S.notes.length>=3&&!S.ok1?`<p class="g3-q"><b>What do you notice?</b></p><button class="btn sm alt" data-a1="change">It changes as he walks</button> <button class="btn sm alt" data-a1="same">It stays the same</button>${S.miss1?'<p class="g3-no">Look at your notes again. Is any of them different?</p>':''}`:''}
   ${S.ok1?`<p class="g3-rule"><b>You found it.</b> Every place on the long arc sees A and B at the same angle: <b>angles standing on the same arc are equal.</b></p>`:''}</li>`;
  if(S.ok1)s+=`<li class="${S.ok2?'ok':'on'}"><b>2 · Cross the rope.</b> Walk P onto the short arc, between the towers.
   ${S.minor!=null?`<p>On the long arc he saw <b>${f1(th)}°</b>. Here he sees <b>${f1(S.minor)}°</b>. Add them:</p><label class="g3-in">${f1(th)} + ${f1(S.minor)} = <input inputmode="decimal" aria-label="The sum of the two angles" class="g3-sum"></label> <button class="btn sm" data-a2>Check</button>${S.miss2?'<p class="g3-no">Add the two numbers again.</p>':''}`:'<p><i>Waiting for him to reach the short arc…</i></p>'}
   ${S.ok2?`<p class="g3-rule"><b>Always 180°.</b> A point on each arc makes a <b>cyclic quadrilateral</b> with A and B: its <b>opposite angles add up to 180°</b>.</p>`:''}</li>`;
  if(S.ok2)s+=`<li class="${S.ok3?'ok':'on'}"><b>3 · Look from the centre.</b> <button class="btn sm alt" data-showo aria-pressed="${S.showO}">${S.showO?'Hide':'Show'} the centre O</button>
   ${S.showO?`<p>∠AOB at the centre is <b>${f1(2*th)}°</b>. P on the long arc sees <b>${f1(th)}°</b>. How do they compare?</p><button class="btn sm alt" data-a3="same">The same</button> <button class="btn sm alt" data-a3="twice">The centre is twice</button> <button class="btn sm alt" data-a3="half">The centre is half</button>${S.miss3?'<p class="g3-no">Divide ∠AOB by his angle.</p>':''}`:''}
   ${S.ok3?`<p class="g3-rule"><b>The angle at the centre is twice the angle on the circle.</b> That is why every P on the long arc sees exactly half of ∠AOB.</p>`:''}</li>`;
  if(S.ok3)s+=`<li class="on"><b>Your turn to test it.</b> Move tower B, then walk P again. Does the rule ever break?<label class="g3-in">Tower B <input type="range" min="250" max="350" value="${S.b}" data-tb aria-label="Move tower B along the boundary"></label><p class="g3-done">Now read on: the lesson below gives the rule its name and its proof.</p></li>`;
  side.innerHTML=s+'</ol>'}
 function note(){if(onMinor(S.t)){S.warn=1;return}const v=f1(angAt(at(S.t),at(S.a),at(S.b)));const far=S.at.every(t=>Math.abs(((t-S.t+540)%360)-180)<160);
  if(S.notes.length&&!far){side.querySelector('.g3-notes').insertAdjacentHTML('beforeend','<em> Walk further before the next note.</em>');return}
  S.notes.push(v);S.at.push(S.t);if(S.notes.length>5){S.notes.shift();S.at.shift()}paint()}
 S.at=[];
 side.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.note!=null){note();return}
  if(b.dataset.a1){if(b.dataset.a1=='same'){S.ok1=true;S.miss1=0}else S.miss1=1;paint();return}
  if(b.dataset.a2!=null){const v=parseFloat(side.querySelector('.g3-sum').value);if(Math.abs(v-180)<.6){S.ok2=true;S.miss2=0}else S.miss2=1;paint();return}
  if(b.dataset.showo!=null){S.showO=!S.showO;place();paint();return}
  if(b.dataset.a3){if(b.dataset.a3=='twice'){S.ok3=true;S.miss3=0}else S.miss3=1;paint();return}});
 side.addEventListener('input',e=>{if(e.target.dataset.tb!=null){S.b=+e.target.value;if(Math.abs(S.t-S.b)<5)S.t=S.b-6;S.notes=[];S.at=[];place();
  side.querySelectorAll('.g3-notes').forEach(n=>n.innerHTML='<i>Tower moved: notes cleared.</i>')}});
 /* ---------- moving the fielder ---------- */
 const walkTo=t=>{t=((t%360)+360)%360;
  /* he may not stand on a tower: step past it, on the side he is walking to */
  for(const k of [S.a,S.b]){const d=((t-k+540)%360)-180;if(Math.abs(d)<4){const dir=Math.sign(((t-S.t+540)%360)-180)||Math.sign(d)||1;t=((k+dir*5)%360+360)%360}}S.t=t;
  if(onMinor(t)&&S.ok1&&!S.ok2){S.minor=angAt(at(t),at(S.a),at(S.b));paint()}place()};
 const rc=new THREE.Raycaster(),gp=new THREE.Plane(new THREE.Vector3(0,1,0),0),hit=new THREE.Vector3();let drag=false;
 const fromMouse=e=>{const r=box.getBoundingClientRect();rc.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-(e.clientY-r.top)/r.height*2+1},cam);if(rc.ray.intersectPlane(gp,hit))walkTo(Math.atan2(-hit.z,hit.x)/D2R)};
 box.addEventListener('pointerdown',e=>{if(S.view!='top')return;drag=true;try{box.setPointerCapture(e.pointerId)}catch(x){}fromMouse(e)});
 box.addEventListener('pointermove',e=>{if(drag)fromMouse(e)});box.addEventListener('pointerup',()=>drag=false);
 box.addEventListener('keydown',e=>{if(e.key=='ArrowLeft'||e.key=='ArrowRight'){e.preventDefault();walkTo(S.t+(e.key=='ArrowLeft'?-3:3)*(S.view=='eye'?-1:1))}if(e.key=='Enter'){e.preventDefault();note()}});
 h.querySelectorAll('[data-walk]').forEach(b=>b.addEventListener('click',()=>walkTo(S.t+(+b.dataset.walk)*6*(S.view=='eye'?-1:1))));
 h.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{S.view=b.dataset.view;h.querySelectorAll('[data-view]').forEach(x=>{const on=x.dataset.view==S.view;x.setAttribute('aria-pressed',on);x.classList.toggle('alt',!on)});P.visible=S.view=='top';if(S.view=='top')topCam();place()}));
 topCam();place();paint();
 const loop=()=>{if(!document.body.contains(box))return;ren.render(scene,cam);requestAnimationFrame(loop)};loop();
 h._g3={S,walkTo,note}};

/* ===================== the cone and the cylinder ===================== */
WG.pour3d=h=>{
 h.innerHTML=`<div class="g3"><div class="g3-stage"><div class="g3-cv" tabindex="0" role="application" aria-label="A cone full of water and an empty glass cylinder with the same base and height. Press Enter to pour."></div>
  <div class="g3-hud" aria-live="polite"><span>Cylinder</span><b class="p3-fill">empty</b><small class="p3-count">0 cones poured</small></div></div>
  <div class="g3-side" aria-live="polite"></div></div>`;
 const box=h.querySelector('.g3-cv');if(typeof THREE=='undefined')return noThree(box);
 const {ren,W,H}=stage(box,16/10),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,W/H,.1,100);cam.position.set(0,4.2,9.5);cam.lookAt(0,1.5,0);
 scene.add(new THREE.HemisphereLight(0xffffff,0x998877,.9));const sun=new THREE.DirectionalLight(0xffffff,.5);sun.position.set(4,8,6);scene.add(sun);
 const C={neel:css('--neel'),water:css('--water'),haldi:css('--marigold'),table:css('--paper-2')};
 const table=new THREE.Mesh(new THREE.BoxGeometry(12,.2,5),new THREE.MeshLambertMaterial({color:C.table}));table.position.y=-.1;scene.add(table);
 const S={r:3.5,h:10,poured:0,guess:null,busy:false,rounds:0};
 const glass=new THREE.MeshPhongMaterial({color:0xffffff,transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false,shininess:90});
 const waterM=new THREE.MeshPhongMaterial({color:C.water,transparent:true,opacity:.78,shininess:40});
 const rimM=new THREE.MeshBasicMaterial({color:C.neel});
 let cyl,cylW,coneG,coneShell,coneW,stream,k,r,hh;const CX=1.9,KX=-1.9;
 function build(){[cyl,cylW,coneG,stream].forEach(o=>o&&scene.remove(o));
  k=.22;r=S.r*k;hh=S.h*k;
  cyl=new THREE.Group();cyl.position.x=CX;
  const wall=new THREE.Mesh(new THREE.CylinderGeometry(r,r,hh,64,1,true),glass);wall.position.y=hh/2;cyl.add(wall);
  [0,hh].forEach(y=>{const t=new THREE.Mesh(new THREE.TorusGeometry(r,.025,8,64),rimM);t.rotation.x=Math.PI/2;t.position.y=y;cyl.add(t)});
  const base=new THREE.Mesh(new THREE.CircleGeometry(r,64),glass);base.rotation.x=-Math.PI/2;base.position.y=.005;cyl.add(base);scene.add(cyl);
  cylW=new THREE.Mesh(new THREE.CylinderGeometry(r*.985,r*.985,1,64),waterM);cylW.position.x=CX;scene.add(cylW);
  /* the cone, point down in a little stand; the pivot is at the centre of its rim, for tilting */
  coneG=new THREE.Group();coneG.position.set(KX,hh,0);
  coneShell=new THREE.Mesh(new THREE.ConeGeometry(r,hh,64,1,true),glass);coneShell.rotation.x=Math.PI;coneShell.position.y=-hh/2;coneG.add(coneShell);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(r,.025,8,64),rimM);rim.rotation.x=Math.PI/2;coneG.add(rim);
  coneW=new THREE.Mesh(new THREE.ConeGeometry(r*.97,hh*.97,64),waterM);coneW.rotation.x=Math.PI;coneG.add(coneW);scene.add(coneG);
  const stand=new THREE.Mesh(new THREE.TorusGeometry(r*.35,.05,8,32),rimM);stand.rotation.x=Math.PI/2;stand.position.set(KX,hh*.35,0);stand.name='stand';scene.getObjectByName('stand')&&scene.remove(scene.getObjectByName('stand'));scene.add(stand);
  stream=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1,10),waterM);stream.visible=false;scene.add(stream);
  setCone(1);setCyl(S.poured/3);hud()}
 /* water in the cone: a smaller cone from the tip (volume grows as height³) */
 function setCone(f){const s=Math.cbrt(Math.max(f,.0001));coneW.visible=f>.002;coneW.scale.set(s,s,s);coneW.position.y=-hh+hh*.97*s/2}
 function setCyl(f){cylW.visible=f>.002;cylW.scale.y=Math.max(f,.0001)*hh*.99;cylW.position.y=cylW.scale.y/2}
 const VOL=x=>(Math.round(x*100)/100).toLocaleString('en-IN');
 function hud(){const fr=['empty','⅓ full','⅔ full','full!'][Math.min(S.poured,3)];h.querySelector('.p3-fill').textContent=fr;h.querySelector('.p3-count').textContent=`${S.poured} cone${S.poured==1?'':'s'} poured`}
 const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
 function pour(){if(S.busy||S.poured>=3||S.guess==null)return;S.busy=true;const t0=performance.now(),T=3200,start=S.poured/3;
  const home=new THREE.Vector3(KX,hh,0),over=new THREE.Vector3(CX-r*.15,hh+r*1.05+.4,0);
  const step=now=>{const u=Math.min(1,(now-t0)/T);
   if(u<.3){const v=ease(u/.3);coneG.position.lerpVectors(home,over,v);coneG.rotation.z=0}
   else if(u<.42){coneG.position.copy(over);coneG.rotation.z=-ease((u-.3)/.12)*1.85}
   else if(u<.8){const v=(u-.42)/.38;coneG.rotation.z=-1.85;setCone(1-v);setCyl(start+v/3);
    const lip=new THREE.Vector3(r,0,0).applyEuler(coneG.rotation).add(coneG.position),top=cylW.scale.y;stream.visible=true;const L=Math.max(.05,lip.y-top);stream.scale.y=L;stream.position.set(lip.x,top+L/2,0)}
   else{stream.visible=false;const v=ease((u-.8)/.2);coneG.rotation.z=-1.85*(1-v);coneG.position.lerpVectors(over,home,v);setCone(0)}
   if(u<1)requestAnimationFrame(step);else{S.poured++;S.busy=false;if(S.poured<3)setTimeout(()=>{setCone(1)},250);hud();paint()}};
  requestAnimationFrame(step)}
 const side=h.querySelector('.g3-side');
 function paint(){const cylV=22/7*S.r*S.r*S.h,coneV=cylV/3;let s='<ol class="g3-steps">';
  s+=`<li class="${S.guess!=null?'ok':'on'}"><b>1 · Guess first.</b> The cone and the glass cylinder have the <b>same base</b> and the <b>same height</b>. How many full cones of water will fill the cylinder?
   <div>${[2,3,4].map(n=>`<button class="btn sm ${S.guess==n?'':'alt'}" data-guess="${n}" aria-pressed="${S.guess==n}">${n} cones</button>`).join(' ')}</div></li>`;
  if(S.guess!=null)s+=`<li class="${S.poured>=3?'ok':'on'}"><b>2 · Pour and count.</b> ${S.poured<3?`<button class="btn sm" data-pour ${S.busy?'disabled':''}>Pour cone ${S.poured+1}</button>`:''}
   <p>${S.poured==0?'The cylinder is empty.':S.poured<3?`${S.poured} cone${S.poured>1?'s':''} poured: the cylinder is ${S.poured==1?'one third':'two thirds'} full.`:'Three cones filled it, right to the top.'}</p>
   ${S.poured>=3?`<p class="g3-rule">${S.guess==3?'<b>You guessed it: three.</b>':`<b>You guessed ${S.guess}; it took three.</b>`} One cone holds <b>one third</b> of its cylinder: <b>cone = ⅓ × πr²h</b>.</p>`:''}</li>`;
  if(S.poured>=3||S.rounds>0)s+=`<li class="on"><b>3 · Does it always take three?</b> Change the size (the cone and the cylinder change together), then pour again.
   <label class="g3-in">Radius r <input type="range" min="2" max="6" step=".5" value="${S.r}" data-r aria-label="Radius in centimetres"> <b>${S.r} cm</b></label>
   <label class="g3-in">Height h <input type="range" min="6" max="14" step="1" value="${S.h}" data-h aria-label="Height in centimetres"> <b>${S.h} cm</b></label>
   <p>Cylinder = 22/7 × ${S.r}² × ${S.h} = <b>${VOL(cylV)} cm³</b><br>Cone = ⅓ of that = <b>${VOL(coneV)} cm³</b></p>
   ${S.rounds>0&&S.poured>=3?`<p class="g3-done">New size, and still three cones. It always takes three. Now read on: the lesson below shows why.</p>`:S.rounds>0?`<p>New size. Pour again and count.</p>`:''}</li>`;
  side.innerHTML=s+'</ol>'}
 side.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.guess){S.guess=+b.dataset.guess;paint();return}if(b.dataset.pour!=null){pour();paint()}});
 side.addEventListener('change',e=>{const t=e.target;if(t.dataset.r!=null||t.dataset.h!=null){if(t.dataset.r!=null)S.r=+t.value;else S.h=+t.value;S.poured=0;S.rounds++;build();paint()}});
 box.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();pour();paint()}});
 build();paint();
 const loop=()=>{if(!document.body.contains(box))return;ren.render(scene,cam);requestAnimationFrame(loop)};loop();
 h._p3={S,pour}};
})();
