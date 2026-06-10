const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');

const BASE = 'http://localhost:5000/api';
(async () => {
  try {
    const email = 'tester+copilot@example.com';
    const password = 'Password123';

    const login = await axios.post(`${BASE}/auth/login`, { email, password });
    const token = login.data.token;
    console.log('token:', token ? token.substring(0,10)+'...' : null);

    const form = new FormData();
    form.append('resume', fs.createReadStream('sample_resume.txt'));
    form.append('role', 'Software Engineer');

    const upload = await axios.post(`${BASE}/resume/upload`, form, { headers: { Authorization: 'Bearer ' + token, ...form.getHeaders() } });
    console.log('upload response:', upload.data);

    const analysis = await axios.get(`${BASE}/resume/analysis`, { headers: { Authorization: 'Bearer ' + token } });
    console.log('saved analysis:', analysis.data);
  } catch (err) {
    console.error('resume upload error:', err.response ? err.response.data : err.message);
  }
})();
