'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(''); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.email || !form.password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const res = await signIn('credentials', {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      if (res?.ok) {
        router.push('/dashboard');
        router.refresh();
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
    return (
    <div className="min-h-screen flex items-center justify-center bg-[#020213]">
        <div className="bg-[#050524] p-6 sm:p-10 lg:p-12 rounded-none border-2 border-green-500/30 shadow-lg w-full max-w-xl">
            <h1 className="text-xl sm:text-2xl lg:text-3xl mb-4 sm:mb-6 lg:mb-8 font-bold font-['Press_Start_2P'] text-green-500 text-center leading-relaxed">
            Login
          </h1>
  
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-green-500 font-['VT323'] text-lg sm:text-xl">
                Email
              </label>
              <input 
                id="email"
                name="email" 
                placeholder="your@email.com" 
                type="email" 
                onChange={handleChange}
                disabled={loading}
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
                placeholder="••••••••" 
                type="password" 
                onChange={handleChange}
                disabled={loading}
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
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-green-500/50 
                disabled:cursor-not-allowed p-2 sm:p-3 font-['VT323'] text-lg sm:text-xl 
                text-[#020213] transition-colors duration-200 mt-6 sm:mt-8"
            >
              {loading ? 'Logging in...' : 'Sign In'}
            </button>
          </form>
  
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-green-500/70 font-['VT323'] text-base sm:text-lg">
              New here?{' '}
              <Link 
                href="/auth/signup" 
                className="text-green-500 hover:text-green-400 transition-colors"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
}