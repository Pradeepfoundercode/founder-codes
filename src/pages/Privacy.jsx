import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../components/common/Icon';
import {
  PRIVACY_CTA,
  PRIVACY_FAQS,
  PRIVACY_HERO,
  PRIVACY_PRACTICES,
  PRIVACY_RIGHTS,
  PRIVACY_SCOPE,
  PRIVACY_STANDARDS,
} from '../constants/privacyData';
import SEO from '../components/seo/SEO';
import { SEO_DATA } from '../constants/seoData';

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

function Privacy() {
  const [openFaqId, setOpenFaqId] = useState(PRIVACY_FAQS[0].id);

  return (
    <>
    <SEO {...SEO_DATA.privacy} />
      <div className="overflow-x-clip bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 to-white pt-6 pb-12 lg:pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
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
              <span className="font-semibold text-heading">
                Custom Software Development
              </span>
            </motion.nav>

            <div className="mt-2 text-center">
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.08}
                className="text-3xl font-bold tracking-tight text-heading sm:text-4xl lg:text-[42px] lg:leading-tight"
              >
                {PRIVACY_HERO.titleLine1}
                <span className="mt-0.5 block text-accent-green">
                  {PRIVACY_HERO.titleHighlight}
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.2}
                className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-brand-muted sm:text-[15px]"
              >
                {PRIVACY_HERO.subtitle}
              </motion.p>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.32}
                className="mt-7 flex flex-wrap items-center justify-center gap-3"
              >
                <motion.a
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.25, ease: silkyEase }}
                  href="mailto:info@foundercodes.com?subject=Custom%20Software%20Development%20Consultation"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors duration-250 hover:bg-blue-700 sm:text-sm"
                >
                  {PRIVACY_HERO.primaryCta}
                  <Icon name="arrowRight" className="h-4 w-4" />
                </motion.a>
                <motion.div
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.25, ease: silkyEase }}
                >
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-heading transition-colors duration-250 hover:border-blue-400 hover:bg-blue-600 hover:text-white sm:text-sm"
                  >
                    {PRIVACY_HERO.secondaryCta}
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Our Services (3x2 Grid) */}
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
              OUR SERVICES
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              What We Offer in Custom Software Development
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {PRIVACY_PRACTICES.map((item) => (
              <motion.article
                key={item.id}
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
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600"
                >
                  <Icon name={item.icon} className="h-6 w-6" />
                </motion.div>
                <h3 className="mt-4 text-base font-bold text-heading">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-brand-muted sm:text-sm">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 2: Why Choose Us (2-Column Checklist) */}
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
              WHY CHOOSE US
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              Benefits of Our Custom Software Development
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {PRIVACY_RIGHTS.map((right) => (
              <motion.div
                key={right}
                variants={smoothCard}
                whileHover={{
                  y: -3,
                  transition: { duration: 0.25, ease: silkyEase },
                }}
                className="group flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white px-5 py-4 shadow-2xs transition-colors duration-250 hover:border-emerald-200 hover:shadow-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-accent-green transition-colors duration-250 group-hover:border-accent-green group-hover:bg-accent-green group-hover:text-white">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <span className="text-xs font-medium text-heading sm:text-sm">
                  {right}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 3: Technologies We Use (Pills Strip) */}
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
              TECHNOLOGIES WE USE
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              Our Tech Stack
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            {PRIVACY_STANDARDS.map((std) => (
              <motion.div
                key={std.id}
                variants={smoothCard}
                whileHover={{
                  y: -3,
                  scale: 1.03,
                  transition: { duration: 0.25, ease: silkyEase },
                }}
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-heading shadow-2xs transition-shadow hover:shadow-sm"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Icon name={std.icon} className="h-3.5 w-3.5" />
                </span>
                <span>{std.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 4: Use Cases (5-Column Cards) */}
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
              USE CASES
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              Applications of Custom Software Development
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {PRIVACY_SCOPE.map((item) => (
              <motion.article
                key={item.id}
                variants={smoothCard}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="group flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-2xs transition-shadow duration-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconClass}`}
                    >
                      <Icon name={item.icon} className="h-6 w-6" />
                    </div>
                    <span
                      className="text-sm font-medium text-slate-300 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                    {item.description}
                  </p>
                </div>
                <span className="mt-4 text-[11px] font-semibold text-slate-300">
                  {item.num}
                </span>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 5: Frequently Asked Questions */}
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
              FAQS
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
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
            {PRIVACY_FAQS.map((faq) => {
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
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span
                      className={`text-sm font-semibold transition-colors ${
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
                        <div className="px-5 pb-4 text-xs leading-relaxed text-brand-muted sm:text-sm">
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
                <h2 className="text-xl font-bold sm:text-2xl">
                  {PRIVACY_CTA.title}
                </h2>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-blue-50 sm:text-sm">
                  {PRIVACY_CTA.subtitle}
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
                  {PRIVACY_CTA.secondaryCta}
                </Link>
              </motion.div>
              <motion.a
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: silkyEase }}
                href="mailto:info@foundercodes.com?subject=Privacy%20Policy%20Inquiry"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50"
              >
                {PRIVACY_CTA.primaryCta}
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
    </>
  );
}

export default Privacy;