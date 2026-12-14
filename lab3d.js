'use strict';
/* the 3D lab page: its title, words and widget; a chapter gives its own in TXT */
Object.assign(TXT,{labTitle:'3D Lab · Circles you can hold',labLead:'Drag to rotate. Slice a ball with a knife and watch the circle grow and shrink — the biggest slice goes through the centre, just like the diameter is the longest chord.',labW:'lab3d',labRow:'Slicing a sphere, a cylinder and a cone · great circle = diameter idea',labHow:'Three.js: rotate, slice'});
/* ===== 3D Lab: slice solids and watch circles appear (three.js) ===== */
WG.lab3d=h=>{
 h.innerHTML=`<div class="wg"><div><div class="l3d" style="width:100%;aspect-ratio:4/3;border-radius:14px;overflow:hidden;background:linear-gradient(#EEF2FF,#fff);touch-action:none;position:relative"></div></div><div class="wc">${sel('shape','Solid',[['sphere','Ball (sphere)'],['cyl','Can (cylinder)'],['cone','Ice-cream cone']],'sphere')}${rng('h','Height of the slice',-95,95,40,1,'')}<div class="rd"></div></div></div>`;
 const box=$('.l3d',h),rd=$('.rd',h);
 if(typeof THREE=='undefined'){box.innerHTML='<p style="padding:20px">The 3D Lab needs an internet connection to load. Everything else works offline.</p>';return}
 const W=box.clientWidth||480,H=box.clientHeight||360,scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,W/H,0.1,100);cam.position.set(0,1.4,6.2);cam.lookAt(0,0,0);
 const ren=new THREE.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));ren.setSize(W,H);box.appendChild(ren.domElement);
 scene.add(new THREE.AmbientLight(0xffffff,.65));const dl=new THREE.DirectionalLight(0xffffff,.7);dl.position.set(3,5,4);scene.add(dl);
 const grp=new THREE.Group();scene.add(grp);let solid=null,plane=null,ring=null,disc=null;const R=1.5;
 const mat=new THREE.MeshPhongMaterial({color:0x7C3AED,transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false});
 const build=(shape)=>{grp.clear();if(shape=='sphere')solid=new THREE.Mesh(new THREE.SphereGeometry(R,48,32),mat);else if(shape=='cyl')solid=new THREE.Mesh(new THREE.CylinderGeometry(R*.8,R*.8,2.6,48,1,true),mat);else solid=new THREE.Mesh(new THREE.ConeGeometry(R,2.8,48,1,true),mat);
  grp.add(solid);grp.add(new THREE.LineSegments(new THREE.EdgesGeometry(solid.geometry,25),new THREE.LineBasicMaterial({color:0x7C3AED,transparent:true,opacity:.35})));
  plane=new THREE.Mesh(new THREE.PlaneGeometry(4.2,4.2),new THREE.MeshBasicMaterial({color:0x0EA5E9,transparent:true,opacity:.12,side:THREE.DoubleSide,depthWrite:false}));plane.rotation.x=-PI/2;grp.add(plane);
  disc=new THREE.Mesh(new THREE.CircleGeometry(1,64),new THREE.MeshBasicMaterial({color:0xF59E0B,transparent:true,opacity:.55,side:THREE.DoubleSide}));disc.rotation.x=-PI/2;grp.add(disc);
  ring=new THREE.Mesh(new THREE.TorusGeometry(1,.035,8,96),new THREE.MeshBasicMaterial({color:0xF4634E}));ring.rotation.x=PI/2;grp.add(ring)};
 let V={};const upd=()=>{const y=V.h/100*(V.shape=='sphere'?R:1.3);let rr=0;if(V.shape=='sphere')rr=Math.sqrt(Math.max(0,R*R-y*y));else if(V.shape=='cyl')rr=R*.8;else rr=R*(1.4-y)/2.8;rr=Math.max(0.001,rr);
  plane.position.y=y;disc.position.y=y;ring.position.y=y;disc.scale.set(rr,rr,1);ring.scale.set(rr,rr,1);
  const unit=v=>(v/R*5).toFixed(2);rd.innerHTML=V.shape=='sphere'?`Ball radius 5 cm · slice ${unit(Math.abs(y))} cm from the centre<br>slice radius = √(5² − ${unit(Math.abs(y))}²) = <b>${unit(rr)} cm</b><br>${Math.abs(y)<0.02?chip('through the centre: the BIGGEST circle — like the diameter is the longest chord',true):chip('the farther from the centre, the smaller the circle',undefined)}`:V.shape=='cyl'?`Every flat slice of a can is the <b>same</b> circle (radius ${unit(rr)} cm): congruent circles!`:`Slices of a cone are circles that grow towards the base. Radius here: <b>${unit(rr)} cm</b>.`};
 live(h,v=>{const ch=v.shape!=V.shape;V=v;if(ch)build(v.shape);upd()});
 let rx=-.35,ry=.6,drag=null;box.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,rx,ry];try{box.setPointerCapture(e.pointerId)}catch(x){}});box.addEventListener('pointermove',e=>{if(!drag)return;ry=drag[3]+(e.clientX-drag[0])/120;rx=clamp(drag[2]+(e.clientY-drag[1])/160,-1.2,1.2)});['pointerup','pointercancel'].forEach(ev=>box.addEventListener(ev,()=>drag=null));
 const loopF=()=>{if(!document.body.contains(box))return;if(!drag)ry+=.003;grp.rotation.set(rx,ry,0);ren.render(scene,cam);requestAnimationFrame(loopF)};loopF()};
