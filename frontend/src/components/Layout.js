import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

function Layout({ children }) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  if (token) {
    return (
      <div className="flex min-h-screen bg-gradient-to-br from-[#632355] to-[#7A2B68]">
        <Sidebar />
        <main className="flex-1 p-6 bg-gray-50">
          <div className="max-w-6xl mx-auto">{children}</div>
        </main>
      </div>
    );
  }

  // Guest layout with top navbar
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#632355] to-[#7A2B68] text-white pt-20">
      <Navbar />
      <main className="container mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg p-6 text-[#632355]">
          {children}
        </div>
      </main>
    </div>
  );
}

export default Layout;
