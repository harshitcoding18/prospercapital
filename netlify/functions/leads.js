const { google } = require('googleapis');

const SHEET_ID = '1o9NafuMH0xA1NacT9PxFMTwBzYKLcTz9KJ7bFgnIOyI';

function colToLetter(col) {
  let c = col + 1, s = '';
  while (c > 0) { c--; s = String.fromCharCode(65 + (c % 26)) + s; c = Math.floor(c / 26); }
  return s;
}

function getBody(event) {
  let raw = event.body || '{}';
  if (event.isBase64Encoded) raw = Buffer.from(raw, 'base64').toString('utf8');
  return JSON.parse(raw);
}

function parseAction(event) {
  const p = (event.path || '').replace(/\/+$/, '').split('/').filter(Boolean);
  const idx = p.indexOf('leads');
  if (idx === -1 || idx === p.length - 1) return {};
  const a = p[idx + 1];
  if (a === 'stats') return { stats: true };
  return { id: a, restore: idx + 2 < p.length && p[idx + 2] === 'restore' };
}

exports.handler = async (event) => {
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, PATCH, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS')
    return { statusCode: 200, headers: cors, body: '' };

  try {
    let sa = (process.env.GOOGLE_SERVICE_ACCOUNT || '').trim();
    if (!sa) throw new Error('GOOGLE_SERVICE_ACCOUNT not configured');
    if ((sa.startsWith("'") && sa.endsWith("'")) || (sa.startsWith('"') && sa.endsWith('"')))
      sa = sa.slice(1, -1);
    const credentials = JSON.parse(sa);

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    const sheets = google.sheets({ version: 'v4', auth });

    // ensure createdAt + deleted columns exist
    const hr = await sheets.spreadsheets.values.get({
      spreadsheetId: SHEET_ID, range: '1:1',
    });
    let sh = (hr.data.values && hr.data.values[0]) || [];
    let upd = false;
    for (const h of ['createdAt', 'deleted']) {
      if (!sh.includes(h)) { sh.push(h); upd = true; }
    }
    if (upd) {
      await sheets.spreadsheets.values.update({
        spreadsheetId: SHEET_ID, range: '1:1',
        valueInputOption: 'USER_ENTERED',
        requestBody: { values: [sh] },
      });
    }

    // --- POST /api/leads (public form) ---
    if (event.httpMethod === 'POST') {
      const body = getBody(event);
      const row = sh.map(h => {
        if (h === 'createdAt') return new Date().toISOString();
        if (h === 'deleted') return 'FALSE';
        if (h === 'loanAmount') return Number(body[h]) || 0;
        if (h === 'bankConsent') return body[h] ? 'TRUE' : 'FALSE';
        return body[h] || '';
      });
      await sheets.spreadsheets.values.append({
        spreadsheetId: SHEET_ID, range: 'A:Z',
        valueInputOption: 'USER_ENTERED',
        requestBody: { values: [row] },
      });
      return { statusCode: 200, headers: cors, body: JSON.stringify({ success: true }) };
    }

    // --- auth required ---
    const ah = event.headers.authorization || event.headers.Authorization || '';
    if (ah !== 'Bearer authenticated')
      return { statusCode: 401, headers: cors, body: JSON.stringify({ error: 'Unauthorized' }) };

    const { id, stats, restore } = parseAction(event);

    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: SHEET_ID, range: 'A:Z',
    });
    const rows = res.data.values || [];
    const col = rows.length > 0 ? rows[0] : [];

    // --- GET /api/leads/stats ---
    if (event.httpMethod === 'GET' && stats) {
      const ms = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString();
      let total = 0, tm = 0, act = 0, del = 0;
      const di = col.indexOf('deleted'), ci = col.indexOf('createdAt');
      for (let i = 1; i < rows.length; i++) {
        const r = rows[i]; total++;
        if ((r[di] || '') === 'TRUE') del++; else act++;
        if (ci >= 0 && r[ci] && r[ci] >= ms) tm++;
      }
      return { statusCode: 200, headers: cors, body: JSON.stringify({ total, thisMonth: tm, active: act, deleted: del }) };
    }

    // --- GET /api/leads ---
    if (event.httpMethod === 'GET') {
      const q = event.queryStringParameters || {};
      const page = Math.max(parseInt(q.page) || 1, 1);
      const limit = parseInt(q.limit) || 15;
      const search = (q.search || '').toLowerCase();
      const delF = (q.deleted || '').toLowerCase();
      let data = [];
      for (let i = 1; i < rows.length; i++) {
        const obj = { _id: String(i + 1) };
        col.forEach((h, j) => { obj[h] = (rows[i][j] || '').toString(); });
        data.push(obj);
      }
      if (delF === 'true') data = data.filter(d => d.deleted === 'TRUE');
      else if (delF === 'false' || delF === 'active') data = data.filter(d => d.deleted !== 'TRUE');
      if (search) data = data.filter(d => Object.entries(d).some(([k, v]) => k !== '_id' && v.toLowerCase().includes(search)));
      const sb = q.sortBy || 'createdAt';
      const sd = q.sortDir === 'asc' ? 1 : -1;
      data.sort((a, b) => {
        let av = a[sb] || '', bv = b[sb] || '';
        if (sb === 'loanAmount') { av = Number(av); bv = Number(bv); }
        if (sb === 'createdAt') { av = av || '0'; bv = bv || '0'; }
        return av < bv ? -1 * sd : av > bv ? 1 * sd : 0;
      });
      const total = data.length;
      return {
        statusCode: 200, headers: cors,
        body: JSON.stringify({
          leads: data.slice((page - 1) * limit, page * limit),
          total,
          pages: Math.ceil(total / limit) || 1,
        }),
      };
    }

    // --- DELETE /api/leads/:id ---
    if (event.httpMethod === 'DELETE' && id) {
      const rn = parseInt(id, 10);
      if (!rn || rn < 2) throw new Error('Invalid ID');
      const ci = col.indexOf('deleted');
      if (ci === -1) throw new Error('Deleted column not found');
      await sheets.spreadsheets.values.update({
        spreadsheetId: SHEET_ID,
        range: `${colToLetter(ci)}${rn}`,
        valueInputOption: 'USER_ENTERED',
        requestBody: { values: [['TRUE']] },
      });
      return { statusCode: 200, headers: cors, body: JSON.stringify({ success: true }) };
    }

    // --- PATCH /api/leads/:id/restore ---
    if (event.httpMethod === 'PATCH' && id && restore) {
      const rn = parseInt(id, 10);
      if (!rn || rn < 2) throw new Error('Invalid ID');
      const ci = col.indexOf('deleted');
      if (ci === -1) throw new Error('Deleted column not found');
      await sheets.spreadsheets.values.update({
        spreadsheetId: SHEET_ID,
        range: `${colToLetter(ci)}${rn}`,
        valueInputOption: 'USER_ENTERED',
        requestBody: { values: [['FALSE']] },
      });
      return { statusCode: 200, headers: cors, body: JSON.stringify({ success: true }) };
    }

    return { statusCode: 405, headers: cors, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  } catch (err) {
    console.error('leads error:', err);
    return {
      statusCode: 500, headers: cors,
      body: JSON.stringify({ error: err.message, stack: err.stack }),
    };
  }
};
