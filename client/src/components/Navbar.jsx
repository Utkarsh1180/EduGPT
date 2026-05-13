import React from 'react';
import { Sun, Moon, Bell, Search } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Navbar = ({ toggleDarkMode, isDarkMode }) => {
  const { user } = useUser();

  return (
    <nav className="h-16 glass border-b flex items-center justify-between px-6 z-10">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search for subjects, notes, quizzes..."
            className="w-full bg-slate-100 dark:bg-slate-800/50 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 ring-primary-500/50 outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        
        <button className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative">
          <Bell className="w-5 h-5" />
        </button>

        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold">{user?.name || 'Student'}</p>
            <p className="text-xs text-slate-500">Student</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-500 to-indigo-600 flex items-center justify-center text-white font-bold">
            {user?.avatar || 'U'}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
