import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';
import CtaBanner from '../components/common/CtaBanner';
import DevelopmentProcess from '../components/common/DevelopmentProcess';
import Icon from '../components/common/Icon';
import SEO from '../components/seo/SEO';
import { SEO_DATA } from '../constants/seoData';

const offerings = [
  {
    title: 'Custom Software Development',
    description: 'End-to-end software solutions with scalability, rich functionality, and an elegant experience for web, desktop, and tablet applications.',
    icon: 'codeXml',
    color: 'bg-rose-50 text-rose-500',
  },
  {
    title: 'Product Engineering',
    description: 'Cloud-native application services for large-scale distributed systems that deliver performance and scalability for custom projects.',
    icon: 'settings',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Enterprise Applications',
    description: 'Secure, integrated applications that connect your business systems, data, teams, and third-party tools.',
    icon: 'trending',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Re-engineering & Migration',
    description: 'Modernize legacy systems, data sources, architecture, and business logic into reliable reusable components.',
    icon: 'layers',
    color: 'bg-amber-50 text-amber-500',
  },
  {
    title: 'QA and Testing',
    description: 'Functional, integration, regression, performance, and user-acceptance testing to ensure dependable releases.',
    icon: 'fileText',
    color: 'bg-violet-50 text-violet-600',
  },
  {
    title: 'Support & Maintenance',
    description: 'Ongoing monitoring, improvements, and maintenance to keep your applications secure and performing at their best.',
    icon: 'headphones',
    color: 'bg-orange-50 text-orange-500',
  },
];

const platforms = [
  { title: 'Web App Development', description: 'Secure, functional, and usable digital products for every modern browser.', icon: 'globe', color: 'bg-violet-600' },
  { title: 'Mobile Development', description: 'Native and hybrid mobile applications that create an impressive experience.', icon: 'smartphone', color: 'bg-emerald-500' },
  { title: 'Cloud', description: 'Cloud-native products that scale, iterate, and deploy rapidly on leading platforms.', icon: 'cloud', color: 'bg-sky-500' },
];

const strengths = [
  ['Top-Notch Software Solutions', 'award', 'bg-blue-600'],
  ['Iterative, Low-Risk Development', 'layers', 'bg-teal-500'],
  ['Best-In-Class Talent', 'users', 'bg-orange-500'],
  ['Cost Efficiency & IPR Protection', 'shield', 'bg-violet-500'],
  ['Ready for Technology Changes', 'zap', 'bg-amber-500'],
  ['Superior Product Quality', 'trophy', 'bg-sky-500'],
];

const industries = ['Automotive', 'Aviation', 'Hospitality & Travel', 'Manufacturing', 'Ecommerce & Retail', 'Media & Entertainment', 'Education & eLearning', 'Public Sector', 'Finance & Banking', 'Real Estate', 'Gaming', 'Healthcare'];
const capabilities = ['AI & Cognitive', 'Business Automation', 'Internet of Things (IoT)', 'Web & Enterprise Portals', 'E-learning & Training', 'Omnichannel E-commerce', 'Marketplace & Collaboration', 'Social Networking Solutions', 'Point of Sale (POS)', 'EMR/EHR Solutions', 'HRM/HRIS Solutions', 'CRM Solutions'];

const rise = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

function SoftwareDevelopment() {
  return (
    <div className="overflow-x-clip bg-page-bg">
      <SEO {...SEO_DATA.softwareDevelopment} />
      <Breadcrumb current="Software Development" className="pt-3.5 pb-1" />

      {/* Intentionally text-led: this hero has no banner image. */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/70 pt-9 pb-10 sm:pt-10 sm:pb-12 lg:pt-11 lg:pb-13">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />
        <motion.div variants={rise} initial="hidden" animate="visible" className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-bold tracking-[0.18em] text-blue-600 uppercase">Software Development</p>
          <h1 className="mt-3 text-[40px] leading-tight font-semibold tracking-tight text-slate-900">Software that moves your business forward.</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Founder Code designs, develops, deploys, and maintains custom software for enterprises and growing businesses—built for real outcomes and sustainable scale.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-btn-bg px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">Start Your Project <Icon name="arrowRight" className="h-4 w-4" /></Link>
            <Link to="/portfolio" className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-600">View Our Work</Link>
          </div>
        </motion.div>
      </section>

      <section className="py-10 lg:py-12">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">What we build</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Full-cycle software development</h2>
            <p className="mt-4 text-slate-600">From ERP and CRM applications to entirely new digital products, our team handles every stage of the software lifecycle.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {offerings.map((item, index) => <motion.article key={item.title} variants={rise} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.15 }} transition={{ delay: index * 0.05 }} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md hover:shadow-blue-100">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}><Icon name={item.icon} className="h-6 w-6" /></div>
              <div><h3 className="text-lg font-bold text-slate-900">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p></div>
            </motion.article>)}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-10 lg:py-12">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <div className="text-center"><p className="text-sm font-bold tracking-widest text-blue-600 uppercase">Our competency</p><h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Cross-platform expertise</h2><p className="mx-auto mt-4 max-w-4xl text-slate-600">We match the right platform and architecture to your product goals, users, and growth plans.</p></div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">{platforms.map((item) => <article key={item.title} className="rounded-xl border border-slate-200 bg-white p-7 text-center shadow-sm"><div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-xl text-white ${item.color}`}><Icon name={item.icon} className="h-7 w-7" /></div><h3 className="mt-5 text-xl font-bold text-slate-900">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p></article>)}</div>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <ListPanel title="Industry Expertise" items={industries} accent="bg-emerald-500" />
            <ListPanel title="Software Development Capabilities" items={capabilities} accent="bg-amber-500" />
          </div>
        </div>
      </section>

      <DevelopmentProcess sectionClassName="bg-white py-10 lg:py-12" eyebrow="HOW WE WORK" title="Agile Development Methodology" />

      <section className="bg-slate-50 py-10 lg:py-12">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8"><div className="text-center"><p className="text-sm font-bold tracking-widest text-blue-600 uppercase">Why Founder Code</p><h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Built around your success</h2><p className="mx-auto mt-4 max-w-4xl text-slate-600">Advanced technology, experienced engineering, and a delivery process that gives your product the care it deserves.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{strengths.map(([title, icon, color]) => <article key={title} className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm"><div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white ${color}`}><Icon name={icon} className="h-6 w-6" /></div><h3 className="font-bold text-slate-900">{title}</h3></article>)}</div></div>
      </section>
      <CtaBanner eyebrow="READY TO START?" title="Let’s build your next software product together." ctaLabel="Get a Free Estimate" />
    </div>
  );
}

function ListPanel({ title, items, accent }) {
  return <article className="overflow-hidden rounded-xl border border-slate-200 bg-white"><h3 className={`${accent} px-5 py-4 text-lg font-bold text-white`}>{title}</h3><ul className="grid sm:grid-cols-2">{items.map((item) => <li key={item} className="border-b border-slate-100 px-5 py-3 text-sm text-slate-700 last:border-b-0">{item}</li>)}</ul></article>;
}

export default SoftwareDevelopment;
