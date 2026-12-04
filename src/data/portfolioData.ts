export type AccentColor = 'blue' | 'pink' | 'orange' | 'green';

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string; // Leave empty string "" if placeholder; configured URLs open directly
  placeholderNote: string;
}

export interface FloatingFolderItem {
  id: string;
  label: string;
  subtitle: string;
  targetSection: string;
  filterCategory?: string;
  color: AccentColor;
  positionClass: string;
  animationClass: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: 'Business & Technology' | 'Web Development' | 'Entrepreneurship' | 'Creative';
  description: string;
  details: string;
  technologies?: string[];
  /**
   * EDITABLE WEBSITE URL:
   * Replace the empty string with your live URL (e.g. "https://emkm.id")
   * to make the card open the external website directly in a new browser tab.
   * When left empty (""), the card gracefully displays a "VIEW DETAILS" / "COMING SOON" state.
   */
  websiteUrl: string;
  statusLabel?: string;
  thumbnail: string;
  thumbnailAlt: string;
  previewKind?: 'smartwaste' | 'hipmi';
  accent: AccentColor;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  index: string;
  organization: string;
  role: string;
  period: string;
  summary: string;
  accent: AccentColor;
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  period?: string;
  focus: string;
  accent: AccentColor;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  recognition: string;
  date: string;
  summary: string;
}

export interface SkillGroup {
  id: string;
  title: 'BUSINESS' | 'CREATIVE' | 'TECHNICAL';
  accent: AccentColor;
  items: string[];
}

export const ACCENT_HEX: Record<AccentColor, string> = {
  blue: '#A9D6F5',
  pink: '#F5A9C8',
  orange: '#FF9C60',
  green: '#B8E986',
};

export const PROFILE = {
  fullName: 'Sharla Nathania Madina',
  brandName: 'SHARLA NATHANIA',
  email: 'sharlanate@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/sharla-nathania',
  heroPortrait: '/assets/aistudio/Polished_Studio_Portrait_with_Phone__1__3cf383bc.png',
  aboutPortrait: '/assets/aistudio/IMG_6563_fe420c8f.jpg',
};

/**
 * Editable social profile links displayed in the Hero section.
 * Add your Instagram, GitHub, or Behance URLs below whenever ready.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/sharla-nathania',
    placeholderNote: 'LinkedIn Profile',
  },
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:sharlanate@gmail.com',
    placeholderNote: 'sharlanate@gmail.com',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: '', // Editable placeholder: insert your Instagram URL
    placeholderNote: 'Add your Instagram URL in src/data/portfolioData.ts',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: '', // Editable placeholder: insert your GitHub URL
    placeholderNote: 'Add your GitHub URL in src/data/portfolioData.ts',
  },
];

export const HERO_FOLDERS: FloatingFolderItem[] = [
  {
    id: 'projects',
    label: 'PROJECTS_01',
    subtitle: 'Digital & Web',
    targetSection: '#work',
    color: 'blue',
    positionClass: '-top-5 -left-4 sm:-left-10',
    animationClass: 'animate-folder-a',
  },
  {
    id: 'business',
    label: 'BUSINESS_02',
    subtitle: 'Strategy & Growth',
    targetSection: '#about',
    color: 'orange',
    positionClass: 'top-10 -right-3 sm:-right-8',
    animationClass: 'animate-folder-b',
  },
  {
    id: 'experience',
    label: 'EXPERIENCE_03',
    subtitle: 'Roles & Leadership',
    targetSection: '#experience',
    color: 'green',
    positionClass: 'bottom-20 -left-4 sm:-left-10',
    animationClass: 'animate-folder-c',
  },
  {
    id: 'creative',
    label: 'CREATIVE_04',
    subtitle: 'Design & Media',
    targetSection: '#work',
    filterCategory: 'Creative',
    color: 'pink',
    positionClass: '-bottom-4 right-2 sm:-right-6',
    animationClass: 'animate-folder-d',
  },
];

export const ABOUT_HIGHLIGHTS: string[] = [
  'Business Development',
  'Project Management',
  'Entrepreneurship',
  'Leadership',
  'Technology',
];

/**
 * Editable Projects List:
 * Add, remove, or update projects here.
 * Set `websiteUrl` to a valid "https://..." link to open the project directly in a new tab.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-waste-management',
    index: '01',
    name: 'Smart Waste Management',
    category: 'Web Development',
    description:
      'A smart waste management web platform built to support cleaner waste tracking, sorting awareness, and practical sustainability workflows.',
    details:
      'Deployed live on Vercel as a functional environmental technology web application, focused on accessible digital waste management and structured user interaction.',
    technologies: ['Web Application', 'Responsive UI', 'Sustainability Tech', 'Vercel'],
    websiteUrl: 'https://smartwastemanagement-gamma.vercel.app/',
    statusLabel: 'LIVE WEBSITE',
    thumbnail: '/src/assets/images/project_web_development_1796421237465.jpg',
    thumbnailAlt: 'Smart Waste Management live web platform preview',
    previewKind: 'smartwaste',
    accent: 'green',
    featured: true,
  },
  {
    id: 'hipmi-connect',
    index: '02',
    name: 'HIPMI Connect',
    category: 'Business & Technology',
    description:
      'A digital hub built to connect young entrepreneurs, streamline organizational collaboration, and strengthen the HIPMI community ecosystem.',
    details:
      'Created to bridge entrepreneurship networking and accessible digital tools, reflecting hands-on leadership experience within HIPMI PT IDE LPKIA.',
    technologies: ['Web Platform', 'Community Hub', 'Entrepreneurship Network'],
    websiteUrl: 'https://hipmi-connect.ai.studio/',
    statusLabel: 'LIVE WEBSITE',
    thumbnail: '/src/assets/images/project_entrepreneurship_venture_1796421237211.jpg',
    thumbnailAlt: 'HIPMI Connect digital entrepreneurship platform preview',
    previewKind: 'hipmi',
    accent: 'orange',
    featured: true,
  },
  {
    id: 'creative-digital-projects',
    index: '03',
    name: 'Creative & Digital Projects',
    category: 'Creative',
    description:
      'A collection of creative work, digital content, visual design, and featured promotional showcase.',
    details:
      'Visual communication, campaign layouts, social content systems, and short-form digital storytelling crafted across Canva, Figma, Adobe Photoshop, Premiere, and CapCut.',
    technologies: ['Figma', 'Adobe Photoshop', 'Canva', 'Adobe Premiere', 'CapCut'],
    websiteUrl: 'https://share.google/0YymHquw9J5jLfv4h',
    statusLabel: 'FEATURED SHOWCASE',
    thumbnail: '/src/assets/images/project_creative_digital_1796421238417.jpg',
    thumbnailAlt: 'Creative direction swatches, tablet wireframes, and editorial print spreads',
    accent: 'pink',
    featured: true,
  },
  {
    id: 'emkm-id',
    index: '04',
    name: 'EMKM.id',
    category: 'Business & Technology',
    description:
      'A web-based financial management and educational platform designed to help MSMEs manage business finances, calculate cost of goods sold, and understand basic financial administration.',
    details:
      'Built to bridge practical financial literacy and accessible software for Indonesian micro, small, and medium enterprises. Combines structured COGS calculation workflows, cash-flow visibility, and educational modules into one cohesive web platform.',
    technologies: ['Laravel', 'React', 'TypeScript', 'Inertia.js', 'Tailwind CSS'],
    websiteUrl: '', // [INSERT EMKM WEBSITE URL] e.g., 'https://emkm.id'
    statusLabel: 'COMING SOON',
    thumbnail: '/src/assets/images/project_emkm_platform_1796421237062.jpg',
    thumbnailAlt: 'EMKM.id financial management and COGS calculator platform preview',
    accent: 'blue',
    featured: true,
  },
  {
    id: 'web-development-project',
    index: '05',
    name: 'Web Development Project',
    category: 'Web Development',
    description:
      'A website project showcasing my ability to transform ideas into functional digital experiences.',
    details:
      'Designed and built from concept through front-end architecture, focusing on responsive layout systems, intuitive navigation, and clean presentation of brand storytelling.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS'],
    websiteUrl: '', // [INSERT WEBSITE URL]
    statusLabel: 'COMING SOON',
    thumbnail: '/src/assets/images/project_web_development_1796421237465.jpg',
    thumbnailAlt: 'Editorial web development interface showcased on desktop display',
    accent: 'blue',
  },
  {
    id: 'business-entrepreneurship',
    index: '06',
    name: 'Business & Entrepreneurship',
    category: 'Entrepreneurship',
    description:
      'Business initiatives and entrepreneurial projects involving product development, business planning, marketing, and execution.',
    details:
      'End-to-end venture execution spanning market validation, financial administration, promotional strategy, brand positioning, and cross-functional team coordination.',
    technologies: ['Business Planning', 'Financial Admin', 'Go-to-Market', 'Brand Strategy'],
    websiteUrl: '', // [INSERT PROJECT URL IF AVAILABLE]
    statusLabel: 'COMING SOON',
    thumbnail: '/src/assets/images/project_entrepreneurship_venture_1796421237211.jpg',
    thumbnailAlt: 'Business planning, brand identity cards, and product development flat-lay',
    accent: 'green',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '234-auto-care',
    index: '01',
    organization: '234 Auto Care',
    role: 'Head of Sales',
    period: 'July 2025 – September 2025',
    summary:
      'Led sales execution, customer acquisition, and team target coordination to strengthen service conversion and client retention.',
    accent: 'orange',
  },
  {
    id: 'planet-persib',
    index: '02',
    organization: 'Planet Persib',
    role: 'Sales Promoter',
    period: 'August 2024 – June 2025',
    summary:
      'Engaged customers directly at retail and event touchpoints, communicating product value and driving frontline promotional sales.',
    accent: 'blue',
  },
  {
    id: 'tropicoconut',
    index: '03',
    organization: 'Tropicoconut Kelapa Jelly Brand',
    role: 'Finance & Content Administrator',
    period: 'February 2025 – April 2025',
    summary:
      'Managed day-to-day financial administration and transaction records alongside digital brand content coordination.',
    accent: 'green',
  },
  {
    id: 'houseofsbi',
    index: '04',
    organization: 'HouseOfSBI',
    role: 'Assistant Manager',
    period: 'August 2024 – April 2025',
    summary:
      'Supported daily store operations, workflow supervision, inventory organization, and customer service quality.',
    accent: 'pink',
  },
  {
    id: 'myrepublic',
    index: '05',
    organization: 'MyRepublic',
    role: 'Sales Promoter',
    period: '2024',
    summary:
      'Represented fiber internet services through direct outreach, consultative product explanations, and lead conversion.',
    accent: 'blue',
  },
  {
    id: 'languageofus',
    index: '06',
    organization: 'LanguageOfUs',
    role: 'Freelance Designer',
    period: 'October 2021 – December 2023',
    summary:
      'Created visual assets, promotional graphics, and cohesive brand communication materials tailored for digital channels.',
    accent: 'pink',
  },
];

export const LEADERSHIP_ROLES: LeadershipItem[] = [
  {
    id: 'hipmi-pt',
    organization: 'HIPMI PT IDE LPKIA',
    role: 'Chairperson',
    period: 'January 2025 – July 2026',
    focus: 'Leading campus entrepreneurship initiatives, strategic partnerships, and organizational direction.',
    accent: 'orange',
  },
  {
    id: 'hmif',
    organization: 'HMIF',
    role: 'Finance Officer',
    period: '2023 – 2024',
    focus: 'Oversaw student association budgeting, financial reporting, and transparent fund administration.',
    accent: 'blue',
  },
  {
    id: 'cdc-lpkia',
    organization: 'Career Development Centre LPKIA',
    role: 'Monitoring & Evaluation',
    period: 'January 2024',
    focus: 'Assessed program execution, participant feedback, and outcome alignment for career readiness events.',
    accent: 'green',
  },
  {
    id: 'cancer-charity',
    organization: "Cancer Children's Charity WP Bandung",
    role: 'Steering Committee Member',
    focus: 'Guided event planning, cross-team coordination, and community outreach for charitable impact.',
    accent: 'pink',
  },
  {
    id: 'ikal-hipmi',
    organization: 'IKAL HIPMI VI',
    role: 'Steering Committee Member',
    focus: 'Contributed to structural governance, program curation, and organizational alignment.',
    accent: 'orange',
  },
  {
    id: 'hipmi-inauguration',
    organization: 'HIPMI Inauguration',
    role: 'Master of Ceremonies',
    focus: 'Anchored formal proceedings, speaker transitions, and audience engagement on stage.',
    accent: 'blue',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'kkj-2025',
    title: 'Karya Kreatif Jawa Barat (KKJ)',
    event: 'Impactpreneur Competition',
    recognition: 'Semifinalist',
    date: 'July 2025',
    summary:
      'Recognized among regional impact-driven entrepreneurs in West Java for building scalable, socially meaningful business solutions.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'business',
    title: 'BUSINESS',
    accent: 'orange',
    items: [
      'Business Development',
      'Sales & Marketing',
      'Project Management',
      'Financial Administration',
      'Event Management',
      'Customer Relationship Management',
    ],
  },
  {
    id: 'creative',
    title: 'CREATIVE',
    accent: 'pink',
    items: [
      'Canva',
      'Adobe Photoshop',
      'Figma',
      'Adobe Premiere',
      'CapCut',
      'Content Creation',
    ],
  },
  {
    id: 'technical',
    title: 'TECHNICAL',
    accent: 'green',
    items: [
      'Laravel',
      'React',
      'TypeScript',
      'HTML',
      'CSS',
      'PHP',
      'Python',
      'SQL',
      'Tailwind CSS',
      'Java',
    ],
  },
];
