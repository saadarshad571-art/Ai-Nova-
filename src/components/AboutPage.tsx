import React from 'react';
import { Sparkles, Compass, Rocket, Award, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ActivePage } from '../types';

interface AboutPageProps {
  setActivePage: (page: ActivePage) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setActivePage }) => {
  const targetAudiences = [
    { title: 'Beginners & Students', desc: 'Step into Artificial Intelligence with zero intimidation and practical fundamentals.' },
    { title: 'Freelancers & Creators', desc: 'Automate repetitive client tasks, generate content faster, and increase hourly earnings.' },
    { title: 'Entrepreneurs & Marketers', desc: 'Scale organic search rankings, generate ad copy, and optimize customer journeys.' },
    { title: 'Digital Professionals', desc: 'Stay ahead of technology shifts with verified AI tool recommendations and daily tips.' },
  ];

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Brand Mission Hero */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About AI Nova</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-heading tracking-tight text-white">
            Learn • Apply • Grow
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            AI Nova is an educational technology platform designed to help people discover useful AI tools, learn practical AI skills, and create real digital opportunities.
          </p>
        </div>

        {/* Mission & Purpose */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="p-3 rounded-2xl bg-cyan-950 text-cyan-400 border border-cyan-500/30 w-fit">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold font-heading text-white">Our Main Mission</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We bridge the gap between complex artificial intelligence technology and everyday practical application. Whether you need to write better prompts, find a free AI image generator, or build an automated marketing funnel, AI Nova provides clean, reliable guidance.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="p-3 rounded-2xl bg-purple-950 text-purple-300 border border-purple-500/30 w-fit">
              <Rocket className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold font-heading text-white">Our Core Purpose</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We empower students, creators, freelancers, and business owners to understand and utilize generative AI tools. We strictly distinguish free from paid offerings, eliminating confusion and artificial hype.
            </p>
          </div>
        </div>

        {/* Who We Help */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold font-heading text-white">Who AI Nova Helps</h2>
            <p className="text-xs text-slate-400">Tailored learning resources built for diverse digital journeys.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {targetAudiences.map((aud, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-base font-bold text-white font-heading">{aud.title}</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{aud.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-cyan-950 via-slate-900 to-purple-950 border border-slate-800 text-center space-y-4">
          <h2 className="text-2xl font-bold text-white font-heading">Ready to Master AI Skills?</h2>
          <p className="text-xs text-slate-300 max-w-lg mx-auto">
            Explore our curated directory of AI tools or start one of our free step-by-step courses today.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() => setActivePage('tools')}
              className="px-6 py-3 rounded-xl bg-cyan-400 text-slate-950 font-bold text-xs"
            >
              Explore AI Tools
            </button>
            <button
              onClick={() => setActivePage('courses')}
              className="px-6 py-3 rounded-xl bg-slate-800 text-white font-bold text-xs border border-slate-700"
            >
              Start Free Course
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
