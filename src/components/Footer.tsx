import React from 'react';
import {
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Heart
} from 'lucide-react';
import { ActivePage } from '../types';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
  onOpenLegal: (type: 'privacy' | 'terms' | 'cookies') => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage, onOpenLegal, onOpenAdmin }) => {
  const handleNav = (page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 pt-16 pb-12 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 p-[2px]">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-wider text-white font-heading">
                  AI NOVA
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-400 uppercase font-sans">
                  LEARN • APPLY • GROW
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              AI Nova is an educational technology platform dedicated to helping beginners, professionals, creators, and marketers discover useful AI tools, master practical AI skills, and build digital opportunities.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                Updated for 2026 AI Era
              </span>
              <button
                onClick={onOpenAdmin}
                className="text-slate-400 hover:text-slate-300 flex items-center gap-1 transition-colors"
                title="Admin Control Center"
                id="footer-admin-btn"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Panel</span>
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider mb-4 font-heading">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-cyan-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('tools')} className="hover:text-cyan-400 transition-colors">
                  AI Tools Directory
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('courses')} className="hover:text-cyan-400 transition-colors">
                  Practical Courses
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('tutorials')} className="hover:text-cyan-400 transition-colors">
                  AI Tutorials & Guides
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('blog')} className="hover:text-cyan-400 transition-colors">
                  AI Nova Blog
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-cyan-400 transition-colors">
                  About AI Nova
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-cyan-400 transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Learning Resources */}
          <div>
            <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider mb-4 font-heading">
              Resources
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => handleNav('tools')} className="hover:text-cyan-400 transition-colors">
                  Free AI Tools
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('courses')} className="hover:text-cyan-400 transition-colors">
                  AI Fundamentals
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('tutorials')} className="hover:text-cyan-400 transition-colors">
                  Prompt Engineering
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('marketing')} className="hover:text-cyan-400 transition-colors">
                  Digital Marketing Hub
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('resources')} className="hover:text-cyan-400 transition-colors">
                  Prompt Packs & Templates
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('comparison')} className="hover:text-cyan-400 transition-colors">
                  AI Tool Comparisons
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Channels */}
          <div>
            <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider mb-4 font-heading">
              Follow AI Nova
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Join our growing digital community for daily AI updates and productivity tips.
            </p>
            <div className="space-y-2 text-sm">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <span>Facebook</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <span>YouTube</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 AI Nova. All rights reserved. <span className="text-slate-400">Learn • Apply • Grow</span></p>

          <div className="flex items-center gap-6">
            <button onClick={() => onOpenLegal('privacy')} className="hover:text-cyan-400 transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => onOpenLegal('terms')} className="hover:text-cyan-400 transition-colors">
              Terms of Service
            </button>
            <button onClick={() => onOpenLegal('cookies')} className="hover:text-cyan-400 transition-colors">
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
