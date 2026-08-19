import React, { useState } from 'react';
import {
  X,
  Star,
  Clock,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Lock,
  Sparkles,
  PlayCircle
} from 'lucide-react';
import { Course } from '../types';

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
  isEnrolled: boolean;
  onEnroll: (courseId: string) => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  onClose,
  isEnrolled,
  onEnroll,
}) => {
  const [openSectionIdx, setOpenSectionIdx] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'instructor' | 'reviews' | 'faq'>('overview');
  const [checkoutStep, setCheckoutStep] = useState<boolean>(false);
  const [paymentSuccess, setPaymentSuccess] = useState<boolean>(false);

  if (!course) return null;

  const toggleSection = (idx: number) => {
    setOpenSectionIdx(openSectionIdx === idx ? -1 : idx);
  };

  const handleCompleteEnrollment = () => {
    onEnroll(course.id);
    setPaymentSuccess(true);
    setTimeout(() => {
      setCheckoutStep(false);
      setPaymentSuccess(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="relative p-6 sm:p-8 bg-slate-950 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-bold">
                {course.level}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30 text-xs font-bold">
                {course.isFree ? '100% Free' : `$${course.price}`}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              {course.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              {course.shortDescription}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-900 text-slate-400 hover:text-white border border-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
          {/* Quick Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs">
            <div>
              <span className="block text-slate-400">Duration</span>
              <span className="font-bold text-white text-sm flex items-center gap-1 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" /> {course.duration}
              </span>
            </div>
            <div>
              <span className="block text-slate-400">Lessons</span>
              <span className="font-bold text-white text-sm flex items-center gap-1 mt-0.5">
                <BookOpen className="w-3.5 h-3.5 text-purple-400" /> {course.lessonCount} Modules
              </span>
            </div>
            <div>
              <span className="block text-slate-400">Students</span>
              <span className="font-bold text-white text-sm flex items-center gap-1 mt-0.5">
                <GraduationCap className="w-3.5 h-3.5 text-blue-400" /> {course.enrolledCount.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="block text-slate-400">Rating</span>
              <span className="font-bold text-amber-400 text-sm flex items-center gap-1 mt-0.5">
                <Star className="w-3.5 h-3.5 fill-amber-400" /> {course.rating} / 5.0
              </span>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-slate-800 gap-6 text-xs font-bold font-heading">
            {(['overview', 'curriculum', 'instructor', 'reviews', 'faq'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-cyan-400 border-b-2 border-cyan-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Contents */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-base font-bold text-white font-heading">Course Overview</h3>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {course.fullDescription}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-bold text-white font-heading">What You Will Learn</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.whatYouWillLearn.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-white font-heading">Requirements</h3>
                <ul className="list-disc list-inside text-xs text-slate-400 space-y-1">
                  {course.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'curriculum' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white font-heading">Course Curriculum & Syllabus</h3>
              <div className="space-y-3">
                {course.curriculum.map((section, sIdx) => {
                  const isOpen = openSectionIdx === sIdx;
                  return (
                    <div key={sIdx} className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden">
                      <button
                        onClick={() => toggleSection(sIdx)}
                        className="w-full p-4 text-left flex items-center justify-between font-bold text-xs text-slate-200 hover:bg-slate-900 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-cyan-400" />
                          <span>{section.sectionTitle}</span>
                        </div>
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      {isOpen && (
                        <div className="p-4 pt-0 border-t border-slate-800/60 divide-y divide-slate-800/60">
                          {section.lessons.map((lesson) => (
                            <div key={lesson.id} className="py-2.5 flex items-center justify-between text-xs text-slate-300">
                              <div className="flex items-center gap-2">
                                <PlayCircle className="w-3.5 h-3.5 text-slate-500" />
                                <span>{lesson.title}</span>
                                {lesson.isPreview && (
                                  <span className="px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 text-[9px] font-bold">
                                    Free Preview
                                  </span>
                                )}
                              </div>
                              <span className="text-slate-500 font-mono text-[11px]">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'instructor' && (
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="w-20 h-20 rounded-2xl object-cover ring-2 ring-cyan-500"
              />
              <div className="space-y-2 text-center sm:text-left">
                <h4 className="text-lg font-bold text-white font-heading">{course.instructor.name}</h4>
                <p className="text-xs font-semibold text-cyan-400">{course.instructor.role}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{course.instructor.bio}</p>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white font-heading">Student Reviews</h3>
              <div className="space-y-3">
                {course.reviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src={rev.avatar} alt={rev.user} className="w-7 h-7 rounded-full object-cover" />
                        <span className="text-xs font-bold text-white">{rev.user}</span>
                      </div>
                      <span className="text-[10px] text-slate-500">{rev.date}</span>
                    </div>
                    <div className="flex items-center text-amber-400 text-xs">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-300">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="space-y-3">
              {course.faq.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <h4 className="text-xs font-bold text-cyan-300 font-heading">Q: {item.q}</h4>
                  <p className="text-xs text-slate-300">A: {item.a}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer: Checkout / Enroll Button */}
        <div className="p-6 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-400 block">Course Tuition</span>
            <span className="text-2xl font-extrabold text-white font-heading">
              {course.isFree ? 'FREE' : `$${course.price}`}
            </span>
            {course.originalPrice > course.price && (
              <span className="text-xs text-slate-500 line-through ml-2">${course.originalPrice}</span>
            )}
          </div>

          {isEnrolled ? (
            <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-bold text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>You are Enrolled in this Course</span>
            </div>
          ) : checkoutStep ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCheckoutStep(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleCompleteEnrollment}
                className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-2"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Confirm & Start Learning</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                if (course.isFree) {
                  onEnroll(course.id);
                } else {
                  setCheckoutStep(true);
                }
              }}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-cyan-500/20"
              id="confirm-course-enroll-btn"
            >
              {course.isFree ? 'Start Learning Now (Free)' : `Enroll in Course ($${course.price})`}
            </button>
          )}
        </div>

        {paymentSuccess && (
          <div className="p-4 bg-emerald-950 border-t border-emerald-500/50 text-emerald-300 text-xs font-bold text-center">
            Enrollment Successful! Access granted to your learning dashboard.
          </div>
        )}
      </div>
    </div>
  );
};
