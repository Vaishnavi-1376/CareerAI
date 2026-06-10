import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import Navbar from '../components/Navbar';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            navigate('/dashboard'); 
        } catch (err) {
            alert('Login failed. Please check your credentials.');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#632355] to-[#7A2B68] text-white">
            <Navbar />
            <div className="flex justify-center items-center pt-24 pb-12 px-4">
            <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-[#632355]">
                <h2 className="text-3xl mb-6 font-extrabold text-center">Login</h2>
                <input type="email" placeholder="Email" className="w-full mb-4 p-3 border-2 border-gray-200 rounded focus:outline-none focus:border-[#71205c] transition-colors" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" className="w-full mb-4 p-3 border-2 border-gray-200 rounded focus:outline-none focus:border-[#71205c] transition-colors" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit" className="w-full bg-[#71205c] text-white p-3 rounded font-bold hover:bg-[#5a1949] transition-colors shadow-lg">Login</button>
                <p className="mt-6 text-center text-sm text-gray-600">Don't have an account? <Link to="/register" className="text-[#71205c] font-bold hover:underline">Register</Link></p>
            </form>
            </div>
        </div>
    );
}

export default Login;