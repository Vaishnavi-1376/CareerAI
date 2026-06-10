import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function Icon({ children, className }) {
  return (
    <span className={`w-5 h-5 flex-shrink-0 ${className || ''}`} aria-hidden>
      {children}
    </span>
  );
}

function Sidebar() {
  const navigate = useNavigate();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const baseLink = (isActive) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-white text-[#71205c]' : 'text-white hover:bg-white/10'}`;

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <aside className="w-64 min-h-screen sticky top-4 m-4 rounded-xl shadow-lg overflow-hidden bg-gradient-to-b from-[#71205c] to-purple-900 text-white">
      <div className="p-6 border-b border-white/10">
        <h2 className="text-2xl font-bold">CareerAI</h2>
        <p className="text-sm mt-1 opacity-90">Placement Intelligence</p>
      </div>

      <nav className="p-4 flex flex-col gap-2">
        <NavLink to="/dashboard" className={({ isActive }) => baseLink(isActive)}>
          <Icon>
            <svg viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zM13 21h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>
          </Icon>
          <span className="font-medium">Dashboard</span>
        </NavLink>

        <NavLink to="/profile" className={({ isActive }) => baseLink(isActive)}>
          <Icon>
            <svg viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z"/></svg>
          </Icon>
          <span className="font-medium">Profile</span>
        </NavLink>

        <NavLink to="/resume" className={({ isActive }) => baseLink(isActive)}>
          <Icon>
            <svg viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M14 2H6a2 2 0 0 0-2 2v16l4-2 4 2V4a2 2 0 0 1 2-2h-0zM20 6h-6v6h6V6z"/></svg>
          </Icon>
          <span className="font-medium">Resume Analyzer</span>
        </NavLink>

        <NavLink to="/predict" className={({ isActive }) => baseLink(isActive)}>
          <Icon>
            <svg viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M12 2l4 7h6l-5 4 2 7-7-4-7 4 2-7L2 9h6z"/></svg>
          </Icon>
          <span className="font-medium">Placement Prediction</span>
        </NavLink>

        <NavLink to="/skill-gap" className={({ isActive }) => baseLink(isActive)}>
          <Icon>
            <svg viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M3 13h2v-2H3v2zm4 0h14v-2H7v2zM3 7h18V5H3v2zM3 19h6v-2H3v2z"/></svg>
          </Icon>
          <span className="font-medium">Skill Gap Analysis</span>
        </NavLink>

        <NavLink to="/recommendations" className={({ isActive }) => baseLink(isActive)}>
          <Icon>
            <svg viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M12 2l2 5h5l-4 3 1 5-4-3-4 3 1-5-4-3h5z"/></svg>
          </Icon>
          <span className="font-medium">Career Recommendations</span>
        </NavLink>

        {/* Show Login/Register only when not authenticated */}
        {!token && (
          <>
            <NavLink to="/login" className={({ isActive }) => baseLink(isActive)}>
              <Icon>
                <svg viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M10 17l5-5-5-5v10zM4 5h2v14H4V5z"/></svg>
              </Icon>
              <span className="font-medium">Login</span>
            </NavLink>
            <NavLink to="/register" className={({ isActive }) => baseLink(isActive)}>
              <Icon>
                <svg viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M12 2a5 5 0 0 0-5 5v1H6a2 2 0 0 0-2 2v6h16v-6a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5z"/></svg>
              </Icon>
              <span className="font-medium">Register</span>
            </NavLink>
          </>
        )}

        {token && (
          <button onClick={handleLogout} className="mt-3 flex items-center gap-3 px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white">
            <Icon>
              <svg viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M16 13v-2H7V8l-5 4 5 4v-3zM20 3h-8v2h8v14h-8v2h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/></svg>
            </Icon>
            <span className="font-medium">Logout</span>
          </button>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;
