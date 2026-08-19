import React, { useState } from 'react';
import {
  GraduationCap,
  Clock,
  BookOpen,
  Star,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Course, ActivePage } from '../types';

interface AICoursesSectionProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  enrolledCourseIds?: string[];
  setActivePage?: (page: ActivePage) => void;
  isFullPage?: boolean;
}

export const AICoursesSection: React.FC<AICoursesSectionProps> = ({
  courses = [],
  onSelectCourse,
  enrolledCourseIds = [],
  setActivePage,
  isFullPage = false,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<string>('All');

  const filteredCourses = (courses || []).filter((c) => {
    if (selectedLevel === 'All') return true;
    if (selectedLevel === 'Free') return c.isFree;
    return c.level === selectedLevel;
  });

  return (
    <section className={`py-16 ${isFullPage ? 'bg-slate-950 min-h-screen' : 'bg-slate-900/40'}`} id="courses-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30 text-xs font-semibold">
            <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
            <span>AI Nova Education</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Learn AI Step by Step
          </h2>
          <p className="text-base text-slate-300">
            Practical courses designed for beginners, freelancers, creators, and aspiring AI professionals.
          </p>

          {/* Level Filter Pills */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {['All', 'Free', 'Beginner', 'Intermediate', 'All Levels'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedLevel === lvl
                    ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-500/20'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
                id={`course-level-${lvl.toLowerCase()}`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCourses.map((course) => {
            const isEnrolled = (enrolledCourseIds || []).includes(course.id);
            return (
              <div
                key={course.id}
                className="group p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-purple-500/40 hover:bg-slate-900 transition-all duration-300 flex flex-col justify-between shadow-xl"
              >
                <div className="space-y-4">
                  {/* Course Image & Badge */}
                  <div className="relative rounded-xl overflow-hidden h-40 bg-slate-950 border border-slate-800">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold ${
                          course.isFree
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/50'
                            : 'bg-purple-950 text-purple-300 border border-purple-500/50'
                        }`}
                      >
                        {course.isFree ? '100% Free' : `$${course.price}`}
                      </span>

                      {course.badge && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-900/90 text-amber-400 border border-amber-500/30 text-[10px] font-bold">
                          {course.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Level & Duration */}
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-400">
                      {course.level}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-slate-400" />
                        {course.lessonCount} Lessons
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors font-heading leading-snug">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {course.shortDescription}
                    </p>
                  </div>

                  {/* Instructor */}
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <div className="text-[11px]">
                      <span className="block font-medium text-slate-300">{course.instructor.name}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Price & Enroll Button */}
                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1 text-xs text-amber-400 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{course.rating}</span>
                      <span className="text-[10px] text-slate-500">({course.enrolledCount.toLocaleString()})</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectCourse(course)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isEnrolled
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                        : course.isFree
                        ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 hover:from-cyan-300'
                        : 'bg-purple-600 hover:bg-purple-500 text-white'
                    }`}
                    id={`enroll-course-btn-${course.id}`}
                  >
                    <span>{isEnrolled ? 'Enrolled' : course.isFree ? 'Start Free' : 'View Course'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        {!isFullPage && setActivePage && (
          <div className="text-center pt-2">
            <button
              onClick={() => {
                setActivePage('courses');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-purple-300 border border-purple-500/30 text-xs font-bold transition-all"
            >
              <span>Explore All Courses & Syllabi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
