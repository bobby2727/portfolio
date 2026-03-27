import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CaseStudy from './components/CaseStudy';
import AIInsights from './components/AIInsights';
import Journey from './components/Journey';
import Contact from './components/Contact';
import AIAssistant from './components/AIAssistant';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen w-full bg-[#030014] text-slate-200 selection:bg-cyan-500/30 overflow-x-hidden pt-24 font-sans antialiased">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col relative"
          >
            {/* Ambient Background Glows */}
            <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none" />
            
            <Navbar />
            
            <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col gap-32 pb-32">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <CaseStudy />
              <AIInsights />
              <Journey />
              <Contact />
            </main>
            
            <AIAssistant />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
