import React from 'react';
import { motion } from 'framer-motion';

const CaseStudy = () => {
  return (
    <section id="case-study" className="py-20 relative z-10 w-full">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <span className="text-cyan-400 font-mono text-lg md:text-xl">04.</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Architecture Deep Dive
          </h2>
          <div className="h-px bg-slate-800 flex-1 ml-4 hidden md:block" />
        </div>

        <div className="bg-[#0a0a0f] border border-slate-800 rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(34,211,238,0.05)]">
          <div className="bg-gradient-to-r from-purple-900/40 to-cyan-900/40 border-b border-slate-800 p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px] pointer-events-none" />
            <h3 className="text-sm font-bold tracking-widest text-cyan-400 mb-2 font-mono">CASE STUDY: HACKNEXT</h3>
            <h4 className="text-3xl md:text-5xl font-black text-white mb-4">Scalable Hackathon Management</h4>
            <p className="text-slate-300 max-w-2xl text-lg">
              Designing a high-throughput event platform capable of handling real-time team formations, judging rubrics, and automated workflows.
            </p>
          </div>

          <div className="p-8 md:p-12 grid md:grid-cols-2 gap-12 text-slate-300">
            <div className="space-y-8">
              <div>
                <h5 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <span className="text-red-400">❖</span> The Problem
                </h5>
                <p className="leading-relaxed text-slate-400">
                  Existing hackathon platforms lack automated team-finding algorithms and struggle with concurrent database writes during the final submission rush, leading to platform crashes and lost data.
                </p>
              </div>

              <div>
                <h5 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <span className="text-cyan-400">❖</span> System Architecture
                </h5>
                <ul className="space-y-3 font-mono text-sm text-cyan-100/80 bg-black/40 p-6 rounded-xl border border-white/5">
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>Frontend</span> <span className="text-cyan-400">React + Zustand</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>Backend API</span> <span className="text-purple-400">Node.js / Express</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>Database</span> <span className="text-green-400">MongoDB Clusters</span></li>
                  <li className="flex justify-between pt-1"><span>Auth Flow</span> <span className="text-yellow-400">JWT / OAuth 2.0</span></li>
                </ul>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h5 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <span className="text-purple-400">❖</span> Implementation & Challenges
                </h5>
                <p className="leading-relaxed text-slate-400">
                  To solve the concurrent write bottleneck, I implemented a robust queuing mechanism holding submission payloads before batch-writing to MongoDB. The frontend utilized aggressive caching strategies to serve real-time leaderboard statistics without hammering the database.
                </p>
              </div>

              <div>
                <h5 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <span className="text-green-400">❖</span> Outcome
                </h5>
                <div className="bg-green-500/10 border border-green-500/30 p-6 rounded-xl">
                  <p className="text-green-300 font-medium">
                    Successfully deployed to handle concurrent active sessions with zero downtime. Formed 50+ interdisciplinary teams in the first beta test via the automated pairing algorithm.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CaseStudy;
