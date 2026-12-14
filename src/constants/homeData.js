import heroImage from '../assets/heroImage.png';
import whyChooseUsIllustration from '../assets/whyChooseUsIllustration.png';

import client1 from '../assets/client/client1.png';
import client2 from '../assets/client/client2.png';
import client3 from '../assets/client/client3.png';
import client4 from '../assets/client/client4.png';
import client5 from '../assets/client/client5.png';

import phoneIcon from '../assets/phoneIcon.png';
import laptopIcon from '../assets/laptopIcon.png';
import gridIcon from '../assets/gridIcon.png';
import aiIcon from '../assets/aiIcon.png';
import cloudIcon from '../assets/cloudIcon.png';
import uiUxIcon from '../assets/uiUxIcon.png';

import groceryPortfolio from '../assets/groceryPortfolio.png';
import taxiPortfolio from '../assets/taxibookingPortfolio.png';
import fantasyPortfolio from '../assets/fantasySportsPortfolio.png';
import ottPortfolio from '../assets/ottPortfolio.png';
import crmPortfolio from '../assets/crmPotfolio.png';

import flutterLogo from '../assets/technology/flutterlogo.png';
import reactLogo from '../assets/technology/reactLogo.png';
import nodeLogo from '../assets/technology/nodeLogo.png';
import laravelLogo from '../assets/technology/laravelLogo.png';
import pythonLogo from '../assets/technology/PythonLogo.png';
import awsLogo from '../assets/technology/awslogo.png';
import mongodbLogo from '../assets/technology/mongodbLogo.png';
import mysqlLogo from '../assets/technology/mysqlLogo.png';
import dockerLogo from '../assets/technology/dockerLogo.png';

import memory1 from '../assets/gallery/test1.jpeg';
import memory2 from '../assets/gallery/test2.jpeg';
import memory3 from '../assets/gallery/test3.jpeg';
import memory4 from '../assets/gallery/test4.jpeg';
import memory5 from '../assets/gallery/test5.jpg';

import sahilSir from '../assets/team/sahilSir.png';
import harshSir from '../assets/team/harshSir.png';
import ajaySir from '../assets/team/ajaySir.png';
import atulSir from '../assets/team/AtulSir.png';

export const HERO_DATA = {
  badge: 'Top Rated IT Solutions Company',
  titleLine1: 'Transforming Ideas',
  titleLine2: 'Into Scalable Digital',
  titleHighlight: 'Products',
  subtitle:
    'We build powerful Mobile Apps, Web Platforms, CRM, ERP & AI Solutions that help startups and enterprises grow faster.',
  primaryCta: 'Get Free Estimation',
  secondaryCta: 'View Our Portfolio (1)',
  trustedLabel: 'Trusted by 150+ Clients Worldwide',
  heroImage,
  clientAvatars: [client1, client2, client3, client4, client5],
};

export const STATS_DATA = [
  { id: 'projects', value: '500+', label: 'Projects Delivered', icon: 'briefcase' },
  { id: 'team', value: '50+', label: 'Team Members', icon: 'users' },
  { id: 'years', value: '5+', label: 'Years Excellence', icon: 'award' },
  { id: 'countries', value: '10+', label: 'Countries Served', icon: 'globe' },
];

export const SERVICES_DATA = [
  {
    id: 'mobile-app',
    title: 'Mobile App Development',
    description:
      'Native iOS, Android & cross-platform apps built for speed and scale.',
    iconImg: phoneIcon,
    accentBg: 'bg-blue-50',
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description:
      'Scalable websites, e-commerce platforms & enterprise web applications.',
    iconImg: laptopIcon,
    accentBg: 'bg-purple-50',
  },
  {
    id: 'crm-erp',
    title: 'CRM & ERP Development',
    description:
      'Custom CRM & ERP solutions tailored to your business workflows.',
    iconImg: gridIcon,
    accentBg: 'bg-emerald-50',
  },
  {
    id: 'ai-solutions',
    title: 'AI Solutions',
    description:
      'Intelligent automation, chatbots & predictive analytics solutions.',
    iconImg: aiIcon,
    accentBg: 'bg-indigo-50',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    description:
      'Cloud infrastructure, CI/CD pipelines & 24/7 server management.',
    iconImg: cloudIcon,
    accentBg: 'bg-sky-50',
  },
  {
    id: 'seo',
    title: 'SEO',
    description:
      'Data-driven SEO & digital marketing strategies to rank higher and grow traffic.',
    iconImg: uiUxIcon,
    accentBg: 'bg-amber-50',
  },
];

export const RECENT_PROJECTS = [
  {
    id: 'grocery-app',
    title: 'Grocery Delivery App',
    tech: 'Flutter • Node.js • MongoDB',
    image: groceryPortfolio,
  },
  {
    id: 'taxi-app',
    title: 'Taxi Booking App',
    tech: 'Flutter • Firebase • Maps',
    image: taxiPortfolio,
  },
  {
    id: 'fantasy-app',
    title: 'Fantasy Sports App',
    tech: 'React Native • Node.js',
    image: fantasyPortfolio,
  },
  {
    id: 'ott-platform',
    title: 'OTT Platform',
    tech: 'React • AWS • Node.js',
    image: ottPortfolio,
  },
  {
    id: 'crm-dashboard',
    title: 'CRM Dashboard',
    tech: 'React • Laravel • MySQL',
    image: crmPortfolio,
  },
];

export const TECH_STACK = [
  { id: 'flutter', name: 'Flutter', logo: flutterLogo },
  { id: 'react', name: 'React', logo: reactLogo },
  { id: 'nodejs', name: 'Node.js', logo: nodeLogo },
  { id: 'laravel', name: 'Laravel', logo: laravelLogo },
  { id: 'python', name: 'Python', logo: pythonLogo, sizeClass: 'h-6 sm:h-8' },
  { id: 'aws', name: 'AWS', logo: awsLogo, sizeClass: 'h-12 sm:h-14' },
  { id: 'mongodb', name: 'MongoDB', logo: mongodbLogo },
  { id: 'mysql', name: 'MySQL', logo: mysqlLogo },
  { id: 'docker', name: 'Docker', logo: dockerLogo },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    description: 'Understanding your business & project goals.',
    icon: 'search',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Crafting intuitive UI/UX wireframes & prototypes.',
    icon: 'pen',
  },
  {
    step: '03',
    title: 'Development',
    description: 'Agile sprints with clean, scalable architecture.',
    icon: 'code',
  },
  {
    step: '04',
    title: 'Launch',
    description: 'Rigorous QA testing, deployment & ongoing support.',
    icon: 'rocket',
  },
];

export const WHY_CHOOSE_DATA = {
  points: [
    'Dedicated & Experienced Team',
    'Agile Development Approach',
    '100% Transparency & On-Time Delivery',
    '24/7 Post-Launch Support',
  ],
  illustration: whyChooseUsIllustration,
};

export const INDUSTRIES_DATA = [
  { id: 'healthcare', name: 'Healthcare', icon: 'heart', bg: 'bg-sky-50', text: 'text-sky-600' },
  { id: 'ecommerce', name: 'E-Commerce', icon: 'cart', bg: 'bg-blue-50', text: 'text-blue-600' },
  { id: 'transportation', name: 'Transportation', icon: 'truck', bg: 'bg-purple-50', text: 'text-purple-600' },
  { id: 'fintech', name: 'Fintech', icon: 'wallet', bg: 'bg-cyan-50', text: 'text-cyan-600' },
  { id: 'education', name: 'Education', icon: 'book', bg: 'bg-indigo-50', text: 'text-indigo-600' },
  { id: 'realestate', name: 'Real Estate', icon: 'building', bg: 'bg-blue-50', text: 'text-blue-700' },
  { id: 'gaming', name: 'Gaming', icon: 'gamepad', bg: 'bg-fuchsia-50', text: 'text-fuchsia-600' },
  { id: 'logistics', name: 'Logistics', icon: 'package', bg: 'bg-teal-50', text: 'text-teal-600' },
];

export const TESTIMONIALS_DATA = [
  {
    id: 't1',
    name: 'Sachin Nigam',
    role: 'CEO, TechVentures',
    avatar: client1,
    quote:
      'Great work by Founder Code on successfully delivering our multi-vendor platform. Their attention to detail and timely support exceeded our expectations.',
  },
  {
    id: 't2',
    name: 'Snigdha Masih',
    role: 'Founder, EduSpark',
    avatar: client2,
    quote:
      'Founder Code was extremely responsive to our requirements and delivered a clean, fast mobile app. The team is highly skilled and cooperative.',
  },
  {
    id: 't3',
    name: 'Mohsin Syed',
    role: 'Director, RideNow',
    avatar: client3,
    quote:
      'Their team of developers is very passionate about delivering quality software. Our taxi booking platform has been running seamlessly since launch.',
  },
  {
    id: 't4',
    name: 'Ranga Naidu',
    role: 'MD, FinServe',
    avatar: client4,
    quote:
      'Founder Code helped us modernize our internal CRM and workflow tools. Highly recommend them for reliable, scalable software engineering.',
  },
];

export const GALLERY_IMAGES = [
  { id: 'g1', label: 'Team Celebration', src: memory1 },
  { id: 'g2', label: 'Office Collaboration', src: memory2 },
  { id: 'g3', label: 'Annual Meetup', src: memory3 },
  { id: 'g4', label: 'Hackathon Day', src: memory4 },
  { id: 'g5', label: 'Team Event', src: memory5 },
];

export const LEADERSHIP_TEAM = [
  {
    id: 'l1',
    name: 'Sahil Jaiswal',
    role: 'Founder & CEO',
    avatar: sahilSir,
    linkedin: '#',
    email: 'mailto:info@foundercodes.com',
  },
  {
    id: 'l2',
    name: 'Harsh Singh',
    role: 'Co-Founder & CTO',
    avatar: harshSir,
    linkedin: '#',
    email: 'mailto:info@foundercodes.com',
  },
  {
    id: 'l3',
    name: 'Ajay Kumar',
    role: 'Engineering Lead',
    avatar: ajaySir,
    linkedin: '#',
    email: 'mailto:info@foundercodes.com',
  },
  {
    id: 'l4',
    name: 'Atul Sharma',
    role: 'Product Manager',
    avatar: atulSir,
    linkedin: '#',
    email: 'mailto:info@foundercodes.com',
  },
];
