import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Play, Trophy, Globe, Clock, Star, CheckCircle2, XCircle, Medal, TrendingUp } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useUser } from '../context/UserContext';

// Global leaderboard mock data (would come from backend in production)
const GLOBAL_LEADERBOARD = [
  { rank: 1, name: 'Arjun Sharma', country: '🇮🇳', score: 9840, badge: '🥇' },
  { rank: 2, name: 'Priya Patel', country: '🇮🇳', score: 9650, badge: '🥈' },
  { rank: 3, name: 'Raj Kumar', country: '🇮🇳', score: 9200, badge: '🥉' },
  { rank: 4, name: 'Siddharth M', country: '🇮🇳', score: 8900, badge: '⭐' },
  { rank: 5, name: 'Ananya Roy', country: '🇮🇳', score: 8700, badge: '⭐' },
  { rank: 6, name: 'Dev Thakur', country: '🇮🇳', score: 8400, badge: '⭐' },
  { rank: 7, name: 'Neha Singh', country: '🇮🇳', score: 8100, badge: '⭐' },
  { rank: 8, name: 'Rahul Verma', country: '🇮🇳', score: 7950, badge: '⭐' },
  { rank: 9, name: 'Kavya Nair', country: '🇮🇳', score: 7800, badge: '⭐' },
  { rank: 10, name: 'Amit Joshi', country: '🇮🇳', score: 7600, badge: '⭐' },
];

const SUBJECTS = ['Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'History', 'Economics'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

const TestArena = () => {
  const { user, addActivity } = useUser();
  const [step, setStep] = useState('home'); // home | setup | active | results | leaderboard
  const [subject, setSubject] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const timerRef = React.useRef(null);

  // Calculate user's global rank based on their score
  const userGlobalRank = totalPoints > 0
    ? GLOBAL_LEADERBOARD.findIndex(e => e.score > totalPoints) + 1 || GLOBAL_LEADERBOARD.length + 1
    : '—';

  const startTest = async () => {
    if (!subject) return toast.error('Please select a subject!');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/quiz', {
        topic: subject,
        difficulty: difficulty
      });
      setQuestions(response.data);
      setStep('active');
      setCurrentIdx(0);
      setAnswers({});
      setScore(0);
      setTimeLeft(response.data.length * 45); // 45 seconds per question
      startTimer(response.data.length * 45);
    } catch (err) {
      // Fallback sample questions if backend not connected
      const fallback = [
        { question: `What is a fundamental concept in ${subject}?`, options: ['Abstraction', 'Randomization', 'Duplication', 'None of the above'], answer: 0 },
        { question: `Which principle is most important in ${subject}?`, options: ['Efficiency', 'Complexity', 'Ambiguity', 'Redundancy'], answer: 0 },
        { question: `In ${subject}, what does optimization mean?`, options: ['Making things faster/better', 'Making things slower', 'Adding more features', 'Removing functionality'], answer: 0 },
        { question: `A key skill in ${subject} is?`, options: ['Problem solving', 'Avoiding problems', 'Ignoring data', 'Guessing'], answer: 0 },
        { question: `Which is a real-world application of ${subject}?`, options: ['Building systems', 'No application', 'Only theoretical', 'Purely mathematical'], answer: 0 },
      ];
      setQuestions(fallback);
      setStep('active');
      setCurrentIdx(0);
      setAnswers({});
      setScore(0);
      setTimeLeft(fallback.length * 45);
      startTimer(fallback.length * 45);
    } finally {
      setIsLoading(false);
    }
  };

  const startTimer = (seconds) => {
    if (timerRef.current) clearInterval(timerRef.current);
    let remaining = seconds;
    timerRef.current = setInterval(() => {
      remaining -= 1;
      setTimeLeft(remaining);
      if (remaining <= 0) {
        clearInterval(timerRef.current);
        finishTest();
      }
    }, 1000);
  };

  const handleAnswer = (idx) => {
    const newAnswers = { ...answers, [currentIdx]: idx };
    setAnswers(newAnswers);
    if (currentIdx + 1 < questions.length) {
      setTimeout(() => setCurrentIdx(currentIdx + 1), 300);
    } else {
      clearInterval(timerRef.current);
      // Calculate score
      let correct = 0;
      questions.forEach((q, i) => {
        if (newAnswers[i] === q.answer) correct++;
      });
      setScore(correct);
      const points = Math.round((correct / questions.length) * 1000 * (difficulty === 'Hard' ? 1.5 : difficulty === 'Medium' ? 1.0 : 0.7));
      setTotalPoints(points);
      setStep('results');
      addActivity({ title: `Completed ${subject} Test (${difficulty})`, type: 'Quiz' });
    }
  };

  const finishTest = () => {
    let correct = 0;
    questions.forEach((q, i) => { if (answers[i] === q.answer) correct++; });
    setScore(correct);
    const points = Math.round((correct / questions.length) * 1000 * (difficulty === 'Hard' ? 1.5 : difficulty === 'Medium' ? 1.0 : 0.7));
    setTotalPoints(points);
    setStep('results');
  };

  const formatTime = (s) => {
    if (!s) return '00:00';
    return `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center">
          <FlaskConical className="text-white w-7 h-7" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Test Arena</h1>
          <p className="text-slate-500">Take AI-generated timed tests and compete globally!</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* HOME */}
        {step === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-indigo-500" /> Start a Test
                </h2>
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-2">Subject</label>
                  <div className="flex flex-wrap gap-2">
                    {SUBJECTS.map(s => (
                      <button key={s} onClick={() => setSubject(s)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all ${subject === s ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-2">Difficulty</label>
                  <div className="flex gap-2">
                    {DIFFICULTIES.map(d => (
                      <button key={d} onClick={() => setDifficulty(d)}
                        className={`flex-1 py-2 rounded-xl border-2 text-sm font-medium transition-all ${difficulty === d ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'border-slate-200 dark:border-slate-800'}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs text-slate-500">
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <p className="font-bold text-base">5</p><p>Questions</p>
                  </div>
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <p className="font-bold text-base">3:45</p><p>Time Limit</p>
                  </div>
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <p className="font-bold text-base">1000</p><p>Max Points</p>
                  </div>
                </div>
                <button onClick={startTest} disabled={isLoading}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 disabled:opacity-50 transition-all">
                  {isLoading ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <><Play className="w-5 h-5 fill-current" /> Start Test</>}
                </button>
              </div>

              {/* My Rank */}
              <div className="glass-card space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" /> Your Standing
                </h2>
                <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white text-center">
                  <p className="text-6xl font-black mb-2">#{userGlobalRank}</p>
                  <p className="text-indigo-200 text-sm">Global Rank</p>
                  <div className="mt-4 pt-4 border-t border-white/20 flex justify-center gap-6 text-sm">
                    <div><p className="font-bold text-xl">{totalPoints}</p><p className="text-indigo-200">Total Points</p></div>
                    <div><p className="font-bold text-xl">{user?.stats?.quizzesPassed || 0}</p><p className="text-indigo-200">Tests Done</p></div>
                  </div>
                </div>
                <button onClick={() => setStep('leaderboard')}
                  className="w-full py-3 glass rounded-xl font-bold hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                  <Globe className="w-5 h-5" /> View Global Leaderboard
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ACTIVE TEST */}
        {step === 'active' && questions.length > 0 && (
          <motion.div key="active" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between glass-card !py-3">
              <span className="font-bold text-sm">Question {currentIdx + 1} of {questions.length}</span>
              <span className={`flex items-center gap-2 font-mono font-bold ${timeLeft <= 30 ? 'text-red-500' : 'text-slate-600 dark:text-slate-400'}`}>
                <Clock className="w-4 h-4" /> {formatTime(timeLeft)}
              </span>
              <span className="text-sm font-medium text-indigo-500">{subject} · {difficulty}</span>
            </div>

            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}></div>
            </div>

            <div className="glass-card">
              <h2 className="text-2xl font-bold mb-8 leading-tight">{questions[currentIdx]?.question}</h2>
              <div className="grid grid-cols-1 gap-3">
                {questions[currentIdx]?.options.map((opt, idx) => (
                  <button key={idx} onClick={() => handleAnswer(idx)}
                    className={`p-5 text-left glass hover:bg-indigo-50 dark:hover:bg-indigo-900/30 border-2 border-transparent hover:border-indigo-500 rounded-2xl transition-all flex items-center justify-between group ${answers[currentIdx] === idx ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30' : ''}`}>
                    <span className="font-medium">{opt}</span>
                    <div className="w-6 h-6 rounded-full border-2 border-slate-300 group-hover:border-indigo-500 flex items-center justify-center shrink-0">
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 scale-0 group-hover:scale-100 transition-transform"></div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* RESULTS */}
        {step === 'results' && (
          <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="glass-card text-center py-10">
              <div className="w-20 h-20 bg-yellow-500/20 text-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Medal className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-bold mb-2">Test Completed!</h2>
              <p className="text-slate-500 mb-8">{subject} · {difficulty} difficulty</p>
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8">
                <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                  <p className="text-3xl font-black text-indigo-600">{score}/{questions.length}</p>
                  <p className="text-xs text-slate-500">Correct</p>
                </div>
                <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                  <p className="text-3xl font-black text-yellow-500">{totalPoints}</p>
                  <p className="text-xs text-slate-500">Points</p>
                </div>
                <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                  <p className="text-3xl font-black text-green-500">#{userGlobalRank}</p>
                  <p className="text-xs text-slate-500">Rank</p>
                </div>
              </div>
              <div className="flex gap-4 max-w-sm mx-auto">
                <button onClick={() => setStep('home')} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500 transition-colors">
                  Try Another
                </button>
                <button onClick={() => setStep('leaderboard')} className="flex-1 py-3 glass rounded-xl font-bold hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                  <Globe className="w-4 h-4" /> Leaderboard
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* GLOBAL LEADERBOARD */}
        {step === 'leaderboard' && (
          <motion.div key="leaderboard" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold flex items-center gap-2"><Globe className="w-6 h-6 text-indigo-500" /> Global Leaderboard</h2>
              <button onClick={() => setStep('home')} className="px-4 py-2 glass rounded-xl text-sm font-bold hover:bg-white/5">← Back</button>
            </div>

            {/* User's position banner */}
            <div className="glass-card bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border-indigo-500/30 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">
                  {user?.avatar}
                </div>
                <div>
                  <p className="font-bold">{user?.name} <span className="text-xs text-indigo-400 font-normal ml-1">· You</span></p>
                  <p className="text-sm text-slate-500">{totalPoints} points</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-black text-indigo-500">#{userGlobalRank}</p>
                <p className="text-xs text-slate-500">Your Rank</p>
              </div>
            </div>

            <div className="glass-card !p-0 overflow-hidden">
              <div className="p-4 border-b dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 grid grid-cols-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <span className="col-span-1">Rank</span>
                <span className="col-span-2">Student</span>
                <span className="col-span-1 text-right">Points</span>
              </div>
              {GLOBAL_LEADERBOARD.map((entry, idx) => (
                <div key={idx} className={`p-4 border-b dark:border-slate-800/50 last:border-0 grid grid-cols-4 items-center ${idx < 3 ? 'bg-yellow-500/5' : ''}`}>
                  <div className="col-span-1 flex items-center gap-2">
                    <span className="text-lg">{entry.badge}</span>
                    <span className="font-bold text-slate-400">#{entry.rank}</span>
                  </div>
                  <div className="col-span-2 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-sm font-bold">
                      {entry.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-sm">{entry.name}</p>
                      <p className="text-xs text-slate-500">{entry.country}</p>
                    </div>
                  </div>
                  <div className="col-span-1 text-right">
                    <span className="font-black text-indigo-600">{entry.score.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TestArena;
