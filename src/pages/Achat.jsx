import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Link, useLocation, useParams } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';
import CtaBanner from '../components/common/CtaBanner';
import SEO from '../components/seo/SEO';
import {
  ACHAT_FAQS,
  ACHAT_IMAGES,
  ADMIN_FEATURES,
  APP_SCREENS,
  CORE_FEATURES,
  COST_FACTORS,
  DEV_PROCESS,
  POPULAR_CATEGORIES,
  VOICE_APP_HIGHLIGHTS,
  WHY_CHOOSE_POINTS,
  parseAchatSlug,
} from '../constants/achatData';

const silkyEase = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay, ease: silkyEase },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -24 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, delay, ease: silkyEase },
  }),
};

const fadeRight = {
  hidden: { opacity: 0, x: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.95, delay, ease: silkyEase },
  }),
};

const staggerContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const smoothCard = {
  hidden: { opacity: 0, y: 20, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: silkyEase },
  },
};

const viewportConfig = { once: true, amount: 'some' };

function Achat() {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const { prefix, city } = parseAchatSlug(slug);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-page-bg">
        <SEO
          title={`${prefix} Achat Mobile App Development Company in ${city} | Founder Code`}
          description={`Build a custom voice chat and group messaging app like Achat in ${city} with Founder Code. Real-time audio rooms, gifting, moderation, and scalable mobile development.`}
          path={pathname}
        />
        <Breadcrumb
          current="Achat App Development"
          className="px-2 pt-3 pb-1 sm:px-0 sm:pt-3.5"
        />

        {/* Hero Section */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/70 px-4 pt-6 pb-10 sm:px-6 sm:pt-8 sm:pb-12 lg:px-8 lg:pt-10 lg:pb-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="relative mx-auto max-w-4xl text-center"
          >
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.04}
              className="break-words text-[26px] leading-snug font-semibold tracking-tight text-slate-900 sm:text-[34px] sm:leading-tight lg:text-[42px]"
            >
              Looking For {prefix} Achat Mobile App Development Company In {city}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.18}
              className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-base"
            >
              Looking to build the next-generation voice chat app like Achat and
              connect users globally through real-time conversations? At Founder
              Code Technology, we specialize in designing and developing custom,
              scalable, and feature-rich voice chat mobile applications that help
              startups and enterprises create vibrant online communities, boost
              engagement, and deliver immersive audio experiences.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.28}
              className="mt-6 flex justify-center sm:mt-7"
            >
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] w-full max-w-xs items-center justify-center gap-2 rounded-lg bg-btn-bg px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:w-auto sm:max-w-none"
              >
                Request a Free Quote
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* Why Choose Our Voice Chat App Development? */}
        <section className="py-6 sm:py-8 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-slate-100 bg-slate-50/60 p-4 sm:gap-8 sm:p-6 lg:grid-cols-12 lg:p-8">
              <motion.div
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="flex flex-col justify-center rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7 lg:col-span-7"
              >
                <h2 className="text-xl font-bold text-heading sm:text-2xl lg:text-3xl">
                  Why Choose Our{' '}
                  <span className="text-blue-600">
                    Voice Chat App Development?
                  </span>
                </h2>

                <ul className="mt-5 space-y-3 sm:mt-6 sm:space-y-3.5">
                  {WHY_CHOOSE_POINTS.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-accent-green">
                        ✓
                      </span>
                      <p className="text-xs leading-relaxed text-text-gray sm:text-sm">
                        <strong className="text-heading">{item.title}:</strong>{' '}
                        {item.desc}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                variants={fadeRight}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="flex items-center justify-center lg:col-span-5"
              >
                <img
                  src={ACHAT_IMAGES.homeBanner}
                  alt="Achat Voice Chat App Development"
                  className="max-h-[340px] w-full max-w-md rounded-2xl object-contain shadow-md sm:max-h-[420px]"
                  loading="lazy"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* App Screens Showcase */}
        <section className="bg-slate-50/60 py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="flex snap-x snap-mandatory items-stretch gap-3.5 overflow-x-auto pt-2 pb-4 scroll-smooth sm:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {APP_SCREENS.map((screen) => (
                <motion.div
                  key={screen.id}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.35, ease: silkyEase },
                  }}
                  className="w-[76%] shrink-0 snap-center sm:w-[46%] sm:snap-start md:w-[32%] lg:w-[290px] xl:w-[300px]"
                >
                  <div className="h-full overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.05)] transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-100">
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      className="h-[340px] w-full object-cover object-top sm:h-[400px] lg:h-[440px]"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Features of Our Voice Chat Apps */}
        <section className="bg-white py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="text-center"
            >
              <h2 className="text-xl font-bold text-heading sm:text-2xl lg:text-[30px]">
                Core Features of Our{' '}
                <span className="text-blue-600">Voice Chat Apps</span>
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mx-auto mt-6 grid max-w-6xl grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
            >
              {CORE_FEATURES.map((feat) => (
                <motion.div
                  key={feat.title}
                  variants={smoothCard}
                  className="rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-[0_2px_10px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:shadow-md hover:shadow-blue-100 sm:p-6"
                >
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e3ebfa] text-xl sm:h-12 sm:w-12 sm:text-2xl">
                    <span aria-hidden="true">{feat.icon}</span>
                  </div>
                  <h3 className="text-sm font-bold text-heading sm:text-base">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-text-gray sm:text-sm">
                    {feat.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Voice Chat App Highlights */}
        <section className="bg-slate-50/60 py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <motion.div
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="flex justify-center lg:col-span-5"
              >
                <img
                  src={ACHAT_IMAGES.homeBanner}
                  alt="Voice Chat App Features"
                  className="max-h-[320px] w-full max-w-md rounded-2xl object-contain shadow-md sm:max-h-[400px]"
                  loading="lazy"
                />
              </motion.div>

              <motion.div
                variants={fadeRight}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="lg:col-span-7"
              >
                <h2 className="text-xl font-bold text-heading sm:text-2xl lg:text-[30px]">
                  Voice Chat App
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-text-gray sm:text-sm">
                  A next-generation AI voice chat app designed to make
                  conversations more natural, intelligent, and personal. Users
                  can talk, listen, and interact with an advanced AI assistant
                  that understands tone, context, and emotion. From handling
                  daily tasks to giving smart responses, the app delivers a
                  seamless voice-based communication experience.
                </p>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  className="mt-5 grid grid-cols-1 gap-3.5 sm:mt-6 sm:grid-cols-2 sm:gap-4"
                >
                  {VOICE_APP_HIGHLIGHTS.map((item) => (
                    <motion.div
                      key={item.text}
                      variants={smoothCard}
                      whileHover={{
                        y: -3,
                        transition: { duration: 0.25, ease: silkyEase },
                      }}
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3.5 text-xs leading-relaxed text-slate-700 shadow-[0_4px_16px_rgba(15,23,42,0.05)] transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100 sm:p-4 sm:text-[13px]"
                    >
                      <span
                        className="mt-0.5 shrink-0 text-base sm:text-lg"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span>{item.text}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Admin App */}
        <section className="bg-white py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mx-auto max-w-3xl text-center"
            >
              <h2 className="text-xl font-bold text-heading sm:text-2xl lg:text-[30px]">
                Admin App
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-text-gray sm:text-sm">
                A robust admin panel is the backbone of any Voice Chat
                application. Our Admin App provides full control over user
                activity, real-time communication analytics, and AI performance
                monitoring. Admins can manage user permissions, track chat
                sessions, and oversee voice data securely. With AI-driven
                insights, administrators can analyze user engagement, detect
                anomalies, and optimize system performance. Built-in moderation
                tools ensure safe communication environments, while automated
                reports help identify trends and improve service quality. Smart
                automation minimizes manual workload, enabling teams to focus on
                innovation and user experience.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              custom={0.1}
              className="mt-6 flex justify-center sm:mt-8"
            >
              <img
                src={ACHAT_IMAGES.adminBanner}
                alt="Achat Admin Dashboard"
                className="max-h-[420px] w-full max-w-5xl rounded-2xl border border-slate-100 object-contain shadow-lg"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mx-auto mt-6 grid max-w-6xl grid-cols-1 gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
            >
              {ADMIN_FEATURES.map((item) => (
                <motion.div
                  key={item}
                  variants={smoothCard}
                  whileHover={{
                    y: -3,
                    transition: { duration: 0.25, ease: silkyEase },
                  }}
                  className="flex min-h-[84px] items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-4 text-xs leading-relaxed text-text-gray transition-shadow duration-300 hover:bg-white hover:shadow-md hover:shadow-blue-100 sm:min-h-[96px] sm:py-5 sm:text-sm"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#134c78] text-[11px] font-bold text-white">
                    ✓
                  </span>
                  <span>{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Popular On-Demand App Categories */}
        <section className="bg-slate-50/60 py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <motion.div
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="text-center lg:col-span-7 lg:text-left"
              >
                <h2 className="text-xl font-bold text-heading sm:text-2xl lg:text-[30px]">
                  Popular On-Demand{' '}
                  <span className="text-blue-600">App Categories</span>
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-text-gray sm:text-sm lg:mx-0">
                  While developing an Android or iOS application for E-commerce
                  design &amp; development, our developers add all the latest
                  and on-demand E-commerce delivery app features or categories
                  required by our clients at affordable cost.
                </p>
              </motion.div>

              <motion.div
                variants={fadeRight}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="flex justify-center lg:col-span-5"
              >
                <img
                  src={ACHAT_IMAGES.homeBanner}
                  alt="Popular On-Demand App Categories"
                  className="max-h-[260px] w-full max-w-sm rounded-2xl object-contain shadow-sm"
                  loading="lazy"
                />
              </motion.div>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-5"
            >
              {POPULAR_CATEGORIES.map((cat) => (
                <motion.div
                  key={cat.title}
                  variants={smoothCard}
                  whileHover={{
                    y: -3,
                    transition: { duration: 0.25, ease: silkyEase },
                  }}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-3 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100 sm:gap-3 sm:px-4 sm:py-3.5"
                >
                  <span className="shrink-0 text-lg sm:text-xl" aria-hidden="true">
                    {cat.icon}
                  </span>
                  <span className="line-clamp-2 text-xs font-semibold text-heading sm:text-sm">
                    {cat.title}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Development Process */}
        <section className="bg-white py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="text-center text-xl font-bold text-heading sm:text-2xl lg:text-[30px]"
            >
              Voice Chat App Development Process
            </motion.h2>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4"
            >
              {DEV_PROCESS.map((item) => (
                <motion.div
                  key={item.step}
                  variants={smoothCard}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.25, ease: silkyEase },
                  }}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.05)] transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100"
                >
                  <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-600">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-heading sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-gray sm:text-sm">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Factors Affecting Cost */}
        <section className="bg-white py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="text-center"
            >
              <h2 className="text-xl font-bold text-heading sm:text-2xl lg:text-[30px]">
                Factors Affecting The Cost of Developing{' '}
                <span className="text-blue-600">Voice Chat Application</span>
              </h2>
              <p className="mx-auto mt-2 max-w-4xl text-xs leading-relaxed text-text-gray sm:text-sm">
                The cost of building a Voice Chat App depends on various factors
                such as the level of AI sophistication, technology stack, design
                quality, and voice processing features integrated into the
                platform.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
            >
              {COST_FACTORS.map((item) => (
                <motion.div
                  key={item.title}
                  variants={smoothCard}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.25, ease: silkyEase },
                  }}
                  className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 text-center transition-shadow duration-300 hover:bg-white hover:shadow-md hover:shadow-blue-100 sm:p-6"
                >
                  <div className="mb-3 text-2xl" aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-bold text-heading sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-gray sm:text-sm">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Enrich your Communication With Voice Chat App Development */}
        <section className="bg-slate-50/60 py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="text-center text-xl font-bold text-heading sm:text-2xl lg:text-[30px]"
            >
              Enrich your Communication
              <br />
              With{' '}
              <span className="text-blue-600">Voice Chat App Development</span>
            </motion.h2>

            <div className="mx-auto mt-6 grid max-w-6xl grid-cols-1 gap-5 sm:mt-8 lg:grid-cols-2 lg:gap-6">
              {/* Card 1 */}
              <motion.div
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                whileHover={{
                  y: -3,
                  transition: { duration: 0.25, ease: silkyEase },
                }}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition-shadow duration-300 hover:shadow-lg hover:shadow-blue-100 sm:p-7 lg:p-8"
              >
                <h3 className="text-lg font-bold text-heading sm:text-xl">
                  <span className="text-blue-600">Voice Chat</span> Interaction
                  Model
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-text-gray sm:text-sm">
                  Our expert team of voice chat software developers, AI
                  engineers, UX designers, and conversation architects
                  collaborates to build intelligent communication platforms that
                  feel natural and human-like. We design and develop AI-driven
                  systems capable of understanding tone, context, and emotions
                  to make every conversation more personal, engaging, and
                  efficient.
                </p>

                <ul className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
                  {[
                    'Real-time voice and text communication',
                    'Emotion and intent recognition',
                    'Scalable cloud-based infrastructure',
                    'Secure data handling and analytics',
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-xs font-semibold text-heading sm:items-center sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#134c78] text-[11px] font-bold text-white sm:mt-0">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                variants={fadeRight}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                whileHover={{
                  y: -3,
                  transition: { duration: 0.25, ease: silkyEase },
                }}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition-shadow duration-300 hover:shadow-lg hover:shadow-blue-100 sm:p-7 lg:p-8"
              >
                <h3 className="text-lg font-bold text-heading sm:text-xl">
                  Flexible <span className="text-blue-600">Subscription</span>{' '}
                  Plans
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-text-gray sm:text-sm">
                  Founder Code offers innovative and scalable Voice Chat App
                  Development services. Our flexible subscription models allow
                  businesses to integrate AI-powered communication solutions
                  easily — whether it’s for customer service, team
                  collaboration, or personal assistant features. Clients can
                  choose a model that fits their goals and budget perfectly.
                </p>

                <ul className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
                  {[
                    'Monthly or annual subscription models',
                    'Pay-as-you-grow usage options',
                    'Custom enterprise communication plans',
                    'Dedicated support and maintenance',
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-xs font-semibold text-heading sm:items-center sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#134c78] text-[11px] font-bold text-white sm:mt-0">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-slate-50/60 py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="text-center text-xl font-bold text-heading sm:text-2xl lg:text-[30px]"
            >
              FAQ
            </motion.h2>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mt-5 space-y-3 sm:mt-6"
            >
              {ACHAT_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <motion.div
                    key={faq.q}
                    variants={smoothCard}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-sm hover:shadow-blue-100"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-xs font-semibold text-heading sm:px-5 sm:py-4 sm:text-sm"
                    >
                      <span className="leading-snug">{faq.q}</span>
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center text-lg text-blue-600"
                        aria-hidden="true"
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: silkyEase }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-slate-100 px-4 py-3 text-xs leading-relaxed text-text-gray sm:px-5 sm:py-3.5 sm:text-sm">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <CtaBanner />
      </div>
    </MotionConfig>
  );
}

export default Achat;