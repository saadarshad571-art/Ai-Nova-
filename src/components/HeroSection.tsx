import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Zap,
  CheckCircle2,
  Cpu,
  Globe2,
  Compass,
  Star,
  BrainCircuit
} from 'lucide-react';
import { ActivePage } from '../types';

interface HeroSectionProps {
  setActivePage: (page: ActivePage) => void;
  onOpenAIAssistant: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ setActivePage, onOpenAIAssistant }) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Futuristic Background Glows & Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-r from-cyan-600/20 via-blue-600/20 to-purple-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Calls to Action */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs font-semibold text-cyan-300 shadow-lg shadow-cyan-500/10">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>AI Nova Educational Technology Platform</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              <span className="text-slate-400 font-normal">2026 Edition</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] font-heading">
              Learn AI.{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Build Skills.
              </span>{' '}
              Create Opportunities.
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              AI Nova helps you discover the best AI tools, learn practical AI skills, explore AI courses, and grow with digital marketing.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => {
                  setActivePage('tools');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
                id="hero-explore-tools-cta"
              >
                <span>Explore AI Tools</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  setActivePage('courses');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition-all duration-200 flex items-center justify-center gap-2 group"
                id="hero-start-learning-cta"
              >
                <Compass className="w-4 h-4 text-cyan-400 group-hover:rotate-45 transition-transform" />
                <span>Start Learning</span>
              </button>

              <button
                onClick={onOpenAIAssistant}
                className="w-full sm:w-auto px-6 py-4 rounded-xl text-sm font-semibold text-purple-300 bg-purple-950/40 hover:bg-purple-900/50 border border-purple-500/30 transition-all flex items-center justify-center gap-2"
                id="hero-ai-assistant-cta"
              >
                <BrainCircuit className="w-4 h-4 text-purple-400" />
                <span>Prompt Optimizer</span>
              </button>
            </div>

            {/* Trust / Value Points Bar */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-medium text-slate-300">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Free Tools</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Practical Courses</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>AI Tutorials</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Digital Marketing</span>
              </div>
            </div>
          </div>

          {/* Right Column: Futuristic AI Visual Graphic & Floating Tool Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              {/* Central Neural Sphere Card */}
              <div className="relative p-1 rounded-2xl bg-gradient-to-b from-cyan-500/30 via-blue-600/20 to-purple-600/30 border border-slate-700/80 backdrop-blur-xl shadow-2xl shadow-cyan-500/10">
                <div className="bg-slate-950/90 rounded-xl p-6 sm:p-8 space-y-6">
                  {/* Visual Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-cyan-950 border border-cyan-500/30 text-cyan-400">
                        <Cpu className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white font-heading">AI Nova Engine</h3>
                        <p className="text-[11px] text-slate-400">Curated AI Tools & Learning Matrix</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold">
                      2026 ACTIVE
                    </span>
                  </div>

                  {/* Central Glow graphic / Visual representation */}
                  <div className="relative h-44 rounded-lg bg-slate-900/80 border border-slate-800 overflow-hidden flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-purple-500/10 to-blue-500/10" />
                    <div className="relative z-10 flex flex-col items-center text-center space-y-2">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 p-0.5 shadow-lg shadow-cyan-500/30 animate-pulse">
                        <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                          <Globe2 className="w-8 h-8 text-cyan-300" />
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-slate-200">AI Intelligence Hub</span>
                      <p className="text-[10px] text-cyan-400 font-mono">100+ Verified AI Tools & Tutorials</p>
                    </div>
                  </div>

                  {/* Quick Feature Stats */}
                  <div className="grid grid-cols-3 gap-3 text-center pt-2">
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                      <span className="block text-base font-extrabold text-cyan-400 font-heading">50+</span>
                      <span className="text-[10px] text-slate-400">Top AI Tools</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                      <span className="block text-base font-extrabold text-purple-400 font-heading">100%</span>
                      <span className="text-[10px] text-slate-400">Practical</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                      <span className="block text-base font-extrabold text-blue-400 font-heading">4.9★</span>
                      <span className="text-[10px] text-slate-400">Learner Rating</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Tool Card 1: ChatGPT */}
              <div className="absolute -top-6 -left-6 sm:-left-8 bg-slate-900/95 border border-cyan-500/40 p-3 rounded-xl shadow-xl shadow-cyan-500/10 flex items-center gap-3 backdrop-blur-md animate-bounce" style={{ animationDuration: '4s' }}>
                <div className="w-9 h-9 rounded-lg bg-emerald-950 flex items-center justify-center text-emerald-400 font-bold text-xs">
                  GPT
                </div>
                <div>
                  <span className="block text-xs font-bold text-white">ChatGPT</span>
                  <span className="text-[10px] text-cyan-400">Freemium • Writing & Code</span>
                </div>
              </div>

              {/* Floating Tool Card 2: Claude */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-slate-900/95 border border-purple-500/40 p-3 rounded-xl shadow-xl shadow-purple-500/10 flex items-center gap-3 backdrop-blur-md animate-bounce" style={{ animationDuration: '5s' }}>
                <div className="w-9 h-9 rounded-lg bg-purple-950 flex items-center justify-center text-purple-300 font-bold text-xs">
                  CL
                </div>
                <div>
                  <span className="block text-xs font-bold text-white">Claude 3.5</span>
                  <span className="text-[10px] text-purple-300">Freemium • Artifacts & Coding</span>
                </div>
              </div>

              {/* Floating Badge 3: Course Prompting */}
              <div className="absolute top-1/2 -right-8 hidden sm:flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/90 border border-blue-500/40 shadow-lg text-xs font-medium text-slate-200 backdrop-blur-md">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>Prompt Masterclass Included</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
