import React from 'react';
import { ArrowUp, Code2, Lock, Unlock } from './LucideIcons';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer = ({ isAdmin = false, onOpenAdminLogin, onAdminLogout }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#04060d] text-slate-400 py-7 sm:py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-5 border-b border-white/5">
          
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-mono font-bold">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-white font-bold text-base flex items-center gap-1">
                <span>Musawir</span>
                <span className="text-cyan-400"> Rehman</span>
              </div>
              <p className="text-xs text-slate-500">
                Full Stack Developer &bull; LiveTalk Software House &bull; AI Learner
              </p>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400 font-medium">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#agentic-ai" className="hover:text-purple-400 transition-colors">Agentic AI</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl glass-panel border border-white/10 text-slate-400 hover:text-white hover:border-cyan-400/40 transition-all flex items-center gap-1.5 text-xs"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span>&copy; {CURRENT_YEAR} Musawir Rehman. All rights reserved.</span>
            <button
              onClick={isAdmin ? onAdminLogout : onOpenAdminLogin}
              className="inline-flex items-center gap-1 text-[11px] text-slate-600 hover:text-cyan-400 transition-colors"
              title={isAdmin ? 'Admin Mode Active (Click to Logout)' : 'Admin Login'}
            >
              {isAdmin ? <Unlock className="w-3 h-3 text-emerald-400" /> : <Lock className="w-3 h-3" />}
              <span>{isAdmin ? 'Admin Active' : 'Admin'}</span>
            </button>
          </div>
          <div className="flex items-center gap-1.5 font-mono">
            <span>Built with</span>
            <span className="text-cyan-400">React</span> &bull;
            <span className="text-emerald-400">Node</span> &bull;
            <span className="text-green-400">MongoDB</span> &bull;
            <span className="text-purple-400">Agentic AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
