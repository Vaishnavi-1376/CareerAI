import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';
import { FaFileAlt, FaChartLine, FaBullseye, FaUserGraduate, FaUpload, FaBrain } from 'react-icons/fa';

const container = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { staggerChildren: 0.12 } }
};

const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } }
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#632355] to-[#7A2B68] text-white">

      <Navbar />

      <header id="home" className="pt-28 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div initial="hidden" animate="show" variants={container} className="space-y-6">
              <motion.div variants={item} className="inline-flex items-center gap-3 bg-white/10 text-white rounded-full px-3 py-1 text-sm w-max">
                <span>🚀</span>
                <span className="font-medium">AI-Powered Career Platform</span>
              </motion.div>

              <motion.h1 variants={item} className="text-4xl md:text-5xl font-extrabold leading-tight">
                AI-Powered Career & Placement Intelligence
              </motion.h1>

              <motion.p variants={item} className="text-lg text-white/90 max-w-2xl">
                Analyze resumes, discover skill gaps, improve placement readiness, and receive personalized AI-powered career insights.
              </motion.p>

              <motion.div variants={item} className="flex items-center gap-4">
                <Link to="/register" className="bg-white text-[#632355] px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition">Get Started</Link>
                <a href="#features" className="px-5 py-3 rounded-full border border-white/20 text-white/95 hover:bg-white/10 transition">Learn More</a>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex justify-center md:justify-end">
              <div className="w-full max-w-md bg-white/10 backdrop-blur-md rounded-2xl p-6">
                <div className="flex flex-col gap-4 text-sm text-white/95">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-white/10"><FaUserGraduate /></div>
                    <div>
                      <div className="font-medium">Student</div>
                      <div className="text-white/70 text-xs">Create profile</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center text-white/60">↓</div>

                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-white/10"><FaUpload /></div>
                    <div>
                      <div className="font-medium">Resume Upload</div>
                      <div className="text-white/70 text-xs">Upload PDF or DOCX</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center text-white/60">↓</div>

                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-white/10"><FaBrain /></div>
                    <div>
                      <div className="font-medium">AI Analysis</div>
                      <div className="text-white/70 text-xs">Extract skills & insights</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center text-white/60">↓</div>

                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-white/10"><FaChartLine /></div>
                    <div>
                      <div className="font-medium">Career Insights</div>
                      <div className="text-white/70 text-xs">Actionable recommendations</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 pb-20">
        <section id="features" className="-mt-6">
          <motion.h2 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold text-center text-white mb-8">Features</motion.h2>

          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div variants={item} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#f7f5f7] rounded-lg text-[#632355]"><FaFileAlt size={20} /></div>
                <div>
                  <h3 className="text-lg font-semibold text-[#4A1840]">📄 Resume Analyzer</h3>
                  <p className="text-gray-600 mt-2">Analyze resumes and extract skills, achievements, and experience automatically.</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={item} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#f7f5f7] rounded-lg text-[#632355]"><FaChartLine size={20} /></div>
                <div>
                  <h3 className="text-lg font-semibold text-[#4A1840]">📊 Skill Gap Analysis</h3>
                  <p className="text-gray-600 mt-2">Identify missing skills and receive personalized learning recommendations.</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={item} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#f7f5f7] rounded-lg text-[#632355]"><FaBullseye size={20} /></div>
                <div>
                  <h3 className="text-lg font-semibold text-[#4A1840]">🎯 Placement Prediction</h3>
                  <p className="text-gray-600 mt-2">Predict placement readiness using AI-powered analysis.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section id="about" className="mt-12 text-center text-white/90">
          <h3 className="text-2xl font-semibold mb-2">About CareerAI</h3>
          <p className="max-w-2xl mx-auto">CareerAI is an AI-powered platform designed to help students improve their placement readiness through resume analysis, skill gap identification, and intelligent career recommendations.</p>
          <p className="max-w-2xl mx-auto mt-3">Our goal is to guide students toward better career opportunities using data-driven insights and Artificial Intelligence.</p>
        </section>

        <section id="cta" className="mt-12 bg-white rounded-2xl p-8 text-[#632355] shadow-lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-semibold">Ready to Boost Your Career?</h3>
              <p className="text-gray-700 mt-2">Join CareerAI today and start building a smarter path toward your dream job.</p>
            </div>

            <div className="flex gap-3">
              <Link to="/register" className="px-5 py-3 bg-[#632355] text-white rounded-full font-medium hover:opacity-95 transition">Register Now</Link>
            </div>
          </div>
        </section>

        
      </main>
    </div>
  );
}
