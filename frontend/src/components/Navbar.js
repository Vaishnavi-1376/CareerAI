import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isLanding = path === '/' || path === '/landing';

  return (
    <nav className="fixed top-4 left-0 right-0 z-40">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between py-3 rounded-lg" style={{backgroundColor:'rgba(99,35,85,0.65)', backdropFilter:'blur(10px)'}}>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-md bg-[#4A1840] flex items-center justify-center text-white font-bold">CA</div>
              <div className="font-semibold text-lg text-white">CareerAI</div>
            </div>

            <div className="hidden md:flex gap-6 ml-8 items-center text-white/90">
              <a href="#home" className="hover:underline">Home</a>
              <a href="#features" className="hover:underline">Features</a>
              <a href="#about" className="hover:underline">About</a>
            </div>
          </div>

            <div className="flex items-center gap-3">
              {(isLanding || !token) ? (
                <>
                  <Link to="/login" className="px-4 py-2 bg-white/10 text-white rounded-md hover:bg-white/20 transition">Login</Link>
                  <Link to="/register" className="px-4 py-2 bg-white text-[#632355] font-semibold rounded-md hover:opacity-90 transition">Register</Link>
                </>
              ) : (
                <Link to="/dashboard" className="px-4 py-2 bg-white text-[#632355] font-semibold rounded-md hover:opacity-90 transition">Dashboard</Link>
              )}
            </div>
        </div>
      </div>
    </nav>
  );
}
