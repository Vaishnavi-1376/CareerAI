const axios = require('axios');

const BASE = 'http://localhost:5000/api';

(async () => {
  try {
    const email = 'tester+copilot@example.com';
    const password = 'Password123';

    // register (ignore if exists)
    try {
      const r = await axios.post(`${BASE}/auth/register`, { name: 'Tester', email, password });
      console.log('register:', r.data);
    } catch (err) {
      if (err.response) console.log('register error:', err.response.data);
      else console.log('register error:', err.message);
    }

    // login
    const login = await axios.post(`${BASE}/auth/login`, { email, password });
    const token = login.data.token;
    console.log('login success, token length:', token ? token.length : 0);

    // post profile
    const sampleProfile = {
      name: 'Tester',
      avatarUrl: '',
      branch: 'CSE',
      gradYear: '2026',
      careerGoal: 'Software Engineer',
      cgpa: '8.6',
      tenth: '92',
      twelfth: '94',
      backlogs: '0',
      skills: ['JavaScript', 'React', 'Node.js'],
      certifications: [{ title: 'React Nanodegree', issuer: 'Udacity' }],
      projects: [{ title: 'Portfolio', domain: 'Web', stack: 'React,Node', desc: 'Personal portfolio site' }],
      experience: ['Intern at ExampleCorp'],
      codingProfiles: { github: 'https://github.com/tester' }
    };

    const saved = await axios.post(`${BASE}/profile`, sampleProfile, { headers: { Authorization: 'Bearer ' + token } });
    console.log('save profile response id:', saved.data._id || saved.data);

    // fetch profile
    const fetched = await axios.get(`${BASE}/profile`, { headers: { Authorization: 'Bearer ' + token } });
    console.log('fetched profile:', JSON.stringify(fetched.data, null, 2));

  } catch (err) {
    console.error('flow error:', err.response ? err.response.data : err.message);
    process.exit(1);
  }
})();
