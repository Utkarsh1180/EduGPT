import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Search, Upload, FileText, X, Check, Sparkles, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { toast } from 'react-toastify';
import axios from 'axios';

const PDFSummary = () => {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const onDrop = useCallback(acceptedFiles => {
    const droppedFile = acceptedFiles[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile);
      toast.success("PDF uploaded successfully!");
    } else {
      toast.error("Please upload a valid PDF file.");
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    multiple: false
  });

  const generateSummary = async () => {
    if (!file) return toast.error("Please upload a file first!");
    setIsLoading(true);

    try {
      // In a real app, you'd send the actual file using FormData
      // For this demo, we'll simulate sending the text content
      const response = await axios.post('http://localhost:5000/api/summary', {
        text: `Extracted content from ${file.name}: Distributed systems are a collection of independent computers that appears to its users as a single coherent system. They are essential for modern cloud computing...`
      });
      setSummary(response.data.summary);
      setIsLoading(false);
      toast.success("Summary generated!");
    } catch (err) {
      toast.error("Failed to summarize PDF: " + (err.response?.data?.error || err.message));
      setIsLoading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setSummary('');
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-cyan-600 flex items-center justify-center">
          <Search className="text-white w-7 h-7" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">PDF Summarizer</h1>
          <p className="text-slate-500">Upload long research papers or notes and get instant summaries.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-6">
          {!file ? (
            <div 
              {...getRootProps()} 
              className={`h-80 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center p-10 cursor-pointer transition-all ${
                isDragActive ? 'border-cyan-500 bg-cyan-500/10' : 'border-slate-200 dark:border-slate-800 hover:border-cyan-500/50'
              }`}
            >
              <input {...getInputProps()} />
              <div className="w-20 h-20 bg-cyan-500/10 rounded-full flex items-center justify-center mb-6">
                <Upload className="w-10 h-10 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Click or Drag PDF here</h3>
              <p className="text-slate-500 text-sm text-center">Only PDF files are supported. Maximum size: 10MB</p>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card relative border-cyan-500/30"
            >
              <button 
                onClick={removeFile}
                className="absolute top-4 right-4 p-1 hover:bg-red-50 dark:hover:bg-red-950/20 text-slate-400 hover:text-red-500 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center">
                  <FileText className="w-8 h-8 text-cyan-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg truncate max-w-[200px]">{file.name}</h3>
                  <p className="text-sm text-slate-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-8 text-green-500 text-sm font-medium">
                <Check className="w-4 h-4" /> Ready for summarization
              </div>
              <button
                onClick={generateSummary}
                disabled={isLoading}
                className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/20"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Summarize PDF
                  </>
                )}
              </button>
            </motion.div>
          )}

          <div className="glass-card bg-slate-900/5 dark:bg-white/5 border-none p-6">
            <h4 className="font-bold mb-4">How it works?</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 flex items-center justify-center text-xs shrink-0 font-bold">1</span>
                <span>Our AI reads the text from your uploaded PDF.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 flex items-center justify-center text-xs shrink-0 font-bold">2</span>
                <span>It identifies key themes, definitions, and conclusions.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 flex items-center justify-center text-xs shrink-0 font-bold">3</span>
                <span>Generates a structured summary for quick revision.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Summary Output */}
        <div className="h-full min-h-[400px]">
          {summary ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card h-full border-cyan-500/20 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b dark:border-slate-800">
                <h2 className="font-bold text-lg">AI-Generated Summary</h2>
                <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500">
                  <Download className="w-5 h-5" />
                </button>
              </div>
              <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed">
                <ReactMarkdown>{summary}</ReactMarkdown>
              </div>
            </motion.div>
          ) : (
            <div className="glass-card h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-4 border-dashed">
              <Sparkles className="w-12 h-12 opacity-20" />
              <p className="max-w-[200px]">Upload a PDF and click summarize to see results here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PDFSummary;
