'use strict';
/* ===== Class results =====
   A child who opens a teacher's class link (#join-<class>), types a name and
   ticks the parent line sends what they do to the Deep Maths results sheet:
   every answer (with the option chosen and the kind of mistake), lesson
   results, "Someone says…" choices, Label it / Draw it, and each mock test.
   Nothing is sent by a child who has not joined a class.
   The sheet is a Google Apps Script web app (CLASS_CONFIG.endpoint in
   config.js; the script is in worker/class-sheet.gs). Rows wait on the device
   when it is offline and go the next time the site is open. */
const CLR=(()=>{let s={};try{s=JSON.parse(localStorage.getItem('g7class')||'{}')||{}}catch(e){}if(!s.q)s.q={};return s})();
function clSave(){try{localStorage.setItem('g7class',JSON.stringify(CLR))}catch(e){}}
const clURL=()=>((window.CLASS_CONFIG||{}).endpoint||'').trim();
const clOn=()=>!!(CLR.on&&CLR.name&&CLR.cls&&clURL());
const CLTY={idea:'Wrong idea',read:'Misread',calc:'Calculation slip',guess:'Guess',skip:'Skipped'};
const clTxt=s=>String(s==null?'':s).replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim().slice(0,240);
const clCode=s=>String(s||'').trim().replace(/\s+/g,'-').replace(/[^A-Za-z0-9-]/g,'').replace(/-+/g,'-').replace(/^-|-$/g,'').slice(0,30);
const clPad=n=>String(n).padStart(2,'0');
function clTime(t){const d=new Date(t||Date.now());return`${d.getFullYear()}-${clPad(d.getMonth()+1)}-${clPad(d.getDate())} ${clPad(d.getHours())}:${clPad(d.getMinutes())}:${clPad(d.getSeconds())}`}
function clLesson(c){try{const I=cinfo(c);return`${I.n}.${+String(c).slice(3)} ${clTxt(I.title)}`}catch(e){return String(c||'')}}
const clChap=()=>clTxt((typeof TXT!='undefined'&&TXT.name)||'Circles');
const clBase=t=>[clTime(t),CLR.id,CLR.name,CLR.cls,clChap()];
function clPush(tab,row,soon){if(!clOn())return;(CLR.q[tab]=CLR.q[tab]||[]).push(row);clSave();clSoon(soon)}
/* one answered question. first = the option picked first (before any "think it through" help) */
function clAns(where,q,first,helped,secs){if(!clOn()||!q)return;
 const skip=first==null||first<0,ok=!skip&&first==q.a,ty=skip?'skip':ok?'':(((q.tr||[])[first]||{}).ty||'idea');
 clPush('Answers',[...clBase(),clLesson(q.c),where,q.L||'',clTxt(q.q),skip?'':clTxt((q.o||[])[first]),clTxt((q.o||[])[q.a]),skip?'Skipped':ok?'Yes':'No',ty?CLTY[ty]||ty:'',helped?'Yes':'No',secs==null?'':Math.round(secs),skip||ok?0:1])}
/* a lesson event: Understood, Mastered, Agreed with a wrong idea, Label it done, Draw it … */
function clEv(c,ev,detail,score){clPush('Lessons',[...clBase(),c?clLesson(c):'',ev,clTxt(detail),score==null?'':score])}
/* a finished mock test: one result row, and one row per question */
function clMock(rec){if(!clOn()||!rec)return;let qs=[];try{qs=mockQs(rec.seed)}catch(e){}
 const R=rec.res||{},T=R.byT||{},acc=R.r+R.w?Math.round(100*R.r/(R.r+R.w)):0,where='Mock '+rec.n;
 qs.forEach((q,i)=>{const a=(rec.ans||[])[i]||{o:-1};const first=a.o<0?null:a.o;
  if(first!=null&&first!=q.a&&a.g){const t=Object.assign({},q,{tr:(q.tr||[]).map((x,j)=>j==first?{ty:'guess'}:x)});clAns(where,t,first,false,a.t)}else clAns(where,q,first,false,a.t)});
 const weak=Object.entries(R.byC||{}).filter(([c,C])=>C.w||C.s).sort((a,b)=>(b[1].w+b[1].s)-(a[1].w+a[1].s)).slice(0,5).map(([c])=>clLesson(c)).join('; ');
 clPush('Mock results',[...clBase(rec.end),rec.n,R.score,150,R.r,R.w,R.s,acc,Math.round((rec.used||0)/60),rec.timeUp?'Yes':'No',T.idea||0,T.read||0,T.calc||0,T.guess||0,weak],0);
 CLR.mock=CLR.mock||{};CLR.mock[rec.n]='queued';clSave()}
/* ---------- sending ---------- */
let clT=0,clBusy=false;
function clSoon(ms){if(!clOn())return;clearTimeout(clT);clT=setTimeout(clFlush,ms==null?12000:ms)}
function clCount(q){return Object.values(q||{}).reduce((a,b)=>a+(b||[]).length,0)}
function clFlush(){if(!clOn()||clBusy)return Promise.resolve(0);if(navigator.onLine===false){clSoon(60000);return Promise.resolve(0)}
 const take={};let n=0;for(const t of Object.keys(CLR.q)){const L=CLR.q[t]||[];if(!L.length||n>=400)continue;const k=Math.min(L.length,400-n);take[t]=L.slice(0,k);n+=k}
 if(!n)return Promise.resolve(0);
 const body=JSON.stringify({app:'deepmaths',v:1,rows:take});clBusy=true;
 for(const t in take)CLR.q[t]=CLR.q[t].slice(take[t].length);clSave();
 const back=()=>{for(const t in take)CLR.q[t]=take[t].concat(CLR.q[t]||[]);clSave()};
 return fetch(clURL(),{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body,keepalive:body.length<60000})
  .then(()=>{clBusy=false;CLR.sent=(CLR.sent||0)+n;CLR.last=Date.now();if(take['Mock results']&&CLR.mock)Object.keys(CLR.mock).forEach(k=>{if(CLR.mock[k]=='queued')CLR.mock[k]='sent'});clSave();if(clCount(CLR.q))clSoon(1500);clBadge();return n},
   ()=>{clBusy=false;back();clSoon(60000);return -1})}
window.addEventListener('online',()=>clSoon(1000));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden'&&clOn()&&clCount(CLR.q))clFlush()});
/* ---------- what the child sees ---------- */
function clStatus(){if(!clOn())return'';const w=clCount(CLR.q);
 return`<p class="cl-st" role="status">📤 You are in class <b>${clEsc(CLR.cls)}</b> as <b>${clEsc(CLR.name)}</b>. ${w?`${w} result${w>1?'s are':' is'} waiting to be sent.`:'Your results go to your teacher.'} <a href="#join-${clEsc(CLR.cls)}">Change</a></p>`}
function clMockLine(n){if(!clOn())return'';const s=(CLR.mock||{})[n];
 return`<p class="cl-st" data-mock="${n}" role="status">📤 ${s=='sent'?'This result has been sent to your teacher':'This result will be sent to your teacher when you are online'} (class <b>${clEsc(CLR.cls)}</b>).</p>`}
function clBadge(){document.querySelectorAll('.cl-st').forEach(e=>{if(!clOn())return;e.outerHTML=e.dataset.mock?clMockLine(e.dataset.mock):clStatus()})}
const clEsc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function joinView(code){const cls=clCode(decodeURIComponent(code||''));const V=VW();
 const same=clOn()&&CLR.cls==cls;
 V.innerHTML=`<section class="simple cl-join"><h1 class="ptitle">${cls?`Join class ${clEsc(cls)}`:'Join a class'}</h1>
  <div class="card">${!clURL()?`<p class="fb no">Class results are not switched on for this website yet.</p>`:
   same?`<p class="wl-lead">You are already in class <b>${clEsc(cls)}</b> as <b>${clEsc(CLR.name)}</b>. Your results go to your teacher.</p>
    <div class="rowb"><a class="btn" href="#${ST.welcomed?'home':'welcome'}">Go to my lessons</a><button type="button" class="btn alt" data-x="leave">Leave the class</button></div>`:
   `<p class="wl-lead">Your teacher wants to see how you are learning, so she can help you better.</p>
    <p>When you join, these go to your teacher: your <b>lesson results</b>, every <b>answer</b> you choose and what kind of mistake it was, and your <b>mock test results</b>. Your questions to Asha Ma’am and what you write in “Say it your way” are <b>not</b> sent.</p>
    ${clOn()?`<p class="fb">You are now in class <b>${clEsc(CLR.cls)}</b> as <b>${clEsc(CLR.name)}</b>. Joining class <b>${clEsc(cls)}</b> will move you.</p>`:''}
    <form class="cl-f" novalidate>
     <label for="clName"><b>Your name</b> <small>(the name your teacher knows you by)</small></label>
     <input id="clName" maxlength="40" autocomplete="off" value="${clEsc(CLR.name||'')}" required>
     ${cls?'':`<label for="clCls"><b>Your class code</b> <small>(from your teacher)</small></label><input id="clCls" maxlength="30" autocomplete="off" required>`}
     <label class="cl-ok"><input type="checkbox" id="clOk"> My parent or guardian knows that my answers will be sent to my teacher.</label>
     <p class="cl-err fb no" hidden></p>
     <div class="rowb"><button type="submit" class="btn">Join the class</button><a class="btn alt" href="#${ST.welcomed?'home':'welcome'}">Not now</a></div>
    </form>
    <p class="cl-small">You can leave the class at any time from this page. <a href="#about-privacy">Read what is sent, in plain words</a>.</p>`}
  ${clOn()&&!same?`<p class="cl-small"><button type="button" class="btn alt sm" data-x="leave">Leave class ${clEsc(CLR.cls)}</button></p>`:''}</div></section>`;
 const f=$('.cl-f',V);if(f)f.onsubmit=e=>{e.preventDefault();const nm=clTxt($('#clName',V).value).slice(0,40),cc=cls||clCode($('#clCls',V).value),err=$('.cl-err',V);
  const bad=!nm?'Please type your name.':!cc?'Please type your class code.':!$('#clOk',V).checked?'Please tick the line for your parent or guardian.':'';
  if(bad){err.textContent=bad;err.hidden=false;return}
  if(!CLR.id)CLR.id='C'+Math.random().toString(36).slice(2,8).toUpperCase();
  Object.assign(CLR,{on:true,name:nm,cls:cc,joined:Date.now()});clSave();clEv(null,'Joined the class','',null);clFlush();
  toast('You joined class '+cc+'. Your results will go to your teacher.');location.hash=ST.welcomed?'home':'welcome'};
 V.onclick=e=>{const b=e.target.closest('[data-x=leave]');if(!b)return;clEv(null,'Left the class','',null);clFlush().finally(()=>{CLR.on=false;CLR.q={};clSave();toast('You have left the class. Nothing more will be sent.');joinView(code)})}}
/* ---------- the teacher's page: make a class link, check the sheet ---------- */
const clSite=()=>{const u=location.href.split('#')[0];return /^https?:/.test(u)?u:'https://vanikk2010-jaykar.github.io/deep-maths/'};
function clTeacherCard(){return`<div class="card cl-tc"><h3>📤 See your class’s results</h3><p>Give your class one link. Each child joins once with their name; after that, lesson results, every answer and every mock test go to the Deep Maths results sheet, automatically.</p><a class="btn" href="#class">Make a class link</a></div>`}
function classView(){const V=VW();
 V.innerHTML=`<section class="simple cl-t"><a href="#teacher" class="back">← Teacher view</a><h1 class="ptitle">Class results</h1>
  <div class="card"><h3>1. Make a link for your class</h3>
   <label for="clC"><b>Class code</b> <small>(letters, numbers and dashes, for example 7B or 7B-Lotus)</small></label>
   <div class="rowb"><input id="clC" maxlength="30" autocomplete="off" placeholder="7B"><button type="button" class="btn" data-x="make">Make the link</button></div>
   <div class="cl-out" hidden><p>Send this link to your class, for example on the class WhatsApp group:</p><p class="cl-link"><code></code></p>
    <div class="rowb"><button type="button" class="btn" data-x="copy">Copy the link</button><button type="button" class="btn alt" data-x="share">Share…</button></div></div></div>
  <div class="card"><h3>2. What you will see</h3><ul class="cl-ul">
   <li><b>Mock results:</b> one row per mock test: score, accuracy, time, and how many mistakes of each kind.</li>
   <li><b>Answers:</b> one row per question: the lesson, the option the child chose, the right answer, and the kind of mistake (wrong idea, misread, calculation slip, guess).</li>
   <li><b>Lessons:</b> understood, mastered, wrong ideas the child agreed with, Label it and Draw it.</li>
   <li><b>Class view:</b> common mistakes, lessons where children are stuck, the most-missed question types, and each child’s detail.</li></ul>
   <p class="cl-small">Children’s questions to Asha Ma’am are never sent. Each child takes their own mock paper, so results are grouped by question type, not exact numbers.</p></div>
  <div class="card"><h3>3. Check that it works</h3><p>Send one test row, then look for it in the <b>Lessons</b> tab of the results sheet. Its name is <b>TEST</b>.</p>
   <button type="button" class="btn alt" data-x="test" ${clURL()?'':'disabled'}>Send a test row</button><p class="cl-tr" role="status"></p>
   ${clURL()?'':'<p class="fb no">Class results are not switched on for this website yet: the results sheet’s address is missing in config.js.</p>'}</div></section>`;
 let link='';const out=$('.cl-out',V);
 V.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;
  if(x=='make'){const c=clCode($('#clC',V).value);if(!c){toast('Please type a class code.');return}$('#clC',V).value=c;link=clSite()+'#join-'+c;$('code',out).textContent=link;out.hidden=false}
  if(x=='copy'&&link){(navigator.clipboard?navigator.clipboard.writeText(link):Promise.reject()).then(()=>toast('Link copied.'),()=>{const r=document.createRange();r.selectNodeContents($('code',out));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('Press Ctrl+C to copy.')})}
  if(x=='share'&&link){if(navigator.share)navigator.share({title:'Deep Maths class',text:'Join our Deep Maths class:',url:link}).catch(()=>{});else{location.href='https://wa.me/?text='+encodeURIComponent('Join our Deep Maths class: '+link)}}
  if(x=='test'){const t=$('.cl-tr',V);t.textContent='Sending…';
   fetch(clURL(),{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({app:'deepmaths',v:1,rows:{Lessons:[[clTime(),'TEST','TEST',clCode($('#clC',V).value)||'TEST',clChap(),'','Test row from the teacher page','If you can see this row, class results work.','']]}})})
    .then(()=>{t.textContent='Sent. Open the results sheet and look for a row named TEST in the Lessons tab.'},()=>{t.textContent='Could not send. Check the internet connection and try again.'})}}}
function CLASS_ROUTE(h){let m;if(m=h.match(/^join(?:-(.+))?$/)){joinView(m[1]||'');return true}if(h=='class'){classView();return true}return false}
window.clAns=clAns;window.clEv=clEv;window.clMock=clMock;window.clMockLine=clMockLine;window.clStatus=clStatus;window.clTeacherCard=clTeacherCard;window.CLASS_ROUTE=CLASS_ROUTE;window.clFlush=clFlush;
if(clOn()&&clCount(CLR.q))clSoon(4000);
