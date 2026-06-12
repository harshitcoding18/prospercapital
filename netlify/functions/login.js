function stripQuotes(s) {
  if (!s) return '';
  s = s.trim();
  if ((s.startsWith("'") && s.endsWith("'")) || (s.startsWith('"') && s.endsWith('"'))) s = s.slice(1, -1);
  return s;
}

exports.handler = async (event) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: corsHeaders, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: corsHeaders, body: 'Method Not Allowed' };
  }

  try {
    const { username, email, password } = JSON.parse(event.body || '{}');
    const loginId = username || email;
    const adminUser = stripQuotes(process.env.ADMIN_USERNAME);
    const adminPass = stripQuotes(process.env.ADMIN_PASSWORD);

    if (loginId === adminUser && password === adminPass) {
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: JSON.stringify({ success: true, token: 'authenticated', name: 'Admin', email: loginId }),
      };
    }

    return {
      statusCode: 401,
      headers: corsHeaders,
      body: JSON.stringify({ success: false, message: 'Invalid credentials' }),
    };
  } catch (err) {
    console.error('Login error:', err);
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ success: false, message: 'Server error: ' + err.message }),
    };
  }
};