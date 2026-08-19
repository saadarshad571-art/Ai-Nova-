import { AITool, Course, Tutorial, BlogPost, FreeResource, ToolComparisonItem, UserProfile } from '../types';

export const INITIAL_AI_TOOLS: AITool[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    logo: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Writing',
    description: 'Advanced conversational AI model for writing, coding, brainstorming, and complex problem-solving.',
    fullDescription: 'ChatGPT by OpenAI is a leading conversational AI assistant capable of multi-turn dialogues, code generation, creative writing, data analysis, and language translation.',
    pricingType: 'Freemium',
    rating: 4.9,
    reviewCount: 14200,
    bestFor: 'General productivity, content writing, coding assistance, and brainstorming.',
    features: ['GPT-4o reasoning', 'Custom GPTs', 'Code interpreter & file upload', 'Voice mode', 'DALL-E 3 integration'],
    officialUrl: 'https://chatgpt.com',
    popular: true,
    freePlanDetails: 'Free access to GPT-4o mini and limited GPT-4o usage with standard response speed.',
    tags: ['AI Writing', 'Chatbot', 'Coding', 'OpenAI', 'Productivity']
  },
  {
    id: 'google-gemini',
    name: 'Google Gemini',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Research',
    description: 'Multimodal AI assistant deeply integrated with Google Workspace and real-time web search grounding.',
    fullDescription: 'Google Gemini offers deep multimodal understanding across text, images, audio, video, and code, seamlessly connecting with Google Docs, Gmail, Drive, and Maps.',
    pricingType: 'Freemium',
    rating: 4.8,
    reviewCount: 9800,
    bestFor: 'Real-time research, Google Workspace integration, multimodal reasoning.',
    features: ['Google Search grounding', 'Workspace extension', 'Multimodal file analysis', 'Long context window (up to 2M tokens)', 'Gemini Advanced capabilities'],
    officialUrl: 'https://gemini.google.com',
    popular: true,
    freePlanDetails: 'Free tier with standard Gemini Flash model and Google Search integration.',
    tags: ['Google', 'Multimodal', 'Research', 'Workspace', 'Free AI']
  },
  {
    id: 'claude',
    name: 'Claude 3.5 Sonnet',
    logo: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Coding',
    description: 'Industry leader for nuance, long-form writing, coding precision, and complex document comprehension.',
    fullDescription: 'Claude by Anthropic excels at technical coding tasks, nuanced essay writing, document summary, and safe, human-aligned AI interactions.',
    pricingType: 'Freemium',
    rating: 4.9,
    reviewCount: 8600,
    bestFor: 'Software development, complex coding, detailed prose, and long document analysis.',
    features: ['Artifacts interactive workspace', 'Superior coding benchmarks', '200k token context', 'Vision & OCR analysis', 'Nuanced prose generation'],
    officialUrl: 'https://claude.ai',
    popular: true,
    freePlanDetails: 'Free plan with daily message limits on Claude 3.5 Sonnet.',
    tags: ['Coding', 'Anthropic', 'Long Documents', 'Artifacts']
  },
  {
    id: 'canva-ai',
    name: 'Canva Magic Studio',
    logo: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Design',
    description: 'All-in-one AI design suite for social media posts, presentations, banner images, and vector editing.',
    fullDescription: 'Canva Magic Studio combines magic text generation, image expander, background remover, and video creation into an intuitive drag-and-drop graphic editor.',
    pricingType: 'Freemium',
    rating: 4.7,
    reviewCount: 18500,
    bestFor: 'Social media graphics, marketing flyers, presentations, and quick design assets.',
    features: ['Magic Write', 'Magic Media (Text-to-Image/Video)', 'Background Remover', 'Magic Switch size transformation', 'Brand kit automation'],
    officialUrl: 'https://canva.com',
    popular: true,
    freePlanDetails: 'Free plan includes core design features and limited AI credits per month.',
    tags: ['Design', 'Social Media', 'Marketing', 'Graphics', 'Presentations']
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    logo: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Research',
    description: 'AI-powered answer engine providing cited, up-to-date web answers and structured deep research reports.',
    fullDescription: 'Perplexity replaces traditional search engines with conversational, citation-backed answers,Pro Search mode for deep investigations, and specialized academic filters.',
    pricingType: 'Freemium',
    rating: 4.9,
    reviewCount: 11200,
    bestFor: 'Fact-checked research, news synthesis, academic papers, and citation-backed searching.',
    features: ['Pro Search deep reasoning', 'Direct web citations', 'File & PDF analysis', 'Collections workspace', 'Model switching (GPT-4o, Claude 3.5)'],
    officialUrl: 'https://perplexity.ai',
    popular: true,
    freePlanDetails: 'Unlimited standard searches and 5 Pro Searches every 4 hours for free.',
    tags: ['Search Engine', 'Research', 'Citations', 'Academic', 'Fact Check']
  },
  {
    id: 'copilot',
    name: 'Microsoft Copilot',
    logo: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Productivity',
    description: 'AI companion integrated across Windows, Microsoft 365, Edge browser, and web search.',
    fullDescription: 'Microsoft Copilot brings GPT-4o capabilities and Designer image creation directly into Office apps, Windows 11, and Edge web browsing.',
    pricingType: 'Free',
    rating: 4.7,
    reviewCount: 12900,
    bestFor: 'Microsoft 365 users, web browsing summary, and Windows desktop integration.',
    features: ['GPT-4o access', 'Designer image generation', 'Web page summarization', 'Office document drafting', 'Free web usage'],
    officialUrl: 'https://copilot.microsoft.com',
    popular: true,
    freePlanDetails: 'Completely free for web search, chat, and basic image creation.',
    tags: ['Microsoft', 'Productivity', 'Free AI', 'Windows', 'DALL-E']
  },
  {
    id: 'notion-ai',
    name: 'Notion AI',
    logo: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Productivity',
    description: 'Connected AI assistant for note-taking, project documentation, database querying, and writing.',
    fullDescription: 'Notion AI searches across all your company docs, notes, and wikis, summarizing project statuses and generating draft content directly inside Notion pages.',
    pricingType: 'Paid',
    rating: 4.6,
    reviewCount: 6400,
    bestFor: 'Team documentation, note summarization, knowledge base Q&A, and workflow organization.',
    features: ['Q&A across workspace docs', 'Automatic page translation', 'Meeting notes summarization', 'Database auto-fill', 'Writing improver'],
    officialUrl: 'https://notion.so',
    popular: true,
    freePlanDetails: 'Limited free trial responses per user, add-on required for full workspace usage.',
    tags: ['Notes', 'Workspaces', 'Documentation', 'Productivity']
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    logo: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Audio',
    description: 'Ultra-realistic AI voice generator, voice cloning, text-to-speech, and dubbing platform.',
    fullDescription: 'ElevenLabs creates hyper-realistic, emotionally expressive AI voices in 30+ languages, ideal for audiobooks, video voiceovers, podcasts, and video games.',
    pricingType: 'Freemium',
    rating: 4.9,
    reviewCount: 7800,
    bestFor: 'Video voiceovers, audiobooks, content creators, and multilingual dubbing.',
    features: ['Instant voice cloning', 'AI Speech-to-Speech', 'Multilingual text-to-speech', 'Dubbing studio', 'Sound effects generator'],
    officialUrl: 'https://elevenlabs.io',
    popular: true,
    freePlanDetails: '10,000 free text-to-speech characters per month for non-commercial use.',
    tags: ['Audio', 'Voice Cloning', 'Text to Speech', 'Podcasting', 'Dubbing']
  },
  {
    id: 'midjourney',
    name: 'Midjourney v6',
    logo: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Image Generation',
    description: 'Photorealistic, artistic generative AI image generator with incredible aesthetic control.',
    fullDescription: 'Midjourney generates high-resolution, photorealistic visuals, artistic illustrations, concept art, and architectural renders via web app and Discord prompts.',
    pricingType: 'Paid',
    rating: 4.9,
    reviewCount: 15400,
    bestFor: 'Digital artists, designers, concept creators, and photorealistic imagery.',
    features: ['Photorealistic v6 engine', 'Inpainting & Outpainting', 'Character consistency mode', 'Style tuner', 'Web interface & Discord bot'],
    officialUrl: 'https://midjourney.com',
    popular: false,
    freePlanDetails: 'Subscription required starting at $10/month.',
    tags: ['Image Gen', 'Art', 'Photorealism', 'Concept Design']
  },
  {
    id: 'runway',
    name: 'Runway Gen-3 Alpha',
    logo: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Video',
    description: 'Next-generation AI video generation from text prompts, static images, and camera controls.',
    fullDescription: 'Runway Gen-3 Alpha offers filmmakers and creators cinema-quality text-to-video, image-to-video, motion brush controls, and green-screen background replacement.',
    pricingType: 'Freemium',
    rating: 4.8,
    reviewCount: 5200,
    bestFor: 'Filmmakers, video editors, social media video creators, and visual FX.',
    features: ['Text-to-Video & Image-to-Video', 'Motion Brush', 'Camera motion trajectory control', 'Lip-sync animation', 'Green screen removal'],
    officialUrl: 'https://runwayml.com',
    popular: false,
    freePlanDetails: '125 one-time free credits to test video generation tools.',
    tags: ['Video AI', 'Filmmaking', 'Generative Video', 'VFX']
  },
  {
    id: 'cursor',
    name: 'Cursor AI Code Editor',
    logo: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Coding',
    description: 'AI-first code editor built on VS Code, enabling codebase-wide multi-file edits and agentic coding.',
    fullDescription: 'Cursor integrates Claude 3.5 Sonnet and GPT-4o deeply into your IDE, allowing natural language codebase refactoring, error fixing, and feature generation.',
    pricingType: 'Freemium',
    rating: 4.9,
    reviewCount: 9100,
    bestFor: 'Software developers, web engineers, full-stack builders, and open-source coders.',
    features: ['Codebase indexing', 'Cmd+K inline edits', 'Composer multi-file agent', 'Auto-fix terminal errors', 'VS Code extension compatibility'],
    officialUrl: 'https://cursor.com',
    popular: true,
    freePlanDetails: 'Free trial includes 2000 completions and 50 slow premium model queries.',
    tags: ['IDE', 'Coding', 'Developer Tools', 'TypeScript', 'VS Code']
  },
  {
    id: 'jasper',
    name: 'Jasper AI',
    logo: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=120&h=120&q=80',
    category: 'Marketing',
    description: 'Enterprise AI copywriter and marketing campaign platform tailored to brand voice.',
    fullDescription: 'Jasper assists marketing teams in writing blog posts, ad copy, marketing emails, and social media campaigns with custom brand tone enforcement.',
    pricingType: 'Free Trial',
    rating: 4.6,
    reviewCount: 6100,
    bestFor: 'Marketing agencies, brand strategists, copywriters, and content teams.',
    features: ['Brand Voice memory', 'Campaign builder', 'SEO Mode with Surfer SEO integration', 'Plagiarism checker', '50+ marketing templates'],
    officialUrl: 'https://jasper.ai',
    popular: false,
    freePlanDetails: '7-day free trial available with full feature access.',
    tags: ['Marketing', 'Copywriting', 'Brand Voice', 'SEO', 'Ad Copy']
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'AI Fundamentals for Beginners',
    slug: 'ai-fundamentals-for-beginners',
    level: 'Beginner',
    duration: '3.5 Hours',
    lessonCount: 16,
    rating: 4.9,
    enrolledCount: 4280,
    price: 0,
    originalPrice: 49,
    isFree: true,
    badge: 'Popular Free Course',
    shortDescription: 'Master foundational AI concepts, discover key generative AI models, ChatGPT usage, and essential daily productivity workflows.',
    fullDescription: 'Start your AI journey with confidence! This comprehensive beginner course breaks down complex Artificial Intelligence concepts into simple, practical language. Learn how Large Language Models work, explore top free AI tools, practice writing basic prompts, and discover how AI can save you 10+ hours every week.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&h=350&q=80',
    instructor: {
      name: 'Dr. Sarah Jenkins',
      role: 'Lead AI Educator & Tech Researcher',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80',
      bio: 'Former AI researcher with 10+ years experience simplifying emerging technologies for non-technical learners.'
    },
    whatYouWillLearn: [
      'Understand core AI terminology: Machine Learning, Generative AI, LLMs, and Neural Networks',
      'Navigate top AI tools: ChatGPT, Google Gemini, Claude, and Copilot',
      'Write clear, effective prompts for writing, research, and daily tasks',
      'Evaluate AI outputs for accuracy, bias, and hallucination prevention',
      'Integrate simple AI tools into your daily study or work routine'
    ],
    curriculum: [
      {
        sectionTitle: 'Module 1: What is Artificial Intelligence?',
        lessons: [
          { id: '1-1', title: 'Welcome to AI Nova & Course Overview', duration: '08:12', isPreview: true },
          { id: '1-2', title: 'Understanding AI, ML, and Generative AI Simply', duration: '12:45', isPreview: true },
          { id: '1-3', title: 'How Large Language Models Really Think', duration: '15:20' },
          { id: '1-4', title: 'The Landscape of Modern AI Tools', duration: '11:10' }
        ]
      },
      {
        sectionTitle: 'Module 2: Practical Everyday AI Tools',
        lessons: [
          { id: '2-1', title: 'Hands-on with ChatGPT: Basic Setup & Interface', duration: '14:30', isPreview: true },
          { id: '2-2', title: 'Google Gemini vs Claude vs ChatGPT', duration: '18:15' },
          { id: '2-3', title: 'Free AI Tools Every Student & Worker Should Know', duration: '16:40' }
        ]
      },
      {
        sectionTitle: 'Module 3: Everyday Prompting & Productivity',
        lessons: [
          { id: '3-1', title: 'The 4 Core Elements of a Great Prompt', duration: '19:10' },
          { id: '3-2', title: 'Summarizing Articles, Reports & Long Emails', duration: '13:25' },
          { id: '3-3', title: 'Ethical AI & Avoiding Hallucinations', duration: '11:50' },
          { id: '3-4', title: 'Final Graduation Assessment & Certificate', duration: '20:00' }
        ]
      }
    ],
    requirements: [
      'No previous technical or programming knowledge needed.',
      'A computer or mobile phone with internet access.',
      'A willingness to learn and experiment with AI tools.'
    ],
    faq: [
      { q: 'Is this course really 100% free?', a: 'Yes! "AI Fundamentals for Beginners" is completely free as part of AI Nova’s mission to make AI education accessible.' },
      { q: 'Do I get a certificate upon completion?', a: 'Yes, you will receive a verifiable AI Nova Digital Certificate when you complete all lessons.' }
    ],
    reviews: [
      { id: 'r1', user: 'David Miller', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=80', rating: 5, date: 'August 10, 2026', comment: 'As a non-tech freelancer, this course gave me the exact foundation I needed. Clear, fast, and practical!' },
      { id: 'r2', user: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80', rating: 5, date: 'July 28, 2026', comment: 'The lesson comparing ChatGPT, Claude, and Gemini was eye-opening. Highly recommended!' }
    ]
  },
  {
    id: 'course-2',
    title: 'Prompt Engineering Masterclass',
    slug: 'prompt-engineering-masterclass',
    level: 'Intermediate',
    duration: '5.0 Hours',
    lessonCount: 22,
    rating: 4.9,
    enrolledCount: 3150,
    price: 39,
    originalPrice: 89,
    isFree: false,
    badge: 'Bestseller',
    shortDescription: 'Learn advanced prompt structures, role prompting, context engineering, few-shot techniques, and automated AI workflows.',
    fullDescription: 'Unlock the true power of Generative AI with master-level prompt engineering. Learn how to structure prompts for zero-hallucination outputs, construct multi-step prompts for complex problem-solving, build custom GPTs, and engineer prompts for text, code, image, and data analysis.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&h=350&q=80',
    instructor: {
      name: 'Alex Rivera',
      role: 'Prompt Architect & AI Consultant',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
      bio: 'Consultant for Fortune 500 companies on enterprise AI workflows and prompt system design.'
    },
    whatYouWillLearn: [
      'Master the CLEAR Prompting Framework (Context, Logic, Execution, Persona, Constraints)',
      'Apply Few-Shot, Chain-of-Thought, and Tree-of-Thought prompting strategies',
      'Design reliable system instructions and custom GPT instructions',
      'Format JSON, Markdown, and tabular outputs with 99% precision',
      'Build reusable prompt libraries for marketing, coding, and business ops'
    ],
    curriculum: [
      {
        sectionTitle: 'Module 1: Prompt Engineering Foundations',
        lessons: [
          { id: '1-1', title: 'Anatomy of an Enterprise-Grade Prompt', duration: '14:20', isPreview: true },
          { id: '1-2', title: 'Role & Persona Engineering', duration: '16:45', isPreview: true },
          { id: '1-3', title: 'Context Window Optimization & Delimiters', duration: '18:10' }
        ]
      },
      {
        sectionTitle: 'Module 2: Advanced Reasoning Techniques',
        lessons: [
          { id: '2-1', title: 'Chain-of-Thought (CoT) Prompting Methodologies', duration: '22:15' },
          { id: '2-2', title: 'Few-Shot Exemplar Technique for Perfect Formatting', duration: '20:30' },
          { id: '2-3', title: 'Negative Constraints & Hallucination Guardrails', duration: '17:40' }
        ]
      },
      {
        sectionTitle: 'Module 3: Real-World Industry Projects',
        lessons: [
          { id: '3-1', title: 'Building a Customer Support Prompt Bot', duration: '25:00' },
          { id: '3-2', title: 'Automated SEO Blog Writing Prompt Architecture', duration: '28:15' }
        ]
      }
    ],
    requirements: [
      'Basic familiarity with ChatGPT or any AI conversational tool.',
      'Desire to upgrade from basic prompts to professional prompt engineering.'
    ],
    faq: [
      { q: 'Will this apply to both ChatGPT and Claude?', a: 'Yes! All prompting techniques taught apply across ChatGPT, Claude, Gemini, and open-source models.' }
    ],
    reviews: [
      { id: 'r3', user: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80', rating: 5, date: 'August 02, 2026', comment: 'The Chain-of-Thought section completely transformed how I use AI for software specs. Worth every penny!' }
    ]
  },
  {
    id: 'course-3',
    title: 'AI for Freelancers & Digital Services',
    slug: 'ai-for-freelancers',
    level: 'All Levels',
    duration: '4.0 Hours',
    lessonCount: 18,
    rating: 4.8,
    enrolledCount: 2890,
    price: 29,
    originalPrice: 69,
    isFree: false,
    badge: 'Career Boost',
    shortDescription: 'Multiply your freelancing output by 5x using AI tools for content writing, client research, graphic design, and video editing.',
    fullDescription: 'Discover how freelancers, virtual assistants, and agency owners are scaling their income by leveraging AI. Learn to deliver high-quality client work faster, automate repetitive administrative tasks, draft client proposals with high conversion, and offer modern AI-enhanced services.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&h=350&q=80',
    instructor: {
      name: 'Maya Lin',
      role: 'Top-Rated Upwork Freelancer & Agency Founder',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&h=120&q=80',
      bio: 'Scaled her digital freelance agency to $20k/month using AI tools and efficient workflow systems.'
    },
    whatYouWillLearn: [
      'Speed up client content creation without sacrificing human quality and touch',
      'Use AI for pitch proposals, client emails, and contract drafting',
      'Offer new high-demand services: AI Prompt Writing, AI Content Optimization, and AI Graphics',
      'Set up automated project management workflows with AI tools',
      'Ethical client transparency and managing AI disclosures'
    ],
    curriculum: [
      {
        sectionTitle: 'Module 1: AI-Powered Freelance Operations',
        lessons: [
          { id: '1-1', title: 'The 5x Freelancer Stack', duration: '12:00', isPreview: true },
          { id: '1-2', title: 'Winning Client Proposals in Minutes with ChatGPT', duration: '16:30', isPreview: true }
        ]
      },
      {
        sectionTitle: 'Module 2: Delivering High-Value Services',
        lessons: [
          { id: '2-1', title: 'AI Copywriting & Editing for Clients', duration: '24:10' },
          { id: '2-2', title: 'Canva AI & Midjourney for Quick Client Branding', duration: '21:15' }
        ]
      }
    ],
    requirements: ['An interest in freelancing, remote work, or agency building.'],
    faq: [{ q: 'Is this suitable for Upwork or Fiverr freelancers?', a: 'Yes, it is designed specifically to help freelancers on platforms like Upwork, Fiverr, and LinkedIn.' }],
    reviews: [{ id: 'r4', user: 'James Taylor', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80', rating: 5, date: 'July 15, 2026', comment: 'Cut my proposal drafting time from 45 mins to 5 mins. Client response rate doubled!' }]
  },
  {
    id: 'course-4',
    title: 'AI + Digital Marketing Blueprint',
    slug: 'ai-digital-marketing-blueprint',
    level: 'Intermediate',
    duration: '6.0 Hours',
    lessonCount: 26,
    rating: 4.9,
    enrolledCount: 5120,
    price: 49,
    originalPrice: 119,
    isFree: false,
    badge: 'Trending',
    shortDescription: 'Supercharge SEO, social media marketing, Facebook/Google ad copy, email campaigns, and content strategies with cutting-edge AI.',
    fullDescription: 'Modern digital marketing requires rapid execution and data-driven strategy. This course teaches marketers, entrepreneurs, and business owners how to use AI to generate 30 days of social media content in 1 hour, craft high-converting ad copy, research keywords with Perplexity, and automate email sequences.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&h=350&q=80',
    instructor: {
      name: 'Ryan Sterling',
      role: 'Growth Marketing Director',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80',
      bio: 'Managed over $5M in ad spend and scaled multi-channel brand marketing using AI strategies.'
    },
    whatYouWillLearn: [
      'Create 30 days of branded social media content in 1 hour using AI',
      'Perform AI-assisted Keyword Research & Competitor Strategy Analysis',
      'Write high-converting Facebook, Instagram, Google, and TikTok ad scripts',
      'Draft personalized email marketing sequences with high open rates',
      'Build AI marketing funnels and automated lead generation systems'
    ],
    curriculum: [
      {
        sectionTitle: 'Module 1: AI Marketing Strategy & Research',
        lessons: [
          { id: '1-1', title: 'The New AI Marketing Paradigm', duration: '15:10', isPreview: true },
          { id: '1-2', title: 'Competitor Intelligence with Perplexity & Gemini', duration: '18:40', isPreview: true }
        ]
      },
      {
        sectionTitle: 'Module 2: AI Content & Social Media Machine',
        lessons: [
          { id: '2-1', title: 'Generating Viral Hooks & Social Post Scripts', duration: '22:00' },
          { id: '2-2', title: 'Canva AI + Batch Creation Workflow', duration: '26:15' }
        ]
      }
    ],
    requirements: ['Basic understanding of social media or digital marketing concepts.'],
    faq: [{ q: 'Do I need paid AI subscriptions?', a: 'Most strategies work perfectly with free AI tiers (ChatGPT free, Gemini, Canva free).' }],
    reviews: [{ id: 'r5', user: 'Sophie Chen', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80', rating: 5, date: 'August 12, 2026', comment: 'Transformed our small business marketing. We produce 4x the content now!' }]
  }
];

export const INITIAL_TUTORIALS: Tutorial[] = [
  {
    id: 'tut-1',
    title: 'How to Use ChatGPT for Maximum Productivity: Complete Beginner Guide',
    slug: 'how-to-use-chatgpt-guide',
    category: 'ChatGPT',
    readTime: '6 min read',
    difficulty: 'Beginner',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=500&h=300&q=80',
    shortDescription: 'Step-by-step walkthrough on setting up ChatGPT, writing effective prompts, summarizing files, and avoiding common beginner mistakes.',
    publishDate: 'August 14, 2026',
    author: 'AI Nova Editorial Team',
    content: `ChatGPT is one of the most powerful productivity engines available today. Whether you are a student writing research outlines, a marketer drafting copy, or a beginner looking to save time, this guide walks you through every step.`,
    steps: [
      {
        stepNumber: 1,
        title: 'Create Your Free OpenAI Account',
        detail: 'Navigate to chatgpt.com, click "Sign Up", and create your free account using Google, Microsoft, or email.'
      },
      {
        stepNumber: 2,
        title: 'Understand the Prompt Structure',
        detail: 'Always give ChatGPT a Role, Task, Context, and Format constraint.',
        promptExample: 'Act as a Senior Editor. Proofread the following 300-word paragraph for tone and clarity. Use bullet points to highlight changes: [insert text]'
      },
      {
        stepNumber: 3,
        title: 'Refine and Iterate on the Output',
        detail: 'Never settle for the first response. Ask follow-up questions like "Make this more concise", "Format as a table", or "Add bullet points".'
      }
    ]
  },
  {
    id: 'tut-2',
    title: 'Mastering the Art of Prompt Engineering: 7 Proven Frameworks',
    slug: 'prompt-engineering-frameworks',
    category: 'Prompt Engineering',
    readTime: '8 min read',
    difficulty: 'Intermediate',
    thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=500&h=300&q=80',
    shortDescription: 'Learn actionable prompting structures like CRAFT, CLEAR, and Few-Shot prompting to get exact, high-quality responses every single time.',
    publishDate: 'August 10, 2026',
    author: 'Alex Rivera',
    content: `Prompt engineering is not about magic words—it is about structured instruction design. Here are the 7 frameworks used by top AI practitioners.`,
    steps: [
      {
        stepNumber: 1,
        title: 'The C.R.A.F.T Framework',
        detail: 'Context, Role, Action, Format, Target Audience.',
        promptExample: 'Context: Launching a eco-friendly water bottle. Role: Brand Copywriter. Action: Write 3 catchy headlines. Format: Numbered list under 10 words each. Target: College students.'
      },
      {
        stepNumber: 2,
        title: 'Few-Shot Example Technique',
        detail: 'Provide 2-3 input/output examples before asking your final question to guarantee exact output structure.'
      }
    ]
  },
  {
    id: 'tut-3',
    title: 'How to Generate Photorealistic AI Images for Free with Midjourney Alternatives',
    slug: 'free-ai-image-generation-guide',
    category: 'Image Generation',
    readTime: '7 min read',
    difficulty: 'Beginner',
    thumbnail: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=500&h=300&q=80',
    shortDescription: 'Explore free AI image generation tools like Microsoft Copilot (DALL-E 3), Leonardo AI, and Canva Magic Media.',
    publishDate: 'August 08, 2026',
    author: 'AI Nova Visuals Team',
    content: `You don’t need an expensive subscription to create stunning AI artwork and social media visuals. Here is how to use free AI image generators step by step.`,
    steps: [
      {
        stepNumber: 1,
        title: 'Use Microsoft Copilot for Free DALL-E 3 Access',
        detail: 'Go to copilot.microsoft.com or Bing Image Creator to generate high-resolution images powered by DALL-E 3 for free.'
      },
      {
        stepNumber: 2,
        title: 'Craft Descriptive Visual Prompts',
        detail: 'Include Subject, Lighting, Camera Lens, Style, and Resolution keywords.',
        promptExample: 'A futuristic clean university library illuminated by soft blue neon lights, ultra-detailed 8k, cinematic lighting, photorealistic camera angle --ar 16:9'
      }
    ]
  },
  {
    id: 'tut-4',
    title: 'AI Tools for Students: How to Study Smarter, Not Harder',
    slug: 'ai-tools-for-students-guide',
    category: 'Productivity',
    readTime: '5 min read',
    difficulty: 'Beginner',
    thumbnail: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=500&h=300&q=80',
    shortDescription: 'Discover how students can ethically use AI to create study flashcards, summarize dense research papers, and practice exam questions.',
    publishDate: 'August 04, 2026',
    author: 'Dr. Sarah Jenkins',
    content: `AI is changing education. Learn how students use Perplexity, Claude, and ChatGPT as private 24/7 tutors for study prep and exam practice.`,
    steps: [
      {
        stepNumber: 1,
        title: 'Summarize Dense Academic PDFs with Claude or Gemini',
        detail: 'Upload lecture PDFs or textbook chapters and ask the AI to produce a 5-point executive summary.'
      },
      {
        stepNumber: 2,
        title: 'Generate Practice Quiz Questions',
        detail: 'Prompt ChatGPT to generate 10 multiple-choice questions with answer explanations based on your study notes.',
        promptExample: 'Act as a Biology Professor. Based on these notes: [paste notes], create 5 practice exam questions with detailed explanations for correct answers.'
      }
    ]
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'The Future of AI in 2026: Key Breakthroughs Shaping Digital Work & Education',
    slug: 'future-of-ai-2026-breakthroughs',
    category: 'AI News',
    author: {
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
      role: 'Senior Tech Columnist'
    },
    date: 'August 15, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&h=350&q=80',
    summary: 'From autonomous AI agentic workflows to multimodal reasoning in education, here are the major trends transforming technology this year.',
    content: `Artificial Intelligence has shifted from novelty text generation to autonomous agentic systems. In 2026, AI tools do not merely answer questions—they perform multi-file coding refactoring, automate full digital marketing campaigns, and serve as personalized tutors for students globally.

### 1. Agentic AI Workflows Take Center Stage
Rather than static single-prompt interactions, modern tools like Cursor, Claude Artifacts, and GPT-4o Agent modes work autonomously to solve complex tasks.

### 2. Hyper-Personalized Education
Educational platforms like AI Nova are pioneering adaptive learning paths where courses adjust in real-time to a student's pace and comprehension level.

### 3. Ethical & Transparent AI
As businesses adopt AI en masse, verified provenance, citation-backed research engines like Perplexity, and transparent disclosures have become standard requirement.`,
    tags: ['AI News', 'Future Tech', 'Productivity', 'Agentic AI'],
    keyTakeaways: [
      'Autonomous AI agents are replacing single-prompt chatbots in workplace workflows.',
      'Personalized learning paths are making education faster and more accessible.',
      'Citation-backed AI search engines are becoming the default research tool.'
    ]
  },
  {
    id: 'post-2',
    title: 'Top 10 Free AI Tools You Should Be Using Today in 2026',
    slug: 'top-10-free-ai-tools-2026',
    category: 'AI Tools',
    author: {
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
      role: 'AI Tools Researcher'
    },
    date: 'August 11, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&h=350&q=80',
    summary: 'A curated list of incredible free AI tools for writing, image creation, research, video editing, and productivity.',
    content: `You don’t need to spend hundreds of dollars on software subscriptions to harness cutting-edge AI. Here are 10 exceptional free tools available right now:

1. **ChatGPT (OpenAI)** - Free access to GPT-4o mini and standard web features.
2. **Google Gemini** - Integrated with Google Search and Workspace extensions.
3. **Claude 3.5 Sonnet** - Unmatched writing and coding assistance.
4. **Microsoft Copilot** - Free DALL-E 3 image generation and Bing search synthesis.
5. **Perplexity AI** - The premier fact-checked citation search engine.
6. **Canva Magic Studio** - Free graphic design and AI text tools.
7. **ElevenLabs** - 10,000 free monthly characters for voice synthesis.
8. **Cursor Code Editor** - Generous free tier for AI-assisted coding.
9. **Gamma App** - AI presentation deck creator with free starter credits.
10. **Otter.ai** - Automated meeting transcriptions and summary notes.`,
    tags: ['Free AI', 'AI Directory', 'Productivity', 'Tools'],
    keyTakeaways: [
      'Top tier models like GPT-4o and Claude 3.5 have generous free access options.',
      'Pairing Perplexity for research and Canva for design creates a zero-cost marketing stack.'
    ]
  },
  {
    id: 'post-3',
    title: 'How AI is Revolutionizing Digital Marketing & Content Strategy',
    slug: 'ai-digital-marketing-revolution',
    category: 'Digital Marketing',
    author: {
      name: 'Ryan Sterling',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80',
      role: 'Growth Strategist'
    },
    date: 'August 06, 2026',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&h=350&q=80',
    summary: 'Discover how growth marketers use AI to scale content production, perform predictive SEO, and personalize email marketing.',
    content: `Digital marketing is undergoing its biggest transformation since the invention of social media. Modern marketers leverage AI for keyword research, creative ad copy, image asset generation, and automated lead nurturing.`,
    tags: ['Digital Marketing', 'SEO', 'Content Strategy', 'Ad Copy'],
    keyTakeaways: [
      'AI batching allows teams to generate a month of content calendar in hours.',
      'Personalized ad copy variations improve click-through rates by up to 35%.'
    ]
  }
];

export const INITIAL_FREE_RESOURCES: FreeResource[] = [
  {
    id: 'res-1',
    title: 'The Ultimate 50+ ChatGPT Prompts Master Library',
    category: 'Prompt Engineering',
    type: 'Prompt Pack',
    downloadCount: 14200,
    description: 'A organized collection of battle-tested prompts for writing, SEO, copywriting, code refactoring, and project planning.',
    fileFormat: 'PDF & Notion Template',
    contentPreview: 'Includes C.R.A.F.T prompt templates, cold outreach prompts, blog outline generators, and debugging prompts.'
  },
  {
    id: 'res-2',
    title: 'AI Tool Selection Cheat Sheet for Creators & Freelancers',
    category: 'AI Tools',
    type: 'Cheat Sheet',
    downloadCount: 9800,
    description: 'A quick visual matrix matching client tasks with the absolute best free vs paid AI tool solutions.',
    fileFormat: 'PNG & PDF Guide',
    contentPreview: 'Matches tasks (e.g. Logo vector, 1080p video, 200-page PDF research) to exact tool recommendations.'
  },
  {
    id: 'res-3',
    title: '30-Day AI Content Creation Calendar & Social Media Kit',
    category: 'Digital Marketing',
    type: 'Template',
    downloadCount: 11500,
    description: 'A plug-and-play social media strategy blueprint with viral hook formulas, CTA templates, and Canva AI workflow.',
    fileFormat: 'Google Sheets & PDF',
    contentPreview: 'Day-by-day prompt guidelines for LinkedIn posts, Instagram carousels, TikTok scripts, and email newsletters.'
  },
  {
    id: 'res-4',
    title: 'AI Safety & Anti-Hallucination Checklist',
    category: 'Productivity',
    type: 'Checklist',
    downloadCount: 6400,
    description: 'Must-have verification steps before publishing or sharing AI-generated articles, code, or client reports.',
    fileFormat: 'Printable PDF',
    contentPreview: 'Fact-check audit steps, citation checking rules, plagiarism checks, and human tone polish procedures.'
  }
];

export const TOOL_COMPARISON_DATA: ToolComparisonItem[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT (OpenAI)',
    bestFor: 'General productivity, multi-turn chat, custom GPTs, and web voice mode',
    freePlan: 'Yes (GPT-4o mini + limited GPT-4o)',
    writing: '9.8 / 10',
    coding: '9.5 / 10',
    research: '9.2 / 10',
    imageGen: 'Yes (DALL-E 3 on Plus)',
    fileAnalysis: 'Yes (PDFs, Data, Images)',
    speed: 'Ultra Fast',
    easeOfUse: '5 / 5'
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    bestFor: 'Real-time Google search grounding & Google Workspace integration',
    freePlan: 'Yes (Unlimited standard Gemini Flash)',
    writing: '9.2 / 10',
    coding: '9.0 / 10',
    research: '9.9 / 10',
    imageGen: 'Yes (Imagen 3)',
    fileAnalysis: 'Yes (Multimodal up to 2M tokens)',
    speed: 'Ultra Fast',
    easeOfUse: '5 / 5'
  },
  {
    id: 'claude',
    name: 'Claude 3.5 Sonnet',
    bestFor: 'Complex coding, nuanced long prose, and interactive Artifacts',
    freePlan: 'Yes (Daily query cap)',
    writing: '9.9 / 10',
    coding: '9.9 / 10',
    research: '9.4 / 10',
    imageGen: 'No (Text & Vision OCR only)',
    fileAnalysis: 'Yes (Documents, Images, Code)',
    speed: 'Fast',
    easeOfUse: '4.8 / 5'
  },
  {
    id: 'copilot',
    name: 'Microsoft Copilot',
    bestFor: 'Windows / Office integration and free DALL-E 3 image creation',
    freePlan: 'Yes (Completely free for web)',
    writing: '9.0 / 10',
    coding: '8.8 / 10',
    research: '9.0 / 10',
    imageGen: 'Yes (Free DALL-E 3)',
    fileAnalysis: 'Yes (Web pages, uploaded files)',
    speed: 'Fast',
    easeOfUse: '4.7 / 5'
  }
];

export const INITIAL_USER: UserProfile = {
  id: 'usr-1',
  name: 'Alex Morgan',
  email: 'alex.morgan@ainova.edu',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
  role: 'admin',
  savedTools: ['chatgpt', 'cursor'],
  bookmarkedTutorials: ['tut-1'],
  enrolledCourses: ['course-1'],
  savedPrompts: [
    'Act as an SEO Specialist. Audit my website title tags and meta descriptions for keyword performance.',
    'Create a 5-step email sequence welcoming new subscribers to an AI education newsletter.'
  ]
};

