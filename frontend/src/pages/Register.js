import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import Navbar from '../components/Navbar';

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        
        const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!strongPasswordRegex.test(password)) {
            alert('Password must be at least 8 characters long, contain 1 uppercase, 1 lowercase, 1 number, and 1 special character.');
            return;
        }

        try {
            await API.post('/auth/register', { name, email, password });
            alert('Registration Successful!');
            navigate('/login');
        } catch (err) {
            alert('Registration failed. Email might already exist.');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#632355] to-[#7A2B68] text-white">
            <Navbar />
            <div className="flex justify-center items-center pt-24 pb-12 px-4">
            <form onSubmit={handleRegister} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-[#632355]">
                <h2 className="text-3xl mb-6 font-extrabold text-center">Register</h2>
                <input type="text" placeholder="Name" className="w-full mb-4 p-3 border-2 border-gray-200 rounded focus:outline-none focus:border-[#71205c] transition-colors" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="email" placeholder="Email" className="w-full mb-4 p-3 border-2 border-gray-200 rounded focus:outline-none focus:border-[#71205c] transition-colors" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" className="w-full mb-4 p-3 border-2 border-gray-200 rounded focus:outline-none focus:border-[#71205c] transition-colors" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit" className="w-full bg-[#71205c] text-white p-3 rounded font-bold hover:bg-[#5a1949] transition-colors shadow-lg">Register</button>
                <p className="mt-6 text-center text-sm text-gray-600">Already have an account? <Link to="/login" className="text-[#71205c] font-bold hover:underline">Login</Link></p>
            </form>
            </div>
        </div>
    );
}

export default Register;