import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon } from './Icons';

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative z-10 w-full mb-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4 text-center">
          <span className="text-cyan-400 font-mono text-lg md:text-xl mr-3">07.</span>
          Transmission Uplink
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-xl mx-auto leading-relaxed">
          Let’s build something impactful together. Secure channel open for communications, collaborations, or inquiries.
        </p>

        {/* Terminal UI */}
        <div className="bg-[#0a0a0f]/80 backdrop-blur-md border border-cyan-900/30 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.05)] font-mono">
          {/* Terminal Header */}
          <div className="bg-[#111118] border-b border-cyan-900/50 p-3 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <div className="mx-auto text-xs text-slate-500 tracking-widest pl-4">SECURE_TERMINAL_V2.4</div>
          </div>
          
          <div className="p-6 md:p-8">
            <div className="text-cyan-500 mb-6 text-sm opacity-80 select-none">
              <p>{`> ENCRYPTED CONNECTION ESTABLISHED`}</p>
              <p className="animate-pulse">{`> AWAITING USER INPUT...`}</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
              <div className="flex flex-col gap-2">
                <label className="text-xs text-slate-400 flex items-center gap-2">
                  <span className="text-cyan-400">{`>`}</span> Name
                </label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-transparent border-b border-slate-700/50 focus:border-cyan-400 text-cyan-100 py-2 outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-slate-400 flex items-center gap-2">
                  <span className="text-cyan-400">{`>`}</span> Email
                </label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-transparent border-b border-slate-700/50 focus:border-cyan-400 text-cyan-100 py-2 outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-slate-400 flex items-center gap-2">
                  <span className="text-cyan-400">{`>`}</span> Message
                </label>
                <textarea 
                  required
                  rows="4" 
                  className="w-full bg-transparent border border-slate-700/50 focus:border-cyan-400 text-cyan-100 p-3 rounded outline-none transition-colors resize-none mt-2"
                />
              </div>

              <button 
                type="submit"
                disabled={formStatus === 'sending'}
                className="mt-4 px-6 py-3 w-full border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all font-bold tracking-widest uppercase disabled:opacity-50"
              >
                {formStatus === 'idle' ? '[ Transmit Message ]' : formStatus === 'sending' ? '[ Encrypting... ]' : '[ Transmission Successful ]'}
              </button>
            </form>
          </div>
        </div>

        {/* Social Links & Direct Contact */}
        <div className="flex flex-col items-center gap-6 mt-16 pb-8">
          <div className="flex justify-center items-center gap-8">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors transform hover:-translate-y-1">
              <GithubIcon size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors transform hover:-translate-y-1">
              <LinkedinIcon size={24} />
            </a>
            <a href="mailto:palnatibhargav436@gmail.com" className="text-slate-500 hover:text-cyan-400 transition-colors transform hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </a>
          </div>
          
          <div className="flex flex-col items-center gap-2 font-mono text-sm text-slate-400 mt-2 bg-white/5 px-6 py-3 rounded-xl border border-white/5">
            <a href="mailto:palnatibhargav436@gmail.com" className="hover:text-cyan-400 transition-colors tracking-wider">palnatibhargav436@gmail.com</a>
            <a href="tel:8247723682" className="hover:text-cyan-400 transition-colors tracking-widest">+91 8247723682</a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
