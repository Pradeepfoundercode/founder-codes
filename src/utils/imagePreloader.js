
import fcLogo from '../assets/fcLogo.png';

import heroSvga from '../assets/hero_tight_crop.svga';

import {
  HERO_DATA,
  RECENT_PROJECTS,
} from '../constants/homeData';

// Store promises to prevent duplicate requests.
const imagePromises = new Map();
const svgaPromises = new Map();

let backgroundPreloadStarted = false;
let backgroundSvgaPreloadStarted = false;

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

// Automatically collect all local SVGA files.
const allSvgaModules = import.meta.glob(
  '../assets/**/*.svga',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

const allLocalSvga = Object.values(allSvgaModules);

// --------------------------------------------------
// IMAGE PRELOADER
// --------------------------------------------------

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

      resolve(success);
    };

    img.decoding = 'async';

    if ('fetchPriority' in img) {
      img.fetchPriority = priority;
    }

    img.onload = async () => {
      try {
        await img.decode();
      } catch {
        // Continue if decoding is unavailable.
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

// --------------------------------------------------
// SVGA PRELOADER
// --------------------------------------------------

export const preloadSvga = (src) => {
  if (!src || typeof src !== 'string') {
    return Promise.resolve(false);
  }

  if (svgaPromises.has(src)) {
    return svgaPromises.get(src);
  }

  const promise = fetch(src, {
    method: 'GET',
    cache: 'force-cache',
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(
          `SVGA preload failed: ${response.status} - ${src}`
        );
      }

      // Consume response to complete the download.
      await response.arrayBuffer();

      return true;
    })
    .catch((error) => {
      svgaPromises.delete(src);

      console.warn('SVGA preload failed:', src, error);

      return false;
    });

  svgaPromises.set(src, promise);

  return promise;
};

// --------------------------------------------------
// CRITICAL HOMEPAGE IMAGES
// --------------------------------------------------

export const getCriticalImages = () => {
  return [
    fcLogo,
    HERO_DATA.heroImage,
    ...RECENT_PROJECTS.map((project) => project.image),
  ].filter(
    (src) => typeof src === 'string' && src.length > 0
  );
};

// --------------------------------------------------
// CRITICAL HOMEPAGE SVGA
// --------------------------------------------------

export const getCriticalSvga = () => {
  return [
    heroSvga,
  ].filter(Boolean);
};

// --------------------------------------------------
// COLLECT ALL WEBSITE IMAGES
// --------------------------------------------------

export const getAllPageImages = () => {
  return [
    ...new Set([
      ...allLocalImages,
      ...getCriticalImages(),
    ].filter(
      (src) => typeof src === 'string' && src.length > 0
    )),
  ];
};

// --------------------------------------------------
// COLLECT ALL WEBSITE SVGA FILES
// --------------------------------------------------

export const getAllPageSvga = () => {
  return [
    ...new Set([
      ...allLocalSvga,
      ...getCriticalSvga(),
    ].filter(Boolean)),
  ];
};

// --------------------------------------------------
// BACKGROUND IMAGE PRELOADER
// --------------------------------------------------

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

// --------------------------------------------------
// BACKGROUND SVGA PRELOADER
// --------------------------------------------------

export const preloadSvgaInBackground = (svgaFiles = []) => {
  if (backgroundSvgaPreloadStarted || !svgaFiles.length) {
    return;
  }

  backgroundSvgaPreloadStarted = true;

  const uniqueSvga = [
    ...new Set(svgaFiles.filter(Boolean)),
  ];

  let currentIndex = 0;

  const scheduleNextBatch = () => {
    if (currentIndex >= uniqueSvga.length) return;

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
      }, 500);
    }
  };

  const preloadBatch = async () => {
    const batch = uniqueSvga.slice(
      currentIndex,
      currentIndex + 2
    );

    currentIndex += batch.length;

    await Promise.allSettled(
      batch.map((src) => preloadSvga(src))
    );

    scheduleNextBatch();
  };

  scheduleNextBatch();
};
