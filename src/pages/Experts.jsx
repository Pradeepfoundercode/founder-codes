import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedStatValue from '../components/common/AnimatedStatValue';
import Breadcrumb from '../components/common/Breadcrumb';
import Icon from '../components/common/Icon';
import { Link } from 'react-router-dom';
import {
  EXPERTISE_NETWORK,
  EXPERTS_CTA,
  EXPERTS_HERO,
  EXPERTS_TRUST,
} from '../constants/expertsData';
import { useMentors } from '../hooks/useMentors';
import { useLegalExperts } from '../hooks/useLegalExperts';
import SEO from '../components/seo/SEO';
import { SEO_DATA } from '../constants/seoData';
import SvgaPlayer from '../components/common/SvgaPlayer';

import {
  fadeRight,
  fadeUp,
  silkyEase,
  smoothCard,
  staggerContainer,
  viewportConfig,
} from '../constants/motionVariants';

const LEGAL_BADGES = [
  { bg: 'bg-emerald-500', icon: 'scale' },
  { bg: 'bg-blue-600', icon: 'shield' },
  { bg: 'bg-emerald-500', icon: 'fileText' },
];

function useAutoHorizontalSlider(trackRef, isPaused, itemCount, desktopGap = 32) {
  useEffect(() => {
    const slider = trackRef.current;
    if (!slider || isPaused || itemCount === 0 || window.innerWidth < 768) return;

    let rafId = null;

    const animateScroll = (targetLeft, duration = 650) => {
      const startLeft = slider.scrollLeft;
      const distance = targetLeft - startLeft;
      if (Math.abs(distance) < 1) return;

      const startTime = performance.now();
      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        slider.scrollLeft = startLeft + distance * easeInOutCubic(progress);
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const interval = window.setInterval(() => {
      const card = slider.firstElementChild;
      if (!card) return;

      const maxScroll = slider.scrollWidth - slider.clientWidth;
      if (maxScroll <= 4) return;

      const gap = window.innerWidth >= 1024 ? desktopGap : 16;
      const stepSize = card.offsetWidth + gap;
      const targetLeft =
        slider.scrollLeft >= maxScroll - 8
          ? 0
          : Math.min(slider.scrollLeft + stepSize, maxScroll);

      animateScroll(targetLeft);
    }, 2800);

    return () => {
      window.clearInterval(interval);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [trackRef, isPaused, itemCount, desktopGap]);
}

function Experts() {
  const { data: mentors = [] } = useMentors();
  const { data: legalExperts = [] } = useLegalExperts();
  const mentorsTrackRef = useRef(null);
  const legalTrackRef = useRef(null);
  const [isMentorsPaused, setIsMentorsPaused] = useState(false);
  const [isLegalPaused, setIsLegalPaused] = useState(false);

  useAutoHorizontalSlider(mentorsTrackRef, isMentorsPaused, mentors.length, 32);
  useAutoHorizontalSlider(legalTrackRef, isLegalPaused, legalExperts.length, 16);

  return (
    <>

      <SEO {...SEO_DATA.experts} />
      <div className="overflow-x-clip">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: silkyEase }}
        >
          <Breadcrumb current="Experts" className="pt-5 pb-1" />
        </motion.div>

        <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-10 lg:pt-4 lg:pb-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.04}
                  className="text-xs font-bold tracking-[0.14em] text-accent-green uppercase"
                >
                  {EXPERTS_HERO.eyebrow}
                </motion.p>

                <motion.h1
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.14}
                  className="mt-2.5 mb-4 text-3xl leading-[1.1] font-semibold text-heading md:text-4xl lg:text-[46px]"
                >
                  {EXPERTS_HERO.titleLine1}
                  <span className="block text-accent-green">
                    {EXPERTS_HERO.titleHighlight}
                  </span>
                  <span className="block">{EXPERTS_HERO.titleLine3}</span>
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.25}
                  className="mb-[31px] max-w-lg text-base leading-relaxed font-medium text-gray-600"
                >
                  {EXPERTS_HERO.subtitle}
                </motion.p>


                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.36}
                  className="mt-6 flex flex-wrap items-center gap-3"
                >
                  {/* Explore Mentors */}
                  <motion.a
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.3, ease: silkyEase }}
                    href="#mentors"
                    className="inline-flex items-center gap-2 rounded-lg bg-btn-bg px-[26px] py-2 text-base font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-blue-700"
                  >
                    <Icon name="users" className="h-4 w-4" />
                    <span>{EXPERTS_HERO.primaryCta}</span>
                  </motion.a>

                  {/* Book a Consultation */}
                  <motion.div
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.3, ease: silkyEase }}
                  >
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-lg border-2 border-btn-bg bg-white px-[26px] py-2 text-base font-semibold text-btn-bg transition-colors duration-300 hover:bg-btn-bg hover:text-white"
                    >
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
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path d="M8 2v4" />
                        <path d="M16 2v4" />
                        <rect width="18" height="18" x="3" y="4" rx="2" />
                        <path d="M3 10h18" />
                      </svg>

                      <span>{EXPERTS_HERO.secondaryCta}</span>
                    </Link>
                  </motion.div>
                </motion.div>

              </div>

              <div className="relative hidden lg:col-span-6 lg:-mt-7 lg:block">
                <motion.div
                  variants={fadeRight}
                  initial="hidden"
                  animate="visible"
                  custom={0.16}
                >
                  <motion.img
                    initial={{ scale: 1.04 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.15, delay: 0.16, ease: silkyEase }}
                    src={EXPERTS_HERO.heroImage}
                    alt="FounderCode leadership, advisors and legal experts"
                    decoding="sync"
                    className="w-full rounded-2xl object-contain lg:scale-105"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 55 }}
                  animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
                  transition={{
                    opacity: { duration: 0.7, delay: 0.5 },
                    x: { duration: 0.7, delay: 0.5, ease: silkyEase },
                    y: {
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 1.2,
                    },
                  }}
                  className="absolute -top-2 left-[58%] hidden -translate-x-1/4 items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2 shadow-md sm:flex"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50">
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
                      className="h-4 w-4 text-blue-600"
                      aria-hidden="true"
                    >
                      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                      <path d="M9 18h6" />
                      <path d="M10 22h4" />
                    </svg>
                  </div>
                  <span className="text-xs leading-tight font-bold text-heading">
                    Innovation
                    <br />
                    Driven
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0, y: [0, 5, 0] }}
                  transition={{
                    opacity: { duration: 0.7, delay: 0.62 },
                    x: { duration: 0.7, delay: 0.62, ease: silkyEase },
                    y: {
                      duration: 5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 1.35,
                    },
                  }}
                  className="absolute top-1/2 -left-2 hidden -translate-y-1/2 items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2 shadow-md sm:flex"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50">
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
                      className="h-4 w-4 text-accent-green"
                      aria-hidden="true"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <span className="text-xs leading-tight font-bold text-heading">
                    Expert
                    <br />
                    Guidance
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 55 }}
                  animate={{ opacity: 1, x: 0, y: [0, -4, 0] }}
                  transition={{
                    opacity: { duration: 0.7, delay: 0.74 },
                    x: { duration: 0.7, delay: 0.74, ease: silkyEase },
                    y: {
                      duration: 4.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 1.5,
                    },
                  }}
                  className="absolute right-4 bottom-3 hidden items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2 shadow-md sm:flex"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50">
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
                      className="h-4 w-4 text-blue-500"
                      aria-hidden="true"
                    >
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    </svg>
                  </div>
                  <span className="text-xs leading-tight font-bold text-heading">
                    Trusted
                    <br />
                    Partnership
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </section>



        <section id="mentors" className="overflow-hidden bg-slate-50/50">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">

            {/* Section Header */}
            <div className="text-center">
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="text-2xl font-bold text-heading sm:text-3xl"
              >
                Industry Mentors &amp; Advisors
              </motion.h2>

              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={viewportConfig}
                transition={{
                  duration: 0.65,
                  delay: 0.15,
                  ease: silkyEase,
                }}
                className="mx-auto mt-2.5 h-1 w-14 origin-center rounded-full bg-accent-green"
              />
            </div>

            {/* Mentor Cards - Horizontal Scroll */}
            <motion.div
              ref={mentorsTrackRef}
              onMouseEnter={() => setIsMentorsPaused(true)}
              onMouseLeave={() => setIsMentorsPaused(false)}
              onTouchStart={() => setIsMentorsPaused(true)}
              onTouchEnd={() => setIsMentorsPaused(false)}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.02 }}
              className="
        mt-5 grid grid-cols-1 items-stretch
        gap-4 pb-3 pt-3 md:flex md:overflow-x-auto lg:gap-8
        [scrollbar-width:none]
        [&::-webkit-scrollbar]:hidden
      "
            >
              {mentors.map((mentor) => (
                <motion.article
                  key={mentor.id}
                  variants={smoothCard}
                  whileHover={{
                    y: -5,
                    transition: {
                      duration: 0.35,
                      ease: silkyEase,
                    },
                  }}
                  className="
            relative flex w-full
            flex-col items-center justify-between
            rounded-2xl border border-slate-100
            bg-white px-4 py-5 text-center
            shadow-[0_2px_10px_rgba(15,23,42,0.06)]
            transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100
            md:w-[calc((100%-2rem)/3)] md:shrink-0 md:py-3.5 lg:w-[calc((100%-6rem)/4)] xl:w-[calc((100%-8rem)/5)]
          "
                >
                  {/* Mentor Details */}
                  <div className="flex flex-col items-center">
                    <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-slate-100 bg-slate-50">
                      <img
                        src={mentor.image_url}
                        alt={mentor.name}
                        className="h-full w-full object-fill"
                        decoding="async"
                      />
                    </div>

                    <h3 className="mt-2 text-sm font-bold text-heading whitespace-normal">
                      {mentor.name}
                    </h3>

                    {mentor.designation ? (
                      <p className="mt-0.5 text-xs font-medium text-blue-600">
                        {mentor.designation}
                      </p>
                    ) : null}

                    {mentor.organization ? (
                      <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                        {mentor.organization}
                      </p>
                    ) : null}
                  </div>

                  {/* Organization Logos */}
                  <div className="mt-2 flex w-full flex-wrap items-center justify-center gap-2 border-t border-slate-100 pt-2">
                    {(mentor.logos || []).map((logo, idx) => (
                      <img
                        key={logo.image_url || idx}
                        src={logo.image_url}
                        alt={logo.name || 'Organization logo'}
                        className="h-5 w-auto object-contain"
                        decoding="async"
                      />
                    ))}
                  </div>
                </motion.article>
              ))}
            </motion.div>

          </div>
        </section>



        <section className="bg-white py-8">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="text-2xl font-bold text-heading sm:text-3xl"
              >
                Legal &amp; Compliance Experts
              </motion.h2>
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.15, ease: silkyEase }}
                className="mx-auto mt-2.5 h-1 w-14 origin-center rounded-full bg-accent-green"
              />
            </div>

          <motion.div
            ref={legalTrackRef}
            onMouseEnter={() => setIsLegalPaused(true)}
            onMouseLeave={() => setIsLegalPaused(false)}
            onTouchStart={() => setIsLegalPaused(true)}
            onTouchEnd={() => setIsLegalPaused(false)}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.05 }}
            className="mt-9 grid grid-cols-1 gap-4 pb-3 pt-2 md:flex md:overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {legalExperts.map((expert, idx) => {
              const badge = LEGAL_BADGES[idx % LEGAL_BADGES.length];
              return (
              <motion.article
                key={expert.id}
                variants={smoothCard}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="relative flex w-full flex-row items-start gap-3 rounded-2xl border border-slate-100 bg-white px-3.5 py-4 shadow-xs transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100 sm:gap-4 md:w-[calc((100%-1rem)/2)] md:shrink-0 lg:w-[calc((100%-2rem)/3)] lg:gap-3 xl:gap-4"
              >
                <span
                  className={`absolute top-3 left-3 z-10 flex h-8 w-8 items-center justify-center rounded-md text-white shadow-xs ${badge.bg}`}
                  aria-hidden="true"
                >
                  <Icon name={badge.icon} className="h-4 w-4" />
                </span>

                <div className="mt-2 ml-4 flex h-32 w-24 shrink-0 items-center justify-center sm:mt-0 sm:ml-5 sm:h-36 sm:w-28 lg:ml-4 lg:h-32 lg:w-22 xl:ml-6 xl:h-38 xl:w-30">
                  <img
                    src={expert.image_url}
                    alt={expert.name}
                    className="h-full w-full object-contain"
                    decoding="async"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-heading sm:text-base lg:text-sm xl:text-base">
                    {expert.name}
                  </h3>
                  <p className="mt-0.5 text-[10px] font-semibold text-accent-green">
                    {expert.designation}
                  </p>

                  <ul className="mt-3.5 space-y-2">
                    {(expert.expertise || []).map((item) => (
                      <li
                        key={item.name}
                        className="flex items-start gap-2 text-xs leading-snug text-text-gray xl:text-sm"
                      >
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
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-green"
                          aria-hidden="true"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                          <path d="m9 11 3 3L22 4" />
                        </svg>
                        <span className="break-words">{item.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
              );
            })}
          </motion.div>
          </div>
        </section>

        <section className="bg-[#f8fafc]">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 lg:py-4">
            <div className="text-center">
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="text-2xl font-bold text-heading sm:text-3xl"
              >
                Our Expertise Network
              </motion.h2>
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={viewportConfig}
                transition={{ duration: 0.65, delay: 0.15, ease: silkyEase }}
                className="mx-auto mt-2.5 h-1 w-14 origin-center rounded-full bg-accent-green"
              />
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8"
            >
              {EXPERTISE_NETWORK.map((item) => (
                <motion.div
                  key={item.id}
                  variants={smoothCard}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.3, ease: silkyEase },
                  }}
                  className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-white px-3 py-5 text-center shadow-[0_2px_8px_rgba(15,23,42,0.05)] transition-colors duration-300 hover:border-blue-100 hover:shadow-sm hover:shadow-blue-100"
                >
                  <motion.img
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.3, ease: silkyEase }}
                    src={item.iconImg}
                    alt={item.title}
                    className="h-10 w-10 object-contain"
                    loading="lazy"
                  />
                  <span className="mt-3 text-xs font-semibold text-black">
                    {item.title}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="bg-white py-8 lg:py-8">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="relative h-full overflow-hidden rounded-2xl border border-slate-100 bg-[#f4f7fe] p-6 sm:min-h-[276px] sm:p-4"
              >
                <h2 className="relative z-10 mb-2 text-2xl font-bold text-heading md:text-3xl">
                  {EXPERTS_TRUST.title}
                </h2>
                    
                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  className="relative z-10 space-y-3"
                >
                  {EXPERTS_TRUST.points.map((point) => (
                    <motion.li
                      key={point}
                      variants={{
                        hidden: { opacity: 0, x: -14 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.6, ease: silkyEase },
                        },
                      }}
                      className="flex items-center gap-2"
                    >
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
                        className="h-4 w-4 shrink-0 text-accent-green"
                        aria-hidden="true"
                      >
                        <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                        <path d="m9 11 3 3L22 4" />
                      </svg>
                      <span className="text-sm font-medium text-text-gray lg:text-[13px] xl:text-sm">
                        {point}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>

                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none mt-4 ml-auto block h-40 w-full sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:h-[190px] sm:w-[58%] sm:max-w-none lg:h-[148px] lg:w-[46%] xl:h-[190px] xl:w-[58%]"
                >
                  <SvgaPlayer
                    src={EXPERTS_TRUST.illustration}
                    className="h-full w-full"
                  />
                </motion.div>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="grid h-full grid-cols-2 gap-3 rounded-2xl bg-[#f4f7fe] p-3 sm:gap-4 sm:p-5"
              >
                {EXPERTS_TRUST.stats.map((stat) => (
                  <motion.div
                    key={stat.id}
                    variants={smoothCard}
                    whileHover={{
                      y: -4,
                      transition: { duration: 0.35, ease: silkyEase },
                    }}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 shadow-[0_2px_10px_rgba(15,23,42,0.05)] transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100 sm:gap-4 sm:px-5 sm:py-6"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-12 sm:w-12 ${stat.circleClass}`}
                    >
                      <Icon name={stat.icon} className="h-4 w-4 sm:h-6 sm:w-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-lg font-extrabold text-heading sm:text-2xl">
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
          </div>
        </section>

        <section id="contact" className="bg-white pb-10">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={viewportConfig}
              transition={{ duration: 1.15, ease: silkyEase }}
              className="relative overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_85%_120%_at_95%_100%,#e3eeff_0%,#93bbfc_22%,#3a76f4_48%,#1d63ed_75%)] px-6 py-5 text-white shadow-lg sm:px-10 sm:py-6"
            >
              <div
                className="pointer-events-none absolute -bottom-16 left-[43%] h-44 w-44 rounded-full bg-white/[0.03]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -top-12 -right-8 h-52 w-52 rounded-full bg-white/[0.03]"
                aria-hidden="true"
              />
              <div className="relative z-10 grid grid-cols-1 items-center gap-5 md:grid-cols-12">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  custom={0.08}
                  className="md:col-span-5"
                >
                  <h2 className="text-xl font-extrabold sm:text-2xl md:text-lg lg:text-xl xl:text-2xl">
                    {EXPERTS_CTA.title}
                  </h2>
                  <p className="mt-1 text-sm text-blue-100 md:text-[11px] lg:text-xs xl:text-sm">
                    {EXPERTS_CTA.subtitle}
                  </p>
                </motion.div>

                <div className="flex justify-start md:col-span-3 md:justify-center">
                  <motion.div
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.25, ease: silkyEase }}
                  >
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-600 shadow-sm transition-colors duration-250 hover:bg-blue-50 md:px-3.5 md:text-xs lg:px-5 lg:text-sm"
                    >
                      <span>{EXPERTS_CTA.ctaLabel}</span>
                      <Icon name="arrowRight" className="h-4 w-4 shrink-0" />
                    </Link>
                  </motion.div>
                </div>

                <div className="flex items-center justify-between gap-4 md:col-span-4 md:gap-2 lg:gap-4">
                  <div className="flex items-center gap-4 md:gap-2.5 lg:gap-4">
                    <span
                      className="hidden h-10 w-px bg-white/25 md:block"
                      aria-hidden="true"
                    />

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 md:h-9 md:w-9 lg:h-10 lg:w-10">
                      <span className="text-lg leading-none" aria-hidden="true">
                        ☎
                      </span>
                    </span>

                    <div>
                      <p className="text-xs text-blue-100">Call Us Now</p>
                      <a
                        href="tel:+917705015444"
                        className="whitespace-nowrap text-base font-extrabold text-white hover:underline md:text-sm lg:text-base"
                      >
                        {EXPERTS_CTA.phone}
                      </a>
                    </div>
                  </div>

                  {/* SVGA Animation */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="h-14 w-14 shrink-0 overflow-hidden md:h-11 md:w-11 lg:h-14 lg:w-14"
                  >
                    <SvgaPlayer
                      src={EXPERTS_CTA.targetImage}
                      className="h-full w-full"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div >
    </>
  );
}

export default Experts;