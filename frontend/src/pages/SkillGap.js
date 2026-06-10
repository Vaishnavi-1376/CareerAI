import React, { useState } from 'react';
import { motion } from 'framer-motion';
import API from '../services/api';

const PURPLE = '#632355';

function CircularScore({ percent, size = 100, stroke = 10 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  return (
    <svg width={size} height={size}>
      <defs>
        <linearGradient id="sgGrad" x1="0%" x2="100%">
          <stop offset="0%" stopColor="#7A2B68" />
          <stop offset="100%" stopColor="#632355" />
        </linearGradient>
      </defs>
      <g transform={`translate(${size / 2}, ${size / 2})`}>
        <circle r={radius} fill="transparent" stroke="#ffffff22" strokeWidth={stroke} />
        <circle r={radius} fill="transparent" stroke="url(#sgGrad)" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} transform={`rotate(-90)`} />
        <text x="0" y="6" textAnchor="middle" fontSize="18" fill="#fff" fontWeight="700">{Math.round(percent)}%</text>
      </g>
    </svg>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-lg p-4">
      <div className="text-xs text-gray-300">{label}</div>
      <div className="text-lg font-bold text-white">{value}</div>
    </div>
  );
}

function SkillChip({ skill }) {
  return <span className="inline-block bg-[#7A2B68]/20 text-[#eae6f0] px-3 py-1 rounded-full text-sm mr-2 mb-2">{skill}</span>;
}

export default function SkillGap() {
  const roles = ['Software Engineer','Frontend Developer','Backend Developer','Full Stack Developer','AIML Engineer','Data Analyst'];
  const [role, setRole] = useState('Software Engineer');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);
    try {
      const res = await API.post('/skill-gap', { role });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert('Skill gap analysis failed: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  // fallback sample data for layout when no result yet
  const sample = {
    roleOverview: { avgSalary: '₹8.5 LPA', requiredSkillsCount: 7, demand: 'High', growth: '12% YoY' },
    currentSkills: ['Java','HTML','CSS'],
    requiredSkills: ['Java','SQL','React','DSA','System Design','Docker','Git'],
    missingSkills: ['SQL','React','DSA','System Design','Docker','Git'],
    skillMatch: 68,
    aiInsights: ['Strong foundation in Java.', 'Missing key web and backend skills such as SQL and React.', 'Focus on DSA and System Design for interviews.'],
    roadmap: [
      {month:'Month 1', tasks:['Learn DSA Basics']},
      {month:'Month 2', tasks:['Learn SQL']},
      {month:'Month 3', tasks:['Learn React']},
      {month:'Month 4', tasks:['Build Full Stack Project']},
      {month:'Month 5', tasks:['Practice Interview Questions']},
    ],
    courses: ['React Fundamentals','SQL for Developers','DSA Mastery','System Design Basics'],
    companiesCurrent: ['TCS','Infosys','Wipro'],
    companiesAfter: ['Accenture','Cognizant','Amazon','Microsoft'],
    afterScore: 85
  };

  const data = result || sample;
  const skillMatch = data.skillMatch || data.skillMatch === 0 ? data.skillMatch : 0;
  const missing = (data.missingSkills && data.missingSkills.length) ? data.missingSkills : data.requiredSkills?.filter(s=>!(data.currentSkills||[]).includes(s)) || [];

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-[#1e0b18] via-[#2a0f28] to-[#12060b]">
      <div className="max-w-7xl mx-auto">
        {/* HERO */}
        <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} className="backdrop-blur-md bg-white/6 border border-white/8 rounded-2xl p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-white">Skill Gap Analysis</h1>
              <p className="text-gray-300 mt-1">Compare your current skills with industry requirements and discover what you need to learn to achieve your target role.</p>
            </div>

            <div className="flex items-center gap-3">
              <select value={role} onChange={e=>setRole(e.target.value)} className="p-2 rounded-md bg-white/6 border border-white/8 text-white">
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <button onClick={analyze} disabled={loading} style={{background: PURPLE}} className="px-4 py-2 rounded-md font-semibold text-white">{loading ? 'Analyzing...' : 'Analyze'}</button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-12 gap-6">
          {/* Role Overview */}
          <motion.div initial={{opacity:0}} animate={{opacity:1}} className="col-span-12 lg:col-span-4">
            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-300">Role</div>
                  <div className="text-lg font-bold text-white">{role}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-300">Match</div>
                  <div className="font-bold text-white">{skillMatch}%</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <StatCard label="Average Salary" value={data.roleOverview?.avgSalary || '—'} />
                <StatCard label="Required Skills" value={data.roleOverview?.requiredSkillsCount || (data.requiredSkills?.length || '—')} />
                <StatCard label="Industry Demand" value={data.roleOverview?.demand || '—'} />
                <StatCard label="Career Growth" value={data.roleOverview?.growth || '—'} />
              </div>
            </div>

            <div className="mt-4 backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-300">Skill Match Score</div>
                  <div className="text-xs text-gray-400">How well your current skills align with the role</div>
                </div>
                <div>
                  <CircularScore percent={skillMatch} size={90} stroke={10} />
                </div>
              </div>
              <div className="mt-3">
                <div className="w-full bg-white/10 rounded h-3">
                  <div style={{width:`${skillMatch}%`, background:'linear-gradient(90deg,#7A2B68,#632355)'}} className="h-3 rounded" />
                </div>
                <div className="text-xs text-gray-300 mt-2">Status: <span className="font-semibold text-white">{skillMatch >=75 ? 'High Match' : skillMatch >=45 ? 'Medium Match' : 'Low Match'}</span></div>
              </div>
            </div>
          </motion.div>

          {/* Current vs Required + Missing + Insights */}
          <motion.div initial={{opacity:0}} animate={{opacity:1}} className="col-span-12 lg:col-span-8 space-y-4">
            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
              <h3 className="text-white font-semibold">Current vs Required Skills</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                <div>
                  <div className="text-sm text-gray-300">Current Skills</div>
                  <div className="mt-2">
                    {(data.currentSkills || []).map((s,i)=> <SkillChip key={i} skill={s} />)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-300">Required Skills</div>
                  <div className="mt-2">
                    {(data.requiredSkills || []).map((s,i)=> <SkillChip key={i} skill={s} />)}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                <h4 className="text-white font-semibold">Missing Skills</h4>
                <div className="mt-3 flex flex-wrap">
                  {missing.map((s,i)=> <SkillChip key={i} skill={s} />)}
                </div>
              </div>

              <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                <h4 className="text-white font-semibold">AI Insights</h4>
                <div className="mt-2 text-sm text-gray-200">
                  {(data.aiInsights || []).map((p,i)=>(<p key={i} className="mb-1">• {p}</p>))}
                </div>
              </div>
            </div>

            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
              <h4 className="text-white font-semibold">Learning Roadmap</h4>
              <div className="mt-3 space-y-3">
                {(data.roadmap || []).map((m,i)=> (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-28 text-sm font-semibold text-gray-200">{m.month}</div>
                    <div>
                      <ul className="list-disc pl-5 text-sm text-gray-200">
                        {m.tasks.map((t,j)=>(<li key={j}>{t}</li>))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                <h4 className="text-white font-semibold">Recommended Courses</h4>
                <div className="mt-3 grid grid-cols-1 gap-3">
                  {(data.courses || []).map((c,i)=> (
                    <div key={i} className="p-3 bg-white/4 rounded">
                      <div className="text-sm font-semibold text-white">{c}</div>
                      <div className="text-xs text-gray-300">Recommended course to close the skill gap</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                <h4 className="text-white font-semibold">Company Eligibility</h4>
                <div className="mt-3">
                  <div className="text-sm text-gray-300">Current Eligible Companies</div>
                  <div className="mt-2 space-y-2">
                    {(data.companiesCurrent || []).map((c,i)=>(<div key={i} className="p-2 bg-white/4 rounded text-sm text-white">{c}</div>))}
                  </div>

                  <div className="text-sm text-gray-300 mt-3">After Skill Improvement</div>
                  <div className="mt-2 space-y-2">
                    {(data.companiesAfter || []).map((c,i)=>(<div key={i} className="p-2 bg-white/4 rounded text-sm text-white">{c}</div>))}
                  </div>
                </div>
              </div>
            </div>

            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
              <h4 className="text-white font-semibold">Impact Prediction</h4>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div>
                  <div className="text-sm text-gray-300">Current Placement Readiness</div>
                  <div className="text-lg font-bold text-white">{skillMatch}%</div>
                </div>
                <div>
                  <div className="text-sm text-gray-300">After Completing Missing Skills</div>
                  <div className="text-lg font-bold text-white">{data.afterScore}%</div>
                </div>
                <div>
                  <div className="text-sm text-gray-300">Potential Improvement</div>
                  <div className="text-lg font-bold text-white">+{(data.afterScore - skillMatch) || 0}%</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
