import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, Lock, User, Globe, ArrowRight } from 'lucide-react';
import { toast } from 'react-toastify';
import { useUser } from '../context/UserContext';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();
  const { login } = useUser();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) return toast.error('Please fill all fields');
    if (!isLogin && !formData.name) return toast.error('Please enter your name');

    // Log the user in with their actual info (fresh data, no preloaded dummy data)
    login({ name: isLogin ? formData.email.split('@')[0] : formData.name, email: formData.email });
    toast.success(isLogin ? `Welcome back! 👋` : `Account created! Welcome to EduGPT, ${formData.name}! 🎓`);
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 -left-20 w-96 h-96 bg-primary-600/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[150px]"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full glass p-8 rounded-3xl relative z-10"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-primary-600/20">
            <GraduationCap className="text-white w-10 h-10" />
          </div>
          <h1 className="text-2xl font-bold">EduGPT AI</h1>
          <p className="text-slate-500 text-sm mt-1">
            {isLogin ? 'Continue your learning journey' : 'Start your AI-powered education'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-400 ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Utkarsh Singh"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 focus:ring-2 ring-primary-500/50 outline-none transition-all text-white"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-400 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 focus:ring-2 ring-primary-500/50 outline-none transition-all text-white"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-400 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 focus:ring-2 ring-primary-500/50 outline-none transition-all text-white"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 mt-2 shadow-lg shadow-primary-600/20"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="mt-8">
          <div className="relative flex items-center justify-center mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-800"></div>
            </div>
            <span className="relative px-4 bg-slate-950 text-slate-500 text-xs uppercase tracking-widest font-bold">Or continue with</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => {
                login({ name: 'Github User', email: 'github@example.com' });
                toast.success('Signed in with Github! 🚀');
                navigate('/app/dashboard');
              }}
              type="button"
              className="flex items-center justify-center gap-2 py-3 glass rounded-xl hover:bg-white/5 transition-colors text-sm font-medium text-white"
            >
              <User className="w-5 h-5" /> Github
            </button>
            <button 
              onClick={() => {
                login({ name: 'Google User', email: 'google@example.com' });
                toast.success('Signed in with Google! 🚀');
                navigate('/app/dashboard');
              }}
              type="button"
              className="flex items-center justify-center gap-2 py-3 glass rounded-xl hover:bg-white/5 transition-colors text-sm font-medium text-white"
            >
              <Globe className="w-5 h-5" /> Google
            </button>
          </div>
        </div>

        <p className="text-center mt-8 text-slate-500 text-sm">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button onClick={() => setIsLogin(!isLogin)} className="text-primary-500 font-bold hover:underline">
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default Auth;
