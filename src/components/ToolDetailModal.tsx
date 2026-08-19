import React from 'react';
import { X, Star, ExternalLink, Bookmark, BookmarkCheck, CheckCircle2, ShieldCheck } from 'lucide-react';
import { AITool } from '../types';

interface ToolDetailModalProps {
  tool: AITool | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (toolId: string) => void;
}

export const ToolDetailModal: React.FC<ToolDetailModalProps> = ({
  tool,
  onClose,
  isSaved,
  onToggleSave,
}) => {
  if (!tool) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <img src={tool.logo} alt={tool.name} className="w-14 h-14 rounded-2xl object-cover ring-2 ring-slate-700" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold text-white font-heading">{tool.name}</h2>
                <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-[10px] font-bold">
                  {tool.pricingType}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">{tool.category}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Description & Details */}
        <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
          <p className="text-sm font-medium text-slate-200">{tool.fullDescription}</p>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="font-bold text-cyan-400 block">Best Suited For:</span>
            <p>{tool.bestFor}</p>
          </div>

          {tool.freePlanDetails && (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 space-y-1">
              <span className="font-bold block text-emerald-400">Free Tier Availability:</span>
              <p>{tool.freePlanDetails}</p>
            </div>
          )}

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white font-heading">Key Features & Capabilities:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {tool.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-slate-950 border border-slate-800/80">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={() => onToggleSave(tool.id)}
            className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
              isSaved
                ? 'bg-cyan-950 text-cyan-400 border-cyan-500/50'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:text-white'
            }`}
          >
            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            <span>{isSaved ? 'Saved in Bookmarks' : 'Save Tool'}</span>
          </button>

          <a
            href={tool.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 text-slate-950 font-extrabold text-xs transition-all shadow-md flex items-center gap-2"
          >
            <span>Visit Official Site</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
