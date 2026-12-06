import type { ProcessStep, ServiceItem } from '../types/portfolio';

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'React & Motion',
    subtitle: 'Engineering',
    description:
      'I build responsive React & TypeScript interfaces powered by GSAP ScrollTrigger, Lenis smooth scroll, and interactive WebGL depth—delivering cinematic motion without sacrificing performance.',
    deliverables: ['React.js & TypeScript', 'GSAP + Lenis', 'Tailwind CSS', 'UI Optimization'],
    previewProjectId: 'the-clientra',
  },
  {
    number: '02',
    title: 'UI/UX',
    subtitle: 'Design & Figma',
    description:
      'I organize content hierarchy and user journeys in Figma first—creating interactive prototypes, visual systems, and sharp dark/light layouts before production code begins.',
    deliverables: ['Figma Prototyping', 'Art Direction', 'Landing Systems', 'Responsive Flows'],
    previewProjectId: 'figma-ui-systems',
  },
  {
    number: '03',
    title: 'Full-Stack',
    subtitle: 'SaaS Systems',
    description:
      'Connecting polished React frontends with Python/Django, Node.js, PHP, Clerk authentication, and SQL databases for ERPs, CRMs, and custom business platforms.',
    deliverables: ['Python / Django', 'REST APIs', 'Clerk & SQL', 'ERP / CRM UI'],
    previewProjectId: 'portify',
  },
  {
    number: '04',
    title: 'WordPress',
    subtitle: 'Custom Builds',
    description:
      'Tailored WordPress themes, Elementor customization, lead-capture forms, and production hosting built for agencies, consultancies, and fast-moving businesses.',
    deliverables: ['Custom Themes', 'Elementor', 'Forms & Feedback', 'Production Hosting'],
    previewProjectId: 'nariya-ca',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Brief',
    description: 'Clarify audience, business goals, and technical scope before touching pixels.',
  },
  {
    step: '02',
    title: 'Figma & Direction',
    description: 'Establish typography, grid discipline, color contrast, and interactive prototypes.',
  },
  {
    step: '03',
    title: 'Motion & Code',
    description: 'Engineer clean React, TypeScript, GSAP choreography, and backend integrations.',
  },
  {
    step: '04',
    title: 'Ship & Support',
    description: 'Test across viewports, deploy cleanly on Vercel or custom hosting, and iterate.',
  },
];
