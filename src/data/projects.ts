import type { ProjectItem } from '../types/portfolio';

/**
 * Add a new project anytime by appending one object to this array.
 * Drop screenshots/videos in `public/projects/` and set `mediaImage: '/projects/your-shot.png'`.
 * Without `mediaImage`, an interactive vector UI preview renders automatically.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'the-clientra',
    indexLabel: '01',
    title: 'The Clientra',
    subtitle: 'Universal ERP & CRM Platform',
    year: '2025',
    category: 'React & Full-Stack',
    role: 'UI Architecture & Frontend Engineering',
    summary:
      'A unified enterprise resource planning and customer relationship workspace engineered to eliminate fragmented business dashboards by bringing pipelines, operations, and client telemetry into one fast React interface.',
    challenge:
      'Growing SMB teams struggle with juggling separate CRM spreadsheets, invoicing tools, and task trackers—resulting in slow onboarding and scattered client context.',
    solution:
      'Designed a cohesive, modular React interface backed by Python and Django APIs, featuring streamlined navigation, crisp data hierarchies, and role-ready operational views.',
    highlights: [
      'Engineered reusable React dashboard views & responsive data workflows',
      'Integrated seamlessly with Python & Django backend endpoints',
      'Crafted an intuitive UI system balancing dense business metrics with visual clarity',
    ],
    stack: ['React', 'Python', 'Django', 'REST API', 'UI/UX'],
    liveUrl: 'https://the-clientra.vercel.app/',
    mockupStyle: 'erp',
    accentColor: '#3b82f6',
    secondaryColor: '#22d3ee',
    featured: true,
  },
  {
    id: 'portify',
    indexLabel: '02',
    title: 'Portify',
    subtitle: 'No-Code Customizable Portfolio Builder',
    year: '2025',
    category: 'React & Full-Stack',
    role: 'Full-Stack Creator & Theme System',
    summary:
      'An interactive web platform empowering developers and creatives to generate, personalize, and publish their own developer portfolios with live inbuilt color theme switching and secure user authentication.',
    challenge:
      'Developers and designers often spend weeks wiring auth, database storage, and styling tokens just to launch a clean personal site.',
    solution:
      'Built a dynamic builder in React and Tailwind CSS powered by Clerk authentication and SQL persistence, letting users customize live color palettes and portfolio sections effortlessly.',
    highlights: [
      'Live inbuilt color theme engine with instant visual preview',
      'Secure user onboarding & session handling powered by Clerk Auth',
      'Structured SQL data modeling paired with responsive Tailwind UI blocks',
    ],
    stack: ['React', 'Clerk', 'Tailwind CSS', 'JavaScript', 'SQL'],
    mockupStyle: 'builder',
    accentColor: '#8b5cf6',
    secondaryColor: '#ec4899',
    featured: true,
  },
  {
    id: 'nariya-ca',
    indexLabel: '03',
    title: 'Nariya & Associates',
    subtitle: 'Chartered Accountancy Consultancy Web',
    year: '2024',
    category: 'WordPress',
    role: 'Web Design, WordPress Build & Deployment',
    summary:
      'A modern, authoritative digital presence for a Chartered Accountancy consultancy—designed to build immediate client trust, organize complex advisory services clearly, and convert inbound leads across devices.',
    challenge:
      'Traditional finance and CA firms often rely on outdated, text-heavy sites that feel intimidating and perform poorly on mobile phones.',
    solution:
      'Crafted and deployed a clean, responsive WordPress experience tailored around service clarity, structured tax/compliance sections, and fast consultation touchpoints.',
    highlights: [
      'Fully responsive production site live at nariya.in',
      'Clean service taxonomy tailored for advisory, tax, and business compliance clients',
      'Optimized mobile reading experience and direct inquiry funnels',
    ],
    stack: ['WordPress', 'Responsive UI', 'Custom Styling', 'Production Hosting'],
    liveUrl: 'https://nariya.in',
    mockupStyle: 'corporate',
    accentColor: '#10b981',
    secondaryColor: '#38bdf8',
    featured: true,
  },
  {
    id: 'tech-world-creator',
    indexLabel: '04',
    title: 'TWC — Tech World Creator',
    subtitle: 'IT Services & App Agency Platform',
    year: '2024',
    category: 'WordPress',
    role: 'Custom Theme Developer & UX Builder',
    summary:
      'An agency website crafted for a mobile and web app development studio, showcasing technical capabilities, custom WordPress theming, and frictionless client feedback & inquiry workflows.',
    challenge:
      'Software agencies need to demonstrate visual credibility immediately while keeping content easily maintainable by non-technical team members.',
    solution:
      'Developed a custom WordPress theme from the ground up with integrated inquiry forms, structured feedback collection, and responsive service showcases.',
    highlights: [
      'Custom WordPress theme tailored specifically for IT & mobile app positioning',
      'Integrated client inquiry forms and structured feedback modules',
      'Deployed live with fast asset loading and mobile-first grids',
    ],
    stack: ['WordPress', 'Custom Theme', 'Forms & Feedback', 'Responsive CSS'],
    liveUrl: 'https://techworldcreator.netlify.app/',
    mockupStyle: 'agency',
    accentColor: '#f59e0b',
    secondaryColor: '#ef4444',
    featured: false,
  },
  {
    id: 'visionary-hubs',
    indexLabel: '05',
    title: 'Visionary Hubs',
    subtitle: 'Global Engineering Collective Web',
    year: '2024',
    category: 'React & Full-Stack',
    role: 'Frontend & Interactive Layout',
    summary:
      'A crisp, conversion-focused web showcase built for a technical talent collective helping startups assemble and scale dedicated engineering teams.',
    challenge:
      'Communicating technical capability, team trust, and clear engagement steps to startup founders within the first five seconds of page load.',
    solution:
      'Engineered an editorial landing experience combining bold hierarchy, team capability breakdowns, and clear project-initiation CTAs.',
    highlights: [
      'High-clarity startup value proposition and team capability storytelling',
      'Responsive grid architecture tuned for desktop and mobile decision-makers',
      'Fast static deployment with clean semantic HTML5/CSS3/JS foundations',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'UI Engineering'],
    liveUrl: 'https://visionaryhubs.netlify.app/',
    mockupStyle: 'collective',
    accentColor: '#06b6d4',
    secondaryColor: '#6366f1',
    featured: false,
  },
  {
    id: 'figma-ui-systems',
    indexLabel: '06',
    title: 'VR Zone & E-Commerce UI',
    subtitle: 'Figma Interactive Prototypes & Design Systems',
    year: '2024',
    category: 'UI/UX Design',
    role: 'UI/UX Designer & Visual Art Direction',
    summary:
      'Two contrasting interactive Figma web concepts showcasing range across industries: an atmospheric dark-mode gaming showcase for VR Zone and a modern, conversion-focused E-Commerce storefront experience.',
    challenge:
      'Balancing two completely different user mindsets—high-energy immersive spatial entertainment versus clean, frictionless online shopping—while keeping both prototypes 100% build-ready.',
    solution:
      'Crafted component-driven Figma frames with clear typography pairing, disciplined spatial grids, product storytelling blocks, and clickable interactive prototype flows.',
    highlights: [
      'VR Zone Landing Page: kinetic dark aesthetic, spatial hierarchy & futuristic highlights',
      'E-Commerce Web Design: clean product merchandising, visual balance & intuitive storefront flow',
      'Interactive Figma prototypes ready for 1:1 React & Tailwind implementation',
    ],
    stack: ['Figma', 'UI/UX Design', 'Art Direction', 'Prototyping'],
    liveUrl: 'https://www.figma.com/proto/fu7cszSdltMekumEiLAjG9/VR-ZONE?node-id=1-2',
    liveLabel: 'Open Figma Prototype',
    figmaEmbedUrl:
      'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2Ffu7cszSdltMekumEiLAjG9%2FVR-ZONE%3Fnode-id%3D1-2%26scaling%3Dscale-down-width%26content-scaling%3Dfixed',
    figmaPrototypes: [
      {
        id: 'vr-zone',
        label: 'VR Zone UI',
        url: 'https://www.figma.com/proto/fu7cszSdltMekumEiLAjG9/VR-ZONE?node-id=1-2',
        embedUrl:
          'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2Ffu7cszSdltMekumEiLAjG9%2FVR-ZONE%3Fnode-id%3D1-2%26scaling%3Dscale-down-width%26content-scaling%3Dfixed',
      },
      {
        id: 'ecommerce-web',
        label: 'E-Commerce Web',
        url: 'https://www.figma.com/proto/5qVn9Ad69ffd6MCHefrbvk/Untitled?node-id=1-18',
        embedUrl:
          'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F5qVn9Ad69ffd6MCHefrbvk%2FUntitled%3Fnode-id%3D1-18%26scaling%3Dscale-down-width%26content-scaling%3Dfixed',
      },
    ],
    mockupStyle: 'figma',
    accentColor: '#ec4899',
    secondaryColor: '#8b5cf6',
    featured: false,
  },
];
