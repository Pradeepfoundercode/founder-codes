import heroImage from '../assets/heroImage.png';
import whyChooseUsIllustration from '../assets/whyChooseUsIllustration.png';
import teamworkAnimation from '../assets/teamwork_animated.svga';

import client1 from '../assets/client/client1.png';
import client2 from '../assets/client/client2.png';
import client3 from '../assets/client/client3.png';
import client4 from '../assets/client/client4.png';
import client5 from '../assets/client/client5.png';
import client6 from '../assets/client/client6.png';

import phoneIcon from '../assets/phoneIcon.png';
import laptopIcon from '../assets/laptopIcon.png';
import gridIcon from '../assets/gridIcon.png';
import aiIcon from '../assets/aiIcon.png';
import cloudIcon from '../assets/cloudIcon.png';
import uiUxIcon from '../assets/uiUxIcon.png';
import healthcareIcon from '../assets/healthcareIcon.png';
import ecommerceIcon from '../assets/ecommerceIcon.png';
import transportIcon from '../assets/transportIcon.png';
import financeIcon from '../assets/financeIcon.png';
import educationIcon from '../assets/educationIcon.png';
import buildingIcon from '../assets/buildingIcon.png';
import gameIcon from '../assets/gameIcon.png';
import logisticIcon from '../assets/logisticicon.png';

import groceryPortfolio from '../assets/groceryPortfolio.webp';
import taxiPortfolio from '../assets/taxibookingPortfolio.webp';
import fantasyPortfolio from '../assets/fantasySportsPortfolio.webp';
import ottPortfolio from '../assets/ottPortfolio.webp';
import crmPortfolio from '../assets/crmPotfolio.webp';
import logisticsPortfolio from '../assets/logisticsPortfolio.webp';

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
  secondaryCta: 'View Our Portfolio',
  trustedLabel: 'Trusted by 150+ Clients Worldwide',
  heroImage,
  clientAvatars: [client1, client2, client3, client4, client5],
};

export const STATS_DATA = [
  { id: 'projects', value: '500+', label: 'Projects Delivered', icon: 'briefcase' },
  { id: 'team', value: '50+', label: 'Team Members', icon: 'users' },
  { id: 'years', value: '5+', label: 'Years Experience', icon: 'trophy' },
  { id: 'countries', value: '10+', label: 'Countries Served', icon: 'globe' },
];

export const SERVICES_DATA = [
  {
    id: 'mobile-app',
    title: 'Mobile App Development',
    description:
      'Native & Cross-Platform Android & iOS Apps built with Flutter & native technologies.',
    iconImg: phoneIcon,
   accentBg: 'bg-[#dbeafe]',
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description:
      'Scalable websites & modern web applications using latest frameworks and technologies.',
    iconImg: laptopIcon,
    accentBg: 'bg-[#f3e8ff]',
  },
  {
    id: 'crm-erp',
    title: 'CRM & ERP Development',
    description:
      'Custom CRM and ERP solutions to automate your business processes.',
    iconImg: gridIcon,
    accentBg: 'bg-[#ccfbf1]',
  },
  {
    id: 'ai-solutions',
    title: 'AI Solutions',
    description:
      'AI powered solutions for automation, chatbots, prediction and smart business decisions.',
    iconImg: aiIcon,
    accentBg: 'bg-[#e0e7ff]',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    description:
      'Cloud infrastructure, DevOps, CI/CD and server management services.',
    iconImg: cloudIcon,
    accentBg: 'bg-[#dbeafe]',
  },
  {
    id: 'seo',
    title: 'SEO',
    description:
      'Boost your online visibility with SEO strategies that improve search rankings, drive organic traffic, and grow your business.',
    iconImg: uiUxIcon,
    accentBg: 'bg-[#ffedd5]',
  },
];

export const RECENT_PROJECTS = [
  {
    id: 'grocery-app',
    title: 'Grocery Delivery App',
    tech: 'Flutter, Node.js, MongoDB',
    image: groceryPortfolio,
  },
  {
    id: 'taxi-app',
    title: 'Taxi Booking App',
    tech: 'Flutter, Firebase, Maps',
    image: taxiPortfolio,
  },
  {
    id: 'fantasy-app',
    title: 'Fantasy Sports App',
    tech: 'React Native, Node.js',
    image: fantasyPortfolio,
  },
  {
    id: 'ott-platform',
    title: 'OTT Platform',
    tech: 'React, AWS, Node.js',
    image: ottPortfolio,
  },
  {
    id: 'crm-dashboard',
    title: 'CRM Dashboard',
    tech: 'React, Laravel, MySQL',
    image: crmPortfolio,
  },
  {
    id: 'logisticsPortfolio',
    title: 'Logistics Platform',
    tech: 'React, Node.js, MongoDB',
    image: logisticsPortfolio,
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
    description: 'Understanding your business & requirements.',
    icon: 'search',
  },
  {
    step: '02',
    title: 'Planning',
    description: 'Analyzing & defining the project roadmap.',
    icon: 'target',
  },
  {
    step: '03',
    title: 'UI/UX Design',
    description: 'Designing intuitive user experiences.',
    icon: 'penTool',
  },
  {
    step: '04',
    title: 'Development',
    description: 'Building scalable and robust solutions.',
    icon: 'codeXml',
  },
  {
    step: '05',
    title: 'Testing',
    description: 'Rigorous testing for quality & performance.',
    icon: 'circleCheck',
  },
  {
    step: '06',
    title: 'Launch & Support',
    description: 'Launching the product and providing support.',
    icon: 'rocket',
  },
];

export const WHY_CHOOSE_DATA = {
  points: [
    'Dedicated & Experienced Team',
    'Agile Development Approach',
    'NDA Protection & Data Security',
    'On-Time Delivery, Every Time',
    'Source Code Ownership',
    '24/7 Support & Maintenance',
  ],
  illustration: teamworkAnimation,
};

export const INDUSTRIES_DATA = [
  { id: 'healthcare', name: 'Healthcare', iconImg: healthcareIcon, bg: 'bg-sky-50', text: 'text-sky-600' },
  { id: 'ecommerce', name: 'E-Commerce', iconImg: ecommerceIcon, bg: 'bg-blue-50', text: 'text-blue-600' },
  { id: 'transportation', name: 'Transportation', iconImg: transportIcon, bg: 'bg-purple-50', text: 'text-purple-600' },
  { id: 'fintech', name: 'Fintech', iconImg: financeIcon, bg: 'bg-cyan-50', text: 'text-cyan-600' },
  { id: 'education', name: 'Education', iconImg: educationIcon, bg: 'bg-indigo-50', text: 'text-indigo-600' },
  { id: 'realestate', name: 'Real Estate', iconImg: buildingIcon, bg: 'bg-blue-50', text: 'text-blue-700' },
  { id: 'gaming', name: 'Gaming', iconImg: gameIcon, bg: 'bg-fuchsia-50', text: 'text-fuchsia-600' },
  { id: 'logistics', name: 'Logistics', iconImg: logisticIcon, bg: 'bg-teal-50', text: 'text-teal-600' },
];

export const TESTIMONIALS_DATA = [
  {
    id: 't1',
    name: 'Sachin Hegdekudgi',
    role: 'Founder & CEO, Rootsgood',
    avatar: client6,
    quote:
      'Great work by Founder Code in successfully delivering the RootsGoods MVP3 project on time with exceptional efficiency and professionalism.',
    fullQuote:
      'Great work by Founder Code in successfully delivering the RootsGoods MVP3 project on time with exceptional efficiency and professionalism. The team maintained clear communication throughout every sprint and delivered a reliable, scalable product that exceeded our expectations.',
  },
  {
    id: 't2',
    name: 'Snigdha Ritesh',
    role: 'Founder, Pink sakti',
    avatar: client1,
    quote:
      "Founder Code Technology proved to be an exceptional technology partner in developing our women's safety application. ",
    fullQuote:
      "Founder Code Technology proved to be an exceptional technology partner in developing our women's safety application. Their team went beyond technical execution, taking the time to understand our mission and vision. With dedication, professionalism, and commitment, they delivered a meaningful solution that promotes safety, confidence, and empowerment for women. We truly appreciate their support, collaboration, and effort in bringing this important initiative to life and creating a positive social impact.",
  },
  {
    id: 't3',
    name: 'Alauddin Syed',
    role: 'Founder & CEO, Bharat svasthya',
    avatar: client2,
    quote:
      'Founder Code Technology played a key role in transforming our healthcare vision into reality. Their team demonstrated professionalism, technical expertise.',
    fullQuote:
      'Founder Code Technology played a key role in transforming our healthcare vision into reality. Their team demonstrated professionalism, technical expertise, and strong ownership from architecture planning through deployment, helping us launch a dependable platform for patients and providers.',
  },
  {
    id: 't4',
    name: 'Ganga Gupta',
    role: 'Founder & CEO, Finance Cart',
    avatar: client5,
    quote:
      "Founder Code Technology was instrumental in developing Finance Cart's website, CRM, and loan mobile application. Their team demonstrated strong technical.",
    fullQuote:
      "Founder Code Technology was instrumental in developing Finance Cart's website, CRM, and loan mobile application. Their team demonstrated strong technical depth, timely delivery, and responsive support that helped streamline our entire digital lending workflow.",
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
    linkedin: 'https://www.linkedin.com/in/sahil-jaiswal-29828a18a/',
    email: 'mailto:info@foundercodes.com',
  },
  {
    id: 'l2',
    name: 'Harsh Singh',
    role: 'Co-Founder',
    avatar: harshSir,
    linkedin: 'https://www.linkedin.com/in/harsh-singh-aa1632232/',
    email: 'mailto:info@foundercodes.com',
  },
  {
    id: 'l3',
    name: 'Ajay Kumar',
    role: 'Co-Founder',
    avatar: ajaySir,
    linkedin: 'https://www.linkedin.com/in/ajay-kumar-33ba30110/',
    email: 'mailto:info@foundercodes.com',
  },
  {
    id: 'l4',
    name: 'Atul Sharma',
    role: 'Branch Manager Noida',
    avatar: atulSir,
    linkedin: 'https://www.linkedin.com/in/atul-sharma-257b96a7/',
    email: 'mailto:info@foundercodes.com',
  },
];
