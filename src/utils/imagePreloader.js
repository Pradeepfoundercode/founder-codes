
import fcLogo from '../assets/fcLogo.png';

import {
  HERO_DATA,
  RECENT_PROJECTS,
} from '../constants/homeData';

// Prevent duplicate image requests.
const imagePromises = new Map();

let backgroundPreloadStarted = false;

// Automatically collect local website images.
const allAssetModules = import.meta.glob(
  '../assets/**/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

const allLocalImages = Object.values(allAssetModules);

// Preload and decode an image.
export const preloadImage = (src, priority = 'low') => {
  if (!src || typeof src !== 'string') {
    return Promise.resolve();
  }

  if (imagePromises.has(src)) {
    return imagePromises.get(src);
  }

  const promise = new Promise((resolve) => {
    const img = new Image();
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    img.decoding = 'async';
    img.fetchPriority = priority;

    img.onload = async () => {
      try {
        await img.decode();
      } catch {
        // Continue if decoding is unavailable.
      }

      finish();
    };

    img.onerror = () => {
      console.warn('Image failed to preload:', src);

      // Allow a future retry if this request fails.
      imagePromises.delete(src);
      finish();
    };

    img.src = src;

    if (img.complete) {
      if (img.naturalWidth > 0) {
        img.decode()
          .catch(() => {})
          .finally(finish);
      } else {
        finish();
      }
    }
  });

  imagePromises.set(src, promise);

  return promise;
};

// Critical homepage images.
export const getCriticalImages = () => [
  fcLogo,
  HERO_DATA.heroImage,
  ...RECENT_PROJECTS.map((project) => project.image),
];

// All local website images.
export const getAllPageImages = () => [
  ...new Set([
    ...allLocalImages,
    ...getCriticalImages(),
  ]),
];

// Preload remaining images during browser idle time.
export const preloadInBackground = (images) => {
  if (backgroundPreloadStarted) return;

  backgroundPreloadStarted = true;

  const uniqueImages = [...new Set(images.filter(Boolean))];

  let currentIndex = 0;

  const preloadBatch = async () => {
    const batch = uniqueImages.slice(currentIndex, currentIndex + 2);

    if (!batch.length) return;

    currentIndex += batch.length;

    await Promise.allSettled(
      batch.map((src) => preloadImage(src, 'low'))
    );

    if (currentIndex < uniqueImages.length) {
      scheduleNextBatch();
    }
  };

  const scheduleNextBatch = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => {
        void preloadBatch();
      }, { timeout: 2000 });
    } else {
      window.setTimeout(() => {
        void preloadBatch();
      }, 300);
    }
  };

  scheduleNextBatch();
};
