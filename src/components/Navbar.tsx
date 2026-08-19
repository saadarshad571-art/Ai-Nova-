import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  BookOpen,
  Wrench,
  GraduationCap,
  FileText,
  Megaphone,
  User,
  ShieldCheck,
  Menu,
  X,
  Compass,
  Zap,
  Bookmark,
  LogOut
} from 'lucide-react';
import { ActivePage, UserProfile } from '../types';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  onOpenSearch: () => void;
  onOpenAuth: () => void;
  onOpenDashboard: () => void;
  onOpenAdmin: () => void;
  onOpenAIAssistant: () => void;
  currentUser: UserProfile | null;
  onLogout: () => void;
  savedToolsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  onOpenSearch,
  onOpenAuth,
  onOpenDashboard,
  onOpenAdmin,
  onOpenAIAssistant,
  currentUser,
  onLogout,
  savedToolsCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: ActivePage; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Compass className="w-4 h-4" /> },
    { id: 'tools', label: 'AI Tools', icon: <Wrench className="w-4 h-4" /> },
    { id: 'courses', label: 'Courses', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'tutorials', label: 'Tutorials', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'marketing', label: 'Digital Marketing', icon: <Megaphone className="w-4 h-4" /> },
    { id: 'blog', label: 'Blog', icon: <FileText className="w-4 h-4" /> },
    { id: 'about', label: 'About', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact', icon: <Zap className="w-4 h-4" /> },
  ];

  const handleNavClick = (page: ActivePage) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/85 border-b border-slate-800/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group text-left focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded-lg p-1"
          id="brand-logo-button"
        >
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-[2px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent font-heading">
              AI NOVA
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-400 uppercase font-sans">
              LEARN • APPLY • GROW
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'text-cyan-400 bg-cyan-950/50 border border-cyan-500/30 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900/80'
                }`}
                id={`nav-link-${item.id}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Header Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* AI Nova Assistant Trigger */}
          <button
            onClick={onOpenAIAssistant}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-950/60 text-purple-300 border border-purple-500/30 hover:bg-purple-900/50 hover:text-purple-200 transition-all"
            title="Ask AI Nova Assistant & Prompt Generator"
            id="ai-assistant-btn"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>AI Assistant</span>
          </button>

          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900/80 transition-colors border border-transparent hover:border-slate-800"
            title="Search AI Tools, Courses & Tutorials"
            id="global-search-btn"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Saved Bookmarks Counter */}
          <button
            onClick={onOpenDashboard}
            className="relative p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900/80 transition-colors"
            title="Saved Tools & Bookmarks"
            id="saved-bookmarks-btn"
          >
            <Bookmark className="w-5 h-5" />
            {savedToolsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 text-slate-950 text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
                {savedToolsCount}
              </span>
            )}
          </button>

          {/* User Account / Profile */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenDashboard}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all text-xs text-slate-200 font-medium"
                id="user-dashboard-btn"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-6 h-6 rounded-full object-cover ring-1 ring-cyan-500"
                />
                <span className="hidden md:inline max-w-[100px] truncate">{currentUser.name}</span>
              </button>
              {currentUser.role === 'admin' && (
                <button
                  onClick={onOpenAdmin}
                  className="p-2 rounded-lg bg-cyan-950/80 text-cyan-400 border border-cyan-500/40 hover:bg-cyan-900/80 transition-colors"
                  title="Admin CMS Dashboard"
                  id="admin-dashboard-btn"
                >
                  <ShieldCheck className="w-5 h-5" />
                </button>
              )}
              <button
                onClick={onLogout}
                className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-900 transition-colors"
                title="Logout"
                id="logout-btn"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors"
              id="auth-login-btn"
            >
              <User className="w-4 h-4 text-cyan-400" />
              <span>Sign In</span>
            </button>
          )}

          {/* Primary CTA: Explore AI Tools */}
          <button
            onClick={() => handleNavClick('tools')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded-lg text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 hover:from-cyan-300 hover:to-blue-300 transition-all duration-200 shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 transform hover:-translate-y-0.5"
            id="explore-ai-tools-btn"
          >
            Explore AI Tools
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900 transition-colors focus:outline-none"
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 backdrop-blur-2xl border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activePage === item.id
                    ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenAIAssistant();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-purple-950/80 text-purple-300 border border-purple-500/40 font-medium text-sm"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>AI Assistant & Prompt Optimizer</span>
            </button>

            {!currentUser && (
              <button
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-lg bg-slate-900 text-slate-200 border border-slate-800 font-medium text-sm flex items-center justify-center gap-2"
              >
                <User className="w-4 h-4 text-cyan-400" />
                <span>Sign In / Create Account</span>
              </button>
            )}

            <button
              onClick={() => handleNavClick('tools')}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm text-center shadow-lg shadow-cyan-500/20"
            >
              Explore AI Tools
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
