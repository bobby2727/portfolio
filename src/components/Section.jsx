import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ id, title, subtitle, children, className = '', darkBg = false }) => {
  return (
    <section 
      id={id} 
      className={`py-20 md:py-32 ${darkBg ? 'bg-slate-100/50 dark:bg-slate-900/50' : ''} ${className}`}
    >
      <div className="container mx-auto px-6">
        {(title || subtitle) && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {title}
                <span className="text-teal-500">.</span>
              </h2>
            )}
            {subtitle && (
              <p className="text-lg text-slate-600 dark:text-slate-400">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        
        {children}
      </div>
    </section>
  );
};

export default Section;
