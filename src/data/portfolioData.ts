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
  previewKind?: 'smartwaste' | 'hipmi' | 'siapumkm';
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
  title: 'BUSINESS & OPERATIONS' | 'DIGITAL & TECHNICAL' | 'COMMUNICATION';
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
  location: 'Cimahi, West Java',
  education: 'IDE LPKIA Bandung (2023 – Present)',
  email: 'nathaniatale@gmail.com',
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
    url: 'mailto:nathaniatale@gmail.com',
    placeholderNote: 'nathaniatale@gmail.com',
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
    id: 'siap-umkm',
    index: '03',
    name: 'SIAP-UMKM',
    category: 'Web Development',
    description:
      'Sistem Izin dan Administrasi Pelaku UMKM — a tiered MSME licensing service portal and application status tracker for NIB & IUMK registration.',
    details:
      'Built and deployed live on Vercel to streamline tiered MSME business licensing workflows, administrative guidance, and real-time NIB & IUMK submission tracking.',
    technologies: ['Web Portal', 'MSME Licensing', 'NIB & IUMK Tracking', 'Vercel'],
    websiteUrl: 'https://siapumkm.vercel.app/',
    statusLabel: 'LIVE WEBSITE',
    thumbnail: '/src/assets/images/project_emkm_platform_1796421237062.jpg',
    thumbnailAlt: 'SIAP-UMKM licensing and MSME administration portal preview',
    previewKind: 'siapumkm',
    accent: 'blue',
    featured: true,
  },
  {
    id: 'emkm-id',
    index: '04',
    name: 'EMKM – Financial Accounting Website for MSMEs',
    category: 'Business & Technology',
    description:
      'Project Leader & Manager (P2MW · May 2024 – Present). Initiated and led development of a web-based accounting platform to simplify financial administration, COGS calculation, and selling-price estimation for MSMEs.',
    details:
      'Coordinated the project team and managed deliverables throughout the Student Entrepreneur Development Program (P2MW), overseeing feature planning for cost of goods sold (COGS) calculation, selling-price estimation, and business education content, and presented progress to competition judges and stakeholders.',
    technologies: ['Laravel', 'Tailwind CSS', 'PHP', 'SQL', 'P2MW Project Leadership'],
    websiteUrl: '', // [INSERT EMKM WEBSITE URL] e.g., 'https://emkm.id'
    statusLabel: 'COMING SOON',
    thumbnail: '/src/assets/images/project_emkm_platform_1796421237062.jpg',
    thumbnailAlt: 'EMKM financial accounting website for MSMEs preview',
    accent: 'blue',
    featured: true,
  },
  {
    id: 'business-entrepreneurship',
    index: '05',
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
  {
    id: 'creative-digital-projects',
    index: '06',
    name: 'Creative & Digital Projects',
    category: 'Creative',
    description:
      'A collection of creative work, digital content, design, and promotional projects.',
    details:
      'Visual communication, campaign layouts, social content systems, and short-form digital storytelling crafted across Canva, Figma, Adobe Photoshop, Premiere, and CapCut.',
    technologies: ['Figma', 'Adobe Photoshop', 'Canva', 'Adobe Premiere', 'CapCut'],
    websiteUrl: '', // [INSERT PROJECT URL IF AVAILABLE]
    statusLabel: 'COMING SOON',
    thumbnail: '/src/assets/images/project_creative_digital_1796421238417.jpg',
    thumbnailAlt: 'Creative direction swatches, tablet wireframes, and editorial print spreads',
    accent: 'pink',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '234-auto-care',
    index: '01',
    organization: '234 Auto Care',
    role: 'Internship — Sales Strategy & Promotion',
    period: 'July 2025 – September 2025',
    summary:
      'Led sales strategy and promotional planning for automotive care products (car shampoo and tire polish), coordinated targeted campaigns with marketing and operations teams, and conducted sales outreach.',
    accent: 'orange',
  },
  {
    id: 'planet-persib',
    index: '02',
    organization: 'Planet Persib',
    role: 'Sales Promoter',
    period: 'August 2024 – June 2025',
    summary:
      'Promoted the membership program by explaining benefits and engagement opportunities to prospective members, while collecting and maintaining a prospect database for targeted follow-ups.',
    accent: 'blue',
  },
  {
    id: 'tropicoconut',
    index: '03',
    organization: 'Tropicoconut Kelapa Jelly Brand',
    role: 'Internship — Finance & Content',
    period: 'February 2025 – April 2025',
    summary:
      'Tracked daily and weekly transactions, prepared basic financial reports and budgets for production and marketing, and produced social media content to strengthen brand awareness.',
    accent: 'green',
  },
  {
    id: 'houseofdbi',
    index: '04',
    organization: 'HouseOfDBI',
    role: 'Assistant Manager',
    period: 'August 2024 – April 2025',
    summary:
      'Prepared and presented proposals to improve event planning and execution, coordinated logistics directly with venues, and organized event schedules, run-downs, and resource timelines.',
    accent: 'pink',
  },
  {
    id: 'myrepublic',
    index: '05',
    organization: 'MyRepublic',
    role: 'Sales Promoter',
    period: '2024',
    summary:
      'Promoted internet packages to individual and business customers, explained features, installation, and after-sales services, and conducted field canvassing, cold calls, and door-to-door outreach.',
    accent: 'blue',
  },
];

export const LEADERSHIP_ROLES: LeadershipItem[] = [
  {
    id: 'hipmi-pt',
    organization: 'HIPMI PT IDE LPKIA',
    role: 'Chairperson',
    period: 'January 2025 – July 2026',
    focus:
      'Set student entrepreneurship priorities, represented the organization in national and international forums, built government, private-sector, and educational partnerships, and led executive teams.',
    accent: 'orange',
  },
  {
    id: 'hmif',
    organization: 'HMIF',
    role: 'Finance Officer',
    period: '2023 – 2024',
    focus:
      'Supported financial planning, budgeting, income and expense tracking, and periodic reporting, coordinating with event teams for cost-conscious budgets and timely fund allocation.',
    accent: 'blue',
  },
  {
    id: 'cdc-lpkia',
    organization: 'Career Development Centre (CDC) LPKIA',
    role: 'Monitoring & Evaluation – Information Systems',
    period: 'January 2024',
    focus:
      'Supported monitoring and evaluation of information management processes during CDC activities and identified improvement opportunities in information flow and system functionality.',
    accent: 'green',
  },
  {
    id: 'cancer-charity',
    organization: "Cancer Children's Charity WP Bandung",
    role: 'Steering Committee Member',
    period: 'January 2024 – February 2024',
    focus:
      'Prepared event run-downs, coordinated guest communication, and supported event logistics and execution.',
    accent: 'pink',
  },
  {
    id: 'ikal-hipmi',
    organization: 'IKAL HIPMI VI',
    role: 'Steering Committee Member',
    period: 'December 2023',
    focus:
      'Supported end-to-end event planning and execution and helped address operational changes during the event.',
    accent: 'orange',
  },
  {
    id: 'hipmi-inauguration',
    organization: 'HIPMI Inauguration',
    role: 'Master of Ceremonies',
    period: 'December 2023',
    focus:
      'Hosted the inauguration, managed audience engagement, and maintained the event schedule.',
    accent: 'blue',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'kkj-2025',
    title: 'Karya Kreatif Jawa Barat (KKJ)',
    event: 'Bank Indonesia Impactpreneur Competition · Sustainable Agrifood Business',
    recognition: 'Semifinalist',
    date: 'July 2025',
    summary:
      'Selected as a semifinalist in Bank Indonesia’s Impactpreneur competition under the Sustainable Agrifood Business sub-theme, presenting an entrepreneurial solution for environmentally responsible food systems.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'business',
    title: 'BUSINESS & OPERATIONS',
    accent: 'orange',
    items: [
      'Sales & Promotion',
      'Customer Relationship Management',
      'Event Coordination',
      'Project Management',
      'Budgeting',
      'Financial Administration',
      'Qualitative & Quantitative Research',
    ],
  },
  {
    id: 'digital-technical',
    title: 'DIGITAL & TECHNICAL',
    accent: 'green',
    items: [
      'Microsoft 365 (Word, Excel, PowerPoint)',
      'Canva, Adobe Photoshop & Figma',
      'Adobe Premiere & CapCut',
      'Laravel & Tailwind CSS',
      'HTML, CSS, PHP, Python & Java',
      'SQL',
      'Cisco & Huawei',
    ],
  },
  {
    id: 'communication',
    title: 'COMMUNICATION',
    accent: 'pink',
    items: [
      'Content Creation',
      'Presentation',
      'Moderation',
      'Public Speaking',
      'Master of Ceremonies',
    ],
  },
];
