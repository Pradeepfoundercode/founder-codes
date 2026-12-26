import { COMPANY_METRICS } from './homeData';
import aboutHeroImg from '../assets/aboutUs/hero.png';
import ctaRocketImg from '../assets/ctaRocket.png';
import natural_handshake from "../assets/aboutUs/natural_handshake.svga"
import business_conversation_optimized from "../assets/aboutUs/business_conversation_optimized.svga"

import smileIcon from '../assets/icons/smile.png';
import personOutlineIcon from '../assets/icons/personIcon.png';
import blueAwardIcon from '../assets/icons/blueAward.png';
import personSolidIcon from '../assets/icons/person.png';
import blueWorldIcon from '../assets/portfolio/blueWorld.png';

import targetIcon from '../assets/icons/targetIcon.png';
import eyeIcon from '../assets/icons/eyeIcon.png';
import diamondIcon from '../assets/icons/diamondIcon.png';
import greenPersonsIcon from '../assets/icons/greenPersonsIcon.png';
import secureIcon from '../assets/icons/secureIcon.png';

import sahilSir from '../assets/team/sahilSir.png';
import harshSir from '../assets/team/harshSir.png';
import ajaySir from '../assets/team/ajaySir.png';
import atulSir from '../assets/team/AtulSir.png';

import flutterLogo from '../assets/technology/flutterlogo.png';
import reactLogo from '../assets/technology/reactLogo.png';
import nodeLogo from '../assets/technology/nodeLogo.png';
import laravelLogo from '../assets/technology/laravelLogo.png';
import pythonLogo from '../assets/technology/PythonLogo.png';
import mongodbLogo from '../assets/technology/mongodbLogo.png';
import mysqlLogo from '../assets/technology/mysqlLogo.png';
import dockerLogo from '../assets/technology/dockerLogo.png';
import radisLogo from '../assets/technology/radisLogo.png';
import socketLogo from '../assets/technology/socketLogo.png';

export const ABOUT_HERO = {
  eyebrow: 'ABOUT FOUNDER CODE',
  titleLine1: 'We Build Digital Products',
  titleHighlight: 'That Create Impact',
  paragraphs: [
    'Founder Code is a leading IT solutions company delivering innovative and scalable digital solutions for startups, enterprises and businesses worldwide.',
    'We combine creativity, technology and strategy to help businesses grow faster and smarter.',
  ],
  primaryCta: 'Get Free Consultation',
  secondaryCta: 'View Our Work',
  officeImage: aboutHeroImg,
  badgeTitle: 'Top Rated IT Solutions',
  badgeSubtitle: 'Company',
};

export const ABOUT_CTA = {
  leftImage: natural_handshake,
  rightImage: ctaRocketImg,
};

export const ABOUT_STATS = [
  { id: 'projects', value: COMPANY_METRICS.projectsDelivered, label: 'Projects Delivered', iconImg: smileIcon },
  { id: 'clients', value: COMPANY_METRICS.happyClients, label: 'Happy Clients', iconImg: personOutlineIcon },
  { id: 'years', value: COMPANY_METRICS.yearsExperience, label: 'Years Experience', iconImg: blueAwardIcon },
  { id: 'team', value: COMPANY_METRICS.teamMembers, label: 'Team Members', iconImg: personSolidIcon },
  { id: 'countries', value: COMPANY_METRICS.countriesServed, label: 'Countries Served', iconImg: blueWorldIcon },
];

export const ABOUT_VALUES = [
  {
    id: 'mission',
    title: 'Our Mission',
    description:
      'To deliver innovative, reliable and cost-effective digital solutions that help businesses achieve their goals.',
    iconImg: targetIcon,
  },
  {
    id: 'vision',
    title: 'Our Vision',
    description:
      'To be a global leader in technology solutions and create long-term value for our clients.',
    iconImg: eyeIcon,
  },
  {
    id: 'commitment',
    title: 'Our Commitment',
    description:
      'We are committed to quality, transparency and long-term partnerships with our clients.',
    iconImg: diamondIcon,
  },
  {
    id: 'approach',
    title: 'Our Approach',
    description:
      'We follow agile methodology and customer-centric approach in everything we build.',
    iconImg: greenPersonsIcon,
  },
  {
    id: 'promise',
    title: 'Our Promise',
    description:
      'We promise on-time delivery, secure solutions and dedicated support at every step.',
    iconImg: secureIcon,
  },
];

export const JOURNEY_MILESTONES = [
  {
    year: '2022',
    description:
      'Founder Code was founded with a vision to help businesses with quality digital solutions.',
  },
  {
    year: '2023',
    description:
      'Expanded our team and delivered 50+ successful projects worldwide.',
  },
  {
    year: '2024',
    description:
      'Launched advanced service offerings in AI, Cloud and DevOps.',
  },
  {
    year: '2025',
    description:
      'Crossed 100+ projects and clients across multiple countries.',
  },
  {
    year: '2026 & Beyond',
    description:
      'Continuing to innovate and build products that create real impact.',
    highlight: true,
  },
];

export const ABOUT_TEAM = [
  {
    id: 't1',
    name: 'Sahil Jaiswal',
    role: 'Founder & CEO',
    avatar: sahilSir,
    linkedin: 'https://www.linkedin.com/in/sahil-jaiswal-29828a18a/',
    email: 'mailto:sahil@foundercodes.com',
  },
  {
    id: 't2',
    name: 'Harsh Singh',
    role: 'Co-Founder',
    avatar: harshSir,
    linkedin: 'https://www.linkedin.com/in/harsh-singh-aa1632232/',
    email: 'mailto:harsh@foundercodes.com',
  },
  {
    id: 't3',
    name: 'Ajay Kumar',
    role: 'Co-Founder',
    avatar: ajaySir,
    linkedin: 'https://www.linkedin.com/in/ajay-kumar-33ba30110/',
    email: 'mailto:ajay@foundercodes.com',
  },
  {
    id: 't4',
    name: 'Atul Sharma',
    role: 'Branch Manager Noida',
    avatar: atulSir,
    linkedin: 'https://www.linkedin.com/in/atul-sharma-257b96a7/',
    email: 'mailto:atul@foundercodes.com',
  },
];

export const ABOUT_WHY_CHOOSE = {
  points: [
    'Skilled & Experienced Team',
    'Agile Development Process',
    'NDA Protection & Data Security',
    'On-Time Delivery, Every Time',
    '100% Source Code Ownership',
    '24/7 Support & Maintenance',
  ],
  illustration: business_conversation_optimized,
};

export const ABOUT_PLATFORMS = [
  { id: 'flutter', name: 'Flutter', logo: flutterLogo },
  { id: 'react', name: 'React', logo: reactLogo },
  { id: 'nextjs', name: 'Next.js', short: 'N' },
  { id: 'nodejs', name: 'Node.js', logo: nodeLogo },
  { id: 'laravel', name: 'Laravel', logo: laravelLogo },
  { id: 'python', name: 'Python', logo: pythonLogo },
  { id: 'mongodb', name: 'MongoDB', logo: mongodbLogo },
  { id: 'mysql', name: 'MySQL', logo: mysqlLogo },
  { id: 'docker', name: 'Docker', logo: dockerLogo },
  { id: 'firebase', name: 'Firebase', short: 'FB' },
  { id: 'github', name: 'GitHub', short: 'GH' },
  { id: 'jenkins', name: 'Jenkins', short: 'JK' },
  { id: 'tensorflow', name: 'TensorFlow', short: 'TF' },
  { id: 'postgresql', name: 'PostgreSQL', short: 'PG' },
  { id: 'redis', name: 'Redis', logo: radisLogo },
{
  id: "socket-io",
  name: "Socket.IO",
  logo: socketLogo
},
];
