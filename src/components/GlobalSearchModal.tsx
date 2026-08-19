import React, { useState, useMemo } from 'react';
import { Search, X, Wrench, GraduationCap, BookOpen, FileText, Download, ArrowRight } from 'lucide-react';
import { AITool, Course, Tutorial, BlogPost, FreeResource } from '../types';

interface GlobalSearchModalProps {
  isOpen?: boolean;
  onClose: () => void;
  tools?: AITool[];
  courses?: Course[];
  tutorials?: Tutorial[];
  posts?: BlogPost[];
  articles?: BlogPost[];
  resources?: FreeResource[];
  onSelectTool?: (tool: AITool) => void;
  onSelectCourse?: (course: Course) => void;
  onSelectTutorial?: (tutorial: Tutorial) => void;
  onSelectArticle?: (article: BlogPost) => void;
  onSelectPost?: (post: BlogPost) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  tools = [],
  courses = [],
  tutorials = [],
  posts,
  articles,
  resources = [],
  onSelectTool,
  onSelectCourse,
  onSelectTutorial,
  onSelectArticle,
  onSelectPost,
}) => {
  const [query, setQuery] = useState('');

  const postsList = posts || articles || [];

  const searchResults = useMemo(() => {
    if (!query.trim()) return null;
    const q = query.toLowerCase();

    return {
      tools: (tools || []).filter((t) => t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)),
      courses: (courses || []).filter((c) => c.title.toLowerCase().includes(q) || c.shortDescription.toLowerCase().includes(q)),
      tutorials: (tutorials || []).filter((tut) => tut.title.toLowerCase().includes(q) || tut.category.toLowerCase().includes(q)),
      posts: postsList.filter((p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)),
      resources: (resources || []).filter((r) => r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)),
    };
  }, [query, tools, courses, tutorials, postsList, resources]);

  if (isOpen === false) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden space-y-4 p-6">
        {/* Search Input Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ChatGPT, Prompting, Digital Marketing, Courses..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-cyan-500 placeholder-slate-500 font-medium"
            autoFocus
            id="global-modal-search-input"
          />
          <button
            onClick={onClose}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Container */}
        {searchResults ? (
          <div className="max-h-[60vh] overflow-y-auto space-y-6 pr-1">
            {/* AI Tools Matches */}
            {searchResults.tools.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-cyan-400 font-heading flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5" /> AI Tools ({searchResults.tools.length})
                </span>
                <div className="space-y-1.5">
                  {searchResults.tools.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        onSelectTool?.(t);
                        onClose();
                      }}
                      className="w-full p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left flex items-center justify-between text-xs transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <img src={t.logo} alt={t.name} className="w-6 h-6 rounded-lg object-cover" />
                        <span className="font-bold text-white">{t.name}</span>
                        <span className="text-slate-500">• {t.category}</span>
                      </div>
                      <span className="text-cyan-400 font-semibold">{t.pricingType}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Courses Matches */}
            {searchResults.courses.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-purple-400 font-heading flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" /> Courses ({searchResults.courses.length})
                </span>
                <div className="space-y-1.5">
                  {searchResults.courses.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        onSelectCourse?.(c);
                        onClose();
                      }}
                      className="w-full p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left flex items-center justify-between text-xs transition-colors"
                    >
                      <span className="font-bold text-white">{c.title}</span>
                      <span className="text-purple-300 font-semibold">{c.isFree ? 'Free' : `$${c.price}`}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tutorials Matches */}
            {searchResults.tutorials.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-blue-400 font-heading flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" /> Tutorials ({searchResults.tutorials.length})
                </span>
                <div className="space-y-1.5">
                  {searchResults.tutorials.map((tut) => (
                    <button
                      key={tut.id}
                      onClick={() => {
                        onSelectTutorial?.(tut);
                        onClose();
                      }}
                      className="w-full p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left flex items-center justify-between text-xs transition-colors"
                    >
                      <span className="font-bold text-white">{tut.title}</span>
                      <span className="text-slate-400">{tut.readTime}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Blog Matches */}
            {searchResults.posts.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-300 font-heading flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" /> Blog Articles ({searchResults.posts.length})
                </span>
                <div className="space-y-1.5">
                  {searchResults.posts.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        if (onSelectArticle) onSelectArticle(p);
                        else if (onSelectPost) onSelectPost(p);
                        onClose();
                      }}
                      className="w-full p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left flex items-center justify-between text-xs transition-colors"
                    >
                      <span className="font-bold text-white">{p.title}</span>
                      <span className="text-slate-500">{p.date}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-6 text-center text-xs text-slate-500 space-y-2">
            <p>Type keywords like "ChatGPT", "Prompting", "SEO", "Free Tools" to search across the entire website.</p>
          </div>
        )}
      </div>
    </div>
  );
};
