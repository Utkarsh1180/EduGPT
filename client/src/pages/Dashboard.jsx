import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '../context/UserContext';
import { Link } from 'react-router-dom';
import {
  BookOpen, Trophy, Clock, TrendingUp, MessageSquare, FileText,
  AlertCircle, Plus, X, ChevronRight, Camera, FlaskConical
} from 'lucide-react';

const COURSE_COLORS = [
  { bg: 'bg-blue-500', text: 'text-blue-500', label: 'Blue' },
  { bg: 'bg-purple-500', text: 'text-purple-500', label: 'Purple' },
  { bg: 'bg-green-500', text: 'text-green-500', label: 'Green' },
  { bg: 'bg-indigo-500', text: 'text-indigo-500', label: 'Indigo' },
  { bg: 'bg-rose-500', text: 'text-rose-500', label: 'Rose' },
  { bg: 'bg-amber-500', text: 'text-amber-500', label: 'Amber' },
];

const Dashboard = () => {
  const { user, addCourse } = useUser();
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [newCourse, setNewCourse] = useState({ name: '', subject: '', color: COURSE_COLORS[0].bg });

  if (!user) return null;

  const stats = [
    { label: 'My Courses', value: user.courses.length.toString(), icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Quizzes Passed', value: user.stats.quizzesPassed.toString(), icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    { label: 'Study Hours', value: `${user.stats.studyHours}h`, icon: Clock, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { label: 'Notes Generated', value: user.stats.notesGenerated.toString(), icon: FileText, color: 'text-green-500', bg: 'bg-green-500/10' },
  ];


  const handleAddCourse = () => {
    if (!newCourse.name || !newCourse.subject) return;
    addCourse(newCourse);
    setNewCourse({ name: '', subject: '', color: COURSE_COLORS[0].bg });
    setShowAddCourse(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome, {user.name}! 👋</h1>
          <p className="text-slate-500 dark:text-slate-400">Here's your personal learning space. It's all yours.</p>
        </div>
        <Link to="/app/focus" className="flex items-center gap-2 px-4 py-2 bg-rose-500/10 text-rose-500 rounded-full text-sm font-medium border border-rose-500/20 hover:bg-rose-500/20 transition-colors">
          <Camera className="w-4 h-4 animate-pulse" />
          <span>AI Focus Monitor</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div key={idx} whileHover={{ y: -5 }} className="glass-card flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* My Courses Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">My Courses</h2>
            <Link
              to="/app/courses"
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-bold hover:bg-primary-500 transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Course
            </Link>
          </div>

          {user.courses.length === 0 ? (
            <div className="glass-card text-center py-16 text-slate-500 space-y-4 border-dashed border-2 border-slate-200 dark:border-slate-800">
              <BookOpen className="w-12 h-12 mx-auto opacity-30" />
              <div>
                <p className="font-bold text-lg">No courses yet</p>
                <p className="text-sm">Click "Add Course" to start your learning journey!</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {user.courses.map((course) => (
                <motion.div key={course.id} whileHover={{ y: -5 }} className="glass-card space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${course.color} rounded-xl flex items-center justify-center text-white font-bold text-lg`}>
                      {course.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold">{course.name}</h3>
                      <p className="text-xs text-slate-500">{course.subject}</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className={`h-full ${course.color}`} style={{ width: `${course.progress}%` }}></div>
                    </div>
                  </div>
                  <Link to="/app/quiz" className="text-xs text-primary-500 font-bold hover:underline flex items-center gap-1">
                    Start Quiz <ChevronRight className="w-3 h-3" />
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {/* Quick Feature Links */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <Link to="/app/test" className="glass-card bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/20 flex items-center gap-3 hover:scale-[1.02]">
              <FlaskConical className="w-8 h-8 text-indigo-500" />
              <div>
                <h4 className="font-bold">Test Arena</h4>
                <p className="text-xs text-slate-500">Compete globally & check your rank</p>
              </div>
            </Link>
            <Link to="/app/focus" className="glass-card bg-gradient-to-br from-rose-600/20 to-red-600/20 border-rose-500/20 flex items-center gap-3 hover:scale-[1.02]">
              <Camera className="w-8 h-8 text-rose-500" />
              <div>
                <h4 className="font-bold">Focus Monitor</h4>
                <p className="text-xs text-slate-500">AI eye tracking while studying</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-card h-fit">
          <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
          {user.recentActivity.length === 0 ? (
            <div className="text-center py-10 text-slate-500 space-y-2">
              <AlertCircle className="w-8 h-8 mx-auto opacity-30" />
              <p className="text-sm">No activity yet. Start learning!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {user.recentActivity.map((activity) => (
                <div key={activity.id} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-tight">{activity.title}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {activity.time} • <span className="text-primary-500">{activity.type}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Removed local modal, now routing to /app/courses for full feature set */}
    </div>
  );
};

export default Dashboard;
