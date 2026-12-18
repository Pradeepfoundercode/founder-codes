import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView } from 'framer-motion';
import flyRocketGif from '../assets/gif/home/flyRocket.gif';
import flutterLogo from '../assets/technology/flutterlogo.png';
import mongodbLogo from '../assets/technology/mongodbLogo.png';
import nodeLogo from '../assets/technology/nodeLogo.png';
import Breadcrumb from '../components/common/Breadcrumb';
import DevelopmentProcess from '../components/common/DevelopmentProcess';
import Icon from '../components/common/Icon';
import { TESTIMONIALS_DATA } from '../constants/homeData';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_CTA,
  PORTFOLIO_HERO,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_STATS,
} from '../constants/portfolioData';

const silkyEase = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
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
    transition: { duration: 0.7, ease: silkyEase },
  },
};

const viewportConfig = { once: true, amount: 0.12 };

const CARD_TECH_LOGOS = [
  { name: 'Flutter', logo: flutterLogo },
  { name: 'Nodejs', logo: nodeLogo },
  { name: 'MongoDB', logo: mongodbLogo },
];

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

function PlatformIcon({ type }) {
  if (type === 'web') {
    return <Icon name="globe" className="h-4 w-4" />;
  }
  if (type === 'android') {
    return (
      <svg
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="0"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M5.68524564,7.91390616 L18.4032637,7.91390616 L18.4032637,18.2777185 C18.4032637,18.8934049 17.9041016,19.392567 17.2891666,19.392567 L16.0152889,19.392567 L16.0152889,22.54887 C16.0152889,23.3504036 15.3759782,24 14.5867968,24 C13.7955958,24 13.1572245,23.3504036 13.1572245,22.54887 L13.1572245,19.392567 L10.9323651,19.392567 L10.9323651,22.54887 C10.9323651,23.3504036 10.2917863,24 9.50265183,24 C8.71365828,24 8.07312646,23.3504036 8.07312646,22.54887 L8.07312646,19.392567 L6.80037593,19.392567 C6.18530006,19.392567 5.68519867,18.8934049 5.68519867,18.2777185 L5.68519867,7.91390616 L5.68524564,7.91390616 Z M3.19295784,7.82931914 C2.39574512,7.82931914 1.75,8.48511514 1.75,9.2946801 L1.75,15.0216583 C1.75,15.8302839 2.39574512,16.4872071 3.19295784,16.4872071 C3.99031146,16.4872071 4.63591568,15.8302839 4.63591568,15.0216583 L4.63591568,9.2946801 C4.63591568,8.48511514 3.99031146,7.82931914 3.19295784,7.82931914 L3.19295784,7.82931914 Z M18.4033106,6.86955468 L5.68524564,6.86955468 C5.84220834,5.05767343 7.01754994,3.49847301 8.70952521,2.59567916 L7.50032062,0.820150132 C7.33725225,0.580713909 7.39877862,0.254013563 7.63868451,0.0909921564 C7.8783086,-0.07202925 8.20435141,-0.0100332096 8.36821822,0.229215147 L9.68615071,2.16574601 C10.4168586,1.91306518 11.2100322,1.76798505 12.0442547,1.76798505 C12.8794634,1.76798505 13.672684,1.91306518 14.4033449,2.16607478 L15.7212774,0.229919647 C15.8831246,-0.00998624287 16.2102007,-0.0719822833 16.4498248,0.0910391231 C16.6897307,0.25406053 16.7512571,0.580760876 16.5881887,0.820197099 L15.3799704,2.59572613 C17.0718987,3.49795638 18.2464419,5.0571568 18.4033106,6.86955468 L18.4033106,6.86955468 Z M10.0653129,4.40760737 C10.0653129,4.01905189 9.75068296,3.70390535 9.36226837,3.70390535 C8.97286748,3.70390535 8.65823758,4.01905189 8.65823758,4.40760737 C8.65823758,4.79597499 8.97390075,5.11098063 9.36226837,5.11098063 C9.75063599,5.11098063 10.0653129,4.79597499 10.0653129,4.40760737 L10.0653129,4.40760737 Z M15.5194145,4.40760737 C15.5194145,4.01905189 15.2037044,3.70390535 14.8153837,3.70390535 C14.4259828,3.70390535 14.1122923,4.01905189 14.1122923,4.40760737 C14.1122923,4.79597499 14.4259828,5.11098063 14.8153837,5.11098063 C15.2037514,5.11098063 15.5194145,4.79597499 15.5194145,4.40760737 L15.5194145,4.40760737 Z M20.8965378,7.82729957 C20.1001704,7.82729957 19.4525936,8.48408187 19.4525936,9.2936938 L19.4525936,15.0226915 C19.4525936,15.8323035 20.1001704,16.4892736 20.8965378,16.4892736 C21.6939384,16.4892736 22.3384623,15.8323504 22.3384623,15.0226915 L22.3384623,9.2936938 C22.3385093,8.48408187 21.6939384,7.82729957 20.8965378,7.82729957 L20.8965378,7.82729957 Z"
        />
      </svg>
    );
  }
  return null;
}

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [testimonialStart, setTestimonialStart] = useState(0);
  const [expandedTestimonialId, setExpandedTestimonialId] = useState(null);
  const [isTestimonialHovered, setIsTestimonialHovered] = useState(false);

  const maxTestimonialStart = Math.max(TESTIMONIALS_DATA.length - 3, 0);

  useEffect(() => {
    if (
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
      ? PORTFOLIO_PROJECTS
      : activeCategory === 'Others'
        ? PORTFOLIO_PROJECTS.filter(
            (item) =>
              ![
                'AI Solutions',
                'E-Commerce',
                'Healthcare',
                'Hospitality',
                'Finance',
                'Logistics',
                'Education',
                'Dating & Matrimony',
              ].includes(item.category),
          )
        : PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <div className="overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: silkyEase }}
      >
        <Breadcrumb current="Portfolio" className="pt-5" />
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
                className="mb-4 text-3xl leading-[1.1] font-semibold text-heading md:text-4xl lg:text-[3rem]"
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
                    className={`flex items-center gap-3 ${
                      index === 0 ? 'sm:pr-5' : 'sm:px-5'
                    }`}
                  >
                    <img
                      src={stat.iconImg}
                      alt={stat.label}
                      className="h-[21px] w-[21px] shrink-0 object-contain"
                    />
                    <div>
                      <p className="text-lg leading-tight font-extrabold text-heading">
                        <AnimatedStatValue value={stat.value} />
                      </p>
                      <p className="text-xs font-medium whitespace-nowrap text-brand-muted">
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
              <motion.img
                initial={{ scale: 1.04 }}
                animate={{ scale: 1, y: [0, -6, 0] }}
                transition={{
                  scale: { duration: 1.15, delay: 0.16, ease: silkyEase },
                  y: {
                    duration: 5.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1.2,
                  },
                }}
                src={PORTFOLIO_HERO.heroImage}
                alt="FounderCode portfolio showcase"
                className="mx-auto w-[90%] rounded-2xl object-contain"
              />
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
                  className={`group inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl border px-[18px] py-[11px] text-sm font-semibold whitespace-nowrap transition-colors duration-250 ${
                    isActive
                      ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-brand-muted hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-sm'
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

          <motion.div
            layout
            className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    transition: { duration: 0.25 },
                  }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.6,
                    delay: Math.min(index * 0.05, 0.25),
                    ease: silkyEase,
                  }}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.35, ease: silkyEase },
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-2 shadow-xs transition-shadow duration-300 hover:shadow-md"
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden rounded-xl bg-slate-50">
                      <span
                        className={`absolute top-2.5 left-2.5 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-2xs ${project.badgeColor}`}
                      >
                        {project.badge}
                      </span>
                      <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.55, ease: silkyEase }}
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-fill"
                        loading="lazy"
                      />
                    </div>

                    <div className="px-[7.5px] pt-[13.5px]">
                      <h2 className="text-[18px] font-semibold text-heading">
                        {project.title}
                      </h2>
                      <p className="mt-1.5 text-[14px] leading-relaxed font-medium text-text-gray">
                        {project.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        {CARD_TECH_LOGOS.map((tech) => (
                          <img
                            key={tech.name}
                            src={tech.logo}
                            alt={tech.name}
                            className="h-5 w-auto object-contain"
                            loading="lazy"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2.5 px-[7.5px] pt-2">
                    {(project.platforms.some((p) => typeof p === 'object')
                      ? project.platforms
                      : [
                          { type: 'android', label: `${project.title} App` },
                          { type: 'web', label: `${project.title} Web` },
                        ]
                    )
                      .filter((p) => p.type === 'web' || p.type === 'android')
                      .map((platform, idx) => (
                        <motion.span
                          key={`${platform.type}-${idx}`}
                          whileHover={{ scale: 1.08 }}
                          transition={{ duration: 0.2 }}
                          className="group relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-blue-500/40 bg-white text-blue-600 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                        >
                          <PlatformIcon type={platform.type} />
                          <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition group-hover:opacity-100">
                            {platform.label}
                            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-900" />
                          </span>
                        </motion.span>
                      ))}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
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
              className="absolute top-1/2 -left-4 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:border-blue-600 hover:text-blue-600"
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

            <div className="-mx-3 overflow-hidden py-2">
              <motion.div
                className="flex items-start"
                animate={{ x: `-${testimonialStart * (100 / 3)}%` }}
                transition={{ duration: 0.65, ease: silkyEase }}
              >
                {TESTIMONIALS_DATA.map((item) => {
                  const isExpanded = expandedTestimonialId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="w-full shrink-0 px-3 md:w-1/3"
                    >
                      <article className="flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                        <div className="flex items-start gap-4">
                          <img
                            src={item.avatar}
                            alt={item.name}
                            className="h-14 w-14 shrink-0 rounded-full object-cover"
                            loading="lazy"
                          />
                          <div className="min-w-0">
                            <p className="mb-3 text-sm leading-relaxed text-text-gray italic">
                              {isExpanded
                                ? item.fullQuote || item.quote
                                : item.quote}{' '}
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedTestimonialId(
                                    isExpanded ? null : item.id,
                                  )
                                }
                                className="cursor-pointer font-semibold text-blue-600 not-italic hover:underline"
                              >
                                {isExpanded ? 'Read Less' : 'Read More'}
                              </button>
                            </p>

                            <div>
                              <h3 className="text-[15px] font-bold text-heading">
                                {item.name}
                              </h3>
                              <p className="text-[13px] text-text-gray">
                                {item.role}
                              </p>
                              <div
                                className="mt-1.5 flex items-center gap-1"
                                aria-label="5 out of 5 stars"
                              >
                                {Array.from({ length: 5 }).map((_, starIdx) => (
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
              className="absolute top-1/2 -right-4 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:border-blue-600 hover:text-blue-600"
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
            <div className="mt-6 flex items-center justify-center gap-2">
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
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: silkyEase }}
            className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-blue-100/70 bg-[#eef4ff] px-6 py-5 shadow-2xs sm:px-10 lg:flex-row"
          >
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.8, delay: 0.1, ease: silkyEase }}
              className="hidden shrink-0 lg:block"
            >
              <img
                src={PORTFOLIO_CTA.leftImage}
                alt="Team celebrating a project idea"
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
              className="text-center lg:text-left"
            >
              <h2 className="text-2xl font-bold text-[#111827] sm:text-[28px]">
                Have a <span className="text-accent-green">Project</span> in
                Mind?
              </h2>
              <p className="mt-1.5 text-sm text-text-gray sm:text-[15px]">
                Let&apos;s build something extraordinary together!
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              custom={0.18}
              className="flex flex-col items-center lg:-translate-x-4 lg:items-start"
            >
              <motion.a
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: silkyEase }}
                href="tel:+917705015444"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-7 py-3 text-[15px] font-semibold text-white shadow-sm transition-colors duration-250 hover:bg-blue-700"
              >
                <span>Book Free Consultation</span>
                <Icon name="arrowRight" className="h-4 w-4" />
              </motion.a>

              <div className="mt-3 space-y-1.5 text-sm text-[#374151]">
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

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.8, delay: 0.16, ease: silkyEase }}
              className="hidden shrink-0 lg:block"
            >
              <img
                src={flyRocketGif}
                alt="Launch rocket animation"
                className="h-32 w-auto object-contain sm:h-36"
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Portfolio;