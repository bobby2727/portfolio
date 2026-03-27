import React from 'react';
import { motion } from 'framer-motion';
import { GithubIcon } from './Icons';

const projectList = [
  {
    title: "⭐ HackNext",
    description: "A scalable platform for hackathon discovery and management.",
    features: ["Role-based authentication", "Event dashboards", "Automation workflows"],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "#",
    live: "#",
    featured: true
  },
  {
    title: "🍽️ Golden Spoon",
    description: "Robust food ordering system designed for high concurrency.",
    features: ["JWT authentication", "Cart system", "Razorpay integration"],
    tech: ["React", "Express.js", "Razorpay"],
    github: "#",
    live: "#",
    featured: false
  },
  {
    title: "🛒 E-Commerce Platform",
    description: "Scalable shopping system built for modern user experiences.",
    features: ["Product listing", "Secure checkout layer"],
    tech: ["React", "Tailwind", "PostgreSQL"],
    github: "#",
    live: "#",
    featured: false
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-12 flex items-center gap-4">
          <span className="text-cyan-400 font-mono text-lg md:text-xl">03.</span> Featured Missions
          <div className="h-px bg-slate-800 flex-1 ml-4" />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`group bg-black/40 border rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 flex flex-col h-full ${project.featured ? 'border-purple-500/50 hover:shadow-[0_10px_30px_rgba(168,85,247,0.15)]' : 'border-slate-800 hover:border-cyan-500/50 hover:shadow-[0_10px_30px_rgba(34,211,238,0.1)]'}`}
            >
              <div className="p-8 flex-1 flex flex-col relative">
                {project.featured && (
                  <span className="absolute top-4 right-4 bg-purple-500/20 text-purple-300 text-[10px] font-bold tracking-widest px-2 py-1 rounded border border-purple-500/30">
                    FEATURED
                  </span>
                )}
                
                <h3 className="text-2xl font-bold text-slate-200 mb-4 group-hover:text-cyan-400 transition-colors mt-2">
                  {project.title}
                </h3>
                
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {project.description}
                </p>

                <ul className="mb-6 flex-1 space-y-2">
                  {project.features.map((feature, fIdx) => (
                    <li key={fIdx} className="text-xs text-slate-300 flex items-start gap-2">
                       <span className="text-cyan-500 mt-0.5">▹</span> {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-mono text-cyan-300 bg-cyan-950/30 px-2 py-1 rounded border border-cyan-900/50">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto">
                  <a href={project.github} className="text-slate-400 hover:text-cyan-400 transition-colors">
                    <GithubIcon size={20} />
                  </a>
                  <a href={project.live} className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2 text-sm font-semibold">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
