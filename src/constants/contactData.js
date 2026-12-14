import contactUsImg from '../assets/contactUs/contactUs.png';
import officeLocationImg from '../assets/contactUs/officeLocation.png';

export const CONTACT_HERO = {
  titleLine1: "Let's Build Something",
  titleHighlight: 'Great Together',
  subtitle:
    "Have a project in mind or need a digital solution for your business? We'd love to hear from you.",
  quickInfo: [
    {
      id: 'qi1',
      label: 'Call Us',
      value: '+91-7705015444',
      href: 'tel:+917705015444',
      icon: 'phone',
    },
    {
      id: 'qi2',
      label: 'Business Hours',
      value: 'Mon - Sat : 09 AM - 06 PM',
      icon: 'clock',
    },
    {
      id: 'qi3',
      label: 'Email Us',
      value: 'info@foundercodes.com',
      href: 'mailto:info@foundercodes.com',
      icon: 'mail',
    },
  ],
};

export const CONTACT_SERVICES_OPTIONS = [
  'Web Development',
  'Mobile App Development',
  'Custom Software Development',
  'UI/UX Design',
  'AI & Automation Solutions',
  'Cloud & DevOps',
  'Other',
];

export const HELP_CHANNELS = [
  {
    id: 'hc1',
    title: 'Call Us',
    highlight: '+91-7705015444',
    line1: 'Mon - Sat',
    line2: '09:00 AM - 06:00 PM',
    href: 'tel:+917705015444',
    icon: 'phone',
    iconColor: 'text-blue-600',
  },
  {
    id: 'hc2',
    title: 'Email Us',
    highlight: 'info@foundercodes.com',
    line1: 'We reply within',
    line2: '24 hours',
    href: 'mailto:info@foundercodes.com',
    icon: 'mail',
    iconColor: 'text-accent-green',
  },
  {
    id: 'hc3',
    title: 'Book Meeting',
    highlight: '',
    line1: 'Schedule a free',
    line2: 'consultation call',
    line3: 'with our experts.',
    href: '#contact-form',
    icon: 'calendar',
    iconColor: 'text-blue-600',
  },
];

export const OFFICE_LOCATIONS = [
  {
    id: 'loc1',
    title: 'India - Lucknow (Head Office)',
    address:
      '4th Floor, Center for Advanced Studies Dr. APJ Abdul Kalam Technical University (AKTU), Naya Khera, Jankipuram Extension, Lucknow, Uttar Pradesh 226031',
    phone: '+91-7705015444',
  },
  {
    id: 'loc2',
    title: 'India - Noida (Branch Office)',
    address:
      '14119, Office Space Building, Gaur City Mall, Sector 4, Greater Noida, Gaur City-1, 201318',
    phone: '+91-7705015444',
  },
];

export const OFFICE_MAP_IMAGE = officeLocationImg;
export const SUPPORT_TEAM_IMAGE = contactUsImg;

export const WHY_CONTACT_POINTS = [
  'Free Consultation',
  'On-time Project Delivery',
  'NDA & Data Security',
  'Experienced Team',
  'Agile Development',
  'Post Launch Support',
];
