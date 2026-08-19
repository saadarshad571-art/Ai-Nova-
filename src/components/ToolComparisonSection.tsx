import React, { useState } from 'react';
import { TOOL_COMPARISON_DATA } from '../data/mockData';
import { Sparkles, Check, X, Shield, Zap, Info } from 'lucide-react';

export const ToolComparisonSection: React.FC = () => {
  const [selectedTools, setSelectedTools] = useState<string[]>(['chatgpt', 'gemini', 'claude']);

  const comparisonItems = TOOL_COMPARISON_DATA.filter((item) => selectedTools.includes(item.id));

  const toggleToolSelect = (id: string) => {
    if (selectedTools.includes(id)) {
      if (selectedTools.length > 2) {
        setSelectedTools(selectedTools.filter((t) => t !== id));
      }
    } else {
      if (selectedTools.length < 4) {
        setSelectedTools([...selectedTools, id]);
      }
    }
  };

  return (
    <section className="py-20 bg-slate-950 border-t border-slate-800" id="comparison-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Tool Comparisons</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            ChatGPT vs Gemini vs Claude vs Copilot
          </h2>
          <p className="text-base text-slate-300">
            Compare capabilities, pricing tiers, speed, and strengths side-by-side to choose the right AI assistant for your exact needs.
          </p>
        </div>

        {/* Tool Selector Toggles */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-xs text-slate-400 font-medium">Select tools to compare (2-4):</span>
          {TOOL_COMPARISON_DATA.map((t) => {
            const isSelected = selectedTools.includes(t.id);
            return (
              <button
                key={t.id}
                onClick={() => toggleToolSelect(t.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  isSelected
                    ? 'bg-cyan-950 text-cyan-300 border-cyan-500/50 shadow-md shadow-cyan-500/10'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                }`}
                id={`compare-toggle-${t.id}`}
              >
                {t.name}
              </button>
            );
          })}
        </div>

        {/* Comparison Matrix Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl">
          <table className="w-full text-left text-xs text-slate-300 border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/90 text-slate-100 font-heading">
                <th className="p-4 sm:p-5 font-bold min-w-[140px] text-sm text-cyan-400">Feature / Tool</th>
                {comparisonItems.map((item) => (
                  <th key={item.id} className="p-4 sm:p-5 font-bold min-w-[200px] text-sm text-white">
                    {item.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              <tr>
                <td className="p-4 font-bold text-slate-200 bg-slate-950/40">Best For</td>
                {comparisonItems.map((item) => (
                  <td key={item.id} className="p-4 text-slate-300 leading-relaxed">{item.bestFor}</td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-200 bg-slate-950/40">Free Plan</td>
                {comparisonItems.map((item) => (
                  <td key={item.id} className="p-4 font-semibold text-emerald-400">{item.freePlan}</td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-200 bg-slate-950/40">Writing Quality</td>
                {comparisonItems.map((item) => (
                  <td key={item.id} className="p-4 font-bold text-cyan-300">{item.writing}</td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-200 bg-slate-950/40">Coding & Logic</td>
                {comparisonItems.map((item) => (
                  <td key={item.id} className="p-4 font-bold text-purple-300">{item.coding}</td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-200 bg-slate-950/40">Research & Search</td>
                {comparisonItems.map((item) => (
                  <td key={item.id} className="p-4 font-bold text-blue-300">{item.research}</td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-200 bg-slate-950/40">Image Generation</td>
                {comparisonItems.map((item) => (
                  <td key={item.id} className="p-4 text-slate-300">{item.imageGen}</td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-200 bg-slate-950/40">File & PDF Analysis</td>
                {comparisonItems.map((item) => (
                  <td key={item.id} className="p-4 text-slate-300">{item.fileAnalysis}</td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-200 bg-slate-950/40">Response Speed</td>
                {comparisonItems.map((item) => (
                  <td key={item.id} className="p-4 font-semibold text-slate-200">{item.speed}</td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-200 bg-slate-950/40">Ease of Use</td>
                {comparisonItems.map((item) => (
                  <td key={item.id} className="p-4 font-bold text-amber-400">{item.easeOfUse}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
