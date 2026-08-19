export type PricingType = 'Free' | 'Freemium' | 'Paid' | 'Free Trial';

export type ToolCategory =
  | 'All'
  | 'Writing'
  | 'Image Generation'
  | 'Video'
  | 'Audio'
  | 'Productivity'
  | 'Coding'
  | 'Research'
  | 'Marketing'
  | 'Education'
  | 'Design';

export interface AITool {
  id: string;
  name: string;
  logo: string;
  category: ToolCategory;
  description: string;
  fullDescription: string;
  pricingType: PricingType;
  rating: number;
  reviewCount: number;
  bestFor: string;
  features: string[];
  officialUrl: string;
  popular?: boolean;
  freePlanDetails?: string;
  tags: string[];
}

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  isPreview?: boolean;
}

export interface CourseModule {
  sectionTitle: string;
  lessons: CourseLesson[];
}

export interface CourseReview {
  id: string;
  user: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: string;
  lessonCount: number;
  rating: number;
  enrolledCount: number;
  price: number;
  originalPrice: number;
  isFree: boolean;
  badge?: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  instructor: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  whatYouWillLearn: string[];
  curriculum: CourseModule[];
  requirements: string[];
  faq: { q: string; a: string }[];
  reviews: CourseReview[];
}

export interface TutorialStep {
  stepNumber: number;
  title: string;
  detail: string;
  promptExample?: string;
  tip?: string;
}

export interface Tutorial {
  id: string;
  title: string;
  slug: string;
  category: string;
  readTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnail: string;
  shortDescription: string;
  content: string;
  publishDate: string;
  author: string;
  steps: TutorialStep[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  date: string;
  readTime: string;
  image: string;
  summary: string;
  content: string;
  tags: string[];
  keyTakeaways: string[];
}

export interface FreeResource {
  id: string;
  title: string;
  category: string;
  type: 'Prompt Pack' | 'Checklist' | 'Cheat Sheet' | 'Template' | 'Guide';
  downloadCount: number;
  description: string;
  fileFormat: string;
  contentPreview: string;
}

export interface ToolComparisonItem {
  id: string;
  name: string;
  bestFor: string;
  freePlan: string;
  writing: string;
  coding: string;
  research: string;
  imageGen: string;
  fileAnalysis: string;
  speed: string;
  easeOfUse: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'user' | 'admin';
  savedTools: string[];
  bookmarkedTutorials: string[];
  enrolledCourses: string[];
  savedPrompts: string[];
}

export type ActivePage =
  | 'home'
  | 'tools'
  | 'courses'
  | 'tutorials'
  | 'marketing'
  | 'blog'
  | 'comparison'
  | 'resources'
  | 'about'
  | 'contact';
