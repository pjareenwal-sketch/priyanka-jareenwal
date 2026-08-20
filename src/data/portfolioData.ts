import {
  ServiceItem,
  SkillItem,
  ProcessStep,
  PortfolioProject,
  WhyWorkWithMeItem,
  ExperienceItem,
} from '../types';

export const PROFILE_INFO = {
  name: 'Priyanka Jareenwal',
  role: 'Digital Marketing & Social Media Marketing Professional',
  headline: 'Grow Your Brand. Build Your Presence. Get Results.',
  subheadline:
    'I’m Priyanka Jareenwal, a Digital Marketing & Social Media Marketing professional helping businesses build a strong online presence through creative content, social media strategy and digital marketing.',
  email: 'pjareenwal@gmail.com',
  phone: '+91 98765 43210', // Placeholder contact format
  location: 'Gwalior, Madhya Pradesh, India (Available Worldwide Remote)',
  aboutShort:
    'I’m Priyanka Jareenwal, a passionate Digital Marketing professional with a background in B.Com and practical training in Digital Marketing. I completed my Digital Marketing course from Gwalior Institute and successfully completed 4 months of practical training.',
  aboutSecondary:
    'My primary interest is Social Media Marketing, where I focus on creating engaging content, improving brand visibility and helping businesses build meaningful connections with their audience.',
  socials: {
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    facebook: 'https://facebook.com',
  },
  trustBadges: [
    { label: '4+ Months Practical Training', icon: 'Award', color: 'from-indigo-500/20 to-purple-500/20' },
    { label: 'Digital Marketing Certified/Trained', icon: 'CheckCircle2', color: 'from-blue-500/20 to-indigo-500/20' },
    { label: 'Social Media Marketing', icon: 'Share2', color: 'from-purple-500/20 to-pink-500/20' },
    { label: 'Creative & Result-Focused', icon: 'Sparkles', color: 'from-cyan-500/20 to-blue-500/20' },
  ],
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    category: 'Core Specialty',
    shortDescription:
      'End-to-end social media marketing designed to increase brand recognition, foster community engagement, and drive organic traffic.',
    iconName: 'Share2',
    deliverables: [
      'Multi-platform campaign blueprint',
      'Target audience profiling & segmentation',
      'Organic engagement & hashtag strategies',
      'Monthly performance insights & reports',
    ],
    tools: ['Meta Business Suite', 'Instagram Creator Studio', 'Analytics'],
    detailedOverview:
      'Comprehensive social media marketing that connects your business with the right audience through tailored messaging, regular posting schedules, and active community interaction across major platforms.',
    bestFor: 'Brands wanting a cohesive social voice and growing digital footprint.',
  },
  {
    id: 'social-media-management',
    title: 'Social Media Management',
    category: 'Day-to-Day Operations',
    shortDescription:
      'Consistent daily management of your business profiles, content scheduling, audience interaction, and page optimization.',
    iconName: 'CalendarCheck',
    deliverables: [
      'Content calendar planning & scheduling',
      'Bio, highlight, and profile optimization',
      'Direct message & comment moderation support',
      'Regular feed maintenance & consistency',
    ],
    tools: ['Meta Suite', 'Buffer/Hootsuite format', 'Canva'],
    detailedOverview:
      'Takes the stress off business owners by maintaining consistent daily/weekly posting, engaging with incoming comments, and keeping visual grids pristine and active.',
    bestFor: 'Busy founders and local business owners needing hands-free account management.',
  },
  {
    id: 'instagram-marketing',
    title: 'Instagram Marketing',
    category: 'Visual Growth',
    shortDescription:
      'Dedicated Instagram growth tactics including aesthetic grid styling, engaging Reels hooks, interactive Story sets, and caption copywriting.',
    iconName: 'Instagram',
    deliverables: [
      'Reels script frameworks & visual hook ideas',
      'Interactive Daily Story concepts & polls',
      'Optimized 9-grid feed visual cohesion',
      'Niche-relevant hashtag & explore page tactics',
    ],
    tools: ['Instagram App', 'Canva Pro', 'Trending Audio Insights'],
    detailedOverview:
      'Harnesses the power of visual storytelling on Instagram. Focuses on short-form video hooks, carousel educational posts, and story retention to turn viewers into followers and buyers.',
    bestFor: 'E-commerce, lifestyle, local services, and creator businesses.',
  },
  {
    id: 'facebook-marketing',
    title: 'Facebook Marketing',
    category: 'Community & Outreach',
    shortDescription:
      'Professional Facebook business page optimization, community group interactions, organic page growth, and ad-ready creative setups.',
    iconName: 'Facebook',
    deliverables: [
      'Facebook Business Page complete revamp',
      'Custom banner & CTA button configuration',
      'Community discussion prompts & updates',
      'Targeted campaign setup assistance',
    ],
    tools: ['Meta Business Manager', 'Facebook Page Tools'],
    detailedOverview:
      'Builds trust with local and global audiences on Facebook through authoritative page setup, informative long-form posts, event announcements, and group engagement.',
    bestFor: 'Local businesses, B2B services, and community-driven brands.',
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    category: 'Copy & Concepts',
    shortDescription:
      'Creative visual and written content that captures attention, educates potential customers, and encourages saves and shares.',
    iconName: 'PenTool',
    deliverables: [
      'High-converting social media copywriting',
      'Value-packed carousel post slide copies',
      'Engaging call-to-action (CTA) variations',
      'Content ideation bank tailored to your niche',
    ],
    tools: ['Canva', 'Copywriting Frameworks (AIDA / PAS)', 'Notion'],
    detailedOverview:
      'Content that solves problems for your target customer. We turn complex business ideas into clear, digestible, and visually appealing social media posts.',
    bestFor: 'Brands that struggle with what to write or how to present their services.',
  },
  {
    id: 'canva-design',
    title: 'Canva Social Media Design',
    category: 'Visual Identity',
    shortDescription:
      'Eye-catching graphic design for promotional flyers, carousel slides, banner covers, YouTube thumbnails, and branded Story templates.',
    iconName: 'Palette',
    deliverables: [
      'Custom branded social media post templates',
      'High-impact carousel graphics (multi-slide)',
      'Instagram Story, Highlight & Reel covers',
      'Promotional digital banners and posters',
    ],
    tools: ['Canva Pro Suite', 'Color Harmony & Typographic Rules'],
    detailedOverview:
      'Creates distinct, modern brand visuals using custom color palettes, readable typography, and balanced layout principles. Delivered with reusable Canva templates.',
    bestFor: 'Businesses wanting clean, professional graphic posts without hiring expensive agencies.',
  },
  {
    id: 'social-media-strategy',
    title: 'Social Media Strategy',
    category: 'Strategic Planning',
    shortDescription:
      'Customized monthly and quarterly game plans outlining what to post, when to post, and how to position your brand for organic growth.',
    iconName: 'Compass',
    deliverables: [
      'Target audience persona & competitor research',
      'Content pillars & weekly posting cadence',
      'Brand tone-of-voice guidelines',
      'Milestone tracking & KPI framework',
    ],
    tools: ['Strategic Roadmaps', 'Competitor Analysis Frameworks'],
    detailedOverview:
      'No more random posting. A strategic roadmap aligns your social activities with real business objectives, whether that is brand recall, lead generation, or website clicks.',
    bestFor: 'New ventures launching on social or existing brands needing fresh direction.',
  },
  {
    id: 'brand-promotion',
    title: 'Brand Promotion',
    category: 'Brand Awareness',
    shortDescription:
      'Strategic digital promotion initiatives to elevate your brand presence, announce special offers, and create buzz around launches.',
    iconName: 'Megaphone',
    deliverables: [
      'Product launch & seasonal promo campaigns',
      'Promotional copy & visual teaser bundles',
      'Cross-platform brand messaging consistency',
      'Digital flyer distribution strategies',
    ],
    tools: ['Canva', 'Campaign Management', 'Meta Business'],
    detailedOverview:
      'Ensures your promotions look exciting and trustworthy. From new service rollouts to seasonal discounts, we build hype that encourages prompt action.',
    bestFor: 'Retailers, course creators, and service providers launching special offers.',
  },
  {
    id: 'basic-seo',
    title: 'Basic SEO',
    category: 'Search Visibility',
    shortDescription:
      'Foundational search engine optimization to help your website and digital profiles become easily discoverable by searchers.',
    iconName: 'Search',
    deliverables: [
      'Keyword research for your niche & services',
      'Title tag, meta description & H1 optimizations',
      'Google Business Profile basic setup guidance',
      'Image alt-tag and readability audit',
    ],
    tools: ['Google Search Console', 'Google Keyword Planner', 'SEO Checklist'],
    detailedOverview:
      'Lays the groundwork for organic search discoverability. Ensures search engines understand your service offerings and rank your pages for relevant local queries.',
    bestFor: 'Local businesses and newly created websites needing foundational search setup.',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Multi-Channel',
    shortDescription:
      'Holistic digital marketing combining social media, basic search visibility, content distribution, and email lead strategies.',
    iconName: 'Globe',
    deliverables: [
      'Integrated digital channel audit',
      'Cross-platform promotional roadmap',
      'Lead capture strategy recommendations',
      'Digital presence consistency check',
    ],
    tools: ['Digital Marketing Toolkit', 'GSuite', 'Analytics'],
    detailedOverview:
      'Combines diverse online marketing touchpoints into a unified engine, ensuring prospects encounter consistent quality wherever they find you on the web.',
    bestFor: 'Growing companies seeking a versatile digital marketing professional.',
  },
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'smm',
    name: 'Social Media Marketing',
    category: 'Social Media',
    levelPercentage: 92,
    highlightText: 'Audience targeting, platform mechanics, growth strategies',
    iconName: 'Share2',
  },
  {
    id: 'instagram',
    name: 'Instagram Marketing',
    category: 'Social Media',
    levelPercentage: 90,
    highlightText: 'Reels hooks, carousel structuring, grid curation, stories',
    iconName: 'Instagram',
  },
  {
    id: 'facebook',
    name: 'Facebook Marketing',
    category: 'Social Media',
    levelPercentage: 86,
    highlightText: 'Page optimization, group engagement, business manager',
    iconName: 'Facebook',
  },
  {
    id: 'content',
    name: 'Content Creation',
    category: 'Design & Content',
    levelPercentage: 88,
    highlightText: 'Copywriting, educational carousels, call-to-actions',
    iconName: 'PenTool',
  },
  {
    id: 'canva',
    name: 'Canva Design',
    category: 'Design & Content',
    levelPercentage: 94,
    highlightText: 'Branded templates, post graphics, flyers, typography',
    iconName: 'Palette',
  },
  {
    id: 'strategy',
    name: 'Social Media Strategy',
    category: 'Strategy & Growth',
    levelPercentage: 87,
    highlightText: 'Content pillars, audience personas, monthly calendar planning',
    iconName: 'Compass',
  },
  {
    id: 'seo',
    name: 'SEO Basics',
    category: 'Marketing & SEO',
    levelPercentage: 80,
    highlightText: 'Keyword research, meta tags, on-page optimization basics',
    iconName: 'Search',
  },
  {
    id: 'digital',
    name: 'Digital Marketing',
    category: 'Marketing & SEO',
    levelPercentage: 88,
    highlightText: 'Multi-channel fundamentals, brand positioning, campaigns',
    iconName: 'Globe',
  },
  {
    id: 'brand-promo',
    name: 'Brand Promotion',
    category: 'Strategy & Growth',
    levelPercentage: 85,
    highlightText: 'Campaign rollouts, promotional messaging, visual branding',
    iconName: 'Megaphone',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discover',
    tagline: 'Understand the business, audience and goals.',
    description:
      'We begin with an in-depth discovery of your brand identity, your target customer profile, existing social media presence, and exact business objectives.',
    activities: [
      'Brand positioning & competitor audit',
      'Target audience pain-point mapping',
      'Goal identification (Followers, Leads, Reach)',
    ],
    deliverable: 'Discovery Summary & Initial Audit Notes',
    iconName: 'Search',
  },
  {
    stepNumber: '02',
    title: 'Strategy',
    tagline: 'Develop a suitable digital and social media strategy.',
    description:
      'Construct a customized tactical blueprint defining content pillars, weekly posting frequency, tone of voice, visual themes, and growth channels.',
    activities: [
      'Customized monthly content calendar',
      'Topic ideation & hashtag research',
      'Platform-specific format breakdown',
    ],
    deliverable: 'Strategic Content Roadmap & Theme Board',
    iconName: 'Compass',
  },
  {
    stepNumber: '03',
    title: 'Create',
    tagline: 'Create engaging content and creative social media designs.',
    description:
      'Design polished Canva visuals, draft compelling copy with clear hooks and call-to-actions, and prepare ready-to-publish post packages.',
    activities: [
      'Custom Canva graphic post production',
      'Engaging caption writing with relevant hashtags',
      'Pre-scheduled visual feed alignment',
    ],
    deliverable: 'Approved Post Bundles & Branded Templates',
    iconName: 'Palette',
  },
  {
    stepNumber: '04',
    title: 'Grow',
    tagline: 'Analyze performance and continuously improve the strategy.',
    description:
      'Monitor engagement metrics, track what resonates best with your community, and refine posting times and content types for continuous organic growth.',
    activities: [
      'Engagement, reach, and follower tracking',
      'Content resonance & feedback review',
      'Iterative improvements for upcoming cycles',
    ],
    deliverable: 'Performance Insights & Optimization Report',
    iconName: 'TrendingUp',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'project-1',
    title: 'Brand Awareness & Instagram Grid Campaign',
    serviceProvided: 'Social Media Marketing & Instagram Strategy',
    category: 'social-media',
    shortDescription:
      'A complete visual identity and content strategy blueprint designed to establish brand authority and engage an active community on Instagram.',
    fullOverview:
      'This project concept showcases an aesthetic, cohesive 9-grid Instagram branding system. By combining educational carousel posts, promotional product highlights, and community conversation starters, it demonstrates how structured content pillars turn passive profile visitors into committed followers.',
    clientType: 'Concept Showcase: Lifestyle & Wellness Brand',
    deliverables: [
      'Cohesive 9-Grid Aesthetic Layout',
      '12 Ready-to-Publish Custom Post Templates',
      'Curated Niche Hashtag Vault',
      'Story Highlight Cover Package',
    ],
    tags: ['Instagram Marketing', 'Social Media Strategy', 'Feed Aesthetic', 'Community Growth'],
    mockupType: 'instagram-grid',
    colorGradient: 'from-pink-500/20 via-purple-500/20 to-indigo-500/20',
  },
  {
    id: 'project-2',
    title: 'Educational Carousel & High-Hook Content Series',
    serviceProvided: 'Content Creation & Copywriting',
    category: 'content-creation',
    shortDescription:
      'Multi-slide carousel design and persuasive copy structured to maximize saves, shares, and algorithmic reach on social platforms.',
    fullOverview:
      'Designed to solve target audience pain points through micro-learning. Utilizes step-by-step slides, high-contrast typography, bold visual emphasis points, and clear "Save for Later" call-to-actions.',
    clientType: 'Concept Showcase: Service & Consulting Business',
    deliverables: [
      '5 Complete 7-Slide Educational Carousels',
      'Hook-Driven Copywriting Drafts',
      'Call-To-Action (CTA) End Slides',
      'Source Canva Template Files',
    ],
    tags: ['Content Creation', 'Carousel Design', 'Social Copywriting', 'Organic Reach'],
    mockupType: 'carousel-post',
    colorGradient: 'from-indigo-500/20 via-blue-500/20 to-cyan-500/20',
  },
  {
    id: 'project-3',
    title: 'High-Conversion Promotional Canva Design Kit',
    serviceProvided: 'Canva Social Media Design',
    category: 'canva-designs',
    shortDescription:
      'A suite of eye-catching marketing creatives for seasonal sales, discounts, webinar announcements, and product spotlight flyers.',
    fullOverview:
      'Focused on visual hierarchy and immediate readability. Uses balanced color palettes, legible sans-serif pairings, clean promotional badges, and product focus zones tailored for mobile feeds.',
    clientType: 'Concept Showcase: E-commerce & Retail Promotion',
    deliverables: [
      'Special Offer Promo Flyers (1:1 & 9:16)',
      'Event & Announcement Story Graphics',
      'Customer Testimonial Spotlight Layouts',
      'Reusable Brand Color & Font Guidelines',
    ],
    tags: ['Canva Design', 'Graphic Design', 'Promo Creatives', 'Visual Branding'],
    mockupType: 'canva-banner',
    colorGradient: 'from-purple-500/20 via-pink-500/20 to-rose-500/20',
  },
  {
    id: 'project-4',
    title: 'Multi-Platform Digital Launch Plan',
    serviceProvided: 'Digital Marketing & Brand Promotion',
    category: 'digital-marketing',
    shortDescription:
      'Cross-channel digital marketing roadmap synchronizing Facebook, Instagram, and promotional channels for a cohesive service launch.',
    fullOverview:
      'An organized 4-week launch framework detailing pre-launch teasers, launch-day announcements, social proof showcases, and post-launch engagement boosters.',
    clientType: 'Concept Showcase: New Digital Brand Launch',
    deliverables: [
      '4-Week Launch Sequence Calendar',
      'Cross-Platform Messaging Matrix',
      'Teaser & Reveal Creative Sets',
      'Post-Launch Engagement Checklist',
    ],
    tags: ['Digital Marketing', 'Brand Promotion', 'Campaign Launch', 'Multi-Channel'],
    mockupType: 'digital-campaign',
    colorGradient: 'from-blue-500/20 via-indigo-500/20 to-violet-500/20',
  },
  {
    id: 'project-5',
    title: 'Local Business On-Page SEO & Profile Audit',
    serviceProvided: 'Basic SEO & Search Optimization',
    category: 'seo',
    shortDescription:
      'Foundational search optimization framework targeting high-intent local keywords, meta descriptions, and Google Business Profile discoverability.',
    fullOverview:
      'Demonstrates practical on-page SEO principles: identifying target search terms, writing compelling title tags and meta descriptions, structuring H1/H2 content for readability, and optimizing image alt text.',
    clientType: 'Concept Showcase: Local Service Business',
    deliverables: [
      'Target Keyword Opportunity Matrix',
      'Optimized Meta Titles & Descriptions Sheet',
      'Website Heading & Content Hierarchy Guide',
      'Google Profile Optimization Checklist',
    ],
    tags: ['Basic SEO', 'Local Search', 'On-Page SEO', 'Keyword Research'],
    mockupType: 'seo-audit',
    colorGradient: 'from-emerald-500/20 via-teal-500/20 to-cyan-500/20',
  },
  {
    id: 'project-6',
    title: 'Community Engagement & Interactive Story System',
    serviceProvided: 'Social Media Management & Instagram Stories',
    category: 'social-media',
    shortDescription:
      'Interactive Daily Story formats with polls, quizzes, behind-the-scenes questions, and direct response triggers to boost account engagement.',
    fullOverview:
      'Shows how daily interactive touchpoints keep audiences engaged. Incorporates sticker placements, question prompts, and user feedback highlights to build authentic brand affinity.',
    clientType: 'Concept Showcase: Creative Agency & Personal Brand',
    deliverables: [
      '15 Interactive Story Template Concepts',
      'Audience Poll & Quiz Question Bank',
      'Direct Message (DM) Conversation Starters',
      'Weekly Story Schedule Routine',
    ],
    tags: ['Instagram Stories', 'Social Media Management', 'Audience Engagement', 'Brand Loyalty'],
    mockupType: 'story-set',
    colorGradient: 'from-amber-500/20 via-orange-500/20 to-pink-500/20',
  },
];

export const WHY_WORK_WITH_ME_DATA: WhyWorkWithMeItem[] = [
  {
    id: 'creative-thinking',
    title: 'Creative Thinking',
    description:
      'Fresh, original ideas that cut through social media clutter and present your brand in an engaging, modern way.',
    iconName: 'Lightbulb',
    badge: 'Originality',
  },
  {
    id: 'practical-training',
    title: 'Practical Digital Marketing Training',
    description:
      'Backed by 4 months of rigorous hands-on practical training and coursework at Gwalior Institute.',
    iconName: 'GraduationCap',
    badge: 'Trained & Tested',
  },
  {
    id: 'social-media-focus',
    title: 'Social Media Focus',
    description:
      'Specialized dedication to Instagram, Facebook, content curation, and building active online communities.',
    iconName: 'Share2',
    badge: 'Platform Specialist',
  },
  {
    id: 'client-oriented',
    title: 'Client-Oriented Approach',
    description:
      'Your business goals are the starting point for every decision, post design, and strategic recommendation.',
    iconName: 'HeartHandshake',
    badge: 'Dedicated Partner',
  },
  {
    id: 'professional-comm',
    title: 'Professional Communication',
    description:
      'Clear, timely updates, structured feedback loops, and transparent collaboration from day one.',
    iconName: 'MessageSquareCheck',
    badge: 'Reliable & Prompt',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning',
    description:
      'Constantly tracking algorithm shifts, trending formats, and new design techniques to keep your content fresh.',
    iconName: 'TrendingUp',
    badge: 'Always Adapting',
  },
  {
    id: 'attention-to-detail',
    title: 'Attention to Detail',
    description:
      'Pixel-clean Canva graphics, error-free copy, verified hashtags, and consistent visual branding.',
    iconName: 'Sparkles',
    badge: 'Pixel Precision',
  },
  {
    id: 'result-focused',
    title: 'Result-Focused Mindset',
    description:
      'Not just posting for the sake of posting—focusing on reach, meaningful engagement, and real brand value.',
    iconName: 'Target',
    badge: 'Outcome Driven',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'exp-training',
    title: 'Digital Marketing Practical Training',
    institution: 'Hands-on Practical Program',
    durationOrStatus: '4 Months — Completed',
    type: 'training',
    description:
      'Completed comprehensive practical training focused on real-world campaign planning, social media optimization, Canva creative production, audience engagement, and digital marketing execution.',
    highlights: [
      'Social media account setup & brand aesthetic alignment',
      'Canva graphic design for commercial post campaigns',
      'Audience targeting & content calendar formulation',
      'Basic SEO principles and search visibility audits',
    ],
  },
  {
    id: 'exp-course',
    title: 'Digital Marketing Course',
    institution: 'Gwalior Institute',
    durationOrStatus: 'Completed',
    type: 'course',
    description:
      'Structured professional curriculum covering fundamental and intermediate digital marketing, social media marketing channels, search engine basics, and online brand promotion.',
    highlights: [
      'Foundations of Digital Marketing & online consumer behavior',
      'Instagram & Facebook marketing frameworks',
      'Content ideation, copywriting & visual design principles',
      'Analytics interpretation and campaign performance metrics',
    ],
  },
  {
    id: 'exp-degree',
    title: 'Bachelor of Commerce (B.Com)',
    institution: 'University Degree',
    durationOrStatus: 'Completed',
    type: 'degree',
    description:
      'Graduated with a solid academic foundation in commerce, business principles, marketing dynamics, economics, and financial understanding that enriches commercial marketing strategies.',
    highlights: [
      'Business communication and consumer economics',
      'Commercial perspective on marketing ROI and business goals',
      'Analytical thinking, data interpretation & reporting',
    ],
  },
];
