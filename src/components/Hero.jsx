import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const roles = [
  "Data Engineer",
  "Full Stack Developer",
  "Automation Specialist",
  "AI Enthusiast"
];

const Hero = () => {
  const [currentRole, setCurrentRole] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeSpeed = isDeleting ? 40 : 80;
    const currentString = roles[roleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting && currentRole === currentString) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && currentRole === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        const nextChars = isDeleting 
          ? currentString.substring(0, currentRole.length - 1)
          : currentString.substring(0, currentRole.length + 1);
        setCurrentRole(nextChars);
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [currentRole, isDeleting, roleIndex]);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center md:items-start text-center md:text-left pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full relative z-10"
      >
        <span className="text-cyan-400 font-mono tracking-widest text-sm md:text-base mb-4 block">
          BUILDING SCALABLE DATA SYSTEMS
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 leading-tight">
          PALNATI <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
            BHARGAV
          </span>
        </h1>
        
        <div className="text-xl md:text-3xl text-slate-300 font-medium h-10 mb-10 flex items-center justify-center md:justify-start">
          <span>{currentRole}</span>
          <motion.span 
            animate={{ opacity: [1, 0] }} 
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="w-1 h-8 bg-cyan-400 ml-2 block"
          />
        </div>

        <motion.div 
          className="flex flex-wrap gap-4 justify-center md:justify-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="px-8 py-3 bg-white text-black hover:bg-cyan-400 hover:text-black font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]">
            Explore Projects
          </a>
          <button onClick={() => window.dispatchEvent(new Event('openAIChat'))} className="px-8 py-3 bg-white/5 border border-white/10 hover:border-cyan-500/50 text-white font-semibold rounded-full transition-all duration-300 hover:bg-white/10 backdrop-blur-md flex items-center gap-2">
            <span className="text-cyan-400">🤖</span> Talk to AI Assistant
          </button>
        </motion.div>
      </motion.div>

      {/* Hero Orbs */}
      <motion.div 
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-[20%] right-[10%] w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px] hidden md:block pointer-events-none"
      />
      <motion.div 
        animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[20%] left-[10%] w-72 h-72 bg-purple-500/20 rounded-full blur-[80px] hidden md:block pointer-events-none"
      />
    </section>
  );
};

export default Hero;
