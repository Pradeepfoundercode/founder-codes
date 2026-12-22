import serviceHeroImg from '../assets/service/hero.png';
import hero_motion_v4 from '../assets/service/hero_motion_v4.svga';
import groceryImg from '../assets/service/grocery.png';
import logisticImg from '../assets/service/logistic.png';
import ottImg from '../assets/service/ott.png';

import phoneIcon from '../assets/phoneIcon.png';
import greenWorldIcon from '../assets/greenWorld.png';
import laptopIcon from '../assets/laptopIcon.png';
import greenAiIcon from '../assets/greenAiSolution.png';
import cloudIcon from '../assets/cloudIcon.png';
import greenUiUxIcon from '../assets/greenUIUX.png';

import ctaPeopleImg from '../assets/ctaPeople.png';
import cta_people_motion_v2 from '../assets/service/cta_people_motion_v2.svga';
import ctaRocketImg from '../assets/ctaRocket.png';

export const SERVICES_HERO = {
  titleLine1: 'Digital Solutions',
  titleHighlight: 'That Drive Growth',
  subtitle:
    'Mobile Apps, Web Platforms, CRM, ERP, AI & Cloud Solutions that help startups and enterprises scale faster.',
  primaryCta: 'Get Free Consultation',
  secondaryCta: 'View Portfolio',
  heroImage: hero_motion_v4,
};

export const SERVICES_GRID = [
  {
    id: 'mobile-app',
    title: 'Mobile App Development',
    iconImg: phoneIcon,
    accentBg: 'bg-blue-50',
    features: ['Android Apps', 'iOS Apps', 'Flutter Apps', 'React Native Apps'],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    iconImg: greenWorldIcon,
    accentBg: 'bg-emerald-50',
    features: [
      'Business Websites',
      'Web Applications',
      'Custom Portals',
      'E-Commerce',
    ],
  },
  {
    id: 'crm-erp',
    title: 'CRM & ERP Development',
    iconImg: laptopIcon,
    accentBg: 'bg-indigo-50',
    features: [
      'Custom CRM',
      'HRMS',
      'Inventory Management',
      'Billing Systems',
    ],
  },
  {
    id: 'ai-solutions',
    title: 'AI Solutions',
    iconImg: greenAiIcon,
    accentBg: 'bg-emerald-50',
    features: [
      'AI Chatbots',
      'Automation',
      'Recommendation Engines',
      'AI Integration',
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    iconImg: cloudIcon,
    accentBg: 'bg-sky-50',
    features: ['AWS', 'Azure', 'Docker', 'CI/CD'],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    iconImg: greenUiUxIcon,
    accentBg: 'bg-teal-50',
    features: [
      'Wireframes',
      'Prototypes',
      'Design Systems',
      'User Research',
    ],
  },
];

export const SERVICES_WHY_CHOOSE = [
  {
    id: 'team',
    title: 'Experienced Team',
    description: 'Skilled engineers & designers with 5+ years of experience.',
    icon: 'users',
  },
  {
    id: 'agile',
    title: 'Agile Development',
    description: 'Iterative sprints with transparent weekly delivery.',
    icon: 'zap',
  },
  {
    id: 'nda',
    title: 'NDA & Security',
    description: 'Strict NDA protection & enterprise-grade data security.',
    icon: 'shield',
  },
  {
    id: 'pm',
    title: 'Dedicated PM',
    description: 'Dedicated project manager for smooth communication.',
    icon: 'userCheck',
  },
  {
    id: 'support',
    title: 'Post-launch Support',
    description: '24/7 technical support & ongoing maintenance.',
    icon: 'headphones',
  },
  {
    id: 'ownership',
    title: 'Source Code Ownership',
    description: '100% ownership of source code & intellectual property.',
    icon: 'codeXml',
  },
];

export const SERVICES_PROCESS = [
  {
    step: '01',
    title: 'Discovery',
    description: 'Understanding your ideas, goals & requirements.',
    icon: 'search',
  },
  {
    step: '02',
    title: 'Planning',
    description: 'Analyzing and creating a clear project roadmap.',
    icon: 'briefcase',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Designing intuitive UI/UX for seamless user experience.',
    icon: 'pen',
  },
  {
    step: '04',
    title: 'Development',
    description: 'Building scalable, clean & tested software in sprints.',
    icon: 'code',
  },
  {
    step: '05',
    title: 'Testing',
    description: 'Rigorous QA testing for security, speed & reliability.',
    icon: 'check',
  },
  {
    step: '06',
    title: 'Launch',
    description: 'Smooth deployment, monitoring & ongoing support.',
    icon: 'rocket',
  },
];

export const FEATURED_CASE_STUDIES = [
  {
    id: 'grocery',
    title: 'Grocery Delivery Platform',
    tech: 'Flutter, Node.js, MongoDB',
    description:
      'A scalable grocery delivery platform with real-time order tracking & instant checkout.',
    image: groceryImg,
  },
  {
    id: 'logistics',
    title: 'Logistics Management System',
    tech: 'React, Node.js, MySQL',
    description:
      'End-to-end fleet, dispatch & warehouse management system for logistics teams.',
    image: logisticImg,
  },
  {
    id: 'ott',
    title: 'OTT Streaming Platform',
    tech: 'Flutter, AWS, Node.js',
    description:
      'A scalable OTT platform with live streaming, subscriptions & adaptive playback.',
    image: ottImg,
  },
];

export const SERVICES_FAQS = [
  {
    id: 'cost',
    question: 'How much does app development cost?',
    answer:
      'The cost depends on the complexity, features, and platform. A basic app starts around $5,000, while complex enterprise solutions can range from $20,000 to $100,000+. Contact us for a free estimate.',
  },
  {
    id: 'timeline',
    question: 'How long does a project take?',
    answer:
      'A typical mobile app project takes 2-4 months, while web platforms take 3-6 months. The timeline depends on project complexity and requirements.',
  },
  {
    id: 'source',
    question: 'Do you provide source code?',
    answer:
      'Absolutely! You get 100% source code ownership. Once the project is complete and final payment is made, the full source code is transferred to you.',
  },
  {
    id: 'nda',
    question: 'Do you sign NDA?',
    answer:
      'Yes, we sign NDA (Non-Disclosure Agreement) before starting any project to ensure full confidentiality of your ideas and business information.',
  },
  {
    id: 'support',
    question: 'Do you provide maintenance & support?',
    answer:
      'Yes, we provide 24/7 post-launch support and maintenance. We offer monthly and annual support packages to keep your application updated and running smoothly.',
  },
  {
    id: 'tech',
    question: 'Which technologies do you use?',
    answer:
      'We use modern technologies including Flutter, React Native, React, Next.js, Node.js, Laravel, Python, AWS, Docker, and more. We choose the best tech stack based on your project needs.',
  },
];

export const SERVICES_CTA = {
  leftImage: cta_people_motion_v2,
  rightImage: ctaRocketImg,
};
