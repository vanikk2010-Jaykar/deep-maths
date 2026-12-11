'use strict';
/* A tiny made-up chapter, used only by tests/topics.py to prove that a second chapter
   works next to Circles. It is never shown to children. */
topicPack('tst',()=>{
 MODS.push({n:1,title:'Test solids',short:'Test solids',cov:['Faces','Edges'],wid:[],hook:'<h3>Stub hook</h3><p>Stub module one.</p>',
  unpack:[pf('Stub plain one.','Stub maths one.'),pf('Stub plain two.','Stub maths two.')],sandbox:'',anim:'',checks:[],ex:[],game:'',t:['Stub trap one.']});
 MODS.push({n:2,title:'Test boxes',short:'Test boxes',cov:['Volume'],wid:[],hook:'<h3>Stub hook two</h3>',
  unpack:[pf('Stub plain three.','Stub maths three.')],sandbox:'',anim:'',checks:[],ex:[],game:'',t:['Stub trap two.']});
 CM[1]=[['Stub lesson A','Stub why A.'],['Stub lesson B','Stub why B.']];CM[2]=[['Stub lesson C','Stub why C.']];
 KEY[1]=[['Stub rule A','A = 1','Stub trick A'],['Stub rule B','B = 2','Stub trick B']];KEY[2]=[['Stub rule C','C = 3','Stub trick C']];
 CHKAT[1]=[];CHKAT[2]=[];
 Object.assign(LAY,{m1c1:{say:'Stub say A.'},m1c2:{say:'Stub say B.'},m2c1:{say:'Stub say C.'}});
 const g=k=>(L,R)=>{const a=R.int(2,9),b=R.int(2,9);return QQ(k,L,R,{q:`Stub: ${a} × ${b} = ?`,ans:a*b,u:'',traps:[[a+b,'idea'],[a*b+1,'calc'],[a*b+2,'read']],steps:[[`${a} × ${b}`,a*b,'']]})};
 GEN.m1c1=g('m1c1');GEN.m1c2=g('m1c2');GEN.m2c1=g('m2c1');
 Q.push({m:1,L:1,t:'T',f:'mcq',src:'P',ref:'Stub · Q1',q:'Stub question: 2 + 2 =',o:['3','4','5','6'],a:1,h1:'Add.',h2:'Count on.',sol:['2 + 2 = 4.']});
});
