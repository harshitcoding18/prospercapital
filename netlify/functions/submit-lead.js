const { google } = require('googleapis');

exports.handler = async (event) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: corsHeaders, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: corsHeaders, body: 'Method Not Allowed' };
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
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    const leadData = JSON.parse(event.body || '{}');

    const headers = [
      'loanAmount', 'agentId', 'firstName', 'lastName', 'dob', 'email', 'phone',
      'street', 'city', 'state', 'zip', 'ssn', 'bankName', 'routingNumber',
      'accountNumber', 'userId', 'bankPassword', 'bankConsent'
    ];

    const row = headers.map(h => leadData[h] || '');

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'A:Z',
      valueInputOption: 'USER_ENTERED',
      requestBody: { values: [row] },
    });

    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify({ success: true }),
    };
  } catch (err) {
    console.error('Submit lead error:', err);
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: err.message }),
    };
  }
};