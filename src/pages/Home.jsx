import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import correctMarkIcon from '../assets/correctMarkIcon.png';
import AnimatedStatValue from '../components/common/AnimatedStatValue';
import CtaBanner from '../components/common/CtaBanner';
import DevelopmentProcess from '../components/common/DevelopmentProcess';
import Icon from '../components/common/Icon';
import ImagePlaceholder from '../components/common/ImagePlaceholder';
import ProjectCard from '../components/common/ProjectCard';
import SectionHeader from '../components/common/SectionHeader';
import TeamEmailLink from '../components/common/TeamEmailLink';
import TechMarquee from '../components/common/TechMarquee';
import SvgaPlayer from "../components/common/SvgaPlayer";
import heroImage from "../assets/hero_tight_crop.svga"
import { Link } from 'react-router-dom';
import {
  GALLERY_IMAGES,
  HERO_DATA,
  INDUSTRIES_DATA,
  PROCESS_STEPS,
  SERVICES_DATA,
  STATS_DATA,
  TECH_STACK,
  WHY_CHOOSE_DATA,
} from '../constants/homeData';
import { usePortfolioProjects } from '../hooks/usePortfolioProjects';
import { useTeams } from '../hooks/useTeams';
import { useTestimonials } from '../hooks/useTestimonials';
import SEO from '../components/seo/SEO';
import { SEO_DATA } from '../constants/seoData';

import {
  fadeRight,
  fadeUp,
  silkyEase,
  smoothCard,
  viewportConfig,
} from '../constants/motionVariants';

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 1.15, delay, ease: silkyEase },
  }),
};

const staggerContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

const portfolioViewport = {
  once: false,
  amount: 0.4,
  margin: '0px 0px -40px 0px',
};

function Home() {
  const { data: portfolioProjects = [] } = usePortfolioProjects();
  const { data: teams = [] } = useTeams();
  const { data: testimonials = [] } = useTestimonials();
  const [expandedTestimonials, setExpandedTestimonials] = useState({});
  const [isProjectsPaused, setIsProjectsPaused] = useState(false);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);
  const testimonialsTrackRef = useRef(null);
  const projectsTrackRef = useRef(null);
  const servicesTrackRef = useRef(null);

  const scrollServices = (direction) => {
    const slider = servicesTrackRef.current;
    if (!slider) return;
    const card = slider.firstElementChild;
    const step = card ? card.offsetWidth + 14 : 260;
    slider.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const slider = projectsTrackRef.current;
    if (!slider || isProjectsPaused) return;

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

    const isMobile = window.innerWidth < 1024;
    const intervalDelay = isMobile ? 3200 : 2800;

    const interval = window.setInterval(() => {
      const card = slider.firstElementChild;
      if (!card) return;

      const maxScroll = slider.scrollWidth - slider.clientWidth;
      if (maxScroll <= 4) return;

      const stepSize = card.offsetWidth + 14;
      const nextScroll = slider.scrollLeft + stepSize;
      const targetLeft =
        slider.scrollLeft >= maxScroll - 8 || nextScroll >= maxScroll - 5
          ? 0
          : Math.min(nextScroll, maxScroll);

      animateScroll(targetLeft, window.innerWidth < 1024 ? 950 : 650);
    }, intervalDelay);

    return () => {
      window.clearInterval(interval);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isProjectsPaused]);

  useEffect(() => {
  const slider = testimonialsTrackRef.current;
  if (!slider) return;

  if (window.innerWidth >= 1024) return;

  const interval = setInterval(() => {
    const card = slider.firstElementChild;
    if (!card) return;

    const maxScroll = slider.scrollWidth - slider.clientWidth;
    const nextScroll = slider.scrollLeft + card.offsetWidth + 16;

    slider.scrollTo({
      left: nextScroll >= maxScroll - 5 ? 0 : nextScroll,
      behavior: "smooth",
    });
  }, 3000);

  return () => clearInterval(interval);
}, []);

  const toggleTestimonial = (id) => {
    setExpandedTestimonials((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>


      <SEO {...SEO_DATA.home} />
      <div className="overflow-x-clip">

<section
  id="home"
  className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/30 to-white pt-4 pb-4 lg:pt-5 lg:pb-5"
>
  <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">

      {/* Left Content */}
      <div className="lg:col-span-6">

        <motion.span
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.04}
          className="mb-2 inline-flex items-center rounded-full border border-gray-300 bg-[#F9FAFB] px-4 py-1.5 text-sm font-semibold text-[#6B7280] shadow-2xs"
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
            className="mr-1.5 h-3.5 w-3.5 fill-amber-400 text-amber-400"
            aria-hidden="true"
          >
            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
          </svg>
          <span>{HERO_DATA.badge}</span>
        </motion.span>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.14}
          className="mb-5 text-[2.5rem] leading-[1.15] font-semibold tracking-tight text-heading md:text-5xl lg:text-[3rem]"
        >
          {HERO_DATA.titleLine1}
          <br />
          {HERO_DATA.titleLine2}
          <br />
          <span className="text-accent-green">
            {HERO_DATA.titleHighlight}
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.26}
          className="mt-4 max-w-lg text-base leading-relaxed font-medium text-brand-muted sm:text-[17px]"
        >
          {HERO_DATA.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.36}
          className="mt-6 flex flex-wrap items-center gap-3"
        >
          {/* Primary Button */}
          <motion.div
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: silkyEase }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-btn-bg px-7 py-2.5 text-base font-semibold text-white transition-colors duration-300 hover:bg-blue-700"
            >
              <span>{HERO_DATA.primaryCta}</span>
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Secondary Button */}
          <motion.div
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: silkyEase }}
          >
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-7 py-2 text-base font-semibold text-heading transition-colors duration-300 hover:border-btn-bg hover:bg-btn-bg hover:text-white"
            >
              <span>{HERO_DATA.secondaryCta}</span>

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

        {/* Trusted Clients */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.48}
          className="mt-5.5"
        >
          <p className="text-sm font-semibold text-black">
            {HERO_DATA.trustedLabel}
          </p>

          <div className="mt-2 flex items-center">
            <div className="flex -space-x-2">
              {HERO_DATA.clientAvatars.map((avatar, index) => (
                <motion.img
                  key={index}
                  initial={{ opacity: 0, x: -10, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.52 + index * 0.06,
                    ease: silkyEase,
                  }}
                  src={avatar}
                  alt={`Client ${index + 1}`}
                  className="relative z-10 h-9 w-9 rounded-full border-2 border-white object-cover"
                />
              ))}

              <motion.span
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.78,
                  ease: silkyEase,
                }}
                className="relative z-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-blue-600 text-xs font-bold text-white"
              >
                +
              </motion.span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Side - SVGA Animation */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 1.2,
          delay: 0.25,
          ease: silkyEase,
        }}
        className="hidden lg:col-span-6 lg:block"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
          className="relative h-[400px] w-full overflow-hidden xl:h-[440px]"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <SvgaPlayer
              src={heroImage}
              className="h-full w-full "
            />
          </div>
        </motion.div>
      </motion.div>

    </div>
  </div>
</section>




      <section
        aria-label="Company metrics"
        className="relative z-10 bg-white pt-2 pb-4"
      >
        <div className="mx-auto max-w-[1440px] px-2.5 sm:px-6 lg:px-9">
          <motion.div
            ref={testimonialsTrackRef}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-2 gap-2 sm:gap-5 md:grid-cols-4 lg:gap-4 xl:gap-7"
          >
            {STATS_DATA.map((stat) => (
              <motion.div
                key={stat.id}
                variants={smoothCard}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="flex min-h-[76px] items-center gap-2 rounded-xl border border-slate-200/70 bg-white px-2.5 py-3 shadow-[0_8px_28px_rgba(15,23,42,0.06)] transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100 sm:min-h-0 sm:gap-3 sm:px-3.5 sm:py-3.5 md:gap-2 md:px-2.5 md:py-3 lg:gap-3 lg:px-3.5 lg:py-3.5 xl:gap-4 xl:px-5 xl:py-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:h-11 sm:w-11 md:h-9 md:w-9 lg:h-11 lg:w-11 xl:h-14 xl:w-14">
                  <Icon name={stat.icon} className="h-4.5 w-4.5 sm:h-5.5 sm:w-5.5 md:h-4.5 md:w-4.5 lg:h-5.5 lg:w-5.5 xl:h-7 xl:w-7" />
                </div>
                <div className="min-w-0">
                  <p className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl md:text-lg lg:text-xl xl:text-2xl">
                    <AnimatedStatValue value={stat.value} />
                  </p>
                  <p className="text-[11.5px] font-medium leading-tight text-brand-muted sm:text-xs md:text-[10.5px] lg:text-xs xl:text-sm">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="services" className="bg-white pt-4 pb-2 lg:pt-5 lg:pb-3">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <SectionHeader
              eyebrow="WHAT WE DO"
              title="Our Services"
              subtitle="End-to-end digital solutions to accelerate your business growth."
              titleClassName="mt-1.5 text-2xl md:text-2xl font-semibold text-heading"
            />
            <div className="flex items-center gap-2 pb-1">
              <button
                type="button"
                onClick={() => scrollServices(-1)}
                aria-label="Scroll services left"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
              >
                <Icon name="arrowRight" className="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => scrollServices(1)}
                aria-label="Scroll services right"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
              >
                <Icon name="arrowRight" className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          <motion.div
            ref={servicesTrackRef}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.02 }}
            className="mt-2.5 flex items-stretch gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pt-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {SERVICES_DATA.map((service) => (
              <motion.article
                key={service.id}
                variants={smoothCard}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="group flex min-h-[260px] w-[245px] shrink-0 snap-start flex-col justify-between rounded-xl border border-slate-100 bg-white px-4.5 py-5 shadow-[0_6px_24px_rgba(15,23,42,0.05)] transition-colors duration-300 hover:border-blue-50 hover:shadow-blue-100 sm:w-[255px] md:w-[calc((100%-28px)/3.2)] lg:w-[calc((100%-42px)/4.2)] xl:w-[calc((100%-84px)/6.2)]"
              >
                <div>
                  <motion.div
                    whileHover={{ scale: 1.07, rotate: [0, -4, 4, 0] }}
                    transition={{ duration: 0.5, ease: silkyEase }}
                    className={`flex h-15 w-15 items-center justify-center rounded-xl ${service.accentBg}`}
                  >
                    <img
                      src={service.iconImg}
                      alt={service.title}
                      className={`${service.iconClassName || 'h-8 w-8'} object-contain`}
                    />
                  </motion.div>
                  <h3 className="mt-4 text-[15px] font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-brand-muted">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 flex justify-end">
  <Link
    to="/services"
    aria-label={`Learn more about ${service.title}`}
    className="text-blue-600 transition-transform duration-300 group-hover:translate-x-1"
  >
    <Icon name="arrowRight" className="h-3.5 w-3.5" />
  </Link>
</div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>


      <section id="life" className="bg-slate-50/70 pt-5 pb-2 lg:pt-6 lg:pb-2">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-4 lg:gap-8 xl:gap-10">
            
<div className="md:col-span-5">
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={viewportConfig}
  >
    <span className="inline-block rounded-full bg-brand-badge px-[14.5px] py-[4.5px] text-xs font-bold tracking-wider text-blue-600 uppercase">
      LIFE AT FOUNDER CODE
    </span>

    <h2 className="mt-3 mb-4 text-2xl font-semibold text-heading md:text-base lg:text-xl">
      We build products and create amazing memories
    </h2>
  </motion.div>

  <motion.div
    variants={staggerContainer}
    initial="hidden"
    whileInView="visible"
    viewport={viewportConfig}
    className="mt-5 grid grid-cols-3 gap-2"
  >
    {/* First Large Image */}
    <motion.div
      variants={smoothCard}
      onClick={() => setSelectedGalleryImage(GALLERY_IMAGES[0])}
      className="col-span-1 row-span-2 h-[145px] cursor-pointer overflow-hidden rounded-xl sm:h-[178px] md:h-[148px] lg:h-[190px]"
    >
      <img
        src={GALLERY_IMAGES[0].src}
        alt={GALLERY_IMAGES[0].label}
        className="h-full w-full object-fill"
      />
    </motion.div>

    {/* Middle Images */}
    <div className="col-span-1 flex flex-col gap-2">
      <motion.div
        variants={smoothCard}
        onClick={() => setSelectedGalleryImage(GALLERY_IMAGES[1])}
        className="h-[70px] cursor-pointer overflow-hidden rounded-xl sm:h-[84px] md:h-[77px] lg:h-[90px]"
      >
        <img
          src={GALLERY_IMAGES[1].src}
          alt={GALLERY_IMAGES[1].label}
          className="h-full w-full object-fill"
        />
      </motion.div>

      <motion.div
        variants={smoothCard}
        onClick={() => setSelectedGalleryImage(GALLERY_IMAGES[2])}
        className="h-[70px] cursor-pointer overflow-hidden rounded-xl sm:h-[84px] md:h-[77px] lg:h-[90px]"
      >
        <img
          src={GALLERY_IMAGES[2].src}
          alt={GALLERY_IMAGES[2].label}
          className="h-full w-full object-fill"
        />
      </motion.div>
    </div>

    {/* Right Images */}
    <div className="col-span-1 flex flex-col gap-2">
      <motion.div
        variants={smoothCard}
        onClick={() => setSelectedGalleryImage(GALLERY_IMAGES[3])}
        className="h-[50px] cursor-pointer overflow-hidden rounded-xl sm:h-[58px] md:h-[55px] lg:h-[65px]"
      >
        <img
          src={GALLERY_IMAGES[3].src}
          alt={GALLERY_IMAGES[3].label}
          className="h-full w-full object-fill"
        />
      </motion.div>

      <motion.div
        variants={smoothCard}
        onClick={() => setSelectedGalleryImage(GALLERY_IMAGES[4])}
        className="h-[50px] cursor-pointer overflow-hidden rounded-xl sm:h-[58px] md:h-[55px] lg:h-[65px]"
      >
        <img
          src={GALLERY_IMAGES[4].src}
          alt={GALLERY_IMAGES[4].label}
          className="h-full w-full object-fill"
        />
      </motion.div>

      {/* View More Button */}
      <motion.div
        variants={smoothCard}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
      >
        <Link
          to="/gallery"
          className="flex h-9 items-center justify-center gap-1 rounded-xl bg-brand-badge px-2 text-[10px] leading-[1.1] font-semibold text-blue-600 transition-colors duration-300 hover:bg-btn-bg hover:text-white sm:h-11 sm:text-[11px] md:h-9 md:px-1 md:text-[9px] lg:h-11 lg:px-2 lg:text-[11px]"
        >
          <span>View More Photos</span>
          <Icon name="arrowRight" className="h-3 w-3 shrink-0" />
        </Link>
      </motion.div>
    </div>
  </motion.div>
</div>


            <div id="leadership" className="md:col-span-7">
              <motion.span
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="inline-block rounded-full bg-brand-badge px-[14.5px] py-[4.5px] text-xs font-bold tracking-wider text-blue-600 uppercase"
              >
                MEET THE LEADERSHIP
              </motion.span>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-1.5 lg:gap-2.5 xl:gap-4"
              >
                {teams.map((member) => (
                  <motion.article
                    key={member.id}
                    variants={smoothCard}
                    whileHover={{
                      y: -5,
                      transition: { duration: 0.35, ease: silkyEase },
                    }}
                    className="flex min-h-[240px] flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white px-4 py-5 text-center shadow-xs transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100 md:min-h-[195px] md:px-1 md:py-3 lg:min-h-[210px] lg:px-2 lg:py-4 xl:min-h-[240px] xl:px-4 xl:py-5"
                  >
                    <ImagePlaceholder
                      src={member.image_url}
                      alt={member.name}
                      label="Photo"
                      className="h-26 w-26 rounded-full md:h-14 md:w-14 lg:h-18 lg:w-18 xl:h-26 xl:w-26"
                      imgClassName="h-26 w-26 rounded-full object-cover md:h-14 md:w-14 lg:h-18 lg:w-18 xl:h-26 xl:w-26"
                    />
                    <h3 className="mt-4 text-sm font-bold text-heading md:mt-2.5 md:text-[10.5px] lg:mt-3 lg:text-xs xl:mt-4 xl:text-sm">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-brand-muted md:text-[9px] lg:text-[10.5px] xl:text-xs">
                      {member.designation}
                    </p>

                    <div className="mt-4 flex items-center gap-3 text-black">
                      {member.linkedin_url ? (
                        <a
                          href={member.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} LinkedIn`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full transition hover:text-blue-600"
                        >
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          >
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect width="4" height="12" x="2" y="9" />
                            <circle cx="4" cy="4" r="2" />
                          </svg>
                        </a>
                      ) : null}
                      {member.email ? (
                        <TeamEmailLink
                          email={member.email}
                          name={member.name}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full transition hover:text-blue-600"
                        />
                      ) : null}
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

    
<section
  id="portfolio"
  className="overflow-hidden bg-slate-50/70 pt-8 pb-6 lg:pt-5 lg:pb-8"
>
  <div className="mx-auto max-w-[1442px] px-4 sm:px-6 lg:px-9">

    {/* Section Header */}
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
    >
      <SectionHeader
        eyebrow="OUR WORK"
        title="Recent Projects"
        titleClassName="mt-1.5 text-2xl md:text-2xl font-semibold text-heading"
      />

      <motion.div
        whileHover={{ x: 4 }}
        transition={{ duration: 0.25 }}
      >
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
        >
          <span>View All Projects</span>
          <Icon name="arrowRight" className="h-4 w-4" />
        </Link>
      </motion.div>
    </motion.div>

   
{/* Project Cards - Same animation as Services section */}
<motion.div
  ref={projectsTrackRef}
  onMouseEnter={() => setIsProjectsPaused(true)}
  onMouseLeave={() => setIsProjectsPaused(false)}
  onTouchStart={() => setIsProjectsPaused(true)}
  onTouchEnd={() => setIsProjectsPaused(false)}
  variants={staggerContainer}
  initial="hidden"
  whileInView="visible"
  viewport={viewportConfig}
  className="
    mt-5 flex items-start
    gap-3.5 overflow-x-auto pb-3 pt-5
    [scrollbar-width:none]
    [&::-webkit-scrollbar]:hidden
  "
>
 
{portfolioProjects.slice(0, 6).map((project, index) => (
  <ProjectCard
    key={project.id}
    project={project}
    index={index}
    headingAs="h3"
    imageLoading="eager"
    to="/portfolio"
    variants={smoothCard}
    className="w-full shrink-0 snap-start sm:w-[calc((100%-12px)/2)] md:w-[calc((100%-24px)/3)] lg:w-[calc((100%-42px)/4)] xl:w-[calc((100%-48px)/5)]"
  />
))}

</motion.div>



  </div>
</section>


      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        <TechMarquee items={TECH_STACK} />
      </motion.div>

      <section
        id="about"
        className=" bg-white pt-6 pb-2 lg:pt-7 lg:pb-3"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="lg:col-span-6"
            >
              <DevelopmentProcess
                eyebrow="OUR PROCESS"
                title="Our Development Process"
                eyebrowClassName="inline-block rounded-full bg-brand-badge px-[14.5px] py-[4.5px] text-xs font-bold tracking-[0.12em] text-blue-600 uppercase"
                titleClassName="mt-1.5 text-[23px] font-bold tracking-tight text-slate-900 sm:text-[29px] lg:text-[33px]"
                steps={PROCESS_STEPS}
                compact
              />
            </motion.div>

            <div className="lg:col-span-6">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
              >
                <SectionHeader
                  eyebrow="WHY CHOOSE US"
                  eyebrowClassName="inline-block rounded-full bg-brand-badge px-[14.5px] py-[4.5px] text-xs font-bold tracking-[0.12em] text-blue-600 uppercase"
                  titleClassName="mt-1.5 text-[23px] leading-[1.1] font-bold tracking-tight text-slate-900 sm:text-[29px] lg:text-[33px]"
                  title={
                    <>
                      Why Clients Choose
                      <br />
                      Founder Code
                    </>
                  }
                />
              </motion.div>

              <div className="mt-3 grid grid-cols-1 items-start gap-6 sm:grid-cols-12">
                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  className="space-y-3.5 sm:col-span-7"
                >
                  {WHY_CHOOSE_DATA.points.map((point) => (
                    <motion.li
                      key={point}
                      variants={{
                        hidden: { opacity: 0, x: -16 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.65, ease: silkyEase },
                        },
                      }}
                      className="flex items-start gap-2.5"
                    >
                      <img
                        src={correctMarkIcon}
                        alt=""
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 object-contain"
                      />
                      <span className="text-xs font-medium text-brand-muted sm:text-[13.5px]">
                        {point}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>

                <motion.div
  variants={fadeRight}
  initial="hidden"
  whileInView="visible"
  viewport={viewportConfig}
  custom={0.12}
  className="sm:col-span-5 sm:-mt-28"
>
   <motion.div
    animate={{ y: [0, -5, 0] }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
    className="w-full"
  >
    <SvgaPlayer
      src={WHY_CHOOSE_DATA.illustration}
      className="h-[230px] w-full sm:h-[370px] lg:h-[400px] lg:translate-x-4"
    />
  </motion.div>
</motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mt-2 bg-slate-50/60 pt-4 pb-4 lg:-mt-12 lg:pt-2 lg:pb-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-2xl font-semibold text-heading md:text-2xl"
          >
            Industries We Serve
          </motion.h2>

          <motion.div
            ref={testimonialsTrackRef}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8"
          >
            {INDUSTRIES_DATA.map((industry) => (
              <motion.div
                key={industry.id}
                variants={smoothCard}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.3, ease: silkyEase },
                }}
                className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-white px-2.5 py-3.5 text-center shadow-md transition-colors duration-300 hover:border-blue-100 hover:shadow-blue-100 sm:px-3 sm:py-5"
              >
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3, ease: silkyEase }}
                  className={`flex h-10 w-10 items-center justify-center rounded-full sm:h-12 sm:w-12 ${industry.bg} ${industry.text}`}
                >
                  <img
                    src={industry.iconImg}
                    alt={industry.name}
                    className="h-5 w-5 object-contain sm:h-7 sm:w-7"
                  />
                </motion.div>
                <span className="mt-2 text-xs font-semibold text-black sm:mt-2.5 sm:text-sm">
                  {industry.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="testimonials" className="bg-white pt-5 pb-5 lg:pt-6 lg:pb-6">
  <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
    >
      <SectionHeader
        eyebrow="TESTIMONIALS"
        title="What Our Clients Say"
        titleClassName="mt-1.5 text-2xl md:text-2xl font-semibold text-heading"
      />
    </motion.div>

    <motion.div
      ref={testimonialsTrackRef}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="mt-3.5 flex items-start gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-2 lg:gap-[20.5px] lg:overflow-visible lg:pb-0 xl:grid-cols-4"
    >
      {testimonials.map((item) => {
        const isExpanded = !!expandedTestimonials[item.id];
        const rating = Math.max(0, Number(item.rating) || 0);
        const roleLabel = [item.designation, item.company]
          .filter(Boolean)
          .join(', ');

        return (
          <motion.article
            key={item.id}
            variants={smoothCard}
            whileHover={{
              y: -4,
              transition: { duration: 0.35, ease: silkyEase },
            }}
            className="flex min-h-[245px] w-[98%] shrink-0 flex-col justify-between rounded-xl border border-slate-100 bg-white px-5 py-6 transition-shadow duration-300 hover:shadow-lg hover:shadow-blue-100 sm:min-h-0 sm:w-[48%] sm:p-5 lg:w-auto lg:shrink"
          >
            <div>
              <div className="flex items-center gap-3">
                <ImagePlaceholder
                  src={item.image_url}
                  alt={item.name}
                  label=""
                  className="h-12 w-12 shrink-0 rounded-full"
                  imgClassName="h-10 w-10 rounded-full object-cover"
                />

                <div className="min-w-0">
                  <h3 className="truncate text-[15px] font-bold text-slate-900">
                    {item.name}
                  </h3>
                  {roleLabel ? (
                    <p className="truncate text-xs text-brand-muted">
                      {roleLabel}
                    </p>
                  ) : null}
                </div>
              </div>

              {rating > 0 ? (
                <div
                  className="mt-3 flex items-center gap-0.5 text-yellow-400"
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
                      className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
                      aria-hidden="true"
                    >
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  ))}
                </div>
              ) : null}

              <p
                className={`mt-2.5 text-[14px] leading-relaxed text-brand-muted ${
                  isExpanded ? "" : "line-clamp-4"
                }`}
              >
                {item.testimonial}
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleTestimonial(item.id)}
              className="mt-3 cursor-pointer self-start text-xs font-semibold text-blue-600"
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          </motion.article>
        );
      })}
    </motion.div>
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

    <AnimatePresence>
      {selectedGalleryImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setSelectedGalleryImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedGalleryImage.label}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-sm"
        >
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.35, ease: silkyEase }}
            src={selectedGalleryImage.src}
            alt={selectedGalleryImage.label}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-full rounded-xl shadow-2xl"
          />
          <button
            type="button"
            onClick={() => setSelectedGalleryImage(null)}
            aria-label="Close image"
            className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-colors hover:bg-slate-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}

export default Home;