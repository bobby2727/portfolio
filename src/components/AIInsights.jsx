import React from 'react';
import { motion } from 'framer-motion';

const AIInsights = () => {
  return (
    <section id="ai-insights" className="py-20 relative z-10 w-full border-t border-slate-800/50 mt-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <span className="text-cyan-400 font-mono text-lg md:text-xl">05.</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
            DevOS Analytics <span className="bg-cyan-500/20 text-cyan-400 text-xs px-2 py-1 rounded-full border border-cyan-500/50 mt-1 font-mono uppercase tracking-widest leading-none">AI Generated</span>
          </h2>
          <div className="h-px bg-slate-800 flex-1 ml-4 hidden md:block" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 font-mono">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#05050f] border border-cyan-500/20 p-6 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl pointer-events-none">💪</div>
            <h4 className="text-cyan-400 font-bold mb-4 tracking-widest text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" /> STRENGTHS
            </h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="border-l-2 border-cyan-500/30 pl-3">Exceptional ability to bridge Data Engineering with Frontend architectures.</li>
              <li className="border-l-2 border-cyan-500/30 pl-3">Strong fundamental grasp of scalable database schemas.</li>
              <li className="border-l-2 border-cyan-500/30 pl-3">High adaptability in integrating GenAI tooling into legacy systems.</li>
            </ul>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#05050f] border border-purple-500/20 p-6 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl pointer-events-none">🚀</div>
            <h4 className="text-purple-400 font-bold mb-4 tracking-widest text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" /> HIGHLIGHTS
            </h4>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="bg-purple-900/10 p-3 rounded border border-purple-500/10">
                <span className="block text-purple-300 font-bold mb-1">HackNext</span>
                Built robust role-based auth and concurrent write schemas.
              </div>
              <div className="bg-purple-900/10 p-3 rounded border border-purple-500/10">
                <span className="block text-purple-300 font-bold mb-1">ETL Automation</span>
                Automated large-scale data cleaning pipelines reliably.
              </div>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#05050f] border border-green-500/20 p-6 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl pointer-events-none">🎯</div>
            <h4 className="text-green-400 font-bold mb-4 tracking-widest text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> RECOMMENDED ROLES
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-green-900/10 p-2 rounded text-green-100 text-sm border border-green-500/20">
                <span>Data Engineer</span>
                <span className="text-green-500">98% Match</span>
              </div>
              <div className="flex justify-between items-center bg-green-900/10 p-2 rounded text-green-100 text-sm border border-green-500/20">
                <span>Full-Stack Engineer</span>
                <span className="text-green-500">95% Match</span>
              </div>
              <div className="flex justify-between items-center bg-green-900/10 p-2 rounded text-green-100 text-sm border border-green-500/20">
                <span>GenAI Integration</span>
                <span className="text-green-500">92% Match</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default AIInsights;
