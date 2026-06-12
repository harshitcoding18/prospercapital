const { google } = require('googleapis');

exports.handler = async (event) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: corsHeaders, body: '' };
  }

  const authHeader = event.headers.authorization || event.headers.Authorization;
  console.log('Received auth header:', authHeader);
  if (!authHeader || authHeader !== 'Bearer authenticated') {
    return {
      statusCode: 401,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Unauthorized', received: authHeader }),
    };
  }

  try {
    let serviceAccount = (process.env.GOOGLE_SERVICE_ACCOUNT || '').trim();
    if (!serviceAccount) {
      throw new Error('GOOGLE_SERVICE_ACCOUNT not configured');
    }
    if ((serviceAccount.startsWith("'") && serviceAccount.endsWith("'")) || (serviceAccount.startsWith('"') && serviceAccount.endsWith('"')))
      serviceAccount = serviceAccount.slice(1, -1);

    const credentials = JSON.parse(serviceAccount);
    const spreadsheetId = '1o9NafuMH0xA1NacT9PxFMTwBzYKLcTz9KJ7bFgnIOyI';

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: 'A:Z',
    });

    const rows = res.data.values || [];
    if (rows.length === 0) {
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: JSON.stringify({ headers: [], data: [], total: 0 }),
      };
    }

    const headers = rows[0];
    const data = rows.slice(1).map((row, i) => {
      const obj = { _rowIndex: i + 2 };
      headers.forEach((h, j) => { obj[h] = row[j] || ''; });
      return obj;
    });

    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify({ headers, data, total: data.length }),
    };
  } catch (err) {
    console.error('Sheets API error:', err);
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: err.message }),
    };
  }
};