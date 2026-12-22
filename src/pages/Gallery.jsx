import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView } from 'framer-motion';
import Breadcrumb from '../components/common/Breadcrumb';
import {
  GALLERY_CATEGORIES,
  GALLERY_HERO,
  GALLERY_PHOTOS,
  GALLERY_STATS,
  GALLERY_TOPICS,
} from '../constants/galleryData';
import SEO from '../components/seo/SEO';
import { SEO_DATA } from '../constants/seoData';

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
    transition: { duration: 0.75, ease: silkyEase },
  },
};

const viewportConfig = { once: false, amount: 0.12 };
const collageCard = {
  hidden: { opacity: 0, x: 200, rotate: 0 },
  visible: ({ delay, rotate }) => ({
    opacity: 1,
    x: [200, -30, 20, -11, 5, -2, 0],
    rotate: [
      rotate + 12,
      rotate - 5,
      rotate + 3.5,
      rotate - 2,
      rotate + 1,
      rotate - 0.3,
      rotate,
    ],
    transition: {
      opacity: { duration: 0.35, delay },
      x: {
        duration: 1.05,
        delay,
        times: [0, 0.4, 0.58, 0.73, 0.86, 0.94, 1],
        ease: 'easeOut',
      },
      rotate: {
        duration: 1.05,
        delay,
        times: [0, 0.4, 0.58, 0.73, 0.86, 0.94, 1],
        ease: 'easeOut',
      },
    },
  }),
};

const collagePop = {
  hidden: { opacity: 0, scale: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: [0, 1.3, 0.9, 1.05, 1],
    transition: {
      duration: 0.6,
      delay,
      times: [0, 0.45, 0.7, 0.88, 1],
      ease: 'easeOut',
    },
  }),
};



const INITIAL_COUNT = 9;

const GALLERY_TOPIC_SVGS = [
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </>,
  <>
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
  </>,
  <>
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    <path d="M9 22v-4h6v4" />
    <path d="M8 6h.01" />
    <path d="M16 6h.01" />
    <path d="M12 6h.01" />
    <path d="M12 10h.01" />
    <path d="M12 14h.01" />
    <path d="M16 10h.01" />
    <path d="M16 14h.01" />
    <path d="M8 10h.01" />
    <path d="M8 14h.01" />
  </>,
  <>
    <path d="M5.8 11.3 2 22l10.7-3.79" />
    <path d="M4 3h.01" />
    <path d="M22 8h.01" />
    <path d="M15 2h.01" />
    <path d="M22 20h.01" />
    <path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10" />
    <path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17" />
    <path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7" />
    <path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z" />
  </>,
  <>
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </>,
  <>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </>,
];

const GALLERY_STAT_SVGS = [
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </>,
  <>
    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
    <circle cx="12" cy="8" r="6" />
  </>,
  <>
    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    <rect width="20" height="14" x="2" y="6" rx="2" />
  </>,
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" x2="9.01" y1="9" y2="9" />
    <line x1="15" x2="15.01" y1="9" y2="9" />
  </>,
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </>,
  <>
    <path d="M7 10v12" />
    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
  </>,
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

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All Photos');
  const [showAll, setShowAll] = useState(false);
  const [collageKey, setCollageKey] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const filteredPhotos =
    selectedCategory === 'All Photos'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);

  const visiblePhotos = showAll
    ? filteredPhotos
    : filteredPhotos.slice(0, INITIAL_COUNT);

  const hasMore = filteredPhotos.length > INITIAL_COUNT && !showAll;

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setShowAll(false);
  };

  return (
    <>
    <SEO {...SEO_DATA.gallery} />
      <div className="overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: silkyEase }}
        className="pt-10 pb-5"
      >
        <Breadcrumb current="Gallery" />
      </motion.div>

      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-0 pb-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="pt-3 lg:col-span-6">
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.08}
                className="mb-4 text-4xl leading-[1.15] font-extrabold tracking-tight text-heading sm:text-5xl lg:text-[56px]"
              >
                {GALLERY_HERO.title}{' '}
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.2}
                className="max-w-lg text-[16px] leading-relaxed text-brand-muted"
              >
                {GALLERY_HERO.subtitle}
              </motion.p>
            </div>

         <motion.div
  variants={fadeRight}
  initial="hidden"
  animate="visible"
  custom={0.1}
  className="hidden justify-center lg:col-span-6 lg:-mt-24 lg:flex lg:justify-end"
>
  <div
    key={collageKey}
    className="relative aspect-[530/356] w-full max-w-[400px]"
  >
    {/* Top-right card (pehle aata hai) */}
    <motion.img
      variants={collageCard}
      initial="hidden"
      animate="visible"
      custom={{ delay: 0.2, rotate: 3 }}
      src={GALLERY_HERO.collageImages[2]}
      alt="FounderCode gallery highlight"
      className="absolute top-0 left-[52.5%] z-0 h-[56%] w-[50%] rounded-lg border-2 border-white object-cover shadow-md"
    />

    {/* Middle card (dusra) */}
    <motion.img
      variants={collageCard}
      initial="hidden"
      animate="visible"
      custom={{ delay: 0.65, rotate: -0.5 }}
      src={GALLERY_HERO.collageImages[1]}
      alt="FounderCode team celebration"
      className="absolute top-[20.5%] left-[31.7%] z-10 h-[57.6%] w-[52.6%] rounded-lg border-2 border-white object-cover shadow-lg"
    />

    {/* Bottom-left card (teesra) */}
    <motion.img
      variants={collageCard}
      initial="hidden"
      animate="visible"
      custom={{ delay: 1.1, rotate: 3 }}
      src={GALLERY_HERO.collageImages[0]}
      alt="FounderCode team group"
      className="absolute top-[50.8%] left-0 z-20 h-[49%] w-[45%] rounded-lg border-2 border-white object-cover shadow-lg"
    />

    {/* Center blue icon circle (click karke replay) */}
    <motion.button
      type="button"
      aria-label="Replay gallery animation"
      onClick={() => setCollageKey((k) => k + 1)}
      variants={collagePop}
     
      animate="visible"
      custom={1.9}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="absolute top-[40.6%] left-[49.8%] z-30 w-[15%] cursor-pointer"
    >
      <motion.span
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2.6,
        }}
        className="flex aspect-square w-full items-center justify-center rounded-full bg-blue-600 text-white shadow-lg"
      >
        <svg
          className="h-1/2 w-1/2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"
          />
        </svg>
      </motion.span>
    </motion.button>
  </div>
</motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white pt-4 pb-3 lg:pb-4">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex flex-wrap items-center justify-center gap-3.5"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.25, ease: silkyEase }}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`group inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-250 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-brand-muted hover:border-blue-600 hover:bg-blue-600 hover:text-white'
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
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visiblePhotos.map((photo, index) => (
                <motion.div
                  layout
                  key={photo.id}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    transition: { duration: 0.25 },
                  }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.65,
                    delay: Math.min(index * 0.05, 0.25),
                    ease: silkyEase,
                  }}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.35, ease: silkyEase },
                  }}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 shadow-2xs transition-shadow duration-300 hover:shadow-md"
                >
                  <div className="relative">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-56 w-full object-fill transition duration-500 sm:h-68"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedPhoto(photo)}
                      aria-label={`View larger image: ${photo.alt}`}
                      className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100"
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
                        className="h-5 w-5 text-white drop-shadow-md"
                        aria-hidden="true"
                      >
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {hasMore && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mt-8 flex justify-center"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: silkyEase }}
                onClick={() => setShowAll(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-8 py-3 text-sm font-semibold text-blue-600 shadow-2xs transition-colors duration-250 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
              >
                Load More Photos
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>

      <section className="bg-slate-50/70 pt-4 pb-12 lg:pt-5 lg:pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center text-2xl font-bold text-heading sm:text-3xl"
          >
            What&apos;s in our gallery?
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6"
          >
            {GALLERY_TOPICS.map((topic, idx) => (
              <motion.div
                key={topic.id}
                variants={smoothCard}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.3, ease: silkyEase },
                }}
                className="flex flex-col items-center text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
                  transition={{ duration: 0.45, ease: silkyEase }}
                  className={`mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl ${
                    idx % 2 === 0
                      ? 'bg-[#e3ebfa] text-blue-600'
                      : 'bg-[#e2f5ec] text-accent-green'
                  }`}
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
                    className="h-7 w-7"
                    aria-hidden="true"
                  >
                    {GALLERY_TOPIC_SVGS[idx]}
                  </svg>
                </motion.div>
                <h3 className="mt-3 text-sm font-bold text-heading">
                  {topic.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-brand-muted">
                  {topic.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-[linear-gradient(90deg,#0047cc_0%,#006680_45%,#008a4b_100%)] py-5 text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0"
          >
            {GALLERY_STATS.map((stat, idx) => (
              <motion.div
                key={stat.id}
                variants={smoothCard}
                className="flex items-center justify-center gap-3 lg:border-r lg:border-white/25 lg:last:border-r-0"
              >
                <div className="flex shrink-0 items-center justify-center text-white">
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
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    {GALLERY_STAT_SVGS[idx]}
                  </svg>
                </div>
                <div className="leading-tight">
                  <p className="text-lg font-bold">
                    <AnimatedStatValue value={stat.value} />
                  </p>
                  <p className="text-[11px] text-white/90">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-8 lg:py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: silkyEase }}
            className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0a1544] px-6 py-6 text-white shadow-md sm:flex-row sm:items-center sm:px-8"
          >
            <div>
              <h2 className="text-lg font-bold sm:text-xl">
                Want to see more updates?
              </h2>
              <p className="mt-2 text-xs text-slate-300">
                Follow us on social media and stay updated with our latest
                moments.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                href="https://www.linkedin.com/company/founder-codes/posts/"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-600 bg-[#3b4469] text-white transition-colors hover:border-blue-500 hover:bg-blue-600"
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
                  className="lucide lucide-linkedin h-5 w-5"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                href="https://www.instagram.com/foundercodeofficial?igsh=NjM1bTB4Z2w2M2N4"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-600 bg-[#3b4469] text-white transition-colors hover:border-blue-500 hover:bg-blue-600"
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
                  className="lucide lucide-instagram h-5 w-5"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                href="https://www.facebook.com/people/Founder-Code/100092416011310/"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-600 bg-[#3b4469] text-white transition-colors hover:border-blue-500 hover:bg-blue-600"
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
                  className="lucide lucide-facebook h-5 w-5"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                href="https://x.com/foundercodetech"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-600 bg-[#3b4469] text-white transition-colors hover:border-blue-500 hover:bg-blue-600"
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
                  className="lucide lucide-twitter h-5 w-5"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                href="https://www.youtube.com/@FounderCode/shorts"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-600 bg-[#3b4469] text-white transition-colors hover:border-blue-500 hover:bg-blue-600"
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
                  className="lucide lucide-youtube h-5 w-5"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-sm"
          >
            <motion.img
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-full rounded-xl shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close image"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-colors hover:bg-slate-100"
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
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </>
  );
}

export default Gallery;