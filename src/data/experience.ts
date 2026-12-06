import type {
  CollaborationTrack,
  EducationItem,
  ExperienceItem,
} from '../types/portfolio';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'prism',
    role: 'Frontend Developer',
    company: 'Prism Technical Services',
    location: 'Jamnagar, India',
    period: '12/2025 – Present',
    type: 'Active Role',
    current: true,
    highlights: [
      'Developing clean, reusable front-end components using React.js.',
      'Integrating REST APIs and supporting reliable backend communication.',
      'Debugging, testing, and optimizing UI performance across ongoing projects.',
      'Collaborating closely with engineering teams on active client deliverables.',
    ],
    stack: ['React.js', 'REST APIs', 'JavaScript', 'UI Optimization'],
  },
  {
    id: 'aptrix',
    role: 'Web Developer',
    company: 'Aptrix Interactive',
    location: 'Jamnagar, India',
    period: '12/2022 – 05/2024',
    type: 'IT Services & Consultancy',
    current: false,
    highlights: [
      'Built responsive web applications using HTML, CSS, and Tailwind CSS.',
      'Designed and customized WordPress platforms using Elementor and tailored plugins.',
      'Contributed to real-world stock management systems built with PHP and ReactJS.',
      'Collaborated with version control workflows on GitHub.',
    ],
    stack: ['ReactJS', 'Tailwind CSS', 'PHP', 'WordPress', 'GitHub'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'JVIMS – KBS MCA College, Jamnagar',
    period: '2024 – 2026',
    score: '8.20 CGPA',
    focus: 'Advanced Computer Applications & Full-Stack Software Engineering',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'H.J. Doshi Info-Tech Institute, Saurashtra University',
    period: '2022 – 2024',
    score: '7.08 CGPA',
    focus: 'Computer Applications & Programming Foundations',
  },
  {
    degree: '12th GSEB (Commerce)',
    institution: 'Shri L.G. Haria School, Jamnagar',
    period: '05/2021',
    focus: 'Higher Secondary Commerce',
  },
  {
    degree: '10th GSEB',
    institution: "St. Xavier's High School, Jamnagar",
    period: '03/2019',
    focus: 'Secondary Education',
  },
];

export const TECH_STACK: string[] = [
  'React.js',
  'TypeScript',
  'GSAP',
  'Lenis',
  'Three.js',
  'Tailwind CSS',
  'Python',
  'Django',
  'Node.js',
  'PHP',
  'SQL',
  'WordPress',
  'Figma',
  'UI/UX Design',
];

export const LANGUAGES: { name: string; level: string }[] = [
  { name: 'English', level: 'Professional Working' },
  { name: 'Hindi', level: 'Professional Working' },
  { name: 'Gujarati', level: 'Native / Bilingual' },
];

export const COLLABORATION_TRACKS: CollaborationTrack[] = [
  {
    id: 'freelance',
    number: '01',
    title: 'Freelance',
    italicTitle: 'projects.',
    badge: 'End-to-End Delivery',
    description:
      'Custom React web apps, motion portfolios, SaaS interfaces, and responsive WordPress platforms built from Figma wireframe to live launch.',
    idealFor: [
      'Animated agency & personal websites',
      'React + TypeScript SaaS frontends',
      'Custom WordPress & consultancy sites',
    ],
    inquiryPreset: 'Freelance Project',
    ctaLabel: 'Start a freelance project',
  },
  {
    id: 'startup',
    number: '02',
    title: 'Joining',
    italicTitle: 'startups.',
    badge: 'Frontend / Full-Stack',
    description:
      'Ready to join fast-moving startup teams as a React & UI/UX Engineer who sweats visual polish, clean architecture, and rapid product shipping.',
    idealFor: [
      'Frontend / React + TypeScript roles',
      'Design-to-code product engineering',
      'Remote or hybrid product squads',
    ],
    inquiryPreset: 'Startup Role / Team',
    ctaLabel: 'Talk about a startup role',
  },
  {
    id: 'collab',
    number: '03',
    title: 'Project',
    italicTitle: 'collabs.',
    badge: 'Co-Building & Partnerships',
    description:
      'Looking to team up with founders, designers, and backend engineers on ambitious SaaS products, creative showcases, and collaborative builds.',
    idealFor: [
      'Designer + Developer partnerships',
      'Full-stack SaaS & AI web builds',
      'Creative interactive experiments',
    ],
    inquiryPreset: 'Project Collaboration',
    ctaLabel: 'Collaborate on a project',
  },
];
