import { COMPANY_METRICS } from './homeData';
import portfolio_hero_v3 from '../assets/portfolio/portfolio_hero_v3.svga';
import portfolio_cta_approved from '../assets/portfolio/portfolio_cta_approved.svga';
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
import hospitalityIcon from '../assets/portfolio/hospitality-icon.webp';
import blackBookIcon from '../assets/portfolio/blackBook.png';
import blackHeartOutlineIcon from '../assets/portfolio/blackHeartOutline.png';
import blackThreeDotsIcon from '../assets/portfolio/blackThreeDots.png';

import client1 from '../assets/client/client1.png';
import client2 from '../assets/client/client2.png';
import client3 from '../assets/client/client3.png';

export const PORTFOLIO_HERO = {
  titleLine1: 'Our Work Speaks',
  titleHighlight: 'For Itself',
  subtitle:
    'Explore our commercial projects delivered for startups, SMEs and enterprises across different industries.',
  heroImage: portfolio_hero_v3,
};

export const PORTFOLIO_STATS = [
  { id: 'p1', value: COMPANY_METRICS.projectsDelivered, label: 'Projects Delivered', iconImg: bagStatIcon },
  { id: 'p2', value: COMPANY_METRICS.happyClients, label: 'Happy Clients', iconImg: personStatIcon },
  { id: 'p3', value: COMPANY_METRICS.countriesServed, label: 'Countries Served', iconImg: blueWorldIcon },
  { id: 'p4', value: '5+', label: 'Years Excellence', iconImg: winnerBadgeIcon },
];

export const PORTFOLIO_CATEGORIES = [
  { id: 'All Projects', label: 'All Projects', iconImg: blackPenIcon },
  { id: 'Service Provider', label: 'Service Provider', iconImg: blackBulbIcon },
  { id: 'E-Commerce', label: 'E-Commerce', iconImg: blackCartIcon },
  { id: 'Healthcare', label: 'Healthcare', iconImg: blackHeartIcon },
  { id: 'Hospitality', label: 'Hospitality', iconImg: hospitalityIcon },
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
  leftImage: portfolio_cta_approved,
};
