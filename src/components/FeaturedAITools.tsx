import React, { useState, useMemo } from 'react';
import {
  Search,
  Star,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { AITool, ToolCategory, PricingType, ActivePage } from '../types';

interface FeaturedAIToolsProps {
  tools: AITool[];
  onSelectTool: (tool: AITool) => void;
  savedTools?: string[];
  savedToolIds?: string[];
  onToggleSaveTool: (toolId: string) => void;
  setActivePage?: (page: ActivePage) => void;
  isFullPage?: boolean;
  selectedCategory?: string;
  setSelectedCategory?: (cat: string) => void;
}

export const FeaturedAITools: React.FC<FeaturedAIToolsProps> = ({
  tools = [],
  onSelectTool,
  savedTools,
  savedToolIds,
  onToggleSaveTool,
  setActivePage,
  isFullPage = false,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPricing, setSelectedPricing] = useState<string>('All');

  const savedList = savedTools || savedToolIds || [];

  const categories = ['All', 'Free', 'Writing', 'Image', 'Video', 'Coding', 'Marketing', 'Productivity', 'Research', 'Design'];

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      // Category filter
      if (selectedCategory === 'Free') {
        if (tool.pricingType !== 'Free') return false;
      } else if (selectedCategory === 'Image') {
        if (tool.category !== 'Image Generation' && tool.category !== 'Design') return false;
      } else if (selectedCategory !== 'All' && !tool.category.toLowerCase().includes(selectedCategory.toLowerCase())) {
        return false;
      }

      // Pricing filter
      if (selectedPricing !== 'All' && tool.pricingType !== selectedPricing) {
        return false;
      }

      // Search query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = (tool.name || '').toLowerCase().includes(q);
        const matchesDesc = (tool.description || '').toLowerCase().includes(q);
        const matchesCat = (tool.category || '').toLowerCase().includes(q);
        const matchesTags = (tool.tags || []).some((t) => (t || '').toLowerCase().includes(q));
        return matchesName || matchesDesc || matchesCat || matchesTags;
      }

      return true;
    });
  }, [tools, searchQuery, selectedCategory, selectedPricing]);

  const displayTools = isFullPage ? filteredTools : filteredTools.slice(0, 8);

  const getBadgeStyle = (pricing: PricingType) => {
    switch (pricing) {
      case 'Free':
        return 'bg-emerald-950/90 text-emerald-400 border-emerald-500/40';
      case 'Freemium':
        return 'bg-cyan-950/90 text-cyan-400 border-cyan-500/40';
      case 'Free Trial':
        return 'bg-amber-950/90 text-amber-400 border-amber-500/40';
      case 'Paid':
        return 'bg-purple-950/90 text-purple-300 border-purple-500/40';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <section className={`py-16 ${isFullPage ? 'bg-slate-950 min-h-screen' : 'bg-slate-950'}`} id="ai-tools-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Tools Directory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            {isFullPage ? 'Explore the Best AI Tools Directory' : 'Popular AI Tools'}
          </h2>
          <p className="text-base text-slate-300">
            Discover useful AI tools for work, education, creativity, business, and daily productivity.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Box */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search AI tools (e.g. ChatGPT, Claude, Writing)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-500 placeholder-slate-500 transition-colors"
                id="search-ai-tools-input"
              />
            </div>

            {/* Pricing Type Filter Select */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <span className="text-xs text-slate-400 flex items-center gap-1 font-medium whitespace-nowrap">
                <Filter className="w-3.5 h-3.5 text-cyan-400" /> Pricing:
              </span>
              <select
                value={selectedPricing}
                onChange={(e) => setSelectedPricing(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                id="pricing-filter-select"
              >
                <option value="All">All Pricing Types</option>
                <option value="Free">100% Free</option>
                <option value="Freemium">Freemium</option>
                <option value="Free Trial">Free Trial</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
          </div>

          {/* Category Pills Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                      : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                  id={`cat-filter-${cat.toLowerCase()}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tools Cards Grid */}
        {displayTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayTools.map((tool) => {
              const isSaved = savedList.includes(tool.id);
              return (
                <div
                  key={tool.id}
                  className="group relative p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900 transition-all duration-300 flex flex-col justify-between shadow-lg"
                >
                  <div className="space-y-4">
                    {/* Top Row: Logo, Title, Bookmark */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={tool.logo}
                          alt={tool.name}
                          className="w-11 h-11 rounded-xl object-cover ring-1 ring-slate-700/80 group-hover:scale-105 transition-transform"
                        />
                        <div>
                          <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors font-heading">
                            {tool.name}
                          </h3>
                          <span className="text-[11px] text-slate-400 font-medium">
                            {tool.category}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => onToggleSaveTool(tool.id)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          isSaved
                            ? 'bg-cyan-950 text-cyan-400 border-cyan-500/50'
                            : 'text-slate-500 hover:text-slate-300 border-transparent hover:border-slate-800'
                        }`}
                        title={isSaved ? 'Remove from Saved' : 'Save Tool'}
                      >
                        {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Short Description */}
                    <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                      {tool.description}
                    </p>

                    {/* Tags & Rating */}
                    <div className="flex items-center justify-between text-xs pt-1">
                      <div className="flex items-center gap-1 text-amber-400 font-semibold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{tool.rating}</span>
                        <span className="text-[10px] text-slate-500">({tool.reviewCount})</span>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${getBadgeStyle(
                          tool.pricingType
                        )}`}
                      >
                        {tool.pricingType}
                      </span>
                    </div>

                    {/* Best for excerpt */}
                    <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800/80 text-[11px] text-slate-400">
                      <span className="font-semibold text-slate-300">Best for: </span>
                      <span className="line-clamp-1">{tool.bestFor}</span>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onSelectTool(tool)}
                      className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-cyan-950 text-slate-200 hover:text-cyan-300 border border-slate-700 hover:border-cyan-500/30 text-xs font-bold transition-all text-center"
                      id={`learn-more-tool-${tool.id}`}
                    >
                      Learn More
                    </button>

                    <a
                      href={tool.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                      title={`Visit ${tool.name} official site`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-12 text-center bg-slate-900/40 rounded-2xl border border-slate-800 text-slate-400">
            <p className="text-sm font-semibold">No AI tools matched your filter criteria.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedPricing('All');
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-slate-800 text-cyan-400 text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* View All Button on Homepage */}
        {!isFullPage && setActivePage && (
          <div className="text-center pt-4">
            <button
              onClick={() => {
                setActivePage('tools');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-400 border border-cyan-500/30 font-bold text-xs transition-all shadow-md"
            >
              <span>Explore All {tools.length}+ AI Tools</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
