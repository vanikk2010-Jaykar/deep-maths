'use strict';
/* =====================================================================
   Asha Ma'am's voice.
   - VO.read(lines) speaks several lines as ONE reading (no gaps, no
     breaking between sentences), and tells the caller as each line starts.
   - A speaker button on every block of text reads that block.
   - The "Read aloud" switch in the top bar reads each page by itself.
   ===================================================================== */
const VO={t:null,on:false,owner:null,lineCb:null,state:'idle',ready:[],
 canSpeak(){return!!this.t},
 mv(){return ST.mvSound!==false},setMv(v){ST.mvSound=!!v;save()},
 whenReady(f){if(this.t)f();else this.ready.push(f)},
 /* write maths the way a teacher says it */
 clean(h){let s=String(h==null?'':h).replace(/<sup>2<\/sup>/g,'²').replace(/<[^>]+>/g,' ').replace(/\{\{([^}|]*)\/([^}]*)\}\}/g,'$1 over $2');
  s=s.replace(/&nbsp;/g,' ').replace(/&amp;/g,' and ').replace(/&lt;/g,' less than ').replace(/&gt;/g,' more than ').replace(/&[a-z]+;/g,' ');
  s=s.replace(/reflex ∠/g,'reflex angle ').replace(/∠\s?([A-Z]{3})/g,(m,a)=>'angle '+a.split('').join(' ')).replace(/∠/g,'angle ').replace(/△\s?([A-Z]{3})/g,(m,a)=>'triangle '+a.split('').join(' '))
   .replace(/\b([A-Z])([A-Z])\b/g,'$1 $2').replace(/(\d)\s?cm²/g,'$1 square centimetres').replace(/(\d)\s?m²/g,'$1 square metres').replace(/(\d)\s?cm\b/g,'$1 centimetres').replace(/(\d)\s?m\b/g,'$1 metres')
   .replace(/(\d+(?:\.\d+)?)°/g,'$1 degrees').replace(/°/g,' degrees').replace(/⟂|⊥/g,' perpendicular to ').replace(/∥/g,' parallel to ').replace(/×/g,' times ').replace(/÷/g,' divided by ')
   .replace(/−/g,' minus ').replace(/ = /g,' equals ').replace(/√\(?/g,'root ').replace(/²/g,' squared').replace(/π/g,'pi').replace(/→/g,', so ').replace(/≈/g,' about ').replace(/₁/g,' 1').replace(/₂/g,' 2')
   .replace(/[⭐✓✗✅❌🔊🎉👍💡🏠🧑‍🏫📖🎥]/gu,' ').replace(/\s+/g,' ').replace(/(\.\s*){2,}/g,'. ').trim();return s},
 /* one paragraph per line, each line under the 2,000-character limit, split at sentence ends */
 split(text){const out=[];let cur='';for(const sen of String(text).match(/[^.!?]+[.!?]*\s*/g)||[]){if((cur+sen).length>1500&&cur){out.push(cur.trim());cur=''}cur+=sen}if(cur.trim())out.push(cur.trim());return out},
 read(items,opt={}){if(!this.t)return Promise.resolve(false);this.stop();this.owner=opt.owner||null;this.lineCb=opt.onLine||null;
  const lines=[];items.forEach((it,i)=>{const text=this.clean(typeof it=='string'?it:it.text);if(!text)return;this.split(text).forEach((p,j)=>lines.push({text:p,id:j==0?(it.id||'l'+i):(it.id||'l'+i)+'~'+j,language:'en'}))});
  if(!lines.length)return Promise.resolve(true);const me=this.owner;
  return this.t.speak(lines,{rate:ST.voRate||.95}).then(()=>true,()=>false).finally(()=>{if(this.owner===me){this.owner=null;this.lineCb=null}})},
 say(html,opt){return this.read([{text:html,id:'x'}],opt)},
 stop(){if(this.t&&this.state!='idle'){try{this.t.stop()}catch(e){}}this.owner=null;this.lineCb=null;$$('.spk.on,.reading').forEach(e=>e.classList.remove('on','reading'))},
 stopIf(owner){if(this.owner===owner)this.stop()}};
function voInit(){if(!AI.tts||VO.t)return;VO.t=AI.tts;
 try{VO.t.onState&&VO.t.onState(({state})=>{VO.state=state;if(state=='idle')$$('.spk.on,.reading').forEach(e=>e.classList.remove('on','reading'));document.body.classList.toggle('vo-speaking',state=='speaking');if(state=='idle'){document.body.classList.remove('vo-paused');const pb=document.querySelector('[data-vb=pause]');if(pb)pb.textContent='Pause'}})}catch(e){}
 try{VO.t.onLine&&VO.t.onLine(({id})=>{if(VO.lineCb&&id!=null&&!String(id).includes('~'))VO.lineCb(id)})}catch(e){}
 document.body.classList.add('vo-ok');VO.ready.splice(0).forEach(f=>f());spkDecorate(document.getElementById('view'))}
document.addEventListener('aiready',voInit);setTimeout(voInit,0);

/* ---------- speaker buttons on every block of text ---------- */
const SPK_SEL=['.say-b','.ph','.wl-copy','.wk','.ws','.wl-path li','.wl-g3>div','.tq-q','.exq','.exsteps','.dk-txt','.dk-note','.intro','.mi-row','.lp-s','.act','.pre-st','.rev-list','.tguide section','.tnote','.pf','.fb','.ai-out','.tk-fix','.tk-q','.td-plan','.ck-steps','.chpv-s'].join(',');
function spkDecorate(root){if(!VO.t||!root)return;root.querySelectorAll(SPK_SEL).forEach(el=>{if(el.dataset.spk||el.closest('[data-spk="1"]')&&el.closest('[data-spk="1"]')!==el||el.closest('.mv,.fap,.tour,.pal,[contenteditable]'))return;
  if(el.textContent.trim().length<25)return;el.dataset.spk='1';const b=document.createElement('button');b.type='button';b.className='spk';b.setAttribute('aria-label','Listen: Asha Ma’am reads this');b.title='Listen';
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12"/></svg>';el.insertBefore(b,el.firstChild)})}
function blockText(el){const c=el.cloneNode(true);c.querySelectorAll('.spk,button,.btn,a.td-go,input,select,svg,script,style,[hidden],.mv-all,details:not([open])>*:not(summary)').forEach(x=>x.remove());return c.innerHTML.replace(/<\/(p|li|div|h\d|dt|dd|tr)>/g,'. </$1>').replace(/\.\s*\.\s*/g,'. ')}
document.addEventListener('click',e=>{const b=e.target.closest('.spk');if(!b)return;e.preventDefault();e.stopPropagation();const el=b.parentElement;
 if(b.classList.contains('on')){VO.stop();return}VO.stop();b.classList.add('on');el.classList.add('reading');VO.say(blockText(el),{owner:el}).then(()=>{b.classList.remove('on');el.classList.remove('reading')})},true);

/* ---------- the Read aloud switch: reads each page from the top ---------- */
function readPage(){if(!VO.on||!VO.t)return;const view=document.getElementById('view');const blocks=[...view.querySelectorAll('[data-spk="1"]')].filter(b=>b.offsetParent!==null).slice(0,14);if(!blocks.length)return;
 const owner={};VO.read(blocks.map((b,i)=>({text:blockText(b),id:'b'+i})),{owner,onLine:id=>{$$('.reading').forEach(x=>x.classList.remove('reading'));const b=blocks[+String(id).slice(1)];if(b){b.classList.add('reading');b.scrollIntoView({block:'nearest',behavior:'smooth'})}}}).then(()=>$$('.reading').forEach(x=>x.classList.remove('reading')))}
function voSwitchUI(){const b=$('#voBtn');if(!b)return;b.hidden=!VO.t;b.setAttribute('aria-pressed',VO.on);b.title=VO.on?'Read aloud is on: Asha Ma’am reads each page. Click to turn off.':'Read aloud: Asha Ma’am reads each page to you'}
document.addEventListener('DOMContentLoaded',()=>{VO.on=!!ST.readAloud;const b=$('#voBtn');if(b)b.onclick=()=>{VO.on=!VO.on;ST.readAloud=VO.on;save();voSwitchUI();if(VO.on){toast('Read aloud is on');readPage()}else{VO.stop();toast('Read aloud is off')}};VO.whenReady(voSwitchUI);
 const v=document.getElementById('view');new MutationObserver(()=>{if(VO._dt)return;VO._dt=setTimeout(()=>{VO._dt=0;spkDecorate(v)},150)}).observe(v,{childList:true,subtree:true})});
addEventListener('hashchange',()=>{VO.stop();if(VO.on)setTimeout(readPage,900)});

/* ---------- smooth step changes for step-by-step figures ----------
   New lines grow from their first point, outlines are traced, filled
   shapes and labels fade in. Things already on screen stay still. */
const SM_TAGS='line,path,polyline,polygon,circle,ellipse,rect,text';
function smSig(n){return n.tagName+'|'+(n.getAttribute('stroke')||'')+(n.getAttribute('class')||'')+(n.closest('.fa-hl')?'hl':'')+'|'+['x1','y1','x2','y2','d','points','cx','cy','r','x','y','width','height'].map(a=>n.getAttribute(a)||'').join(',')+'|'+(n.tagName=='text'?n.textContent:'')}
function smoothSwap(el,html,drawAll){if(!el)return;const old=drawAll?new Set():new Set([...el.querySelectorAll(SM_TAGS)].map(smSig));el.innerHTML=html;
 if(typeof RMO!='undefined'&&RMO||(!old.size&&!drawAll)||!Element.prototype.animate)return;let i=0;const gap=drawAll?160:90,cap=drawAll?14:6;
 el.querySelectorAll(SM_TAGS).forEach(n=>{if(old.has(smSig(n)))return;const cs=getComputedStyle(n),delay=Math.min(i++,cap)*gap;
  const stroked=cs.stroke&&cs.stroke!='none',filled=cs.fill&&cs.fill!='none'&&cs.fillOpacity!='0',dashed=cs.strokeDasharray&&cs.strokeDasharray!='none';
  if(n.dataset&&n.dataset.arc){const [vx,vy,a1,d,r]=n.dataset.arc.split(',').map(Number),full=n.getAttribute('d'),t0=performance.now()+delay,dur=700;
   const P=t=>{const e=a1+d*t;return`M${vx.toFixed(1)},${vy.toFixed(1)} L${(vx+r*Math.cos(a1)).toFixed(1)},${(vy+r*Math.sin(a1)).toFixed(1)} A${r},${r} 0 ${Math.abs(d*t)>Math.PI?1:0} ${d>0?1:0} ${(vx+r*Math.cos(e)).toFixed(1)},${(vy+r*Math.sin(e)).toFixed(1)} Z`};
   n.setAttribute('d',P(0.001));const go=now=>{if(!n.isConnected)return;const t=Math.min(1,Math.max(0,(now-t0)/dur)),ez=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;if(t>=1){n.setAttribute('d',full);return}n.setAttribute('d',P(Math.max(.001,ez)));requestAnimationFrame(go)};requestAnimationFrame(go);return}
  if(n.tagName!='text'&&stroked&&!filled&&!dashed&&n.getTotalLength){let L=0;try{L=n.getTotalLength()}catch(e){}if(L>4){n.style.strokeDasharray=L;n.style.strokeDashoffset=L;
    n.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:650,delay,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{n.style.strokeDasharray='';n.style.strokeDashoffset=''};return}}
  n.style.opacity=0;n.animate([{opacity:0},{opacity:1}],{duration:n.tagName=='text'?420:520,delay:delay+(n.tagName=='text'?220:0),easing:'ease-out',fill:'forwards'}).onfinish=()=>{n.style.opacity=''}})}

/* ---------- while Asha Ma'am is reading: pause, stop and speed ----------
   One small bar, shown only while she is speaking, so it never adds clutter. */
const VO_RATES=[['Slower',.8],['Normal',.95],['Faster',1.12]];
function voBar(){if($('#voBar'))return;const d=document.createElement('div');d.id='voBar';d.className='vo-bar';d.setAttribute('role','group');d.setAttribute('aria-label','Reading aloud');
 const canP=VO.t&&typeof VO.t.pause=='function'&&typeof VO.t.resume=='function';
 d.innerHTML=`${canP?'<button type="button" data-vb="pause">Pause</button>':''}<button type="button" data-vb="stop">Stop</button><span class="vb-s" role="radiogroup" aria-label="Reading speed">${VO_RATES.map(([t,r])=>`<button type="button" role="radio" data-vr="${r}" aria-checked="${(ST.voRate||.95)==r}">${t}</button>`).join('')}</span>`;
 document.body.appendChild(d);
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.vb=='stop'){VO.stop();document.body.classList.remove('vo-paused');return}
  if(b.dataset.vb=='pause'){if(document.body.classList.contains('vo-paused')){VO.t.resume();document.body.classList.remove('vo-paused');b.textContent='Pause'}else{VO.t.pause();document.body.classList.add('vo-paused');b.textContent='Go on'}return}
  if(b.dataset.vr){ST.voRate=+b.dataset.vr;save();$$('[data-vr]',d).forEach(x=>x.setAttribute('aria-checked',x===b));try{VO.t.setRate&&VO.t.setRate(ST.voRate)}catch(e){}toast(b.textContent+' reading from the next sentence')}}}
VO.whenReady(voBar);
