import React, { useState } from 'react';
import { X, Clock, Calendar, User, Share2, Sparkles, CheckCircle2, Copy, Check } from 'lucide-react';
import { BlogPost, Tutorial } from '../types';

interface ArticleModalProps {
  article: BlogPost | Tutorial | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!article) return null;

  const isBlog = 'author' in article && typeof article.author === 'object';
  const authorName = isBlog ? (article as BlogPost).author.name : (article as Tutorial).author;
  const authorAvatar = isBlog
    ? (article as BlogPost).author.avatar
    : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&h=100&q=80';

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 sm:p-8 bg-slate-950 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <span className="px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-bold">
              {article.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              {article.title}
            </h2>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <img src={authorAvatar} alt={authorName} className="w-5 h-5 rounded-full object-cover" />
                <span>{authorName}</span>
              </div>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {article.readTime}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed flex-1">
          {'image' in article && (
            <img
              src={(article as BlogPost).image}
              alt={article.title}
              className="w-full h-56 object-cover rounded-2xl border border-slate-800"
            />
          )}

          {'summary' in article && (
            <p className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-medium text-slate-200">
              {(article as BlogPost).summary}
            </p>
          )}

          <div className="prose prose-invert max-w-none space-y-4 whitespace-pre-line">
            {article.content}
          </div>

          {'steps' in article && (article as Tutorial).steps && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h3 className="text-base font-bold text-white font-heading">Step-by-Step Instructions</h3>
              <div className="space-y-4">
                {(article as Tutorial).steps.map((step) => (
                  <div key={step.stepNumber} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-bold text-xs">
                        {step.stepNumber}
                      </span>
                      <h4 className="font-bold text-white text-sm font-heading">{step.title}</h4>
                    </div>
                    <p className="text-xs text-slate-300">{step.detail}</p>
                    {step.promptExample && (
                      <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300">
                        <span className="text-[10px] text-slate-500 font-bold block mb-1 uppercase">Sample Prompt:</span>
                        "{step.promptExample}"
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {'keyTakeaways' in article && (article as BlogPost).keyTakeaways && (
            <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 space-y-2">
              <h4 className="font-bold text-cyan-300 text-xs font-heading">Key Article Takeaways</h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {(article as BlogPost).keyTakeaways.map((take, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{take}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500">AI Nova Learning Article</span>
          <button
            onClick={handleShare}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold transition-all border border-slate-800 flex items-center gap-2"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied!' : 'Share Article'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
