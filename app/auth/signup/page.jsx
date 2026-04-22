'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { API_BASE_URL } from '@/lib/api';

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Signup failed');
      }

      router.push('/auth/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020213] px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="bg-[#050524] p-6 sm:p-8 lg:p-10 rounded-none border-2 border-green-500/30 shadow-lg w-full max-w-sm sm:max-w-md">
        <h1 className="text-xl sm:text-2xl lg:text-3xl mb-4 sm:mb-6 lg:mb-8 font-bold font-['Press_Start_2P'] text-green-500 text-center leading-relaxed">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-green-500 font-['VT323'] text-lg sm:text-xl">
              Name
            </label>
            <input 
              id="name"
              name="name" 
              placeholder="Your name" 
              onChange={handleChange}
              className="w-full p-2 sm:p-3 rounded-none border-2 border-green-500/30 
                bg-[#020213] text-green-500 font-['VT323'] text-base sm:text-lg 
                placeholder:text-green-500/50 focus:outline-none focus:border-green-500
                transition-colors duration-200"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block text-green-500 font-['VT323'] text-lg sm:text-xl">
              Email
            </label>
            <input 
              id="email"
              name="email" 
              type="email"
              placeholder="your@email.com" 
              onChange={handleChange}
              className="w-full p-2 sm:p-3 rounded-none border-2 border-green-500/30 
                bg-[#020213] text-green-500 font-['VT323'] text-base sm:text-lg 
                placeholder:text-green-500/50 focus:outline-none focus:border-green-500
                transition-colors duration-200"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-green-500 font-['VT323'] text-lg sm:text-xl">
              Password
            </label>
            <input 
              id="password"
              name="password" 
              type="password"
              placeholder="••••••••" 
              onChange={handleChange}
              className="w-full p-2 sm:p-3 rounded-none border-2 border-green-500/30 
                bg-[#020213] text-green-500 font-['VT323'] text-base sm:text-lg 
                placeholder:text-green-500/50 focus:outline-none focus:border-green-500
                transition-colors duration-200"
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500 p-3 rounded-none">
              <p className="text-red-500 font-['VT323'] text-base sm:text-lg text-center">{error}</p>
            </div>
          )}

          <button 
            type="submit" 
            className="w-full bg-green-500 hover:bg-green-600 p-2 sm:p-3 
              font-['VT323'] text-lg sm:text-xl text-[#020213] 
              transition-colors duration-200 mt-6 sm:mt-8"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 sm:mt-8 text-center text-green-500/70 font-['VT323'] text-base sm:text-lg">
          Already have an account?{' '}
          <Link 
            href="/auth/login" 
            className="text-green-500 hover:text-green-400 transition-colors"
          >
            Sign in
          </Link>
        </p>

      </div>
    </div>
  );
}