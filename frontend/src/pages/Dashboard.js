import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from '../services/api';
import { ResponsiveContainer, RadialBarChart, RadialBar, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { motion } from 'framer-motion';
import { FaUserGraduate, FaFileAlt, FaChartLine, FaPercent, FaBuilding } from 'react-icons/fa';

const CARD = 'backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-5';

export default function Dashboard() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [prediction, setPrediction] = useState(null);

    useEffect(() => {
        let mounted = true;
        const load = async () => {
            try { const p = await API.get('/profile'); if (mounted) setProfile(p.data); } catch (e) { }
            try { const r = await API.get('/resume/analysis'); if (mounted) setAnalysis(r.data); } catch (e) { }
            try { const pred = await API.post('/predict'); if (mounted) setPrediction(pred.data); } catch (e) { }
        };
        load();
        return () => { mounted = false; };
    }, []);

    // fallback sample data
    const sample = {
        placementReadiness: 82,
        resumeScore: 82,
        skillMatch: 74,
        profileCompletion: 62,
        placementProbData: [{name:'Placed', value:82},{name:'NotPlaced', value:18}],
        resumeCircular: [{name:'score', value:82}],
        missingSkills: ['React','SQL','Docker','System Design'],
        companies: [
            {name:'TCS', match:72, eligible:true},
            {name:'Infosys', match:68, eligible:true},
            {name:'Accenture', match:63, eligible:false},
            {name:'Amazon', match:48, eligible:false},
        ],
        roadmap: ['DSA','React','Projects','Mock Interviews']
    };

    const d = {
        placementReadiness: prediction?.placementReadiness ?? analysis?.placementReadiness ?? sample.placementReadiness,
        resumeScore: analysis?.resumeScore ?? sample.resumeScore,
        skillMatch: analysis?.skillMatch ?? sample.skillMatch,
        profileCompletion: profile ? Math.min(100, Math.round(((profile.name?20:0)+(profile.cgpa?15:0)+(profile.skills?.length?25:0)+(profile.projects?.length?20:0)+(profile.certifications?.length?20:0)))) : sample.profileCompletion,
        placementProbData: sample.placementProbData,
        resumeCircular: sample.resumeCircular,
        missingSkills: analysis?.missingSkills || sample.missingSkills,
        companies: sample.companies,
        roadmap: sample.roadmap
    };

    const gaugeColors = ['#7A2B68','#632355','#4A1840'];

    return (
        <div className="min-h-screen p-6 bg-gradient-to-b from-[#12060b] via-[#291126] to-[#0b0610] text-white">
            <div className="max-w-full mx-auto">
                <h1 className="text-2xl md:text-3xl font-extrabold mb-4">Student Dashboard</h1>

                {/* Top Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                    {[{
                        title:'Placement Readiness', value:d.placementReadiness, icon:<FaChartLine />
                    },{
                        title:'Resume Score', value:d.resumeScore, icon:<FaFileAlt />
                    },{
                        title:'Skill Match', value:d.skillMatch, icon:<FaPercent />
                    },{
                        title:'Profile Completion', value:d.profileCompletion, icon:<FaUserGraduate />
                    }].map((c,i)=> (
                        <motion.div key={i} whileHover={{ y:-6 }} className={CARD}>
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className="text-sm text-gray-300">{c.title}</div>
                                    <div className="text-3xl font-bold mt-2">{c.value}%</div>
                                    <div className="w-full bg-white/10 h-2 rounded-full mt-3 overflow-hidden">
                                        <div style={{width:`${c.value}%`, background:'linear-gradient(90deg,#7A2B68,#632355)'}} className="h-2" />
                                    </div>
                                    <div className="text-xs text-gray-400 mt-2">{c.value >= 80 ? 'Positive trend ▲' : c.value >= 60 ? 'Stable ▬' : 'Needs improvement ▼'}</div>
                                </div>
                                <div className="text-3xl text-white/90 ml-4">{c.icon}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Second Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    <div className={CARD} style={{gridColumn:'span 2'}}>
                        <div className="flex items-center justify-between mb-3">
                            <div className="text-lg font-semibold">Placement Probability</div>
                            <div className="text-sm text-gray-300">Live Estimate</div>
                        </div>
                        <div style={{height:220}}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={d.placementProbData} innerRadius={60} outerRadius={90} dataKey="value" startAngle={180} endAngle={-180}>
                                        {d.placementProbData.map((entry, idx) => (
                                            <Cell key={`cell-${idx}`} fill={idx===0? '#7A2B68' : '#2b1024'} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className={CARD}>
                        <div className="text-lg font-semibold mb-3">Resume Score</div>
                        <div className="flex items-center justify-center">
                            <ResponsiveContainer width={200} height={200}>
                                <RadialBarChart innerRadius="80%" outerRadius="100%" data={[{name:'score', value:d.resumeScore}] } startAngle={180} endAngle={-180}>
                                    <RadialBar minAngle={15} background clockWise={true} dataKey="value" cornerRadius={10} fill="#7A2B68" />
                                </RadialBarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="text-center mt-2 text-white/80">{d.resumeScore} / 100</div>
                    </div>
                </div>

                {/* AI Insights */}
                <div className="mb-6">
                    <motion.div whileHover={{ y:-4 }} className={CARD}>
                        <h3 className="text-xl font-semibold mb-2">AI Career Insights</h3>
                        <ul className="list-disc pl-5 text-white/80">
                            <li>You are {d.placementReadiness}% placement ready.</li>
                            <li>Improve DSA and System Design to increase readiness.</li>
                            <li>Complete one more project to see a meaningful uplift.</li>
                        </ul>
                    </motion.div>
                </div>

                {/* Missing Skills */}
                <div className="mb-6">
                    <div className={CARD}>
                        <div className="flex items-center justify-between mb-3">
                            <div className="text-lg font-semibold">Missing Skills</div>
                            <div className="text-sm text-gray-300">Priority</div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {(d.missingSkills||[]).map((s,i)=>(
                                <span key={i} className="px-3 py-1 rounded-full bg-[#7A2B68]/20 text-[#eae6f0]">{s}</span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recommended Companies */}
                <div className="mb-6">
                    <div className={CARD}>
                        <h3 className="text-xl font-semibold mb-4">Recommended Companies</h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            {d.companies.map((c,i)=>(
                                <div key={i} className="p-4 rounded-lg bg-white/6 border border-white/8" style={{boxShadow:'0 8px 32px rgba(0,0,0,0.45)'}}>
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="font-semibold">{c.name}</div>
                                        <div className="text-sm text-gray-300">{c.eligible ? 'Eligible' : 'Not Eligible'}</div>
                                    </div>
                                    <div className="text-2xl font-bold">{c.match}%</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Roadmap */}
                <div className="mb-6">
                    <div className={CARD}>
                        <h3 className="text-xl font-semibold mb-3">Personalized Learning Roadmap</h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            {d.roadmap.map((m,i)=>(
                                <div key={i} className="p-4 rounded-md bg-white/6 border border-white/8 text-center" style={{boxShadow:'0 8px 32px rgba(0,0,0,0.45)'}}>
                                    <div className="text-sm text-gray-300">Month {i+1}</div>
                                    <div className="font-semibold mt-2">{m}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}