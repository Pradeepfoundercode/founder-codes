import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';
import Icon from '../components/common/Icon';
import SEO from '../components/seo/SEO';
import Achat from './Achat';
import NotFound from './NotFound';
import {
  isValidServiceCitySlug,
  parseServiceCitySlug,
} from '../constants/serviceCityData';

const silkyEase = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay, ease: silkyEase },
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

const OFFERING_ICONS = {
  code: (
    <>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </>
  ),
  layers: (
    <>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
      <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
      <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
    </>
  ),
  shield: (
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  ),
  zap: (
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
  ),
  settings: (
    <>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </>
  ),
};

function ServiceCityPage() {
  const { slug } = useParams();
  const [openFaqId, setOpenFaqId] = useState('faq-1');

  if (
    slug &&
    /^(?:[a-z]+-)?achat-mobile-app-dev(?:e)?lopment-company(?:-in-[a-z-]+)?$/i.test(
      slug
    )
  ) {
    return <Achat />;
  }

  if (!isValidServiceCitySlug(slug)) {
    return <NotFound />;
  }

  const pageData = parseServiceCitySlug(slug);

  const {
    city,
    serviceName,
    hero,
    offerings,
    benefits,
    techStack,
    useCases,
    faqs,
    cta,
  } = pageData;

  return (
    <div key={slug} className="overflow-x-clip bg-page-bg">
      <SEO
        title={`Best ${serviceName} Company in ${city} | Founder Code`}
        description={hero.description}
        path={`/${slug}`}
      />
      <Breadcrumb
        current={serviceName}
        parent={{ label: 'Services', to: '/services' }}
        className="pt-3.5 pb-1"
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 to-white pt-4 pb-7 lg:pb-8">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-20">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.08}
                className="mb-3.5 text-3xl leading-tight font-semibold text-heading md:text-4xl lg:text-[2.75rem]"
              >
                {hero.titleLine1}
                <span className="mt-1.5 block text-accent-green">
                  {hero.titleHighlight}
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.2}
                className="mx-auto mb-8 max-w-3xl text-base leading-normal text-[#6B7280] md:text-lg"
              >
                {hero.subtitle}
              </motion.p>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.32}
                className="flex flex-wrap items-center justify-center gap-3.5"
              >
                <motion.div
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.25, ease: silkyEase }}
                >
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-btn-bg px-7.5 py-2.5 text-base font-semibold text-white shadow-sm transition-colors duration-250 hover:bg-blue-700"
                  >
                    {hero.primaryCta}
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.25, ease: silkyEase }}
                >
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-7.5 py-2 text-base font-semibold text-heading transition-colors duration-300 hover:border-btn-bg hover:bg-btn-bg hover:text-white"
                  >
                    <span>{hero.secondaryCta}</span>
                    <span
                      className="ml-2 flex h-4 w-4 items-center justify-center rounded-full border border-current"
                      aria-hidden="true"
                    >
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
          </div>
        </div>
      </section>

      {/* Section 1: Our Services (6 Cards Grid) */}
      <section className="bg-white pt-7 pb-5 lg:pt-8 lg:pb-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
              OUR SERVICES
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold text-heading md:text-2xl">
              What We Offer in {serviceName}
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {offerings.map((item) => (
              <motion.article
                key={item.id}
                variants={smoothCard}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="group min-h-[195px] rounded-xl border border-slate-100 bg-white p-6 shadow-2xs transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100"
              >
                <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-xl bg-blue-50 transition-all duration-300 group-hover:scale-105 group-hover:bg-blue-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6 text-blue-600 transition-colors duration-300 group-hover:text-white"
                    aria-hidden="true"
                  >
                    {OFFERING_ICONS[item.icon]}
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-heading">
                  {item.title}
                </h3>
                <p className="max-w-[335px] text-sm leading-relaxed text-brand-muted">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 2: Why Choose Us (2-Column Checklist) */}
      <section className="bg-slate-50/70 pt-6 pb-8 lg:pt-7 lg:pb-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
              WHY CHOOSE US
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold text-heading md:text-2xl">
              Benefits of Our {serviceName}
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {benefits.map((benefit) => (
              <motion.div
                key={benefit}
                variants={smoothCard}
                whileHover={{
                  y: -3,
                  transition: { duration: 0.25, ease: silkyEase },
                }}
                className="group flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white px-5 py-4 shadow-2xs transition-colors duration-250 hover:border-emerald-200 hover:shadow-sm hover:shadow-blue-100"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-green/10 transition-colors duration-300 group-hover:bg-accent-green">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5.5 w-5.5 text-accent-green transition-colors duration-300 group-hover:text-white"
                    aria-hidden="true"
                  >
                    <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                    <path d="m9 11 3 3L22 4" />
                  </svg>
                </span>
                <span className="pt-1 text-base leading-relaxed text-[#6B7280]">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 3: Technologies We Use (Pills Strip) */}
      <section className="bg-white pt-4 pb-7 lg:pt-5 lg:pb-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
              TECHNOLOGIES WE USE
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold text-heading md:text-2xl">
              Our Tech Stack
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mx-auto mt-7 grid max-w-[260px] grid-cols-2 justify-items-center gap-2.5 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3"
          >
            {techStack.map((tech) => (
              <motion.div
                key={tech.id}
                variants={smoothCard}
                whileHover={{
                  y: -3,
                  scale: 1.03,
                  transition: { duration: 0.25, ease: silkyEase },
                }}
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4.5 py-2.5 text-[13px] font-semibold text-heading shadow-2xs transition-shadow hover:shadow-sm hover:shadow-blue-100 last:odd:col-span-2"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Icon name={tech.icon} className="h-3.5 w-3.5" />
                </span>
                <span>{tech.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 4: Use Cases (5-Column Cards) */}
      <section className="bg-slate-50/70 pt-7 pb-8 lg:pt-8 lg:pb-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
              USE CASES
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold text-heading md:text-2xl">
              Applications of {serviceName}
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mx-auto mt-8 grid max-w-[1366px] grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 lg:gap-5 xl:grid-cols-5 xl:gap-7"
          >
            {useCases.map((item) => (
              <motion.article
                key={item.id}
                variants={smoothCard}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="group flex min-h-[236px] flex-col justify-between rounded-xl border border-slate-100 bg-white p-[21px] shadow-2xs transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.iconClass}`}
                    >
                      <Icon name={item.icon} className="h-6.5 w-6.5" />
                    </div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5 text-gray-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600"
                      aria-hidden="true"
                    >
                      <path d="M7 7h10v10" />
                      <path d="M7 17 17 7" />
                    </svg>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-2 mb-4 text-[15px] leading-relaxed text-[#6B7280]">
                    {item.description}
                  </p>
                </div>
                <span className="mt-4 text-xs font-semibold text-slate-300">
                  {item.num}
                </span>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 5: Frequently Asked Questions */}
      <section className="bg-white pt-5 pb-10 lg:pt-6 lg:pb-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
              FAQS
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold text-heading md:text-2xl">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mx-auto mt-8 max-w-3xl space-y-3"
          >
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  variants={smoothCard}
                  className={`overflow-hidden rounded-xl border transition-colors duration-250 ${
                    isOpen
                      ? 'border-blue-200 bg-blue-50/40'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left"
                  >
                    <span
                      className={`pr-2 text-base font-medium transition-colors ${
                        isOpen ? 'text-blue-600' : 'text-heading'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-brand-muted'
                      }`}
                    >
                      <svg
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m19.5 8.25-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: silkyEase }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4.5 text-[15px] leading-relaxed text-brand-muted">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Section 6: Bottom Gradient CTA Banner */}
      <section className="bg-white pt-4 pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: silkyEase }}
            className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 p-5 text-white shadow-lg md:flex-row md:items-center md:gap-4 md:px-5 md:py-3.5 lg:gap-5"
          >
            <div className="flex items-start gap-4 md:items-center md:gap-3 lg:gap-4">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur-sm md:flex md:h-12 md:w-12 lg:h-16 lg:w-16"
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
                  className="h-12 w-12 text-white/90 md:h-8 md:w-8 lg:h-12 lg:w-12"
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
                <h2 className="max-w-[580px] text-[19px] font-bold sm:text-[23px] md:text-lg lg:text-xl xl:text-[23px]">
                  {cta.title}
                </h2>
                <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-blue-50 md:text-xs lg:text-[13px] xl:text-[14px]">
                  {cta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col items-center gap-3 md:w-auto md:shrink-0">
              <motion.div
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: silkyEase }}
                className="w-full md:w-auto"
              >
                <Link
                  to="/portfolio"
                  className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-white/70 px-7 py-2.5 text-[15px] font-semibold text-white transition hover:bg-white/10 md:w-auto md:px-4 md:py-2 md:text-xs lg:px-6 lg:text-sm xl:px-7 xl:text-[15px]"
                >
                  {cta.secondaryCta}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: silkyEase }}
                className="w-full md:w-auto"
              >
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-blue-500/40 bg-white px-7 py-2.5 text-[15px] font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50 md:w-auto md:px-4 md:py-2 md:text-xs lg:px-6 lg:text-sm xl:px-7 xl:text-[15px]"
                >
                  {cta.primaryCta}
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default ServiceCityPage;