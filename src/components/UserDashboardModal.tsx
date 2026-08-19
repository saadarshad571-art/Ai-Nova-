import React, { useState } from 'react';
import { X, Bookmark, GraduationCap, BookOpen, User, LogOut, Wrench, Shield } from 'lucide-react';
import { UserProfile, AITool, Course, Tutorial } from '../types';

interface UserDashboardModalProps {
  isOpen?: boolean;
  onClose: () => void;
  user: UserProfile | null;
  onLogout: () => void;
  tools?: AITool[];
  allTools?: AITool[];
  courses?: Course[];
  allCourses?: Course[];
  tutorials?: Tutorial[];
  allTutorials?: Tutorial[];
  onSelectTool: (tool: AITool) => void;
  onSelectCourse: (course: Course) => void;
  onSelectTutorial?: (tutorial: Tutorial) => void;
  onOpenAdmin?: () => void;
}

export const UserDashboardModal: React.FC<UserDashboardModalProps> = ({
  isOpen,
  onClose,
  user,
  onLogout,
  tools,
  allTools,
  courses,
  allCourses,
  tutorials,
  allTutorials,
  onSelectTool,
  onSelectCourse,
  onSelectTutorial,
  onOpenAdmin,
}) => {
  const [tab, setTab] = useState<'courses' | 'tools' | 'tutorials' | 'profile'>('courses');

  if (!user) return null;

  const toolsList = allTools || tools || [];
  const coursesList = allCourses || courses || [];
  const tutorialsList = allTutorials || tutorials || [];

  const savedToolsList = toolsList.filter((t) => (user.savedTools || []).includes(t.id));
  const enrolledCoursesList = coursesList.filter((c) => (user.enrolledCourses || []).includes(c.id));
  const bookmarkedTutorialsList = tutorialsList.filter((tut) => (user.bookmarkedTutorials || []).includes(tut.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-cyan-500" />
            <div>
              <h3 className="text-base font-bold text-white font-heading">{user.name}</h3>
              <span className="text-xs text-slate-400">{user.email}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user.role === 'admin' && onOpenAdmin && (
              <button
                onClick={() => {
                  onClose();
                  onOpenAdmin();
                }}
                className="px-3 py-1.5 rounded-lg bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-xs font-bold flex items-center gap-1"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin CMS</span>
              </button>
            )}

            <button
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-red-400 border border-slate-800"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>

            <button onClick={onClose} className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-6 gap-6 text-xs font-bold font-heading">
          <button
            onClick={() => setTab('courses')}
            className={`py-3 flex items-center gap-1.5 border-b-2 transition-colors ${
              tab === 'courses' ? 'text-purple-400 border-purple-400' : 'text-slate-400 border-transparent'
            }`}
          >
            <GraduationCap className="w-4 h-4" /> Enrolled Courses ({enrolledCoursesList.length})
          </button>

          <button
            onClick={() => setTab('tools')}
            className={`py-3 flex items-center gap-1.5 border-b-2 transition-colors ${
              tab === 'tools' ? 'text-cyan-400 border-cyan-400' : 'text-slate-400 border-transparent'
            }`}
          >
            <Bookmark className="w-4 h-4" /> Saved AI Tools ({savedToolsList.length})
          </button>

          <button
            onClick={() => setTab('tutorials')}
            className={`py-3 flex items-center gap-1.5 border-b-2 transition-colors ${
              tab === 'tutorials' ? 'text-blue-400 border-blue-400' : 'text-slate-400 border-transparent'
            }`}
          >
            <BookOpen className="w-4 h-4" /> Bookmarks ({bookmarkedTutorialsList.length})
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {tab === 'courses' && (
            <div className="space-y-3">
              {enrolledCoursesList.length > 0 ? (
                enrolledCoursesList.map((course) => (
                  <div
                    key={course.id}
                    onClick={() => {
                      onSelectCourse(course);
                      onClose();
                    }}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-purple-500/40 cursor-pointer flex items-center justify-between gap-4 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img src={course.image} alt={course.title} className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <h4 className="text-sm font-bold text-white font-heading">{course.title}</h4>
                        <span className="text-xs text-slate-400">{course.lessonCount} Modules • {course.duration}</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-lg bg-emerald-950 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                      Active
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 text-center py-8">You haven't enrolled in any courses yet.</p>
              )}
            </div>
          )}

          {tab === 'tools' && (
            <div className="space-y-3">
              {savedToolsList.length > 0 ? (
                savedToolsList.map((tool) => (
                  <div
                    key={tool.id}
                    onClick={() => {
                      onSelectTool(tool);
                      onClose();
                    }}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 cursor-pointer flex items-center justify-between gap-4 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img src={tool.logo} alt={tool.name} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <h4 className="text-sm font-bold text-white font-heading">{tool.name}</h4>
                        <span className="text-xs text-slate-400">{tool.category}</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-400 text-xs font-bold border border-cyan-500/30">
                      {tool.pricingType}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 text-center py-8">No saved tools in your bookmarks yet.</p>
              )}
            </div>
          )}

          {tab === 'tutorials' && (
            <div className="space-y-3">
              {bookmarkedTutorialsList.length > 0 ? (
                bookmarkedTutorialsList.map((tut) => (
                  <div
                    key={tut.id}
                    onClick={() => {
                      onSelectTutorial?.(tut);
                      onClose();
                    }}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/40 cursor-pointer flex items-center justify-between gap-4 transition-colors"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-white font-heading">{tut.title}</h4>
                      <span className="text-xs text-slate-400">{tut.category} • {tut.readTime}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 text-center py-8">No bookmarked tutorials.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
