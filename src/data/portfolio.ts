export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  liveUrl: string;
  displayUrl: string;
  credit: string;
  /** Strictly verified attributes / platform technologies only. */
  verifiedTags: string[];
  imageSrc: string;
  imageAlt: string;
  accentGradient: string;
  ctaLabel?: string;
  showHighlightsOnCard?: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  summary: string;
  category: 'AI & Workflow' | 'Frontend' | 'Integration & Design';
  iconName:
    | 'sparkles'
    | 'globe'
    | 'layers'
    | 'code'
    | 'braces'
    | 'palette'
    | 'plug'
    | 'layout';
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  topicLabel: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface WorkProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: 'requirements' | 'design' | 'development' | 'deployment';
}

export const projectsData: ProjectItem[] = [
  {
    id: 'spx-english',
    title: 'SPX English',
    subtitle: 'AI English Learning Platform',
    description:
      'An AI-powered English learning platform featuring AI Speaking Partner, Grammar Coach, Vocabulary Builder, Pronunciation Lab and Interview Simulator.',
    highlights: [
      'AI Speaking Partner',
      'Grammar Coach',
      'Vocabulary Builder',
      'Pronunciation Lab',
      'Interview Simulator',
    ],
    liveUrl: 'https://spx-english-1.onrender.com/',
    displayUrl: 'spx-english-1.onrender.com',
    credit: 'Created collaboratively by Sudhanshu Patel & Shivam Patel.',
    verifiedTags: ['AI-Powered', 'Web App', 'Render'],
    imageSrc: '/src/assets/images/project_spx_english_1797994778296.jpg',
    imageAlt:
      'Dark translucent glass interface panels with soft electric blue and violet soundwave graphics representing SPX English',
    accentGradient: 'from-violet-600/25 via-indigo-500/15 to-blue-500/20',
  },
  {
    id: 'sp-notegenius',
    title: 'SP NoteGenius',
    subtitle: 'AI Notes & Study Assistant',
    description: 'An AI-powered notes and study assistant project.',
    highlights: ['AI-Powered Notes', 'Study Assistant Workflow', 'Web Application'],
    liveUrl: 'https://sp-notegenius.ai.studio',
    displayUrl: 'sp-notegenius.ai.studio',
    credit: 'Created collaboratively by Sudhanshu Patel & Shivam Patel.',
    verifiedTags: ['AI-Powered', 'Web App', 'AI Studio'],
    imageSrc: '/src/assets/images/project_sp_notegenius_1797994782385.jpg',
    imageAlt:
      'Layered dark obsidian glass note panes connected by subtle violet and blue light threads representing SP NoteGenius',
    accentGradient: 'from-blue-600/25 via-indigo-500/15 to-purple-500/20',
  },
  {
    id: 'terra-stone',
    title: 'TERRA STONE',
    subtitle: 'Premium Business Website',
    description:
      'TERRA STONE is a premium tiles, marble and architectural surfaces showroom website concept, designed to showcase luxury materials and interior surfaces through an elegant digital experience.',
    highlights: [
      'Premium, modern UI/UX design',
      '14 unique product designs',
      'Material View and Room View',
      'Product catalogue with category filters',
      'Product search functionality',
      'Individual product detail pages',
      'WhatsApp enquiry integration',
      'Responsive mobile and desktop design',
    ],
    liveUrl: 'https://terra-stone-website-a3kl.vercel.app/',
    displayUrl: 'terra-stone-website-a3kl.vercel.app',
    credit: 'Self-initiated concept project.',
    verifiedTags: ['Premium Business Website', 'Concept Project', 'Vercel'],
    imageSrc: '/src/assets/images/project_terra_stone_1798117208890.jpg',
    imageAlt:
      'Architectural stone showroom featuring veined Italian marble slabs, honed travertine tiles, and dark charcoal slate surfaces',
    accentGradient: 'from-indigo-600/25 via-slate-800/40 to-violet-600/20',
    ctaLabel: 'Live Demo',
    showHighlightsOnCard: true,
  },
];

export const skillsData: SkillItem[] = [
  {
    id: 'ai-assisted-dev',
    name: 'AI-Assisted Development',
    summary:
      'Using modern AI development workflows to prototype faster, refine features, and turn product ideas into working web apps.',
    category: 'AI & Workflow',
    iconName: 'sparkles',
  },
  {
    id: 'web-development',
    name: 'Web Development',
    summary:
      'Building responsive, accessible web pages and applications with structured layouts and clean browser behavior.',
    category: 'Frontend',
    iconName: 'globe',
  },
  {
    id: 'react',
    name: 'React',
    summary:
      'Composing modular, stateful user interfaces with reusable components, hooks, and predictable interactions.',
    category: 'Frontend',
    iconName: 'layers',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    summary:
      'Writing typed component interfaces and application logic to catch issues early and keep code maintainable.',
    category: 'Frontend',
    iconName: 'code',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    summary:
      'Implementing dynamic interactions, form validation, asynchronous requests, and client-side state handling.',
    category: 'Frontend',
    iconName: 'braces',
  },
  {
    id: 'tailwind-css',
    name: 'Tailwind CSS',
    summary:
      'Crafting consistent spacing, responsive grids, dark surfaces, and refined styling with utility-first CSS.',
    category: 'Integration & Design',
    iconName: 'palette',
  },
  {
    id: 'api-integration',
    name: 'API Integration',
    summary:
      'Connecting web interfaces to external APIs and AI services with clear loading, empty, and error states.',
    category: 'Integration & Design',
    iconName: 'plug',
  },
  {
    id: 'ui-design',
    name: 'UI Design',
    summary:
      'Designing clean typographic hierarchy, balanced layouts, and intuitive user flows across mobile and desktop screens.',
    category: 'Integration & Design',
    iconName: 'layout',
  },
];

export const servicesData: ServiceItem[] = [
  {
    number: '01.',
    title: 'Business Websites',
    description:
      'Clean, responsive websites that clearly present what your business offers and make it easy for visitors to take action.',
    topicLabel: 'Business Website',
  },
  {
    number: '02.',
    title: 'Landing Pages',
    description:
      'Focused single-page experiences structured around clear messaging, visual hierarchy, and mobile-first responsiveness.',
    topicLabel: 'Landing Page',
  },
  {
    number: '03.',
    title: 'Portfolio Websites',
    description:
      'Personal sites designed to highlight projects, skills, and services with distinctive styling and smooth navigation.',
    topicLabel: 'Portfolio Website',
  },
  {
    number: '04.',
    title: 'AI-Powered Web Applications',
    description:
      'Interactive web apps built with modern AI-assisted workflows and clean interfaces tailored to practical user tasks.',
    topicLabel: 'AI-Powered Web Application',
  },
  {
    number: '05.',
    title: 'Website UI Improvements',
    description:
      'Refining layout spacing, contrast, responsiveness, navigation clarity, and visual polish on existing web pages.',
    topicLabel: 'Website UI Improvement',
  },
];

export const workflowSteps: WorkflowStep[] = [
  {
    step: '01',
    title: 'Clarify',
    description: 'Understand the goal, core user flow, and essential features before building.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Shape readable typography, responsive structure, and clean visual hierarchy.',
  },
  {
    step: '03',
    title: 'Build',
    description: 'Develop modular components using modern web and AI-assisted development tools.',
  },
  {
    step: '04',
    title: 'Refine',
    description: 'Test responsiveness, tighten interactions, polish UI details, and publish.',
  },
];

export const workProcessSteps: WorkProcessStep[] = [
  {
    number: '01.',
    title: 'Understanding Requirements',
    description:
      "I understand the client's goals, requirements, target audience and project expectations.",
    iconName: 'requirements',
  },
  {
    number: '02.',
    title: 'Planning & UI Design',
    description:
      'I plan the website structure and create a clean, user-friendly interface that matches the project requirements.',
    iconName: 'design',
  },
  {
    number: '03.',
    title: 'Development',
    description:
      'I build responsive websites and AI-powered web applications using suitable modern technologies.',
    iconName: 'development',
  },
  {
    number: '04.',
    title: 'Testing & Deployment',
    description:
      'I test the website, fix identified issues and prepare it for deployment.',
    iconName: 'deployment',
  },
];

export const HERO_VISUAL_SRC = '/src/assets/images/hero_abstract_visual_1797994779483.jpg';
export const ABOUT_VISUAL_SRC = '/src/assets/images/about_workspace_visual_1797994780934.jpg';

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;
