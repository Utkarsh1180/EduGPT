import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Plus, Clock, Target, CheckCircle, ChevronRight, TrendingUp } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';

const StudyPlanner = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Revise Machine Learning Chapter 4', time: '10:00 AM', completed: true, category: 'CS' },
    { id: 2, title: 'Complete Math Assignment', time: '02:00 PM', completed: false, category: 'Math' },
    { id: 3, title: 'Read Research Paper on LLMs', time: '04:30 PM', completed: false, category: 'Research' },
  ]);

  const [newTask, setNewTask] = useState('');

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    const task = tasks.find(t => t.id === id);
    if (!task.completed) toast.success("Task completed!");
  };

  const addTask = () => {
    if (!newTask) return;
    setTasks([...tasks, { id: Date.now(), title: newTask, time: 'Flexible', completed: false, category: 'General' }]);
    setNewTask('');
    toast.success("Task added!");
  };

  const categories = [
    { label: 'Completed', value: tasks.filter(t => t.completed).length, total: tasks.length, color: 'bg-green-500' },
    { label: 'Pending', value: tasks.filter(t => !t.completed).length, total: tasks.length, color: 'bg-yellow-500' },
  ];

  const generateRoadmap = async () => {
    toast.info("Generating your personalized AI roadmap...");
    try {
      const response = await axios.post('http://localhost:5000/api/planner', {
        goal: "Master " + (tasks[0]?.category || "General Studies"),
        duration: "2 weeks"
      });
      // For demo, we'll alert the roadmap content as a mockup of "notes"
      setTasks([...tasks, { id: Date.now(), title: "Check AI Roadmap in Notes", time: "Now", completed: false, category: "AI" }]);
      toast.success("AI Roadmap generated! Check your dashboard.");
    } catch (err) {
      toast.error("Failed to generate roadmap");
    }
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-600 flex items-center justify-center">
            <Calendar className="text-white w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Study Planner</h1>
            <p className="text-slate-500">Organize your study sessions and track your goals.</p>
          </div>
        </div>
        <button 
          onClick={generateRoadmap}
          className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-rose-600/20 transition-all"
        >
          <TrendingUp className="w-5 h-5" />
          Generate AI Roadmap
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stats and Goals */}
        <div className="space-y-6">
          <div className="glass-card">
            <h2 className="font-bold mb-6 flex items-center gap-2">
              <Target className="w-5 h-5 text-rose-500" /> Daily Progress
            </h2>
            <div className="space-y-6">
              {categories.map((cat, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-500">{cat.label}</span>
                    <span className="font-bold">{cat.value} / {cat.total}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full ${cat.color}`} style={{ width: `${(cat.value / cat.total) * 100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none">
            <h3 className="text-lg font-bold mb-4">Study Streak</h3>
            <div className="flex items-center gap-4">
              <div className="text-4xl font-black text-rose-500">12</div>
              <div className="text-sm text-slate-400">Days consistent learning! Keep going.</div>
            </div>
            <div className="mt-6 flex gap-2">
              {[1, 1, 1, 1, 1, 1, 0].map((day, i) => (
                <div key={i} className={`h-1.5 flex-1 rounded-full ${day ? 'bg-rose-500' : 'bg-slate-700'}`}></div>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Column: Task List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card flex items-center gap-4 p-4">
            <div className="flex-1 relative">
              <Plus className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTask()}
                placeholder="Add a new study task..."
                className="w-full bg-slate-100 dark:bg-slate-800/50 border-none rounded-xl py-3 pl-12 pr-4 focus:ring-2 ring-rose-500 outline-none"
              />
            </div>
            <button 
              onClick={addTask}
              className="px-6 py-3 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl font-bold text-sm"
            >
              Add
            </button>
          </div>

          <div className="space-y-4">
            <h2 className="font-bold text-lg px-2">Today's Schedule</h2>
            {tasks.map((task, idx) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`glass-card flex items-center justify-between p-4 ${task.completed ? 'opacity-60' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => toggleTask(task.id)}
                    className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                      task.completed ? 'bg-green-500 border-green-500' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {task.completed && <CheckCircle className="w-4 h-4 text-white" />}
                  </button>
                  <div>
                    <h4 className={`font-bold ${task.completed ? 'line-through text-slate-500' : ''}`}>{task.title}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs flex items-center gap-1 text-slate-500">
                        <Clock className="w-3 h-3" /> {task.time}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 font-bold uppercase">
                        {task.category}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-slate-600 transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyPlanner;
