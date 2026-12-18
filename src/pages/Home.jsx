import { useEffect, useRef, useState } from 'react';
import { motion, animate, useInView } from 'framer-motion';
import correctMarkIcon from '../assets/correctMarkIcon.png';
import CtaBanner from '../components/common/CtaBanner';
import DevelopmentProcess from '../components/common/DevelopmentProcess';
import Icon from '../components/common/Icon';
import ImagePlaceholder from '../components/common/ImagePlaceholder';
import SectionHeader from '../components/common/SectionHeader';
import TechMarquee from '../components/common/TechMarquee';
import {
  GALLERY_IMAGES,
  HERO_DATA,
  INDUSTRIES_DATA,
  LEADERSHIP_TEAM,
  PROCESS_STEPS,
  RECENT_PROJECTS,
  SERVICES_DATA,
  STATS_DATA,
  TECH_STACK,
  TESTIMONIALS_DATA,
  WHY_CHOOSE_DATA,
} from '../constants/homeData';

const silkyEase = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay, ease: silkyEase },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -28 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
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
      staggerChildren: 0.09,
      delayChildren: 0.08,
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

function AnimatedStatValue({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const strValue = String(value);
  const match = strValue.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);

  useEffect(() => {
    if (!isInView || !match || !ref.current) return;

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    const controls = animate(0, target, {
      duration: 2.1,
      ease: silkyEase,
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = `${prefix}${latest.toFixed(decimals)}${suffix}`;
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

function Home() {
  const [expandedTestimonials, setExpandedTestimonials] = useState({});

  const toggleTestimonial = (id) => {
    setExpandedTestimonials((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="overflow-x-clip">
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/30 to-white pt-6 pb-6 lg:pt-8 lg:pb-8"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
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

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.36}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <motion.a
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3, ease: silkyEase }}
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-7 py-2.5 text-base font-semibold text-white transition-colors duration-300 hover:bg-blue-700"
                >
                  <span>{HERO_DATA.primaryCta}</span>
                  <Icon name="arrowRight" className="h-4 w-4" />
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3, ease: silkyEase }}
                  href="#portfolio"
                  className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-7 py-2 text-base font-semibold text-heading transition-colors duration-300 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                >
                  <span>{HERO_DATA.secondaryCta}</span>
                  <span className="ml-2 flex h-4 w-4 items-center justify-center rounded-full border border-current">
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
                      className="ml-0.5 h-3 w-3"
                      aria-hidden="true"
                    >
                      <polygon points="6 3 20 12 6 21 6 3" />
                    </svg>
                  </span>
                </motion.a>
              </motion.div>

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

            <motion.div
              variants={fadeRight}
              initial="hidden"
              animate="visible"
              custom={0.18}
              className="hidden lg:col-span-6 lg:block"
            >
              <motion.img
                initial={{ scale: 1.04 }}
                animate={{ scale: 1, y: [0, -6, 0] }}
                transition={{
                  scale: { duration: 1.15, delay: 0.18, ease: silkyEase },
                  y: {
                    duration: 5.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1.2,
                  },
                }}
                src={HERO_DATA.heroImage}
                alt="Founder Code web and mobile product showcase"
                className="w-full rounded-2xl object-contain"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section
        aria-label="Company metrics"
        className="relative z-10 -mt-3 bg-white pt-0 pb-4"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4"
          >
            {STATS_DATA.map((stat) => (
              <motion.div
                key={stat.id}
                variants={smoothCard}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="flex items-center gap-4 rounded-xl border border-slate-200/70 bg-white px-5 py-4 shadow-[0_8px_28px_rgba(15,23,42,0.06)] transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(15,23,42,0.09)]"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon name={stat.icon} className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold tracking-tight text-slate-900">
                    <AnimatedStatValue value={stat.value} />
                  </p>
                  <p className="text-sm font-medium text-brand-muted">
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
          >
            <SectionHeader
              eyebrow="WHAT WE DO"
              title="Our Services"
              subtitle="End-to-end digital solutions to accelerate your business growth."
              titleClassName="mt-1.5 text-2xl md:text-2xl font-semibold text-heading"
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-2.5 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
          >
            {SERVICES_DATA.map((service) => (
              <motion.article
                key={service.id}
                variants={smoothCard}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="group flex min-h-[265px] flex-col justify-between rounded-xl border border-slate-100 bg-white px-5 py-7 shadow-[0_6px_24px_rgba(15,23,42,0.05)] transition-colors duration-300 hover:border-blue-100 hover:shadow-md"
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
                      className="h-10 w-10 object-contain"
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
                  <a
                    href="#contact"
                    aria-label={`Learn more about ${service.title}`}
                    className="text-blue-600 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <Icon name="arrowRight" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section
        id="portfolio"
        className="bg-slate-50/70 pt-4 pb-6 lg:pt-5 lg:pb-8"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <SectionHeader
              eyebrow="OUR WORK"
              title="Recent Projects"
              titleClassName="mt-1.5 text-2xl md:text-2xl font-semibold text-heading"
            />
            <motion.a
              whileHover={{ x: 3 }}
              transition={{ duration: 0.25, ease: silkyEase }}
              href="#portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
            >
              <span>View All Projects</span>
              <Icon name="arrowRight" className="h-4 w-4" />
            </motion.a>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-3.5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0"
          >
            {RECENT_PROJECTS.map((project) => (
              <motion.article
                key={project.id}
                variants={smoothCard}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="group w-[82%] shrink-0 snap-start overflow-hidden rounded-xl border border-slate-100 bg-white shadow-2xs transition-shadow duration-300 hover:shadow-md sm:w-[46%] md:w-[32%] lg:w-auto lg:shrink"
              >
                <div className="h-56 w-full overflow-hidden border-b border-slate-100 bg-slate-50 sm:h-60">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6, ease: silkyEase }}
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-fill"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-brand-muted">
                    {project.tech}
                  </p>
                </div>
              </motion.article>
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
        className="border-t border-slate-100 bg-white pt-6 pb-2 lg:pt-7 lg:pb-3"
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
                  titleClassName="mt-1.5 text-[23px] font-bold tracking-tight text-slate-900 sm:text-[29px] lg:text-[33px]"
                  title={
                    <>
                      Why Clients Choose
                      <br />
                      Founder Code
                    </>
                  }
                />
              </motion.div>

              <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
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
                  className="sm:col-span-5"
                >
                  <motion.img
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    src={WHY_CHOOSE_DATA.illustration}
                    alt="Founder Code collaborative engineering team illustration"
                    className="w-full rounded-xl object-contain"
                    loading="lazy"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50/60 pt-2 pb-4 lg:pt-3 lg:pb-6">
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
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8"
          >
            {INDUSTRIES_DATA.map((industry) => (
              <motion.div
                key={industry.id}
                variants={smoothCard}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.3, ease: silkyEase },
                }}
                className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-white px-3 py-5 text-center shadow-2xs transition-colors duration-300 hover:border-blue-100 hover:shadow-sm"
              >
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3, ease: silkyEase }}
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${industry.bg} ${industry.text}`}
                >
                  <img
                    src={industry.iconImg}
                    alt={industry.name}
                    className="h-7 w-7 object-contain"
                  />
                </motion.div>
                <span className="mt-2.5 text-sm font-semibold text-black">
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
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-3.5 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto pb-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:gap-[20.5px] lg:overflow-visible lg:pb-0"
          >
            {TESTIMONIALS_DATA.map((item) => {
              const isExpanded = !!expandedTestimonials[item.id];
              return (
                <motion.article
                  key={item.id}
                  variants={smoothCard}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.35, ease: silkyEase },
                  }}
                  className="flex w-[84%] shrink-0 snap-start flex-col justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-[0_4px_16px_rgba(15,23,42,0.04)] transition-shadow duration-300 hover:shadow-md sm:w-[48%] lg:w-auto lg:shrink"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <ImagePlaceholder
                        src={item.avatar}
                        alt={item.name}
                        label=""
                        className="h-12 w-12 shrink-0 rounded-full"
                        imgClassName="h-12 w-12 rounded-full object-cover"
                      />
                      <div className="min-w-0">
                        <h3 className="truncate text-[15px] font-bold text-slate-900">
                          {item.name}
                        </h3>
                        <p className="truncate text-xs text-brand-muted">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <div
                      className="mt-3 flex items-center gap-0.5 text-sm text-amber-400"
                      aria-label="5 out of 5 stars"
                    >
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                    </div>

                    <p
                      className={`mt-2.5 text-[13.5px] leading-relaxed text-brand-muted ${
                        isExpanded ? '' : 'line-clamp-3'
                      }`}
                    >
                      {item.quote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleTestimonial(item.id)}
                    className="mt-3 cursor-pointer self-start text-xs font-semibold text-blue-600 hover:underline"
                  >
                    {isExpanded ? 'Read Less' : 'Read More'}
                  </button>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section id="life" className="bg-slate-50/70 pt-5 pb-2 lg:pt-6 lg:pb-2">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
              >
                <span className="inline-block rounded-full bg-brand-badge px-[14.5px] py-[4.5px] text-xs font-bold tracking-wider text-blue-600 uppercase">
                  LIFE AT FOUNDERCODE
                </span>
                <h2 className="mt-3 mb-4 text-2xl font-semibold text-heading md:text-sm lg:text-xl">
                  We build products and create amazing memories
                </h2>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="mt-5 grid grid-cols-3 gap-2.5"
              >
                <motion.div
                  variants={smoothCard}
                  className="col-span-1 row-span-2 overflow-hidden rounded-xl"
                >
                  <motion.img
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.55, ease: silkyEase }}
                    src={GALLERY_IMAGES[0].src}
                    alt={GALLERY_IMAGES[0].label}
                    className="h-full min-h-[190px] w-full object-fill"
                    loading="lazy"
                  />
                </motion.div>

                <div className="col-span-1 flex flex-col gap-2.5">
                  <motion.div
                    variants={smoothCard}
                    className="h-[100px] overflow-hidden rounded-xl"
                  >
                    <motion.img
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.55, ease: silkyEase }}
                      src={GALLERY_IMAGES[1].src}
                      alt={GALLERY_IMAGES[1].label}
                      className="h-full w-full object-fill"
                      loading="lazy"
                    />
                  </motion.div>
                  <motion.div
                    variants={smoothCard}
                    className="h-[100px] overflow-hidden rounded-xl"
                  >
                    <motion.img
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.55, ease: silkyEase }}
                      src={GALLERY_IMAGES[2].src}
                      alt={GALLERY_IMAGES[2].label}
                      className="h-full w-full object-fill"
                      loading="lazy"
                    />
                  </motion.div>
                </div>

                <div className="col-span-1 flex flex-col gap-2.5">
                  <motion.div
                    variants={smoothCard}
                    className="h-[70px] overflow-hidden rounded-xl"
                  >
                    <motion.img
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.55, ease: silkyEase }}
                      src={GALLERY_IMAGES[3].src}
                      alt={GALLERY_IMAGES[3].label}
                      className="h-full w-full object-fill"
                      loading="lazy"
                    />
                  </motion.div>
                  <motion.div
                    variants={smoothCard}
                    className="h-[70px] overflow-hidden rounded-xl"
                  >
                    <motion.img
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.55, ease: silkyEase }}
                      src={GALLERY_IMAGES[4].src}
                      alt={GALLERY_IMAGES[4].label}
                      className="h-full w-full object-fill"
                      loading="lazy"
                    />
                  </motion.div>
                  <motion.a
                    variants={smoothCard}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.25, ease: silkyEase }}
                    href="#gallery"
                    className="flex h-12 items-center justify-center gap-1.5 rounded-xl bg-brand-badge px-2 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-100"
                  >
                    <span>View More Photos</span>
                    <Icon name="arrowRight" className="h-3.5 w-3.5" />
                  </motion.a>
                </div>
              </motion.div>
            </div>

            <div id="leadership" className="lg:col-span-7">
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
                className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4"
              >
                {LEADERSHIP_TEAM.map((member) => (
                  <motion.article
                    key={member.id}
                    variants={smoothCard}
                    whileHover={{
                      y: -5,
                      transition: { duration: 0.35, ease: silkyEase },
                    }}
                    className="flex min-h-[240px] flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white px-4 py-5 text-center shadow-xs transition-shadow duration-300 hover:shadow-md"
                  >
                    <ImagePlaceholder
                      src={member.avatar}
                      alt={member.name}
                      label="Photo"
                      className="h-26 w-26 rounded-full"
                      imgClassName="h-26 w-26 rounded-full object-cover"
                    />
                    <h3 className="mt-4 text-sm font-bold text-heading">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-brand-muted">
                      {member.role}
                    </p>

                    <div className="mt-4 flex items-center gap-3 text-black">
                      <a
                        href={member.linkedin}
                        aria-label={`${member.name} LinkedIn`}
                        className="transition hover:text-blue-600"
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
                      <a
                        href={member.email}
                        aria-label={`Email ${member.name}`}
                        className="transition hover:text-blue-600"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        >
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                      </a>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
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
  );
}

export default Home;