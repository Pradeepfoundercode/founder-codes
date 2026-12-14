import { useState } from 'react';
import Breadcrumb from '../components/common/Breadcrumb';
import Icon from '../components/common/Icon';
import twiterIcon from '../assets/icons/twiterIcon.png';
import {
  GALLERY_CATEGORIES,
  GALLERY_HERO,
  GALLERY_PHOTOS,
  GALLERY_STATS,
  GALLERY_TOPICS,
} from '../constants/galleryData';

const INITIAL_COUNT = 9;

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All Photos');
  const [showAll, setShowAll] = useState(false);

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
    <div className="bg-white">
      {/* Breadcrumb */}
      <Breadcrumb current="Gallery" className="pt-0.5" />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-0 pb-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Title & Subtitle */}
            <div className="lg:col-span-6">
              <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl">
                {GALLERY_HERO.title}
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-muted sm:text-[15px]">
                {GALLERY_HERO.subtitle}
              </p>
            </div>

            {/* Right Stepped Collage */}
            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <div className="relative h-60 w-full max-w-[380px] sm:h-72 sm:max-w-[430px]">
                <img
                  src={GALLERY_HERO.collageImages[2]}
                  alt="FounderCode gallery highlight"
                  className="absolute top-0 right-0 h-36 w-36 rotate-2 rounded-2xl border-4 border-white object-fill shadow-lg sm:h-44 sm:w-44"
                />
                <img
                  src={GALLERY_HERO.collageImages[1]}
                  alt="FounderCode team celebration"
                  className="absolute top-12 right-24 z-10 h-36 w-36 -rotate-1 rounded-2xl border-4 border-white object-fill shadow-xl sm:top-14 sm:right-28 sm:h-44 sm:w-44"
                />
                <img
                  src={GALLERY_HERO.collageImages[0]}
                  alt="FounderCode team group"
                  className="absolute bottom-0 left-2 z-20 h-36 w-36 rotate-1 rounded-2xl border-4 border-white object-fill shadow-xl sm:left-4 sm:h-44 sm:w-44"
                />
                <span className="absolute top-28 right-36 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl sm:top-32 sm:right-44 sm:h-14 sm:w-14">
                  <svg
                    className="h-6 w-6 sm:h-7 sm:w-7"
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
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs + Photo Grid */}
      <section className="bg-white pt-4 pb-12 lg:pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-brand-muted hover:border-blue-400 hover:text-blue-600'
                  }`}
                >
                  <img
                    src={cat.iconImg}
                    alt=""
                    aria-hidden="true"
                    className={`h-4 w-4 object-contain ${
                      isActive ? 'brightness-0 invert' : ''
                    }`}
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* 3-Column Photo Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo) => (
              <div
                key={photo.id}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-56 w-full object-fill transition duration-300 group-hover:scale-105 sm:h-64"
                />
              </div>
            ))}
          </div>

          {/* Load More / Show Less Button */}
          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-heading shadow-2xs transition hover:border-blue-500 hover:text-blue-600"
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
              </button>
            </div>
          )}
        </div>
      </section>

      {/* What's in our gallery? */}
      <section className="bg-slate-50/70 py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">
            What&apos;s in our gallery?
          </h2>

          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {GALLERY_TOPICS.map((topic) => (
              <div
                key={topic.id}
                className="flex flex-col items-center text-center"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${topic.iconBg}`}
                >
                  <img
                    src={topic.iconImg}
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-6 object-contain"
                  />
                </div>
                <h3 className="mt-3 text-sm font-bold text-heading">
                  {topic.title}
                </h3>
                <p className="mt-1.5 text-[11px] leading-relaxed text-brand-muted">
                  {topic.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width Blue-to-Emerald Stats Strip */}
      <section className="bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 py-5 text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {GALLERY_STATS.map((stat) => (
              <div
                key={stat.id}
                className="flex items-center justify-center gap-3"
              >
                <Icon name={stat.icon} className="h-6 w-6 shrink-0 text-white/90" />
                <div>
                  <p className="text-lg leading-tight font-bold">{stat.value}</p>
                  <p className="text-[11px] text-blue-50">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Want to see more updates? Dark Social Banner */}
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0f172a] px-6 py-6 text-white shadow-md sm:flex-row sm:items-center sm:px-8">
            <div>
              <h2 className="text-lg font-bold sm:text-xl">
                Want to see more updates?
              </h2>
              <p className="mt-1 text-xs text-slate-300">
                Follow us on social media and stay updated with our latest
                moments.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-xs font-bold text-white transition hover:border-blue-500 hover:bg-blue-600"
              >
                in
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-white transition hover:border-blue-500 hover:bg-blue-600"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#facebook"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-xs font-bold text-white transition hover:border-blue-500 hover:bg-blue-600"
              >
                f
              </a>
              <a
                href="#twitter"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 transition hover:border-blue-500 hover:bg-blue-600"
              >
                <img
                  src={twiterIcon}
                  alt=""
                  className="h-4 w-4 object-contain brightness-0 invert"
                />
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-white transition hover:border-blue-500 hover:bg-blue-600"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Gallery;
