import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Play, Settings2, CheckCircle2, XCircle, Timer, Award, AlertTriangle } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useFocus } from '../context/FocusContext';

const QuizGenerator = () => {
  const [step, setStep] = useState('setup'); // setup, active, results
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const { currentStatus, isActive } = useFocus();

  const isDistracted = isActive && currentStatus !== 'focused' && currentStatus !== 'ready';

  const generateQuiz = async () => {
    if (!topic) return toast.error("Please enter a topic!");
    setIsLoading(true);
    
    try {
      const response = await axios.post('http://localhost:5000/api/quiz', {
        topic: topic,
        difficulty: difficulty
      });
      setQuestions(response.data);
      setStep('active');
      setIsLoading(false);
    } catch (err) {
      toast.error("Failed to generate quiz: " + (err.response?.data?.error || err.message));
      setIsLoading(false);
    }
  };

  const handleAnswer = (selectedIdx) => {
    if (selectedIdx === questions[currentIndex].answer) {
      setScore(score + 1);
      toast.success("Correct!", { autoClose: 500 });
    } else {
      toast.error(`Wrong! Correct answer was: ${questions[currentIndex].options[questions[currentIndex].answer]}`, { autoClose: 1000 });
    }

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setStep('results');
    }
  };

  const reset = () => {
    setStep('setup');
    setScore(0);
    setCurrentIndex(0);
    setTopic('');
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center">
          <BrainCircuit className="text-white w-7 h-7" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">AI Quiz Generator</h1>
          <p className="text-slate-500">Test your knowledge with custom AI-generated quizzes.</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 'setup' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-card space-y-8"
          >
            <div className="space-y-4">
              <label className="block font-bold text-lg">What do you want to be tested on?</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Operating Systems, photosynthesis, JavaScript..."
                className="w-full bg-slate-100 dark:bg-slate-800/50 border-none rounded-2xl py-4 px-6 focus:ring-2 ring-indigo-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block font-bold">Difficulty</label>
                <div className="flex gap-2">
                  {['Easy', 'Medium', 'Hard'].map((d) => (
                    <button
                      key={d}
                      onClick={() => setDifficulty(d)}
                      className={`flex-1 py-2 rounded-xl border-2 transition-all ${
                        difficulty === d 
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' 
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <label className="block font-bold">Quiz Features</label>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 px-4 py-2 glass rounded-xl text-sm opacity-50">
                    <Timer className="w-4 h-4" /> Timer (Soon)
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 glass rounded-xl text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500" /> MCQs
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={generateQuiz}
              disabled={isLoading}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-lg shadow-indigo-600/20"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  Generate Quiz
                </>
              )}
            </button>
          </motion.div>
        )}

        {step === 'active' && (
          <motion.div
            key="active"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-end mb-2">
              <p className="text-sm font-bold text-indigo-500 uppercase tracking-wider">Question {currentIndex + 1} of {questions.length}</p>
              <p className="text-sm text-slate-500">Topic: {topic}</p>
            </div>
            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-600 transition-all duration-500" 
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            <div className="glass-card relative overflow-hidden">
              <AnimatePresence>
                {isDistracted && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-10 bg-rose-600/90 backdrop-blur-sm flex flex-col items-center justify-center text-white p-8 text-center"
                  >
                    <AlertTriangle className="w-16 h-16 mb-4 animate-bounce" />
                    <h3 className="text-2xl font-bold mb-2">Focus Lost!</h3>
                    <p>The AI detected you've lost focus. Look at the screen and open your eyes to continue the quiz.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <h2 className="text-2xl font-bold mb-8 leading-tight">{questions[currentIndex].question}</h2>
              <div className="grid grid-cols-1 gap-4">
                {questions[currentIndex].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    className="p-5 text-left glass hover:bg-indigo-50 dark:hover:bg-indigo-900/30 border-2 border-transparent hover:border-indigo-500 transition-all rounded-2xl flex items-center justify-between group"
                  >
                    <span className="font-medium">{option}</span>
                    <div className="w-6 h-6 rounded-full border-2 border-slate-300 group-hover:border-indigo-500 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 scale-0 group-hover:scale-100 transition-transform"></div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {step === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card text-center py-12"
          >
            <div className="w-20 h-20 bg-yellow-500/20 text-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
            <p className="text-slate-500 mb-8">You've done a great job testing your knowledge.</p>
            
            <div className="text-6xl font-black text-indigo-600 mb-10">
              {score} / {questions.length}
            </div>

            <div className="flex gap-4 max-w-sm mx-auto">
              <button
                onClick={reset}
                className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold"
              >
                Try Another
              </button>
              <button
                className="flex-1 py-3 glass rounded-xl font-bold"
              >
                Share Result
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuizGenerator;
