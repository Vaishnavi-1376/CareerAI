import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import API from '../services/api';

const PURPLE = '#632355';

function CircularScore({ percent, size = 120, stroke = 12 }) {
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;
    return (
        <svg width={size} height={size}>
            <defs>
                <linearGradient id="resumeGrad" x1="0%" x2="100%">
                    <stop offset="0%" stopColor="#7A2B68" />
                    <stop offset="100%" stopColor="#632355" />
                </linearGradient>
            </defs>
            <g transform={`translate(${size / 2}, ${size / 2})`}>
                <circle r={radius} fill="transparent" stroke="#ffffff22" strokeWidth={stroke} />
                <circle r={radius} fill="transparent" stroke="url(#resumeGrad)" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} transform={`rotate(-90)`} />
                <text x="0" y="6" textAnchor="middle" fontSize="20" fill="#fff" fontWeight="700">{Math.round(percent)}</text>
                <text x="0" y="26" textAnchor="middle" fontSize="10" fill="#ddd">/100</text>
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

function SkillChip({ skill, highlight }) {
    const base = highlight ? 'bg-red-600/20 text-red-100' : 'bg-[#7A2B68]/20 text-[#eae6f0]';
    return <span className={`inline-block ${base} px-3 py-1 rounded-full text-sm mr-2 mb-2`}>{skill}</span>;
}

export default function Resume() {
    const [file, setFile] = useState(null);
    const [role, setRole] = useState('Software Engineer');
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const dropRef = useRef();

    const roles = ['Software Engineer','Full Stack Developer','AIML Engineer','Frontend Developer','Backend Developer','Data Analyst'];

    const handleUpload = async (e) => {
        e && e.preventDefault && e.preventDefault();
        if (!file) return alert('Please attach a resume file (PDF or DOCX)');
        const formData = new FormData();
        formData.append('resume', file);
        formData.append('role', role);

        setLoading(true);
        setAnalysis(null);
        try {
            const res = await API.post('/resume/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
            setAnalysis(res.data.analysis);
        } catch (err) {
            console.error(err);
            alert('Upload failed: ' + (err.response?.data?.error || err.message));
        } finally {
            setLoading(false);
        }
    };

    // sample fallback data for preview
    const sample = {
        resumeScore: 82,
        atsScore: 78,
        extractedSkills: ['Java','Python','React','MongoDB','NodeJS','Machine Learning'],
        missingSkills: ['SQL','DSA','System Design','Docker','Git'],
        keywordsFound: ['Java','Spring Boot','React'],
        keywordsMissing: ['SQL','Microservices','Docker'],
        sections: {education:'Good',projects:'Needs Improvement',skills:'Good',experience:'Good',certifications:'Needs Improvement'},
        projectEval: {strengths:['Good MERN project','Relevant AIML project'], suggestions:['Add measurable impact','Include GitHub links','Mention technologies clearly']},
        aiInsights:['Strong Java fundamentals and project experience.','Resume lacks keywords like SQL, Docker, System Design.','Adding keywords improves ATS performance.'],
        recommendations:['Add SQL projects','Add GitHub Profile','Include quantified achievements','Add certifications','Improve project descriptions'],
        currentStrength:75,
        potentialStrength:90
    };

    const data = analysis || sample;

    // drag & drop handlers
    const handleDrop = (e) => {
        e.preventDefault();
        const f = e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) setFile(f);
        dropRef.current.classList.remove('ring-2','ring-offset-2');
    };
    const handleDragOver = (e) => { e.preventDefault(); dropRef.current.classList.add('ring-2','ring-offset-2'); };
    const handleDragLeave = (e) => { e.preventDefault(); dropRef.current.classList.remove('ring-2','ring-offset-2'); };

    return (
        <div className="min-h-screen p-6 bg-gradient-to-b from-[#12060b] via-[#291126] to-[#0b0610]">
            <div className="max-w-7xl mx-auto">
                <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} className="backdrop-blur-md bg-white/6 border border-white/8 rounded-2xl p-6 mb-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-extrabold text-white">AI Resume Analyzer</h1>
                            <p className="text-gray-300 mt-1">Upload your resume and receive AI-powered insights, resume scoring, skill extraction, keyword analysis, and improvement recommendations.</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <select value={role} onChange={e=>setRole(e.target.value)} className="p-2 rounded-md bg-white/6 border border-white/8 text-white">
                                {roles.map(r=> <option key={r} value={r}>{r}</option>)}
                            </select>
                            <div className="text-center">
                                <div className="text-xs text-gray-300">Target Role</div>
                                <div className="font-bold text-white">{role}</div>
                            </div>
                            <button onClick={handleUpload} disabled={loading} style={{background: PURPLE}} className="px-4 py-2 rounded-md font-semibold text-white">{loading ? 'Analyzing...' : 'Analyze Resume'}</button>
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-12 lg:col-span-4 space-y-4">
                        <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4 text-center">
                            <div className="flex items-center justify-center">
                                <CircularScore percent={data.resumeScore} />
                            </div>
                            <div className="mt-3">
                                <div className="text-sm text-gray-300">Resume Score</div>
                                <div className="text-white font-bold text-xl">{data.resumeScore} / 100</div>
                                <div className="text-xs text-gray-400">{data.resumeScore >= 85 ? 'Excellent' : data.resumeScore >=70 ? 'Good' : 'Needs Improvement'}</div>
                            </div>
                        </div>

                        <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-xs text-gray-300">ATS Compatibility</div>
                                    <div className="text-lg font-bold text-white">{data.atsScore}%</div>
                                </div>
                                <div className="w-2/3">
                                    <div className="w-full bg-white/10 rounded h-3">
                                        <div style={{width:`${data.atsScore}%`, background:'linear-gradient(90deg,#7A2B68,#632355)'}} className="h-3 rounded" />
                                    </div>
                                </div>
                            </div>
                            <div className="text-xs text-gray-300 mt-2">Status: <span className="text-white font-semibold">{data.atsScore >=80 ? 'Good ATS Compatibility' : data.atsScore >=60 ? 'Fair' : 'Poor'}</span></div>
                        </div>

                        <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                            <h4 className="text-white font-semibold">Download Report</h4>
                            <div className="mt-3 flex gap-3">
                                <button className="px-3 py-2 bg-white/4 rounded text-white">Download PDF</button>
                                <button className="px-3 py-2 bg-white/4 rounded text-white">Save Results</button>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-12 lg:col-span-8 space-y-4">
                        <div ref={dropRef} onDrop={handleDrop} onDragOver={handleDragOver} onDragLeave={handleDragLeave} className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-6 text-center">
                            <div className="text-sm text-gray-300">Drag & Drop your resume here (PDF, DOCX) or click to select</div>
                            <input type="file" accept=".pdf,.docx" onChange={(e)=>setFile(e.target.files[0])} className="mt-3 mx-auto" />
                            {file && <div className="mt-3 text-sm text-white">Selected: {file.name}</div>}
                        </div>

                        <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                            <h4 className="text-white font-semibold">Extracted Skills</h4>
                            <div className="mt-3">
                                {(data.extractedSkills||[]).map((s,i)=>(<SkillChip key={i} skill={s} />))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                                <h4 className="text-white font-semibold">Missing Skills (for {role})</h4>
                                <div className="mt-3">
                                    {(data.missingSkills||[]).map((s,i)=>(<SkillChip key={i} skill={s} highlight />))}
                                </div>
                            </div>

                            <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                                <h4 className="text-white font-semibold">Keyword Analysis</h4>
                                <div className="mt-2">
                                    <div className="text-sm text-gray-300">Found</div>
                                    <div className="mt-2">{(data.keywordsFound||[]).map((k,i)=>(<SkillChip key={i} skill={k} />))}</div>
                                    <div className="text-sm text-gray-300 mt-3">Missing</div>
                                    <div className="mt-2">{(data.keywordsMissing||[]).map((k,i)=>(<SkillChip key={i} skill={k} highlight />))}</div>
                                </div>
                            </div>
                        </div>

                        <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                            <h4 className="text-white font-semibold">Resume Section Analysis</h4>
                            <div className="mt-3 grid grid-cols-1 md:grid-cols-5 gap-2">
                                {Object.entries(data.sections||{}).map(([section,status],i)=>(
                                    <div key={i} className="p-3 bg-white/4 rounded text-sm">
                                        <div className="text-xs text-gray-300">{section}</div>
                                        <div className="font-semibold text-white">{status === 'Good' ? '✓ Good' : '⚠ Needs Improvement'}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                            <h4 className="text-white font-semibold">Project Evaluation</h4>
                            <div className="mt-2">
                                <div className="text-sm text-gray-300">Strengths</div>
                                <ul className="list-disc pl-5 text-gray-200 mt-2">{(data.projectEval?.strengths||[]).map((s,i)=>(<li key={i}>{s}</li>))}</ul>
                                <div className="text-sm text-gray-300 mt-3">Suggestions</div>
                                <ul className="list-disc pl-5 text-gray-200 mt-2">{(data.projectEval?.suggestions||[]).map((s,i)=>(<li key={i}>{s}</li>))}</ul>
                            </div>
                        </div>

                        <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                            <h4 className="text-white font-semibold">AI Insights</h4>
                            <div className="mt-2 text-sm text-gray-200">{(data.aiInsights||[]).map((a,i)=>(<p key={i} className="mb-1">• {a}</p>))}</div>
                        </div>

                        <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                            <h4 className="text-white font-semibold">Improvement Recommendations</h4>
                            <div className="mt-2">
                                <ul className="list-disc pl-5 text-gray-200">{(data.recommendations||[]).map((r,i)=>(<li key={i}>{r}</li>))}</ul>
                            </div>
                        </div>

                        <div className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-4">
                            <h4 className="text-white font-semibold">Career Impact</h4>
                            <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <div className="text-sm text-gray-300">Current Resume Strength</div>
                                    <div className="text-lg font-bold text-white">{data.currentStrength}%</div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-300">Potential Resume Strength</div>
                                    <div className="text-lg font-bold text-white">{data.potentialStrength}%</div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-300">Improvement Potential</div>
                                    <div className="text-lg font-bold text-white">+{(data.potentialStrength - data.currentStrength) || 0}%</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}