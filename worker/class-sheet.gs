/* =====================================================================
   Deep Maths · Class results sheet
   Paste this into the sheet's Apps Script (Extensions → Apps Script),
   run setup once, then deploy it as a web app. See class-sheet.md.

   The website sends rows here when a child has joined a class:
     Answers       one row per answered question
     Lessons       lesson events: understood, mastered, wrong ideas, Label it, Draw it
     Mock results  one row per finished mock test
   "Class view" and "Child detail" are built from them with QUERY.
   ===================================================================== */

/* Send me an email after every mock test? true or false */
var EMAIL_ME_AFTER_EACH_MOCK = true;

var TABS = {
  'Answers': ['Time', 'Child ID', 'Name', 'Class', 'Chapter', 'Lesson', 'Where', 'Level', 'Question',
              'Option chosen', 'Right answer', 'Right?', 'Mistake type', 'Thought it through', 'Seconds', 'Wrong (1/0)'],
  'Lessons': ['Time', 'Child ID', 'Name', 'Class', 'Chapter', 'Lesson', 'Event', 'Detail', 'Score'],
  'Mock results': ['Time', 'Child ID', 'Name', 'Class', 'Chapter', 'Mock', 'Score (of 150)', 'Out of', 'Right',
                   'Wrong', 'Skipped', 'Accuracy %', 'Minutes', 'Time ran out', 'Wrong idea', 'Misread',
                   'Calculation slip', 'Guess', 'Weakest lessons']
};
var MAX_ROWS = 600, MAX_CELL = 300;

/* ---------- receiving rows from the website ---------- */
function doPost(e) {
  var data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return reply_({ ok: false, error: 'not JSON' }); }
  if (!data || data.app !== 'deepmaths' || !data.rows) return reply_({ ok: false, error: 'not Deep Maths' });
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  var added = 0, mocks = [];
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    Object.keys(TABS).forEach(function (name) {
      var rows = data.rows[name];
      if (!Array.isArray(rows) || !rows.length) return;
      var width = TABS[name].length, clean = [];
      rows.slice(0, MAX_ROWS - added).forEach(function (r) {
        if (!Array.isArray(r)) return;
        var row = [];
        for (var i = 0; i < width; i++) row.push(cell_(r[i]));
        clean.push(row);
      });
      if (!clean.length) return;
      var sh = tab_(ss, name);
      sh.getRange(sh.getLastRow() + 1, 1, clean.length, width).setValues(clean);
      added += clean.length;
      if (name === 'Mock results') mocks = mocks.concat(clean);
    });
  } finally {
    lock.releaseLock();
  }
  if (EMAIL_ME_AFTER_EACH_MOCK && mocks.length) mocks.forEach(mail_);
  return reply_({ ok: true, added: added });
}

function doGet() {
  return ContentService.createTextOutput('The Deep Maths results sheet is working.');
}

/* text that starts like a formula is kept as plain text */
function cell_(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'number' || typeof v === 'boolean') return v;
  var s = String(v).slice(0, MAX_CELL);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function tab_(ss, name) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function reply_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function mail_(r) {
  try {
    var me = Session.getEffectiveUser().getEmail();
    if (!me) return;
    var name = r[2], cls = r[3], chap = r[4], n = r[5];
    var subject = 'Deep Maths: ' + name + ' (' + cls + ') finished ' + chap + ' Mock ' + n + ': ' + r[6] + ' / 150';
    var body = name + ' (class ' + cls + ') finished ' + chap + ' Mock ' + n + '.\n\n'
      + 'Score: ' + r[6] + ' / 150\n'
      + 'Right ' + r[8] + ' · Wrong ' + r[9] + ' · Skipped ' + r[10] + ' · Accuracy ' + r[11] + '%\n'
      + 'Time: ' + r[12] + ' minutes' + (r[13] === 'Yes' ? ' (time ran out)' : '') + '\n\n'
      + 'Mistakes: wrong idea ' + r[14] + ', misread ' + r[15] + ', calculation slip ' + r[16] + ', guess ' + r[17] + '\n'
      + 'Weakest lessons: ' + (r[18] || 'none') + '\n\n'
      + 'All results: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl();
    MailApp.sendEmail(me, subject, body);
  } catch (err) { /* the row is saved even if the email fails */ }
}

/* ---------- run once: tabs, headings, Class view and Child detail ---------- */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone('Asia/Kolkata');
  Object.keys(TABS).forEach(function (name) {
    var sh = tab_(ss, name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold').setBackground('#FDF1D6');
    sh.setFrozenRows(1);
  });
  var a = ss.getSheetByName('Answers');
  a.setColumnWidth(6, 220); a.setColumnWidth(9, 380);
  ss.getSheetByName('Lessons').setColumnWidth(6, 220);
  ss.getSheetByName('Lessons').setColumnWidth(8, 300);
  ss.getSheetByName('Mock results').setColumnWidth(19, 380);
  classView_(ss);
  childView_(ss);
  var first = ss.getSheets()[0];
  if (first.getName() === 'Sheet1' && first.getLastRow() === 0) ss.deleteSheet(first);
  ss.setActiveSheet(ss.getSheetByName('Class view'));
  ss.moveActiveSheet(1);
  ss.setActiveSheet(ss.getSheetByName('Child detail'));
  ss.moveActiveSheet(2);
}

function classView_(ss) {
  var sh = ss.getSheetByName('Class view') || ss.insertSheet('Class view');
  sh.clear();
  sh.getRange('A1').setValue('Deep Maths · Class view').setFontSize(18).setFontWeight('bold');
  sh.getRange('A2').setValue('Choose a class and a chapter, or leave them empty to see everyone. Everything below updates by itself.').setFontColor('#666666');
  sh.getRange('A3:A4').setValues([['Class'], ['Chapter']]).setFontWeight('bold');
  listFrom_(sh.getRange('B3'), ss.getSheetByName('Lessons').getRange('D2:D'));
  listFrom_(sh.getRange('B4'), ss.getSheetByName('Lessons').getRange('E2:E'));
  sh.getRange('B3:B4').setBackground('#FFF8E1');
  // the filter used by every query (kept in a grey cell)
  sh.getRange('D3').setFormula('=" where A is not null"&IF(B3="",""," and D="""&B3&"""")&IF(B4="",""," and E="""&B4&"""")').setFontColor('#BBBBBB');
  sh.getRange('D4').setValue('(filter used by the tables below)').setFontColor('#BBBBBB');
  sh.getRange('F3').setValue('Children who joined').setFontWeight('bold');
  sh.getRange('G3').setFormula('=IFERROR(COUNTUNIQUE(QUERY(Lessons!A:I,"select B"&$D$3&" and G=\'Joined the class\'",0)),0)');
  sh.getRange('F4').setValue('Mock tests taken').setFontWeight('bold');
  sh.getRange('G4').setFormula('=IFERROR(ROWS(QUERY(\'Mock results\'!A:S,"select A"&$D$3,0)),0)');

  var blocks = [
    ['A', 'Most common mistakes',
     '=IFERROR(QUERY(Answers!A:P,"select F, M, count(A)"&$D$3&" and P=1 group by F, M order by count(A) desc limit 25 label F \'Lesson\', M \'Kind of mistake\', count(A) \'Times\'",1),"No wrong answers yet")'],
    ['E', 'Lessons where children are stuck',
     '=IFERROR(QUERY(Answers!A:P,"select F, count(A), sum(P), sum(P)/count(A)"&$D$3&" and L<>\'Skipped\' group by F order by sum(P)/count(A) desc label F \'Lesson\', count(A) \'Answers\', sum(P) \'Wrong\', sum(P)/count(A) \'Share wrong\' format sum(P)/count(A) \'0%\'",1),"No answers yet")'],
    ['J', 'Most-missed question types',
     '=IFERROR(QUERY(Answers!A:P,"select F, H, count(A), sum(P), sum(P)/count(A)"&$D$3&" and L<>\'Skipped\' group by F, H order by sum(P) desc limit 25 label F \'Lesson\', H \'Level\', count(A) \'Answers\', sum(P) \'Wrong\', sum(P)/count(A) \'Share wrong\' format sum(P)/count(A) \'0%\'",1),"No answers yet")'],
    ['P', 'Wrong ideas children agreed with',
     '=IFERROR(QUERY(Lessons!A:I,"select F, H, count(A)"&$D$3&" and G=\'Agreed with a wrong idea\' group by F, H order by count(A) desc label F \'Lesson\', H \'Wrong idea\', count(A) \'Times agreed\'",1),"None yet")'],
    ['T', 'Mock tests, child by child',
     '=IFERROR(QUERY(\'Mock results\'!A:S,"select C, count(F), avg(G), max(G), avg(L)"&$D$3&" group by C order by avg(G) desc label C \'Child\', count(F) \'Mocks\', avg(G) \'Average score\', max(G) \'Best score\', avg(L) \'Average accuracy %\' format avg(G) \'0\', avg(L) \'0\'",1),"No mock tests yet")']
  ];
  blocks.forEach(function (b) {
    sh.getRange(b[0] + '6').setValue(b[1]).setFontWeight('bold').setFontSize(12).setFontColor('#D6336C');
    sh.getRange(b[0] + '7').setFormula(b[2]);
  });
  sh.setFrozenRows(5);
  [1, 5, 10, 16, 20].forEach(function (c) { sh.setColumnWidth(c, 230); });
  [17].forEach(function (c) { sh.setColumnWidth(c, 280); });
}

function childView_(ss) {
  var sh = ss.getSheetByName('Child detail') || ss.insertSheet('Child detail');
  sh.clear();
  sh.getRange('A1').setValue('Deep Maths · One child').setFontSize(18).setFontWeight('bold');
  sh.getRange('A2').setValue('Choose a child. Newest first.').setFontColor('#666666');
  sh.getRange('A3').setValue('Child').setFontWeight('bold');
  listFrom_(sh.getRange('B3'), ss.getSheetByName('Lessons').getRange('C2:C'));
  sh.getRange('B3').setBackground('#FFF8E1');
  var who = '"&$B$3&"';
  var parts = [
    ['A', 'Mock tests', '=IF($B$3="","Choose a child above",IFERROR(QUERY(\'Mock results\'!A:S,"select A, E, F, G, I, J, K, L, M, O, P, Q, R, S where C=""' + who + '"" order by A desc",1),"No mock tests yet"))'],
    ['A', 'Lessons', '=IF($B$3="","",IFERROR(QUERY(Lessons!A:I,"select A, F, G, H, I where C=""' + who + '"" order by A desc",1),"No lesson results yet"))'],
    ['A', 'Answers', '=IF($B$3="","",IFERROR(QUERY(Answers!A:P,"select A, F, G, H, I, J, K, L, M, N where C=""' + who + '"" order by A desc",1),"No answers yet"))']
  ];
  // three tables side by side so they never overlap
  var cols = ['A', 'P', 'V'];
  parts.forEach(function (p, i) {
    sh.getRange(cols[i] + '5').setValue(p[1]).setFontWeight('bold').setFontSize(12).setFontColor('#D6336C');
    sh.getRange(cols[i] + '6').setFormula(p[2]);
  });
  sh.setFrozenRows(4);
}

function listFrom_(cell, range) {
  cell.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInRange(range, true).setAllowInvalid(true).build());
}
