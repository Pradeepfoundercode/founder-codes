import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import DevelopmentProcess from '../components/common/DevelopmentProcess';
import Icon from '../components/common/Icon';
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

const viewportConfig = { once: true, amount: 0.12 };

function TechnologyDetail({ slug: propSlug }) {
  const { slug: paramSlug } = useParams();
  const data =
    TECHNOLOGY_PAGES[propSlug || paramSlug] || TECHNOLOGY_PAGES['php-developer'];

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
    <div className="overflow-x-clip bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50/70 to-white pt-3 pb-12 lg:pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: silkyEase }}
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs shadow-2xs"
          >
            <Link
              to="/"
              className="font-medium text-slate-500 transition hover:text-blue-600"
            >
              Home
            </Link>
            <span className="text-slate-400" aria-hidden="true">
              ›
            </span>
            <Link
              to="/services"
              className="font-medium text-slate-500 transition hover:text-blue-600"
            >
              Services
            </Link>
            <span className="text-slate-400" aria-hidden="true">
              ›
            </span>
            <span className="font-semibold text-heading">{breadcrumb}</span>
          </motion.nav>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.08}
                className="text-3xl font-bold tracking-tight text-heading sm:text-4xl lg:text-[42px] lg:leading-tight"
              >
                {hero.titleLine1}
                <span className="mt-0.5 block text-accent-green">
                  {hero.titleHighlight}
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.2}
                className="mt-4 max-w-xl text-sm leading-relaxed text-brand-muted sm:text-[15px]"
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
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.25, ease: silkyEase }}
                >
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors duration-250 hover:bg-blue-700 sm:text-sm"
                  >
                    {hero.primaryCta}
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.25, ease: silkyEase }}
                >
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-heading transition-colors duration-250 hover:border-blue-400 hover:text-blue-600 sm:text-sm"
                  >
                    {hero.secondaryCta}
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
              className="flex justify-center lg:col-span-5 lg:justify-end"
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
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              WHAT WE OFFER
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              {servicesHeading}
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2"
          >
            {services.map((srv) => (
              <motion.div
                key={srv.id}
                variants={smoothCard}
                whileHover={{
                  y: -3,
                  transition: { duration: 0.25, ease: silkyEase },
                }}
                className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-slate-50/60 p-5 shadow-2xs transition-colors duration-250 hover:border-emerald-200 hover:bg-white hover:shadow-sm"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-green text-white">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-heading">
                    {srv.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                    {srv.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 2: APPLICATIONS */}
      <section className="bg-slate-50/70 py-12 lg:py-14">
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
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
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
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-2xs transition-shadow duration-300 hover:shadow-md"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
                  transition={{ duration: 0.45, ease: silkyEase }}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${app.iconBg}`}
                >
                  <Icon name="layers" className="h-5 w-5" />
                </motion.div>
                <h3 className="mt-4 text-sm font-bold text-heading sm:text-base">
                  {app.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                  {app.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 3: WHY FOUNDERCODE */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              WHY FOUNDERCODE
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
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
                className="flex flex-col items-center rounded-xl border border-slate-100 bg-white p-6 text-center shadow-2xs transition-shadow duration-300 hover:shadow-md"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
                  transition={{ duration: 0.45, ease: silkyEase }}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconBg}`}
                >
                  <Icon name={item.icon} className="h-5 w-5" />
                </motion.div>
                <h3 className="mt-4 text-sm font-bold text-heading">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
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
        <DevelopmentProcess />
      </motion.div>

      {/* Section 5: Bottom Gradient CTA Banner */}
      <section className="bg-white pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: silkyEase }}
            className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 p-7 text-white shadow-lg sm:p-10 lg:flex-row lg:items-center"
          >
            <div className="flex items-start gap-4">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white"
              >
                <Icon name="sparkles" className="h-6 w-6" />
              </motion.div>
              <div>
                <h2 className="text-xl font-bold sm:text-2xl">{cta.title}</h2>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-blue-50 sm:text-sm">
                  {cta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
              <motion.div
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: silkyEase }}
              >
                <Link
                  to="/portfolio"
                  className="inline-flex items-center rounded-full border border-white/60 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  {cta.secondaryCta}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: silkyEase }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50"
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