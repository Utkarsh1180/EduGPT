import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { motion } from 'framer-motion';

import { UserProvider, useUser } from './context/UserContext';
import { FocusProvider, useFocus } from './context/FocusContext';

// Pages
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import ChatAssistant from './pages/ChatAssistant';
import QuizGenerator from './pages/QuizGenerator';
import NotesGenerator from './pages/NotesGenerator';
import PDFSummary from './pages/PDFSummary';
import StudyPlanner from './pages/StudyPlanner';
import Profile from './pages/Profile';
import Auth from './pages/Auth';
import FocusMonitor from './pages/FocusMonitor';
import TestArena from './pages/TestArena';
import MyCourses from './pages/MyCourses';

// Components
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

const MiniVideo = ({ stream }) => {
  const ref = useRef();
  useEffect(() => {
    if (ref.current && stream) ref.current.srcObject = stream;
  }, [stream]);
  return <video ref={ref} autoPlay muted playsInline className="w-full h-full object-cover" />;
};

function AppInner() {
  const { user } = useUser();
  const { isActive, currentStatus, stream } = useFocus();
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(true);

  const isOnFocusPage = location.pathname === '/app/focus';

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<Auth />} />

      <Route
        path="/app/*"
        element={
          user ? (
            <div className="flex h-screen overflow-hidden">
              <Sidebar />
              <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
                <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50 dark:bg-slate-950 relative">
                  <Routes>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="courses" element={<MyCourses />} />
                    <Route path="chat" element={<ChatAssistant />} />
                    <Route path="quiz" element={<QuizGenerator />} />
                    <Route path="notes" element={<NotesGenerator />} />
                    <Route path="pdf" element={<PDFSummary />} />
                    <Route path="planner" element={<StudyPlanner />} />
                    <Route path="focus" element={<FocusMonitor />} />
                    <Route path="test" element={<TestArena />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="*" element={<Navigate to="dashboard" />} />
                  </Routes>

                  {/* Persistent Mini Monitor Overlay */}
                  {isActive && !isOnFocusPage && (
                    <motion.div 
                      drag
                      dragConstraints={{ left: -1200, right: 0, top: -700, bottom: 0 }}
                      className="fixed bottom-6 right-6 w-48 h-32 rounded-2xl overflow-hidden shadow-2xl border-2 border-rose-500 z-50 bg-black group cursor-move"
                    >
                      <MiniVideo stream={stream} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2 pointer-events-none">
                        <span className="text-[10px] text-white font-bold uppercase tracking-tighter">AI Monitoring Active</span>
                      </div>
                      {currentStatus !== 'focused' && (
                        <div className="absolute inset-0 bg-rose-500/20 animate-pulse border-2 border-rose-500 rounded-2xl pointer-events-none"></div>
                      )}
                    </motion.div>
                  )}
                </main>
              </div>
            </div>
          ) : (
            <Navigate to="/auth" />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <FocusProvider>
      <UserProvider>
        <Router>
          <div className="min-h-screen transition-colors duration-300">
            <ToastContainer position="top-right" autoClose={3000} theme="dark" />
            <AppInner />
          </div>
        </Router>
      </UserProvider>
    </FocusProvider>
  );
}

export default App;
