import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import correctMarkIcon from '../assets/correctMarkIcon.png';
import Breadcrumb from '../components/common/Breadcrumb';
import CtaBanner from '../components/common/CtaBanner';
import DevelopmentProcess from '../components/common/DevelopmentProcess';
import Icon from '../components/common/Icon';
import ProjectCard from '../components/common/ProjectCard';
import SectionHeader from '../components/common/SectionHeader';
import TechMarquee from '../components/common/TechMarquee';
import { TECH_STACK } from '../constants/homeData';
import {
  SERVICES_CTA,
  SERVICES_FAQS,
  SERVICES_GRID,
  SERVICES_HERO,
  SERVICES_WHY_CHOOSE,
} from '../constants/servicesData';
import { usePortfolioProjects } from '../hooks/usePortfolioProjects';
import { SEO_DATA } from '../constants/seoData';
import SEO from '../components/seo/SEO';
import SvgaPlayer from '../components/common/SvgaPlayer';

const silkyEase = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.15, delay, ease: silkyEase },
  }),
};

const fadeRight = {
  hidden: { opacity: 0, x: 55 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 1.3, delay, ease: silkyEase },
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

const smoothCard = {
  hidden: { opacity: 0, y: 35, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1, ease: silkyEase },
  },
};

// Replays smoothly whenever an animated section re-enters the viewport.
const viewportConfig = { once: false, amount: 0.05 };

function Services() {
  const { data: portfolioProjects = [] } = usePortfolioProjects();
  const [openFaqId, setOpenFaqId] = useState(null);
  const [isProjectsPaused, setIsProjectsPaused] = useState(false);
  const projectsTrackRef = useRef(null);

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

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
    <SEO {...SEO_DATA.services} />
      <div className="overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: silkyEase }}
      >
        <Breadcrumb current="Services" className="pt-5 pb-1 lg:pt-12" />
      </motion.div>

      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-3 lg:pt-4 lg:pb-4">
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
                {SERVICES_HERO.titleLine1}
                <span className="block text-accent-green">
                  {SERVICES_HERO.titleHighlight}
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.2}
                className="mb-[31px] max-w-lg text-base leading-relaxed font-medium text-gray-600"
              >
                {SERVICES_HERO.subtitle}
              </motion.p>

              
<motion.div
  variants={fadeUp}
  initial="hidden"
  animate="visible"
  custom={0.32}
  className="mt-6 flex flex-wrap items-center gap-3"
>
  {/* Get Free Consultation */}
  <motion.div
    whileHover={{ y: -1 }}
    whileTap={{ scale: 0.98 }}
    transition={{ duration: 0.3, ease: silkyEase }}
  >
    <Link
      to="/contact"
      className="inline-flex items-center gap-2 rounded-md bg-btn-bg px-7 py-[9px] text-[15.5px] font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-blue-700"
    >
      <span>{SERVICES_HERO.primaryCta}</span>
      <Icon name="arrowRight" className="h-4 w-4" />
    </Link>
  </motion.div>

  {/* View Portfolio */}
  <motion.div
    whileHover={{ y: -1 }}
    whileTap={{ scale: 0.98 }}
    transition={{ duration: 0.3, ease: silkyEase }}
  >
    <Link
      to="/portfolio"
      className="group inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-7 py-[9px] text-[15.5px] font-semibold text-black shadow-2xs transition-colors duration-300 hover:border-btn-bg hover:bg-btn-bg hover:text-white"
    >
      <span>{SERVICES_HERO.secondaryCta}</span>

      <span
        className="flex h-4 w-4 items-center justify-center rounded-full border border-current"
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

            <motion.div
              variants={fadeRight}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="hidden lg:col-span-6 lg:-mt-24 lg:block"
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
                          src={SERVICES_HERO.heroImage}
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



      <section className="bg-slate-50/60 pt-6 pb-4 lg:pt-5 lg:pb-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <SectionHeader
              eyebrow="WHAT WE DO"
              title="Our Services"
              align="center"
              titleClassName="mt-1.5 text-[30px] font-semibold tracking-tight text-slate-900"
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.02 }}
            className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {SERVICES_GRID.map((service) => (
              <motion.article
                key={service.id}
                variants={smoothCard}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="rounded-xl border border-slate-100 bg-white p-5 shadow-2xs transition-colors duration-300 hover:border-blue-100 hover:shadow-md hover:shadow-blue-100"
              >
                <div className="flex items-start gap-5">
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
                    transition={{ duration: 0.5, ease: silkyEase }}
                    className={`-mt-1 -ml-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${service.accentBg}`}
                  >
                    {service.iconImg ? (
                      <img
                        src={service.iconImg}
                        alt={service.title}
                        className="h-8 w-8 object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <Icon name={service.icon} className="h-7 w-7" />
                    )}
                  </motion.div>

                  <div>
                    <h3 className="text-[19px] font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 text-[14px] font-medium text-[#6B7280]"
                        >
                          <img
                            src={correctMarkIcon}
                            alt=""
                            className="h-[17px] w-[17px] shrink-0 object-contain"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Specialized Solutions: Blockchain, Enterprise & Marketing */}
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <SectionHeader
              eyebrow="SPECIALIZED SOLUTIONS"
              title="Explore More Services"
              align="center"
              titleClassName="mt-1.5 text-[30px] font-bold tracking-tight text-slate-900"
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-4 lg:gap-6"
          >
            {[
              {
                to: '/blockchain',
                icon: '🔗',
                title: 'Blockchain Development',
                desc: 'Smart contracts, DApps, DeFi platforms, and secure Web3 ecosystems tailored for your business.',
              },
              {
                to: '/enterprices',
                icon: '🏢',
                title: 'Experience Design',
                desc: 'Scalable enterprise software architecture and human-centered digital experience design.',
              },
              {
                to: '/marketing',
                icon: '📈',
                title: 'Digital Marketing & SEO',
                desc: 'Data-driven SEO, performance marketing, and growth strategies to maximize ROI.',
              },
            ].map((item) => (
              <motion.div key={item.to} variants={smoothCard}>
                <Link
                  to={item.to}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_6px_24px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/70 md:p-5 lg:p-6 xl:p-7"
                >
                  <div>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                      <span aria-hidden="true">{item.icon}</span>
                    </div>
                    <h3 className="text-[19px] font-bold text-slate-900 group-hover:text-blue-600">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
                      {item.desc}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                    Explore Service
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f8fafc] pt-4 pb-6 lg:pt-5 lg:pb-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <SectionHeader
              eyebrow="WHY CHOOSE US"
              title="Why Businesses Choose Founder Code"
              align="center"
              titleClassName="mt-1.5 text-[30px] font-bold tracking-tight text-slate-900"
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-[14px] grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6"
          >
            {SERVICES_WHY_CHOOSE.map((item) => (
              <motion.div
                key={item.id}
                variants={smoothCard}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="flex flex-col items-center rounded-xl border border-slate-100 bg-slate-50/40 px-1 py-4 text-center transition-shadow duration-300 hover:shadow-sm hover:shadow-blue-100"
              >
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3, ease: silkyEase }}
                  className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#e3ebfa] text-blue-600"
                >
                  <Icon name={item.icon} className="h-[31px] w-[31px]" />
                </motion.div>
                <h3 className="mt-4 text-[15px] font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  {item.description}
                </p>
              </motion.div>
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

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        <DevelopmentProcess sectionClassName="border-t border-slate-200/80 bg-white pt-5 pb-6 lg:pt-6 lg:pb-8" />
      </motion.div>

      <section className="bg-slate-50/70 pt-6 pb-6 lg:pt-8 lg:pb-7">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <SectionHeader
              eyebrow="FEATURED CASE STUDIES"
              title="Featured Case Studies"
              align="center"
              titleClassName="mt-1.5 text-[30px] font-bold tracking-tight text-slate-900"
            />
          </motion.div>

          <motion.div
            ref={projectsTrackRef}
            onMouseEnter={() => setIsProjectsPaused(true)}
            onMouseLeave={() => setIsProjectsPaused(false)}
            onTouchStart={() => setIsProjectsPaused(true)}
            onTouchEnd={() => setIsProjectsPaused(false)}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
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
                className="w-full shrink-0 sm:w-[calc((100%-12px)/2)] md:w-[calc((100%-24px)/3)] lg:w-[calc((100%-42px)/4)] xl:w-[calc((100%-48px)/5)]"
              />
            ))}
          </motion.div>

      
<motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={viewportConfig}
  custom={0.12}
  className="mt-5 text-center"
>
  <motion.div
    whileHover={{ y: -1 }}
    whileTap={{ scale: 0.98 }}
    transition={{ duration: 0.25, ease: silkyEase }}
    className="inline-block"
  >
    <Link
      to="/portfolio"
      className="inline-flex items-center gap-2 rounded-md border-2 border-slate-300 px-6 py-2 text-[15px] font-semibold text-blue-600 transition-all duration-300 hover:border-btn-bg hover:bg-btn-bg hover:text-white"
    >
      <span>View All Projects</span>
      <Icon name="arrowRight" className="h-4 w-4" />
    </Link>
  </motion.div>
</motion.div>

        </div>
      </section>

      <section className="bg-white pt-5 pb-6 lg:pt-6 lg:pb-6">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <SectionHeader
              eyebrow="FREQUENTLY ASKED QUESTIONS"
              title="Frequently Asked Questions"
              align="center"
              titleClassName="mt-1.5 text-[30px] font-bold tracking-tight text-slate-900"
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-9 grid grid-cols-1 items-start gap-4 md:grid-cols-2"
          >
            {[SERVICES_FAQS.slice(0, 3), SERVICES_FAQS.slice(3)].map(
              (columnFaqs, colIndex) => (
                <div key={colIndex} className="flex flex-col gap-4">
                  {columnFaqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <motion.div
                        key={faq.id}
                        variants={smoothCard}
                        className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-300 hover:border-blue-200"
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(faq.id)}
                          aria-expanded={isOpen}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors ${
                            isOpen ? 'bg-slate-50/70' : 'bg-white'
                          }`}
                        >
                          <span className="text-[14px] font-semibold text-black">
                            {faq.question}
                          </span>
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-base font-bold text-blue-600">
                            {isOpen ? '−' : '+'}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: silkyEase }}
                              className="overflow-hidden"
                            >
                              <div className="border-t border-slate-100 px-5 pt-2.5 pb-4 text-[14px] leading-relaxed text-[#6B7280]">
                                {faq.answer}
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              ),
            )}
          </motion.div>
        </div>
      </section>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        <CtaBanner leftImage={SERVICES_CTA.leftImage} />
      </motion.div>
    </div>
    </>
  );
}

export default Services;