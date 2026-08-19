import React, { useState, useEffect } from 'react';
import {
  ActivePage,
  AITool,
  Course,
  BlogPost,
  Tutorial,
  UserProfile,
} from './types';
import {
  INITIAL_AI_TOOLS,
  INITIAL_COURSES,
  INITIAL_TUTORIALS,
  INITIAL_BLOG_POSTS,
  INITIAL_FREE_RESOURCES,
  TOOL_COMPARISON_DATA,
  INITIAL_USER,
} from './data/mockData';

// Components
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustedFeatures } from './components/TrustedFeatures';
import { WhatIsAINova } from './components/WhatIsAINova';
import { FeaturedAITools } from './components/FeaturedAITools';
import { AICoursesSection } from './components/AICoursesSection';
import { AITutorialsSection } from './components/AITutorialsSection';
import { DigitalMarketingSection } from './components/DigitalMarketingSection';
import { ToolComparisonSection } from './components/ToolComparisonSection';
import { FreeResourcesSection } from './components/FreeResourcesSection';
import { LatestBlogSection } from './components/LatestBlogSection';
import { NewsletterSection } from './components/NewsletterSection';
import { SocialCTASection } from './components/SocialCTASection';
import { Footer } from './components/Footer';

// Modals & Subpages
import { CourseDetailModal } from './components/CourseDetailModal';
import { ToolDetailModal } from './components/ToolDetailModal';
import { ArticleModal } from './components/ArticleModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { AuthModal } from './components/AuthModal';
import { UserDashboardModal } from './components/UserDashboardModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { AIPromptGeneratorModal } from './components/AIPromptGeneratorModal';
import { LegalModal } from './components/LegalModal';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { FAQPage } from './components/FAQPage';
import { FloatingAIAssistant } from './components/FloatingAIAssistant';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedToolCategory, setSelectedToolCategory] = useState<string>('All');

  // Dynamic collections
  const [toolsList, setToolsList] = useState<AITool[]>(INITIAL_AI_TOOLS);
  const [coursesList, setCoursesList] = useState<Course[]>(INITIAL_COURSES);
  const [articlesList, setArticlesList] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);

  // Selected modals
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedTool, setSelectedTool] = useState<AITool | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);

  // System Modals
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isUserDashboardOpen, setIsUserDashboardOpen] = useState<boolean>(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState<boolean>(false);
  const [isPromptGeneratorOpen, setIsPromptGeneratorOpen] = useState<boolean>(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'cookies' | null>(null);

  // User Authentication State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(INITIAL_USER);

  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  // Auth Handlers
  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsUserDashboardOpen(false);
    setIsAdminDashboardOpen(false);
  };

  // Toggle bookmark / save tools
  const toggleSaveTool = (toolId: string) => {
    if (!currentUser) {
      setIsAuthOpen(true);
      return;
    }
    const savedTools = currentUser.savedTools || [];
    const isSaved = savedTools.includes(toolId);
    const updatedTools = isSaved
      ? savedTools.filter((id) => id !== toolId)
      : [...savedTools, toolId];

    setCurrentUser({
      ...currentUser,
      savedTools: updatedTools,
    });
  };

  // Enroll in Course
  const handleEnrollCourse = (courseId: string) => {
    if (!currentUser) {
      setIsAuthOpen(true);
      return;
    }
    const enrolledCourses = currentUser.enrolledCourses || [];
    if (!enrolledCourses.includes(courseId)) {
      setCurrentUser({
        ...currentUser,
        enrolledCourses: [...enrolledCourses, courseId],
      });
    }
    setIsUserDashboardOpen(true);
  };

  // Add new items from Admin Dashboard
  const handleCreateTool = (newTool: AITool) => {
    setToolsList((prev) => [newTool, ...prev]);
  };

  const handleCreateCourse = (newCourse: Course) => {
    setCoursesList((prev) => [newCourse, ...prev]);
  };

  const handleCreateArticle = (newArticle: BlogPost) => {
    setArticlesList((prev) => [newArticle, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Header Navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenDashboard={() => setIsUserDashboardOpen(true)}
        onOpenAdmin={() => setIsAdminDashboardOpen(true)}
        onOpenAIAssistant={() => setIsPromptGeneratorOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
        savedToolsCount={currentUser?.savedTools.length || 0}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection
              setActivePage={setActivePage}
              onOpenAIAssistant={() => setIsPromptGeneratorOpen(true)}
            />

            <TrustedFeatures />

            <WhatIsAINova setActivePage={setActivePage} />

            <FeaturedAITools
              tools={toolsList}
              onSelectTool={setSelectedTool}
              selectedCategory={selectedToolCategory}
              setSelectedCategory={setSelectedToolCategory}
              savedTools={currentUser?.savedTools || []}
              onToggleSaveTool={toggleSaveTool}
            />

            <AICoursesSection
              courses={coursesList}
              onSelectCourse={setSelectedCourse}
              enrolledCourseIds={currentUser?.enrolledCourses || []}
              setActivePage={setActivePage}
            />

            <AITutorialsSection
              tutorials={INITIAL_TUTORIALS}
              onSelectArticle={(article) => setSelectedArticle(article)}
              setActivePage={setActivePage}
            />

            <DigitalMarketingSection
              setActivePage={setActivePage}
              onOpenPromptGenerator={() => setIsPromptGeneratorOpen(true)}
            />

            <ToolComparisonSection
              comparisons={TOOL_COMPARISON_DATA}
              onSelectToolByName={(name) => {
                const found = toolsList.find((t) => t.name.toLowerCase().includes(name.toLowerCase()));
                if (found) setSelectedTool(found);
              }}
            />

            <FreeResourcesSection resources={INITIAL_FREE_RESOURCES} />

            <LatestBlogSection
              articles={articlesList}
              onSelectArticle={setSelectedArticle}
              setActivePage={setActivePage}
            />

            <NewsletterSection />

            <SocialCTASection />
          </>
        )}

        {/* Dedicated Tools Explorer Page */}
        {activePage === 'tools' && (
          <div className="py-12 bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center space-y-3">
                <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-semibold">
                  Full AI Directory
                </span>
                <h1 className="text-4xl font-extrabold font-heading text-white">
                  Discover Top Artificial Intelligence Tools
                </h1>
                <p className="text-sm text-slate-300 max-w-xl mx-auto">
                  Compare tested AI solutions across writing, design, video, code, and marketing with complete free plan transparency.
                </p>
              </div>

              <FeaturedAITools
                tools={toolsList}
                onSelectTool={setSelectedTool}
                selectedCategory={selectedToolCategory}
                setSelectedCategory={setSelectedToolCategory}
                savedTools={currentUser?.savedTools || []}
                onToggleSaveTool={toggleSaveTool}
              />
            </div>
          </div>
        )}

        {/* Dedicated Courses Page */}
        {activePage === 'courses' && (
          <div className="py-12 bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center space-y-3">
                <span className="px-3 py-1 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30 text-xs font-semibold">
                  Educational Pathways
                </span>
                <h1 className="text-4xl font-extrabold font-heading text-white">
                  Step-By-Step AI & Digital Skills Courses
                </h1>
                <p className="text-sm text-slate-300 max-w-xl mx-auto">
                  Master prompt engineering, generative design, content automation, and digital marketing strategy.
                </p>
              </div>

              <AICoursesSection
                courses={coursesList}
                onSelectCourse={setSelectedCourse}
                enrolledCourseIds={currentUser?.enrolledCourses || []}
                setActivePage={setActivePage}
                isFullPage
              />
            </div>
          </div>
        )}

        {/* Dedicated Tutorials Page */}
        {activePage === 'tutorials' && (
          <div className="py-12 bg-slate-950">
            <AITutorialsSection
              tutorials={INITIAL_TUTORIALS}
              onSelectArticle={(article) => setSelectedArticle(article)}
              setActivePage={setActivePage}
            />
          </div>
        )}

        {/* Dedicated Marketing Page */}
        {activePage === 'marketing' && (
          <div className="py-12 bg-slate-950">
            <DigitalMarketingSection
              setActivePage={setActivePage}
              onOpenPromptGenerator={() => setIsPromptGeneratorOpen(true)}
            />
          </div>
        )}

        {/* Dedicated Blog Page */}
        {activePage === 'blog' && (
          <div className="py-12 bg-slate-950">
            <LatestBlogSection
              articles={articlesList}
              onSelectArticle={setSelectedArticle}
              setActivePage={setActivePage}
            />
          </div>
        )}

        {/* Dedicated Comparison Page */}
        {activePage === 'comparison' && (
          <div className="py-12 bg-slate-950">
            <ToolComparisonSection
              comparisons={TOOL_COMPARISON_DATA}
              onSelectToolByName={(name) => {
                const found = toolsList.find((t) => t.name.toLowerCase().includes(name.toLowerCase()));
                if (found) setSelectedTool(found);
              }}
            />
          </div>
        )}

        {/* Dedicated Free Resources Page */}
        {activePage === 'resources' && (
          <div className="py-12 bg-slate-950">
            <FreeResourcesSection resources={INITIAL_FREE_RESOURCES} />
          </div>
        )}

        {/* Dedicated About Page */}
        {activePage === 'about' && <AboutPage setActivePage={setActivePage} />}

        {/* Dedicated Contact Page */}
        {activePage === 'contact' && <ContactPage />}

        {/* Dedicated FAQ Page */}
        {activePage === (('faq' as unknown) as ActivePage) && <FAQPage />}
      </main>

      {/* Global Footer */}
      <Footer
        setActivePage={setActivePage}
        onOpenLegalModal={(type) => setLegalModalType(type)}
      />

      {/* Floating AI Nova Smart Assistant */}
      <FloatingAIAssistant />

      {/* --- MODALS --- */}

      {/* Tool Details Modal */}
      {selectedTool && (
        <ToolDetailModal
          tool={selectedTool}
          onClose={() => setSelectedTool(null)}
          isSaved={(currentUser?.savedTools || []).includes(selectedTool.id)}
          onToggleSave={() => toggleSaveTool(selectedTool.id)}
        />
      )}

      {/* Course Details Modal */}
      {selectedCourse && (
        <CourseDetailModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onEnroll={handleEnrollCourse}
          isEnrolled={(currentUser?.enrolledCourses || []).includes(selectedCourse.id)}
        />
      )}

      {/* Blog Article / Tutorial View Modal */}
      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}

      {/* Global Search Modal */}
      {isSearchOpen && (
        <GlobalSearchModal
          onClose={() => setIsSearchOpen(false)}
          tools={toolsList}
          courses={coursesList}
          articles={articlesList}
          onSelectTool={(t) => {
            setSelectedTool(t);
            setIsSearchOpen(false);
          }}
          onSelectCourse={(c) => {
            setSelectedCourse(c);
            setIsSearchOpen(false);
          }}
          onSelectArticle={(a) => {
            setSelectedArticle(a);
            setIsSearchOpen(false);
          }}
        />
      )}

      {/* Auth Login/Signup Modal */}
      {isAuthOpen && (
        <AuthModal
          onClose={() => setIsAuthOpen(false)}
          onLogin={handleLogin}
        />
      )}

      {/* User Dashboard Modal */}
      {isUserDashboardOpen && currentUser && (
        <UserDashboardModal
          user={currentUser}
          tools={toolsList}
          courses={coursesList}
          tutorials={INITIAL_TUTORIALS}
          onClose={() => setIsUserDashboardOpen(false)}
          onLogout={handleLogout}
          onSelectTool={setSelectedTool}
          onSelectCourse={setSelectedCourse}
        />
      )}

      {/* Admin Dashboard Modal */}
      {isAdminDashboardOpen && (
        <AdminDashboardModal
          tools={toolsList}
          courses={coursesList}
          articles={articlesList}
          onClose={() => setIsAdminDashboardOpen(false)}
          onCreateTool={handleCreateTool}
          onCreateCourse={handleCreateCourse}
          onCreateArticle={handleCreateArticle}
        />
      )}

      {/* AI Prompt Engineering Optimizer Modal */}
      {isPromptGeneratorOpen && (
        <AIPromptGeneratorModal onClose={() => setIsPromptGeneratorOpen(false)} />
      )}

      {/* Legal & Terms Modal */}
      {legalModalType && (
        <LegalModal
          type={legalModalType}
          onClose={() => setLegalModalType(null)}
        />
      )}
    </div>
  );
}
