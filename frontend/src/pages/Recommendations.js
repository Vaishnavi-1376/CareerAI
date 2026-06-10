import React, { useState } from 'react';
import { motion } from 'framer-motion';
import API from '../services/api';

const PURPLE = '#632355';

function CircularScore({ percent, size = 90, stroke = 10 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  return (
    <svg width={size} height={size}>
      <defs>
        <linearGradient id="recGrad" x1="0%" x2="100%">
          <stop offset="0%" stopColor="#7A2B68" />
          <stop offset="100%" stopColor="#632355" />
        </linearGradient>
      </defs>
      <g transform={`translate(${size / 2}, ${size / 2})`}>
        <circle r={radius} fill="transparent" stroke="#ffffff22" strokeWidth={stroke} />
        <circle r={radius} fill="transparent" stroke="url(#recGrad)" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} transform={`rotate(-90)`} />
        <text x="0" y="6" textAnchor="middle" fontSize="16" fill="#fff" fontWeight="700">{Math.round(percent)}%</text>
      </g>
    </svg>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-lg p-3">
      <div className="text-xs text-gray-300">{label}</div>
      <div className="text-lg font-bold text-white">{value}</div>
    </div>
  );
}

function RoleCard({ role }) {
  return (
    <div className="p-4 bg-white/5 rounded-lg border border-white/8">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-300">{role.name}</div>
          <div className="text-lg font-semibold text-white">{role.title}</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-300">Match</div>
          <div className="font-bold text-white">{role.match}%</div>
        </div>
      </div>
    </div>
  );
}

function CompanyCard({ c }) {
  return (
    <div className="p-3 bg-white/4 rounded-lg border border-white/8 flex items-center justify-between">
      <div>
        <div className="text-sm font-semibold text-white">{c.name}</div>
        <div className="text-xs text-gray-300">{c.note || 'Recommended'}</div>
      </div>
      <div className="text-right font-bold text-white">{c.match}%</div>
    </div>
  );
}

export default function Recommendations() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const res = await API.post('/recommend', {});
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert('Recommendations failed: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  const sample = {
    profileMatch: 72,
    readiness: 68,
    roles: [
      {name:'Software Engineer', title:'Software Engineer', match:85},
      {name:'Full Stack Developer', title:'Full Stack Dev', match:82},
      {name:'AI/ML Engineer', title:'AI/ML Engineer', match:76},
      {name:'Data Analyst', title:'Data Analyst', match:71}
    ],
    companies: [
      {name:'TCS', match:95}, {name:'Infosys', match:92}, {name:'Accenture', match:88}, {name:'Cognizant', match:84}, {name:'Amazon', match:65}
    ],
    aiInsights: [
      'Strong Java fundamentals and solid academics.',
      'Profile currently aligns with service-based companies.',
      'Learning React, SQL and System Design will open product roles.'
    ],
    certifications: ['AWS Cloud Practitioner','Microsoft Azure Fundamentals','Google Data Analytics','Cisco Networking Essentials','MongoDB Associate Developer'],
    roadmap: [
      {month:'Month 1',item:'DSA'},
      {month:'Month 2',item:'SQL + DBMS'},
      {month:'Month 3',item:'ReactJS'},
      {month:'Month 4',item:'NodeJS + Express'},
      {month:'Month 5',item:'Full Stack Project'},
      {month:'Month 6',item:'Interview Preparation'}
    ],
    priorities: {high:['React','SQL','DSA'], medium:['Docker','System Design','Git'], low:['Cloud Fundamentals']},
    jobMarket: ['React','Python','Cloud Computing','AI/ML','System Design'],
    afterReadiness:85
  };

  const data = result || sample;

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-[#1e0712] via-[#2a0f28] to-[#0f0610]">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} className="backdrop-blur-md bg-white/6 border border-white/8 rounded-2xl p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-white">AI Career Recommendations</h1>
              <p className="text-gray-300 mt-1">Receive personalized company recommendations, career paths, certifications and learning roadmaps based on your profile.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-xs text-gray-300">Profile Match</div>
                <div className="text-lg font-bold text-white">{data.profileMatch}%</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-300">Career Readiness</div>
                <div className="text-lg font-bold text-white">{data.readiness}%</div>
              </div>
              <button onClick={fetchRecommendations} disabled={loading} style={{background: PURPLE}} className="px-4 py-2 rounded-md font-semibold text-white">{loading ? 'Analyzing...' : 'Get Recommendations'}</button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4 space-y-4">
            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
              <h3 className="text-white font-semibold">Best Match Career Roles</h3>
              <div className="mt-3 space-y-3">
                {data.roles.map((r,i)=>(<RoleCard key={i} role={r} />))}
              </div>
            </div>

            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
              <h3 className="text-white font-semibold">Recommended Certifications</h3>
              <div className="mt-3 space-y-2">
                {data.certifications.map((c,i)=>(<div key={i} className="p-2 bg-white/4 rounded text-sm text-white">{c}</div>))}
              </div>
            </div>

            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
              <h3 className="text-white font-semibold">Job Market Insights</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.jobMarket.map((j,i)=>(<span key={i} className="bg-[#7A2B68]/20 text-[#eae6f0] px-3 py-1 rounded-full text-sm">{j}</span>))}
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 space-y-4">
            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
              <h3 className="text-white font-semibold">Recommended Companies</h3>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                {data.companies.map((c,i)=>(<CompanyCard key={i} c={c} />))}
              </div>
            </div>

            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
              <h3 className="text-white font-semibold">AI Insights</h3>
              <div className="mt-2 text-sm text-gray-200">
                {data.aiInsights.map((a,i)=>(<p key={i} className="mb-1">• {a}</p>))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                <h3 className="text-white font-semibold">Personalized Learning Roadmap</h3>
                <div className="mt-3 space-y-2">
                  {data.roadmap.map((r,i)=>(
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-24 text-sm font-semibold text-gray-200">{r.month}</div>
                      <div className="text-sm text-gray-200">{r.item}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                <h3 className="text-white font-semibold">Skill Improvement Priorities</h3>
                <div className="mt-3">
                  <div className="text-sm text-gray-300">High Priority</div>
                  <div className="mt-2 flex flex-wrap gap-2">{(data.priorities.high||[]).map((s,i)=>(<span key={i} className="bg-red-600/20 text-white px-3 py-1 rounded-full text-sm">{s}</span>))}</div>
                  <div className="text-sm text-gray-300 mt-3">Medium Priority</div>
                  <div className="mt-2 flex flex-wrap gap-2">{(data.priorities.medium||[]).map((s,i)=>(<span key={i} className="bg-yellow-600/20 text-white px-3 py-1 rounded-full text-sm">{s}</span>))}</div>
                  <div className="text-sm text-gray-300 mt-3">Low Priority</div>
                  <div className="mt-2 flex flex-wrap gap-2">{(data.priorities.low||[]).map((s,i)=>(<span key={i} className="bg-green-600/20 text-white px-3 py-1 rounded-full text-sm">{s}</span>))}</div>
                </div>
              </div>
            </div>

            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
              <h3 className="text-white font-semibold">Career Growth Prediction</h3>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div>
                  <div className="text-sm text-gray-300">Current Readiness</div>
                  <div className="text-lg font-bold text-white">{data.readiness}%</div>
                </div>
                <div>
                  <div className="text-sm text-gray-300">After Recommendations</div>
                  <div className="text-lg font-bold text-white">{data.afterReadiness}%</div>
                </div>
                <div>
                  <div className="text-sm text-gray-300">Improvement</div>
                  <div className="text-lg font-bold text-white">+{(data.afterReadiness - data.readiness) || 0}%</div>
                </div>
              </div>
            </div>

            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
              <h3 className="text-white font-semibold">Final AI Advice</h3>
              <div className="mt-2 text-sm text-gray-200">
                <p>Continue strengthening core programming and problem-solving skills. Complete one full-stack project. Learn React and SQL. Practice coding interviews regularly. Expected placement readiness can increase significantly within 4–6 months.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
