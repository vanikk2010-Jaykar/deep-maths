'use strict';
/* =====================================================================
   📎 Ask about your own question: photo / screenshot (jpg, png, webp),
   PDF (pages become pictures), Word .docx (text + its pictures), .txt.
   Everything is prepared here in the page, then sent with the message.
   ===================================================================== */
const UP={lim:null};
async function upLimits(){if(UP.lim!==null)return UP.lim;try{const l=AI.s&&await AI.s.limits();UP.lim=l&&l.images?l.images:false}catch(e){UP.lim=false}return UP.lim}
/* PDF → page images (pdf.js is loaded only when a PDF is chosen) */
function upLoadPdfJs(){return new Promise((ok,no)=>{if(window.pdfjsLib)return ok(window.pdfjsLib);const s=document.createElement('script');s.src='lib/pdf.min.js';s.onload=()=>{try{window.pdfjsLib.GlobalWorkerOptions.workerSrc='lib/pdf.worker.min.js'}catch(e){}ok(window.pdfjsLib)};s.onerror=()=>no(new Error('Could not load the PDF reader.'));document.head.appendChild(s)})}
async function upPdf(file,maxPages){const lib=await upLoadPdfJs();const data=new Uint8Array(await file.arrayBuffer());let doc;
 try{doc=await lib.getDocument({data}).promise}catch(e){doc=await lib.getDocument({data,disableWorker:true}).promise}
 const out=[];const n=Math.min(doc.numPages,maxPages);for(let i=1;i<=n;i++){const pg=await doc.getPage(i),v1=pg.getViewport({scale:1}),sc=Math.min(2.2,1500/v1.width),vp=pg.getViewport({scale:sc});
  const cv=document.createElement('canvas');cv.width=Math.round(vp.width);cv.height=Math.round(vp.height);const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);
  await pg.render({canvasContext:cx,viewport:vp}).promise;out.push(await new Promise(r=>cv.toBlob(r,'image/png')))}
 return{images:out,pages:doc.numPages}}
/* minimal .docx reader: the text of word/document.xml and the pictures in word/media */
async function upUnzip(buf){const dv=new DataView(buf),u8=new Uint8Array(buf);let e=-1;for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-66000);i--)if(dv.getUint32(i,true)==0x06054b50){e=i;break}if(e<0)throw new Error('Not a .docx file');
 const cnt=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const files={};
 for(let k=0;k<cnt;k++){if(dv.getUint32(p,true)!=0x02014b50)break;const meth=dv.getUint16(p+10,true),csz=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);
  const name=new TextDecoder().decode(u8.subarray(p+46,p+46+nl));files[name]={meth,csz,off};p+=46+nl+xl+cl}
 const get=async name=>{const f=files[name];if(!f)return null;const lnl=dv.getUint16(f.off+26,true),lxl=dv.getUint16(f.off+28,true),st=f.off+30+lnl+lxl,raw=u8.slice(st,st+f.csz);
  if(f.meth==0)return raw;const ds=new DecompressionStream('deflate-raw');return new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(ds)).arrayBuffer())};
 return{names:Object.keys(files),get}}
async function upDocx(file,maxImg){const z=await upUnzip(await file.arrayBuffer());const x=await z.get('word/document.xml');let text='';
 if(x){const s=new TextDecoder().decode(x);text=s.replace(/<w:tab\/>/g,' ').replace(/<\/w:p>/g,'\n').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/\n{3,}/g,'\n\n').trim()}
 const images=[];for(const n of z.names.filter(n=>/^word\/media\/.+\.(png|jpe?g|gif|webp)$/i.test(n)).slice(0,maxImg)){const b=await z.get(n);const t=/png$/i.test(n)?'image/png':/gif$/i.test(n)?'image/gif':/webp$/i.test(n)?'image/webp':'image/jpeg';images.push(new Blob([b],{type:t}))}
 return{text,images}}
/* turn the chosen files into {images:[Blob], text, labels} */
async function upPrepare(files,maxImg){const images=[],texts=[],labels=[];
 for(const f of files){const nm=f.name||'file',ext=(nm.split('.').pop()||'').toLowerCase();
  if(/^image\/(png|jpe?g|webp|gif)$/.test(f.type)||['png','jpg','jpeg','webp','gif'].includes(ext)){images.push(f);labels.push('a picture ('+nm+')')}
  else if(f.type=='application/pdf'||ext=='pdf'){const r=await upPdf(f,Math.max(1,maxImg-images.length));images.push(...r.images);labels.push('a PDF ('+nm+(r.pages>r.images.length?`, first ${r.images.length} of ${r.pages} pages`:'')+')')}
  else if(ext=='docx'){const r=await upDocx(f,Math.max(0,maxImg-images.length));images.push(...r.images);if(r.text)texts.push('Text of '+nm+':\n'+r.text.slice(0,6000));labels.push('a Word file ('+nm+(r.images.length?', with '+r.images.length+' picture'+(r.images.length>1?'s':''):'')+')')}
  else if(ext=='txt'||f.type.startsWith('text/')){texts.push('Text of '+nm+':\n'+(await f.text()).slice(0,6000));labels.push('a text file ('+nm+')')}
  else throw new Error(nm+': this kind of file cannot be read. Use a photo, screenshot, PDF, Word (.docx) or text file.')}
 return{images:images.slice(0,maxImg),text:texts.join('\n\n'),labels,dropped:Math.max(0,images.length-maxImg)}}
/* the 📎 control for a chat box */
function upControl(host,onChange){const st={files:[]};const id='up'+Math.random().toString(36).slice(2,7);
 host.insertAdjacentHTML('beforeend',`<label class="btn sm alt up-btn" for="${id}" title="Add a photo, screenshot, PDF or Word file of your question">📎 Add photo / file</label><input id="${id}" type="file" hidden multiple accept="image/png,image/jpeg,image/webp,image/gif,application/pdf,.pdf,.docx,.txt,text/plain">`);
 const inp=host.querySelector('#'+id);const box=document.createElement('div');box.className='up-list';host.closest('.chat-in').insertBefore(box,host.closest('.chat-in').firstChild);
 const draw=()=>{box.innerHTML=st.files.map((f,i)=>`<span class="up-chip">${/^image\//.test(f.type)?'🖼️':/pdf$/i.test(f.name)?'📄':/docx$/i.test(f.name)?'📝':'🗒️'} ${tEsc(f.name.length>28?f.name.slice(0,26)+'…':f.name)} <button type="button" data-x="${i}" aria-label="Remove">✕</button></span>`).join('');onChange&&onChange(st.files)};
 inp.onchange=()=>{for(const f of inp.files){if(f.size>20*1024*1024){toastMsg('“'+f.name+'” is too big (over 20 MB).');continue}if(st.files.length<6)st.files.push(f)}inp.value='';draw()};
 box.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;st.files.splice(+b.dataset.x,1);draw()};
 /* paste a screenshot straight into the box */
 const ta=host.closest('.chat-in').querySelector('textarea');if(ta)ta.addEventListener('paste',e=>{const it=[...(e.clipboardData||{}).items||[]].filter(x=>x.kind=='file');if(!it.length)return;it.forEach(x=>{const f=x.getAsFile();if(f&&st.files.length<6)st.files.push(new File([f],f.name||'screenshot.png',{type:f.type}))});draw()});
 return{take:()=>{const f=st.files;st.files=[];draw();return f},has:()=>st.files.length>0}}
function toastMsg(t){if(typeof toast=='function')toast(t)}
