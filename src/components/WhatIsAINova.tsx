import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Lightbulb, Compass, Award, Rocket } from 'lucide-react';
import { ActivePage } from '../types';

interface WhatIsAINovaProps {
  setActivePage: (page: ActivePage) => void;
}

export const WhatIsAINova: React.FC<WhatIsAINovaProps> = ({ setActivePage }) => {
  const pillars = [
    {
      title: 'Useful AI Tools',
      desc: 'Find the right AI tool for writing, design, video, coding, or research without the guesswork.',
    },
    {
      title: 'Practical Tutorials',
      desc: 'Step-by-step guides with real prompt examples to boost your everyday speed.',
    },
    {
      title: 'Beginner-Friendly Courses',
      desc: 'Structured learning modules designed for students, freelancers, and professionals.',
    },
    {
      title: 'Prompt Engineering Knowledge',
      desc: 'Learn structured prompt frameworks to get precise, high-value outputs from any AI.',
    },
    {
      title: 'Digital Marketing Education',
      desc: 'Harness AI to automate content creation, SEO, ad copy, and social media growth.',
    },
    {
      title: 'AI Productivity Tips & Updates',
      desc: 'Stay ahead of technological shifts with curated news and practical workplace hacks.',
    },
  ];

  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Badge Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative p-8 rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 shadow-2xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Core Purpose</span>
              </div>

              <h3 className="text-2xl font-bold text-white font-heading leading-tight">
                Empowering Everyone to Learn, Apply, and Grow with AI
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                Artificial Intelligence shouldn't be overwhelming or confusing. At AI Nova, we strip away hype and focus strictly on practical tools, real prompts, and career-building skills.
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                  <Compass className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-white">Our Vision</span>
                    <span className="text-[11px] text-slate-400">To make AI education simple, practical, and accessible to everyone.</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                  <Rocket className="w-5 h-5 text-purple-400 flex-shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-white">Our Mission</span>
                    <span className="text-[11px] text-slate-400">Help people learn AI, apply AI, and use AI to create better opportunities.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Text & Features Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                WHAT IS AI NOVA?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
                Welcome to AI Nova
              </h2>
              <p className="text-lg text-slate-300 font-medium leading-relaxed">
                AI Nova is a practical learning platform for people who want to understand and use Artificial Intelligence in the real world.
              </p>
            </div>

            {/* Grid of 6 AI Nova Offerings */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((p, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 transition-colors flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-100 font-heading">{p.title}</h4>
                    <p className="text-xs text-slate-400 leading-normal mt-1">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                onClick={() => {
                  setActivePage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-400 border border-cyan-500/30 text-xs font-bold transition-all group"
                id="about-ai-nova-cta"
              >
                <span>Learn More About AI Nova</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
