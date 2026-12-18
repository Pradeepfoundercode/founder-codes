import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, animate, useInView } from 'framer-motion';
import tropyIcon from '../assets/icons/tropyIcon.png';
import Breadcrumb from '../components/common/Breadcrumb';
import CtaBanner from '../components/common/CtaBanner';
import Icon from '../components/common/Icon';
import SectionHeader from '../components/common/SectionHeader';
import TechIcon from '../components/common/TechIcon';
import {
  ABOUT_CTA,
  ABOUT_HERO,
  ABOUT_PLATFORMS,
  ABOUT_STATS,
  ABOUT_TEAM,
  ABOUT_VALUES,
  ABOUT_WHY_CHOOSE,
  JOURNEY_MILESTONES,
} from '../constants/aboutData';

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

function About() {
  return (
    <div className="overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: silkyEase }}
      >
        <Breadcrumb current="About Us" />
      </motion.div>

      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-7 lg:pt-4 lg:pb-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6 lg:pt-3">
              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.04}
                className="text-[11px] font-bold tracking-[0.14em] text-brand-accent uppercase"
              >
                {ABOUT_HERO.eyebrow}
              </motion.p>

              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.14}
                className="mt-2.5 mb-5 text-[29px] leading-[1.0] font-extrabold tracking-[0.015em] text-heading md:text-[36px] lg:text-[42px]"
              >
                {ABOUT_HERO.titleLine1}
                <br />
                <span className="text-accent-green">
                  {ABOUT_HERO.titleHighlight}
                </span>
              </motion.h1>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.25}
                className="mt-4 max-w-[490px] space-y-3.5 text-base leading-[1.65] text-brand-muted"
              >
                {ABOUT_HERO.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </motion.div>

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
                  <span>{ABOUT_HERO.primaryCta}</span>
                  <Icon name="arrowRight" className="h-4 w-4" />
                </motion.a>

                <motion.div
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3, ease: silkyEase }}
                >
                  <Link
                    to="/#portfolio"
                    className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-7 py-2 text-base font-semibold text-heading transition-colors duration-300 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                  >
                    <span>{ABOUT_HERO.secondaryCta}</span>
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
                className="overflow-hidden rounded-2xl shadow-md"
              >
                <motion.img
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.15, delay: 0.16, ease: silkyEase }}
                  src={ABOUT_HERO.officeImage}
                  alt="FounderCode team working in office"
                  className="aspect-[16/10] w-full object-fill lg:aspect-auto lg:h-[388px]"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
                transition={{
                  opacity: { duration: 0.75, delay: 0.55 },
                  x: { duration: 0.75, delay: 0.55, ease: silkyEase },
                  y: {
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1.3,
                  },
                }}
                className="absolute right-20 bottom-1 flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-2.5 py-2.5 shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50">
                  <img
                    src={tropyIcon}
                    alt=""
                    className="h-8 w-8 object-contain"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {ABOUT_HERO.badgeTitle}
                  </p>
                  <p className="text-xs font-medium text-brand-muted">
                    {ABOUT_HERO.badgeSubtitle}
                  </p>
                  <div
                    className="mt-0.5 flex items-center gap-0.5"
                    aria-label="5 out of 5 stars"
                  >
                    {[...Array(5)].map((_, idx) => (
                      <svg
                        key={idx}
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3 w-3 fill-current text-yellow-400"
                        aria-hidden="true"
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
          >
            {ABOUT_STATS.map((stat) => (
              <motion.div
                key={stat.id}
                variants={smoothCard}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white px-4 py-4 shadow-xs transition-shadow duration-300 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-50">
                  <img
                    src={stat.iconImg}
                    alt={stat.label}
                    className="h-6 w-6 object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="text-lg font-extrabold tracking-tight text-slate-900">
                    <AnimatedStatValue value={stat.value} />
                  </p>
                  <p className="text-xs font-medium text-[#6B7280]">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-slate-50/70 pt-5 pb-5 lg:pt-6 lg:pb-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <SectionHeader
              eyebrow="OUR VALUES"
              title="What Drives Us Every Day"
              align="center"
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {ABOUT_VALUES.map((item) => (
              <motion.article
                key={item.id}
                variants={smoothCard}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.35, ease: silkyEase },
                }}
                className="flex flex-col items-center rounded-xl border border-slate-100 bg-white p-6 text-center shadow-2xs transition-shadow duration-300 hover:shadow-md"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
                  transition={{ duration: 0.5, ease: silkyEase }}
                  className="flex h-12 w-12 items-center justify-center"
                >
                  <img
                    src={item.iconImg}
                    alt={item.title}
                    className="h-10 w-10 object-contain"
                    loading="lazy"
                  />
                </motion.div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#6B7280]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-slate-50/70 pt-2 pb-4 lg:pt-4 lg:pb-5">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="rounded-3xl border border-slate-200 bg-white px-6 py-[18px] sm:px-8 sm:py-[22px] lg:px-9 lg:py-[26px]"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                >
                  <SectionHeader
                    eyebrow="OUR JOURNEY"
                    title="A Journey of Growth & Trust"
                    eyebrowClassName="text-xs font-bold tracking-[0.12em] text-[#22c55e] uppercase"
                    titleClassName="mt-1.5 mb-3.5 text-3xl font-semibold leading-tight text-[#111827]"
                    className="mt-2"
                  />
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  className="relative mt-0 pl-9"
                >
                  {JOURNEY_MILESTONES.map((milestone, index) => (
                    <motion.div
                      key={milestone.year}
                      variants={{
                        hidden: { opacity: 0, x: -16 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.65, ease: silkyEase },
                        },
                      }}
                      className="relative pb-2.5 last:pb-0"
                    >
                      {index < JOURNEY_MILESTONES.length - 1 ? (
                        <span
                          className="absolute top-[30px] bottom-[2px] -left-[25px] w-[1.5px] bg-blue-200"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span
                        className="absolute top-0.5 -left-9 flex h-6 w-6 items-center justify-center rounded-full border-2 border-blue-200 bg-white"
                        aria-hidden="true"
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                      </span>
                      <div className="grid grid-cols-12 gap-2">
                        <span
                          className={`col-span-3 text-sm leading-snug font-extrabold ${
                            milestone.highlight
                              ? 'text-[#22c55e]'
                              : 'text-blue-600'
                          }`}
                        >
                          {milestone.year}
                        </span>
                        <p className="col-span-9 max-w-[225px] text-sm leading-5 text-[#6B7280]">
                          {milestone.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              <div className="lg:col-span-8">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                >
                  <SectionHeader
                    eyebrow="OUR TEAM"
                    title="Meet the People Behind FounderCode"
                    eyebrowClassName="text-xs font-bold tracking-[0.12em] text-[#22c55e] uppercase"
                    titleClassName="mt-1.5 mb-3.5 text-3xl font-semibold leading-tight text-[#111827]"
                    className="mt-2"
                  />
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4"
                >
                  {ABOUT_TEAM.map((member) => (
                    <motion.article
                      key={member.id}
                      variants={smoothCard}
                      whileHover={{
                        y: -5,
                        transition: { duration: 0.35, ease: silkyEase },
                      }}
                      className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-center shadow-2xs transition-shadow duration-300 hover:shadow-md"
                    >
                      <div className="aspect-square w-full overflow-hidden bg-slate-100">
                        <motion.img
                          whileHover={{ scale: 1.06 }}
                          transition={{ duration: 0.55, ease: silkyEase }}
                          src={member.avatar}
                          alt={member.name}
                          className="h-full w-full object-cover object-top"
                          loading="lazy"
                        />
                      </div>
                      <div className="px-3 pt-2 pb-3">
                        <h3 className="text-[14.5px] font-bold text-slate-900">
                          {member.name}
                        </h3>
                        <p className="mt-0.5 text-[12.5px] text-[#6B7280]">
                          {member.role}
                        </p>

                        <div className="mt-4 flex items-center justify-center gap-5">
                          <a
                            href={member.linkedin}
                            aria-label={`${member.name} LinkedIn`}
                            className="text-slate-800 transition hover:text-blue-600"
                          >
                            <svg
                              className="h-4 w-4"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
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
                            className="text-slate-800 transition hover:text-blue-600"
                          >
                            <svg
                              className="h-4 w-4"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <rect width="20" height="16" x="2" y="4" rx="2" />
                              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f8fafc] pt-2 pb-1 lg:pt-4 lg:pb-2">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
              >
                <SectionHeader
                  eyebrow="WHY CHOOSE US"
                  title="Why Clients Choose FounderCode"
                  titleClassName="mt-1.5 mb-6 text-2xl font-bold text-[#111827] md:text-3xl"
                />
              </motion.div>

              <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  className="space-y-3.5 sm:col-span-7"
                >
                  {ABOUT_WHY_CHOOSE.points.map((point) => (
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
                      className="flex items-center gap-3"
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
                        className="h-5 w-5 shrink-0 text-[#22c55e]"
                        aria-hidden="true"
                      >
                        <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                        <path d="m9 11 3 3L22 4" />
                      </svg>
                      <span className="text-sm font-medium text-[#6B7280]">
                        {point}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>

                <div className="sm:col-span-5 sm:-translate-x-28 sm:translate-y-2">
                  <motion.div
                    variants={fadeRight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    custom={0.12}
                  >
                    <motion.img
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      src={ABOUT_WHY_CHOOSE.illustration}
                      alt="Why clients choose FounderCode"
                      className="w-full rounded-xl object-contain"
                      loading="lazy"
                    />
                  </motion.div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
              >
                <SectionHeader
                  eyebrow="OUR CERTIFICATIONS & PARTNERS"
                  title="Technologies & Platforms We Work With"
                  titleClassName="mt-1.5 mb-6 text-2xl font-bold text-[#111827] md:text-3xl"
                />
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="grid max-w-[625px] grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {ABOUT_PLATFORMS.map((tech) => (
                  <motion.div
                    key={tech.id}
                    variants={smoothCard}
                    whileHover={{
                      y: -3,
                      transition: { duration: 0.3, ease: silkyEase },
                    }}
                    title={tech.name}
                    className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-100 bg-white px-4 py-2 text-center shadow-2xs transition-shadow duration-300 hover:shadow-md"
                  >
                    <TechIcon id={tech.id} />
                    <span className="text-xs font-bold text-[#6B7280]">
                      {tech.name}
                    </span>
                  </motion.div>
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
        <CtaBanner leftImage={ABOUT_CTA.leftImage} />
      </motion.div>
    </div>
  );
}

export default About;