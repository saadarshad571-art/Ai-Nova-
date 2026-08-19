import React from 'react';
import { Share2, ArrowUpRight, Sparkles } from 'lucide-react';

export const SocialCTASection: React.FC = () => {
  const socials = [
    { name: 'Facebook', url: 'https://facebook.com', color: 'hover:border-blue-500 hover:text-blue-400' },
    { name: 'Instagram', url: 'https://instagram.com', color: 'hover:border-pink-500 hover:text-pink-400' },
    { name: 'YouTube', url: 'https://youtube.com', color: 'hover:border-red-500 hover:text-red-400' },
    { name: 'TikTok', url: 'https://tiktok.com', color: 'hover:border-cyan-400 hover:text-cyan-300' },
    { name: 'LinkedIn', url: 'https://linkedin.com', color: 'hover:border-blue-400 hover:text-blue-300' },
  ];

  return (
    <section className="py-16 bg-slate-950 border-t border-slate-800" id="social-cta-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold tracking-[0.25em] text-cyan-400 uppercase font-sans">
            LEARN • APPLY • GROW
          </span>
          <h2 className="text-3xl font-extrabold text-white font-heading">
            Follow AI Nova Across Social Media
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Get daily AI tool recommendations, short prompt tricks, video tutorials, and industry insights on your favorite social platforms.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          {socials.map((s, idx) => (
            <a
              key={idx}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className={`px-5 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-200 transition-all duration-200 flex items-center gap-2 shadow-lg ${s.color}`}
            >
              <span>{s.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
