import { COMPANY_METRICS } from './homeData';
import careersHeroImg from '../assets/careers/hero.png';
import careersCtaImg from '../assets/careers/laptop_typing_hd.svga';

import life1Img from '../assets/gallery/test1.jpeg';
import life2Img from '../assets/gallery/test2.jpeg';
import life3Img from '../assets/gallery/test3.jpeg';
import life4Img from '../assets/gallery/test4.jpeg';
import blueRocketIcon from '../assets/icons/blueRocketIcon.png';
import greenWatchIcon from '../assets/icons/greenWatchIcon.png';
import blueHeartIcon from '../assets/icons/blueHeart.png';
import secureIcon from '../assets/icons/secureIcon.png';
import blueAwardIcon from '../assets/icons/blueAwardIcon.png';
import greenPersonsIcon from '../assets/icons/greenPersonsIcon.png';

export const CAREERS_HERO = {
  titleLine1: 'Build Your Career',
  titleHighlight1: 'With',
  titleHighlight2: 'Founder Code',
  subtitle:
    'Join a team of passionate innovators and problem solvers who are building digital products that create real impact for businesses worldwide.',
  primaryCta: 'View Open Positions',
  secondaryCta: 'Life at FounderCode',
  heroImage: careersHeroImg,
};

export const CAREERS_STATS = [
  {
    id: 'c1',
    value: COMPANY_METRICS.teamMembers,
    label: 'Team Members',
    icon: 'users',
    circleClass: 'bg-blue-50 text-blue-600',
  },
  {
    id: 'c2',
    value: '50+',
    label: 'Open Positions Filled',
    icon: 'building',
    circleClass: 'bg-amber-50 text-amber-600',
  },
  {
    id: 'c3',
    value: COMPANY_METRICS.yearsExperience,
    label: 'Years of Excellence',
    icon: 'clock',
    circleClass: 'bg-emerald-50 text-accent-green',
  },
  {
    id: 'c4',
    value: '100%',
    label: 'Learning Culture',
    icon: 'book',
    circleClass: 'bg-indigo-50 text-indigo-600',
  },
  {
    id: 'c5',
    value: '4.8/5',
    label: 'Employee Rating (Glassdoor)',
    icon: 'award',
    circleClass: 'bg-amber-50 text-amber-500',
  },
];

export const CAREERS_PERKS = [
  {
    id: 'perk1',
    title: 'Growth & Learning',
    description: 'Work on exciting projects and grow your skills continuously.',
    iconImg: blueRocketIcon,
    iconBg: 'bg-blue-50',
  },
  {
    id: 'perk2',
    title: 'Flexible Work',
    description:
      'Flexible timings and remote work options for better work-life balance.',
    iconImg: greenWatchIcon,
    iconBg: 'bg-emerald-50',
  },
  {
    id: 'perk3',
    title: 'Great Culture',
    description: 'Collaborative, inclusive and supportive environment.',
    iconImg: blueHeartIcon,
    iconBg: 'bg-sky-50',
  },
  {
    id: 'perk4',
    title: 'Health & Wellness',
    description: 'Comprehensive health insurance and wellness initiatives.',
    iconImg: secureIcon,
    iconBg: 'bg-blue-50',
  },
  {
    id: 'perk5',
    title: 'Performance Reward',
    description:
      'Recognize your performance with rewards, bonuses and incentives.',
    iconImg: blueAwardIcon,
    iconBg: 'bg-indigo-50',
  },
  {
    id: 'perk6',
    title: 'Fun & Engagement',
    description:
      'Team outings, celebrations and engaging activities throughout the year.',
    iconImg: greenPersonsIcon,
    iconBg: 'bg-emerald-50',
  },
];

export const JOB_DEPARTMENTS = [
  'All Departments',
  'Development',
  'Design',
  'Marketing',
  'Sales',
  'HR',
];

export const OPEN_POSITIONS = [
  {
    id: 'job-flutter',
    title: 'Flutter Developer',
    type: 'Full Time',
    department: 'Development',
    experience: '2-5 Years',
    location: 'Noida, India / Remote',
    description:
      'Build cross-platform mobile applications using Flutter and Dart.',
  },
  {
    id: 'job-react',
    title: 'React.js Developer',
    type: 'Full Time',
    department: 'Development',
    experience: '2-5 Years',
    location: 'Noida, India / Remote',
    description:
      'Build scalable web applications using React.js and modern technologies.',
  },
  {
    id: 'job-uiux',
    title: 'UI/UX Designer',
    type: 'Full Time',
    department: 'Design',
    experience: '1-3 Years',
    location: 'Noida, India / Remote',
    description:
      'Design beautiful and user-friendly interfaces for web and mobile apps.',
  },
  {
    id: 'job-node',
    title: 'Backend Developer (Node.js)',
    type: 'Full Time',
    department: 'Development',
    experience: '2-5 Years',
    location: 'Noida, India / Remote',
    description:
      'Develop robust backend services and APIs using Node.js and Express.',
  },
  {
    id: 'job-marketing',
    title: 'Digital Marketing Executive',
    type: 'Full Time',
    department: 'Marketing',
    experience: '1-3 Years',
    location: 'Noida, India / Hybrid',
    description: 'Plan and execute digital marketing campaigns and strategies.',
  },
  {
    id: 'job-bde',
    title: 'Business Development Executive (BDE)',
    type: 'Full Time',
    department: 'Sales',
    experience: '1-3 Years',
    location: 'Noida, India / Hybrid',
    description:
      'Identify new business opportunities and build strong client relationships to drive company growth.',
  },
  {
    id: 'job-hr',
    title: 'HR Intern',
    type: 'Internship',
    department: 'HR',
    experience: '0-1 Years',
    location: 'Noida, India',
    description:
      'Assist in recruitment, onboarding, and day-to-day HR operations as part of a hands-on learning experience.',
  },
];

export const CAREERS_LIFE_PHOTOS = [
  { id: 'cl1', src: life1Img, alt: 'FounderCode team collaborating' },
  { id: 'cl2', src: life2Img, alt: 'FounderCode office gathering' },
  { id: 'cl3', src: life3Img, alt: 'FounderCode workspace' },
  { id: 'cl4', src: life4Img, alt: 'FounderCode annual celebration' },
];

export const HIRING_PROCESS = [
  {
    step: '1',
    title: 'Apply Online',
    description: 'Submit your application through our career page.',
    icon: 'fileText',
  },
  {
    step: '2',
    title: 'Screening',
    description: 'Our team will review your application.',
    icon: 'search',
  },
  {
    step: '3',
    title: 'Technical Round',
    description: 'Showcase your skills in the technical interview.',
    icon: 'phone',
  },
  {
    step: '4',
    title: 'HR Round',
    description: "Let's get to know each other better.",
    icon: 'userCheck',
  },
  {
    step: '5',
    title: 'Offer & Onboarding',
    description: 'Welcome to the FounderCode family!',
    icon: 'gift',
  },
];

export const CAREERS_CTA = {
  title: "Don't See the Right Role?",
  subtitle:
    "We're always looking for talented people. Send us your resume, we'd love to hear from you!",
  ctaLabel: 'Send Your Resume',
  image: careersCtaImg,
};
