import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -100; // Account for fixed header height
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#030014]/70 backdrop-blur-lg border-b border-white/5 py-4 shadow-2xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer text-xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-80 transition-opacity"
        >
          PB
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('about')} className="text-sm font-medium tracking-wide text-slate-300 hover:text-white transition-colors">About</button>
          <button onClick={() => scrollToSection('skills')} className="text-sm font-medium tracking-wide text-slate-300 hover:text-white transition-colors">Skills</button>
          <button onClick={() => scrollToSection('projects')} className="text-sm font-medium tracking-wide text-slate-300 hover:text-white transition-colors">Projects</button>
          <button onClick={() => scrollToSection('journey')} className="text-sm font-medium tracking-wide text-slate-300 hover:text-white transition-colors">Journey</button>
        </nav>

        <button 
          onClick={() => scrollToSection('contact')}
          className="hidden md:block px-6 py-2 text-sm font-semibold tracking-wide text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)]"
        >
          Contact Me
        </button>
        
        {/* Mobile Menu Icon */}
        <button className="md:hidden text-slate-300">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </motion.header>
  );
};

export default Navbar;
