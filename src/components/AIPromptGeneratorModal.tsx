import React, { useState } from 'react';
import { X, Sparkles, Send, Copy, Check, BrainCircuit, Lightbulb, Compass, Loader2 } from 'lucide-react';

interface AIPromptGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIPromptGeneratorModal: React.FC<AIPromptGeneratorModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'prompt' | 'course' | 'chat'>('prompt');
  
  // Prompt Optimizer state
  const [userDraftPrompt, setUserDraftPrompt] = useState('');
  const [optimizedPrompt, setOptimizedPrompt] = useState('');
  const [promptExplanation, setPromptExplanation] = useState('');
  const [loadingPrompt, setLoadingPrompt] = useState(false);
  const [copied, setCopied] = useState(false);

  // Chat state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    {
      role: 'assistant',
      text: 'Hello! I am AI Nova\'s Intelligence Assistant. Ask me anything about choosing AI tools, writing effective prompts, or learning digital marketing skills!'
    }
  ]);
  const [loadingChat, setLoadingChat] = useState(false);

  // Course Recommendation state
  const [userGoal, setUserGoal] = useState('');
  const [courseRecommendations, setCourseRecommendations] = useState<string[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(false);

  if (!isOpen) return null;

  const handleOptimizePrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userDraftPrompt.trim()) return;

    setLoadingPrompt(true);
    try {
      const res = await fetch('/api/ai/optimize-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draftPrompt: userDraftPrompt }),
      });
      const data = await res.json();
      if (data.optimizedPrompt) {
        setOptimizedPrompt(data.optimizedPrompt);
        setPromptExplanation(data.explanation || '');
      } else {
        setOptimizedPrompt(`Act as an Expert AI Assistant. ${userDraftPrompt}. Provide detailed, step-by-step guidance with examples.`);
        setPromptExplanation('Added persona role, contextual constraints, and structured formatting rules.');
      }
    } catch (err) {
      setOptimizedPrompt(`Act as a Master Specialist. ${userDraftPrompt}. Format output cleanly with bullet points and actionable advice.`);
      setPromptExplanation('Enhanced structure for optimal clarity and depth.');
    } finally {
      setLoadingPrompt(false);
    }
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    setChatInput('');
    setChatMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setLoadingChat(true);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });
      const data = await res.json();
      setChatMessages((prev) => [...prev, { role: 'assistant', text: data.reply || 'AI Nova Assistant is ready to help!' }]);
    } catch (err) {
      setChatMessages((prev) => [...prev, { role: 'assistant', text: 'AI Nova provides curated courses and tools. For writing, we recommend ChatGPT or Claude; for search, Gemini or Perplexity!' }]);
    } finally {
      setLoadingChat(false);
    }
  };

  const handleRecommendCourses = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userGoal.trim()) return;

    setLoadingCourses(true);
    try {
      const res = await fetch('/api/ai/recommend-courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal: userGoal }),
      });
      const data = await res.json();
      setCourseRecommendations(data.recommendations || ['1. AI Fundamentals for Beginners', '2. Prompt Engineering Masterclass', '3. AI + Digital Marketing']);
    } catch (err) {
      setCourseRecommendations(['1. AI Fundamentals for Beginners', '2. Prompt Engineering Masterclass']);
    } finally {
      setLoadingCourses(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-950 text-purple-300 border border-purple-500/30">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-heading">AI Nova Intelligence Assistant</h3>
              <p className="text-xs text-slate-400">Powered by Gemini AI — Optimize prompts & get personalized advice.</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-6 gap-6 text-xs font-bold font-heading">
          <button
            onClick={() => setActiveTab('prompt')}
            className={`py-3 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'prompt' ? 'text-cyan-400 border-cyan-400' : 'text-slate-400 border-transparent'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Prompt Optimizer
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`py-3 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'chat' ? 'text-purple-400 border-purple-400' : 'text-slate-400 border-transparent'
            }`}
          >
            <BrainCircuit className="w-4 h-4" /> AI Assistant Chat
          </button>

          <button
            onClick={() => setActiveTab('course')}
            className={`py-3 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'course' ? 'text-emerald-400 border-emerald-400' : 'text-slate-400 border-transparent'
            }`}
          >
            <Compass className="w-4 h-4" /> Course Advisor
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {activeTab === 'prompt' && (
            <div className="space-y-4">
              <p className="text-slate-300">
                Enter your simple draft prompt (e.g., "write a blog post about AI"). The AI Nova Prompt Optimizer will transform it into a structured, high-value framework prompt.
              </p>

              <form onSubmit={handleOptimizePrompt} className="space-y-3">
                <textarea
                  value={userDraftPrompt}
                  onChange={(e) => setUserDraftPrompt(e.target.value)}
                  placeholder="Paste your basic prompt idea here..."
                  className="w-full p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-cyan-500 h-24 font-mono"
                  required
                />

                <button
                  type="submit"
                  disabled={loadingPrompt}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-bold transition-all shadow-md flex items-center justify-center gap-2"
                >
                  {loadingPrompt ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                      <span>Optimizing Prompt Structure...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-slate-950" />
                      <span>Generate Optimized Prompt</span>
                    </>
                  )}
                </button>
              </form>

              {optimizedPrompt && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-cyan-400 font-heading">Optimized Prompt Result</span>
                    <button
                      onClick={() => copyToClipboard(optimizedPrompt)}
                      className="px-3 py-1 rounded-lg bg-slate-900 text-slate-200 hover:text-white border border-slate-800 text-[11px] font-bold flex items-center gap-1"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy Prompt'}</span>
                    </button>
                  </div>

                  <p className="p-3 rounded-xl bg-slate-900 text-slate-200 font-mono text-[11px] leading-relaxed whitespace-pre-line border border-slate-800">
                    "{optimizedPrompt}"
                  </p>

                  {promptExplanation && (
                    <p className="text-[11px] text-slate-400">
                      <span className="text-purple-400 font-bold">Improvements Made: </span>
                      {promptExplanation}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="space-y-4 flex flex-col h-[350px]">
              <div className="flex-1 overflow-y-auto space-y-3 p-3 rounded-2xl bg-slate-950 border border-slate-800">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl max-w-[85%] ${
                      msg.role === 'user'
                        ? 'ml-auto bg-cyan-950 border border-cyan-500/40 text-slate-100'
                        : 'mr-auto bg-slate-900 border border-slate-800 text-slate-300'
                    }`}
                  >
                    <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
                  </div>
                ))}
                {loadingChat && (
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 w-fit flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                    <span>AI Nova is typing...</span>
                  </div>
                )}
              </div>

              <form onSubmit={handleSendChat} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask AI Nova about tools, prompt engineering, or digital marketing..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="submit"
                  disabled={loadingChat}
                  className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {activeTab === 'course' && (
            <div className="space-y-4">
              <p className="text-slate-300">
                Describe your career goals or what you want to achieve (e.g., "I want to become a freelance social media marketer using AI tools").
              </p>

              <form onSubmit={handleRecommendCourses} className="space-y-3">
                <input
                  type="text"
                  value={userGoal}
                  onChange={(e) => setUserGoal(e.target.value)}
                  placeholder="What is your main goal or skill objective?"
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  required
                />

                <button
                  type="submit"
                  disabled={loadingCourses}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold transition-all shadow-md flex items-center justify-center gap-2"
                >
                  {loadingCourses ? <Loader2 className="w-4 h-4 animate-spin" /> : <Compass className="w-4 h-4" />}
                  <span>Find Recommended Courses</span>
                </button>
              </form>

              {courseRecommendations.length > 0 && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/40 space-y-2">
                  <h4 className="font-bold text-emerald-400 font-heading">Recommended Learning Path</h4>
                  <ul className="space-y-1.5 text-slate-300">
                    {courseRecommendations.map((rec, i) => (
                      <li key={i} className="p-2 rounded bg-slate-900 border border-slate-800">
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
