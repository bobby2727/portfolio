import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const API_RESPONSES = {
  default: "I'm PALNATI's AI Assistant. How can I help you explore his DevOS?",
  projects: "Palnati has three flagship projects. HackNext (A hackathon platform), The Golden Spoon (Food Ordering), and an E-Commerce Platform. Check the Projects module for details.",
  skills: "His core stack includes Python, JavaScript, React, Node.js, and Gen AI integration. He specializes in Data Engineering (Pandas, ETL) and Full-Stack scalable systems.",
  contact: "You can reach out via the Transmission Uplink below, or directly at palnatibhargav436@gmail.com and +91 8247723682. He is actively seeking new opportunities.",
  experience: "He recently completed an intensive Full-Stack Bootcamp and was a finalist in a major Data Engineering Hackathon."
};

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "System initialized. I am the DevOS AI Guide. How can I assist you?", sender: 'ai' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    // Listen for custom event from Hero button
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener('openAIChat', handleOpenChat);
    return () => window.removeEventListener('openAIChat', handleOpenChat);
  }, []);

  const handleAction = (type) => {
    if (isTyping) return;
    
    let userMsg = "";
    let aiResponse = "";
    
    if (type === 'projects') {
      userMsg = "Show me the projects.";
      aiResponse = API_RESPONSES.projects;
    } else if (type === 'skills') {
      userMsg = "What are his core skills?";
      aiResponse = API_RESPONSES.skills;
    } else if (type === 'contact') {
      userMsg = "How do I contact him?";
      aiResponse = API_RESPONSES.contact;
    }

    setMessages(prev => [...prev, { text: userMsg, sender: 'user' }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { text: aiResponse, sender: 'ai' }]);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-16 right-0 w-[90vw] max-w-[380px] bg-black/80 backdrop-blur-xl border border-cyan-500/30 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.15)] flex flex-col"
          >
            {/* Header */}
            <div className="bg-cyan-950/40 border-b border-cyan-500/30 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-cyan-900 overflow-hidden">
                  <div className="absolute inset-0 bg-cyan-400 animate-pulse opacity-50 blur-[10px]" />
                  <span className="text-xs text-cyan-200 relative z-10 font-mono font-bold">AI</span>
                </div>
                <div>
                  <h3 className="text-cyan-100 font-semibold text-sm">DevOS Assistant</h3>
                  <p className="text-cyan-500/70 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 block" /> Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Chat Area */}
            <div ref={chatRef} className="h-80 overflow-y-auto p-4 space-y-4 font-sans text-sm">
              {messages.map((msg, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: msg.sender === 'user' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={idx} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`p-3 max-w-[85%] rounded-2xl ${
                    msg.sender === 'user' 
                      ? 'bg-cyan-600/20 border border-cyan-500/30 text-cyan-50 rounded-br-none' 
                      : 'bg-white/5 border border-white/10 text-slate-200 rounded-bl-none'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 p-3 rounded-2xl rounded-bl-none flex gap-1 items-center">
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="p-4 bg-black/50 border-t border-white/10 flex flex-wrap gap-2">
              <button onClick={() => handleAction('projects')} disabled={isTyping} className="text-xs px-3 py-1.5 bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 rounded-full text-cyan-200 transition-colors disabled:opacity-50">Show Projects</button>
              <button onClick={() => handleAction('skills')} disabled={isTyping} className="text-xs px-3 py-1.5 bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 rounded-full text-cyan-200 transition-colors disabled:opacity-50">Skills</button>
              <button onClick={() => handleAction('contact')} disabled={isTyping} className="text-xs px-3 py-1.5 bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 rounded-full text-cyan-200 transition-colors disabled:opacity-50">Contact info</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-600 to-purple-800 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] hover:scale-105 transition-all text-2xl group border border-cyan-400/50 z-50 relative"
      >
        <div className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-20 pointer-events-none" />
        <span className="group-hover:rotate-12 transition-transform">🤖</span>
      </button>
    </div>
  );
};

export default AIAssistant;
