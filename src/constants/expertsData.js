import { COMPANY_METRICS } from './homeData';
import expertHeroImg from '../assets/expert/hero.png';
import client_trust_handshake from '../assets/expert/client_trust_handshake.svga';
import target_hit_v2 from '../assets/expert/target_hit_v2.svga';

import advSarveshImg from '../assets/expert/Adv.Suresh.png';
import advRajeevImg from '../assets/expert/Adv.Rajeev.png';
import csPradeepImg from '../assets/expert/pradeep.png';

import network1Img from '../assets/expert/network1.png';
import network2Img from '../assets/expert/network2.png';
import network3Img from '../assets/expert/network3.png';
import network4Img from '../assets/expert/network4.png';
import network5Img from '../assets/expert/network5.png';
import network6Img from '../assets/expert/network6.png';
import network7Img from '../assets/expert/network7.png';
import network8Img from '../assets/expert/network8.png';

import drAnujImg from '../assets/mentor/Dr_Anuj_Kumar_Sharma.png';
import mrMahipImg from '../assets/mentor/Mr_Mahip_Singh.png';
import missVandanaImg from '../assets/mentor/Miss_Vandana_Sharma.png';
import drSanjayImg from '../assets/mentor/Dr_Sanjay_Kumar.png';
import mrRiteshImg from '../assets/mentor/Mr_Ritesh_Saxena.png';
import drPraveenImg from '../assets/mentor/Dr_Praveen_Singh.png';

import aktuLogo from '../assets/mentor/aktu.png';
import innovationHubLogo from '../assets/mentor/innovationHub.png';
import kalamCenterLogo from '../assets/mentor/kalamCenter.png';
import nittibLogo from '../assets/mentor/nittib.png';
import upInvestLogo from '../assets/mentor/upInvest.png';
import aadhar from '../assets/mentor/aadhar.png';

export const EXPERTS_HERO = {
  eyebrow: 'OUR EXPERTS',
  titleLine1: 'Experienced Leaders,',
  titleHighlight: 'Trusted Advisors',
  titleLine3: '& Legal Experts',
  subtitle:
    'Our leadership, mentors, and legal advisors bring deep industry knowledge and experience to help us deliver world-class digital solutions.',
  primaryCta: 'Meet Our Team',
  secondaryCta: 'Book a Consultation',
  heroImage: expertHeroImg,
};

export const INDUSTRY_MENTORS = [
  {
    id: 'm1',
    name: 'Dr. Anuj Kumar Sharma',
    role: 'Asso. Dean Innovation AKTU',
    avatar: drAnujImg,
    orgs: [aktuLogo, innovationHubLogo, kalamCenterLogo],
  },
  {
    id: 'm2',
    name: 'Dr. Mahip Singh',
    role: 'CEO, Innovation Hub, UP',
    avatar: mrMahipImg,
    orgs: [aktuLogo, innovationHubLogo],
  },
  {
    id: 'm3',
    name: 'Miss. Vandana Sharma',
    role: 'CIO, Innovation Hub, UP',
    avatar: missVandanaImg,
    orgs: [aktuLogo, innovationHubLogo],
  },
  {
    id: 'm4',
    name: 'Dr. Sanjay Kumar',
    role: 'Head NIT TBI',
    avatar: drSanjayImg,
    orgs: [nittibLogo],
  },
  {
    id: 'm5',
    name: 'Mr. Ritesh Saxena',
    role: 'AGM Invest UP',
    avatar: mrRiteshImg,
    orgs: [upInvestLogo],
  },
  {
    id: 'm6',
    name: 'Dr. Praveen Singh',
    role: 'Core Mentor',
    avatar: drPraveenImg,
    orgs: [aadhar],
  },
];

export const LEGAL_EXPERTS = [
  {
    id: 'leg1',
    name: 'Adv. Sarvesh Kumar Gupta',
    role: 'Advocate Supreme Court Of India',
    avatar: advSarveshImg,
    badgeBg: 'bg-emerald-500',
    badgeIcon: 'scale',
    points: [
      'Supreme Court Litigation',
      'Constitutional Law',
      'Civil & Criminal Matters',
      'Writ Petitions & Appeals',
    ],
  },
  {
    id: 'leg2',
    name: 'Adv. Rajeev Nayan Singh',
    role: 'Senior Advocate High Court',
    avatar: advRajeevImg,
    badgeBg: 'bg-blue-600',
    badgeIcon: 'shield',
    points: [
      'High Court Litigation',
      'Civil & Criminal Cases',
      'Writ Petitions',
      'Appeals & Legal Representation',
    ],
  },
  {
    id: 'leg3',
    name: 'CS Pradeep Singh',
    role: 'Corporate Law Expert',
    avatar: csPradeepImg,
    badgeBg: 'bg-emerald-500',
    badgeIcon: 'fileText',
    points: [
      'Company Law & Compliance',
      'ROC Filings',
      'Corporate Governance',
      'Secretarial & Regulatory Compliance',
    ],
  },
];

export const EXPERTISE_NETWORK = [
  { id: 'n1', title: 'Startup Advisory', iconImg: network1Img },
  { id: 'n2', title: 'Legal Compliance', iconImg: network2Img },
  { id: 'n3', title: 'Data Protection', iconImg: network3Img },
  { id: 'n4', title: 'Product Strategy', iconImg: network4Img },
  { id: 'n5', title: 'Fund Raising', iconImg: network5Img },
  { id: 'n6', title: 'Global Standards', iconImg: network6Img },
  { id: 'n7', title: 'Technology Consulting', iconImg: network7Img },
  { id: 'n8', title: 'Business Growth', iconImg: network8Img },
];

export const EXPERTS_TRUST = {
  title: 'Why Clients Trust FounderCode',
  points: [
    'Experienced Leadership & Mentors',
    'Strong Legal & Compliance Support',
    'Transparent Communication',
    'Dedicated Expert Guidance',
    '100% Confidentiality & NDA',
    'Result-Oriented Approach',
  ],
  illustration: client_trust_handshake,
  stats: [
    {
      id: 's1',
      value: COMPANY_METRICS.projectsDelivered,
      label: 'Projects Delivered',
      icon: 'award',
      circleClass: 'bg-blue-100 text-blue-600',
    },
    {
      id: 's2',
      value: COMPANY_METRICS.happyClients,
      label: 'Happy Clients',
      icon: 'users',
      circleClass: 'bg-green-100 text-accent-green',
    },
    {
      id: 's3',
      value: COMPANY_METRICS.yearsExperience,
      label: 'Years of Excellence',
      icon: 'clock',
      circleClass: 'bg-green-100 text-accent-green',
    },
    {
      id: 's4',
      value: COMPANY_METRICS.clientSatisfaction,
      label: 'Client Satisfaction',
      icon: 'thumbsUp',
      circleClass: 'bg-blue-100 text-blue-600',
    },
  ],
};

export const EXPERTS_CTA = {
  title: 'Looking for Expert Guidance?',
  subtitle:
    "Let's discuss your ideas with our leadership, mentors, and legal experts.",
  ctaLabel: 'Book Free Consultation',
  phone: '+91-7705015444',
  targetImage: target_hit_v2,
};
