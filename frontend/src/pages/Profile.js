import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import API from '../services/api';

const glassStyle = {
    background: 'rgba(255,255,255,0.06)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: 18,
    boxShadow: '0 8px 32px rgba(0,0,0,0.45), 0 8px 40px rgba(99,35,85,0.06)',
    transition: 'box-shadow 200ms ease, transform 160ms ease'
};

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [authRequired, setAuthRequired] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        let mounted = true;
        const load = async () => {
            try {
                const p = await API.get('/profile');
                if (mounted) {
                    setProfile(p.data || null);
                    setAuthRequired(false);
                }
            } catch (e) {
                if (!mounted) return;
                // If unauthorized, show login CTA instead of perpetual loading
                if (e?.response?.status === 401) {
                    setAuthRequired(true);
                    setProfile(null);
                } else {
                    setProfile(null);
                }
            }

            try {
                const a = await API.get('/resume/analysis');
                if (mounted) setAnalysis(a.data || null);
            } catch (e) {
                if (mounted) setAnalysis(null);
            }
        };
        load();
        return () => { mounted = false; };
    }, []);

    if (!profile) {
        if (authRequired) {
            return (
                <div className="min-h-screen p-6 bg-gradient-to-b from-[#12060b] via-[#291126] to-[#0b0610] flex items-center justify-center">
                    <div style={{ ...glassStyle, padding: 24, maxWidth: 640 }} className="text-white text-center">
                        <h2 className="text-2xl font-semibold mb-2">You're not signed in</h2>
                        <p className="text-white/80 mb-4">Sign in to view and edit your portfolio. Your profile data is private and requires authentication.</p>
                        <div className="flex justify-center gap-3">
                            <button onClick={() => navigate('/login')} className="px-4 py-2 rounded-md font-semibold" style={{ background: '#ffffff', color: '#632355' }}>Login</button>
                            <button onClick={() => navigate('/register')} className="px-4 py-2 rounded-md font-semibold" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.15)' }}>Register</button>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="min-h-screen p-6 bg-gradient-to-b from-[#12060b] via-[#291126] to-[#0b0610] flex items-center justify-center">
                <div style={{ ...glassStyle, padding: 24 }} className="text-white">Loading profile…</div>
            </div>
        );
    }

    const topSkills = (profile.skills || []).slice(0, 24);

    const completion = (() => {
        let score = 0;
        if (profile.name) score += 20;
        if (profile.cgpa) score += 15;
        if ((profile.skills || []).length) score += 25;
        if ((profile.projects || []).length) score += 20;
        if ((profile.certifications || []).length) score += 20;
        return Math.min(100, score);
    })();

    return (
        <div className="min-h-screen p-6 bg-gradient-to-b from-[#12060b] via-[#291126] to-[#0b0610] text-white">
            <div className="max-w-7xl mx-auto">
                <motion.div initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="backdrop-blur-md bg-white/6 border border-white/8 rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-center gap-6">
                    <div className="w-36 h-36 rounded-full overflow-hidden flex-shrink-0 bg-white/6 shadow-inner" style={{ boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.45)' }}>
                        {profile.avatarUrl ? (
                            <img src={profile.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-6xl"><FaUserCircle /></div>
                        )}
                    </div>

                    <div className="flex-1">
                        <h1 className="text-3xl font-bold">{profile.name || '—'}</h1>
                        <div className="text-sm text-white/80 mt-1">{profile.branch || 'Branch'} • {profile.gradYear ? `${profile.gradYear} Graduate` : 'Grad year not set'}</div>
                        <div className="mt-3 text-white/90">{profile.careerGoal || 'Career goal not set'}</div>

                        <div className="mt-4 flex items-center gap-4">
                            <div style={{ flex: 1 }}>
                                <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.04)' }}>
                                    <div style={{ width: `${completion}%`, background: 'linear-gradient(90deg,#7A2B68,#632355)' }} className="h-3 rounded-full" />
                                </div>
                                <div className="text-sm text-white/80 mt-1">Profile Completion: <span className="font-semibold">{completion}%</span></div>
                            </div>

                            <div className="flex gap-2">
                                <button onClick={() => navigate('/profile/edit')} className="px-4 py-2 rounded-md font-semibold" style={{ background: '#ffffff', color: '#632355' }}>Edit Profile</button>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <motion.div whileHover={{ y: -6 }} className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-5">
                            <h3 className="text-xl font-semibold mb-2">About</h3>
                            <p className="text-white/90">{profile.summary || `${profile.name || ''} is a ${profile.branch || ''} student.`}</p>
                        </motion.div>

                        <motion.div whileHover={{ y: -6 }} className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-5">
                            <h3 className="text-xl font-semibold mb-3">Projects</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {(profile.projects || []).map((p, i) => (
                                    <div key={i} className="p-4 rounded-lg bg-white/6 border border-white/8" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.45), 0 6px 20px rgba(99,35,85,0.04)' }}>
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <div className="font-semibold text-white">{p.title}</div>
                                                <div className="text-sm text-white/70">{p.domain} • {p.stack}</div>
                                            </div>
                                            <button type="button" className="text-white/80" aria-label={`open-${p.title}`} onClick={(e) => e.preventDefault()}><FaExternalLinkAlt /></button>
                                        </div>
                                        <p className="mt-3 text-white/80 text-sm">{p.desc}</p>
                                    </div>
                                ))}
                                {(profile.projects || []).length === 0 && <div className="text-white/70">No projects added yet.</div>}
                            </div>
                        </motion.div>

                        <motion.div whileHover={{ y: -6 }} className="backdrop-blur-sm bg-white/6 border border-white/8 rounded-2xl p-5">
                            <h3 className="text-xl font-semibold mb-3">Certifications</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                {(profile.certifications || []).map((c, i) => (
                                    <div key={i} className="p-3 bg-white/6 rounded-md border border-white/8" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.45), 0 6px 20px rgba(99,35,85,0.04)' }}>
                                        <div className="font-semibold text-white">{c.title}</div>
                                        <div className="text-sm text-white/70">{c.issuer}</div>
                                    </div>
                                ))}
                                {(profile.certifications || []).length === 0 && <div className="text-white/70">No certifications yet.</div>}
                            </div>
                        </motion.div>
                    </div>

                    <div className="space-y-6">
                        <motion.div whileHover={{ y: -6 }} style={glassStyle} className="p-5">
                            <h3 className="text-xl font-semibold mb-3">Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {topSkills.map((s, i) => (
                                    <span key={i} className="px-3 py-1 rounded-full text-sm font-medium bg-[#7A2B68]/20 text-[#eae6f0]">{s}</span>
                                ))}
                                {topSkills.length === 0 && <div className="text-white/70">No skills added yet.</div>}
                            </div>
                        </motion.div>

                        <motion.div whileHover={{ y: -6 }} style={glassStyle} className="p-5">
                            <h3 className="text-xl font-semibold mb-3">Academic Overview</h3>
                            <div className="grid grid-cols-2 gap-3 text-white/90">
                                <div style={{ background: 'rgba(255,255,255,0.06)', padding: 12, borderRadius: 10, border: '1px solid rgba(255,255,255,0.15)', boxShadow: '0 8px 32px rgba(0,0,0,0.45), 0 6px 20px rgba(99,35,85,0.04)' }}>CGPA<br /><div className="font-semibold">{profile.cgpa || '—'}</div></div>
                                <div style={{ background: 'rgba(255,255,255,0.06)', padding: 12, borderRadius: 10, border: '1px solid rgba(255,255,255,0.15)', boxShadow: '0 8px 32px rgba(0,0,0,0.45), 0 6px 20px rgba(99,35,85,0.04)' }}>10th<br /><div className="font-semibold">{profile.tenth || '—'}</div></div>
                                <div style={{ background: 'rgba(255,255,255,0.06)', padding: 12, borderRadius: 10, border: '1px solid rgba(255,255,255,0.15)', boxShadow: '0 8px 32px rgba(0,0,0,0.45), 0 6px 20px rgba(99,35,85,0.04)' }}>12th<br /><div className="font-semibold">{profile.twelfth || '—'}</div></div>
                                <div style={{ background: 'rgba(255,255,255,0.06)', padding: 12, borderRadius: 10, border: '1px solid rgba(255,255,255,0.15)', boxShadow: '0 8px 32px rgba(0,0,0,0.45), 0 6px 20px rgba(99,35,85,0.04)' }}>Backlogs<br /><div className="font-semibold">{profile.backlogs || '0'}</div></div>
                            </div>
                        </motion.div>

                        <motion.div whileHover={{ y: -6 }} style={{ ...glassStyle, borderColor: 'rgba(255,255,255,0.15)' }} className="p-5">
                            <h3 className="text-xl font-semibold mb-3">AI Profile Summary</h3>
                            {analysis ? (
                                <div>
                                    <div className="text-sm text-white/80">Resume Score</div>
                                    <div className="text-3xl font-bold">{analysis.resumeScore}</div>
                                    <div className="mt-3 text-sm">Placement Readiness: <span className="font-semibold">{analysis.resumeScore > 75 ? 'High' : analysis.resumeScore > 50 ? 'Medium' : 'Low'}</span></div>
                                    <div className="mt-3 text-sm text-white/80">Missing Skills:</div>
                                    <ul className="list-disc ml-5 mt-1 text-white/80">{(analysis.missingSkills || []).map((m, i) => (<li key={i}>{m}</li>))}</ul>
                                    <div className="mt-3 p-3 rounded" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', boxShadow: '0 8px 32px rgba(0,0,0,0.45), 0 6px 20px rgba(99,35,85,0.04)' }}>
                                        <div className="font-semibold">Recommendation</div>
                                        <div className="text-sm text-white/80 mt-1">{analysis.recommendation || 'Complete a cloud project and practice DSA.'}</div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-white/70 text-sm">No resume analysis available.</div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}