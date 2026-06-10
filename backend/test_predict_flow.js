const axios = require('axios');

const BASE = 'http://localhost:5000/api';

(async () => {
  try {
    const email = 'tester+copilot@example.com';
    const password = 'Password123';

    const login = await axios.post(`${BASE}/auth/login`, { email, password });
    const token = login.data.token;
    console.log('token length:', token.length);

    const resp = await axios.post(`${BASE}/predict`, {}, { headers: { Authorization: 'Bearer ' + token } });
    console.log('predict response:', JSON.stringify(resp.data, null, 2));
  } catch (err) {
    console.error('predict flow error:', err.response ? err.response.data : err.message);
    process.exit(1);
  }
})();
