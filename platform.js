'use strict';
/* =====================================================================
   Platform adapter. Inside Claude, window.claude already exists and this
   file does nothing. Anywhere else (GitHub Pages, a school server, your
   laptop) it provides the same small interface the rest of the site uses:
     use('sample')    → Asha Ma'am, through your own proxy (config.js)
     use('tts')       → reading aloud with the browser's speech voices
     use('dictation') → speech-to-text with the browser's recogniser
     use('db'/'user') → none: progress is kept in this browser only
   ===================================================================== */
(function(){
 if(window.claude&&window.claude.use)return;
 if(/(^|\.)claude(usercontent)?\.(ai|com)$/i.test(location.hostname))return;   /* inside Claude: wait for the real one */
 const CFG=window.ASHA_CONFIG||{};
 const err=(code,message)=>Object.assign(new Error(message||code),{code});

 /* Claude through a proxy that holds the API key (never put a key in this site) */
 const toB64=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(f)});
 async function imageBlocks(list){const out=[];for(const f of list||[]){out.push({type:'image',source:{type:'base64',media_type:f.type||'image/png',data:await toB64(f)}})}return out}
 async function call(input,opt,wantJson){opt=opt||{};if(opt.tools)throw err('tools_unavailable');
  let messages=typeof input=='string'?[{role:'user',content:input}]:input.map(m=>({role:m.role,content:m.content}));
  if(wantJson){const last=messages[messages.length-1];last.content=String(last.content)+'\n\nReply with one JSON object only, no other text.'}
  if(opt.images&&opt.images.length){const first=messages.findIndex(m=>m.role=='user');const lastU=messages.map(m=>m.role).lastIndexOf('user');
   messages[lastU]={role:'user',content:[...(await imageBlocks(opt.images)),{type:'text',text:String(messages[lastU].content)}]};void first}
  let res;try{res=await fetch(CFG.ashaEndpoint,{method:'POST',headers:{'content-type':'application/json'},signal:opt.signal,body:JSON.stringify({model:CFG.model,max_tokens:wantJson?1200:1500,messages})})}
  catch(e){if(e&&e.name=='AbortError')throw err('cancelled');throw err('proxy','Asha Ma’am could not be reached just now. Try again in a moment. (network)')}
  if(!res.ok){let m='';try{const j=await res.json();m=j&&j.error&&j.error.message||''}catch(e){}throw m?err('proxy',m):res.status==429?err('rate_limited'):err('proxy','Asha Ma’am could not answer just now. Try again in a moment. ('+res.status+')')}
  const data=await res.json();const text=(data.content||[]).filter(b=>b.type=='text').map(b=>b.text).join('');
  if(!wantJson){if(opt.onText)opt.onText({text,delta:text});return{text,truncated:data.stop_reason=='max_tokens'}}
  const m=text.match(/\{[\s\S]*\}/);if(!m)throw err('proxy','Asha Ma’am replied in an unexpected way. Try again. (format)');try{return JSON.parse(m[0])}catch(e){throw err('proxy','Asha Ma’am replied in an unexpected way. Try again. (format)')}}
 function sample(){if(!CFG.ashaEndpoint)return null;const f=(input,opt)=>call(input,opt,false);f.json=(input,opt)=>call(input,opt,true);
  f.limits=async()=>({maxPromptBytes:200000,images:{maxCount:4}});return f}

 /* reading aloud: several lines are spoken as one reading, line by line */
 function tts(){if(!('speechSynthesis' in window))return null;const S=window.speechSynthesis,H={st:[],line:[]};let rate=1,gen=0;
  const emit=(k,x)=>H[k].forEach(f=>{try{f(x)}catch(e){}});
  const voice=()=>S.getVoices().find(v=>/en-IN/i.test(v.lang))||S.getVoices().find(v=>/^en/i.test(v.lang));
  const speak=(text,o)=>{S.cancel();const my=++gen;const lines=(Array.isArray(text)?text:[{text}]).map(l=>typeof l=='string'?{text:l}:l);rate=(o&&o.rate)||rate;
   return new Promise((ok,no)=>{let i=0;emit('st',{state:'speaking'});const next=()=>{if(my!=gen){no(err('viewer_stopped'));return}if(i>=lines.length){emit('st',{state:'idle',reason:'completed'});ok();return}
     const L=lines[i++],u=new SpeechSynthesisUtterance(String(L.text));u.rate=L.rate||rate;const v=voice();if(v)u.voice=v;u.onstart=()=>emit('line',{line:i-1,id:L.id});u.onend=next;u.onerror=next;S.speak(u)};next()})};
  return{speak,add:l=>speak(l),stop:()=>{gen++;S.cancel();emit('st',{state:'idle',reason:'viewer_stopped'})},pause:()=>S.pause(),resume:()=>S.resume(),setRate:r=>{rate=r},
   onState:f=>H.st.push(f),onLine:f=>H.line.push(f),onPosition:()=>{}}}

 /* listening */
 function dictation(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return null;let rec=null;const H={st:[],fin:[],part:[]};const emit=(k,x)=>H[k].forEach(f=>f(x));
  return{start:async()=>{rec=new R();rec.lang='en-IN';rec.interimResults=true;rec.continuous=false;
    rec.onstart=()=>emit('st',{state:'listening'});rec.onend=()=>emit('st',{state:'idle'});
    rec.onerror=e=>{emit('st',{state:'idle'});if(e.error=='not-allowed')throw err('not_granted')};
    rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;emit(e.results[i].isFinal?'fin':'part',{text:t})}};rec.start()},
   stop:async()=>{if(rec)rec.stop()},onState:f=>H.st.push(f),onFinal:f=>H.fin.push(f),onPartial:f=>H.part.push(f)}}

 window.claude={standalone:true,use:async name=>({sample,tts,dictation}[name]||(()=>null))()};
})();
