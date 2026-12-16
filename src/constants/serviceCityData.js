const PREFIX_MAP = {
  top: 'Top',
  best: 'Best',
  leading: 'Leading',
  trusted: 'Trusted',
  popular: 'Popular',
  premier: 'Premier',
};

const SERVICE_CONFIGS = [
  {
    matchers: ['audio-video-chat', 'video-chat', 'app-development'],
    serviceName: 'App Development',
    serviceLower: 'app development',
  },
  {
    matchers: ['crm-development', 'crm'],
    serviceName: 'CRM Development',
    serviceLower: 'CRM development',
    getSubtitle: (city) =>
      `Transform your customer relationships with custom CRM solutions. Our ${city}-based team develops powerful CRM systems that streamline sales, marketing, and customer service workflows for businesses of all sizes.`,
    offerings: [
      {
        id: 'off-1',
        title: 'Contact Management',
        description:
          'Centralized database for managing all customer interactions and history.',
        icon: 'code',
      },
      {
        id: 'off-2',
        title: 'Sales Pipeline',
        description:
          'Visual pipeline management to track deals from lead to closure.',
        icon: 'layers',
      },
      {
        id: 'off-3',
        title: 'Marketing Automation',
        description:
          'Automated email campaigns, lead nurturing, and marketing workflows.',
        icon: 'shield',
      },
      {
        id: 'off-4',
        title: 'Reporting & Analytics',
        description:
          'Real-time dashboards and reports for data-driven decision making.',
        icon: 'zap',
      },
      {
        id: 'off-5',
        title: 'Integration Capabilities',
        description:
          'Seamless integration with email, calendar, accounting, and third-party tools.',
        icon: 'settings',
      },
      {
        id: 'off-6',
        title: 'Mobile CRM',
        description:
          'Access your CRM on-the-go with responsive mobile applications.',
        icon: 'globe',
      },
    ],
    getUseCases: (city, serviceName) => [
      {
        id: 'uc-1',
        num: '01',
        title: 'Sales Team Management',
        description: `Expert ${serviceName} solutions for sales team management in ${city}.`,
        icon: 'briefcase',
        iconClass: 'bg-blue-50 text-blue-600',
      },
      {
        id: 'uc-2',
        num: '02',
        title: 'Customer Support Tracking',
        description: `Expert ${serviceName} solutions for customer support tracking in ${city}.`,
        icon: 'trending',
        iconClass: 'bg-emerald-50 text-accent-green',
      },
      {
        id: 'uc-3',
        num: '03',
        title: 'Lead Management',
        description: `Expert ${serviceName} solutions for lead management in ${city}.`,
        icon: 'target',
        iconClass: 'bg-rose-50 text-rose-500',
      },
      {
        id: 'uc-4',
        num: '04',
        title: 'Marketing Automation',
        description: `Expert ${serviceName} solutions for marketing automation in ${city}.`,
        icon: 'rocket',
        iconClass: 'bg-amber-50 text-amber-500',
      },
      {
        id: 'uc-5',
        num: '05',
        title: 'Business Analytics',
        description: `Expert ${serviceName} solutions for business analytics in ${city}.`,
        icon: 'cart',
        iconClass: 'bg-purple-50 text-purple-600',
      },
    ],
  },
  {
    matchers: ['custom-software-development', 'custom-software'],
    serviceName: 'Custom Software Development',
    serviceLower: 'custom software development',
  },
  {
    matchers: ['software-maintenance'],
    serviceName: 'Software Maintenance',
    serviceLower: 'software maintenance',
  },
  {
    matchers: ['lms-development', 'lms'],
    serviceName: 'LMS Development',
    serviceLower: 'LMS development',
  },
  {
    matchers: ['web-mobile-app-development', 'web-and-mobile'],
    serviceName: 'Web & Mobile App Development',
    serviceLower: 'web & mobile app development',
  },
  {
    matchers: ['ios-app-development', 'ios'],
    serviceName: 'iOS App Development',
    serviceLower: 'iOS app development',
  },
  {
    matchers: ['erp-development', 'erp'],
    serviceName: 'ERP Development',
    serviceLower: 'ERP development',
  },
  {
    matchers: ['ecommerce-development', 'e-commerce-development', 'ecommerce'],
    serviceName: 'E-commerce Development',
    serviceLower: 'e-commerce development',
  },
];

export const SERVICE_OFFERING_ROUTES = {
  'Audio Video Chat App Development in Lucknow':
    '/audio-video-chat-application-development-company-in-lucknow',
  'CRM Development in Lucknow': '/crm-development-company-in-lucknow',
  'Custom Software Development in Lucknow':
    '/custom-software-development-company-in-lucknow',
  'Software Maintenance in Lucknow': '/software-maintenance-company-in-lucknow',
  'LMS Development in Lucknow': '/lms-development-company-in-lucknow',
  'Web & Mobile App Development in Lucknow':
    '/web-mobile-app-development-company-in-lucknow',
  'iOS App Development in Lucknow': '/ios-app-development-company-in-lucknow',
  'ERP Development in Lucknow': '/erp-development-company-in-lucknow',
  'E-commerce Development in Lucknow':
    '/ecommerce-development-company-in-lucknow',
};

const CITY_MAP = {
  lucknow: 'Lucknow',
  lko: 'Lucknow',
  noida: 'Noida',
  'greater-noida': 'Greater Noida',
  delhi: 'Delhi',
  'new-delhi': 'New Delhi',
  ncr: 'Delhi NCR',
  'delhi-ncr': 'Delhi NCR',
  gurugram: 'Gurugram',
  gurgaon: 'Gurugram',
  ghaziabad: 'Ghaziabad',
  faridabad: 'Faridabad',
  kanpur: 'Kanpur',
  varanasi: 'Varanasi',
  agra: 'Agra',
  prayagraj: 'Prayagraj',
  allahabad: 'Prayagraj',
  meerut: 'Meerut',
  bareilly: 'Bareilly',
  gorakhpur: 'Gorakhpur',
  mumbai: 'Mumbai',
  pune: 'Pune',
  bangalore: 'Bengaluru',
  bengaluru: 'Bengaluru',
  hyderabad: 'Hyderabad',
  chennai: 'Chennai',
  kolkata: 'Kolkata',
  jaipur: 'Jaipur',
  indore: 'Indore',
  bhopal: 'Bhopal',
  chandigarh: 'Chandigarh',
  ahmedabad: 'Ahmedabad',
  surat: 'Surat',
  patna: 'Patna',
  india: 'India',
};

function resolveCityName(rawCity) {
  if (!rawCity) return 'Lucknow';
  const normalizedCity = rawCity.trim().toLowerCase();
  return CITY_MAP[normalizedCity] || 'Lucknow';
}

export function parseServiceCitySlug(rawSlug = '') {
  const normalized = rawSlug.trim().toLowerCase();
  const segments = normalized.split('-').filter(Boolean);

  // Prefix parsing (e.g., top-..., best-..., leading-...)
  const firstWord = segments[0];
  const prefix = PREFIX_MAP[firstWord] || 'Best';

  // Suffix parsing (anything after "-in-", e.g., "-in-lucknow" or "-in-noida")
  const inIndex = normalized.lastIndexOf('-in-');
  const rawCity = inIndex !== -1 ? normalized.slice(inIndex + 4) : 'lucknow';
  const city = resolveCityName(rawCity);

  // Service matching
  const matchedService =
    SERVICE_CONFIGS.find((cfg) =>
      cfg.matchers.some((keyword) => normalized.includes(keyword))
    ) || SERVICE_CONFIGS[0];

  const { serviceName, serviceLower } = matchedService;

  return {
    prefix,
    city,
    serviceName,
    serviceLower,
    hero: {
      titleLine1: `${prefix} ${serviceName}`,
      titleHighlight: `in ${city}`,
      subtitle: matchedService.getSubtitle
        ? matchedService.getSubtitle(city)
        : `Build innovative ${serviceLower} solutions with our expert team in ${city}. We deliver high-quality, scalable solutions for businesses of all sizes.`,
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'View Portfolio',
    },
    offerings: matchedService.offerings || [
      {
        id: 'off-1',
        title: 'Expert Team',
        description: `Our skilled developers in ${city} have years of experience.`,
        icon: 'code',
      },
      {
        id: 'off-2',
        title: 'Custom Solutions',
        description:
          'Tailored solutions designed specifically for your business needs.',
        icon: 'layers',
      },
      {
        id: 'off-3',
        title: 'Quality Assurance',
        description:
          'We follow industry best practices and maintain high standards.',
        icon: 'shield',
      },
      {
        id: 'off-4',
        title: 'Timely Delivery',
        description:
          'We ensure on-time delivery without compromising quality.',
        icon: 'zap',
      },
      {
        id: 'off-5',
        title: '24/7 Support',
        description: 'Round-the-clock support to address any issues.',
        icon: 'settings',
      },
      {
        id: 'off-6',
        title: 'Competitive Pricing',
        description: 'Cost-effective solutions with maximum ROI.',
        icon: 'globe',
      },
    ],
    benefits: [
      `Expert ${serviceName} team in ${city}`,
      'Custom solutions tailored to your needs',
      'Quality assurance and testing',
      'Timely project delivery',
      '24/7 technical support',
      'Competitive pricing',
    ],
    techStack: [
      { id: 'ts-react', label: 'React', icon: 'code' },
      { id: 'ts-node', label: 'Node.js', icon: 'code' },
      { id: 'ts-python', label: 'Python', icon: 'code' },
      { id: 'ts-java', label: 'Java', icon: 'code' },
      { id: 'ts-dotnet', label: '.NET', icon: 'code' },
      { id: 'ts-aws', label: 'AWS', icon: 'code' },
      { id: 'ts-azure', label: 'Azure', icon: 'code' },
    ],
    useCases: matchedService.getUseCases
      ? matchedService.getUseCases(city, serviceName)
      : [
      {
        id: 'uc-1',
        num: '01',
        title: 'Business Solutions',
        description: `Expert ${serviceName} solutions for business solutions in ${city}.`,
        icon: 'briefcase',
        iconClass: 'bg-blue-50 text-blue-600',
      },
      {
        id: 'uc-2',
        num: '02',
        title: 'Enterprise Apps',
        description: `Expert ${serviceName} solutions for enterprise apps in ${city}.`,
        icon: 'trending',
        iconClass: 'bg-emerald-50 text-accent-green',
      },
      {
        id: 'uc-3',
        num: '03',
        title: 'Startups',
        description: `Expert ${serviceName} solutions for startups in ${city}.`,
        icon: 'target',
        iconClass: 'bg-rose-50 text-rose-500',
      },
      {
        id: 'uc-4',
        num: '04',
        title: 'E-commerce',
        description: `Expert ${serviceName} solutions for e-commerce in ${city}.`,
        icon: 'rocket',
        iconClass: 'bg-amber-50 text-amber-500',
      },
      {
        id: 'uc-5',
        num: '05',
        title: 'Mobile Apps',
        description: `Expert ${serviceName} solutions for mobile apps in ${city}.`,
        icon: 'cart',
        iconClass: 'bg-purple-50 text-purple-600',
      },
    ],
    faqs: [
      {
        id: 'faq-1',
        question: `How much does ${serviceName} cost in ${city}?`,
        answer:
          'The cost varies based on complexity and requirements. Contact us for a free quote tailored to your specific needs.',
      },
      {
        id: 'faq-2',
        question: `How long does ${serviceName} take?`,
        answer:
          'Timeline depends on project scope. Simple projects take 2-4 weeks, complex solutions 2-6 months.',
      },
      {
        id: 'faq-3',
        question: 'Do you provide support after launch?',
        answer:
          'Yes, we offer ongoing maintenance, updates, and technical support for all our projects.',
      },
    ],
    cta: {
      title: `Ready to Start Your ${serviceName} Project?`,
      subtitle: `Let our expert team in ${city} help you build innovative solutions. Get in touch today for a free consultation.`,
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'View Our Work',
    },
  };
}
