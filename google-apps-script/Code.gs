/**
 * DMF NETWORK - Google Sheets database gateway.
 *
 * Configure Script Properties before deploying:
 * SHEET_ID = Google Spreadsheet ID
 * API_KEY  = long random secret
 */
const TABLES = {
  users: ['id','username','email','phone','password_hash','role','status','created_at','updated_at'],
  sessions: ['id','user_id','token_hash','expires_at','created_at'],
  wallets: ['id','user_id','vnd_balance','dmf_balance','admf_balance','vdmf_balance','updated_at'],
  deposits: ['id','user_id','amount_vnd','reference_code','receipt_url','note','status','reviewed_by','created_at','updated_at'],
  dmf_orders: ['id','user_id','campaign_id','quantity','amount_vnd','status','idempotency_key','created_at'],
  transactions: ['id','user_id','type','amount','currency','reference_id','idempotency_key','status','payload','created_at','updated_at'],
  rewards: ['id','name','category','description','image_url','cost_admf','stock','status','updated_at'],
  redemptions: ['id','user_id','reward_id','admf_cost','status','created_at','updated_at'],
  tasks: ['id','title','reward','reward_unit','needs_approval','description','status','created_at','updated_at'],
  task_claims: ['id','user_id','task_id','reward','reward_unit','status','created_at','updated_at'],
  notifications: ['id','title','body','audience','status','created_at','updated_at'],
  events: ['id','name','description','reward','starts_at','ends_at','status','image_url','updated_at'],
  staking: ['id','user_id','amount_admf','lock_days','daily_rate','started_at','last_settled_at','ends_at','status'],
  referrals: ['id','type','referrer_id','referred_user_id','code','reward_vdmf','status','created_at','updated_at'],
  fund: ['id','balance_vnd','supported_users','reports_json','note','updated_at'],
  content: ['id','section','title','body','image_url','video_url','url','status','updated_at'],
  documents: ['id','title','description','image_url','url','status','updated_at'],
  system_config: ['id','redemption_enabled','conversion_enabled','vdmf_per_admf','bank_bin','bank_name','account_number','account_name','qr_url','transfer_prefix','updated_at'],
  audit_logs: ['id','actor_id','action','entity','entity_id','payload','created_at']
};

function config_(name) {
  const value = PropertiesService.getScriptProperties().getProperty(name);
  if (!value) throw new Error('Missing Script Property: ' + name);
  return value;
}

function spreadsheet_() { return SpreadsheetApp.openById(config_('SHEET_ID')); }

function sheet_(table) {
  if (!TABLES[table]) throw new Error('Invalid table: ' + table);
  const ss = spreadsheet_();
  let sheet = ss.getSheetByName(table);
  if (!sheet) sheet = ss.insertSheet(table);
  const headers = TABLES[table];
  const current = sheet.getLastColumn() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String) : [];
  if (current.join('|') !== headers.join('|')) {
    const oldValues = sheet.getLastRow() < 2 || current.length === 0 ? [] : sheet.getRange(2, 1, sheet.getLastRow() - 1, current.length).getValues();
    const migratedValues = oldValues.map(row => headers.map(key => { const oldIndex = current.indexOf(key); return oldIndex >= 0 ? row[oldIndex] : ''; }));
    sheet.clearContents();
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    if (migratedValues.length) sheet.getRange(2, 1, migratedValues.length, headers.length).setValues(migratedValues);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function iso_(value) { return value instanceof Date ? value.toISOString() : value; }

function read_(table, id) {
  const sheet = sheet_(table);
  const headers = TABLES[table];
  const values = sheet.getLastRow() < 2 ? [] : sheet.getRange(2, 1, sheet.getLastRow() - 1, headers.length).getValues();
  return values.map(row => headers.reduce((record, key, index) => { record[key] = iso_(row[index]); return record; }, {}))
    .filter(record => !id || String(record.id) === String(id));
}

function append_(table, data) {
  const sheet = sheet_(table);
  const headers = TABLES[table];
  const now = new Date().toISOString();
  sheet.appendRow(headers.map(key => data[key] !== undefined ? data[key] : ((key === 'created_at' || key === 'updated_at') ? now : '')));
  return data;
}

function update_(table, id, patch) {
  const sheet = sheet_(table);
  const headers = TABLES[table];
  const values = sheet.getLastRow() < 2 ? [] : sheet.getRange(2, 1, sheet.getLastRow() - 1, headers.length).getValues();
  const idIndex = headers.indexOf('id');
  const rowIndex = values.findIndex(row => String(row[idIndex]) === String(id));
  if (rowIndex < 0) throw new Error('Record not found');
  const row = values[rowIndex];
  headers.forEach((key, index) => { if (patch[key] !== undefined && key !== 'id') row[index] = patch[key]; });
  if (headers.includes('updated_at')) row[headers.indexOf('updated_at')] = new Date().toISOString();
  sheet.getRange(rowIndex + 2, 1, 1, headers.length).setValues([row]);
  return patch;
}

function delete_(table, id) { return update_(table, id, { status: 'ARCHIVED' }); }

function response_(payload) { return ContentService.createTextOutput(JSON.stringify({ ok: true, ...payload })).setMimeType(ContentService.MimeType.JSON); }
function error_(message) { return ContentService.createTextOutput(JSON.stringify({ ok: false, error: message })).setMimeType(ContentService.MimeType.JSON); }

function authorized_(body) { return body && body.apiKey === config_('API_KEY'); }

function setupDatabase() { Object.keys(TABLES).forEach(table => sheet_(table)); return 'DMF NETWORK Sheet schema ready'; }

function doGet() { return response_({ service: 'dmf-network-sheets', status: 'ok', timestamp: new Date().toISOString() }); }

function doPost(event) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    const body = JSON.parse((event.postData && event.postData.contents) || '{}');
    if (!authorized_(body)) return error_('Unauthorized');
    if (body.action === 'read') return response_({ data: read_(body.table, body.id) });
    if (body.action === 'append') return response_({ data: append_(body.table, body.data || {}) });
    if (body.action === 'update') return response_({ data: update_(body.table, body.id, body.data || {}) });
    if (body.action === 'delete') return response_({ data: delete_(body.table, body.id) });
    if (body.action === 'setup') return response_({ message: setupDatabase() });
    return error_('Unsupported action');
  } catch (error) { return error_(error.message || 'Internal error'); }
  finally { try { lock.releaseLock(); } catch (_) {} }
}
