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
    matchers: [
      'custom-software-development',
      'custom-software',
      'software-maintenance',
    ],
    serviceName: 'Custom Software Development',
    serviceLower: 'custom software development',
    getSubtitle: (city) =>
      `Get bespoke software solutions designed specifically for your business. Our ${city}-based developers create custom software that addresses your unique challenges and drives growth.`,
    offerings: [
      {
        id: 'off-1',
        title: 'Custom Applications',
        description:
          'Tailored software built from scratch to match your exact requirements.',
        icon: 'code',
      },
      {
        id: 'off-2',
        title: 'Legacy System Modernization',
        description:
          'Upgrade and modernize outdated systems with modern technologies.',
        icon: 'layers',
      },
      {
        id: 'off-3',
        title: 'API Development & Integration',
        description:
          'RESTful APIs and seamless integration with third-party services.',
        icon: 'shield',
      },
      {
        id: 'off-4',
        title: 'Cloud-Native Solutions',
        description:
          'Scalable cloud applications deployed on AWS, Azure, or GCP.',
        icon: 'zap',
      },
      {
        id: 'off-5',
        title: 'Quality Assurance',
        description:
          'Comprehensive testing to ensure bug-free, reliable software.',
        icon: 'settings',
      },
      {
        id: 'off-6',
        title: 'Ongoing Support',
        description: 'Maintenance and technical support after deployment.',
        icon: 'globe',
      },
    ],
    getUseCases: (city, serviceName) => [
      {
        id: 'uc-1',
        num: '01',
        title: 'Enterprise Systems',
        description: `Expert ${serviceName} solutions for enterprise systems in ${city}.`,
        icon: 'briefcase',
        iconClass: 'bg-blue-50 text-blue-600',
      },
      {
        id: 'uc-2',
        num: '02',
        title: 'SaaS Products',
        description: `Expert ${serviceName} solutions for saas products in ${city}.`,
        icon: 'trending',
        iconClass: 'bg-emerald-50 text-accent-green',
      },
      {
        id: 'uc-3',
        num: '03',
        title: 'Business Automation',
        description: `Expert ${serviceName} solutions for business automation in ${city}.`,
        icon: 'target',
        iconClass: 'bg-rose-50 text-rose-500',
      },
      {
        id: 'uc-4',
        num: '04',
        title: 'Data Solutions',
        description: `Expert ${serviceName} solutions for data solutions in ${city}.`,
        icon: 'rocket',
        iconClass: 'bg-amber-50 text-amber-500',
      },
      {
        id: 'uc-5',
        num: '05',
        title: 'Integration Projects',
        description: `Expert ${serviceName} solutions for integration projects in ${city}.`,
        icon: 'cart',
        iconClass: 'bg-purple-50 text-purple-600',
      },
    ],
  },
  {
    matchers: ['lms-development', 'lms'],
    serviceName: 'LMS Development',
    serviceLower: 'LMS development',
    getSubtitle: (city) =>
      `Create engaging learning experiences with custom LMS solutions. Our ${city} team develops feature-rich learning management systems for educational institutions and corporate training.`,
    offerings: [
      {
        id: 'off-1',
        title: 'Course Management',
        description:
          'Create, organize, and manage courses with multimedia content.',
        icon: 'code',
      },
      {
        id: 'off-2',
        title: 'Student Tracking',
        description:
          'Track progress, completion rates, and performance metrics.',
        icon: 'layers',
      },
      {
        id: 'off-3',
        title: 'Assessment & Quizzes',
        description:
          'Built-in assessment tools with auto-grading and feedback.',
        icon: 'shield',
      },
      {
        id: 'off-4',
        title: 'Live Classes Integration',
        description:
          'Integration with Zoom, Google Meet for live virtual classes.',
        icon: 'zap',
      },
      {
        id: 'off-5',
        title: 'Certificate Generation',
        description:
          'Automated certificate generation upon course completion.',
        icon: 'settings',
      },
      {
        id: 'off-6',
        title: 'Mobile Learning',
        description:
          'Responsive design for learning on any device, anywhere.',
        icon: 'globe',
      },
    ],
    getUseCases: (city, serviceName) => [
      {
        id: 'uc-1',
        num: '01',
        title: 'Schools & Universities',
        description: `Expert ${serviceName} solutions for schools & universities in ${city}.`,
        icon: 'briefcase',
        iconClass: 'bg-blue-50 text-blue-600',
      },
      {
        id: 'uc-2',
        num: '02',
        title: 'Corporate Training',
        description: `Expert ${serviceName} solutions for corporate training in ${city}.`,
        icon: 'trending',
        iconClass: 'bg-emerald-50 text-accent-green',
      },
      {
        id: 'uc-3',
        num: '03',
        title: 'Online Education',
        description: `Expert ${serviceName} solutions for online education in ${city}.`,
        icon: 'target',
        iconClass: 'bg-rose-50 text-rose-500',
      },
      {
        id: 'uc-4',
        num: '04',
        title: 'Skill Development',
        description: `Expert ${serviceName} solutions for skill development in ${city}.`,
        icon: 'rocket',
        iconClass: 'bg-amber-50 text-amber-500',
      },
      {
        id: 'uc-5',
        num: '05',
        title: 'Certification Programs',
        description: `Expert ${serviceName} solutions for certification programs in ${city}.`,
        icon: 'cart',
        iconClass: 'bg-purple-50 text-purple-600',
      },
    ],
  },
  {
    matchers: ['web-mobile-app-development', 'web-and-mobile'],
    serviceName: 'Web Development',
    serviceLower: 'web development',
    getSubtitle: (city) =>
      `Build modern, responsive web applications with our ${city}-based team. We create fast, scalable web solutions that deliver exceptional user experiences.`,
    offerings: [
      {
        id: 'off-1',
        title: 'Responsive Design',
        description:
          'Beautiful, mobile-first websites that work on all devices.',
        icon: 'code',
      },
      {
        id: 'off-2',
        title: 'Single Page Apps',
        description: 'Fast, interactive SPAs with React, Vue, or Angular.',
        icon: 'layers',
      },
      {
        id: 'off-3',
        title: 'Progressive Web Apps',
        description:
          'Web apps with native app-like functionality and offline support.',
        icon: 'shield',
      },
      {
        id: 'off-4',
        title: 'E-commerce Solutions',
        description: 'Full-featured online stores with payment integration.',
        icon: 'zap',
      },
      {
        id: 'off-5',
        title: 'CMS Development',
        description: 'Easy-to-manage content management systems.',
        icon: 'settings',
      },
      {
        id: 'off-6',
        title: 'API Development',
        description: 'RESTful and GraphQL APIs for seamless integrations.',
        icon: 'globe',
      },
    ],
    getUseCases: (city, serviceName) => [
      {
        id: 'uc-1',
        num: '01',
        title: 'Corporate Websites',
        description: `Expert ${serviceName} solutions for corporate websites in ${city}.`,
        icon: 'briefcase',
        iconClass: 'bg-blue-50 text-blue-600',
      },
      {
        id: 'uc-2',
        num: '02',
        title: 'E-commerce Stores',
        description: `Expert ${serviceName} solutions for e-commerce stores in ${city}.`,
        icon: 'trending',
        iconClass: 'bg-emerald-50 text-accent-green',
      },
      {
        id: 'uc-3',
        num: '03',
        title: 'SaaS Platforms',
        description: `Expert ${serviceName} solutions for saas platforms in ${city}.`,
        icon: 'target',
        iconClass: 'bg-rose-50 text-rose-500',
      },
      {
        id: 'uc-4',
        num: '04',
        title: 'Web Applications',
        description: `Expert ${serviceName} solutions for web applications in ${city}.`,
        icon: 'rocket',
        iconClass: 'bg-amber-50 text-amber-500',
      },
      {
        id: 'uc-5',
        num: '05',
        title: 'Portfolios',
        description: `Expert ${serviceName} solutions for portfolios in ${city}.`,
        icon: 'cart',
        iconClass: 'bg-purple-50 text-purple-600',
      },
    ],
  },
  {
    matchers: ['ios-app-development', 'ios'],
    serviceName: 'iOS App Development',
    serviceLower: 'iOS app development',
    getSubtitle: (city) =>
      `Create premium iOS applications for iPhone and iPad with our services in ${city}. Expert iOS developers building exceptional apps.`,
  },
  {
    matchers: ['erp-development', 'erp'],
    serviceName: 'ERP Development',
    serviceLower: 'ERP development',
    getSubtitle: (city) =>
      `Streamline your business operations with custom ERP solutions. Our ${city} team creates comprehensive ERP systems that integrate all your business processes into one unified platform.`,
    offerings: [
      {
        id: 'off-1',
        title: 'Finance & Accounting',
        description:
          'Complete financial management with invoicing, billing, and reporting.',
        icon: 'code',
      },
      {
        id: 'off-2',
        title: 'Inventory Management',
        description:
          'Real-time inventory tracking and management across locations.',
        icon: 'layers',
      },
      {
        id: 'off-3',
        title: 'HR & Payroll',
        description:
          'Employee management, attendance, and automated payroll processing.',
        icon: 'shield',
      },
      {
        id: 'off-4',
        title: 'Supply Chain',
        description: 'End-to-end supply chain visibility and optimization.',
        icon: 'zap',
      },
      {
        id: 'off-5',
        title: 'CRM Integration',
        description:
          'Customer relationship management within your ERP system.',
        icon: 'settings',
      },
      {
        id: 'off-6',
        title: 'Business Intelligence',
        description:
          'Advanced analytics and reporting for informed decisions.',
        icon: 'globe',
      },
    ],
    getUseCases: (city, serviceName) => [
      {
        id: 'uc-1',
        num: '01',
        title: 'Manufacturing',
        description: `Expert ${serviceName} solutions for manufacturing in ${city}.`,
        icon: 'briefcase',
        iconClass: 'bg-blue-50 text-blue-600',
      },
      {
        id: 'uc-2',
        num: '02',
        title: 'Retail Chains',
        description: `Expert ${serviceName} solutions for retail chains in ${city}.`,
        icon: 'trending',
        iconClass: 'bg-emerald-50 text-accent-green',
      },
      {
        id: 'uc-3',
        num: '03',
        title: 'Healthcare Organizations',
        description: `Expert ${serviceName} solutions for healthcare organizations in ${city}.`,
        icon: 'target',
        iconClass: 'bg-rose-50 text-rose-500',
      },
      {
        id: 'uc-4',
        num: '04',
        title: 'Trading Companies',
        description: `Expert ${serviceName} solutions for trading companies in ${city}.`,
        icon: 'rocket',
        iconClass: 'bg-amber-50 text-amber-500',
      },
      {
        id: 'uc-5',
        num: '05',
        title: 'Service Industries',
        description: `Expert ${serviceName} solutions for service industries in ${city}.`,
        icon: 'cart',
        iconClass: 'bg-purple-50 text-purple-600',
      },
    ],
  },
  {
    matchers: ['ecommerce-development', 'e-commerce-development', 'ecommerce'],
    serviceName: 'E-commerce Development',
    serviceLower: 'e-commerce development',
    getSubtitle: (city) =>
      `Launch your online store with a powerful e-commerce website. Our ${city} team creates feature-rich, secure, and scalable e-commerce solutions that drive sales and growth.`,
    offerings: [
      {
        id: 'off-1',
        title: 'Product Management',
        description:
          'Easy product catalog management with variants and categories.',
        icon: 'code',
      },
      {
        id: 'off-2',
        title: 'Secure Payments',
        description:
          'Multiple payment gateway integration with secure checkout.',
        icon: 'layers',
      },
      {
        id: 'off-3',
        title: 'Order Management',
        description: 'Complete order tracking from placement to delivery.',
        icon: 'shield',
      },
      {
        id: 'off-4',
        title: 'SEO Optimization',
        description:
          'Built-in SEO features for better search engine rankings.',
        icon: 'zap',
      },
      {
        id: 'off-5',
        title: 'Analytics & Reports',
        description:
          'Sales analytics, customer insights, and performance reports.',
        icon: 'settings',
      },
      {
        id: 'off-6',
        title: 'Multi-Vendor Support',
        description:
          'Marketplace functionality with multiple seller support.',
        icon: 'globe',
      },
    ],
    getUseCases: (city, serviceName) => [
      {
        id: 'uc-1',
        num: '01',
        title: 'Fashion & Apparel',
        description: `Expert ${serviceName} solutions for fashion & apparel in ${city}.`,
        icon: 'briefcase',
        iconClass: 'bg-blue-50 text-blue-600',
      },
      {
        id: 'uc-2',
        num: '02',
        title: 'Electronics',
        description: `Expert ${serviceName} solutions for electronics in ${city}.`,
        icon: 'trending',
        iconClass: 'bg-emerald-50 text-accent-green',
      },
      {
        id: 'uc-3',
        num: '03',
        title: 'Grocery & Food',
        description: `Expert ${serviceName} solutions for grocery & food in ${city}.`,
        icon: 'target',
        iconClass: 'bg-rose-50 text-rose-500',
      },
      {
        id: 'uc-4',
        num: '04',
        title: 'Health & Beauty',
        description: `Expert ${serviceName} solutions for health & beauty in ${city}.`,
        icon: 'rocket',
        iconClass: 'bg-amber-50 text-amber-500',
      },
      {
        id: 'uc-5',
        num: '05',
        title: 'B2B Platforms',
        description: `Expert ${serviceName} solutions for b2b platforms in ${city}.`,
        icon: 'cart',
        iconClass: 'bg-purple-50 text-purple-600',
      },
    ],
  },
  {
    matchers: ['audio-video-chat', 'video-chat', 'app-development'],
    serviceName: 'App Development',
    serviceLower: 'app development',
  },
];

export const SERVICE_OFFERING_ROUTES = {
  'Cyber Security': '/cyber-security',
  'Digital Marketing': '/digital-marketing',
  'Achat Mobile App Development Company in Lucknow':
    '/top-achat-mobile-app-devlopment-company-in-lucknow',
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

const VALID_SERVICE_OFFERING_SLUGS = new Set(
  Object.values(SERVICE_OFFERING_ROUTES).map((route) =>
    route.replace(/^\/+/, '').toLowerCase()
  )
);

export function isValidServiceCitySlug(rawSlug = '') {
  const normalized = rawSlug.trim().toLowerCase();
  if (!normalized) return false;
  if (VALID_SERVICE_OFFERING_SLUGS.has(normalized)) return true;

  return SERVICE_CONFIGS.some((cfg) =>
    cfg.matchers.some((keyword) => normalized.includes(keyword))
  );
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
    ) || SERVICE_CONFIGS[SERVICE_CONFIGS.length - 1];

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
