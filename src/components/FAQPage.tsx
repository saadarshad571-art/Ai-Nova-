import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export const FAQPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  const faqs = [
    {
      q: 'Is AI Nova completely free to use?',
      a: 'Yes! All articles, tool directory browsing, prompt templates, and beginner courses on AI Nova are 100% free. We clearly label free vs paid tools.'
    },
    {
      q: 'Do I need prior coding or technical knowledge to learn AI on AI Nova?',
      a: 'Not at all. AI Nova is specifically designed for complete beginners, students, creators, and non-technical business owners. We use simple language and visual examples.'
    },
    {
      q: 'How often is the AI Tools directory updated?',
      a: 'Our directory is updated weekly to verify that pricing tiers, free access limits, and feature lists reflect the latest 2026 releases.'
    },
    {
      q: 'What is Prompt Engineering and why does it matter?',
      a: 'Prompt engineering is the skill of structuring clear instructions for AI models like ChatGPT or Claude. Learning prompt engineering helps you get accurate, high-quality results in seconds.'
    },
    {
      q: 'How can AI Nova help with Digital Marketing?',
      a: 'We provide guides on AI-assisted keyword research, content calendars, high-converting ad copy, and social media post generation.'
    }
  ];

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h1 className="text-4xl font-extrabold font-heading text-white">AI Nova FAQ</h1>
          <p className="text-sm text-slate-300">
            Clear answers to common questions about our platform, courses, and AI tools.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full p-5 text-left font-bold text-sm text-white flex items-center justify-between gap-4 font-heading hover:bg-slate-800/80 transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </button>

                {isOpen && (
                  <div className="p-5 pt-0 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
