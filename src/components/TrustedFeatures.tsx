import React from 'react';
import { Sparkles, Shield, Zap, Users, BookOpen, GraduationCap, Target } from 'lucide-react';

export const TrustedFeatures: React.FC = () => {
  const highlights = [
    {
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
      title: 'Curated AI Tools Directory',
      desc: 'Discover tested and verified AI tools categorized by pricing, free access, and exact use-cases.',
    },
    {
      icon: <GraduationCap className="w-5 h-5 text-purple-400" />,
      title: 'Step-by-Step Practical Courses',
      desc: 'Beginner-friendly learning paths for AI fundamentals, prompt engineering, and freelancing.',
    },
    {
      icon: <BookOpen className="w-5 h-5 text-blue-400" />,
      title: 'Actionable AI Tutorials',
      desc: 'Detailed guides showing how to write better prompts, create visuals, and automate work.',
    },
    {
      icon: <Target className="w-5 h-5 text-emerald-400" />,
      title: 'AI Digital Marketing',
      desc: 'Strategies for growth, SEO, social media content creation, and copywriting with AI.',
    },
  ];

  return (
    <section className="py-12 bg-slate-950 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/30 transition-all duration-300 group"
            >
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 w-fit mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2 font-heading group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
