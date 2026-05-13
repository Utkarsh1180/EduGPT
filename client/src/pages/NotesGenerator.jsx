import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Sparkles, Download, Copy, Printer, Save } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { toast } from 'react-toastify';
import axios from 'axios';

const NotesGenerator = () => {
  const [topic, setTopic] = useState('');
  const [type, setType] = useState('Summary');
  const [generatedNotes, setGeneratedNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const generateNotes = async () => {
    if (!topic) return toast.error("Please enter a topic!");
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/notes', {
        topic: topic,
        type: type
      });
      setGeneratedNotes(response.data.notes);
      setIsLoading(false);
      toast.success("Notes generated successfully!");
    } catch (err) {
      toast.error("Failed to generate notes: " + (err.response?.data?.error || err.message));
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedNotes);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center">
          <FileText className="text-white w-7 h-7" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Smart Notes Generator</h1>
          <p className="text-slate-500">Transform topics into beautiful, organized study notes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Settings Panel */}
        <div className="space-y-6">
          <div className="glass-card">
            <h2 className="text-lg font-bold mb-6">Configuration</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Topic or Subject</label>
                <textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. World War II, Photosynthesis process..."
                  className="w-full bg-slate-100 dark:bg-slate-800/50 border-none rounded-xl py-3 px-4 focus:ring-2 ring-purple-500 outline-none resize-none h-32"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Note Type</label>
                <div className="grid grid-cols-1 gap-2">
                  {['Summary', 'Detailed Notes', 'Exam Revision', 'Flashcard Style'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setType(t)}
                      className={`py-2 px-4 rounded-xl text-left text-sm transition-all ${
                        type === t 
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' 
                        : 'bg-slate-100 dark:bg-slate-800/50 hover:bg-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={generateNotes}
                disabled={isLoading}
                className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 mt-4 shadow-lg shadow-purple-600/20"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Notes
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="glass-card bg-indigo-600/5 border-indigo-500/20">
            <h3 className="font-bold flex items-center gap-2 text-indigo-600 dark:text-indigo-400 mb-2">
              <Sparkles className="w-4 h-4" /> Pro Tip
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              For better results, try to be specific. Instead of "History", try "Social and economic impacts of the Industrial Revolution".
            </p>
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-2">
          {generatedNotes ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card h-full flex flex-col"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b dark:border-slate-800">
                <h2 className="font-bold">Generated Content</h2>
                <div className="flex items-center gap-2">
                  <button onClick={copyToClipboard} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500" title="Copy">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500" title="Download PDF">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500" title="Print">
                    <Printer className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 prose dark:prose-invert max-w-none">
                <ReactMarkdown>{generatedNotes}</ReactMarkdown>
              </div>
            </motion.div>
          ) : (
            <div className="glass-card h-[500px] flex flex-col items-center justify-center text-center text-slate-500 space-y-4">
              <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <FileText className="w-10 h-10" />
              </div>
              <div>
                <p className="text-lg font-bold">No notes generated yet</p>
                <p className="text-sm max-w-xs mx-auto">Fill in the topic and click generate to see your smart notes here.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotesGenerator;
