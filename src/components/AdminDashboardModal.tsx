import React, { useState } from 'react';
import { X, Shield, Plus, Trash2, Edit3, Save, CheckCircle2, Wrench, GraduationCap, FileText, Users } from 'lucide-react';
import { AITool, Course, BlogPost } from '../types';

interface AdminDashboardModalProps {
  onClose: () => void;
  tools: AITool[];
  courses: Course[];
  articles: BlogPost[];
  onCreateTool: (tool: AITool) => void;
  onCreateCourse: (course: Course) => void;
  onCreateArticle: (article: BlogPost) => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  onClose,
  tools,
  courses,
  articles,
  onCreateTool,
  onCreateCourse,
  onCreateArticle,
}) => {
  const [activeTab, setActiveTab] = useState<'tools' | 'courses' | 'subscribers'>('tools');
  const [showAddToolForm, setShowAddToolForm] = useState(false);

  // Add Tool Form state
  const [newToolName, setNewToolName] = useState('');
  const [newToolCategory, setNewToolCategory] = useState('Writing');
  const [newToolPricing, setNewToolPricing] = useState<'Free' | 'Freemium' | 'Paid' | 'Free Trial'>('Freemium');
  const [newToolDesc, setNewToolDesc] = useState('');
  const [newToolUrl, setNewToolUrl] = useState('');

  const handleCreateTool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newToolName || !newToolDesc) return;

    const createdTool: AITool = {
      id: `tool-${Date.now()}`,
      name: newToolName,
      category: newToolCategory as any,
      pricingType: newToolPricing,
      description: newToolDesc,
      fullDescription: newToolDesc,
      officialUrl: newToolUrl || 'https://google.com',
      logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&h=120&q=80',
      rating: 4.8,
      reviewCount: 1,
      popular: true,
      bestFor: 'General usage and productivity',
      features: ['AI generation', 'API support'],
      tags: [newToolCategory.toLowerCase(), 'ai'],
    };

    onCreateTool(createdTool);
    setNewToolName('');
    setNewToolDesc('');
    setShowAddToolForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Admin Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-500/30">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-heading">AI Nova Control Center (Admin CMS)</h3>
              <p className="text-xs text-slate-400">Manage tools directory, course catalog, and subscriber lists.</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-6 gap-6 text-xs font-bold font-heading">
          <button
            onClick={() => setActiveTab('tools')}
            className={`py-3 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'tools' ? 'text-cyan-400 border-cyan-400' : 'text-slate-400 border-transparent'
            }`}
          >
            <Wrench className="w-4 h-4" /> Manage AI Tools ({tools.length})
          </button>

          <button
            onClick={() => setActiveTab('courses')}
            className={`py-3 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'courses' ? 'text-purple-400 border-purple-400' : 'text-slate-400 border-transparent'
            }`}
          >
            <GraduationCap className="w-4 h-4" /> Course Catalog ({courses.length})
          </button>

          <button
            onClick={() => setActiveTab('subscribers')}
            className={`py-3 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'subscribers' ? 'text-emerald-400 border-emerald-400' : 'text-slate-400 border-transparent'
            }`}
          >
            <Users className="w-4 h-4" /> Newsletter Metrics
          </button>
        </div>

        {/* Admin Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === 'tools' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white font-heading">Current AI Tools Directory</h4>
                <button
                  onClick={() => setShowAddToolForm(!showAddToolForm)}
                  className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md"
                  id="admin-add-tool-btn"
                >
                  <Plus className="w-4 h-4" />
                  <span>{showAddToolForm ? 'Close Form' : 'Add New AI Tool'}</span>
                </button>
              </div>

              {/* Add Tool Form */}
              {showAddToolForm && (
                <form onSubmit={handleCreateTool} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 text-xs">
                  <h5 className="font-bold text-cyan-300 font-heading">Add Tool to Public Directory</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Tool Name (e.g. Perplexity AI)"
                      value={newToolName}
                      onChange={(e) => setNewToolName(e.target.value)}
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white"
                      required
                    />
                    <select
                      value={newToolPricing}
                      onChange={(e) => setNewToolPricing(e.target.value as any)}
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white"
                    >
                      <option value="Free">Free</option>
                      <option value="Freemium">Freemium</option>
                      <option value="Free Trial">Free Trial</option>
                      <option value="Paid">Paid</option>
                    </select>
                  </div>

                  <input
                    type="url"
                    placeholder="Official Web URL (https://...)"
                    value={newToolUrl}
                    onChange={(e) => setNewToolUrl(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white"
                  />

                  <textarea
                    placeholder="Short Description of tool capabilities..."
                    value={newToolDesc}
                    onChange={(e) => setNewToolDesc(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white h-20"
                    required
                  />

                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs"
                  >
                    Publish Tool Live
                  </button>
                </form>
              )}

              {/* Tools List */}
              <div className="space-y-2">
                {tools.map((t) => (
                  <div key={t.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <img src={t.logo} alt={t.name} className="w-8 h-8 rounded-lg object-cover" />
                      <div>
                        <span className="font-bold text-white block">{t.name}</span>
                        <span className="text-[10px] text-slate-400">{t.category} • {t.pricingType}</span>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded bg-slate-900 text-cyan-400 font-semibold border border-slate-800 text-[10px]">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-white font-heading">Course Catalog Overview</h4>
              {courses.map((c) => (
                <div key={c.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                  <span className="font-bold text-white">{c.title}</span>
                  <span className="text-purple-300 font-bold">{c.isFree ? 'Free' : `$${c.price}`}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'subscribers' && (
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-bold text-white font-heading text-sm">Active Newsletter Subscribers</span>
                <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-400 font-bold">12,450 Verified</span>
              </div>
              <p className="text-slate-400">
                AI Nova sends weekly digest updates every Tuesday at 9:00 AM UTC.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
