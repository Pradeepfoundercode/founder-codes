import homeBanner from '../assets/achat/homeBanner.jpeg';
import adminBanner from '../assets/achat/admin_banner.png';
import screen2 from '../assets/achat/2.svg';
import screen3 from '../assets/achat/3.svg';
import screen4 from '../assets/achat/4.svg';
import screen5 from '../assets/achat/5.svg';
import screen6 from '../assets/achat/6.svg';
import screen7 from '../assets/achat/7.svg';

export const ACHAT_IMAGES = {
  homeBanner,
  adminBanner,
};

export const PREFIX_MAP = {
  top: 'Top',
  best: 'Best',
  leading: 'Leading',
  trusted: 'Trusted',
  popular: 'Popular',
  premier: 'Premier',
};

export const CITY_MAP = {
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

function formatTitleCase(str) {
  return str
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function parseAchatSlug(slug) {
  if (!slug) return { prefix: 'Top', city: 'Noida' };
  const lower = slug.toLowerCase();
  const match = lower.match(
    /^(?:([a-z]+)-)?achat-mobile-app-dev(?:e)?lopment-company(?:-in-([a-z-]+))?$/
  );
  if (!match) return { prefix: 'Top', city: 'Noida' };
  const [, rawPrefix, rawCity] = match;
  const prefix = rawPrefix
    ? PREFIX_MAP[rawPrefix] || formatTitleCase(rawPrefix)
    : 'Top';
  const city = rawCity
    ? CITY_MAP[rawCity] || formatTitleCase(rawCity)
    : 'Noida';
  return { prefix, city };
}

export const WHY_CHOOSE_POINTS = [
  {
    title: '🎧 Custom Voice Chat Apps',
    desc: 'Built from scratch to match your unique brand identity and feature needs.',
  },
  {
    title: '🌐 Cross-Platform Solutions',
    desc: 'Seamless performance on Android, iOS, and hybrid platforms',
  },
  {
    title: '🔒 Secure & Scalable Architecture',
    desc: 'Built with advanced technologies like LiveKit, Agora, and WebRTC for stable, low-latency communication.',
  },
  {
    title: '🎨 User-Friendly Design',
    desc: 'Engaging UI/UX for smooth, interactive voice experiences.',
  },
  {
    title: '💬 Real-Time Communication',
    desc: 'High-quality voice rooms, channels, and chat options',
  },
  {
    title: '📊 Analytics & Insights',
    desc: 'Track usage, engagement, and monetization in real time.',
  },
];

export const APP_SCREENS = [
  { id: 's2', src: screen2, alt: 'Achat Live Voice Room' },
  { id: 's3', src: screen3, alt: 'Achat Group Voice Chat' },
  { id: 's4', src: screen4, alt: 'Achat Game Party' },
  { id: 's5', src: screen5, alt: 'Achat Room Party' },
  { id: 's6', src: screen6, alt: 'Achat Social Feed' },
  { id: 's7', src: screen7, alt: 'Achat Gift Effect' },
];

export const CORE_FEATURES = [
  {
    icon: '🎧',
    title: 'Live Voice Chat Rooms',
    desc: 'The user can search for their desired product by entering the product details in the search tab.',
  },
  {
    icon: '🗣️',
    title: 'Community Groups & Topics',
    desc: 'Build rooms based on interests, language, or region.',
  },
  {
    icon: '👤',
    title: 'Profile Verification & Security',
    desc: 'Voice or selfie verification for authenticity.',
  },
  {
    icon: '💎',
    title: 'Virtual Gifts & In-App Purchases',
    desc: 'Earn through diamonds, gifts, and memberships.',
  },
  {
    icon: '📸',
    title: 'Moments Sharing',
    desc: 'Share pictures, posts, or short videos within the community.',
  },
  {
    icon: '💳',
    title: 'Online Payment',
    desc: 'Multiple payment options like UPI, debit/credit cards, and net banking are available.',
  },
  {
    icon: '🎮',
    title: 'Interactive Games',
    desc: 'Built-in fun games like Truth or Dare, Ludo, and PK battles.',
  },
  {
    icon: '🔔',
    title: 'Push Notifications',
    desc: 'Stay connected with room invites and event updates.',
  },
  {
    icon: '📈',
    title: 'Admin Dashboard',
    desc: 'Manage users, analytics, and live rooms with full control.',
  },
];

export const VOICE_APP_HIGHLIGHTS = [
  {
    icon: '🧠',
    text: 'AI-powered natural language understanding for smooth, human-like conversations',
  },
  {
    icon: '🔍',
    text: 'Smart intent detection with contextual awareness and memory retention',
  },
  {
    icon: '📦',
    text: 'Voice-to-text and text-to-speech conversion for hands-free communication',
  },
  {
    icon: '📱',
    text: 'Real-time conversation syncing across mobile and desktop devices',
  },
  {
    icon: '🛒',
    text: 'Customizable chat personalities and voice tones to match user preferences',
  },
  {
    icon: '💳',
    text: 'Seamless integration with productivity tools like calendars and reminders',
  },
  {
    icon: '💬',
    text: 'Instant voice or text messaging with emotion-aware AI responses',
  },
  {
    icon: '🎁',
    text: 'Interactive conversation games, daily tips, and AI challenges for engagement',
  },
  {
    icon: '🔁',
    text: 'Continuous learning engine that adapts to your voice style and preferences',
  },
  {
    icon: '⏰',
    text: 'Voice reminders and smart notifications triggered by your spoken commands',
  },
];

export const ADMIN_FEATURES = [
  'Powerful Dashboard Get a complete overview of your app’s performance — active users, live rooms, engagement rates, and revenue — all in one place.',
  'User Management Add, edit, or remove users. Manage user profiles, verification status, reported accounts, and blocked users easily',
  'Room & Channel Management Create, edit, or delete public and private voice rooms. Assign moderators, manage hosts, and monitor live conversations in real time.',
  'Real-Time Monitoring Track live voice sessions, moderate inappropriate content, and manage live reports or rule violations instantly.',
  'Content Moderation & Reporting Review user-generated content, handle flagged media or chat messages, and ensure community safety through in-app reporting tools.',
  'Payment & Wallet Management Monitor virtual coin purchases, manage wallet balances, handle withdrawals, and track transaction history.',
  'Gifts & Coins Management Define virtual gifts, coin packages, and in-app purchase rates. Adjust pricing and monitor gifting activity.',
  'Push Notifications & Announcements Send global or targeted notifications, announcements, and promotional offers to users.',
  'Roles & Permissions Control Create custom admin roles (Super Admin, Moderator, Finance Admin) with specific access permissions.',
  'Event & Game Management Launch live events, contests, or games like Ludo or PK battles, and manage participation and leaderboards.',
  'Data Analytics & Insights Get advanced reports on user behavior, voice room usage, daily engagement, retention rate, and revenue growth.',
  'Ads & Monetization Control Manage ad placements, promotional banners, and in-app advertisement campaigns for additional income.',
  'VIP Membership Management Control VIP tiers, subscription packages, privileges, and renewals',
  'Feedback & Support Management Track user feedback, handle complaints, and manage support tickets efficiently.',
  'Security & Compliance Tools Enable two-factor authentication, activity logging, and data encryption to ensure platform integrity and safety.',
];

export const POPULAR_CATEGORIES = [
  { icon: '🏢', title: 'Society Management' },
  { icon: '🛒', title: 'E-commerce & Food Delivery' },
  { icon: '🍽️', title: 'Restaurant Management' },
  { icon: '🚕', title: 'Taxi & Transportation' },
  { icon: '🛍️', title: 'E-commerce Store' },
  { icon: '🏋️', title: 'Fitness & Gym' },
  { icon: '🏠', title: 'Marketplace' },
  { icon: '🅿️', title: 'Parking Finder' },
  { icon: '🗑️', title: 'Garbage Collection' },
  { icon: '📱', title: 'Social Media App' },
  { icon: '❤️', title: 'Dating App' },
  { icon: '👨‍⚕️', title: 'Doctors & Healthcare' },
  { icon: '⌚', title: 'Wearable App Development' },
  { icon: '🎬', title: 'OTT App Development' },
];

export const DEV_PROCESS = [
  {
    step: '01',
    title: 'Plan',
    desc: 'We start by outlining the vision of the voice chat application — defining goals, audience, and the AI interaction style that fits the product purpose.',
  },
  {
    step: '02',
    title: 'Preparation',
    desc: 'Identify required technologies such as NLP engines, voice recognition APIs, and cloud communication platforms. Prepare data sources and voice models.',
  },
  {
    step: '03',
    title: 'Analyse',
    desc: 'Analyze user intent, conversation flows, and emotional tone to design an AI that understands natural speech and responds contextually in real time.',
  },
  {
    step: '04',
    title: 'Prototype',
    desc: 'Build an early conversational prototype that simulates live dialogues — testing how users speak, pause, and interact with the AI assistant.',
  },
  {
    step: '05',
    title: 'Design',
    desc: 'Create the user experience for both voice and text interactions. Focus on intuitive conversation design, tone of voice, and accessibility.',
  },
  {
    step: '06',
    title: 'Develop',
    desc: 'Our developers integrate speech recognition, AI processing, and response generation modules to build a smart, responsive voice chat engine.',
  },
  {
    step: '07',
    title: 'Test & Release',
    desc: 'We perform voice latency, tone accuracy, and context retention tests before publishing the app across web, Android, and iOS platforms.',
  },
  {
    step: '08',
    title: 'Maintain',
    desc: 'Continuous improvement through AI learning updates, new language model integrations, and regular maintenance for performance optimization.',
  },
];

export const TECH_STACK = ['Android', 'iOS', 'Flutter', 'React Native'];

export const COST_FACTORS = [
  {
    icon: '✔⭐',
    title: 'Features',
    desc: 'The more advanced features you include — like voice recognition, real-time translation, or smart memory — the higher the development cost.',
  },
  {
    icon: '⭐⭐⭐',
    title: 'Complexity',
    desc: 'The complexity of AI algorithms, conversation flow logic, and backend integration significantly impacts the total project cost.',
  },
  {
    icon: '💻',
    title: 'Technology Stack',
    desc: 'Choosing between technologies like OpenAI APIs, Whisper, TensorFlow, or cloud-based NLP services can influence both performance and budget.',
  },
  {
    icon: '💻',
    title: 'Development Team',
    desc: 'Costs vary based on the expertise of the development team — from AI engineers and backend developers to UX designers and voice UX specialists.',
  },
  {
    icon: '📍',
    title: 'Location',
    desc: 'Development costs differ by region — building your app in North America, Europe, or Asia can change the total investment substantially.',
  },
  {
    icon: '✅',
    title: 'Quality Assurance',
    desc: 'Testing voice accuracy, latency, emotion detection, and overall conversation flow ensures a flawless experience and affects QA expenses.',
  },
];

export const ACHAT_FAQS = [
  {
    q: 'What makes your voice chat app development services unique?',
    a: 'We specialize in building intelligent, human-like voice chat applications that use advanced AI, NLP, and speech recognition to deliver seamless, real-time communication experiences.',
  },
  {
    q: 'How can a voice chat app help my business grow?',
    a: 'Voice chat apps improve customer engagement, streamline support processes, and add modern communication options to your platform — increasing retention and user satisfaction.',
  },
  {
    q: 'How much does it cost to develop a voice chat application?',
    a: 'The cost depends on AI capabilities, voice processing quality, integration needs, and design complexity. Contact us for a customized project estimate.',
  },
  {
    q: 'How long does it take to build a voice chat app?',
    a: 'Development timelines typically range from 6–10 weeks, depending on feature depth, design requirements, and third-party API integrations.',
  },
  {
    q: 'Do you provide post-launch maintenance and updates?',
    a: 'Yes, we offer continuous monitoring, maintenance, and performance optimization to ensure your voice chat app stays updated and reliable.',
  },
  {
    q: 'Will you assist in publishing the app to app stores?',
    a: 'Absolutely! We help you deploy your voice chat application on Google Play, App Store, and web platforms, ensuring compliance with all guidelines.',
  },
  {
    q: 'Can the voice chat app be upgraded or customized later?',
    a: 'Yes, our architecture supports scalability — allowing future integrations such as emotion detection, multilingual support, or AI assistant upgrades.',
  },
];
