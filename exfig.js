'use strict';
/* Figures for every worked example. They are played step by step beside the solution. */
const EXF={
e1a:{c:[[120,95,70]],p:{O:[120,95],A:'0@180',B:'0@0'},s:'AB',len:[['OB','7.5 cm',12],['OA','7.5 cm',12]],dots:'O'},
e1b:{c:[[120,95,62]],p:{O:[120,95],X:'0@150',Y:'0@290',A:{e:['O','X',0.66]},B:'0@20',C:{e:['O','Y',1.42]}},hide:'XY',d:'OA OB OC',len:[['OA','4',10],['OB','6',-10],['OC','8.5',-12]]},
e1c:{c:[[120,95,75],[120,95,42]],p:{O:[120,95],A:'1@30',B:'0@30'},s:'OB',len:[['OA','5',-10],['AB','4',-10]],txt:[[120,182,'9 cm to the big circle','#475569']]},
e2a:{c:[[120,95,70]],p:{O:[120,95],A:'0@180',B:'0@0'},s:'AB',len:[['AB','12 cm = longest chord',-14]]},
e2b:{c:[[120,95,68]],p:{O:[120,95],A:'0@220',B:'0@320'},s:'OA OB',a:[['AOB','100°',20],['AOB>','260°',14]]},
e3a:{c:[[120,95,68]],p:{O:[120,95],A:'0@30'},s:'OA',len:[['OA','r = ?',-12]],txt:[[120,182,'C = 88 cm all the way round','#7C3AED']]},
e3b:{w:240,h:150,c:[[120,120,95,'none']],p:{O:[120,120],A:'0@180',B:'0@0'},arcs:[[0,'B','A']],s:'AB',len:[['AO','7 cm',-12],['OB','7 cm',-12]],txt:[[120,14,'curved edge = πr','#F59E0B']]},
e3c:{c:[[60,95,40]],p:{O:[60,95],A:'0@270',B:[230,135]},s:'AB',r:'',len:[['OA','35 cm',12],['AB','500 turns',-12]]},
e3d:{c:[[120,95,84,'fill:#FDE68A'],[120,95,60,'fill:#BBF7D0']],p:{O:[120,95],A:'1@20',B:'0@20'},s:'OB',len:[['OA','21 m',-10],['AB','7 m',-10]]},
e3e:{c:[[120,95,84,'fill:#3F3D8F'],[92,95,42,'fill:#fff'],[148,95,42,'fill:#fff'],[120,39,28,'fill:#fff'],[120,151,28,'fill:#fff']],p:{O:[120,95],A:'0@180',M:[92,95]},s:'AO',hide:'M',len:[['AO','12',-10]]},
e4a:{c:[[120,95,70]],p:{O:[120,95],A:'0@205',B:'0@335',M:{m:'AB'}},s:'AB OB',d:'OM',ra:'OMB',len:[['OB','15',-11],['MB','12',-11]]},
e4b:{c:[[120,95,70]],p:{O:[120,95],L:'0@157.4',M:'0@22.6',N:'0@247.4',P:'0@292.6',E:{m:'LM'},F:{m:'NP'}},s:'LM NP OL ON',d:'EF',ra:'OEM OFP',len:[['LE','5',-9],['NF','12',10]]},
e4c:{c:[[110,95,70]],p:{O:[110,95],A:'0@180',B:'0@0',D:'0@53.13',C:'0@306.87',E:{m:'CD'}},s:'AB CD',d:'OC',ra:'DEB',len:[['CE','8',11],['EB','4',-10]]},
e4d:{c:[[120,95,68]],p:{O:[120,95],A:'0@101',B:'0@349',C:'0@169',D:'0@281',M:{m:'AB'},N:{m:'CD'}},s:'AB CD OM ON',ra:'OMB OND',len:[['OM','3',9],['ON','3',-9],['AM','4.5',-10]]},
e4e:{c:[[120,95,68]],p:{A:'0@150',B:'0@330',C:'0@215',D:'0@60',P:{x:['AB','CD']}},s:'AB CD',len:[['PA','4',10],['PB','6',10],['PC','3',-9]]},
e4f:{w:240,h:180,c:[[114,90,60,'none'],[186,90,60,'none']],p:{A:[150,42],B:[150,138],E:[114,90],F:[186,90],C:[54,90],D:[126,90],G:[150,90]},arcs:[[0,'A','B'],[1,'A','B']],s:'AB',d:'CF FA',lab:{E:[0,12],G:[9,-9],F:[0,12],D:[-8,-10]}},
e5a:{c:[[120,95,68]],p:{O:[120,95],Q:'0@270',P:'0@160',R:'0@20'},s:'QP QR OP OR PR',a:[['PQR','100°',14]]},
e5b:{c:[[120,95,68]],p:{O:[120,95],A:'0@180',B:'0@0',P:'0@96',Q:'0@250'},s:'AB AP PB PQ QB',a:[['PBA','42°',26]]},
e5c:{c:[[120,95,70]],p:{O:[120,95],E:'0@90',D:'0@18',C:'0@306',B:'0@234',A:'0@162'},s:'ABCDEA EO OA',a:[['AEO','?',22]]},
e5d:{c:[[120,90,65]],p:{O:[120,90],A:'0@180',C:'0@0',B:'0@100',E:'0@230',D:'0@310'},s:'AC BC BE ED EC AE',pa:'AC ED',a:[['CBE','65°',22],['DEC','?',22]]},
e5e:{c:[[120,90,68]],p:{O:[120,90],A:'0@210',B:'0@330',C:'0@264'},s:'OA OB OC AB BC',a:[['OAB','30°',26],['OCB','57°',20]]},
e6a:{c:[[120,95,65]],p:{P:'0@200',Q:'0@110',R:'0@20',S:'0@290'},s:'PQRSP',a:[['SPQ','3x',18],['PQR','y',18],['QRS','x',18],['RSP','5y',18]]},
e6b:{c:[[120,100,62]],p:{A:'0@140',B:'0@220',C:'0@330',D:'0@50',F:{e:['B','A',1.6]},E:{v:['A','C','D',0.75]}},s:'ABCDA AF AE',pa:'AE DC',a:[['ABC','92°',18],['FAE','20°',22]]},
e6c:{c:[[120,95,65]],p:{A:'0@200',B:'0@110',C:'0@20',D:'0@290'},s:'ABCDA',a:[['DAB','2x+10°',22],['ABC','x+20°',22],['BCD','y−50°',22],['CDA','y−10°',22]]},
e6d:{w:260,h:210,c:[[95,105,75],[175,105,75]],p:{A:{ix:[0,1,-1]},B:{ix:[0,1,1]},D:'0@345',C:'0@15',F:{o:['A','D',1]},E:{o:['B','C',1]}},s:'AF BE AB DC FE',a:[['BCD','110°',16],['BEF','?',16]],lab:{A:[0,-12],B:[0,12]}},
e6e:{w:270,h:230,c:[[120,75,58]],p:{B:'0@100',C:'0@325',D:'0@265',A:'0@215',P:{x:['BA','CD']},Q:{x:['AD','BC']}},s:'BP BQ PC QA',a:[['BAD','100°',12],['AQB','25°',24],['BPC','?',24]]},
e7a:{c:[[150,95,50]],p:{O:[150,95],P:'0@270',Q:[54,145]},l:'PQ',lx:10,s:'OP OQ',ra:'OPQ',len:[['OP','7',10],['PQ','24',-12]]},
e7b:{c:[[150,95,48]],p:{O:[150,95],T:[38,95],P:{t:['T',0,1]},Q:{t:['T',0,-1]}},s:'TP TQ PQ OP OQ',a:[['PTQ','',20],['OPQ','',16]],ra:'OPT'},
e7c:{w:240,h:200,c:[[150,128,36]],p:{A:[30,128],Q:{t:['A',0,1]},R:{t:['A',0,-1]},P:'0@180',Z:{tan:[0,'P',40]},B:{x:['AQ','PZ']},C:{x:['AR','PZ']}},s:'AQ AR BC',hide:'Z'},
e7d:{c:[[120,95,48]],p:{P:'0@262',Q:'0@352',R:'0@100',S:'0@190',A:{tt:[0,190,262]},B:{tt:[0,262,352]},C:{tt:[0,352,100]},D:{tt:[0,100,190]}},s:'ABCDA',t:'AP AS',t2:'BP BQ'},
e7e:{c:[{pc:'O',pr:'Q'}],p:{B:[45,172],A:[45,28],C:[153,172],O:{inc:'ABC'},P:{f:['O','AB']},Q:{f:['O','BC']},R:{f:['O','AC']}},s:'ABCA OP OQ',ra:'ABC',len:[['AB','8',14],['BC','6',-12]]},
e7f:{c:[[120,82,62]],p:{A:'0@270',B:'0@10',C:'0@80',P:{tan:[0,'A',-70]},Q:{tan:[0,'A',70]}},l:'PQ',lx:4,s:'AB BC CA',a:[['BAQ','50°',22],['BAC','35°',32],['ABC','?',18]]},
e7g:{c:[[150,95,52]],p:{O:[150,95],P:[30,95],A:'0@180',B:'0@0',T:{t:['P',0,1]}},s:'PB PT',hide:'O',len:[['PA','3',10],['PT','6',-10]]}};
Object.entries(EXF).forEach(([k,f])=>{if(EX[k])EX[k].fig=f});
/* clearer step text for the animated examples (names the lines so the figure lights them up) */
Object.assign(EX.e1a,{s:[['Look','The radius OA = 7.5 cm goes from the centre to the edge.'],['Recall','A diameter AB is two radii: OA + OB.'],['Work','AB = 7.5 + 7.5 = 15 cm.']]});
Object.assign(EX.e4d,{s:[['Look','OM and ON are the distances of the two chords from O. OM = ON = 3.'],['Clue','Equal distances from the centre → the chords AB and CD are equal.'],['Half','AM = MB = 4.5 (OM meets AB at 90°, so it cuts AB in half).'],['Answer','CD = AB = 9 cm.']]});
Object.assign(EX.e7e,{s:[['Look','AB = 8 and BC = 6 meet at a right angle at B. So AC = 10.'],['Square','OP and OQ are radii that meet the sides at 90°: OPBQ is a square, so BP = BQ = r.'],['Tangents','AP = AR = 8 − r and CQ = CR = 6 − r.'],['Work','AC = (8 − r) + (6 − r) = 10 → 14 − 2r = 10 → r = 2 cm.']]});
Object.assign(EX.e4a,{s:[['Look','The diameter is 30, so the radius OB = 15. M is the middle of chord AB, so MB = 12.'],['Triangle','OMB has a right angle at M.'],['Work','OM² = 15² − 12² = 225 − 144 = 81, so OM = 9 cm.']]});
Object.assign(EX.e7a,{s:[['Look','OP is a radius = 7 and PQ is the tangent = 24.'],['Tangent ⟂ radius','∠OPQ = 90°.'],['Pythagoras','OQ² = 7² + 24² = 49 + 576 = 625.'],['Answer','OQ = 25 cm.']]});
Object.assign(EX.e3d,{s:[['Look','The inner circle (garden) has radius OA = 21 m. The path is AB = 7 m wide, so the outer radius OB = 28 m.'],['Ring','Path area = big circle − small circle = π(28² − 21²).'],['Work','= 22/7 × (784 − 441) = 22/7 × 343 = 1078 m².']]});

/* extra highlights for steps whose words name no line or angle */
const EXH={e1b:['','A B C','A','B','C'],e1c:['','OB','AB','c0 c1'],e2a:['','AB','AB','AB'],e2b:['','AOB','AOB>','AOB>'],e3a:['c0','c0','OA','OA'],e3b:['','AB','c0','AB'],e3c:['c0','c0','AB','AB'],
 e3e:['c1 c2','c3 c4','c1 c2 c3 c4','c0'],e6a:['SPQ QRS','PQR RSP','SPQ PQR QRS RSP'],e6c:['DAB BCD','DAB BCD ABC CDA','ABC'],e4f:['AB','CF','CF'],e7b:['TP TQ','OPT','PTQ OPQ'],e7c:['BP BQ CP CR AQ AR','AB BC CA','AQ AR'],e7d:['AP AS BP BQ CR CQ DR DS','AB CD AD BC','AB CD']};
Object.entries(EXH).forEach(([k,h])=>{const E=EX[k];if(!E)return;E.s=E.s.map((s,i)=>h[i]?[s[0],s[1],h[i]]:s)});
