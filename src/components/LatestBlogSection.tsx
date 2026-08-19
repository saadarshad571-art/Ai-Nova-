import React, { useState } from 'react';
import { FileText, Clock, ArrowRight, User, Calendar, Sparkles } from 'lucide-react';
import { BlogPost, ActivePage } from '../types';

interface LatestBlogSectionProps {
  posts?: BlogPost[];
  articles?: BlogPost[];
  onSelectPost?: (post: BlogPost) => void;
  onSelectArticle?: (article: BlogPost) => void;
  setActivePage?: (page: ActivePage) => void;
  isFullPage?: boolean;
}

export const LatestBlogSection: React.FC<LatestBlogSectionProps> = ({
  posts,
  articles,
  onSelectPost,
  onSelectArticle,
  setActivePage,
  isFullPage = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AI News', 'AI Tools', 'Digital Marketing', 'Productivity', 'Prompt Engineering'];

  const postsList = posts || articles || [];

  const filteredPosts = postsList.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category === selectedCategory;
  });

  return (
    <section className={`py-16 ${isFullPage ? 'bg-slate-950 min-h-screen' : 'bg-slate-900/40'}`} id="blog-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-semibold">
            <FileText className="w-3.5 h-3.5" />
            <span>AI Nova Journal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Latest AI News, Insights & Articles
          </h2>
          <p className="text-base text-slate-300">
            In-depth analysis, emerging technology trends, AI industry updates, and expert productivity advice.
          </p>

          {/* Category Pills */}
          <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="group p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div className="space-y-4">
                {/* Image */}
                <div className="relative rounded-xl overflow-hidden h-44 bg-slate-950 border border-slate-800">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-slate-950/90 text-cyan-400 border border-cyan-500/30 text-[10px] font-bold">
                    {post.category}
                  </div>
                </div>

                {/* Author & Date */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <div className="flex items-center gap-2">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-5 h-5 rounded-full object-cover"
                    />
                    <span>{post.author.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Title & Summary */}
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors font-heading leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                    {post.summary}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 mt-4 border-t border-slate-800/80">
                <button
                  onClick={() => {
                    if (onSelectArticle) onSelectArticle(post);
                    else if (onSelectPost) onSelectPost(post);
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-cyan-950 text-slate-200 hover:text-cyan-300 border border-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  id={`read-article-btn-${post.id}`}
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {!isFullPage && setActivePage && (
          <div className="text-center pt-2">
            <button
              onClick={() => {
                setActivePage('blog');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-400 border border-cyan-500/30 text-xs font-bold transition-all"
            >
              <span>Visit AI Nova Blog Journal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
