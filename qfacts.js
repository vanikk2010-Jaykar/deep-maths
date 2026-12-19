'use strict';
/* Draw and mark: the facts in each book question's figure (Circles, Module 5 first).
   Keyed by the question's book reference.
   g = what the QUESTION gives; p = what the PROPERTIES give (hidden until the child finds them).
   A fact is one of:
     {a:'PQS', v:'80'}        angle PQS (vertex in the middle). 'AOC>' is the reflex angle.
                              v lists the answers we accept, split by | ('x|54'). v:'?' = the angle to find.
     {s:'OA OB'}              sides that are equal: the child marks each one with the same letter or number.
     {e:'QPT TPR'}            angles that are equal: marked with the same letter or number.
   look = the pointer for "Reveal next thought" and for Asha Ma'am (never gives the value).
   why  = the property, named only after the child has found the fact. */
const QBF={
'Level I · Teacher Task · Q3 (p.152)':{
 g:[{s:'AB BC CD DE EA'},{a:'AEO',v:'x'}],
 p:[{a:'EOA',v:'72',look:'Look at the angle at O between OE and OA. How many angles like it fit round O?',why:'Five equal chords share the 360° at the centre equally: 360° ÷ 5 = 72°.'},
    {s:'OE OA',look:'What are OE and OA? Mark them the same way.',why:'OE and OA are both radii, so they are equal.'},
    {a:'OAE',v:'x|54',look:'△OEA has two equal sides. What does that tell you about two of its angles?',why:'In △OEA, OE = OA, so the angles opposite them are equal: ∠OAE = ∠OEA.'}]},
'Level I · Teacher Task · Q5 (p.152)':{
 g:[{s:'PS RS'},{a:'PQS',v:'80'},{a:'SQR',v:'x'}],
 p:[{a:'PRS',v:'80',look:'∠PQS stands on arc PS. Find another angle on the circle that stands on the same arc.',why:'Angles in the same segment are equal: ∠PRS = ∠PQS (both on arc PS).'},
    {a:'SPR',v:'80',look:'Look at △PSR. Which two of its sides are equal?',why:'PS = RS, so △PSR is isosceles: ∠SPR = ∠SRP.'}]},
'Level I · Teacher Task · Q8 (p.153)':{
 g:[{a:'AOB',v:'90'},{a:'ABC',v:'30'},{a:'CAO',v:'?'}],
 p:[{a:'AOC',v:'60',look:'∠ABC stands on arc AC. Which angle at the centre stands on the same arc?',why:'The angle at the centre is double the angle on the circle: ∠AOC = 2 × ∠ABC.'},
    {s:'OA OC',look:'What are OA and OC? Mark them the same way.',why:'OA and OC are both radii, so they are equal.'}]},
'Level I · Student Task · Q11 (p.156)':{
 g:[{a:'BDC',v:'42'},{a:'ACB',v:'?'}],
 p:[{a:'ADC',v:'90',look:'AC passes through O. What is special about an angle on the circle that stands on AC?',why:'AC is a diameter, so ∠ADC is an angle in a semicircle: 90°.'},
    {a:'ADB',v:'48',look:'∠ADC is split into two parts by DB. You know one part.',why:'∠ADB = ∠ADC − ∠BDC.'}]},
'Level I · Student Task · Q14 (p.156)':{
 g:[{a:'AOC',v:'130'},{a:'ABC',v:'?'}],
 p:[{a:'AOC>',v:'230',look:'B is on the minor arc. Which angle at O faces B: the small one or the big one?',why:'The angles round O make 360°, so reflex ∠AOC = 360° − 130°. ∠ABC is half of this reflex angle.'}]},
'Level II · Teacher Task · Q2 (p.157)':{
 g:[{a:'BOC',v:'120'},{a:'ADC',v:'x'}],
 p:[{a:'AOC',v:'60',look:'AOB is a straight line. Look at the two angles at O on it.',why:'∠AOC and ∠BOC are on the straight line AOB, so they add up to 180°.'}]},
'Level II · Teacher Task · Q3 (p.157)':{
 g:[{a:'BAC',v:'60'},{a:'DBC',v:'50'},{a:'BCD',v:'?'}],
 p:[{a:'BDC',v:'60',look:'∠BAC stands on arc BC. Which other angle on the circle stands on arc BC?',why:'Angles in the same segment are equal: ∠BDC = ∠BAC.'}]},
'Level II · Teacher Task · Q4 (p.157)':{
 g:[{a:'OAC',v:'40'},{a:'ODB',v:'?'}],
 p:[{s:'OA OC',look:'What are OA and OC?',why:'OA and OC are radii.'},
    {r:'iso',a:'OCA',v:'40',look:'△OAC has two equal sides. Which angle is equal to ∠OAC?',why:'OA = OC, so ∠OCA = ∠OAC.'},
    {a:'AOC',v:'100',look:'You know two angles of △AOC now.',why:'The angles of a triangle add up to 180°.'},
    {a:'BOD',v:'100',look:'AB and CD cross at O. Which angle is opposite ∠AOC?',why:'Vertically opposite angles are equal: ∠BOD = ∠AOC.'},
    {s:'OB OD',look:'What are OB and OD?',why:'OB and OD are radii.'}]},
'Level II · Teacher Task · Q8 (p.158)':{
 g:[{a:'AEC',v:'40'},{a:'ADC',v:'a'},{a:'ABC',v:'b'},{a:'AOC',v:'c'}],
 p:[{a:'ADC',v:'40',look:'E and D are on the same arc. Do ∠AEC and ∠ADC stand on the same arc AC?',why:'Angles in the same segment are equal: ∠ADC = ∠AEC.'},
    {a:'AOC',v:'80',look:'Which angle at the centre stands on arc AC?',why:'The angle at the centre is double the angle on the circle: ∠AOC = 2 × ∠AEC.'},
    {a:'ABC',v:'140',look:'A, B, C, E are four points on the circle. What kind of quadrilateral is ABCE?',why:'ABCE is a cyclic quadrilateral, so its opposite angles add up to 180°: ∠ABC + ∠AEC = 180°.'}]},
'Level II · Teacher Task · Q13 (p.159)':{
 g:[{s:'AB AC'},{a:'ABC',v:'50'}],
 p:[{a:'ACB',v:'50',look:'AB = AC. Which angle of △ABC is equal to ∠ABC?',why:'AB = AC, so the angles opposite them are equal: ∠ACB = ∠ABC.'},
    {a:'BAC',v:'80',look:'You know two angles of △ABC now.',why:'The angles of a triangle add up to 180°.'},
    {a:'BDC',v:'80',look:'D is on the same arc as A. Which angle at A stands on the same arc BC as ∠BDC?',why:'Angles in the same segment are equal: ∠BDC = ∠BAC.'},
    {a:'BEC',v:'100',look:'E is on the other arc. What kind of quadrilateral is ABEC?',why:'ABEC is a cyclic quadrilateral, so ∠BEC + ∠BAC = 180°.'}]},
'Level II · Teacher Task · Q14 (p.159)':{
 g:[{e:'QPT TPR'}],
 p:[{e:'PQT PSR',look:'∠PQR and ∠PSR both look at the same chord. Which one?',why:'Angles in the same segment are equal: ∠PQR = ∠PSR (both stand on arc PR).'}]},
'Level II · Teacher Task · Q15 (p.159)':{
 g:[{a:'AOB',v:'60'},{a:'BOC',v:'30'},{a:'ADC',v:'?'}],
 p:[{a:'AOC',v:'90',look:'∠AOB and ∠BOC sit side by side at O.',why:'∠AOC = ∠AOB + ∠BOC.'}]},
'Level II · Teacher Task · Q27 (p.162)':{
 g:[{a:'ADC',v:'50'}],
 p:[{a:'AOC',v:'100',look:'∠ADC stands on arc AC. Which angle at O stands on the same arc?',why:'The angle at the centre is double the angle on the circle: ∠AOC = 2 × ∠ADC.'},
    {a:'AOC>',v:'260',look:'The question asks for the reflex angle at O. What do the angles round O add up to?',why:'Angles round a point add up to 360°: reflex ∠AOC = 360° − ∠AOC.'},
    {a:'ABC',v:'130',look:'What kind of quadrilateral is ABCD?',why:'ABCD is a cyclic quadrilateral, so ∠ABC + ∠ADC = 180°.'}]},
'Level II · Student Task · Q1 (p.163)':{
 g:[{a:'AOB',v:'60'},{a:'AOC',v:'100'},{a:'BAC',v:'?'}],
 p:[{a:'BOC',v:'40',look:'∠AOC is made of two parts. You know one of them.',why:'∠BOC = ∠AOC − ∠AOB.'}]},
'Level II · Student Task · Q2 (p.163)':{
 g:[{a:'QOT',v:'30'},{a:'RQT',v:'?'},{a:'PUT',v:'?'}],
 p:[{s:'OQ OT',look:'What are OQ and OT?',why:'OQ and OT are radii.'},
    {r:'iso',a:'OQT',v:'75',look:'△OQT has two equal sides. What can you say about its other two angles?',why:'OQ = OT, so ∠OQT = ∠OTQ = (180° − 30°) ÷ 2.'},
    {a:'POT',v:'150',look:'P, O, Q are on a straight line. Look at the angles at O on it.',why:'∠POT and ∠QOT are on the straight line PQ, so they add up to 180°.'}]},
'Level II · Student Task · Q3 (p.163)':{
 g:[{a:'OAB',v:'30'},{a:'OCB',v:'57'},{a:'BOC',v:'?'},{a:'AOC',v:'?'}],
 p:[{s:'OA OB OC',look:'What are OA, OB and OC?',why:'OA, OB and OC are all radii.'},
    {r:'iso',a:'OBA',v:'30',look:'△OAB has two equal sides. Which angle is equal to ∠OAB?',why:'OA = OB, so ∠OBA = ∠OAB.'},
    {a:'AOB',v:'120',look:'You know two angles of △OAB now.',why:'The angles of a triangle add up to 180°.'},
    {r:'iso',a:'OBC',v:'57',look:'△OBC has two equal sides too.',why:'OB = OC, so ∠OBC = ∠OCB.'}]},
'Level II · Student Task · Q4 (p.163)':{
 g:[{a:'AOB',v:'50'},{a:'ACB',v:'x'},{a:'ADB',v:'y'}],
 p:[{a:'ACB',v:'25',look:'∠AOB stands on arc AB at the centre. C is on the circle. Which arc does ∠ACB stand on?',why:'The angle at the centre is double the angle on the circle: ∠ACB = ½ × ∠AOB.'},
    {a:'ADB',v:'25',look:'D also looks at arc AB.',why:'∠ADB = ½ × ∠AOB too (angles in the same segment are equal).'}]},
'Level II · Student Task · Q13 (p.165)':{
 g:[{a:'CBE',v:'65'}],
 p:[{a:'CAE',v:'65',look:'∠CBE stands on arc CE. Which angle at A stands on the same arc?',why:'Angles in the same segment are equal: ∠CAE = ∠CBE.'},
    {a:'AEC',v:'90',look:'AC is a diameter. What is special about the angle at E that stands on AC?',why:'An angle in a semicircle is 90°: ∠AEC = 90°.'},
    {a:'ACE',v:'25',look:'You know two angles of △AEC now.',why:'The angles of a triangle add up to 180°.'},
    {a:'DEC',v:'25',look:'ED ∥ AC and EC crosses both. Which angle at E matches ∠ACE?',why:'ED ∥ AC, so the alternate angles are equal: ∠DEC = ∠ACE.'}]},
'Level II · Student Task · Q14 (p.165)':{
 g:[{e:'BAD DAC'},{e:'ABE EBC'},{e:'BCF FCA'}],
 p:[{e:'EDA EBA',look:'∠EDA and ∠EBA both look at the same chord. Which one?',why:'Angles in the same segment are equal: ∠EDA = ∠EBA (both stand on arc EA).'},
    {e:'ADF ACF',look:'∠ADF and ∠ACF both look at the same chord. Which one?',why:'Angles in the same segment are equal: ∠ADF = ∠ACF (both stand on arc AF).'}]},
'Level III · Teacher Task · Q3 (p.168)':{
 g:[{s:'AB BC CD DE EF FG GA'},{a:'ABC',v:'x'}],
 p:[{a:'AOB',v:'360/7',look:'Join O to A and to B. How many angles like ∠AOB fit round O?',why:'Seven equal chords share the 360° at the centre equally: each is 360° ÷ 7.'},
    {r:'eqc',a:'AOC>',v:'1800/7',look:'Join O to C too. ∠ABC stands on the long arc from A to C, away from B. Which angle at O stands on that arc?',why:'That arc is 5 of the 7 equal arcs, so the reflex angle AOC = 5 × 360° ÷ 7. ∠ABC is half of it.'}]},
'Level III · Teacher Task · Q4 (p.168)':{
 g:[{a:'ABQ',v:'30'},{a:'OPQ',v:'x'}],
 p:[{a:'AOP',v:'30',look:'OP ∥ BQ, and the line AB crosses both. Which angle at O matches ∠ABQ?',why:'OP ∥ BQ, so the corresponding angles are equal: ∠AOP = ∠ABQ.'},
    {a:'AOQ',v:'60',look:'Join O to Q. Which angle at the centre stands on the same arc as ∠ABQ?',why:'The angle at the centre is double the angle on the circle: ∠AOQ = 2 × ∠ABQ.'},
    {a:'POQ',v:'30',look:'∠AOQ is made of two parts. You know one of them.',why:'∠POQ = ∠AOQ − ∠AOP.'},
    {s:'OP OQ',look:'What are OP and OQ?',why:'OP and OQ are radii.'}]},
'Level III · Teacher Task · Q8 (p.169)':{
 g:[{a:'DOC',v:'60'},{a:'ABD',v:'23'},{a:'OBC',v:'?'}],
 p:[{a:'BOC',v:'120',look:'BD is a straight line through O. Look at the two angles at O on it.',why:'∠BOC and ∠DOC are on the straight line BD, so they add up to 180°.'},
    {s:'OB OC',look:'What are OB and OC?',why:'OB and OC are radii.'}]},
'Level III · Teacher Task · Q12 (p.170)':{
 g:[{a:'AOB',v:'138'},{a:'ACB',v:'x'}],
 p:[{r:'pt',a:'AOB>',v:'222',look:'C is on the minor arc. Which angle at O faces C: the small one or the big one?',why:'Angles round O add up to 360°: reflex ∠AOB = 360° − 138°. ∠ACB is half of it.'}]},
'Level III · Teacher Task · Q14 (p.170)':{
 g:[{s:'BC OB'},{a:'ACD',v:'y'},{a:'AOD',v:'x'},{a:'OAB',v:'?'}],
 p:[{r:'iso',a:'BOC',v:'y',look:'BC = OB. Which angle of △OBC is equal to ∠BCO?',why:'BC = OB, so ∠BOC = ∠BCO = y.'},
    {a:'OBA',v:'2y',look:'∠OBA is outside △OBC. What is an exterior angle of a triangle equal to?',why:'The exterior angle of a triangle = the sum of the two inside opposite angles: ∠OBA = y + y.'},
    {s:'OA OB',look:'What are OA and OB?',why:'OA and OB are radii.'}]},
'Level III · Teacher Task · Q15 (p.170)':{
 g:[{a:'ABO',v:'30'},{a:'OBC',v:'40'}],
 p:[{a:'ABC',v:'70',look:'∠ABO and ∠OBC sit side by side at B.',why:'∠ABC = ∠ABO + ∠OBC.'},
    {a:'AOC',v:'140',look:'∠ABC stands on arc AC. Which angle at the centre stands on the same arc?',why:'The angle at the centre is double the angle on the circle: ∠AOC = 2 × ∠ABC.'}]},
'Level III · Student Task · Q7 (p.174)':{
 g:[{a:'ROS',v:'42'},{a:'RTS',v:'?'}],
 p:[{a:'RQS',v:'21',look:'∠ROS stands on arc RS at the centre. Which angle at Q stands on the same arc?',why:'The angle at the centre is double the angle on the circle: ∠RQS = ½ × ∠ROS.'},
    {a:'PRQ',v:'90',look:'PQ is a diameter. What is special about the angle at R that stands on PQ?',why:'An angle in a semicircle is 90°.'},
    {a:'QRT',v:'90',look:'P, R, T are on a straight line. Look at the angles at R on it.',why:'∠QRT and ∠PRQ are on the straight line PT, so they add up to 180°.'}]},
'Level III · Student Task · Q15 (p.176)':{
 g:[{a:'DEF',v:'30'}],
 p:[{a:'OAB',v:'30',look:'D, E, F are mid-points. Which lines in △OAB are parallel to DE and to EF? Look at the shape ADEF.',why:'By the mid-point theorem, DE ∥ AO and EF ∥ AB, so ADEF is a parallelogram and ∠OAB = ∠DEF.'},
    {s:'OA OB',look:'What are OA and OB?',why:'OA and OB are radii.'},
    {r:'iso',a:'AOB',v:'120',look:'△OAB has two equal sides, and you know ∠OAB.',why:'OA = OB, so ∠OBA = ∠OAB = 30°, and the angles of △OAB add up to 180°.'},
    {a:'ACB',v:'60',look:'∠AOB stands on arc AB. Which angle on the circle stands on the same arc?',why:'The angle at the centre is double the angle on the circle: ∠ACB = ½ × ∠AOB.'}]},
'Level III · Student Task · Q20 (p.178)':{
 g:[{a:'ABC',v:'160'},{a:'AOC',v:'x'}],
 p:[{a:'AOC>',v:'320',look:'B is on the minor arc. Which angle at O is double ∠ABC: the small one or the big one?',why:'B is on the minor arc, so ∠ABC is half of the reflex angle AOC: reflex ∠AOC = 2 × 160°.'}]}
};
window.QBF=QBF;
