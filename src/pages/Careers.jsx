
import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  animate,
  useInView,
} from 'framer-motion';

import Breadcrumb from '../components/common/Breadcrumb';
import Icon from '../components/common/Icon';
import personIcon from '../assets/personIcon.png';
import { Link } from 'react-router-dom';

import {
  CAREERS_CTA,
  CAREERS_HERO,
  CAREERS_LIFE_PHOTOS,
  CAREERS_PERKS,
  CAREERS_STATS,
  HIRING_PROCESS,
  JOB_DEPARTMENTS,
  OPEN_POSITIONS,
} from '../constants/careersData';

import SEO from '../components/seo/SEO';
import { SEO_DATA } from '../constants/seoData';

// Same animation easing as Home / Portfolio
const smoothEase = [0.16, 1, 0.3, 1];

// Fade Up
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay,
      ease: smoothEase,
    },
  }),
};

// Fade Left
const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -22,
    y: 18,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.85,
      ease: smoothEase,
    },
  },
};

// Fade Right
const fadeRight = {
  hidden: {
    opacity: 0,
    x: 30,
    y: 12,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.85,
      ease: smoothEase,
    },
  },
};

// Stagger Container
const staggerContainer = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

// Portfolio Style Card Animation
const cardItem = {
  hidden: {
    opacity: 0,
    x: -18,
    y: 28,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

// Viewport
const viewportConfig = {
  once: false,
  amount: 0.12,
};

// Animated Stats Counter
function AnimatedStatValue({ value }) {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.3,
  });

  const strValue = String(value);

  const match = strValue.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);

  useEffect(() => {
    if (!isInView || !match || !ref.current) return;

    const [, prefix, numStr, suffix] = match;

    const target = parseFloat(numStr);

    const decimals = numStr.includes('.')
      ? numStr.split('.')[1].length
      : 0;

    const controls = animate(0, target, {
      duration: 1.8,
      ease: smoothEase,
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent =
            `${prefix}${latest.toFixed(decimals)}${suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [isInView, strValue]);

  if (!match) {
    return <span>{value}</span>;
  }

  return (
    <span ref={ref}>
      {match[1]}0{match[3]}
    </span>
  );
}

function Careers() {
  const [selectedDept, setSelectedDept] = useState('All Departments');

  const filteredJobs =
    selectedDept === 'All Departments'
      ? OPEN_POSITIONS
      : OPEN_POSITIONS.filter(
          (job) => job.department === selectedDept
        );

  return (
    <>
      <SEO {...SEO_DATA.careers} />

      <div className="overflow-x-clip">

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.55,
            ease: smoothEase,
          }}
          className="pt-10"
        >
          <Breadcrumb current="Careers" />
        </motion.div>

        {/* Hero Section */}
        <section className="bg-gradient-to-b from-slate-50/60 to-white pt-5 pb-6 lg:pb-8">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">

              {/* Hero Content */}
              <div className="lg:col-span-6">

                <motion.h1
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.08}
                  className="mb-5 text-3xl leading-[1.15] font-extrabold tracking-tight text-heading md:text-4xl lg:text-[2.75rem]"
                >
                  {CAREERS_HERO.titleLine1}{' '}

                  <span className="text-accent-green">
                    {CAREERS_HERO.titleHighlight1}
                  </span>

                  <br />

                  <span className="text-accent-green">
                    {CAREERS_HERO.titleHighlight2}
                  </span>
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.2}
                  className="max-w-lg text-[16px] leading-relaxed text-brand-muted"
                >
                  {CAREERS_HERO.subtitle}
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.32}
                  className="mt-6 flex flex-wrap items-center gap-3.5"
                >
                  <motion.a
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{
                      duration: 0.25,
                      ease: smoothEase,
                    }}
                    href="#positions"
                    className="inline-flex items-center gap-2.5 rounded-md bg-blue-600 px-6 py-2.5 text-[16px] font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-blue-700"
                  >
                    <span>{CAREERS_HERO.primaryCta}</span>

                    <Icon name="arrowRight" className="h-4 w-4" />
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{
                      duration: 0.25,
                      ease: smoothEase,
                    }}
                    className="group inline-flex items-center gap-2.5 rounded-md border border-slate-200 bg-white px-6 py-2.5 text-[16px] font-semibold text-black shadow-xs transition-all duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-sm"
                  >
                    <span>{CAREERS_HERO.secondaryCta}</span>

                    <span
                      className="flex h-4 w-4 items-center justify-center rounded-full border border-slate-400 text-[9px] transition-colors duration-300 group-hover:border-white"
                      aria-hidden="true"
                    >
                      ▶
                    </span>
                  </motion.a>
                </motion.div>
              </div>

              {/* Hero Image */}
              <div className="relative hidden lg:col-span-6 lg:-mt-24 lg:block">

                <motion.div
                  variants={fadeRight}
                  initial="hidden"
                  animate="visible"
                  transition={{
                    duration: 0.85,
                    delay: 0.15,
                    ease: smoothEase,
                  }}
                  className="overflow-hidden rounded-2xl shadow-md"
                >
                  <img
                    src={CAREERS_HERO.heroImage}
                    alt="Founder Code team collaborating"
                    className="aspect-[16/10] w-full object-fill"
                  />
                </motion.div>

                {/* Great Place To Work Badge */}
                <motion.div
                  initial={{ opacity: 0, x: 36 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    y: [0, -5, 0],
                  }}
                  transition={{
                    opacity: {
                      duration: 0.65,
                      delay: 0.55,
                    },
                    x: {
                      duration: 0.65,
                      delay: 0.55,
                      ease: smoothEase,
                    },
                    y: {
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 1.2,
                    },
                  }}
                  className="absolute top-3 right-3 hidden items-center gap-3 rounded-xl border border-slate-100 bg-white px-3.5 py-1 shadow-lg sm:flex"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500">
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
                      className="h-6 w-6 text-white"
                    >
                      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                      <circle cx="12" cy="8" r="6" />
                    </svg>
                  </div>

                  <div className="leading-tight">
                    <p className="text-xs font-bold text-heading">
                      Great Place
                    </p>

                    <p className="text-xs font-bold text-heading">
                      To Work
                    </p>

                    <p className="mt-0.5 text-[10px] font-semibold text-emerald-500">
                      Certified™
                    </p>
                  </div>
                </motion.div>

                {/* Floating Team Badge */}
                <motion.div
                  initial={{ opacity: 0, x: 36 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    y: [0, 5, 0],
                  }}
                  transition={{
                    opacity: {
                      duration: 0.65,
                      delay: 0.68,
                    },
                    x: {
                      duration: 0.65,
                      delay: 0.68,
                      ease: smoothEase,
                    },
                    y: {
                      duration: 5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 1.3,
                    },
                  }}
                  className="absolute bottom-3 left-3 hidden items-center gap-3 rounded-xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-md sm:flex"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50">
                    <img
                      src={personIcon}
                      alt="Team icon"
                      className="h-5 w-5 object-contain"
                    />
                  </span>

                  <div className="leading-tight">
                    <p className="text-xs font-bold text-heading">
                      Grow. Learn. Innovate.
                    </p>

                    <p className="mt-0.5 text-[11px] text-brand-muted">
                      Shape the future with us.
                    </p>
                  </div>
                </motion.div>

              </div>
            </div>

            {/* Statistics */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
            >
              {CAREERS_STATS.map((stat) => (
                <motion.div
                  key={stat.id}
                  variants={cardItem}
                  whileHover={{
                    y: -4,
                    transition: {
                      duration: 0.3,
                      ease: smoothEase,
                    },
                  }}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white px-4 py-4 shadow-md shadow-slate-200/70 transition-shadow duration-300 hover:shadow-lg"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${stat.circleClass}`}
                  >
                    <Icon name={stat.icon} className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-lg font-extrabold text-heading">
                      <AnimatedStatValue value={stat.value} />
                    </p>

                    <p className="text-xs font-medium text-brand-muted">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </section>

        {/* Why You'll Love Working Here */}
        <section className="bg-slate-50/50 py-7 lg:py-8">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">

            <div className="text-center">
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="text-2xl font-bold text-heading sm:text-3xl"
              >
                Why You&apos;ll Love Working Here
              </motion.h2>

              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={viewportConfig}
                transition={{
                  duration: 0.65,
                  delay: 0.15,
                  ease: smoothEase,
                }}
                className="mx-auto mt-2.5 h-1 w-14 origin-center rounded-full bg-accent-green"
              />
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
            >
              {CAREERS_PERKS.map((perk) => (
                <motion.article
                  key={perk.id}
                  variants={cardItem}
                  whileHover={{
                    y: -5,
                    transition: {
                      duration: 0.3,
                      ease: smoothEase,
                    },
                  }}
                  className="group flex flex-col items-center rounded-xl border border-slate-100 bg-white p-5 text-center shadow-2xs transition-shadow duration-300 hover:shadow-md"
                >
                  <motion.div
                    whileHover={{
                      rotate: [0, -6, 6, 0],
                    }}
                    transition={{ duration: 0.45 }}
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${perk.iconBg}`}
                  >
                    <img
                      src={perk.iconImg}
                      alt=""
                      className="h-[26px] w-[26px] object-contain"
                    />
                  </motion.div>

                  <h3 className="mt-3.5 text-[15px] font-bold text-heading">
                    {perk.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                    {perk.description}
                  </p>
                </motion.article>
              ))}
            </motion.div>

          </div>
        </section>

        {/* Open Positions */}
        <section id="positions" className="bg-white py-7 lg:py-8">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

              <div className="lg:col-span-8">

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                >
                  <h2 className="text-2xl font-bold text-heading">
                    Open Positions
                  </h2>

                  <p className="mt-1 text-sm text-brand-muted">
                    Explore opportunities and be a part of our amazing journey
                  </p>
                </motion.div>

                {/* Department Filters */}
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  custom={0.1}
                  role="tablist"
                  aria-label="Filter jobs by department"
                  className="mt-5 flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                >
                  {JOB_DEPARTMENTS.map((dept) => {
                    const isActive = selectedDept === dept;

                    return (
                      <button
                        key={dept}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedDept(dept)}
                        className={`relative shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-250 sm:px-[17px] sm:py-[9px] sm:text-[14px] ${
                          isActive
                            ? 'text-white'
                            : 'border border-slate-200 bg-white text-brand-muted hover:border-blue-600 hover:bg-blue-600 hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="activeDeptPill"
                            transition={{
                              type: 'spring',
                              stiffness: 360,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-lg bg-blue-600 shadow-sm"
                          />
                        )}

                        <span className="relative z-10">
                          {dept}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>

                {/* Job Cards */}
                <motion.div layout className="mt-5 space-y-4">
                  <AnimatePresence mode="popLayout">
                    {filteredJobs.map((job, index) => (
                      <motion.article
                        layout
                        key={job.id}
                        initial={{
                          opacity: 0,
                          x: -18,
                          y: 28,
                          scale: 0.985,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                          y: 0,
                          scale: 1,
                        }}
                        exit={{
                          opacity: 0,
                          scale: 0.97,
                          transition: {
                            duration: 0.25,
                          },
                        }}
                        transition={{
                          duration: 0.7,
                          delay: Math.min(index * 0.075, 0.3),
                          ease: smoothEase,
                        }}
                        whileHover={{
                          y: -2,
                          transition: {
                            duration: 0.3,
                            ease: smoothEase,
                          },
                        }}
                        className="flex flex-col justify-between gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-2xs transition-colors duration-300 hover:border-blue-200 hover:shadow-sm sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-[16px] font-bold text-heading">
                              {job.title}
                            </h3>

                            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-accent-green">
                              {job.type}
                            </span>
                          </div>

                          <div className="mt-1.5 flex flex-wrap items-center gap-4 text-[12px] text-brand-muted">
                            <span>{job.department}</span>
                            <span>•</span>
                            <span>{job.experience}</span>
                            <span>•</span>
                            <span>{job.location}</span>
                          </div>

                          <p className="mt-2 text-[14px] leading-relaxed text-brand-muted">
                            {job.description}
                          </p>
                        </div>

                        <motion.a
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ duration: 0.2 }}
                          href={`mailto:info@foundercodes.com?subject=Application for ${encodeURIComponent(job.title)}`}
                          className="inline-flex shrink-0 items-center justify-center rounded-md bg-blue-600 px-[21px] py-[11px] text-xs font-semibold text-white shadow-xs transition-colors duration-250 hover:bg-blue-700"
                        >
                          Apply Now
                        </motion.a>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>

              </div>

              {/* Right Sidebar */}
              <aside className="space-y-6 lg:col-span-4">

                {/* Life at FounderCode */}
                <div id="life-at-fc">

                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                  >
                    <h2 className="text-xl font-bold text-heading">
                      Life at FounderCode
                    </h2>

                    <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                      We believe in creating an environment where you can do your best
                      work and grow.
                    </p>
                  </motion.div>

                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    className="mt-4 grid grid-cols-2 gap-3"
                  >
                    {CAREERS_LIFE_PHOTOS.map((photo) => (
                      <motion.div
                        key={photo.id}
                        variants={cardItem}
                        className="group h-28 overflow-hidden rounded-xl border border-slate-100"
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </motion.div>
                    ))}
                  </motion.div>

                </div>

                {/* Hiring Process */}
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  className="rounded-2xl border border-slate-100 bg-slate-50/80 p-6"
                >
                  <h2 className="text-lg font-bold text-heading">
                    Our Hiring Process
                  </h2>

                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    className="mt-5"
                  >
                    {HIRING_PROCESS.map((item, idx) => (
                      <motion.div
                        key={item.step}
                        variants={cardItem}
                        className="flex items-stretch gap-3"
                      >
                        <div className="flex flex-col items-center">
                          <motion.span
                            whileHover={{ scale: 1.15 }}
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white"
                          >
                            {item.step}
                          </motion.span>

                          {idx < HIRING_PROCESS.length - 1 && (
                            <span className="my-1 w-px flex-1 border-l-2 border-dashed border-emerald-300" />
                          )}
                        </div>

                        <div className="flex h-8 w-8 shrink-0 items-center justify-center self-start rounded-lg bg-blue-100/80 text-blue-600">
                          <Icon name={item.icon} className="h-4 w-4" />
                        </div>

                        <div className="self-start pb-5">
                          <h3 className="text-sm font-bold text-heading">
                            {item.title}
                          </h3>

                          <p className="mt-0.5 text-xs text-brand-muted">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>

              </aside>
            </div>

          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-white pt- pb-8">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">

            <motion.div
              initial={{
                opacity: 0,
                x: -18,
                y: 28,
                scale: 0.985,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
              }}
              viewport={viewportConfig}
              transition={{
                duration: 0.7,
                ease: smoothEase,
              }}
              className="overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 px-6 py-4 text-white shadow-lg sm:px-10"
            >
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">

                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="hidden justify-center lg:col-span-3 lg:flex"
                >
                  <img
                    src={CAREERS_CTA.image}
                    alt="Send your resume to FounderCode"
                    className="h-32 w-auto object-contain"
                    loading="lazy"
                  />
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  custom={0.12}
                  className="text-center lg:col-span-6 lg:text-left"
                >
                  <h2 className="text-xl font-extrabold sm:text-2xl">
                    {CAREERS_CTA.title}
                  </h2>

                  <p className="mt-1.5 text-sm text-white/90">
                    {CAREERS_CTA.subtitle}
                  </p>
                </motion.div>

                <div className="flex justify-center lg:col-span-3 lg:justify-end">
                  <motion.div
                    variants={cardItem}
                  >
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-heading shadow-sm transition hover:bg-slate-50"
                    >
                      <span>{CAREERS_CTA.ctaLabel}</span>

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
                        className="lucide lucide-upload h-4 w-4 text-blue-600"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" x2="12" y1="3" y2="15" />
                      </svg>
                    </Link>
                  </motion.div>
                </div>

              </div>
            </motion.div>

          </div>
        </section>

      </div>
    </>
  );
}

export default Careers;
