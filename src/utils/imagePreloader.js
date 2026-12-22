
import fcLogo from '../assets/fcLogo.png';

import {
  HERO_DATA,
  RECENT_PROJECTS,
} from '../constants/homeData';

// Store promises to prevent duplicate requests.
const imagePromises = new Map();

let backgroundPreloadStarted = false;

// Automatically collect all local images from assets folder.
const allAssetModules = import.meta.glob(
  '../assets/**/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

const allLocalImages = Object.values(allAssetModules);

// Preload and decode image.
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

    const finish = (success) => {
      if (settled) return;

      settled = true;

      if (!success) {
        imagePromises.delete(src);
      }

      resolve();
    };

    img.decoding = 'async';

    if ('fetchPriority' in img) {
      img.fetchPriority = priority;
    }

    img.onload = async () => {
      try {
        await img.decode();
      } catch {
        // Continue if decode is unavailable.
      }

      finish(true);
    };

    img.onerror = () => {
      console.warn('Image preload failed:', src);
      finish(false);
    };

    img.src = src;

    // Handle images already present in browser cache.
    if (img.complete) {
      if (img.naturalWidth > 0) {
        img.decode()
          .catch(() => {})
          .finally(() => finish(true));
      } else {
        finish(false);
      }
    }
  });

  imagePromises.set(src, promise);

  return promise;
};

// Homepage critical images.
export const getCriticalImages = () => {
  return [
    fcLogo,
    HERO_DATA.heroImage,
    ...RECENT_PROJECTS.map((project) => project.image),
  ].filter((src) => typeof src === 'string' && src.length > 0);
};

// Collect all website images.
export const getAllPageImages = () => {
  return [
    ...new Set([
      ...allLocalImages,
      ...getCriticalImages(),
    ].filter((src) => typeof src === 'string' && src.length > 0)),
  ];
};

// Background image preloader.
export const preloadInBackground = (images = []) => {
  if (backgroundPreloadStarted || !images.length) return;

  backgroundPreloadStarted = true;

  const uniqueImages = [
    ...new Set(images.filter(Boolean)),
  ];

  let currentIndex = 0;

  const scheduleNextBatch = () => {
    if (currentIndex >= uniqueImages.length) return;

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(
        () => {
          void preloadBatch();
        },
        { timeout: 2000 }
      );
    } else {
      window.setTimeout(() => {
        void preloadBatch();
      }, 300);
    }
  };

  const preloadBatch = async () => {
    const batch = uniqueImages.slice(
      currentIndex,
      currentIndex + 3
    );

    currentIndex += batch.length;

    await Promise.allSettled(
      batch.map((src) => preloadImage(src, 'low'))
    );

    scheduleNextBatch();
  };

  scheduleNextBatch();
};
