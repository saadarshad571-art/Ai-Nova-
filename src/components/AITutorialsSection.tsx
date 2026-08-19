import React from 'react';
import { BookOpen, Clock, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Tutorial, ActivePage } from '../types';

interface AITutorialsSectionProps {
  tutorials: Tutorial[];
  onSelectTutorial?: (tutorial: Tutorial) => void;
  onSelectArticle?: (article: any) => void;
  setActivePage?: (page: ActivePage) => void;
  isFullPage?: boolean;
}

export const AITutorialsSection: React.FC<AITutorialsSectionProps> = ({
  tutorials = [],
  onSelectTutorial,
  onSelectArticle,
  setActivePage,
  isFullPage = false,
}) => {
  return (
    <section className={`py-16 ${isFullPage ? 'bg-slate-950 min-h-screen' : 'bg-slate-950'}`} id="tutorials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 text-blue-300 border border-blue-500/30 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5 text-blue-400" />
            <span>Practical Guides</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            AI Tutorials & Step-by-Step Guides
          </h2>
          <p className="text-base text-slate-300">
            Actionable walkthroughs with real prompts to help you apply AI in everyday work, study, and content creation.
          </p>
        </div>

        {/* Tutorials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tutorials.map((tut) => (
            <div
              key={tut.id}
              className="group p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/40 hover:bg-slate-900 transition-all duration-300 flex flex-col justify-between shadow-lg"
            >
              <div className="space-y-4">
                {/* Thumbnail */}
                <div className="relative rounded-xl overflow-hidden h-36 bg-slate-950 border border-slate-800">
                  <img
                    src={tut.thumbnail}
                    alt={tut.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded bg-slate-900/90 text-cyan-400 border border-cyan-500/30 text-[10px] font-bold">
                    {tut.category}
                  </div>
                </div>

                {/* Read time & Difficulty */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {tut.readTime}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                    {tut.difficulty}
                  </span>
                </div>

                {/* Title & Excerpt */}
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors font-heading leading-snug">
                    {tut.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                    {tut.shortDescription}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 mt-4 border-t border-slate-800/80">
                <button
                  onClick={() => {
                    if (onSelectTutorial) onSelectTutorial(tut);
                    else if (onSelectArticle) onSelectArticle(tut);
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-blue-950 text-slate-200 hover:text-blue-300 border border-slate-700 hover:border-blue-500/30 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  id={`read-tutorial-btn-${tut.id}`}
                >
                  <span>Read Tutorial</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        {!isFullPage && setActivePage && (
          <div className="text-center pt-2">
            <button
              onClick={() => {
                setActivePage('tutorials');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-blue-300 border border-blue-500/30 text-xs font-bold transition-all"
            >
              <span>Explore All Tutorials</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
