// Bind this script to a private Google Sheet. Deploy as a web app, execute as me, access Anyone.
const SHEET_NAME = 'RSVP';
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('SHEET_ID', ss.getId());
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (!sheet.getLastRow()) sheet.appendRow(['Received at','Name','Attendance','Guests','Events','Message']);
}
function doPost(e) {
  const reply = obj => ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (typeof d.name !== 'string' || !d.name.trim() || d.name.length > 100 || !['Yes','No'].includes(d.attendance) || !Number.isInteger(d.guests) || (d.attendance === 'Yes' ? d.guests < 1 || d.guests > 6 : d.guests !== 0) || !Array.isArray(d.events) || d.events.length > 10 || d.events.some(x => typeof x !== 'string' || x.length > 100) || typeof d.message !== 'string' || d.message.length > 500) return reply({ok:false});
    const safe = v => /^[\s]*[=+\-@]/.test(v) ? "'"+v : v;
    lock.waitLock(10000);
    const sheet = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID')).getSheetByName(SHEET_NAME);
    sheet.appendRow([new Date(),safe(d.name.trim()),d.attendance,d.guests,safe(d.events.join(', ')),safe(d.message)]);
    SpreadsheetApp.flush();
    return reply({ok:true});
  } catch(err) { return reply({ok:false}); }
  finally { if (lock.hasLock()) lock.releaseLock(); }
}
