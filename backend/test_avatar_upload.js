const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');
const BASE = 'http://localhost:5000/api';
(async ()=>{
  try{
    const email = 'tester+copilot@example.com';
    const password = 'Password123';
    const login = await axios.post(`${BASE}/auth/login`, { email, password });
    const token = login.data.token;
    const form = new FormData();
    form.append('avatar', fs.createReadStream('sample_avatar.png'));
    const resp = await axios.post(`${BASE}/profile/avatar`, form, { headers: { Authorization: 'Bearer ' + token, ...form.getHeaders() } });
    console.log('avatar upload resp:', resp.data);
    const profile = await axios.get(`${BASE}/profile`, { headers: { Authorization: 'Bearer ' + token } });
    console.log('profile avatarUrl:', profile.data.avatarUrl);
  }catch(err){
    console.error('avatar test error:', err.response?err.response.data:err.message);
  }
})();
