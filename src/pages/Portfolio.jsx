import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import rocketSvga from '../assets/rocket_animation_2.0.svga';
import AnimatedStatValue from '../components/common/AnimatedStatValue';
import Breadcrumb from '../components/common/Breadcrumb';
import DevelopmentProcess from '../components/common/DevelopmentProcess';
import Icon from '../components/common/Icon';
import ProjectCard from '../components/common/ProjectCard';
import { Link } from 'react-router-dom';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_CTA,
  PORTFOLIO_HERO,
  PORTFOLIO_STATS,
} from '../constants/portfolioData';
import { usePortfolioProjects } from '../hooks/usePortfolioProjects';
import { useTestimonials } from '../hooks/useTestimonials';
import { SEO_DATA } from '../constants/seoData';
import SEO from '../components/seo/SEO';
import SvgaPlayer from '../components/common/SvgaPlayer';

import {
  fadeRight,
  fadeUp,
  silkyEase,
  smoothCard,
  staggerContainer,
  viewportConfig,
} from '../constants/motionVariants';

function Portfolio() {
  const { data: portfolioProjects = [] } = usePortfolioProjects();
  const { data: testimonials = [] } = useTestimonials();
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [testimonialStart, setTestimonialStart] = useState(0);
  const [expandedTestimonialId, setExpandedTestimonialId] = useState(null);
  const [isTestimonialHovered, setIsTestimonialHovered] = useState(false);
  const testimonialsTrackRef = useRef(null);

  useEffect(() => {
    const slider = testimonialsTrackRef.current;
    if (
      !slider ||
      window.innerWidth >= 768 ||
      expandedTestimonialId !== null ||
      isTestimonialHovered
    ) {
      return undefined;
    }

    let rafId = null;

    const animateScroll = (targetLeft, duration = 900) => {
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

      const stepSize = card.offsetWidth + 16;
      const nextScroll = slider.scrollLeft + stepSize;
      const targetLeft =
        slider.scrollLeft >= maxScroll - 8 || nextScroll >= maxScroll - 5
          ? 0
          : Math.min(nextScroll, maxScroll);

      animateScroll(targetLeft);
    }, 3000);

    return () => {
      window.clearInterval(interval);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [expandedTestimonialId, isTestimonialHovered, testimonials.length]);

  const maxTestimonialStart = Math.max(testimonials.length - 3, 0);

  useEffect(() => {
    if (
      window.innerWidth < 768 ||
      maxTestimonialStart <= 0 ||
      expandedTestimonialId !== null ||
      isTestimonialHovered
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setTestimonialStart((prev) =>
        prev >= maxTestimonialStart ? 0 : prev + 1,
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, [maxTestimonialStart, expandedTestimonialId, isTestimonialHovered]);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? portfolioProjects
      : activeCategory === 'Others'
        ? portfolioProjects.filter(
            (item) =>
              ![
                'Service Provider',
                'E-Commerce',
                'Healthcare',
                'Hospitality',
                'Finance',
                'Logistics',
                'Education',
                'Dating & Matrimony',
              ].includes(item.category),
          )
        : portfolioProjects.filter((item) => item.category === activeCategory);

  return (
    <>
    <SEO {...SEO_DATA.portfolio} />
      <div className="overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: silkyEase }}
      >
        <Breadcrumb current="Portfolio" className="pt-5 pb-1" />
      </motion.div>

      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-2 lg:pt-4 lg:pb-3">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.08}
                className="mb-4 text-3xl leading-[1.1] font-semibold text-heading md:text-4xl lg:text-[47px]"
              >
                {PORTFOLIO_HERO.titleLine1}
                <span className="block text-accent-green">
                  {PORTFOLIO_HERO.titleHighlight}
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.2}
                className="mb-[31px] max-w-lg text-base leading-relaxed font-medium text-gray-600"
              >
                {PORTFOLIO_HERO.subtitle}
              </motion.p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-2 gap-y-4 sm:ml-2 sm:flex sm:items-center sm:divide-x sm:divide-slate-200"
              >
                {PORTFOLIO_STATS.map((stat, index) => (
                  <motion.div
                    key={stat.id}
                    variants={smoothCard}
                    className={`flex items-center gap-3 lg:gap-2 xl:gap-3 ${
                      index === 0 ? 'sm:pr-5 lg:pr-2.5 xl:pr-5' : 'sm:px-5 lg:px-2.5 xl:px-5'
                    }`}
                  >
                    <img
                      src={stat.iconImg}
                      alt={stat.label}
                      className="h-[21px] w-[21px] shrink-0 object-contain"
                    />
                    <div>
                      <p className="text-lg leading-tight font-extrabold text-heading lg:text-base xl:text-lg">
                        <AnimatedStatValue value={stat.value} />
                      </p>
                      <p className="text-xs font-medium whitespace-nowrap text-brand-muted lg:text-[10.5px] xl:text-xs">
                        {stat.label}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            
<motion.div
  variants={fadeRight}
  initial="hidden"
  animate="visible"
  custom={0.16}
  className="hidden lg:col-span-6 lg:-mt-14 lg:block"
>
  <motion.div
    initial={{ scale: 1.04 }}
    animate={{ scale: 1, y: [0, -6, 0] }}
    transition={{
      scale: {
        duration: 1.15,
        delay: 0.16,
        ease: silkyEase,
      },
      y: {
        duration: 5.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1.2,
      },
    }}
    className="mx-auto w-[100%]"
  >
    <div className="relative h-[360px] w-full overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-full w-full">
          <SvgaPlayer
            src={PORTFOLIO_HERO.heroImage}
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  </motion.div>
</motion.div>

          </div>
        </div>
      </section>

      <section className="bg-slate-50/50 pt-[15px] pb-6 lg:pt-[19px] lg:pb-7">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            role="tablist"
            aria-label="Filter projects by category"
            className="no-scrollbar flex flex-nowrap items-center gap-3 overflow-x-auto pb-1"
          >
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.25, ease: silkyEase }}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`group inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl border px-[16px] py-[5px] text-sm font-semibold whitespace-nowrap transition-colors duration-250 ${
                    isActive
                      ? 'border-btn-bg bg-btn-bg text-white shadow-sm'
                      : 'border-slate-200 bg-white text-brand-muted hover:border-btn-bg hover:bg-btn-bg hover:text-white hover:shadow-sm hover:shadow-blue-100'
                  }`}
                >
                  <img
                    src={cat.iconImg}
                    alt=""
                    aria-hidden="true"
                    className={`h-4 w-4 object-contain transition ${
                      isActive
                        ? 'brightness-0 invert'
                        : 'group-hover:brightness-0 group-hover:invert'
                    }`}
                  />
                  <span>{cat.label}</span>
                </motion.button>
              );
            })}
          </motion.div>

          <div
            key={activeCategory}
            className="mt-7 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-5 xl:grid-cols-5 xl:gap-6"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        <DevelopmentProcess
          showHeader={false}
          sectionClassName="bg-white pt-5 pb-4 lg:pt-6 lg:pb-5"
        />
      </motion.div>

      <section className="bg-white pt-5 pb-5 lg:pt-6 lg:pb-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center text-2xl font-bold text-heading sm:text-[30px]"
          >
            What Our Clients Say
          </motion.h2>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            custom={0.1}
            className="relative mt-8"
            onMouseEnter={() => setIsTestimonialHovered(true)}
            onMouseLeave={() => setIsTestimonialHovered(false)}
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setExpandedTestimonialId(null);
                setTestimonialStart((prev) =>
                  prev <= 0 ? maxTestimonialStart : prev - 1,
                );
              }}
              aria-label="Previous testimonials"
              className="absolute top-1/2 -left-4 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:border-blue-600 hover:text-blue-600 md:left-0 md:flex lg:-left-2 xl:-left-4"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
            </motion.button>

            <div
              ref={testimonialsTrackRef}
              onTouchStart={() => setIsTestimonialHovered(true)}
              onTouchEnd={() => setIsTestimonialHovered(false)}
              className="flex items-start gap-4 overflow-x-auto px-1 pb-3 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden"
            >
              {testimonials.map((item) => {
                const isExpanded = expandedTestimonialId === item.id;
                const rating = Math.max(0, Number(item.rating) || 0);
                const roleLabel = [item.designation, item.company]
                  .filter(Boolean)
                  .join(', ');
                return (
                  <div key={item.id} className="w-[99%] shrink-0">
                    <article className="flex flex-col justify-between rounded-xl border border-slate-100 bg-white py-5 pl-3 pr-4 shadow-sm transition-shadow hover:shadow-md hover:shadow-blue-100">
                      <div className="flex items-start gap-3">
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="h-14 w-14 shrink-0 rounded-full object-cover"
                          decoding="async"
                        />
                        <div className="min-w-0">
                          <p
                            className={`text-sm leading-relaxed text-text-gray italic ${
                              isExpanded ? '' : 'line-clamp-4'
                            }`}
                          >
                            {item.testimonial}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedTestimonialId(
                                isExpanded ? null : item.id,
                              )
                            }
                            className="mt-1.5 mb-3 cursor-pointer text-xs font-semibold text-blue-600 not-italic"
                          >
                            {isExpanded ? 'Read Less' : 'Read More'}
                          </button>

                          <div>
                            <h3 className="text-[15px] font-bold text-heading">
                              {item.name}
                            </h3>
                            {roleLabel ? (
                              <p className="text-[13px] text-text-gray">
                                {roleLabel}
                              </p>
                            ) : null}
                            {rating > 0 ? (
                              <div
                                className="mt-1.5 flex items-center gap-1"
                                aria-label={`${rating} out of 5 stars`}
                              >
                                {Array.from({ length: rating }).map((_, starIdx) => (
                                  <svg
                                    key={starIdx}
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-3.5 w-3.5 fill-current text-yellow-400"
                                    aria-hidden="true"
                                  >
                                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                                  </svg>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            <div className="-mx-3 hidden overflow-hidden py-2 md:block">
              <motion.div
                className="flex items-start"
                animate={{ x: `-${testimonialStart * (100 / 3)}%` }}
                transition={{ duration: 0.65, ease: silkyEase }}
              >
                {testimonials.map((item) => {
                  const isExpanded = expandedTestimonialId === item.id;
                  const rating = Math.max(0, Number(item.rating) || 0);
                  const roleLabel = [item.designation, item.company]
                    .filter(Boolean)
                    .join(', ');
                  return (
                    <div
                      key={item.id}
                      className="w-full shrink-0 px-3 md:w-1/3 md:px-2 lg:px-2.5 xl:px-3"
                    >
                      <article className="flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md hover:shadow-blue-100 md:p-3.5 lg:p-4 xl:p-5">
                        <div className="flex items-start gap-4 md:gap-2.5 lg:gap-3 xl:gap-4">
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="h-14 w-14 shrink-0 rounded-full object-cover md:h-10 md:w-10 lg:h-12 lg:w-12 xl:h-14 xl:w-14"
                            decoding="async"
                          />
                          <div className="min-w-0">
                            <p
                              className={`text-sm leading-relaxed text-text-gray italic md:text-xs lg:text-[13px] xl:text-sm ${
                                isExpanded ? '' : 'line-clamp-4'
                              }`}
                            >
                              {item.testimonial}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedTestimonialId(
                                  isExpanded ? null : item.id,
                                )
                              }
                              className="mt-1.5 mb-3 cursor-pointer text-xs font-semibold text-blue-600 not-italic"
                            >
                              {isExpanded ? 'Read Less' : 'Read More'}
                            </button>

                            <div>
                              <h3 className="text-[15px] font-bold text-heading">
                                {item.name}
                              </h3>
                              {roleLabel ? (
                                <p className="text-[13px] text-text-gray">
                                  {roleLabel}
                                </p>
                              ) : null}
                              {rating > 0 ? (
                                <div
                                  className="mt-1.5 flex items-center gap-1"
                                  aria-label={`${rating} out of 5 stars`}
                                >
                                  {Array.from({ length: rating }).map((_, starIdx) => (
                                    <svg
                                      key={starIdx}
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      className="h-3.5 w-3.5 fill-current text-yellow-400"
                                      aria-hidden="true"
                                    >
                                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                                    </svg>
                                  ))}
                                </div>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setExpandedTestimonialId(null);
                setTestimonialStart((prev) =>
                  prev >= maxTestimonialStart ? 0 : prev + 1,
                );
              }}
              aria-label="Next testimonials"
              className="absolute top-1/2 -right-4 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:border-blue-600 hover:text-blue-600 md:right-0 md:flex lg:-right-2 xl:-right-4"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </motion.button>
          </motion.div>

          {maxTestimonialStart > 0 ? (
            <div className="mt-6 hidden items-center justify-center gap-2 md:flex">
              {Array.from({ length: maxTestimonialStart + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setTestimonialStart(idx)}
                  aria-label={`Show testimonial slide ${idx + 1}`}
                  className={`h-2 w-2 cursor-pointer rounded-full transition ${
                    testimonialStart === idx ? 'bg-blue-600' : 'bg-slate-300'
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </section>

    
<section id="contact" className="bg-white pt-0 pb-12 lg:pb-14">
  <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">

    <motion.div
      initial={{ opacity: 0, y: 35, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={viewportConfig}
      transition={{ duration: 1.15, ease: silkyEase }}
      className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-blue-100/70 bg-[#eef4ff] px-6 py-5 shadow-2xs sm:px-10 md:flex-row md:gap-4 md:px-6 lg:gap-6 lg:px-8 xl:px-10"
    >

      {/* Left Side - SVGA */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={viewportConfig}
        transition={{
          duration: 1.15,
          delay: 0.12,
          ease: silkyEase,
        }}
        className="hidden shrink-0 md:block"
      >
        <div className="relative h-32 w-32 overflow-hidden sm:h-36 sm:w-36 md:h-24 md:w-24 lg:ml-5 lg:h-32 lg:w-32 xl:h-36 xl:w-36">
          <SvgaPlayer
            src={PORTFOLIO_CTA.leftImage}
            className="h-full w-full"
          />
        </div>
      </motion.div>

      {/* Center Content */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        custom={0.12}
        className="text-center md:text-left"
      >
        <h2 className="text-2xl font-bold text-[#111827] sm:text-[28px] md:text-lg lg:text-[21px] lg:whitespace-nowrap xl:text-[28px]">
          Have a <span className="text-accent-green">Project</span> in
          Mind?
        </h2>

        <p className="mt-1.5 text-sm text-text-gray sm:text-[15px] md:text-xs lg:text-sm xl:text-[15px]">
          Let&apos;s build something extraordinary together!
        </p>
      </motion.div>

      {/* CTA Button & Contact Details */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        custom={0.18}
        className="flex flex-col items-center md:items-start xl:-translate-x-4"
      >
        <motion.div
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.25, ease: silkyEase }}
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-btn-bg px-7 py-3 text-[15px] font-semibold text-white shadow-sm transition-colors duration-250 hover:bg-blue-700 md:px-4 md:py-2.5 md:text-xs lg:px-6 lg:text-sm xl:px-7 xl:py-3 xl:text-[15px]"
          >
            <span>Book Free Consultation</span>
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="mt-3 space-y-1.5 text-sm text-[#374151] md:text-xs lg:text-[13px] xl:text-sm">
          <a
            href="tel:+917705015444"
            className="flex items-center gap-2 hover:text-[#2563EB]"
          >
            <Icon
              name="phone"
              className="h-4 w-4 shrink-0 text-[#2563EB]"
            />
            <span>+91-7705015444,</span>
          </a>

          <a
            href="mailto:info@foundercodes.com"
            className="flex items-center gap-2 hover:text-[#2563EB]"
          >
            <Icon
              name="mail"
              className="h-4 w-4 shrink-0 text-[#2563EB]"
            />
            <span>info@foundercodes.com</span>
          </a>
        </div>
      </motion.div>

      {/* Right Side - Rocket SVGA */}
      <motion.div
        initial={{ opacity: 0, x: 55 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={viewportConfig}
        transition={{
          duration: 1.3,
          delay: 0.16,
          ease: silkyEase,
        }}
        className="hidden shrink-0 md:block"
      >
        <SvgaPlayer
          src={rocketSvga}
          className="h-[136px] w-[180px] md:h-[96px] md:w-[110px] lg:h-[120px] lg:w-[150px] xl:h-[136px] xl:w-[180px]"
        />
      </motion.div>

    </motion.div>
  </div>
</section>

    </div>
    </>
  );
}

export default Portfolio;