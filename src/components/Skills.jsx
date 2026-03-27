import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Programming", icon: "💻", color: "cyan",
    skills: ["Python", "JavaScript", "C++"]
  },
  {
    title: "Data", icon: "📊", color: "purple",
    skills: ["Pandas", "SQL", "SQLite", "ETL"]
  },
  {
    title: "Full Stack", icon: "🌐", color: "pink",
    skills: ["React", "Node.js", "Express", "MongoDB"]
  },
  {
    title: "Backend", icon: "🗄️", color: "blue",
    skills: ["Flask", "REST APIs", "JWT"]
  },
  {
    title: "Automation", icon: "⚙️", color: "emerald",
    skills: ["n8n"]
  },
  {
    title: "Emerging", icon: "🚀", color: "cyan",
    skills: ["Generative AI", "AI", "IoT", "Blockchain"]
  }
];

const getColorClasses = (color) => {
  const map = {
    cyan: "group-hover:text-cyan-400 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]",
    purple: "group-hover:text-purple-400 group-hover:border-purple-500/50 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]",
    pink: "group-hover:text-pink-400 group-hover:border-pink-500/50 group-hover:shadow-[0_0_20px_rgba(236,72,153,0.2)]",
    blue: "group-hover:text-blue-400 group-hover:border-blue-500/50 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    emerald: "group-hover:text-emerald-400 group-hover:border-emerald-500/50 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]",
  };
  return map[color] || map.cyan;
};

const getBadgeClasses = (color) => {
  const map = {
    cyan: "bg-cyan-950/50 text-cyan-300 border-cyan-800",
    purple: "bg-purple-950/50 text-purple-300 border-purple-800",
    pink: "bg-pink-950/50 text-pink-300 border-pink-800",
    blue: "bg-blue-950/50 text-blue-300 border-blue-800",
    emerald: "bg-emerald-950/50 text-emerald-300 border-emerald-800",
  };
  return map[color] || map.cyan;
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-12 flex items-center gap-4">
          <span className="text-cyan-400 font-mono text-lg md:text-xl">02.</span> Technical Arsenal
          <div className="h-px bg-slate-800 flex-1 ml-4" />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm transition-all duration-300 ${getColorClasses(category.color)} relative overflow-hidden`}
            >
              <div className="absolute -right-4 -top-4 text-8xl opacity-5 grayscale group-hover:grayscale-0 group-hover:opacity-10 transition-all duration-500 pointer-events-none">
                {category.icon}
              </div>
              
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-xl font-bold text-slate-200">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2 relative z-10">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className={`text-xs font-mono px-3 py-1.5 rounded-md border transition-colors ${getBadgeClasses(category.color)}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
