/**
 * 10x founders — application intake → Google Sheet
 *
 * Setup:
 * 1. Create a sheet tab named "Applications"
 * 2. Row 1 headers should match the form questions (see form-fields.js), e.g.:
 *    Submitted at | Full name | Email | Phone / WhatsApp | ...
 *    (Technical keys like "name" or "email" also work.)
 * 3. Paste this file into Extensions → Apps Script
 * 4. Deploy → New deployment → Web app → Execute as Me → Anyone
 * 5. Copy the /exec URL into config.js
 */

const SHEET_NAME = 'Applications';
const NOTIFY_EMAIL = '';

// Maps JSON payload keys to accepted spreadsheet header labels
const FIELD_ALIASES = {
  submittedAt: ['Submitted at', 'submittedAt', 'Submitted At'],
  name: ['Full name', 'name', 'Name'],
  email: ['Email', 'email'],
  phone: ['Phone / WhatsApp', 'phone', 'Phone', 'WhatsApp'],
  startup: ['Startup / company', 'startup', 'Startup', 'Company'],
  industry: ['Industry', 'industry'],
  social: ['LinkedIn / Instagram', 'social', 'LinkedIn', 'Instagram'],
  stage: ['Current stage', 'stage', 'Stage'],
  referral: ['Referral name or code', 'referral', 'Referral'],
  why: ['Why should you be in the room?', 'why', 'Why']
};

function getSheet_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (!sheet) {
    throw new Error('Missing sheet tab: ' + SHEET_NAME);
  }
  return sheet;
}

function parsePayload_(e) {
  if (!e || !e.postData || !e.postData.contents) {
    throw new Error('Empty request body');
  }
  return JSON.parse(e.postData.contents);
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function keyForHeader_(header) {
  const normalized = String(header || '').trim();
  if (!normalized) return null;

  for (const [key, aliases] of Object.entries(FIELD_ALIASES)) {
    if (aliases.some((alias) => alias.toLowerCase() === normalized.toLowerCase())) {
      return key;
    }
  }

  return normalized;
}

function valueForKey_(data, key) {
  if (key === 'submittedAt') {
    return data.submittedAt || new Date().toISOString();
  }
  return data[key] || '';
}

function appendApplication_(data) {
  const sheet = getSheet_();
  const lastColumn = sheet.getLastColumn();

  if (lastColumn < 1) {
    throw new Error('Add column headers in row 1 before accepting applications');
  }

  const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  const row = headers.map((header) => {
    const key = keyForHeader_(header);
    return valueForKey_(data, key);
  });

  sheet.appendRow(row);
}

function notify_(data) {
  if (!NOTIFY_EMAIL) return;

  const subject = '10x founders — new application: ' + (data.name || 'Unknown');
  const body = [
    'New application received.',
    '',
    'Full name: ' + (data.name || ''),
    'Email: ' + (data.email || ''),
    'Phone / WhatsApp: ' + (data.phone || ''),
    'Startup / company: ' + (data.startup || ''),
    'Industry: ' + (data.industry || ''),
    'LinkedIn / Instagram: ' + (data.social || ''),
    'Current stage: ' + (data.stage || ''),
    'Referral name or code: ' + (data.referral || ''),
    '',
    'Why should you be in the room?:',
    data.why || ''
  ].join('\n');

  MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
}

function doPost(e) {
  try {
    const data = parsePayload_(e);
    appendApplication_(data);
    notify_(data);
    return jsonResponse_({ ok: true });
  } catch (error) {
    return jsonResponse_({ ok: false, error: String(error) });
  }
}

function doGet() {
  return jsonResponse_({ ok: true, service: '10x-founders-applications' });
}
