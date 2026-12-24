import { COMPANY_METRICS } from './homeData';
import blackGridIcon from '../assets/icons/blackGrid.png';
import teamIcon from '../assets/icons/team.png';
import eventIcon from '../assets/icons/event.png';
import buildingIcon from '../assets/icons/building.png';
import celebrationIcon from '../assets/icons/blurCelebrationIcon.png';
import workIcon from '../assets/icons/work.png';
import csrIcon from '../assets/icons/csr.png';

import gallery1 from '../assets/gallery/gallery1.png';
import gallery2 from '../assets/gallery/gallery2.png';
import gallery3 from '../assets/gallery/gallery3.png';
import gallery4 from '../assets/gallery/gallery4.png';
import gallery5 from '../assets/gallery/gallery5.png';
import gallery6 from '../assets/gallery/gallery6.jpeg';
import gallery7 from '../assets/gallery/gallery7.jpeg';
import gallery8 from '../assets/gallery/gallery8.jpeg';
import gallery9 from '../assets/gallery/gallery9.jpeg';
import gallery10 from '../assets/gallery/gallery10.jpeg';
import gallery11 from '../assets/gallery/gallery11.jpeg';
import gallery12 from '../assets/gallery/gallery12.jpeg';
import gallery13 from '../assets/gallery/gallery13.jpeg';
import gallery14 from '../assets/gallery/gallery14.jpeg';
import gallery15 from '../assets/gallery/gallery15.jpeg';
import gallery16 from '../assets/gallery/gallery16.jpeg';
import gallery17 from '../assets/gallery/gallery17.jpeg';
import gallery18 from '../assets/gallery/gallery18.jpeg';
import gallery19 from '../assets/gallery/gallery19.jpeg';
import gallery20 from '../assets/gallery/gallery20.jpeg';
import ind1 from '../assets/gallery/IndependenceDay2026-1.webp';
import ind2 from '../assets/gallery/IndependenceDay2026-2.webp';
import test1 from '../assets/gallery/test1.jpeg';
import test2 from '../assets/gallery/test2.jpeg';
import test3 from '../assets/gallery/test3.jpeg';
import test4 from '../assets/gallery/test4.jpeg';
import test5 from '../assets/gallery/test5.jpg';

export const GALLERY_HERO = {
  title: 'Gallery',
  subtitle:
    'A glimpse of our journey, workplace, team, events, and celebrations that define our culture and passion.',
  collageImages: [gallery8, gallery7, gallery6],
};

export const GALLERY_CATEGORIES = [
  { id: 'All Photos', label: 'All Photos', iconImg: blackGridIcon },
  { id: 'Team', label: 'Team', iconImg: teamIcon },
  { id: 'Events', label: 'Events', iconImg: eventIcon },
  { id: 'Office', label: 'Office', iconImg: buildingIcon },
  { id: 'Celebrations', label: 'Celebrations', iconImg: celebrationIcon },
  { id: 'Work', label: 'Work', iconImg: workIcon },
  { id: 'CSR', label: 'CSR', iconImg: csrIcon },
];

export const GALLERY_PHOTOS = [
  { id: 'g1', src: gallery6, alt: 'FounderCode evening celebration', category: 'Celebrations' },
  { id: 'g2', src: gallery7, alt: 'FounderCode leadership welcome', category: 'Events' },
  { id: 'g3', src: gallery8, alt: 'FounderCode team gathering', category: 'Team' },
  { id: 'g4', src: gallery9, alt: 'Inauguration lamp lighting ceremony', category: 'Events' },
  { id: 'g5', src: test1, alt: 'Developers collaborating at desks', category: 'Work' },
  { id: 'g6', src: gallery10, alt: 'Annual team dinner celebration', category: 'Celebrations' },
  { id: 'g7', src: test2, alt: 'Office celebration with team', category: 'Celebrations' },
  { id: 'g8', src: test4, alt: 'FounderCode full team group photo', category: 'Team' },
  { id: 'g9', src: gallery11, alt: 'FounderCode office team portrait', category: 'Office' },
  { id: 'g10', src: gallery1, alt: 'Engineering sprint session', category: 'Work' },
  { id: 'g11', src: gallery2, alt: 'Product design review', category: 'Work' },
  { id: 'g12', src: gallery3, alt: 'Office workspace collaboration', category: 'Office' },
  { id: 'g13', src: gallery4, alt: 'Team meetup & knowledge sharing', category: 'Events' },
  { id: 'g14', src: gallery5, alt: 'FounderCode studio culture', category: 'Team' },
  { id: 'g15', src: gallery12, alt: 'FounderCode community outreach', category: 'CSR' },
  { id: 'g16', src: gallery13, alt: 'Tech workshop & mentoring', category: 'Events' },
  { id: 'g17', src: gallery14, alt: 'Office team celebration', category: 'Celebrations' },
  { id: 'g18', src: gallery15, alt: 'Developer collaboration', category: 'Work' },
  { id: 'g19', src: gallery16, alt: 'Team bonding event', category: 'Team' },
  { id: 'g20', src: gallery17, alt: 'FounderCode office floor', category: 'Office' },
  { id: 'g21', src: gallery18, alt: 'CSR initiative & social impact', category: 'CSR' },
  { id: 'g22', src: gallery19, alt: 'Team milestone celebration', category: 'Celebrations' },
  { id: 'g23', src: gallery20, alt: 'FounderCode event highlights', category: 'Events' },
  { id: 'g24', src: ind1, alt: 'Independence Day celebration at FounderCode', category: 'Celebrations' },
  { id: 'g25', src: ind2, alt: 'Independence Day team photo', category: 'Celebrations' },
  { id: 'g26', src: test3, alt: 'Modern office workspace', category: 'Office' },
  { id: 'g27', src: test5, alt: 'FounderCode team outing', category: 'Team' },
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
    title: 'Events',
    description:
      'Conferences, meetups, workshops and industry events we participate in.',
    iconImg: eventIcon,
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
