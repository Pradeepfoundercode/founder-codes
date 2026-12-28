import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';
import DevelopmentProcess from '../components/common/DevelopmentProcess';
import Icon from '../components/common/Icon';
import SEO from '../components/seo/SEO';
import { TECHNOLOGY_PAGES } from '../constants/technologyPagesData';

const silkyEase = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay, ease: silkyEase },
  }),
};

const fadeRight = {
  hidden: { opacity: 0, x: 44 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.95, delay, ease: silkyEase },
  }),
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

const smoothCard = {
  hidden: { opacity: 0, y: 22, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: silkyEase },
  },
};

const viewportConfig = { once: false, amount: 0.12 };

function TechnologyDetail({ slug: propSlug }) {
  const { slug: paramSlug } = useParams();
  const activeSlug = propSlug || paramSlug || 'php-developer';
  const data =
    TECHNOLOGY_PAGES[activeSlug] || TECHNOLOGY_PAGES['php-developer'];

  const {
    hero,
    breadcrumb,
    servicesHeading,
    services,
    applicationsHeading,
    applications,
    whyChooseHeading,
    whyChoose,
    cta,
  } = data;

  return (
    <div key={activeSlug} className="overflow-x-clip bg-page-bg">
      <SEO
        title={`${breadcrumb} | Founder Code`}
        description={hero.description}
        path={`/technology/${activeSlug}`}
      />
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: silkyEase }}
      >
        <Breadcrumb
          current={breadcrumb}
          parent={{ label: 'Services', to: '/services' }}
          className="pt-5 pb-1"
        />
      </motion.div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-6 lg:pt-4 lg:pb-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.08}
                className="mb-4 text-3xl leading-[1.1] font-semibold text-heading md:text-4xl lg:text-[47px]"
              >
                {hero.titleLine1}
                <span className="block text-accent-green">
                  {hero.titleHighlight}
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.2}
                className="mb-[31px] max-w-lg text-base leading-relaxed font-medium text-gray-600"
              >
                {hero.subtitle}
              </motion.p>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.32}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <motion.div
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3, ease: silkyEase }}
                >
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-btn-bg px-7 py-2.5 text-base font-semibold text-white transition-colors duration-300 hover:bg-blue-700"
                  >
                    <span>{hero.primaryCta}</span>
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3, ease: silkyEase }}
                >
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-7 py-2 text-base font-semibold text-heading transition-colors duration-300 hover:border-btn-bg hover:bg-btn-bg hover:text-white"
                  >
                    <span>{hero.secondaryCta}</span>
                    <span className="ml-2 flex h-4 w-4 items-center justify-center rounded-full border border-current">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="ml-0.5 h-3 w-3"
                        aria-hidden="true"
                      >
                        <polygon points="6 3 20 12 6 21 6 3" />
                      </svg>
                    </span>
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Technology Logo */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="hidden justify-center lg:col-span-5 lg:flex lg:-translate-x-6 lg:-translate-y-4 lg:justify-end"
            >
              <motion.img
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.9,
                }}
                src={hero.logo}
                alt={hero.logoAlt}
                className="max-h-44 w-auto object-contain sm:max-h-52"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 1: WHAT WE OFFER */}
      <section className="bg-white pt-5 pb-6 lg:pt-6 lg:pb-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <p className="text-[13px] font-bold tracking-widest text-blue-600 uppercase">
              WHAT WE OFFER
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold text-heading sm:text-3xl">
              {servicesHeading}
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2"
          >
            {services.map((srv) => (
              <motion.div
                key={srv.id}
                variants={smoothCard}
                whileHover={{
                  y: -3,
                  transition: { duration: 0.25, ease: silkyEase },
                }}
                className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-slate-50/60 p-5 shadow-2xs transition-colors duration-250 hover:border-emerald-200 hover:bg-white hover:shadow-sm hover:shadow-blue-100"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-green text-white">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-heading">
                    {srv.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                    {srv.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 2: APPLICATIONS */}
      <section className="bg-slate-50/70 pt-5 pb-6 lg:pt-6 lg:pb-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              APPLICATIONS
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold text-heading sm:text-3xl">
              {applicationsHeading}
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {applications.map((app) => (
              <motion.article
                key={app.id}
                variants={smoothCard}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-2xs transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
                  transition={{ duration: 0.45, ease: silkyEase }}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${app.iconBg}`}
                >
                  <Icon name="layers" className="h-5 w-5" />
                </motion.div>
                <h3 className="mt-4 text-base font-semibold text-heading">
                  {app.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                  {app.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 3: WHY FOUNDERCODE */}
      <section className="bg-white pt-5 pb-5 lg:pt-6 lg:pb-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              WHY FOUNDER CODE
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold text-heading sm:text-3xl">
              {whyChooseHeading}
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {whyChoose.map((item) => (
              <motion.article
                key={item.id}
                variants={smoothCard}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="flex flex-col items-center rounded-xl border border-slate-100 bg-white p-6 text-center shadow-2xs transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
                  transition={{ duration: 0.45, ease: silkyEase }}
                  className={`flex h-13 w-13 items-center justify-center rounded-xl ${item.iconBg}`}
                >
                  <Icon name={item.icon} className="h-6 w-6" />
                </motion.div>
                <h3 className="mt-4 text-base font-semibold text-heading">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 4: OUR DEVELOPMENT PROCESS */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        <DevelopmentProcess sectionClassName="bg-white pt-4 pb-8 lg:pt-5 lg:pb-10" />
      </motion.div>

      {/* Section 5: Bottom Gradient CTA Banner */}
      <section className="bg-white pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: silkyEase }}
            className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-600 to-emerald-500 px-6 py-6 text-center text-white shadow-lg sm:px-8 md:flex-row md:items-center md:gap-5 md:py-5 md:text-left lg:gap-6"
          >
            <div className="flex flex-col items-center gap-4 md:flex-row md:items-center">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur-sm md:flex md:h-16 md:w-16 lg:h-20 lg:w-20"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-sparkles h-12 w-12 text-white/90"
                  aria-hidden="true"
                >
                  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                  <path d="M20 3v4" />
                  <path d="M22 5h-4" />
                  <path d="M4 17v2" />
                  <path d="M5 18H3" />
                </svg>
              </motion.div>
              <div>
                <h2 className="text-xl font-bold sm:text-2xl md:text-lg lg:text-xl xl:text-2xl">{cta.title}</h2>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-blue-50 md:text-xs lg:text-sm">
                  {cta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 md:shrink-0">
              <motion.div
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: silkyEase }}
              >
                <Link
                  to="/portfolio"
                  className="inline-flex items-center rounded-full border border-white/60 px-5 py-2.5 text-xs font-semibold text-white"
                >
                  {cta.secondaryCta}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: silkyEase }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-btn-bg shadow-sm"
                >
                  {cta.primaryCta}
                  <Icon name="arrowRight" className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default TechnologyDetail;