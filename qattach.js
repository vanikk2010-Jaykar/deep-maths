'use strict';
/* Runs after every module's data file (qsol.js, qc4.js, qc6.js, qc7.js …).
   Puts the clear steps in place of the short book lines (the book lines are kept as solBook),
   links each wrong option to its wrong idea, and gives word problems their hidden figure (bfig) for "draw from the words". */
if(typeof Q!='undefined')Q.forEach(q=>{if(!q.ref)return;
 if(QSOL[q.ref]&&!q.solBook){q.solBook=q.sol;q.sol=QSOL[q.ref]}
 if(QW[q.ref])q.wrongIdea=QW[q.ref];
 if(typeof QBW!='undefined'&&QBW[q.ref]&&!q.fig){q.bfig=QBW[q.ref].fig;q.bsay=QBW[q.ref].say}});
