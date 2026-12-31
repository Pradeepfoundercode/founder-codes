import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';
import CtaBanner from '../components/common/CtaBanner';
import Icon from '../components/common/Icon';
import ImagePlaceholder from '../components/common/ImagePlaceholder';
import SectionHeader from '../components/common/SectionHeader';
import SvgaPlayer from '../components/common/SvgaPlayer';
import SEO from '../components/seo/SEO';
import {
  DIGITAL_MARKETING_HERO,
  DIGITAL_MARKETING_INDUSTRIES,
  DIGITAL_MARKETING_SERVICES,
  MARKETING_MISSION,
  MARKETING_SMM_IMAGE,
  MARKETING_TRUST_ILLUSTRATION,
  SMM_INCLUDES,
  WHY_CHOOSE_MARKETING,
} from '../constants/digitalMarketingData';
import {
  fadeLeft,
  fadeRight,
  fadeUp,
  silkyEase,
  smoothCard,
  staggerContainer,
  viewportConfig,
} from '../constants/motionVariants';
import { SEO_DATA } from '../constants/seoData';

const SERVICE_TABS = [
  'All',
  'Social & Content',
  'Paid Ads & Leads',
  'SEO & Analytics',
];

function DigitalMarketing() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredServices =
    activeTab === 'All'
      ? DIGITAL_MARKETING_SERVICES
      : DIGITAL_MARKETING_SERVICES.filter((item) => item.category === activeTab);

  return (
    <>
      <SEO {...SEO_DATA.digitalMarketing} />

      <div className="overflow-x-clip">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: silkyEase }}
        >
          <Breadcrumb current="Digital Marketing" className="pt-8 pb-1" />
        </motion.div>

        {/* Bento Hero Section */}
        <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-7 lg:pt-4 lg:pb-8">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6 lg:pt-3">
                <motion.span
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.04}
                  className="inline-block rounded-full bg-brand-badge px-[14.5px] py-[4.5px] text-xs font-bold tracking-wider text-blue-600 uppercase"
                >
                  {DIGITAL_MARKETING_HERO.eyebrow}
                </motion.span>

                <motion.h1
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.14}
                  className="mt-3 text-3xl leading-[1.12] font-bold text-heading sm:text-4xl lg:text-[44px]"
                >
                  {DIGITAL_MARKETING_HERO.title}
                </motion.h1>

                <motion.h2
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.22}
                  className="mt-2 text-xl font-semibold text-accent-green sm:text-2xl"
                >
                  {DIGITAL_MARKETING_HERO.subtitleTitle}
                </motion.h2>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.3}
                  className="mt-4 max-w-xl text-base leading-relaxed font-medium text-text-gray"
                >
                  {DIGITAL_MARKETING_HERO.description}
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.36}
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
                      <span>{DIGITAL_MARKETING_HERO.primaryCta}</span>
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
                      <span>{DIGITAL_MARKETING_HERO.secondaryCta}</span>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>

              {/* Single Main Hero Image (Exact About-page size & object-fill) */}
              <div className="relative hidden lg:col-span-6 lg:-mt-12 lg:block">
                <motion.div
                  variants={fadeRight}
                  initial="hidden"
                  animate="visible"
                  custom={0.16}
                  className="overflow-hidden rounded-2xl shadow-md"
                >
                  <motion.img
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.15, delay: 0.16, ease: silkyEase }}
                    src={DIGITAL_MARKETING_HERO.heroImage}
                    alt="Digital Marketing & Social Media Management"
                    decoding="sync"
                    className="aspect-[16/10] w-full object-fill lg:aspect-auto lg:h-[388px]"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Tabbed Digital Marketing Services */}
        <section className="bg-white py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
              >
                <SectionHeader
                  eyebrow="OUR DIGITAL MARKETING SERVICES"
                  title="Our Digital Marketing Services"
                />
              </motion.div>

              <div className="flex flex-wrap gap-2">
                {SERVICE_TABS.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? 'bg-btn-bg text-white shadow-xs'
                          : 'border border-slate-200 bg-white text-text-gray hover:border-blue-200 hover:bg-brand-badge hover:text-blue-600'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={activeTab}
              className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredServices.map((service, index) => (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{
                    duration: 0.7,
                    delay: Math.min(index * 0.06, 0.3),
                    ease: silkyEase,
                  }}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.35, ease: silkyEase },
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition-all duration-300 hover:border-blue-200 hover:shadow-md hover:shadow-blue-100"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-badge text-blue-600">
                      <Icon name={service.icon} className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-slate-50 px-3 py-1 text-[11px] font-semibold text-brand-muted">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-heading">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-gray">
                    {service.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Social Media Management Includes (Image Left + Numbered Checklist Right) */}
        <section className="bg-slate-50/70 py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <motion.div
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="lg:col-span-5"
              >
                <div className="overflow-hidden rounded-2xl shadow-md">
                  <img
                    src={MARKETING_SMM_IMAGE}
                    alt="Social Media Management Includes"
                    decoding="sync"
                    className="aspect-[16/10] w-full object-fill lg:aspect-auto lg:h-[380px]"
                  />
                </div>
              </motion.div>

              <motion.div
                variants={fadeRight}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="lg:col-span-7"
              >
                <span className="inline-block rounded-full bg-brand-badge px-[14.5px] py-[4.5px] text-xs font-bold tracking-wider text-blue-600 uppercase">
                  SOCIAL MEDIA
                </span>
                <h2 className="mt-2.5 text-2xl font-bold text-heading sm:text-3xl">
                  Social Media Management Includes
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SMM_INCLUDES.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-xs"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-accent-green">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm font-semibold text-heading">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Industries We Serve (5-Column Clean Cards Grid) */}
        <section className="bg-white py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              <SectionHeader
                eyebrow="INDUSTRIES"
                title="Industries We Serve"
                align="center"
              />
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5"
            >
              {DIGITAL_MARKETING_INDUSTRIES.map((industry) => (
                <motion.div
                  key={industry}
                  variants={smoothCard}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.35, ease: silkyEase },
                  }}
                  className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-5 text-center shadow-2xs transition-colors hover:border-blue-100 hover:bg-white hover:shadow-md hover:shadow-blue-100"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-badge text-blue-600">
                    <Icon name="building" className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-heading">
                    {industry}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why Choose Founder Code? & Our Mission (Experts-style #f4f7fe + SVGA) */}
        <section className="bg-white py-6 lg:py-8">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="relative h-full overflow-hidden rounded-2xl border border-slate-100 bg-[#f4f7fe] p-5 sm:min-h-[248px] sm:p-5"
              >
                <h2 className="relative z-10 mb-2.5 text-2xl font-bold text-heading md:text-3xl">
                  Why Choose Founder Code?
                </h2>

                <ul className="relative z-10 space-y-2 sm:max-w-[56%]">
                  {WHY_CHOOSE_MARKETING.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Icon
                        name="circleCheck"
                        className="h-4 w-4 shrink-0 text-accent-green"
                      />
                      <span className="text-sm font-medium text-text-gray lg:text-[13px] xl:text-sm">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none mt-4 ml-auto block h-36 w-full sm:absolute sm:right-4 sm:bottom-3 sm:mt-0 sm:h-[180px] sm:w-[48%] lg:right-4 lg:h-[165px] lg:w-[46%] xl:right-5 xl:h-[188px] xl:w-[48%]"
                >
                  <SvgaPlayer
                    src={MARKETING_TRUST_ILLUSTRATION}
                    className="h-full w-full"
                  />
                </motion.div>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                custom={0.12}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-100 bg-[#f4f7fe] p-5 sm:p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-brand-badge px-[14.5px] py-[4.5px] text-xs font-bold tracking-wider text-blue-600 uppercase">
                    OUR MISSION
                  </span>
                  <h2 className="mt-2.5 text-2xl font-bold text-heading md:text-3xl">
                    {MARKETING_MISSION.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed font-medium text-text-gray">
                    {MARKETING_MISSION.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-2xs">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-badge text-blue-600">
                    <Icon name="trending" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold italic text-heading">
                      {MARKETING_MISSION.company}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-accent-green">
                      {MARKETING_MISSION.tagline}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <CtaBanner />
        </motion.div>
      </div>
    </>
  );
}

export default DigitalMarketing;
