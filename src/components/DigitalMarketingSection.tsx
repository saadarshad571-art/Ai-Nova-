import React, { useState } from 'react';
import { Megaphone, Search, Share2, Mail, FileText, Sparkles, Target, Zap, Copy, Check } from 'lucide-react';

export const DigitalMarketingSection: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const marketingTopics = [
    { title: 'Search Engine Optimization (SEO)', desc: 'AI keyword research, content briefs, schema markup, and search intent alignment.' },
    { title: 'Content Strategy & Blogging', desc: 'Batch content calendars, automated outlines, topic clusters, and editorial workflows.' },
    { title: 'Social Media & Viral Hooks', desc: 'High-converting Instagram carousels, TikTok scripts, and LinkedIn thought leadership posts.' },
    { title: 'Facebook & Ad Copywriting', desc: 'A/B testing ad headlines, primary text variations, and audience angle generation.' },
    { title: 'Email Marketing Campaigns', desc: 'High open-rate subject lines, welcome sequences, and sales campaign email funnels.' },
    { title: 'Keyword Research with AI', desc: 'Using Perplexity and Gemini to uncover high-intent search terms before competitors.' }
  ];

  const samplePrompts = [
    {
      label: 'SEO Content Brief Generator',
      prompt: 'Act as a Senior SEO Strategist. Create a detailed content brief for the topic "Best Free AI Tools for Small Business in 2026". Include target keywords, H2/H3 subheadings, search intent analysis, and internal link suggestions.'
    },
    {
      label: 'High-Converting Facebook Ad Copy',
      prompt: 'Act as a Direct Response Copywriter. Write 3 variations of a Facebook ad copy for an online AI course targeting freelancers. Include Hook, Story/Problem, Solution, Bullet points of value, and a strong Call to Action.'
    },
    {
      label: '30-Day Social Media Content Calendar',
      prompt: 'Act as a Social Media Manager. Generate a 7-day sample content calendar for an AI education brand. For each day, provide the Post Format (Reel/Carousel/Text), Topic, Opening Hook, and Call to Action.'
    }
  ];

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section className="py-20 bg-slate-900/60 border-y border-slate-800" id="digital-marketing-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
            <Megaphone className="w-3.5 h-3.5" />
            <span>Digital Marketing Academy</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Grow Smarter with AI-Powered Digital Marketing
          </h2>
          <p className="text-base text-slate-300">
            Learn how modern marketers leverage Artificial Intelligence to scale content, optimize campaigns, rank higher on search engines, and convert audiences.
          </p>
        </div>

        {/* Marketing Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketingTopics.map((topic, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-emerald-500/30 transition-all duration-300 space-y-3"
            >
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 w-fit text-emerald-400">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">{topic.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{topic.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Prompt Library Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-heading">AI Marketing Prompt Library</h3>
                <p className="text-xs text-slate-400">Copy & paste these high-converting prompt templates directly into ChatGPT or Claude.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {samplePrompts.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-emerald-400 font-heading block">{item.label}</span>
                  <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-lg border border-slate-800/80 font-mono leading-relaxed">
                    "{item.prompt}"
                  </p>
                </div>
                <button
                  onClick={() => handleCopy(item.prompt, idx)}
                  className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-emerald-950 text-slate-200 hover:text-emerald-300 border border-slate-700 text-xs font-semibold transition-all flex items-center justify-center gap-2"
                >
                  {copiedIndex === idx ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Prompt Template</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
