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
  CYBER_HERO,
  CYBER_IMAGES,
  CYBER_INDUSTRIES,
  CYBER_MISSION,
  CYBER_SERVICES,
  TESTING_DELIVERABLES,
  TESTING_METHODOLOGY,
  WHY_CHOOSE_CYBER,
} from '../constants/cyberSecurityData';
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

function CyberSecurity() {
  return (
    <>
      <SEO {...SEO_DATA.cyberSecurity} />

      <div className="overflow-x-clip">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: silkyEase }}
        >
          <Breadcrumb current="Cyber Security" className="pt-8 pb-1" />
        </motion.div>

        {/* Hero Section */}
        <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-7 lg:pt-4 lg:pb-8">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6 lg:pt-3">
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.04}
                  className="text-xs font-bold tracking-[0.14em] text-accent-green uppercase"
                >
                  {CYBER_HERO.eyebrow}
                </motion.p>

                <motion.h1
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.14}
                  className="mt-2.5 text-3xl leading-[1.12] font-bold text-heading sm:text-4xl lg:text-[46px]"
                >
                  {CYBER_HERO.title}
                </motion.h1>

                <motion.h2
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.22}
                  className="mt-2 text-xl font-semibold text-blue-600 sm:text-2xl"
                >
                  {CYBER_HERO.subtitleTitle}
                </motion.h2>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.3}
                  className="mt-4 max-w-xl text-base leading-relaxed font-medium text-text-gray"
                >
                  {CYBER_HERO.description}
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.38}
                  className="mt-7 flex flex-wrap items-center gap-3"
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
                      <span>{CYBER_HERO.primaryCta}</span>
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
                      <span>{CYBER_HERO.secondaryCta}</span>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>

              <div className="relative hidden lg:col-span-6 lg:-mt-12 lg:block">
                <motion.div
                  variants={fadeRight}
                  initial="hidden"
                  animate="visible"
                  custom={0.16}
                  className="overflow-hidden rounded-2xl shadow-md lg:mx-auto lg:max-w-[490px] xl:max-w-[520px]"
                >
                  <motion.img
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.15, delay: 0.16, ease: silkyEase }}
                    src={CYBER_HERO.heroImage}
                    alt="Cyber Security Services"
                    decoding="sync"
                    className="aspect-[16/10] w-full object-fill lg:aspect-auto lg:h-[420px]"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Cyber Security Services */}
        <section className="bg-white pt-8 pb-6 lg:pt-10 lg:pb-7">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              <SectionHeader
                eyebrow="OUR CYBER SECURITY SERVICES"
                title="Our Cyber Security Services"
              />
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.05 }}
              className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {CYBER_SERVICES.map((service) => (
                <motion.article
                  key={service.number}
                  variants={smoothCard}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.35, ease: silkyEase },
                  }}
                  className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-badge text-blue-600">
                      <Icon name={service.icon} className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-brand-muted">
                      {service.number}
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
            </motion.div>
          </div>
        </section>

        {/* Methodology & Deliverables */}
        <section className="bg-slate-50/70 pt-4 pb-8 lg:pt-5 lg:pb-10">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
            {/* Testing Methodology (Image Left, Content Right) */}
            <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-16">
              <motion.div
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="lg:col-span-5 lg:mt-[88px]"
              >
                <div className="overflow-hidden rounded-2xl shadow-md lg:mx-auto lg:max-w-[520px]">
                  <img
                    src={CYBER_IMAGES.methodology}
                    alt="Our Testing Methodology"
                    decoding="sync"
                    className="aspect-[16/10] w-full object-fill lg:aspect-auto lg:h-[330px]"
                  />
                </div>
              </motion.div>

              <motion.div
                variants={fadeRight}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="lg:col-span-7 lg:pl-4"
              >
                <span className="inline-block rounded-full bg-brand-badge px-[14.5px] py-[4.5px] text-xs font-bold tracking-wider text-blue-600 uppercase">
                  METHODOLOGY
                </span>
                <h2 className="mt-2 text-2xl font-bold text-heading sm:text-3xl">
                  Our Testing Methodology
                </h2>

                <ul className="mt-4 space-y-2">
                  {TESTING_METHODOLOGY.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white px-4 py-2.5 text-sm font-medium text-heading shadow-xs"
                    >
                      <Icon
                        name="circleCheck"
                        className="mt-0.5 h-5 w-5 shrink-0 text-accent-green"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Testing Deliverables (Content Left, Image Right) */}
            <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-8">
              <motion.div
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="order-2 lg:order-1 lg:col-span-7 lg:mt-4"
              >
                <span className="inline-block rounded-full bg-brand-badge px-[14.5px] py-[4.5px] text-xs font-bold tracking-wider text-blue-600 uppercase">
                  DELIVERABLES
                </span>
                <h2 className="mt-2 text-2xl font-bold text-heading sm:text-3xl">
                  Our Testing Deliverables
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {TESTING_DELIVERABLES.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white px-4 py-3 text-sm font-medium text-heading shadow-xs"
                    >
                      <Icon
                        name="fileText"
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                variants={fadeRight}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="order-1 lg:order-2 lg:col-span-5 lg:mt-10"
              >
                <div className="overflow-hidden rounded-2xl shadow-md lg:mx-auto lg:max-w-[520px]">
                  <img
                    src={CYBER_IMAGES.deliverables}
                    alt="Our Testing Deliverables"
                    decoding="sync"
                    className="aspect-[16/10] w-full object-fill lg:aspect-auto lg:h-[330px]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Industries We Serve */}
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
              className="mt-8 grid grid-cols-2 gap-3 sm:gap-3.5 md:grid-cols-3 lg:grid-cols-5"
            >
              {CYBER_INDUSTRIES.map((industry) => (
                <motion.div
                  key={industry}
                  variants={smoothCard}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.35, ease: silkyEase },
                  }}
                  className="flex items-center justify-center rounded-2xl border border-slate-100 bg-white px-3 py-3.5 text-center text-xs font-semibold text-heading shadow-xs transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100 sm:px-4 sm:py-4 sm:text-sm"
                >
                  {industry}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why Choose Founder Code & Our Mission (Experts-style #f4f7fe + SVGA) */}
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
                  {WHY_CHOOSE_CYBER.map((item) => (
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
                    src={CYBER_IMAGES.trustIllustration}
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
                    {CYBER_MISSION.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed font-medium text-text-gray">
                    {CYBER_MISSION.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-2xs">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-badge text-blue-600">
                    <Icon name="shield" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-heading">
                      {CYBER_MISSION.company}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-accent-green">
                      {CYBER_MISSION.tagline}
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

export default CyberSecurity;
