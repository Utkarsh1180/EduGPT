import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Sparkles, BookOpen, Clock, BarChart3, GraduationCap, ChevronRight, Search } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden selection:bg-primary-500/30">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-primary-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px]"></div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight">EduGPT</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Testimonials</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/auth" className="px-6 py-2 rounded-full font-medium hover:text-primary-400 transition-colors">Login</Link>
          <Link to="/auth" className="px-6 py-2 bg-white text-black rounded-full font-bold hover:bg-primary-500 hover:text-white transition-all transform hover:scale-105">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-6 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 text-primary-400 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            <span>Next Generation AI Learning</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
            Master Any Subject <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-indigo-500 to-cyan-400">
              Powered by AI.
            </span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            EduGPT is your ultimate academic companion. From doubt solving to study planners, 
            supercharge your learning experience with our state-of-the-art AI.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/auth" className="w-full sm:w-auto px-10 py-4 bg-primary-600 rounded-full font-bold text-lg hover:bg-primary-500 transition-all transform hover:scale-105 shadow-2xl shadow-primary-600/20">
              Start Learning Now
            </Link>
            <button className="w-full sm:w-auto px-10 py-4 glass rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              Watch Demo <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Feature Preview Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-20 relative"
        >
          <div className="glass rounded-3xl p-4 md:p-8 max-w-5xl mx-auto border-white/10 overflow-hidden">
            <div className="aspect-[16/9] bg-slate-900 rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-transparent"></div>
               <div className="relative z-10 flex flex-col items-center">
                  <Brain className="w-20 h-20 text-primary-500 mb-4 animate-bounce" />
                  <p className="text-slate-400 font-mono">Simulating AI Interface...</p>
               </div>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="relative z-10 py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">Everything you need to excel</h2>
          <p className="text-slate-400">The most comprehensive AI toolkit for modern students.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Brain, title: "Doubt Solving", desc: "Instant answers to complex academic questions with step-by-step logic." },
            { icon: Sparkles, title: "Quiz Generation", desc: "Generate mock exams and MCQs from any topic or textbook." },
            { icon: BookOpen, title: "Notes Generator", desc: "Turn long lectures into concise, high-yield revision notes." },
            { icon: Search, title: "PDF Summarizer", desc: "Upload PDFs and get key takeaways and summaries in seconds." },
            { icon: Clock, title: "Study Planner", desc: "AI-driven schedules tailored to your exams and learning pace." },
            { icon: BarChart3, title: "Progress Tracking", desc: "Visualize your learning journey with detailed performance stats." }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="glass-card bg-slate-900/50 p-8 rounded-3xl border-white/5 hover:bg-slate-900/80"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary-600/20 flex items-center justify-center mb-6">
                <feature.icon className="w-8 h-8 text-primary-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 px-6 text-center text-slate-500">
        <p>© 2026 EduGPT. Built for the future of education.</p>
      </footer>
    </div>
  );
};

export default Landing;
