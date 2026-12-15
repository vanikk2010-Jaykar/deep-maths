/* ---------- Think it through ----------
   After a wrong answer Asha Ma'am asks three quick picks about the IDEA
   (never the calculation): what is given, what is asked, what to do.
   She stops at the first wrong pick, corrects only that idea, and the
   child tries the question again. Data: THINKQ[book question id]. */
{
const RD_FIG={c:[[120,95,70]],p:{O:[120,95],A:'0@200',B:'0@20',C:'0@115'},s:'AB OC',len:[['AB','diameter',-14],['OC','radius',12]],hide:'ABC',lab:{O:[6,-13]}};
const N={r:'radius',d:'diameter'},Cap=s=>s[0].toUpperCase()+s.slice(1);
const TRICK_RD='Diameter given? <b>Divide</b> by 2. Radius given? <b>Double</b> it.';
/* the three standard picks for radius and diameter.
   g = what is given, a = what is asked (or needed), opt = custom wording */
function RD(g,a,opt={}){
 const give={ask:opt.ask1||'What does the question give you?',o:opt.o1||['Radius','Diameter'],a:g=='r'?0:1,
  fix:g=='d'?'Read it again: the question gives the <b>diameter</b>, not the radius. Many children take every length as the radius, because most questions give the radius. So first ask: what is given?'
            :'Read it again: the question gives the <b>radius</b>, the line from the centre to the edge.'};
 const ask={ask:opt.ask2||'What does it ask for?',o:opt.o2||['Radius','Diameter'],a:a=='r'?0:1,
  fix:opt.fix2||(a=='r'?'Read the last part again: it asks for the <b>radius</b>.':'Read the last part again: it asks for the <b>diameter</b>.')};
 const toR=g=='d'&&a=='r';
 const doit={ask:opt.ask3||'So what will you do?',o:['Diameter ÷ 2','Radius × 2'],a:toR?0:1,fig:RD_FIG,
  fix:toR?'The radius goes from the centre to the edge, only half way across. Think of a roti: the cut from the middle to the edge is half of the straight cut across. So the radius is the shorter line: <b>diameter ÷ 2</b>.'
         :'The diameter goes right across, through the centre: two radii end to end. Think of a roti: the straight cut across is two middle-to-edge cuts. So the diameter is the longer line: <b>radius × 2</b>.'};
 return{steps:[give,ask,doit],trick:TRICK_RD,ro:opt.ro}}
window.THINK_RD=RD;

const THINKQ={
 124:RD('r','d'),
 125:RD('d','r',{ro:[35,70,140,17.5]}),
 131:RD('r','d',{ask2:'The longest chord of a circle is the…',fix2:'The longest chord goes through the centre, so it is the <b>diameter</b>.'}),
 11:RD('d','r',{ask2:'To find how far the chord is from the centre, which do you need?',fix2:'The right triangle is made of the <b>radius</b> (centre to the edge), half the chord, and the distance. So you need the radius.'}),
 102:RD('d','r',{ask2:'O to C is a…',fix2:'O is the centre and C is on the circle, so OC is a <b>radius</b>.',ro:[24,12,30,48]}),
 138:RD('d','r',{ask1:'C ÷ π gives you the…',fix:'C = π × d. So C ÷ π gives the <b>diameter</b>, not the radius.',ro:[7,14,3.5,22]}),
 136:RD('r','d',{ask2:'Circumference = π × …',fix2:'Circumference = π × <b>diameter</b> (or 2πr). The radius alone gives only half the circle.',ro:[132,66,264,1386]}),
 140:RD('r','d',{ask2:'One turn of the wheel = π × …',fix2:'One turn rolls the wheel once round: π × <b>diameter</b>, which is 2πr.',ro:[440,220,44000,880]}),
 139:RD('r','d',{ask2:'The straight edge of a semicircle is the…',fix2:'The straight edge goes right across, through the centre, so it is the <b>diameter</b>, not the radius.',ro:[72,58,44,116]}),
 130:{steps:[{ask:'What does the question give you?',o:['Radius','Diameter'],a:0,fix:'Read it again: each circle has <b>radius</b> 5 cm.'},
   {ask:'From one centre to the other, the line goes through…',o:['One radius','Two radii'],a:1,fix:'Draw it: from the first centre to the touching point is one radius, and from there to the second centre is another. So it is <b>two radii</b>.'},
   {ask:'So what will you do?',o:['Radius ÷ 2','Radius × 2'],a:1,fix:'Two radii end to end: <b>radius × 2</b>.'}],trick:TRICK_RD},
 103:{steps:[{ask:'What does the question ask for at the end?',o:['r','2r'],a:1,fix:'Read the last part again: it asks for <b>2r</b>, the diameter. After you find r, double it.'}],trick:'Always read the last line again before you write the answer.'},
 77:{steps:[{ask:'What does the question ask for at the end?',o:['r','r/2'],a:1,fix:'Read the last part again: it asks for <b>r/2</b>, half the radius. After you find r, halve it.'}],trick:'Always read the last line again before you write the answer.'}
};
window.THINKQ=THINKQ;

/* run the picks. done(k): k = step where the thinking broke, or null if all were right */
function thinkRun(host,T,done){let i=0;
 host.innerHTML=`<div class="tk" role="group" aria-label="Think it through with Asha Ma’am"><div class="tk-a">${asha('talk')}</div><div class="tk-b"><p class="tk-h">Let’s think it through together. Then you can try again.</p><ol class="tk-steps"></ol><div class="tk-end"></div></div></div>`;
 const ol=$('.tk-steps',host),end=$('.tk-end',host);
 const show=()=>{const s=T.steps[i];ol.insertAdjacentHTML('beforeend',`<li class="tk-s"><p class="tk-q">${s.ask}</p><div class="tk-o">${s.o.map((x,j)=>`<button type="button" class="tk-p" data-j="${j}">${x}</button>`).join('')}</div><div class="tk-f" aria-live="polite"></div></li>`);
  const li=ol.lastElementChild;if(i>0)$('.tk-p',li).focus({preventScroll:true})};
 const finish=k=>{const brk=k!=null;
  end.innerHTML=`${brk?`<p class="tk-trick"><b>Remember:</b> ${T.trick}</p>`:`<p class="tk-ok">Your thinking is right! Check your working once more.</p>`}<button type="button" class="btn tk-go">Now try the question again</button>`;
  $('.tk-go',end).onclick=()=>{host.querySelector('.tk').classList.add('tk-closed');$('.tk-go',end).remove();done&&done(k)}};
 host.onclick=e=>{const b=e.target.closest('.tk-p');if(!b||b.disabled)return;const li=b.closest('.tk-s'),s=T.steps[i],j=+b.dataset.j;
  $$('.tk-p',li).forEach(x=>x.disabled=true);
  if(j==s.a){b.classList.add('good');$('.tk-f',li).innerHTML='<span class="tk-yes">✓ Yes.</span>';i++;if(i<T.steps.length)show();else finish(null)}
  else{b.classList.add('bad');$$('.tk-p',li)[s.a].classList.add('good');const f=$('.tk-f',li);f.classList.add('tk-fix');
   f.innerHTML=`<p>${s.fix}</p>${s.fig?`<div class="tk-fig">${fig(s.fig,'tk-svg')}</div>`:''}`;finish(i)}};
 show()}
window.thinkRun=thinkRun;
/* the picks for any question: chapter questions by id, generated ones by idea */
window.thinkFor=q=>{if(!q)return null;if(q.think)return q.think;const C=window.THINKC&&q.c&&THINKC[q.c];if(!C)return null;try{return typeof C=='function'?C(q.L,q):C}catch(e){return null}};
/* for questions answered with option buttons (.mk-o): on the first wrong pick,
   keep the answer hidden, run the picks, then let the child choose again */
window.thinkOnButtons=(box,q,j,host,after)=>{const TK=thinkFor(q);if(!TK||!host||box.dataset.tk)return false;box.dataset.tk=1;box.dataset.first=j;
 const opts=$$('.mk-o',box);opts.forEach((x,i)=>{x.disabled=true;if(i==j)x.classList.add('tried')});
 thinkRun(host,TK,k=>{ST.think=ST.think||{};ST.think[(q.c||'q')+':'+q.L]={ty:thinkType(k),t:Date.now()};save();
  opts.forEach((x,i)=>{if(i!=j)x.disabled=false});const f=opts.find((x,i)=>i!=j);f&&f.focus({preventScroll:true});after&&after(k)});return true};
/* where the thinking broke, for the report: reading the question, the idea, or the working */
window.thinkType=k=>k==null?'calc':k<=1?'read':'idea';
}
