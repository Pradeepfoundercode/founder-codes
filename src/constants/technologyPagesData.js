import phpLogo from '../assets/technology/phpLogo.png';
import laravelLogo from '../assets/technology/laravelLogo.png';
import nodeLogo from '../assets/technology/nodeLogo.png';
import reactLogo from '../assets/technology/reactLogo.png';
import pythonLogo from '../assets/technology/PythonLogo.png';
import flutterLogo from '../assets/technology/flutterlogo.png';
import businessDevLogo from '../assets/technology/businessDevelopmentLogo.png';
import dotnetLogo from '../assets/technology/dotnetLogo.png';
import androidLogo from '../assets/technology/AndroidDevelopmentLogo.png';

const COMMON_WHY_CHOOSE = [
  {
    id: 'w1',
    title: 'Expert Team',
    description:
      'Skilled developers with years of hands-on experience building cutting-edge solutions.',
    icon: 'users',
    iconBg: 'bg-blue-600 text-white',
  },
  {
    id: 'w2',
    title: 'Quality Assurance',
    description:
      'Industry best practices and rigorous testing at every stage of delivery.',
    icon: 'award',
    iconBg: 'bg-emerald-500 text-white',
  },
  {
    id: 'w3',
    title: 'On-Time Delivery',
    description:
      'Projects shipped on schedule, without compromising on quality or scope.',
    icon: 'clock',
    iconBg: 'bg-amber-500 text-white',
  },
  {
    id: 'w4',
    title: '24/7 Support',
    description:
      'Round-the-clock support so issues get resolved before they slow you down.',
    icon: 'phone',
    iconBg: 'bg-purple-600 text-white',
  },
];

export const TECHNOLOGY_PAGES = {
  'php-developer': {
    breadcrumb: 'PHP Development',
    hero: {
      titleLine1: 'Best PHP Development',
      titleHighlight: 'in Lucknow',
      subtitle:
        'Expert PHP development services for building robust, scalable, and high-performance web applications. Our team delivers custom PHP solutions tailored to your business needs.',
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'View Portfolio',
      logo: phpLogo,
      logoAlt: 'PHP Development Logo',
    },
    servicesHeading: 'PHP Development Services',
    services: [
      {
        id: 'php-s1',
        title: 'Custom Web Applications',
        description:
          'Professional custom web applications solutions tailored to your business needs.',
      },
      {
        id: 'php-s2',
        title: 'E-commerce Solutions',
        description:
          'Professional e-commerce solutions tailored to your business needs.',
      },
      {
        id: 'php-s3',
        title: 'CMS Development',
        description:
          'Professional cms development solutions tailored to your business needs.',
      },
      {
        id: 'php-s4',
        title: 'API Development & Integration',
        description:
          'Professional api development & integration solutions tailored to your business needs.',
      },
      {
        id: 'php-s5',
        title: 'Database Design & Optimization',
        description:
          'Professional database design & optimization solutions tailored to your business needs.',
      },
      {
        id: 'php-s6',
        title: 'Performance Tuning',
        description:
          'Professional performance tuning solutions tailored to your business needs.',
      },
    ],
    applicationsHeading: 'Where PHP Development Excels',
    applications: [
      {
        id: 'php-a1',
        title: 'Business Websites',
        description:
          'Build powerful business websites using modern PHP Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'php-a2',
        title: 'E-commerce Stores',
        description:
          'Build powerful e-commerce stores using modern PHP Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'php-a3',
        title: 'Content Management Systems',
        description:
          'Build powerful content management systems using modern PHP Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
      {
        id: 'php-a4',
        title: 'Social Networking Sites',
        description:
          'Build powerful social networking sites using modern PHP Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'php-a5',
        title: 'Booking & Reservation Systems',
        description:
          'Build powerful booking & reservation systems using modern PHP Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'php-a6',
        title: 'CRM & ERP Systems',
        description:
          'Build powerful crm & erp systems using modern PHP Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
    ],
    whyChooseHeading: 'Why Choose Us for PHP Development',
    whyChoose: COMMON_WHY_CHOOSE,
    cta: {
      title: "Don't See the Right PHP Development Fit?",
      subtitle:
        "Our team builds custom PHP Development solutions tailored to your needs. Tell us what you're building — we'd love to help.",
      secondaryCta: 'View Our Work',
      primaryCta: 'Get Free Consultation',
    },
  },
  'laravel-developer': {
    breadcrumb: 'Laravel Development',
    hero: {
      titleLine1: 'Expert Laravel Development',
      titleHighlight: 'in Lucknow',
      subtitle:
        'Professional Laravel development services for building modern, secure, and maintainable web applications using the Laravel PHP framework.',
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'View Portfolio',
      logo: laravelLogo,
      logoAlt: 'Laravel Development Logo',
    },
    servicesHeading: 'Laravel Development Services',
    services: [
      {
        id: 'lar-s1',
        title: 'Custom Laravel Applications',
        description:
          'Professional custom laravel applications solutions tailored to your business needs.',
      },
      {
        id: 'lar-s2',
        title: 'RESTful API Development',
        description:
          'Professional restful api development solutions tailored to your business needs.',
      },
      {
        id: 'lar-s3',
        title: 'Laravel Migration & Upgrades',
        description:
          'Professional laravel migration & upgrades solutions tailored to your business needs.',
      },
      {
        id: 'lar-s4',
        title: 'Package Development',
        description:
          'Professional package development solutions tailored to your business needs.',
      },
      {
        id: 'lar-s5',
        title: 'Laravel Testing & QA',
        description:
          'Professional laravel testing & qa solutions tailored to your business needs.',
      },
      {
        id: 'lar-s6',
        title: 'Laravel Maintenance & Support',
        description:
          'Professional laravel maintenance & support solutions tailored to your business needs.',
      },
    ],
    applicationsHeading: 'Where Laravel Development Excels',
    applications: [
      {
        id: 'lar-a1',
        title: 'Enterprise Web Applications',
        description:
          'Build powerful enterprise web applications using modern Laravel Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'lar-a2',
        title: 'SaaS Platforms',
        description:
          'Build powerful saas platforms using modern Laravel Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'lar-a3',
        title: 'Marketplace Applications',
        description:
          'Build powerful marketplace applications using modern Laravel Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
      {
        id: 'lar-a4',
        title: 'Real-time Applications',
        description:
          'Build powerful real-time applications using modern Laravel Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'lar-a5',
        title: 'API-driven Applications',
        description:
          'Build powerful api-driven applications using modern Laravel Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'lar-a6',
        title: 'Complex Business Logic',
        description:
          'Build powerful complex business logic using modern Laravel Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
    ],
    whyChooseHeading: 'Why Choose Us for Laravel Development',
    whyChoose: COMMON_WHY_CHOOSE,
    cta: {
      title: "Don't See the Right Laravel Development Fit?",
      subtitle:
        "Our team builds custom Laravel Development solutions tailored to your needs. Tell us what you're building — we'd love to help.",
      secondaryCta: 'View Our Work',
      primaryCta: 'Get Free Consultation',
    },
  },
  'nodejs-developer': {
    breadcrumb: 'Node.js Development',
    hero: {
      titleLine1: 'Top Node.js Development',
      titleHighlight: 'in Lucknow',
      subtitle:
        'Scalable Node.js development services for building fast, real-time, and data-intensive applications using JavaScript on the server side.',
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'View Portfolio',
      logo: nodeLogo,
      logoAlt: 'Node.js Development Logo',
    },
    servicesHeading: 'Node.js Development Services',
    services: [
      {
        id: 'node-s1',
        title: 'Real-time Applications',
        description:
          'Professional real-time applications solutions tailored to your business needs.',
      },
      {
        id: 'node-s2',
        title: 'RESTful API Development',
        description:
          'Professional restful api development solutions tailored to your business needs.',
      },
      {
        id: 'node-s3',
        title: 'Microservices Architecture',
        description:
          'Professional microservices architecture solutions tailored to your business needs.',
      },
      {
        id: 'node-s4',
        title: 'WebSocket Solutions',
        description:
          'Professional websocket solutions tailored to your business needs.',
      },
      {
        id: 'node-s5',
        title: 'Node.js Consulting',
        description:
          'Professional node.js consulting solutions tailored to your business needs.',
      },
      {
        id: 'node-s6',
        title: 'Performance Optimization',
        description:
          'Professional performance optimization solutions tailored to your business needs.',
      },
    ],
    applicationsHeading: 'Where Node.js Development Excels',
    applications: [
      {
        id: 'node-a1',
        title: 'Chat Applications',
        description:
          'Build powerful chat applications using modern Node.js Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'node-a2',
        title: 'Live Streaming Platforms',
        description:
          'Build powerful live streaming platforms using modern Node.js Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'node-a3',
        title: 'Collaborative Tools',
        description:
          'Build powerful collaborative tools using modern Node.js Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
      {
        id: 'node-a4',
        title: 'IoT Applications',
        description:
          'Build powerful iot applications using modern Node.js Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'node-a5',
        title: 'Real-time Dashboards',
        description:
          'Build powerful real-time dashboards using modern Node.js Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'node-a6',
        title: 'High-traffic APIs',
        description:
          'Build powerful high-traffic apis using modern Node.js Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
    ],
    whyChooseHeading: 'Why Choose Us for Node.js Development',
    whyChoose: COMMON_WHY_CHOOSE,
    cta: {
      title: "Don't See the Right Node.js Development Fit?",
      subtitle:
        "Our team builds custom Node.js Development solutions tailored to your needs. Tell us what you're building — we'd love to help.",
      secondaryCta: 'View Our Work',
      primaryCta: 'Get Free Consultation',
    },
  },
  'react-developer': {
    breadcrumb: 'React Development',
    hero: {
      titleLine1: 'Perfect React Development',
      titleHighlight: 'in Lucknow',
      subtitle:
        'Modern React development services for building interactive, responsive, and high-performance user interfaces using the React JavaScript library.',
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'View Portfolio',
      logo: reactLogo,
      logoAlt: 'React Development Logo',
    },
    servicesHeading: 'React Development Services',
    services: [
      {
        id: 'react-s1',
        title: 'Single Page Applications',
        description:
          'Professional single page applications solutions tailored to your business needs.',
      },
      {
        id: 'react-s2',
        title: 'Component-based Architecture',
        description:
          'Professional component-based architecture solutions tailored to your business needs.',
      },
      {
        id: 'react-s3',
        title: 'React Native Mobile Apps',
        description:
          'Professional react native mobile apps solutions tailored to your business needs.',
      },
      {
        id: 'react-s4',
        title: 'State Management',
        description:
          'Professional state management solutions tailored to your business needs.',
      },
      {
        id: 'react-s5',
        title: 'Server-side Rendering',
        description:
          'Professional server-side rendering solutions tailored to your business needs.',
      },
      {
        id: 'react-s6',
        title: 'Performance Optimization',
        description:
          'Professional performance optimization solutions tailored to your business needs.',
      },
    ],
    applicationsHeading: 'Where React Development Excels',
    applications: [
      {
        id: 'react-a1',
        title: 'Interactive Web Applications',
        description:
          'Build powerful interactive web applications using modern React Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'react-a2',
        title: 'Progressive Web Apps (PWA)',
        description:
          'Build powerful progressive web apps (pwa) using modern React Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'react-a3',
        title: 'Dashboard & Analytics',
        description:
          'Build powerful dashboard & analytics using modern React Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
      {
        id: 'react-a4',
        title: 'Social Media Platforms',
        description:
          'Build powerful social media platforms using modern React Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'react-a5',
        title: 'E-commerce Frontends',
        description:
          'Build powerful e-commerce frontends using modern React Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'react-a6',
        title: 'Mobile Applications',
        description:
          'Build powerful mobile applications using modern React Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
    ],
    whyChooseHeading: 'Why Choose Us for React Development',
    whyChoose: COMMON_WHY_CHOOSE,
    cta: {
      title: "Don't See the Right React Development Fit?",
      subtitle:
        "Our team builds custom React Development solutions tailored to your needs. Tell us what you're building — we'd love to help.",
      secondaryCta: 'View Our Work',
      primaryCta: 'Get Free Consultation',
    },
  },
  'python-developer': {
    breadcrumb: 'Python Development',
    hero: {
      titleLine1: 'Trusted Python Development',
      titleHighlight: 'in Lucknow',
      subtitle:
        'Versatile Python development services for building AI/ML applications, data solutions, web applications, and automation scripts.',
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'View Portfolio',
      logo: pythonLogo,
      logoAlt: 'Python Development Logo',
    },
    servicesHeading: 'Python Development Services',
    services: [
      {
        id: 'py-s1',
        title: 'Web Development (Django/Flask)',
        description:
          'Professional web development (django/flask) solutions tailored to your business needs.',
      },
      {
        id: 'py-s2',
        title: 'AI & Machine Learning',
        description:
          'Professional ai & machine learning solutions tailored to your business needs.',
      },
      {
        id: 'py-s3',
        title: 'Data Analysis & Visualization',
        description:
          'Professional data analysis & visualization solutions tailored to your business needs.',
      },
      {
        id: 'py-s4',
        title: 'Automation Scripts',
        description:
          'Professional automation scripts solutions tailored to your business needs.',
      },
      {
        id: 'py-s5',
        title: 'API Development',
        description:
          'Professional api development solutions tailored to your business needs.',
      },
      {
        id: 'py-s6',
        title: 'Scientific Computing',
        description:
          'Professional scientific computing solutions tailored to your business needs.',
      },
    ],
    applicationsHeading: 'Where Python Development Excels',
    applications: [
      {
        id: 'py-a1',
        title: 'AI-powered Applications',
        description:
          'Build powerful ai-powered applications using modern Python Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'py-a2',
        title: 'Data Processing Pipelines',
        description:
          'Build powerful data processing pipelines using modern Python Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'py-a3',
        title: 'Machine Learning Models',
        description:
          'Build powerful machine learning models using modern Python Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
      {
        id: 'py-a4',
        title: 'Web Applications',
        description:
          'Build powerful web applications using modern Python Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'py-a5',
        title: 'Automation Tools',
        description:
          'Build powerful automation tools using modern Python Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'py-a6',
        title: 'Scientific Research Apps',
        description:
          'Build powerful scientific research apps using modern Python Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
    ],
    whyChooseHeading: 'Why Choose Us for Python Development',
    whyChoose: COMMON_WHY_CHOOSE,
    cta: {
      title: "Don't See the Right Python Development Fit?",
      subtitle:
        "Our team builds custom Python Development solutions tailored to your needs. Tell us what you're building — we'd love to help.",
      secondaryCta: 'View Our Work',
      primaryCta: 'Get Free Consultation',
    },
  },
  'flutter-developer': {
    breadcrumb: 'Flutter Development',
    hero: {
      titleLine1: 'Professional Flutter Development',
      titleHighlight: 'in Lucknow',
      subtitle:
        'Cross-platform Flutter development services for building beautiful, natively compiled mobile applications for iOS and Android from a single codebase.',
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'View Portfolio',
      logo: flutterLogo,
      logoAlt: 'Flutter Development Logo',
    },
    servicesHeading: 'Flutter Development Services',
    services: [
      {
        id: 'flu-s1',
        title: 'Cross-platform Mobile Apps',
        description:
          'Professional cross-platform mobile apps solutions tailored to your business needs.',
      },
      {
        id: 'flu-s2',
        title: 'Custom UI/UX Design',
        description:
          'Professional custom ui/ux design solutions tailored to your business needs.',
      },
      {
        id: 'flu-s3',
        title: 'Native Performance',
        description:
          'Professional native performance solutions tailored to your business needs.',
      },
      {
        id: 'flu-s4',
        title: 'Widget Development',
        description:
          'Professional widget development solutions tailored to your business needs.',
      },
    ],
    applicationsHeading: 'Where Flutter Development Excels',
    applications: [
      {
        id: 'flu-a1',
        title: 'Business Mobile Apps',
        description:
          'Build powerful business mobile apps using modern Flutter Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'flu-a2',
        title: 'E-commerce Mobile Apps',
        description:
          'Build powerful e-commerce mobile apps using modern Flutter Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'flu-a3',
        title: 'Social Media Apps',
        description:
          'Build powerful social media apps using modern Flutter Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
      {
        id: 'flu-a4',
        title: 'On-demand Service Apps',
        description:
          'Build powerful on-demand service apps using modern Flutter Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'flu-a5',
        title: 'Healthcare Apps',
        description:
          'Build powerful healthcare apps using modern Flutter Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'flu-a6',
        title: 'Educational Apps',
        description:
          'Build powerful educational apps using modern Flutter Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
    ],
    whyChooseHeading: 'Why Choose Us for Flutter Development',
    whyChoose: COMMON_WHY_CHOOSE,
    cta: {
      title: "Don't See the Right Flutter Development Fit?",
      subtitle:
        "Our team builds custom Flutter Development solutions tailored to your needs. Tell us what you're building — we'd love to help.",
      secondaryCta: 'View Our Work',
      primaryCta: 'Get Free Consultation',
    },
  },
  'business-development': {
    breadcrumb: 'Business Development',
    hero: {
      titleLine1: 'Strategic Business Development',
      titleHighlight: 'in Lucknow',
      subtitle:
        'Comprehensive business development services to help startups and enterprises grow, scale, and achieve their business objectives.',
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'View Portfolio',
      logo: businessDevLogo,
      logoAlt: 'Business Development Illustration',
    },
    servicesHeading: 'Business Development Services',
    services: [
      {
        id: 'bd-s1',
        title: 'Business Strategy Consulting',
        description:
          'Professional business strategy consulting solutions tailored to your business needs.',
      },
      {
        id: 'bd-s2',
        title: 'Market Research & Analysis',
        description:
          'Professional market research & analysis solutions tailored to your business needs.',
      },
      {
        id: 'bd-s3',
        title: 'Startup Advisory',
        description:
          'Professional startup advisory solutions tailored to your business needs.',
      },
      {
        id: 'bd-s4',
        title: 'Growth Hacking',
        description:
          'Professional growth hacking solutions tailored to your business needs.',
      },
    ],
    applicationsHeading: 'Where Business Development Excels',
    applications: [
      {
        id: 'bd-a1',
        title: 'Startup Launch Strategy',
        description:
          'Build powerful startup launch strategy using modern Business Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'bd-a2',
        title: 'Market Expansion',
        description:
          'Build powerful market expansion using modern Business Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'bd-a3',
        title: 'Business Model Optimization',
        description:
          'Build powerful business model optimization using modern Business Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
    ],
    whyChooseHeading: 'Why Choose Us for Business Development',
    whyChoose: COMMON_WHY_CHOOSE,
    cta: {
      title: "Don't See the Right Business Development Fit?",
      subtitle:
        "Our team builds custom Business Development solutions tailored to your needs. Tell us what you're building — we'd love to help.",
      secondaryCta: 'View Our Work',
      primaryCta: 'Get Free Consultation',
    },
  },
  'dotnet-developer': {
    breadcrumb: '.NET Development',
    hero: {
      titleLine1: 'Certified .NET Development',
      titleHighlight: 'in Lucknow',
      subtitle:
        'Enterprise-grade .NET development services for building secure, scalable, and high-performance applications using Microsoft technologies.',
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'View Portfolio',
      logo: dotnetLogo,
      logoAlt: '.NET Development Logo',
    },
    servicesHeading: '.NET Development Services',
    services: [
      {
        id: 'net-s1',
        title: 'Custom .NET Applications',
        description:
          'Professional custom .net applications solutions tailored to your business needs.',
      },
      {
        id: 'net-s2',
        title: 'ASP.NET Web Development',
        description:
          'Professional asp.net web development solutions tailored to your business needs.',
      },
      {
        id: 'net-s3',
        title: 'Enterprise Solutions',
        description:
          'Professional enterprise solutions tailored to your business needs.',
      },
      {
        id: 'net-s4',
        title: 'Cloud Integration',
        description:
          'Professional cloud integration solutions tailored to your business needs.',
      },
      {
        id: 'net-s5',
        title: 'Legacy System Modernization',
        description:
          'Professional legacy system modernization solutions tailored to your business needs.',
      },
      {
        id: 'net-s6',
        title: '.NET Migration Services',
        description:
          'Professional .net migration services solutions tailored to your business needs.',
      },
    ],
    applicationsHeading: 'Where .NET Development Excels',
    applications: [
      {
        id: 'net-a1',
        title: 'Enterprise Applications',
        description:
          'Build powerful enterprise applications using modern .NET Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'net-a2',
        title: 'Healthcare Systems',
        description:
          'Build powerful healthcare systems using modern .NET Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'net-a3',
        title: 'Financial Applications',
        description:
          'Build powerful financial applications using modern .NET Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
      {
        id: 'net-a4',
        title: 'Government Solutions',
        description:
          'Build powerful government solutions using modern .NET Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'net-a5',
        title: 'Legacy System Upgrades',
        description:
          'Build powerful legacy system upgrades using modern .NET Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'net-a6',
        title: 'Cloud-native Applications',
        description:
          'Build powerful cloud-native applications using modern .NET Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
    ],
    whyChooseHeading: 'Why Choose Us for .NET Development',
    whyChoose: COMMON_WHY_CHOOSE,
    cta: {
      title: "Don't See the Right .NET Development Fit?",
      subtitle:
        "Our team builds custom .NET Development solutions tailored to your needs. Tell us what you're building — we'd love to help.",
      secondaryCta: 'View Our Work',
      primaryCta: 'Get Free Consultation',
    },
  },
  'android-developer': {
    breadcrumb: 'Android Development',
    hero: {
      titleLine1: 'Leading Android Development',
      titleHighlight: 'in Lucknow',
      subtitle:
        'Professional Android development services for building native, high-performance mobile applications for the Android platform.',
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'View Portfolio',
      logo: androidLogo,
      logoAlt: 'Android Development Logo',
    },
    servicesHeading: 'Android Development Services',
    services: [
      {
        id: 'and-s1',
        title: 'Native Android Apps',
        description:
          'Professional native android apps solutions tailored to your business needs.',
      },
      {
        id: 'and-s2',
        title: 'Kotlin & Java Development',
        description:
          'Professional kotlin & java development solutions tailored to your business needs.',
      },
      {
        id: 'and-s3',
        title: 'UI/UX Design',
        description:
          'Professional ui/ux design solutions tailored to your business needs.',
      },
      {
        id: 'and-s4',
        title: 'App Testing & QA',
        description:
          'Professional app testing & qa solutions tailored to your business needs.',
      },
    ],
    applicationsHeading: 'Where Android Development Excels',
    applications: [
      {
        id: 'and-a1',
        title: 'Consumer Mobile Apps',
        description:
          'Build powerful consumer mobile apps using modern Android Development technologies and best practices.',
        iconBg: 'bg-blue-600 text-white',
      },
      {
        id: 'and-a2',
        title: 'Enterprise Mobile Solutions',
        description:
          'Build powerful enterprise mobile solutions using modern Android Development technologies and best practices.',
        iconBg: 'bg-emerald-500 text-white',
      },
      {
        id: 'and-a3',
        title: 'E-commerce Apps',
        description:
          'Build powerful e-commerce apps using modern Android Development technologies and best practices.',
        iconBg: 'bg-amber-500 text-white',
      },
    ],
    whyChooseHeading: 'Why Choose Us for Android Development',
    whyChoose: COMMON_WHY_CHOOSE,
    cta: {
      title: "Don't See the Right Android Development Fit?",
      subtitle:
        "Our team builds custom Android Development solutions tailored to your needs. Tell us what you're building — we'd love to help.",
      secondaryCta: 'View Our Work',
      primaryCta: 'Get Free Consultation',
    },
  },
};
