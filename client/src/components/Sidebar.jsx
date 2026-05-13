import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  BrainCircuit, 
  FileText, 
  Search, 
  Calendar, 
  UserCircle,
  GraduationCap,
  LogOut,
  Camera,
  FlaskConical,
  BookOpen
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useUser } from '../context/UserContext';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Sidebar = () => {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/app/dashboard' },
    { icon: BookOpen, label: 'My Courses', path: '/app/courses' },
    { icon: MessageSquare, label: 'AI Chat', path: '/app/chat' },
    { icon: BrainCircuit, label: 'Quiz Gen', path: '/app/quiz' },
    { icon: FileText, label: 'Notes Gen', path: '/app/notes' },
    { icon: Search, label: 'PDF Summary', path: '/app/pdf' },
    { icon: Calendar, label: 'Study Planner', path: '/app/planner' },
    { icon: Camera, label: 'Focus Monitor', path: '/app/focus', highlight: true },
    { icon: FlaskConical, label: 'Test Arena', path: '/app/test', highlight: true },
    { icon: UserCircle, label: 'Profile', path: '/app/profile' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="w-64 glass h-full border-r flex flex-col py-6 px-4 overflow-y-auto">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">EduGPT</h1>
          <span className="text-[10px] text-primary-500 font-bold uppercase tracking-widest">v2.1 AI Active</span>
        </div>
      </div>

      {/* User mini profile */}
      {user && (
        <div className="flex items-center gap-3 px-3 py-3 mb-6 bg-slate-100/50 dark:bg-slate-800/50 rounded-2xl">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white font-bold shrink-0">
            {user.avatar}
          </div>
          <div className="overflow-hidden">
            <p className="font-bold text-sm truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>
        </div>
      )}

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 group",
              isActive 
                ? "bg-primary-600 text-white shadow-lg shadow-primary-600/20" 
                : item.highlight
                  ? "text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50"
            )}
          >
            <item.icon className="w-5 h-5 shrink-0" />
            <span className="font-medium text-sm">{item.label}</span>
            {item.highlight && (
              <span className="ml-auto text-xs bg-rose-500/20 text-rose-500 px-1.5 py-0.5 rounded-full font-bold">NEW</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-slate-200 dark:border-slate-800 pt-4">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
