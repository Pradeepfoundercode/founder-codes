import { COMPANY_METRICS } from './homeData';
import blackGridIcon from '../assets/icons/blackGrid.png';
import teamIcon from '../assets/icons/team.png';
import gameIcon from '../assets/icons/game.webp';
import buildingIcon from '../assets/icons/building.png';
import celebrationIcon from '../assets/icons/giftBox.png';
import workIcon from '../assets/icons/work.png';
import csrIcon from '../assets/icons/csr.png';
import awardIcon from '../assets/icons/award-icon.webp';

export const GALLERY_HERO = {
  title: 'Gallery',
  subtitle:
    'A glimpse of our journey, workplace, team, games, and celebrations that define our culture and passion.',
};

export const GALLERY_CATEGORIES = [
  { id: 'All Photos', label: 'All Photos', iconImg: blackGridIcon },
  { id: 'Team', label: 'Team', iconImg: teamIcon },
  { id: 'Game', label: 'Game', iconImg: gameIcon, iconClassName: 'scale-[1.35]' },
  { id: 'Office', label: 'Office', iconImg: buildingIcon },
  { id: 'Celebration', label: 'Celebrations', iconImg: celebrationIcon },
  { id: 'Work', label: 'Work', iconImg: workIcon },
  { id: 'CSR', label: 'CSR', iconImg: csrIcon },
  { id: 'Award', label: 'Award', iconImg: awardIcon, iconClassName: 'scale-125' },
];

export const GALLERY_TOPICS = [
  {
    id: 'gt1',
    title: 'Team',
    description: 'Meet our amazing team and the people behind our success.',
    iconImg: teamIcon,
    iconBg: 'bg-blue-50',
  },
  {
    id: 'gt2',
    title: 'Game',
    description:
      'Fun games, team competitions, indoor activities and recreational moments.',
    iconImg: gameIcon,
    iconBg: 'bg-emerald-50',
  },
  {
    id: 'gt3',
    title: 'Office',
    description: 'Our workspace, infrastructure and office environment.',
    iconImg: buildingIcon,
    iconBg: 'bg-blue-50',
  },
  {
    id: 'gt4',
    title: 'Celebrations',
    description: 'Festivals, birthdays, achievements and special moments.',
    iconImg: celebrationIcon,
    iconBg: 'bg-emerald-50',
  },
  {
    id: 'gt5',
    title: 'Work',
    description:
      'Project discussions, coding, designing and problem solving.',
    iconImg: workIcon,
    iconBg: 'bg-blue-50',
  },
  {
    id: 'gt6',
    title: 'CSR',
    description: 'Our CSR activities and contributions towards our community.',
    iconImg: csrIcon,
    iconBg: 'bg-emerald-50',
  },
];

export const GALLERY_STATS = [
  { id: 'gs1', value: COMPANY_METRICS.teamMembers, label: 'Team Members', icon: 'users' },
  { id: 'gs2', value: COMPANY_METRICS.yearsExperience, label: 'Years of Excellence', icon: 'award' },
  { id: 'gs3', value: COMPANY_METRICS.projectsDelivered, label: 'Projects Delivered', icon: 'briefcase' },
  { id: 'gs4', value: COMPANY_METRICS.happyClients, label: 'Happy Clients', icon: 'thumbsUp' },
  { id: 'gs5', value: COMPANY_METRICS.countriesServed, label: 'Countries Served', icon: 'globe' },
  { id: 'gs6', value: COMPANY_METRICS.clientSatisfaction, label: 'Client Satisfaction', icon: 'check' },
];
