'use strict';
/* =====================================================================
   ✏️ Draw from a question.
   Asha Ma'am describes the figure as a RECIPE (points, lines, given facts);
   this engine places the points so that every given fact is true, measures
   the result, and only then draws it. The answer is never drawn: the
   unknown shows as "?".
   ===================================================================== */
const DR={figs:{},n:0};
const D2R=Math.PI/180;
/* small seeded random */
function drRng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
/* Nelder–Mead minimiser */
function drNM(f,x0,step,iters){const n=x0.length;let S=[x0.slice()];for(let i=0;i<n;i++){const x=x0.slice();x[i]+=step[i];S.push(x)}let F=S.map(f);
 for(let k=0;k<iters;k++){const idx=F.map((v,i)=>i).sort((a,b)=>F[a]-F[b]);S=idx.map(i=>S[i]);F=idx.map(i=>F[i]);if(F[n]-F[0]<1e-10&&k>40)break;
  const c=new Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)c[j]+=S[i][j]/n;
  const pt=t=>c.map((v,j)=>v+t*(S[n][j]-v));const xr=pt(-1),fr=f(xr);
  if(fr<F[0]){const xe=pt(-2),fe=f(xe);if(fe<fr){S[n]=xe;F[n]=fe}else{S[n]=xr;F[n]=fr}}
  else if(fr<F[n-1]){S[n]=xr;F[n]=fr}
  else{const xc=pt(fr<F[n]?-.5:.5),fc=f(xc);if(fc<Math.min(fr,F[n])){S[n]=xc;F[n]=fc}else{for(let i=1;i<=n;i++){S[i]=S[i].map((v,j)=>S[0][j]+.5*(v-S[0][j]));F[i]=f(S[i])}}}}
 return{x:S[0],f:F[0]}}
const drAng=(A,V,B)=>{const a=[A[0]-V[0],A[1]-V[1]],b=[B[0]-V[0],B[1]-V[1]],na=Math.hypot(...a),nb=Math.hypot(...b);if(na<1e-9||nb<1e-9)return 0;return Math.acos(Math.max(-1,Math.min(1,(a[0]*b[0]+a[1]*b[1])/na/nb)))/D2R};
const drSd=(P,l,n)=>{const a=P[l[0]],b=P[l[1]],p=P[n];return(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])};
const drLD=(p,a,b)=>Math.abs((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))/Math.hypot(b[0]-a[0],b[1]-a[1]);
const drD=(A,B)=>Math.hypot(A[0]-B[0],A[1]-B[1]);
function drInter(a,b,c,d){const r=[b[0]-a[0],b[1]-a[1]],s=[d[0]-c[0],d[1]-c[1]],den=r[0]*s[1]-r[1]*s[0];if(Math.abs(den)<1e-9)return null;const t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/den;return[a[0]+t*r[0],a[1]+t*r[1]]}
/* ---------- read and check a recipe ---------- */
const DR_NAME=/^[A-Z]$/;
function drParse(R){const err=[];if(!R||typeof R!='object')return{err:['The recipe must be an object.']};
 const circles=(R.circles&&R.circles.length?R.circles:[{name:'O'}]).slice(0,2).map((c,i)=>({name:String(c.name||(i?'Q':'O')).toUpperCase(),radius:c.radius!=null?+c.radius:null,touch:c.touch||null,distance:c.distance!=null?+c.distance:null,dashed:!!c.dashed,hideCentre:!!c.hide_centre}));
 const pts=[],seen={};circles.forEach(c=>{if(!DR_NAME.test(c.name))err.push('Circle name '+c.name+' must be one capital letter.');seen[c.name]=1;pts.push({name:c.name,kind:'centre',circle:c.name,hidden:c.hideCentre})});
 (R.points||[]).forEach(p=>{const n=String(p.name||'').toUpperCase();if(!DR_NAME.test(n)){err.push('Point name "'+p.name+'" must be one capital letter (rename, e.g. P′ → Q).');return}if(seen[n]){if(circles.some(c=>c.name==n))return;err.push('Point '+n+' is defined twice.');return}seen[n]=1;
  const q={name:n};const cn=x=>String(x||circles[0].name).toUpperCase();
  if(p.on!=null){q.kind='on';q.circle=cn(p.on)}
  else if(p.outside!=null){q.kind='out';q.circle=cn(p.outside)}
  else if(p.inside!=null){q.kind='in';q.circle=cn(p.inside)}
  else if(p.midpoint){q.kind='mid';q.of=String(p.midpoint).toUpperCase()}
  else if(p.foot){q.kind='foot';q.from=String(p.foot).toUpperCase();q.line=String(p.line||'').toUpperCase()}
  else if(p.cross){q.kind='cross';q.l1=String(p.cross[0]||'').toUpperCase();q.l2=String(p.cross[1]||'').toUpperCase()}
  else if(p.tangent_from){q.kind='tanpt';q.from=String(p.tangent_from).toUpperCase();q.circle=cn(p.circle);q.side=+p.side<0?-1:1}
  else if(p.extend){q.kind='ext';q.line=String(p.extend).toUpperCase();q.t=p.ratio!=null?+p.ratio:null}
  else if(p.on_line){q.kind='online';q.line=String(p.on_line).toUpperCase()}
  else if(p.second_meet){q.kind='meet';q.from=String(p.second_meet[0]).toUpperCase();q.thru=String(p.second_meet[1]).toUpperCase();q.circle=cn(p.circle)}
  else q.kind='free';
  if(p.on!=null&&p.arc&&p.of){q.arcSide={major:true,minor:false}[String(p.arc).toLowerCase()];q.arcOf=String(p.of).toUpperCase()}
  pts.push(q)});
 const ok=n=>!!seen[n];
 const chk2=(s,w)=>{if(typeof s!='string'||s.length!=2||!ok(s[0])||!ok(s[1]))err.push(w+' "'+s+'" must name two defined points, like "AB".')};
 pts.forEach(q=>{if(q.kind=='mid'||q.kind=='ext'||q.kind=='online')chk2(q.of||q.line,'Line');if(q.kind=='foot'){if(!ok(q.from))err.push('foot: unknown point '+q.from);chk2(q.line,'Line')}if(q.kind=='cross'){chk2(q.l1,'Line');chk2(q.l2,'Line')}if(q.kind=='tanpt'&&!ok(q.from))err.push('tangent_from: unknown point '+q.from)});
 pts.forEach(q=>{if(q.arcOf!=null&&q.arcSide!=null){if(q.arcOf.length!=2||!ok(q.arcOf[0])||!ok(q.arcOf[1]))err.push('arc of "'+q.arcOf+'" must be two defined points');}});
 const lines=(R.lines||[]).map(s=>String(s).toUpperCase());lines.forEach(s=>chk2(s,'Line'));
 const tangents=(R.tangents||[]).map(s=>String(s).toUpperCase()).filter(s=>{if(!ok(s)){err.push('Tangent at unknown point '+s);return false}return true});
 const given=[],find=[];
 const angOk=a=>typeof a=='string'&&/^[A-Z]{3}>?$/.test(a)&&ok(a[0])&&ok(a[1])&&ok(a[2]);
 (R.given||[]).forEach(g=>{if(g.angle!=null){const a=String(g.angle).toUpperCase().replace('∠','');if(!angOk(a)){err.push('Angle "'+g.angle+'" must be three defined points like "AOB" (add ">" for reflex).');return}given.push({t:'ang',a,v:+g.value,show:g.show!==false})}
  else if(g.length!=null){const s=String(g.length).toUpperCase();chk2(s,'Length');given.push({t:'len',s,v:+g.value,u:g.unit||'',show:g.show!==false})}
  else if(g.right!=null){const a=String(g.right).toUpperCase();if(!angOk(a)){err.push('Right angle "'+g.right+'" must be three points like "OAT".');return}given.push({t:'right',a})}
  else if(g.equal){const [x,y]=g.equal.map(s=>String(s).toUpperCase());chk2(x,'Equal');chk2(y,'Equal');given.push({t:'eq',x,y})}
  else if(g.parallel){const [x,y]=g.parallel.map(s=>String(s).toUpperCase());chk2(x,'Parallel');chk2(y,'Parallel');given.push({t:'par',x,y})}
  else if(g.equal_angles){const [x,y]=g.equal_angles.map(s=>String(s).toUpperCase());if(!angOk(x)||!angOk(y)){err.push('equal_angles needs two angles like ["ABD","DBC"]');return}given.push({t:'eqa',x,y})}
  else if(g.tangent){const l=String(g.tangent).toUpperCase();chk2(l,'Tangent line');given.push({t:'tanl',l,c:String(g.circle||circles[0].name).toUpperCase()})}
  else if(g.same_side||g.opposite_side){const pr=(g.same_side||g.opposite_side).map(x=>String(x).toUpperCase()),l=String(g.of||g.line||'').toUpperCase();chk2(l,'Side line');if(!ok(pr[0])||!ok(pr[1])){err.push('same_side/opposite_side needs two defined points');return}given.push({t:'side',p:pr,l,same:!!g.same_side})}
  else if(g.diameter){const s=String(g.diameter).toUpperCase();chk2(s,'Diameter');given.push({t:'dia',s})}});
 (R.find||[]).forEach(f=>{if(f.angle!=null){const a=String(f.angle).toUpperCase().replace('∠','');if(angOk(a))find.push({t:'ang',a});else err.push('find angle "'+f.angle+'" is not three defined points.')}else if(f.length!=null){const s=String(f.length).toUpperCase();chk2(s,'find length');find.push({t:'len',s})}});
 pts.forEach(q=>{if(q.arcOf&&q.arcSide!=null&&q.arcOf.length==2)given.push({t:'side',p:[q.name,q.circle],l:q.arcOf,same:q.arcSide})});
 const order=R.order?String(R.order).toUpperCase().split('').filter(ok):null;
 if(pts.length>16)err.push('Too many points (max 16).');
 return{err,circles,pts,lines,tangents,given,find,order,title:String(R.title||'').slice(0,90),dashed:(R.dashed||[]).map(s=>String(s).toUpperCase())}}
/* ---------- build positions from parameters ---------- */
function drLayout(M,x){let i=0;const nx=()=>x[i++];const P={},C={};
 const c0=M.circles[0];C[c0.name]=[0,0,1];
 if(M.circles[1]){const c1=M.circles[1];let r1=c1.radius!=null&&c0.radius?c1.radius/c0.radius:Math.exp(nx());let d;
  if(c1.touch=='outside')d=1+r1;else if(c1.touch=='inside')d=Math.abs(1-r1);else if(c1.distance!=null&&c0.radius)d=c1.distance/c0.radius;else d=Math.exp(nx());
  const th=nx();C[c1.name]=[d*Math.cos(th),d*Math.sin(th),r1]}
 const L=s=>[P[s[0]],P[s[1]]];
 for(const q of M.pts){const c=C[q.circle]||C[c0.name];
  switch(q.kind){
   case'centre':P[q.name]=[c[0],c[1]];break;
   case'on':{const t=nx();P[q.name]=[c[0]+c[2]*Math.cos(t),c[1]+c[2]*Math.sin(t)];break}
   case'out':{const k=1.08+Math.abs(nx()),t=nx();P[q.name]=[c[0]+c[2]*k*Math.cos(t),c[1]+c[2]*k*Math.sin(t)];break}
   case'in':{const k=.92/(1+Math.exp(-nx())),t=nx();P[q.name]=[c[0]+c[2]*k*Math.cos(t),c[1]+c[2]*k*Math.sin(t)];break}
   case'free':{P[q.name]=[nx(),nx()];break}
   case'mid':{const [a,b]=L(q.of);P[q.name]=a&&b?[(a[0]+b[0])/2,(a[1]+b[1])/2]:[NaN,NaN];break}
   case'foot':{const p=P[q.from],[a,b]=L(q.line);if(!p||!a||!b){P[q.name]=[NaN,NaN];break}const u=[b[0]-a[0],b[1]-a[1]],l=u[0]*u[0]+u[1]*u[1],t=((p[0]-a[0])*u[0]+(p[1]-a[1])*u[1])/l;P[q.name]=[a[0]+t*u[0],a[1]+t*u[1]];break}
   case'cross':{const [a,b]=L(q.l1),[d,e]=L(q.l2);P[q.name]=(a&&b&&d&&e&&drInter(a,b,d,e))||[NaN,NaN];break}
   case'tanpt':{const p=P[q.from];if(!p){P[q.name]=[NaN,NaN];break}const O=[c[0],c[1]],d=drD(p,O);if(d<=c[2]*1.0001){P[q.name]=[NaN,NaN];break}const al=Math.acos(c[2]/d),b=Math.atan2(p[1]-O[1],p[0]-O[0])+q.side*al;P[q.name]=[O[0]+c[2]*Math.cos(b),O[1]+c[2]*Math.sin(b)];break}
   case'ext':{const [a,b]=L(q.line);const t=q.t!=null?q.t:.25+Math.abs(nx());P[q.name]=a&&b?[b[0]+(b[0]-a[0])*t,b[1]+(b[1]-a[1])*t]:[NaN,NaN];break}
   case'online':{const [a,b]=L(q.line);const t=1/(1+Math.exp(-nx()));P[q.name]=a&&b?[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]:[NaN,NaN];break}
   case'meet':{const p=P[q.from],a=P[q.thru];if(!p||!a){P[q.name]=[NaN,NaN];break}const O=[c[0],c[1]],u=[a[0]-p[0],a[1]-p[1]],uu=u[0]*u[0]+u[1]*u[1],w=[p[0]-O[0],p[1]-O[1]],B=2*(u[0]*w[0]+u[1]*w[1]),Cc=w[0]*w[0]+w[1]*w[1]-c[2]*c[2],disc=B*B-4*uu*Cc;if(disc<0){P[q.name]=[NaN,NaN];break}
    const s1=(-B-Math.sqrt(disc))/(2*uu),s2=(-B+Math.sqrt(disc))/(2*uu);const pick=Math.abs(s1-1)<Math.abs(s2-1)?s2:s1;P[q.name]=[p[0]+u[0]*pick,p[1]+u[1]*pick];break}}}
 return{P,C}}
function drNParams(M){let n=0;if(M.circles[1]){const c1=M.circles[1];if(!(c1.radius!=null&&M.circles[0].radius))n++;if(!(c1.touch=='outside'||c1.touch=='inside'||(c1.distance!=null&&M.circles[0].radius)))n++;n++}
 M.pts.forEach(q=>{n+={on:1,out:2,in:2,free:2,ext:q.t!=null?0:1,online:1}[q.kind]||0});return n}
/* angle at V, reflex if key ends with '>' (measured in drawing, y up) */
const drA=(P,k)=>{const g=drAng(P[k[0]],P[k[1]],P[k[2]]);return k.endsWith('>')?360-g:g};
function drCost(M,lay){const {P,C}=lay;let s=0;for(const v of Object.values(P))if(!isFinite(v[0])||!isFinite(v[1]))return 1e9;
 const lens=[];
 for(const g of M.given){if(g.t=='ang'){const d=drA(P,g.a)-g.v;s+=d*d}else if(g.t=='right'){const d=drA(P,g.a)-90;s+=d*d}
  else if(g.t=='len')lens.push([drD(P[g.s[0]],P[g.s[1]]),g.v]);
  else if(g.t=='eq'){const r=Math.log((drD(P[g.x[0]],P[g.x[1]])+1e-9)/(drD(P[g.y[0]],P[g.y[1]])+1e-9));s+=r*r*4000}
  else if(g.t=='eqa'){const d=drA(P,g.x)-drA(P,g.y);s+=d*d}
  else if(g.t=='par'){const a=Math.atan2(P[g.x[1]][1]-P[g.x[0]][1],P[g.x[1]][0]-P[g.x[0]][0]),b=Math.atan2(P[g.y[1]][1]-P[g.y[0]][1],P[g.y[1]][0]-P[g.y[0]][0]);let d=((a-b)/D2R)%180;if(d<0)d+=180;d=Math.min(d,180-d);s+=d*d}
  else if(g.t=='tanl'){const c=C[g.c]||C[M.circles[0].name];const r=drLD([c[0],c[1]],P[g.l[0]],P[g.l[1]])/c[2]-1;s+=r*r*40000}
  else if(g.t=='side'){const u=drSd(P,g.l,g.p[0]),v=drSd(P,g.l,g.p[1]);const bad=g.same?u*v<0:u*v>0;if(bad)s+=400+Math.min(Math.abs(u),Math.abs(v))*400}
  else if(g.t=='dia'){const c=C[M.circles[0].name],A=P[g.s[0]],B=P[g.s[1]];const m=[(A[0]+B[0])/2,(A[1]+B[1])/2];s+=(drD(m,c)/c[2]*100)**2}}
 /* lengths: the radius sets the scale when it is given; otherwise only the ratios matter */
 const r0=M.circles[0].radius;if(lens.length){const sc=r0?r0:Math.exp(lens.reduce((a,[m,v])=>a+Math.log(v/m),0)/lens.length);lens.forEach(([m,v])=>{const r=Math.log(m*sc/v);s+=r*r*4000})}
 /* order of points round circle 0 (anticlockwise) */
 if(M.order&&M.order.length>2){const c=C[M.circles[0].name];const an=M.order.map(n=>Math.atan2(P[n][1]-c[1],P[n][0]-c[0]));let bad=0;for(let i=0;i<an.length;i++){let d=an[(i+1)%an.length]-an[i];while(d<0)d+=2*Math.PI;bad+=d}s+=Math.max(0,bad/(2*Math.PI)-1.001)*400}
 s*=100;
 /* keep it readable: points on a circle not too close, nothing absurdly far */
 const onc=M.pts.filter(q=>q.kind=='on'||q.kind=='tanpt'||q.kind=='meet');for(let i=0;i<onc.length;i++)for(let j=i+1;j<onc.length;j++){const d=drD(P[onc[i].name],P[onc[j].name]);if(d<.62)s+=(.62-d)**2*60}
 const all=Object.values(P);for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const d=drD(all[i],all[j]);if(d<.3)s+=(.3-d)**2*80}
 for(const v of all){const d=Math.hypot(v[0],v[1]);if(d>2.6)s+=(d-2.6)**2*5}
 return s}
/* tolerance check, measured values for Asha Ma’am */
function drCheck(M,lay){const {P}=lay;const bad=[],meas={};const r0=M.circles[0].radius;const lens=M.given.filter(g=>g.t=='len');
 const sc=r0?r0:(lens.length?Math.exp(lens.reduce((a,g)=>a+Math.log(g.v/drD(P[g.s[0]],P[g.s[1]])),0)/lens.length):null);
 for(const g of M.given){if(g.t=='ang'){const m=drA(P,g.a);if(Math.abs(m-g.v)>1)bad.push(`∠${g.a.replace('>','')} came out ${m.toFixed(1)}°, not ${g.v}°`)}
  else if(g.t=='right'){const m=drA(P,g.a);if(Math.abs(m-90)>1)bad.push(`∠${g.a} came out ${m.toFixed(1)}°, not 90°`)}
  else if(g.t=='len'&&sc){const m=drD(P[g.s[0]],P[g.s[1]])*sc;if(Math.abs(m-g.v)/g.v>.02)bad.push(`${g.s} came out ${m.toFixed(2)}, not ${g.v}`)}
  else if(g.t=='eq'){const a=drD(P[g.x[0]],P[g.x[1]]),b=drD(P[g.y[0]],P[g.y[1]]);if(Math.abs(a-b)/Math.max(a,b)>.02)bad.push(`${g.x} and ${g.y} are not equal`)}
  else if(g.t=='eqa'){const a=drA(P,g.x),b=drA(P,g.y);if(Math.abs(a-b)>1)bad.push(`∠${g.x} (${a.toFixed(1)}°) and ∠${g.y} (${b.toFixed(1)}°) are not equal`)}
  else if(g.t=='par'){const a=Math.atan2(P[g.x[1]][1]-P[g.x[0]][1],P[g.x[1]][0]-P[g.x[0]][0]),b=Math.atan2(P[g.y[1]][1]-P[g.y[0]][1],P[g.y[1]][0]-P[g.y[0]][0]);let d=((a-b)/D2R)%180;if(d<0)d+=180;if(Math.min(d,180-d)>1)bad.push(`${g.x} and ${g.y} are not parallel`)}
  else if(g.t=='tanl'){const c=lay.C[g.c]||lay.C[M.circles[0].name];if(Math.abs(drLD([c[0],c[1]],P[g.l[0]],P[g.l[1]])/c[2]-1)>.02)bad.push(`${g.l} does not touch circle ${g.c}`)}
  else if(g.t=='side'){const u=drSd(P,g.l,g.p[0]),v=drSd(P,g.l,g.p[1]);if(g.same?u*v<0:u*v>0)bad.push(`${g.p[0]} and ${g.p[1]} are not on ${g.same?'the same side':'opposite sides'} of ${g.l}`)}
  else if(g.t=='dia'){const c=lay.C[M.circles[0].name],A=P[g.s[0]],B=P[g.s[1]];if(drD([(A[0]+B[0])/2,(A[1]+B[1])/2],c)>.02)bad.push(`${g.s} does not pass through the centre`)}}
 for(const f of M.find){if(f.t=='ang')meas['∠'+f.a.replace('>','')+(f.a.endsWith('>')?' (reflex)':'')]=+drA(P,f.a).toFixed(1);else if(sc)meas[f.s]=+(drD(P[f.s[0]],P[f.s[1]])*sc).toFixed(2)}
 if(M.order&&M.order.length>2){const c=lay.C[M.circles[0].name];const an=M.order.map(n=>Math.atan2(P[n][1]-c[1],P[n][0]-c[0]));let tot=0;for(let i=0;i<an.length;i++){let d=an[(i+1)%an.length]-an[i];while(d<0)d+=2*Math.PI;tot+=d}if(tot/(2*Math.PI)>1.01)bad.push('the points are not in the order '+M.order.join(''))}
 return{bad,meas,scale:sc}}
/* solve: many starts, keep the best */
function drSolve(M,seed){const n=drNParams(M),rnd=drRng(seed||12345);let best=null;
 const tries=n==0?1:Math.min(60,12+n*8);
 for(let t=0;t<tries;t++){const x0=[];for(let i=0;i<n;i++)x0.push((rnd()*2-1)*Math.PI);const f=x=>drCost(M,drLayout(M,x));
  let r=drNM(f,x0,x0.map(()=>.6),600);r=drNM(f,r.x,r.x.map(()=>.15),400);if(!best||r.f<best.f)best=r;if(best.f<1e-6&&t>3)break}
 const lay=drLayout(M,best?best.x:[]);return{lay,cost:best?best.f:0}}
/* ---------- draw: fit to the canvas and make a fig() spec ---------- */
const DR_HELP='αβγδεζηθικλμνξπρστυφχψω';
function drSpec(M,lay,hl){hl=hl||{};const W=300,H=236;const {P,C}=lay;
 /* math coords (y up) → screen; fit everything including circles */
 const xs=[],ys=[];Object.values(P).forEach(p=>{xs.push(p[0]);ys.push(p[1])});Object.values(C).forEach(c=>{xs.push(c[0]-c[2],c[0]+c[2]);ys.push(c[1]-c[2],c[1]+c[2])});
 const tl=M.tangents.length?.55:0;const minx=Math.min(...xs)-tl,maxx=Math.max(...xs)+tl,miny=Math.min(...ys)-tl,maxy=Math.max(...ys)+tl;
 const s=Math.min((W-50)/(maxx-minx),(H-44)/(maxy-miny)),ox=W/2-s*(minx+maxx)/2,oy=H/2+s*(miny+maxy)/2;
 const T=p=>[+(ox+s*p[0]).toFixed(2),+(oy-s*p[1]).toFixed(2)];
 const p={},hide=[],cs=[];M.circles.forEach((c,i)=>{const cc=C[c.name];cs.push([ox+s*cc[0],oy-s*cc[1],s*cc[2],c.dashed?'dash':'']);});
 for(const [n,v] of Object.entries(P))p[n]=T(v);
 M.pts.forEach(q=>{if(q.hidden)hide.push(q.name)});
 let hi=0;const helper=v=>{const n=DR_HELP[hi++];p[n]=v;hide.push(n);return n};
 const segs=[...M.lines];
 /* tangent lines: through the point, along the tangent direction */
 M.tangents.forEach(t=>{const q=M.pts.find(x=>x.name==t);const cn=q&&q.circle||M.circles[0].name;const c=C[cn];const v=P[t];const u=[v[0]-c[0],v[1]-c[1]],l=Math.hypot(...u),tg=[-u[1]/l,u[0]/l],L=c[2]*.95;
  const a=helper(T([v[0]+tg[0]*L,v[1]+tg[1]*L])),b=helper(T([v[0]-tg[0]*L,v[1]-tg[1]*L]));segs.push(a+b)});
 const sp={w:W,h:H,c:cs,p,s:segs.join(' '),hide:hide.join(''),noRad:false,a:[],ra:'',t:'',t2:'',len:[],col:{},fill:[]};
 if(M.dashed.length)sp.d=M.dashed.join(' ');
 /* marks */
 const ras=[];let ar=18;
 M.given.forEach(g=>{if(g.t=='ang'&&g.show)sp.a.push([g.a,(+g.v.toFixed(1))+'°',ar+=0,'#E8553F']);if(g.t=='right')ras.push(g.a);if(g.t=='eq'){sp.t+=(sp.t?' ':'')+g.x+' '+g.y}if(g.t=='eqa'){sp.a.push([g.x,'',16,'#7C3AED']);sp.a.push([g.y,'',16,'#7C3AED'])}if(g.t=='len'&&g.show){const a=p[g.s[0]],b=p[g.s[1]],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],busy=Object.values(p).some(v=>Math.hypot(v[0]-m[0],v[1]-m[1])<14&&v!==a&&v!==b);sp.len.push([g.s,g.v+(g.u?' '+g.u:''),busy?-20:12])}if(g.t=='par'){sp.pa=(sp.pa?sp.pa+' ':'')+g.x+' '+g.y}});
 M.find.forEach(f=>{if(f.t=='ang')sp.a.push([f.a,'?',24,'#0284C7']);else sp.len.push([f.s,'?',12])});
 sp.ra=ras.join(' ');
 /* highlights for a teaching step */
 (hl.red||[]).forEach(sg=>{sg=String(sg).toUpperCase();if(sg.length==2&&p[sg[0]]&&p[sg[1]]){sp.col[sg]='#E8553F';sp.col[sg[1]+sg[0]]='#E8553F';if(!segs.includes(sg)&&!segs.includes(sg[1]+sg[0]))sp.s+=' '+sg}});
 (hl.shade||[]).forEach(tr=>{tr=String(tr).toUpperCase();if([...tr].every(n=>p[n]))sp.fill.push([tr,'#F59E0B'])});
 let raw='';(hl.arcs||[]).forEach(a=>{const A=P[String(a.from||'').toUpperCase()],B=P[String(a.to||'').toUpperCase()],cn=M.circles[0].name,c=C[cn];if(!A||!B)return;
  const ang=v=>Math.atan2(v[1]-c[1],v[0]-c[0])/D2R;let d1=ang(A),d2=ang(B);const span=((d2-d1)%360+360)%360;
  const ref=a.avoid?P[String(a.avoid).toUpperCase()]:a.through?P[String(a.through).toUpperCase()]:null;let useAB=span<=180;
  if(ref){const r=((ang(ref)-d1)%360+360)%360,inAB=r<span;useAB=a.avoid?!inAB:inAB}
  if(!useAB){const t=d1;d1=d2;d2=t}raw+=typeof flArc=='function'?flArc(ox+s*c[0],oy-s*c[1],s*c[2],d1,d2,'#0E9F6E',7):''});
 if(raw)sp.raw=raw;
 if(!sp.fill.length)delete sp.fill;
 return sp}
/* the one entry point for the tool */
function drBuild(R,seed){const M=drParse(R);if(M.err.length)return{ok:false,errors:M.err.slice(0,6)};
 const {lay,cost}=drSolve(M,seed);const ck=drCheck(M,lay);
 const id='D'+(++DR.n);DR.figs[id]={M,lay,R};
 return{ok:ck.bad.length==0,id,bad:ck.bad,measured:ck.meas,scale:ck.scale,cost}}
function drFig(id,hl){const d=DR.figs[id];if(!d)return'';return fig(drSpec(d.M,d.lay,hl),'qfig drfig')}

/* the recipe format, shared by Asha Ma’am's instructions and the drawing test */
const DR_DOC=` {"title":"short","circles":[{"name":"O","radius":5}] (radius only if given; optional 2nd circle {"name":"Q","radius":3,"touch":"outside"|"inside"} or {"distance":8}),
  "points":[{"name":"A","on":"O"} | {"name":"P","on":"O","arc":"major"|"minor","of":"AB"} | {"name":"P","outside":"O"} | {"name":"X","inside":"O"} | {"name":"M","midpoint":"AB"} | {"name":"N","foot":"O","line":"AB"} | {"name":"X","cross":["AB","CD"]} | {"name":"T","tangent_from":"P","side":1} (side -1 = the other tangent) | {"name":"E","extend":"BA"} (BA produced beyond A) | {"name":"K","on_line":"AB"} | {"name":"C","second_meet":["P","A"]} (line PA meets the circle again at C)],
  "order":"ABCD" (optional: anticlockwise order on the main circle), "lines":["AB","OA"], "tangents":["A"] (tangent line at A),
  "given":[{"angle":"AOB","value":100} ("AOB>" = reflex) | {"length":"AB","value":16,"unit":"cm"} | {"right":"OAT"} | {"equal":["PA","PB"]} | {"equal_angles":["ABD","DBC"]} | {"parallel":["AB","DC"]} | {"diameter":"AB"} | {"tangent":"AB"} (line AB touches the circle) | {"same_side":["P","Q"],"of":"AB"} | {"opposite_side":["T","P"],"of":"AB"}],
  "find":[{"angle":"APB"} | {"length":"PT"}]}
 Point names: ONE capital letter each (rename P′ → Q and say so). Put EVERY fact from the question in "given" — that is how the website places the points; never put the answer in "given". The website checks every given value against the drawing. If it says a fact did not fit, you misread the question or used the wrong arc/side: fix the recipe and call draw_figure again. The tool also returns the measured value of each "find" — use it to check your own working, but never tell it before the student has tried.
`;
/* ---------- 🧪 the drawing test: can Asha Ma’am draw the book's questions from their words alone? ---------- */
function drBookSet(){return(typeof Q!='undefined'?Q:[]).map((q,i)=>{const a=q.o&&q.o[q.a];const t=String(a||'').replace(/<[^>]+>/g,'').trim();const m=t.match(/^(-?\d+(?:\.\d+)?)\s*(°|cm|m|units?)?$/);return m?{i,q,v:+m[1],deg:m[2]=='°'}:null}).filter(Boolean)}
WG.drawTest=h=>{const set=drBookSet();let stop=false;
 h.innerHTML=`<p class="intro">Asha Ma’am reads each book question <b>from its words only</b>, writes a drawing recipe, and the site draws and checks it. A question passes when the drawing fits every given fact <b>and</b> the value it measures for the unknown equals the book’s answer. ${set.length} book questions have a number as their answer. Each question uses one or two Claude requests on your account.</p>
 <div class="tabs"><select class="dt-n"><option value="10">10 questions</option><option value="25">25 questions</option><option value="${set.length}">All ${set.length}</option></select><button class="btn sm" data-go>Run the test</button><button class="btn sm alt" data-stop hidden>Stop</button></div><p class="dt-sum"></p><div class="dt-rows"></div>`;
 const rows=$('.dt-rows',h),sum=$('.dt-sum',h);
 $('[data-stop]',h).onclick=()=>{stop=true};
 $('[data-go]',h).onclick=async()=>{if(!aiOn()){sum.textContent='Live Claude is not available here.';return}stop=false;$('[data-go]',h).disabled=true;$('[data-stop]',h).hidden=false;rows.innerHTML='';
  const n=+$('.dt-n',h).value;let pass=0,drawn=0,done=0;
  for(const it of set.slice(0,n)){if(stop)break;const q=it.q,row=document.createElement('div');row.className='dt-row';row.innerHTML=`<div class="dt-h"><b>${tEsc(q.ref||'Q'+(it.i+1))}</b> <span class="dt-st">⏳ reading…</span></div><p class="dt-q">${tEsc(tPlain(q.q)).slice(0,400)}</p><div class="dt-figs"><div>${q.fig?fig(q.fig,'qfig'):'<i>(no book figure)</i>'}<small>Book</small></div><div class="dt-mine"></div></div>`;rows.appendChild(row);
   const ask=extra=>AI.s.json(`${DR_DOC}\n\nWrite the draw_figure recipe for the question below. Every fact in the question goes in "given"; the quantity asked for goes in "find" (one item). If a figure is described in words, follow it exactly. Reply with only JSON: {"recipe":{...}}\n${extra||''}\nQuestion: ${tPlain(q.q)}`,{modelTier:'default',cache:false});
   let res=null,tries=0,last=null;
   try{for(tries=1;tries<=2;tries++){const j=await ask(last?`Your last recipe did not fit: ${last.join('; ')}. Fix it.`:'');const R=j&&j.recipe?j.recipe:j;res=drBuild(R,7+tries);if(res.errors){last=res.errors;continue}if(res.ok)break;last=res.bad}}
   catch(e){res={errors:[e.code||e.message||'error']}}
   done++;const st=$('.dt-st',row);
   if(res&&res.ok){drawn++;$('.dt-mine',row).innerHTML=drFig(res.id)+'<small>Asha Ma’am’s drawing</small>';const vals=Object.values(res.measured||{});const hit=vals.some(v=>it.deg?Math.abs(v-it.v)<=1:Math.abs(v-it.v)/Math.max(1,Math.abs(it.v))<=.02);if(hit)pass++;
    st.innerHTML=hit?`✅ drawn${tries>1?' (after one fix)':''} · unknown measures ${vals.join(', ')} = book answer ${it.v}`:`🟡 drawn, but the unknown measures ${vals.join(', ')||'—'} (book: ${it.v})`;row.classList.add(hit?'dt-ok':'dt-mid')}
   else{st.innerHTML='❌ could not draw it: '+tEsc((res&&(res.errors||res.bad)||[]).slice(0,2).join('; '));row.classList.add('dt-bad')}
   sum.innerHTML=`<b>${pass} of ${done}</b> fully correct · ${drawn} of ${done} drawn so that every given fact fits.`}
  $('[data-go]',h).disabled=false;$('[data-stop]',h).hidden=true}};
