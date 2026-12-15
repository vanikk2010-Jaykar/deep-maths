'use strict';
/* =====================================================================
   Several chapters (topics) in one site.

   All the site's pages read their content from shared containers
   (MODS, CM, KEY, GEN, Q, LAY, MV, VIDEOS …). Circles fills them when
   the page loads. Another chapter keeps its files in topics/<id>/ and
   wraps them in  topicPack('<id>', () => { …fill the same containers… }).

   Switching chapter empties every container IN PLACE and refills it with
   that chapter's content, so every page works unchanged. A child's
   lesson progress is kept per chapter; XP, streak and level are shared.

   Routes: Circles keeps its old links (#m5-c1). Other chapters use a
   prefix: #sav7-m5-c1. A bare link clicked inside a chapter stays in
   that chapter and is rewritten to the prefixed form.
   ===================================================================== */
const TPK={cur:'circles',packs:{},loaders:{},loading:{},hooks:[]};
/* a chapter's files call this; nothing runs until the chapter is opened */
function topicPack(id,fn){(TPK.loaders[id]=TPK.loaders[id]||[]).push(fn)}
/* run fn every time the chapter changes (to clear caches) */
function onTopicSwitch(fn){TPK.hooks.push(fn)}

/* every content container, by name. Looked up when used, so the order of the script files does not matter. */
function tpRefs(){const r={},g=(n,f)=>{try{const v=f();if(v&&typeof v=='object')r[n]=v}catch(e){}};
 g('MODS',()=>MODS);g('TXT',()=>TXT);g('EX',()=>EX);g('CHK',()=>CHK);g('CM',()=>CM);g('KEY',()=>KEY);g('VIZ',()=>VIZ);g('CHKAT',()=>CHKAT);g('CAR',()=>CAR);g('CMX',()=>CMX);g('MVKEY',()=>MVKEY);g('PZ',()=>PZ);g('TG',()=>TG);g('TC',()=>TC);
 g('MINS',()=>MINS);g('MV',()=>MV);g('GEN',()=>GEN);g('Q',()=>Q);g('LAY',()=>LAY);g('DICT',()=>DICT);g('QHL',()=>QHL);g('EXF',()=>EXF);g('EXH',()=>EXH);
 g('HANDS',()=>HANDS);g('CUR',()=>CUR);g('EXPLORE',()=>EXPLORE);g('CUR_MOD',()=>CUR_MOD);g('IDEA',()=>IDEA);g('RELS',()=>RELS);g('RELORD',()=>RELORD);
 g('WHEN',()=>WHEN);g('TRIAL',()=>TRIAL);g('PILOT',()=>PILOT);g('CLK',()=>CLK);g('MODN',()=>MODN);g('LABS',()=>LABS);g('HUNT',()=>window.HUNT);
 g('VIDEOS',()=>VIDEOS);g('VIDC',()=>VIDC);g('KBP',()=>KBP);g('MISC',()=>MISC);g('MISBY',()=>MISBY);g('TECH',()=>TECH);g('KWORDS',()=>KWORDS);
 g('DEEP',()=>DEEP);g('DL',()=>DL);g('DLS',()=>DLS);g('FIGLIB',()=>FIGLIB);g('FIGBY',()=>FIGBY);g('TOOLS',()=>TOOLS);g('PICS',()=>PICS);g('XVIDS',()=>XVIDS);
 g('HOOK',()=>HOOK);g('LBL',()=>LBL);g('DRAW',()=>DRAW);g('BIGQ',()=>BIGQ);g('IDEAS',()=>IDEAS);g('BUILD',()=>window.BUILD);g('MODART',()=>MODART);g('THINKQ',()=>THINKQ);g('THINKC',()=>window.THINKC);g('THINK_RD',()=>window.THINK_RD);
 g('TR',()=>window.TR);g('WG_GRP',()=>window.WG_GRP);g('GAMES',()=>window.GAMES);g('START',()=>window.START);g('MOCKBP',()=>MOCKBP);g('PRE',()=>PRE);g('QUICK',()=>window.QUICK);g('READY',()=>window.READY);g('CKEYS',()=>CKEYS);g('TRAPT',()=>TRAPT);
 return r}
const tpCopy=v=>Array.isArray(v)?v.slice():Object.assign({},v);
function tpSnap(){const R=tpRefs(),s={};for(const n in R)s[n]=tpCopy(R[n]);return s}
function tpClear(){const R=tpRefs();for(const n in R){const v=R[n];if(Array.isArray(v))v.length=0;else for(const k of Object.keys(v))delete v[k]}}
function tpFill(s){const R=tpRefs();for(const n in R){const v=R[n],x=s[n];if(!x)continue;if(Array.isArray(v))v.push(...x);else Object.assign(v,x)}}

/* ---------- progress: lessons per chapter, XP shared ---------- */
const TP_ST=['seen','chal','build','think','rel','done','skip','ready','last','refl','lstage','lsdone','hands','vis','lbl','misl','drawn'];
const TP_TS=['rev','pre','mocks','coach','deep','plan','mem','cur'];
function tpStore(){ST.tp=ST.tp||{};TS.tp=TS.tp||{}}
function tpPark(id){tpStore();const a=ST.tp[id]={},b=TS.tp[id]={};
 TP_ST.forEach(k=>{if(k in ST){a[k]=ST[k];delete ST[k]}});TP_TS.forEach(k=>{if(k in TS){b[k]=TS[k];delete TS[k]}})}
function tpUnpark(id){tpStore();const a=ST.tp[id]||{},b=TS.tp[id]||{};
 TP_ST.forEach(k=>{if(k in a)ST[k]=a[k]});TP_TS.forEach(k=>{if(k in b)TS[k]=b[k]});delete ST.tp[id];delete TS.tp[id];
 ST.vis=ST.vis||{};ST.seen=ST.seen||{};ST.chal=ST.chal||{};ST.done=ST.done||{};TS.mocks=TS.mocks||[];TS.coach=TS.coach||{}}
/* share of lessons understood, for the chapters page (works for chapters that are not open) */
function tpPct(id){if(id==TPK.cur){const n=CKEYS.length;return n?CKEYS.filter(k=>ST.seen&&ST.seen[k]).length/n:0}
 const p=ST.tpPct&&ST.tpPct[id];return p||0}
function tpRemember(){ST.tpPct=ST.tpPct||{};ST.tpPct[TPK.cur]=tpPct(TPK.cur)}

/* ---------- load a chapter's files (topics/<id>/…) once ---------- */
function tpFiles(id){const t=typeof TOPIC=='function'&&CHAPTERS.find(c=>c.id==id);return(t&&t.files)||[]}
function tpEnsure(id){if(id=='circles'||TPK.packs[id]||TPK.loaders[id]&&!tpFiles(id).length)return Promise.resolve();
 if(TPK.loading[id])return TPK.loading[id];
 return TPK.loading[id]=tpFiles(id).reduce((p,src)=>p.then(()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Could not load '+src));document.head.appendChild(s)})),Promise.resolve())}

/* fill in what a chapter's own files leave out, the same way Circles builds them */
function tpDerive(){
 MODS.forEach(m=>{CM[m.n]=CM[m.n]||[];KEY[m.n]=KEY[m.n]||[];CHKAT[m.n]=CHKAT[m.n]||[]});
 if(!CKEYS.length)MODS.forEach(m=>CM[m.n].forEach((c,i)=>CKEYS.push('m'+m.n+'c'+(i+1))));
 if(!MODN.length){MODN.push([0,'All modules']);MODS.forEach(m=>MODN.push([m.n,m.n+' · '+(m.short||m.title)]))}
 if(!MINS.length)MODS.forEach(m=>MINS.push(m.mins||6));
 if(!VIDEOS.some(v=>/^m\d/.test(v.k))){const base=(CHAPTERS.find(c=>c.id==TPK.cur)||{}).dir||('topics/'+TPK.cur+'/');
  MODS.forEach(m=>CM[m.n].forEach((c,i)=>{const k='m'+m.n+'c'+(i+1);if(MV[k])VIDEOS.push({k,src:base+'videos/'+k+'.mp4',t:c[0],c:(LAY[k]&&LAY[k].say)||'',m:m.n})}))}
 if(!Object.keys(VIDC).length)VIDEOS.forEach(v=>VIDC[v.k]=[v.src,'Video: '+v.t,v.c]);
 if(!Object.keys(MISBY).length)MISC.forEach(m=>MISBY[m.id]=m);
 if(!Object.keys(FIGBY).length)FIGLIB.forEach(e=>FIGBY[e.id]=e);
 /* the chapter's words on shared pages: plain defaults for any it leaves out */
 const ch=CHAPTERS.find(c=>c.id==TPK.cur)||{},nm=TXT.name||ch.name||'This chapter',lc=nm.toLowerCase();
 const D={name:nm,hero:'Let’s learn '+lc+', one idea at a time.',dial:MODS.length+(MODS.length==1?' module':' modules')+'. Tap one to open it.',
  lead:'Watch every idea come alive, try it yourself, and see <em>why</em> it is true. By the end you will solve every question in your book’s '+nm+' chapter on your own.',
  legend:'',lab:'',practice:'Every question from your book’s '+nm+' chapter, plus extra practice. Filter by module, level, format or task. Stuck? Tap <b>🧠 Reveal next thought</b>.',
  revise:'All the rules of '+lc+' in one place: the rule, a picture, a memory trick and how to spot it. Tick “I know this” as you go, or hide the answers to test yourself.',
  ask:'Ask Asha Ma’am anything about '+lc,askPh:'Ask anything about '+lc+' — or say “test me on my weakest topic”',starters:['Plan my practice for today','Test me on my weakest property']};
 for(const k in D)if(TXT[k]===undefined)TXT[k]=D[k]}

/* pages made from a chapter's own content. Until a new chapter has built one, it shows a "being made" page. */
const TP_OWN=/^(start|trial|lab|games|teacher|lessons|activities|qsets|map|relations|which|explore|ready|pretest)(-.*)?$/;
function tpSoon(h){if(TPK.cur=='circles'||!TP_OWN.test(h))return false;const ch=CHAPTERS.find(c=>c.id==TPK.cur)||{};return!(ch.pages||[]).includes(h.split('-')[0])}
function tpSoonView(h){const ch=CHAPTERS.find(c=>c.id==TPK.cur)||{};
 VW().innerHTML=`<section class="simple"><h1 class="ptitle">This part is being made</h1><p class="lead">${ch.name||'This chapter'}: this page is not ready yet. The lessons and practice are ready for you now.</p><p class="rowb"><a class="btn" href="#home">Go to the chapter home</a> <a class="btn alt" href="#all">All lessons</a></p></section>`;
 tpLinks()}

/* switch the whole site to chapter id (content, colours, progress). Returns a promise. */
function topicSwitch(id){const t=CHAPTERS.find(c=>c.id==id);if(!t||t.status=='planned')id='circles';
 if(id==TPK.cur)return Promise.resolve();
 return tpEnsure(id).then(()=>{
  tpRemember();TPK.packs[TPK.cur]=tpSnap();tpPark(TPK.cur);
  tpClear();
  if(TPK.packs[id])tpFill(TPK.packs[id]);
  else{const prev=TPK.cur;TPK.cur=id;(TPK.loaders[id]||[]).forEach(f=>f());tpDerive();TPK.packs[id]=tpSnap();TPK.cur=prev}
  TPK.cur=id;tpUnpark(id);ST.topic=id;ST.tpActive=id;save();if(typeof tsSave=='function')tsSave();
  TPK.hooks.forEach(f=>{try{f(id)}catch(e){console.error(e)}});
  if(typeof applyTopic=='function')applyTopic(TOPIC(id))})}

/* ---------- routes ---------- */
const TP_GLOBAL=/^(welcome|about(-[a-z]+)?|chapters|topics|chapter-[a-z0-9]+|four-.*|join(-.*)?|class)$/;
/* '#sav7-m1-c2' → {topic:'sav7', h:'m1-c2'};  '#m1-c2' → {topic:null, h:'m1-c2'} */
function tpParse(h){const m=h.match(/^([a-z][a-z0-9]*)-(.+)$/);if(m&&m[1]!='circles'&&CHAPTERS.some(c=>c.id==m[1]&&c.id!='circles'))return{topic:m[1],h:m[2]};
 if(m&&m[1]=='circles')return{topic:'circles',h:m[2]};const c=CHAPTERS.find(x=>x.id==h&&x.id!='circles');if(c)return{topic:c.id,h:'home'};return{topic:null,h}}
/* does the open chapter have this page? '#m5-c1' is not a page of a 2-module chapter, so it stays a Circles link */
function tpHas(h){const k=h.match(/m(\d+)(?:-?c(\d+))?/);if(!k)return true;if(+k[1]>MODS.length)return false;return!k[2]||CKEYS.includes('m'+k[1]+'c'+k[2])}
/* the link to page h of the open chapter */
const tpHref=h=>TPK.cur=='circles'||TP_GLOBAL.test(h)?'#'+h:'#'+TPK.cur+'-'+h;
/* links written as '#m1-c2' inside a chapter point to that chapter */
function tpLinks(root){if(TPK.cur=='circles')return;(root||document).querySelectorAll('a[href^="#"]').forEach(a=>{const h=a.getAttribute('href').slice(1);if(!h||TP_GLOBAL.test(h)||tpParse(h).topic)return;a.setAttribute('href','#'+TPK.cur+'-'+h)})}

/* clear caches that were built from the old chapter's content */
onTopicSwitch(()=>{if(typeof KB!='undefined'){KB.docs=null;KB.df={};KB.N=0;KB.avg=0}
 try{PALX=null}catch(e){}try{for(const k in MQ)delete MQ[k]}catch(e){}
 if(typeof appTopicReset=='function')appTopicReset();
 try{RULES=ashaRules()}catch(e){}});

let tpBooted=false;
document.addEventListener('DOMContentLoaded',()=>{
 /* the page loaded with Circles; if the child's saved progress belongs to another chapter, park it */
 tpStore();const act=ST.tpActive||'circles';if(act!='circles'){tpPark(act);tpUnpark('circles');ST.tpActive='circles'}
 tpBooted=true;
 new MutationObserver(ms=>{if(TPK.cur=='circles')return;ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType==1){if(n.matches&&n.matches('a[href^="#"]'))tpLinks(n.parentNode);else tpLinks(n)}}))}).observe(document.body,{childList:true,subtree:true})});
Object.assign(window,{TPK,tpHas,tpSoon,tpSoonView,topicPack,onTopicSwitch,topicSwitch,tpParse,tpHref,tpLinks,tpPct,TP_GLOBAL});
