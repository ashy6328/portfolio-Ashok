import React from 'react';
import { ArrowUp, Mail, Heart } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/5 bg-[#030712]/80 backdrop-blur-xl py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Identity */}
          <div className="text-center sm:text-left">
            <p className="text-sm font-bold text-white tracking-tight">
              Ashok Saini
            </p>
            <p className="text-xs text-slate-400 mt-1">
              B.Tech Computer Science & Data Science Engineer · EDI Trainee
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <a
              href="https://github.com/ashy6328"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <span>•</span>
            <a
              href="https://linkedin.com/in/ashok-saini-354411256/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href="mailto:sainiashok7860@gmail.com"
              className="hover:text-cyan-400 transition-colors"
            >
              Email
            </a>
            <span>•</span>
            <a
              href="/Ashok_Saini_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              Resume
            </a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl glass-pill text-slate-400 hover:text-white hover:border-cyan-500/40 transition-all flex items-center gap-1.5 text-xs"
            aria-label="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
          <p>© {new Date().getFullYear()} Ashok Saini. Engineered with React, Three.js & Tailwind CSS.</p>
          <p className="font-mono">Deployed on Vercel Edge Network</p>
        </div>
      </div>
    </footer>
  );
}
