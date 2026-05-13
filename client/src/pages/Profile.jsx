import React from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../context/UserContext';
import { User, Mail, Clock, Settings, Award, ShieldCheck, Star, BookOpen, BrainCircuit } from 'lucide-react';

const Profile = () => {
  const { user } = useUser();
  if (!user) return null;

  const achievements = [
    ...(user.courses.length >= 1 ? [{ name: 'Course Creator', desc: 'Added your first course', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-500/10' }] : []),
    ...(user.stats.quizzesPassed >= 1 ? [{ name: 'Quiz Warrior', desc: `Passed ${user.stats.quizzesPassed} quiz(zes)`, icon: BrainCircuit, color: 'text-purple-500', bg: 'bg-purple-500/10' }] : []),
    ...(user.stats.notesGenerated >= 1 ? [{ name: 'Note Taker', desc: 'Generated AI study notes', icon: Award, color: 'text-green-500', bg: 'bg-green-500/10' }] : []),
  ];

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="glass-card overflow-hidden !p-0 mb-8">
        <div className="h-36 bg-gradient-to-r from-primary-600 via-indigo-600 to-cyan-600"></div>
        <div className="px-8 pb-8 flex flex-col md:flex-row items-end gap-6 -mt-12 relative z-10">
          <div className="w-24 h-24 rounded-2xl bg-white p-1.5 shadow-xl">
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white text-4xl font-bold">
              {user.avatar}
            </div>
          </div>
          <div className="flex-1 pb-2">
            <h1 className="text-3xl font-bold">{user.name}</h1>
            <p className="text-slate-500 flex items-center gap-2 mt-1">
              <Mail className="w-4 h-4" /> {user.email}
            </p>
          </div>
          <button className="mb-2 px-5 py-2 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl font-bold text-sm flex items-center gap-2">
            <Settings className="w-4 h-4" /> Edit Profile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <div className="glass-card">
            <h2 className="font-bold mb-4">Info</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600 dark:text-slate-400">{user.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600 dark:text-slate-400">Joined {user.joinedDate}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <BookOpen className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600 dark:text-slate-400">{user.courses.length} course(s) added</span>
              </div>
            </div>
          </div>

          <div className="glass-card bg-primary-600 text-white border-none">
            <h3 className="font-bold mb-2">EduGPT Pro</h3>
            <p className="text-sm text-white/80 mb-6">Unlock unlimited AI generations, PDF uploads & premium analytics.</p>
            <button className="w-full py-3 bg-white text-primary-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          {/* Stats */}
          <div className="glass-card">
            <h2 className="font-bold mb-6">Your Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Courses', value: user.courses.length, color: 'text-blue-600' },
                { label: 'Quizzes', value: user.stats.quizzesPassed, color: 'text-yellow-600' },
                { label: 'Notes', value: user.stats.notesGenerated, color: 'text-green-600' },
                { label: 'Streak', value: `${user.stats.streak}d`, color: 'text-purple-600' },
              ].map((stat, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-center">
                  <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="glass-card">
            <h2 className="font-bold mb-6">Achievements</h2>
            {achievements.length === 0 ? (
              <div className="text-center py-10 text-slate-500 space-y-2">
                <Star className="w-8 h-8 mx-auto opacity-30" />
                <p className="text-sm">Complete activities to unlock achievements!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {achievements.map((ach, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div className={`w-12 h-12 rounded-xl ${ach.bg} flex items-center justify-center shrink-0`}>
                      <ach.icon className={`w-6 h-6 ${ach.color}`} />
                    </div>
                    <div>
                      <h4 className="font-bold">{ach.name}</h4>
                      <p className="text-xs text-slate-500">{ach.desc}</p>
                    </div>
                    <ShieldCheck className="w-5 h-5 text-green-500 ml-auto" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
