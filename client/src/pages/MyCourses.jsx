import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, BookOpen, Upload, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { Link } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { toast } from 'react-toastify';

const COURSE_COLORS = [
  { bg: 'bg-blue-500', label: 'Blue' },
  { bg: 'bg-purple-500', label: 'Purple' },
  { bg: 'bg-green-500', label: 'Green' },
  { bg: 'bg-indigo-500', label: 'Indigo' },
  { bg: 'bg-rose-500', label: 'Rose' },
  { bg: 'bg-amber-500', label: 'Amber' },
  { bg: 'bg-cyan-500', label: 'Cyan' },
  { bg: 'bg-teal-500', label: 'Teal' },
];

const MyCourses = () => {
  const { user, addCourse } = useUser();
  const [showAdd, setShowAdd] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [newCourse, setNewCourse] = useState({ name: '', subject: '', color: COURSE_COLORS[0].bg });

  const handleAdd = () => {
    if (!newCourse.name || !newCourse.subject) return;
    addCourse(newCourse);
    setNewCourse({ name: '', subject: '', color: COURSE_COLORS[0].bg });
    setShowAdd(false);
    toast.success('Course added successfully!');
  };

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    
    reader.onload = async (e) => {
      const text = e.target.result;
      try {
        const response = await axios.post('http://localhost:5000/api/parse-coursepack', { text });
        const courses = response.data;
        
        if (Array.isArray(courses)) {
          courses.forEach(course => addCourse(course));
          toast.success(`Found and imported ${courses.length} courses! 🎉`);
          setShowUpload(false);
        } else {
          throw new Error('Invalid AI response');
        }
      } catch (err) {
        console.error(err);
        toast.error('Failed to parse coursepack. Make sure the backend is running and Gemini API key is set.');
      } finally {
        setIsUploading(false);
      }
    };

    // For simplicity in this demo, we read as text. In a real app, use a PDF parser library.
    reader.readAsText(file);
  }, [addCourse]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop, 
    accept: { 'text/plain': ['.txt'], 'application/pdf': ['.pdf'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] },
    multiple: false 
  });

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center">
            <BookOpen className="text-white w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">My Courses</h1>
            <p className="text-slate-500">Manage and track all your custom courses.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowUpload(true)}
            className="px-6 py-3 glass hover:bg-white/10 rounded-2xl font-bold flex items-center gap-2 border border-slate-200 dark:border-slate-800 transition-all"
          >
            <Upload className="w-5 h-5 text-blue-500" /> AI Import Pack
          </button>
          <button
            onClick={() => setShowAdd(true)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all"
          >
            <Plus className="w-5 h-5" /> Add Course
          </button>
        </div>
      </div>

      {user?.courses.length === 0 ? (
        <div className="glass-card text-center py-20 border-dashed border-2 border-slate-200 dark:border-slate-800 space-y-6">
          <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto">
            <BookOpen className="w-10 h-10 text-slate-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2 text-slate-200">No Courses Yet</h2>
            <p className="text-slate-500 max-w-sm mx-auto mb-8">
              Add your first course manually or use the AI Coursepack Uploader to automatically import your university curriculum!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowUpload(true)}
                className="inline-flex items-center gap-2 px-8 py-4 glass rounded-2xl font-bold border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 transition-all"
              >
                <Upload className="w-5 h-5" /> Upload University Coursepack
              </button>
              <button
                onClick={() => setShowAdd(true)}
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20"
              >
                <Plus className="w-5 h-5" /> Add Manual Course
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {user.courses.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -6 }}
              className="glass-card space-y-5 group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 ${course.color} rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg transition-transform group-hover:rotate-12`}>
                  {course.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg leading-tight text-slate-100">{course.name}</h3>
                  <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 font-medium">
                    {course.subject}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Completion</span>
                  <span className="font-bold text-slate-300">{course.progress}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${course.color} transition-all duration-700`} style={{ width: `${course.progress}%` }}></div>
                </div>
              </div>

              <div className="flex gap-2">
                <Link
                  to="/app/quiz"
                  className="flex-1 py-2 text-center text-sm font-bold bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-primary-100 dark:hover:bg-primary-900/20 hover:text-primary-600 transition-all text-slate-400"
                >
                  Take Quiz
                </Link>
                <Link
                  to="/app/notes"
                  className="flex-1 py-2 text-center text-sm font-bold bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-indigo-100 dark:hover:bg-indigo-900/20 hover:text-indigo-600 transition-all text-slate-400"
                >
                  Notes
                </Link>
              </div>
            </motion.div>
          ))}

          <motion.button
            whileHover={{ y: -6 }}
            onClick={() => setShowAdd(true)}
            className="glass-card border-dashed border-2 border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center gap-4 text-slate-400 hover:text-primary-500 hover:border-primary-500/50 transition-all min-h-[220px]"
          >
            <div className="w-14 h-14 rounded-2xl border-2 border-dashed border-current flex items-center justify-center">
              <Plus className="w-7 h-7" />
            </div>
            <span className="font-bold text-lg">Add Manual Course</span>
          </motion.button>
        </div>
      )}

      {/* Manual Add Modal */}
      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-slate-900 rounded-3xl p-8 w-full max-w-md border border-slate-800 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-slate-100">Add New Course</h2>
                <button onClick={() => setShowAdd(false)} className="p-2 hover:bg-slate-800 rounded-xl">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Course Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Data Structures & Algorithms"
                    className="w-full bg-slate-800 border-none rounded-xl py-4 px-4 outline-none focus:ring-2 ring-blue-500/50 text-white"
                    value={newCourse.name}
                    onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Subject</label>
                  <input
                    type="text"
                    placeholder="e.g. Computer Science"
                    className="w-full bg-slate-800 border-none rounded-xl py-4 px-4 outline-none focus:ring-2 ring-blue-500/50 text-white"
                    value={newCourse.subject}
                    onChange={(e) => setNewCourse({ ...newCourse, subject: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Color Theme</label>
                  <div className="flex gap-3 flex-wrap">
                    {COURSE_COLORS.map((c) => (
                      <button
                        key={c.bg}
                        onClick={() => setNewCourse({ ...newCourse, color: c.bg })}
                        className={`w-9 h-9 rounded-full ${c.bg} border-4 transition-all ${newCourse.color === c.bg ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-50'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-10">
                <button onClick={() => setShowAdd(false)} className="flex-1 py-4 rounded-xl border border-slate-700 font-bold hover:bg-slate-800 transition-colors text-slate-300">
                  Cancel
                </button>
                <button onClick={handleAdd} className="flex-1 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20">
                  Add Course
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI Coursepack Upload Modal */}
      <AnimatePresence>
        {showUpload && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-slate-900 rounded-3xl p-8 w-full max-w-2xl border border-slate-800 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"></div>
              
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center">
                    <Upload className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-100">AI Coursepack Import</h2>
                    <p className="text-sm text-slate-500">Upload your university curriculum to auto-import courses.</p>
                  </div>
                </div>
                <button onClick={() => setShowUpload(false)} className="p-2 hover:bg-slate-800 rounded-xl transition-colors">
                  <X className="w-6 h-6 text-slate-500" />
                </button>
              </div>

              {isUploading ? (
                <div className="py-20 flex flex-col items-center justify-center text-center space-y-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full border-4 border-blue-600/20 border-t-blue-600 animate-spin"></div>
                    <Loader2 className="w-10 h-10 text-blue-500 absolute inset-0 m-auto animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-200">AI is Analyzing your Coursepack...</h3>
                    <p className="text-slate-500 mt-2">Extracting subjects, titles, and syllabus details.</p>
                  </div>
                </div>
              ) : (
                <div 
                  {...getRootProps()} 
                  className={`border-4 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer ${
                    isDragActive ? 'border-blue-500 bg-blue-500/10 scale-[0.99]' : 'border-slate-800 hover:border-slate-700 hover:bg-slate-800/30'
                  }`}
                >
                  <input {...getInputProps()} />
                  <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <Upload className="w-10 h-10 text-blue-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-200 mb-2">
                    {isDragActive ? "Drop the file here" : "Drag & drop your coursepack"}
                  </h3>
                  <p className="text-slate-500 mb-6">Support for PDF, DOCX, and TXT files</p>
                  <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20">
                    Select File
                  </button>
                </div>
              )}

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex gap-3 p-4 bg-slate-800/40 rounded-2xl border border-slate-700/50">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <p className="text-xs text-slate-400">Extracts course titles, departments, and course codes automatically.</p>
                </div>
                <div className="flex gap-3 p-4 bg-slate-800/40 rounded-2xl border border-slate-700/50">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                  <p className="text-xs text-slate-400">For best results, upload files with clear headings and course lists.</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyCourses;
