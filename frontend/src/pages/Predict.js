import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import API from '../services/api';

const PURPLE = '#632355';

function CircularScore({ percent, size = 140, stroke = 12 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <svg width={size} height={size} className="block">
      <defs>
        <linearGradient id="grad" x1="0%" x2="100%">
          <stop offset="0%" stopColor="#7A2B68" />
          <stop offset="100%" stopColor="#632355" />
        </linearGradient>
      </defs>
      <g transform={`translate(${size / 2}, ${size / 2})`}>
        <circle r={radius} fill="transparent" stroke="#ffffff22" strokeWidth={stroke} />
        <circle
          r={radius}
          fill="transparent"
          stroke="url(#grad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90)`}
        />
        <text x="0" y="6" textAnchor="middle" fontSize="20" fill="#fff" fontWeight="700">
          {Math.round(percent)}%
        </text>
      </g>
    </svg>
  );
}

function ReportRow({ title, value, className = '' }) {
  return (
    <div className={`flex justify-between items-start py-2 ${className}`}>
      <div className="text-sm text-gray-200">{title}</div>
      <div className="font-semibold text-white">{value}</div>
    </div>
  );
}

function Predict() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const runPrediction = async () => {
    setLoading(true);
    try {
      const res = await API.post('/predict');
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert('Prediction failed: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // don't auto-run unless desired; keep user in control
  }, []);

  // helper calculations with safe fallbacks
  const placementProb = result?.placementProbability ?? result?.probability ?? 0;
  const readiness = Math.min(100, Math.round(placementProb));
  const readinessLabel = readiness >= 75 ? 'High' : readiness >= 45 ? 'Medium' : 'Low';

  const skillMatch = result?.skillMatchScore ?? result?.skillsMatch ?? Math.round((result?.skillsCount || 0) * 5) % 100;

  const factors = {
    cgpa: (result?.contributions?.cgpa ?? result?.cgpa_contribution ?? Math.round((result?.cgpa || 0) * 10)) || 0,
    skills: (result?.contributions?.skills ?? result?.skills_contribution ?? Math.round((result?.skillsCount || 0) * 4)) || 0,
    projects: result?.contributions?.projects ?? result?.projects_contribution ?? (result?.projects?.length || 0) * 5,
    internships: result?.contributions?.internships ?? result?.internships_contribution ?? (result?.internships?.length || 0) * 6,
    certifications: result?.contributions?.certifications ?? result?.certifications_contribution ?? (result?.certifications?.length || 0) * 3,
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-[#2b1024] via-[#3b1236] to-[#1b0714]">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-3xl font-extrabold text-white">Placement Assessment Report</h1>
          <p className="text-gray-300 mt-1">A detailed AI-generated placement readiness report and recommendations.</p>
        </motion.div>

        <div className="grid grid-cols-12 gap-6">
          <motion.div layout className="col-span-12 lg:col-span-4 backdrop-blur-md bg-white/6 border border-white/10 rounded-2xl p-6">
            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-br from-[#7A2B68] to-[#632355] p-4 rounded-xl shadow-lg">
                <CircularScore percent={readiness} />
              </div>
              <div className="mt-4 text-center">
                <div className="text-sm text-gray-200">Placement Readiness Score</div>
                <div className="text-2xl font-bold text-white">{readinessLabel}</div>
                <div className="text-xs text-gray-300">Score based on model & profile factors</div>
              </div>
            </div>

            <div className="mt-6">
              <div className="text-sm text-gray-300 mb-2">Quick Stats</div>
              <div className="space-y-2">
                <ReportRow title="Overall Probability" value={`${readiness}%`} />
                <ReportRow title="Skill Match" value={`${skillMatch}%`} />
                <ReportRow title="Top Status" value={readinessLabel} />
              </div>
            </div>
          </motion.div>

          <motion.div layout className="col-span-12 lg:col-span-8 backdrop-blur-md bg-white/4 border border-white/10 rounded-2xl p-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg font-semibold text-white">AI Analysis Summary</h2>
                <p className="text-sm text-gray-300">Concise strengths, weaknesses and key observations from the model.</p>
              </div>
              <div>
                <button onClick={runPrediction} disabled={loading} className="px-4 py-2 rounded-md font-semibold text-white" style={{background: PURPLE}}>
                  {loading ? 'Analyzing...' : 'Run Analysis'}
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="col-span-1 backdrop-blur-sm bg-white/6 border border-white/8 rounded-lg p-4">
                <div className="text-sm text-gray-300 font-medium">Strengths</div>
                <ul className="mt-2 text-sm text-gray-100 list-disc pl-5">
                  {(result?.analysis?.strengths || result?.strengths || ['Strong CGPA', 'Relevant internships']).map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="col-span-1 backdrop-blur-sm bg-white/6 border border-white/8 rounded-lg p-4">
                <div className="text-sm text-gray-300 font-medium">Weaknesses</div>
                <ul className="mt-2 text-sm text-red-200 list-disc pl-5">
                  {(result?.analysis?.weaknesses || result?.weaknesses || ['Missing key skills', 'Limited projects']).map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>

              <div className="col-span-1 backdrop-blur-sm bg-white/6 border border-white/8 rounded-lg p-4">
                <div className="text-sm text-gray-300 font-medium">Key Observations</div>
                <div className="mt-2 text-sm text-gray-100">
                  {(result?.analysis?.observations && result.analysis.observations.length) ? result.analysis.observations.join(' ') : (result?.observations || 'The model recommends strengthening practical skills and adding 2-3 domain projects to increase match with target companies.')}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm text-gray-300 font-medium">Prediction Factors</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                <div className="p-3 backdrop-blur-sm bg-white/5 border border-white/6 rounded">
                  <div className="text-xs text-gray-300">CGPA Contribution</div>
                  <div className="font-semibold text-white text-lg">{factors.cgpa}%</div>
                </div>
                <div className="p-3 backdrop-blur-sm bg-white/5 border border-white/6 rounded">
                  <div className="text-xs text-gray-300">Skills Contribution</div>
                  <div className="font-semibold text-white text-lg">{factors.skills}%</div>
                </div>
                <div className="p-3 backdrop-blur-sm bg-white/5 border border-white/6 rounded">
                  <div className="text-xs text-gray-300">Projects Contribution</div>
                  <div className="font-semibold text-white text-lg">{factors.projects}%</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                <div className="p-3 backdrop-blur-sm bg-white/5 border border-white/6 rounded">
                  <div className="text-xs text-gray-300">Internship Contribution</div>
                  <div className="font-semibold text-white text-lg">{factors.internships}%</div>
                </div>
                <div className="p-3 backdrop-blur-sm bg-white/5 border border-white/6 rounded">
                  <div className="text-xs text-gray-300">Certification Contribution</div>
                  <div className="font-semibold text-white text-lg">{factors.certifications}%</div>
                </div>
                <div className="p-3 backdrop-blur-sm bg-white/5 border border-white/6 rounded">
                  <div className="text-xs text-gray-300">Skill Match Score</div>
                  <div className="mt-2">
                    <div className="w-full bg-white/10 rounded h-3">
                      <div className="h-3 rounded" style={{ width: `${skillMatch}%`, background: `linear-gradient(90deg,#7A2B68,#632355)` }} />
                    </div>
                    <div className="text-xs text-gray-300 mt-2">{skillMatch}%</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div layout className="col-span-12 lg:col-span-4 backdrop-blur-md bg-white/6 border border-white/10 rounded-2xl p-6">
            <h3 className="text-white font-semibold">Company Eligibility</h3>
            <p className="text-xs text-gray-300">Recommended companies and match percentage</p>
            <div className="mt-3 space-y-3">
              {(result?.companies || result?.recommendedCompanies || [{name:'Acme Corp',match:78},{name:'TechSystems',match:65}]).map((c, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-white/4 rounded">
                  <div>
                    <div className="text-sm font-medium text-white">{c.name || c.company}</div>
                    <div className="text-xs text-gray-300">{c.role || 'Software Engineer'}</div>
                  </div>
                  <div className="w-20 text-right font-semibold text-white">{(c.match ?? c.percentage ?? 0)}%</div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h4 className="text-white font-semibold">Improvement Suggestions</h4>
              <div className="text-sm text-gray-300 mt-2">Missing skills</div>
              <ul className="list-disc pl-5 mt-2 text-sm text-red-200">
                {(result?.missingSkills || result?.recommendedSkills || ['Docker','System Design']).map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
              <div className="mt-3 text-sm text-gray-200">Recommended actions:</div>
              <ol className="list-decimal pl-5 mt-2 text-sm text-gray-200">
                {(result?.recommendedActions || ['Add 2 domain projects','Complete certification in target tech']).map((a,i) => (
                  <li key={i}>{a}</li>
                ))}
              </ol>
            </div>
          </motion.div>

          <motion.div layout className="col-span-12 lg:col-span-8 backdrop-blur-md bg-white/4 border border-white/10 rounded-2xl p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-white font-semibold">Career Readiness</h3>
                <div className="text-sm text-gray-300">Placement category and short explanation</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-300">Category</div>
                <div className="font-bold text-white">{(result?.placementCategory) || (readiness >= 75 ? 'Ready' : readiness >=45 ? 'Needs Polishing' : 'Needs Significant Work')}</div>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-200">
              {(result?.careerExplanation) || (result?.explanation) || 'This placement assessment aggregates profile signals including academics, skills, projects, internships and resume strength to provide a prioritized action plan and company recommendations.'}
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white/6 rounded">
                <div className="text-xs text-gray-300">Top Skills</div>
                <div className="mt-2 text-white font-semibold">{(result?.topSkills || result?.skills || []).slice(0,6).join(', ') || 'No skills data'}</div>
              </div>

              <div className="p-4 bg-white/6 rounded">
                <div className="text-xs text-gray-300">Recent Projects</div>
                <div className="mt-2 text-white text-sm">{(result?.projects || []).slice(0,3).map(p => p.title || p).join(' • ') || 'No projects listed'}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Predict;
