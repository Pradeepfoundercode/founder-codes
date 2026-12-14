import portfolioHeroImg from '../assets/portfolio/portfolioHero.png';
import porfolioCtaImg from '../assets/portfolio/porfolioCta.png';
import bagStatIcon from '../assets/portfolio/bagIcon.png';
import personStatIcon from '../assets/portfolio/personIcon.png';
import blueWorldIcon from '../assets/portfolio/blueWorld.png';
import winnerBadgeIcon from '../assets/portfolio/winnerBadge.png';

import blackPenIcon from '../assets/portfolio/blackPen.png';
import blackBulbIcon from '../assets/portfolio/blackBulb.png';
import blackCartIcon from '../assets/portfolio/blackCart.png';
import blackHeartIcon from '../assets/portfolio/blackHeart.png';
import blackWalletIcon from '../assets/portfolio/blackWallet.png';
import blackTruckIcon from '../assets/portfolio/blackTruck.png';
import blackBookIcon from '../assets/portfolio/blackBook.png';
import blackHeartOutlineIcon from '../assets/portfolio/blackHeartOutline.png';
import blackThreeDotsIcon from '../assets/portfolio/blackThreeDots.png';

import fastoImg from '../assets/portfolio/Fasto.webp';
import dawaiImg from '../assets/portfolio/Dawai.webp';
import poojifyImg from '../assets/portfolio/Poojify.webp';
import groomieImg from '../assets/portfolio/Groomie.webp';
import roombookkaroImg from '../assets/portfolio/Roombookkaro.webp';
import ochImg from '../assets/portfolio/OCH.webp';
import cashOnGoldImg from '../assets/portfolio/CashOnGold.webp';
import dateYourLoveImg from '../assets/portfolio/DateYourLove.webp';
import sathpehereImg from '../assets/portfolio/Sathpehere.webp';
import portkaroImg from '../assets/portfolio/Portkaro.webp';
import namasteatsImg from '../assets/portfolio/Namasteats.webp';
import topperGyanImg from '../assets/portfolio/TooperGyan.webp';
import bharatImg from '../assets/portfolio/Bharat.webp';
import adlImg from '../assets/portfolio/ADL.webp';
import infiniteLovedImg from '../assets/portfolio/InfiniteLoved.webp';
import tenPgImg from '../assets/portfolio/TenPg.webp';
import connectskoolImg from '../assets/portfolio/Connectskool.webp';
import medihubImg from '../assets/portfolio/Medihub.webp';
import mistriImg from '../assets/portfolio/Mistri.webp';
import astroVaniImg from '../assets/portfolio/AstroVani.webp';
import kirayaImg from '../assets/portfolio/Kiraya.webp';
import shipzwoImg from '../assets/portfolio/Shipzwo.webp';

import client1 from '../assets/client/client1.png';
import client2 from '../assets/client/client2.png';
import client3 from '../assets/client/client3.png';

export const PORTFOLIO_HERO = {
  titleLine1: 'Our Work Speaks',
  titleHighlight: 'For Itself',
  subtitle:
    'Explore our commercial projects delivered for startups, SMEs and enterprises across different industries.',
  heroImage: portfolioHeroImg,
};

export const PORTFOLIO_STATS = [
  { id: 'p1', value: '150+', label: 'Projects Delivered', iconImg: bagStatIcon },
  { id: 'p2', value: '80+', label: 'Happy Clients', iconImg: personStatIcon },
  { id: 'p3', value: '10+', label: 'Countries Served', iconImg: blueWorldIcon },
  { id: 'p4', value: '5+', label: 'Years Excellence', iconImg: winnerBadgeIcon },
];

export const PORTFOLIO_CATEGORIES = [
  { id: 'All Projects', label: 'All Projects', iconImg: blackPenIcon },
  { id: 'AI Solutions', label: 'AI Solutions', iconImg: blackBulbIcon },
  { id: 'E-Commerce', label: 'E-Commerce', iconImg: blackCartIcon },
  { id: 'Healthcare', label: 'Healthcare', iconImg: blackHeartIcon },
  { id: 'Hospitality', label: 'Hospitality', iconImg: blackTruckIcon },
  { id: 'Finance', label: 'Finance', iconImg: blackWalletIcon },
  { id: 'Logistics', label: 'Logistics', iconImg: blackTruckIcon },
  { id: 'Education', label: 'Education', iconImg: blackBookIcon },
  {
    id: 'Dating & Matrimony',
    label: 'Dating & Matrimonial',
    iconImg: blackHeartOutlineIcon,
  },
  { id: 'Others', label: 'Others', iconImg: blackThreeDotsIcon },
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'fasto',
    title: 'Fasto',
    badge: 'Grocery',
    badgeColor: 'bg-amber-500 text-white',
    category: 'E-Commerce',
    image: fastoImg,
    description:
      'An on-demand hyperlocal delivery platform connecting users with local stores, live order tracking, and instant payments.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android', 'ios'],
  },
  {
    id: 'dawai',
    title: 'Dawai',
    badge: 'Medical',
    badgeColor: 'bg-rose-500 text-white',
    category: 'Healthcare',
    image: dawaiImg,
    description:
      'Online pharmacy & medicine delivery app with prescription uploads, smart reminders, and doorstep fulfillment.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
  {
    id: 'poojify',
    title: 'Poojify',
    badge: 'E-Commerce',
    badgeColor: 'bg-amber-500 text-white',
    category: 'E-Commerce',
    image: poojifyImg,
    description:
      'Spiritual e-commerce and puja booking platform with curated kits, pandit scheduling, and seamless checkout.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
  {
    id: 'grooomie',
    title: 'Grooomie',
    badge: 'Service Provider',
    badgeColor: 'bg-emerald-500 text-white',
    category: 'E-Commerce',
    image: groomieImg,
    description:
      'On-demand salon and grooming marketplace enabling instant slot booking, stylist ratings, and digital wallets.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android', 'ios'],
  },
  {
    id: 'roombookkaro',
    title: 'Roombookkaro',
    badge: 'Hospitality',
    badgeColor: 'bg-purple-500 text-white',
    category: 'Hospitality',
    image: roombookkaroImg,
    description:
      'Hotel and room reservation platform with real-time availability, dynamic pricing, and instant booking confirmation.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android', 'ios'],
  },
  {
    id: 'och',
    title: 'OCH',
    badge: 'Consulting',
    badgeColor: 'bg-sky-500 text-white',
    category: 'AI Solutions',
    image: ochImg,
    description:
      'Online consulting hub connecting businesses and individuals with verified experts through automated scheduling and video calls.',
    tags: ['Web', 'Support'],
    platforms: ['web'],
  },
  {
    id: 'cash-on-gold',
    title: 'Tirupati Cash on Gold',
    badge: 'Finance',
    badgeColor: 'bg-rose-600 text-white',
    category: 'Finance',
    image: cashOnGoldImg,
    description:
      'A gold loan and instant valuation platform built to simplify asset-backed lending with transparent digital workflows.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
  {
    id: 'date-your-love',
    title: 'Date Your Love',
    badge: 'Dating',
    badgeColor: 'bg-pink-500 text-white',
    category: 'Dating & Matrimony',
    image: dateYourLoveImg,
    description:
      'Modern dating platform with smart matchmaking, verified profiles, real-time chat, and interest-based discovery.',
    tags: ['Mobile', 'Support'],
    platforms: ['android', 'ios'],
  },
  {
    id: 'satphere',
    title: 'Satphere',
    badge: 'Matrimony',
    badgeColor: 'bg-red-500 text-white',
    category: 'Dating & Matrimony',
    image: sathpehereImg,
    description:
      'Trusted matrimonial matchmaking platform with family preferences, horoscope compatibility, and privacy controls.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
  {
    id: 'portkaro',
    title: 'Portkaro',
    badge: 'Logistics',
    badgeColor: 'bg-blue-600 text-white',
    category: 'Logistics',
    image: portkaroImg,
    description:
      'Logistics and parcel delivery platform connecting shippers and fleet partners with live GPS route tracking.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android', 'ios'],
  },
  {
    id: 'namaste',
    title: 'Namaste',
    badge: 'Food Delivery',
    badgeColor: 'bg-amber-600 text-white',
    category: 'E-Commerce',
    image: namasteatsImg,
    description:
      'Multi-restaurant food ordering and delivery app with live kitchen updates, rider tracking, and loyalty rewards.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android', 'ios'],
  },
  {
    id: 'topper',
    title: 'Topper',
    badge: 'Education',
    badgeColor: 'bg-indigo-600 text-white',
    category: 'Education',
    image: topperGyanImg,
    description:
      'Interactive ed-tech learning platform offering mock tests, video lectures, performance analytics, and study notes.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
  {
    id: 'bharat-swasthya',
    title: 'Bharat Swasthya',
    badge: 'Healthcare',
    badgeColor: 'bg-emerald-600 text-white',
    category: 'Healthcare',
    image: bharatImg,
    description:
      'Digital healthcare ecosystem for doctor teleconsultations, lab test bookings, and electronic health records.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
  {
    id: 'adl-voice-chat',
    title: 'ADL Voice Chat',
    badge: 'Social & Voice',
    badgeColor: 'bg-purple-600 text-white',
    category: 'Others',
    image: adlImg,
    description:
      'Real-time voice chat rooms and social audio platform with low-latency streaming, virtual gifting, and moderation.',
    tags: ['Mobile', 'Support'],
    platforms: ['android', 'ios'],
  },
  {
    id: 'infinity-loved',
    title: 'Infinity Loved',
    badge: 'Dating & Match',
    badgeColor: 'bg-rose-500 text-white',
    category: 'Dating & Matrimony',
    image: infiniteLovedImg,
    description:
      'Relationship-focused social and dating app designed for meaningful connections with AI-assisted compatibility.',
    tags: ['Mobile', 'Support'],
    platforms: ['android', 'ios'],
  },
  {
    id: 'ten-pg',
    title: 'Ten PG',
    badge: 'Hospitality',
    badgeColor: 'bg-blue-700 text-white',
    category: 'Hospitality',
    image: tenPgImg,
    description:
      'PG and hostel management platform helping tenants find verified stays and owners manage rent & occupancy.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
  {
    id: 'connectskool',
    title: 'Connectskool',
    badge: 'Education',
    badgeColor: 'bg-sky-600 text-white',
    category: 'Education',
    image: connectskoolImg,
    description:
      'School ERP & parent-teacher communication platform with attendance, fee management, and homework tracking.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
  {
    id: 'medihub',
    title: 'Medihub',
    badge: 'Healthcare',
    badgeColor: 'bg-rose-500 text-white',
    category: 'Healthcare',
    image: medihubImg,
    description:
      'Comprehensive healthcare app for booking clinic appointments, diagnostic labs, and digital prescriptions.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
  {
    id: 'mishtiry',
    title: 'Mishtiry',
    badge: 'Service Marketplace',
    badgeColor: 'bg-emerald-700 text-white',
    category: 'E-Commerce',
    image: mistriImg,
    description:
      'Home services and skilled technician booking platform connecting users with verified plumbers, electricians & carpenters.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
  {
    id: 'astrovaani',
    title: 'Astrovaani',
    badge: 'Consulting',
    badgeColor: 'bg-amber-500 text-white',
    category: 'AI Solutions',
    image: astroVaniImg,
    description:
      'Live astrology consultation platform offering chat, voice & video sessions with automated kundli matching.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android', 'ios'],
  },
  {
    id: 'kiwaya',
    title: 'Kiwaya',
    badge: 'Rental & Services',
    badgeColor: 'bg-teal-700 text-white',
    category: 'Others',
    image: kirayaImg,
    description:
      'Rental management and booking platform streamlining property listings, tenant onboarding, and automated billing.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
  {
    id: 'shipzivo',
    title: 'Shipzivo',
    badge: 'Logistics & B2B',
    badgeColor: 'bg-emerald-600 text-white',
    category: 'Logistics',
    image: shipzwoImg,
    description:
      'End-to-end B2B shipping and freight aggregator simplifying courier selection, label generation, and tracking.',
    tags: ['Web', 'Mobile', 'Support'],
    platforms: ['web', 'android'],
  },
];

export const PORTFOLIO_TESTIMONIALS = [
  {
    id: 'pt1',
    name: 'Snigdha Masih',
    role: 'Founder, EduSpark',
    avatar: client1,
    quote:
      'Founder Code delivered our platform with great precision and clean engineering. Their responsiveness and technical clarity stood out.',
  },
  {
    id: 'pt2',
    name: 'Mohsin Syed',
    role: 'Director, RideNow',
    avatar: client2,
    quote:
      'Their team of developers is passionate about building reliable products. Our platform has scaled smoothly since day one.',
  },
  {
    id: 'pt3',
    name: 'Ranga Naidu',
    role: 'MD, FinServe',
    avatar: client3,
    quote:
      'Working with Founder Code helped us launch faster with rock-solid backend architecture and intuitive UI.',
  },
];

export const PORTFOLIO_CTA = {
  leftImage: porfolioCtaImg,
};
