import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Full-Stack Development Bootcamp",
    company: "Advanced Web Academy",
    date: "Jan 2023 - Jun 2023",
    description: "Intensive 6-month program building full-stack applications with React, Node.js, and MongoDB."
  },
  {
    role: "Data Engineering Hackathon Finalist",
    company: "Tech Innovators Summit",
    date: "Oct 2023",
    description: "Built a real-time data ingestion pipeline using Python and Kafka. Processed 10k+ events per minute."
  },
  {
    role: "Open Source Contributor",
    company: "Various Projects",
    date: "2022 - Present",
    description: "Contributed bug fixes and feature enhancements to popular data science and web libraries."
  }
];

const Journey = () => {
  return (
    <section id="journey" className="py-20 relative z-10 w-full max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-16 text-center flex items-center justify-center gap-4">
          <div className="h-px bg-slate-800 flex-1 max-w-[100px] hidden md:block" />
          <span><span className="text-cyan-400 font-mono text-lg md:text-xl mr-3">06.</span>My Journey</span>
          <div className="h-px bg-slate-800 flex-1 max-w-[100px] hidden md:block" />
        </h2>

        <div className="relative border-l border-slate-800 ml-4 md:ml-8 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="relative pl-8 md:pl-12 group"
            >
              <div className="absolute w-4 h-4 bg-[#030014] border-2 border-cyan-500 rounded-full -left-[9px] top-1.5 group-hover:bg-cyan-500 group-hover:shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-all duration-300" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-1 md:gap-0">
                <h3 className="text-xl font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                  {exp.role}
                </h3>
                <span className="text-sm font-mono text-cyan-500/80">
                  {exp.date}
                </span>
              </div>
              
              <h4 className="text-sm font-medium text-slate-400 mb-4">{exp.company}</h4>
              
              <p className="text-slate-400 leading-relaxed text-sm md:text-base bg-white/5 p-4 rounded-xl border border-white/5">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Journey;
