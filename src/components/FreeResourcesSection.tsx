import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, Sparkles, Copy, Check } from 'lucide-react';
import { FreeResource, ActivePage } from '../types';

interface FreeResourcesSectionProps {
  resources?: FreeResource[];
  setActivePage?: (page: ActivePage) => void;
  isFullPage?: boolean;
}

export const FreeResourcesSection: React.FC<FreeResourcesSectionProps> = ({
  resources = [],
  setActivePage,
  isFullPage = false,
}) => {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleDownload = (id: string) => {
    setDownloadedId(id);
    setTimeout(() => setDownloadedId(null), 2500);
  };

  return (
    <section className={`py-16 ${isFullPage ? 'bg-slate-950 min-h-screen' : 'bg-slate-950'}`} id="resources-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Free Learning Downloads</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Free AI Resources & Prompt Libraries
          </h2>
          <p className="text-base text-slate-300">
            Download free prompt templates, social media content ideas, marketing checklists, and beginner guides.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(resources || []).map((res) => (
            <div
              key={res.id}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between shadow-xl space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold uppercase tracking-wider">
                    {res.type}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    {res.downloadCount.toLocaleString()} Downloads
                  </span>
                </div>

                <h3 className="text-base font-bold text-white font-heading leading-snug">
                  {res.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {res.description}
                </p>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-300 font-mono leading-relaxed">
                  <span className="text-cyan-400 font-semibold block mb-0.5">Preview:</span>
                  {res.contentPreview}
                </div>
              </div>

              {/* Action */}
              <div className="pt-2">
                <button
                  onClick={() => handleDownload(res.id)}
                  className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-extrabold text-xs transition-all shadow-md flex items-center justify-center gap-2"
                  id={`download-res-btn-${res.id}`}
                >
                  {downloadedId === res.id ? (
                    <>
                      <Check className="w-4 h-4 text-slate-950" />
                      <span>Downloaded Successfully!</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Get Free Resource ({res.fileFormat})</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {!isFullPage && setActivePage && (
          <div className="text-center pt-2">
            <button
              onClick={() => {
                setActivePage('resources');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-400 border border-cyan-500/30 text-xs font-bold transition-all"
            >
              <span>View All Free Resource Downloads</span>
              <Download className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
