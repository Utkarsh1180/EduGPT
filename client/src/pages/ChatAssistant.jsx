import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, Code, BookOpen, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import axios from 'axios';

const ChatAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! I'm your EduGPT AI tutor. How can I help you with your studies today? You can ask me to explain concepts, solve problems, or help with coding!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Mocking API call for now - replace with actual backend call
      const response = await axios.post('http://localhost:5000/api/chat', {
        message: input,
        history: messages
      });
      
      const aiMessage = { role: 'assistant', content: response.data.response };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Sorry, I'm having some trouble connecting to my brain right now. Please make sure the backend server is running!" 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">AI Chat Assistant</h1>
            <p className="text-xs text-slate-500">Powered by Gemini AI</p>
          </div>
        </div>
        <button 
          onClick={() => setMessages([messages[0]])}
          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
          title="Clear Chat"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto glass rounded-2xl p-4 md:p-6 mb-4 space-y-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center ${
                msg.role === 'user' ? 'bg-primary-600' : 'bg-slate-200 dark:bg-slate-800'
              }`}>
                {msg.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-primary-600" />}
              </div>
              <div className={`p-4 rounded-2xl ${
                msg.role === 'user' 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20' 
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
              }`}>
                <div className="prose dark:prose-invert max-w-none text-sm md:text-base">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-4 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary-600" />
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex gap-2">
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="relative">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Ask me anything... (e.g. 'Explain Newton's 2nd Law')"
          className="w-full glass rounded-2xl py-4 pl-6 pr-24 focus:ring-2 ring-primary-500/50 outline-none resize-none min-h-[60px] max-h-[200px]"
          rows={1}
        />
        <div className="absolute right-3 bottom-3 flex items-center gap-2">
           <button className="p-2 text-slate-400 hover:text-primary-500 transition-colors">
             <Code className="w-5 h-5" />
           </button>
           <button 
             onClick={handleSend}
             disabled={isLoading || !input.trim()}
             className="bg-primary-600 text-white p-2 rounded-xl hover:bg-primary-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
           >
             <Send className="w-5 h-5" />
           </button>
        </div>
      </div>
      
      {/* Suggestions */}
      <div className="flex flex-wrap gap-2 mt-4 overflow-x-auto pb-2">
        {['Solve a math problem', 'Explain recursion', 'Summarize notes', 'Create a quiz'].map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => setInput(suggestion)}
            className="px-4 py-1.5 glass rounded-full text-xs font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatAssistant;
