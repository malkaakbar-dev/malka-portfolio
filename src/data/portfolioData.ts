import type {
  AchievementItem,
  ProjectCategory,
  ProjectItem,
  SkillItem,
  SocialLinks,
} from '../types';

/**
 * Editable single source of truth for Malka Akbar's portfolio.
 * Replace empty strings in `DEFAULT_SOCIALS` and project links with real URLs
 * directly here, or update them interactively via the "Edit Profile" drawer.
 */

export const HERO_PORTRAIT = {
  src: '/src/assets/images/malka_hero_portrait_1798187309025.jpg',
  alt: 'Editorial studio portrait of Malka Akbar wearing a warm ivory blazer and soft lavender silk blouse',
};

export const PROFILE_COPY = {
  name: 'Malka Akbar',
  monogram: 'MA',
  heroHeading: "Hello, I'm Malka Akbar",
  heroSubtitle: 'AI & Technology Enthusiast | Web Development Learner | Law Student',
  heroIntro:
    'Exploring the intersection of Artificial Intelligence, Web Development, and Law. Passionate about learning, building meaningful digital experiences, and discovering innovative solutions through technology.',
  aboutHeading: 'A Little About Me',
  aboutLead:
    'I stand at a crossroad where reasoned legal thought meets creative engineering and intelligent tools.',
  aboutParagraphs: [
    'As a Law (LLB) student at the University of the Punjab, I have learned to read carefully, question assumptions, and articulate complex arguments with clarity. That same analytical discipline naturally drew me toward web development and artificial intelligence—fields where structure and imagination work side by side.',
    'Today, I spend my time learning how modern web interfaces are crafted, exploring practical AI tools and computer vision concepts, and researching how emerging technology reshapes society and legal frameworks.',
    'My goal is to build digital experiences that feel calm, intentional, and genuinely useful—grounded in clear design principles, thoughtful typography, and authentic curiosity.',
  ],
  designPhilosophy:
    'Good design is quiet confidence: every element earns its space through clarity, proportion, and human warmth.',
  education: {
    university: 'University of the Punjab',
    field: 'Law (LLB)',
    focusTracks: [
      {
        title: 'Legal Studies & Critical Reasoning',
        detail:
          'Studying foundational jurisprudence, statutory interpretation, legal research, and structured argumentation.',
      },
      {
        title: 'Artificial Intelligence Exploration',
        detail:
          'Following applied AI systems, ethical considerations around intelligent technology, and research workflows.',
      },
      {
        title: 'Web Development & Digital Design',
        detail:
          'Practicing responsive layouts, clean frontend architecture, UI/UX fundamentals, and accessible typography.',
      },
    ],
  },
};

export const DEFAULT_SOCIALS: SocialLinks = {
  linkedinUrl: '', // [ADD YOUR LINKEDIN PROFILE URL]
  githubUrl: '', // [ADD YOUR GITHUB PROFILE URL]
  email: '', // [ADD YOUR EMAIL ADDRESS]
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI-Based Projects',
  'Personal Portfolio Website',
  'Business Websites',
  'Creative Web Design',
  'AI Image Recognition Projects',
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'ai-legal-digest',
    index: '01',
    title: 'AI Research Digest Interface',
    category: 'AI-Based Projects',
    shortDescription:
      'A calm editorial workspace concept exploring how AI-assisted summaries can help organize lengthy academic and legal reading materials.',
    philosophyNote:
      'Reading dense statutes and case notes demands focus. This concept prioritizes generous whitespace, soft cream reading surfaces, and clear visual hierarchy over visual noise.',
    highlights: [
      'Structured reading layout designed for long-form comprehension',
      'Clean annotation flow separating core summaries from source text',
      'High-contrast editorial palette suited for extended study sessions',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'AI Tools', 'UI/UX Design'],
    image: '/src/assets/images/project_ai_research_1798187310274.jpg',
    imageAlt: 'Sunlit minimalist desk with a laptop showing a clean document research layout and cream notebook',
    liveDemoUrl: '',
    githubUrl: '',
    isConceptPlaceholder: true,
  },
  {
    id: 'personal-portfolio-editorial',
    index: '02',
    title: 'Editorial Personal Portfolio',
    category: 'Personal Portfolio Website',
    shortDescription:
      'A luxury minimal personal website balancing serif typography, responsive grid systems, soft lavender tones, and smooth scroll choreography.',
    philosophyNote:
      'Designed to communicate credibility without clutter—pairing editorial warmth with restrained motion that reveals content naturally as the reader scrolls.',
    highlights: [
      'Responsive split-screen hero with balanced photographic framing',
      'Accessible contrast across pure white, warm cream, and lavender surfaces',
      'Editable portfolio state allowing seamless updates to projects and links',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design', 'GSAP'],
    image: '/src/assets/images/project_portfolio_showcase_1798187310900.jpg',
    imageAlt: 'Minimalist laptop on a cream plaster plinth displaying a white and soft lavender editorial website',
    liveDemoUrl: '',
    githubUrl: '',
    isConceptPlaceholder: true,
  },
  {
    id: 'business-brand-web',
    index: '03',
    title: 'Luna & Co. Digital Presence',
    category: 'Business Websites',
    shortDescription:
      'A refined boutique business website concept crafted to present brand storytelling, service offerings, and client inquiries gracefully.',
    philosophyNote:
      'Small businesses earn trust through visual consistency. The layout pairs cohesive print-inspired stationery colors with straightforward navigation and mobile polish.',
    highlights: [
      'Clear service showcase rhythm with calm typographic pacing',
      'Thoughtful mobile-first navigation and accessible inquiry structure',
      'Brand-aligned palette balancing ivory warmth with subtle gold accents',
    ],
    technologies: ['HTML', 'CSS', 'Responsive Web Design', 'UI/UX Design'],
    image: '/src/assets/images/project_business_web_1798187311005.jpg',
    imageAlt: 'Minimalist tablet on warm cream marble beside ivory and lavender stationery cards',
    liveDemoUrl: '',
    githubUrl: '',
    isConceptPlaceholder: true,
  },
  {
    id: 'creative-grid-system',
    index: '04',
    title: 'Prism Editorial Grid Study',
    category: 'Creative Web Design',
    shortDescription:
      'An exploratory web design system studying asymmetrical grid composition, color harmony, tactile spacing, and typographic rhythm.',
    philosophyNote:
      'Inspired by print monographs and architectural books, this study translates classical spacing ratios into flexible, responsive digital layouts.',
    highlights: [
      'Modular grid experiments adaptable from mobile to wide desktop screens',
      'Curated neutral-lavender color tokens with accessible ink pairings',
      'Expressive serif and clean geometric sans typographic hierarchy',
    ],
    technologies: ['UI/UX Design', 'CSS', 'Responsive Web Design', 'Git & GitHub'],
    image: '/src/assets/images/project_creative_design_1798187311785.jpg',
    imageAlt: 'Creative studio flat-lay showing white, cream, lavender, and gold swatches next to a grid layout book',
    liveDemoUrl: '',
    githubUrl: '',
    isConceptPlaceholder: true,
  },
  {
    id: 'ai-vision-explorer',
    index: '05',
    title: 'Visual Recognition Concept Lab',
    category: 'AI Image Recognition Projects',
    shortDescription:
      'An accessible showcase concept illustrating how image recognition models detect, frame, and classify everyday visual objects.',
    philosophyNote:
      'Technical concepts become approachable when presented clearly. Instead of dark sci-fi clutter, this study uses daylight photography and crisp bounding geometry.',
    highlights: [
      'Clean visual framing highlighting detected object categories clearly',
      'Human-centered presentation designed for non-technical audiences',
      'Focus on transparency and clarity in how visual AI interprets scenes',
    ],
    technologies: ['Artificial Intelligence', 'AI Tools', 'JavaScript', 'UI/UX Design'],
    image: '/src/assets/images/project_ai_vision_1798187311969.jpg',
    imageAlt: 'Minimalist studio display showing clean computer vision outlines over botanical forms and ceramics',
    liveDemoUrl: '',
    githubUrl: '',
    isConceptPlaceholder: true,
  },
];

/**
 * Notice: No fabricated proficiency percentages are assigned.
 * If you add a numeric `level` (0–100) here later, an animated indicator bar will appear automatically.
 */
export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'html',
    name: 'HTML',
    area: 'Web Foundations',
    description: 'Semantic page structure, accessible document outlines, and clean SEO-friendly markup.',
  },
  {
    id: 'css',
    name: 'CSS',
    area: 'Visual Styling',
    description: 'Modern layouts using Flexbox and Grid, subtle transitions, and cohesive design tokens.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    area: 'Interactivity',
    description: 'Building responsive interactions, form validation, and dynamic client-side experiences.',
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    area: 'Emerging Tech',
    description: 'Exploring foundational AI concepts, real-world applications, and responsible technology use.',
  },
  {
    id: 'ai-tools',
    name: 'AI Tools',
    area: 'Workflow & Discovery',
    description: 'Using modern AI tools thoughtfully for research, ideation, prototyping, and productivity.',
  },
  {
    id: 'responsive-design',
    name: 'Responsive Web Design',
    area: 'Multi-Device Craft',
    description: 'Designing interfaces that adapt gracefully across desktop, tablet, and mobile screens.',
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    area: 'User Experience',
    description: 'Focusing on visual hierarchy, balanced spacing, readable typography, and calm user journeys.',
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    area: 'Version Control',
    description: 'Tracking project history, organizing repositories, and sharing work openly with others.',
  },
  {
    id: 'research',
    name: 'Research and Critical Thinking',
    area: 'Analytical Discipline',
    description: 'Synthesizing sources, evaluating arguments rigorously, and solving problems methodically.',
  },
];

export const INITIAL_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'slot-certification',
    kind: 'Certification',
    title: 'Add Your Certification Here',
    organization: 'Issuing Institution or Platform',
    timeframe: 'Editable Entry',
    summary:
      'Replace this template entry with an authentic course certificate or credential in AI, web development, or legal studies.',
    isTemplate: true,
  },
  {
    id: 'slot-workshop',
    kind: 'Workshop',
    title: 'Add a Workshop or Seminar',
    organization: 'University or Organization',
    timeframe: 'Editable Entry',
    summary:
      'Document hands-on workshops, legal seminars, tech meetups, or design sessions you have participated in.',
    isTemplate: true,
  },
  {
    id: 'slot-achievement',
    kind: 'Achievement',
    title: 'Add an Achievement or Milestone',
    organization: 'Academic or Personal Recognition',
    timeframe: 'Editable Entry',
    summary:
      'Highlight a notable milestone—such as launching a live project, academic recognition, or community involvement.',
    isTemplate: true,
  },
  {
    id: 'slot-learning',
    kind: 'Learning Experience',
    title: 'Add a Key Learning Experience',
    organization: 'Self-Directed Study or Collaboration',
    timeframe: 'Editable Entry',
    summary:
      'Share an independent study, research paper, or collaborative learning journey that shaped your perspective.',
    isTemplate: true,
  },
];

export const ABOUT_INTERESTS = [
  'Artificial Intelligence',
  'Web Development',
  'Digital Innovation',
  'Law and Legal Studies',
  'Technology and Research',
];
