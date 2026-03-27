import React from 'react';
import { GithubIcon, LinkedinIcon } from './Icons';

const ContactSection = () => {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center pointer-events-auto relative z-50 px-4">
      <div className="bg-black/60 border border-purple-500/30 p-8 rounded-2xl backdrop-blur-xl max-w-lg w-full text-center shadow-[0_0_30px_rgba(168,85,247,0.2)]">
        <h2 className="text-3xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-6 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]">
          INITIATE CONTACT
        </h2>
        <p className="text-slate-300 mb-8 font-mono">
          Ready to embark on the next mission? Let's connect across the galaxy.
        </p>

        <div className="flex justify-center gap-6 mb-8">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-cyan-500/50 flex items-center justify-center text-cyan-400 hover:bg-cyan-500/20 hover:shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-all">
            <GithubIcon size={24} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-purple-500/50 flex items-center justify-center text-purple-400 hover:bg-purple-500/20 hover:shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all">
            <LinkedinIcon size={24} />
          </a>
          <a href="mailto:hello@example.com" className="w-12 h-12 rounded-full border border-pink-500/50 flex items-center justify-center text-pink-400 hover:bg-pink-500/20 hover:shadow-[0_0_15px_rgba(236,72,153,0.5)] transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
          </a>
        </div>

        <a
          href="/resume.pdf"
          target="_blank"
          className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-bold tracking-widest uppercase rounded shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all"
        >
          DOWNLOAD RESUME
        </a>
      </div>
    </div>
  );
};

export default ContactSection;
