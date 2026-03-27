import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-12 flex items-center gap-4">
          <span className="text-cyan-400 font-mono text-lg md:text-xl">01.</span> About Me
          <div className="h-px bg-slate-800 flex-1 ml-4" />
        </h2>

        <div className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-xl shadow-[0_0_40px_rgba(255,255,255,0.02)] relative overflow-hidden group hover:border-cyan-500/30 transition-colors duration-500">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-slate-300 text-lg leading-relaxed font-sans mb-6">
                A developer focused on building <span className="text-cyan-400 font-medium">scalable systems</span>, data pipelines, and intelligent applications. Passionate about solving real-world problems through code, automation, and modern technologies.
              </p>
              <p className="text-slate-400 text-base leading-relaxed font-sans">
                My journey blends the analytical depth of data engineering with the creative execution of full-stack development, allowing me to bridge the gap between raw data and beautiful user experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {[
                { title: "Data Engineering", desc: "ETL Pipelines, Pandas, Data Cleaning" },
                { title: "Full Stack Development", desc: "React, Node.js, Modern Architectures" },
                { title: "Problem Solving", desc: "Data Structures & Algorithms" }
              ].map((item, i) => (
                <div key={i} className="bg-black/40 border border-slate-800 p-4 rounded-xl flex items-start gap-4 hover:bg-slate-800/50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-mono font-bold shrink-0 shadow-[0_0_10px_rgba(34,211,238,0.1)]">
                    {`0${i + 1}`}
                  </div>
                  <div>
                    <h3 className="text-white font-bold">{item.title}</h3>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
