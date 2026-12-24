
import fcLogo from '../assets/fcLogo.png';
import heroSvga from '../assets/hero_tight_crop.svga';

import { HERO_DATA } from '../constants/homeData';
import { PORTFOLIO_PROJECTS } from '../constants/portfolioData';

// Prevent duplicate requests.
const imagePromises = new Map();
const svgaPromises = new Map();

let backgroundPreloadStarted = false;
let backgroundSvgaPreloadStarted = false;

// Check whether asset is an SVGA file.
const isSvga = (src) =>
  typeof src === 'string' && /\.svga(?:$|[?#])/i.test(src);

// --------------------------------------------------
// COLLECT ALL LOCAL IMAGES
// --------------------------------------------------

const allAssetModules = import.meta.glob(
  '../assets/**/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

const allLocalImages = Object.values(allAssetModules);

// --------------------------------------------------
// COLLECT ALL LOCAL SVGA FILES
// --------------------------------------------------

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
  if (!src || typeof src !== 'string' || isSvga(src)) {
    return Promise.resolve(false);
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
          `SVGA loading failed: ${response.status}`
        );
      }

      await response.arrayBuffer();

      return true;
    })
    .catch((error) => {
      svgaPromises.delete(src);

      console.error('SVGA preload error:', src, error);

      return false;
    });

  svgaPromises.set(src, promise);

  return promise;
};

// --------------------------------------------------
// HOMEPAGE CRITICAL SVGA
// --------------------------------------------------

export const getCriticalSvga = () => {
  return [
    heroSvga,
    HERO_DATA.heroImage,
  ].filter((src, index, arr) => {
    return isSvga(src) && arr.indexOf(src) === index;
  });
};

// --------------------------------------------------
// HOMEPAGE CRITICAL IMAGES
// --------------------------------------------------

export const getCriticalImages = () => {
  return [
    fcLogo,
    HERO_DATA.heroImage,
    ...PORTFOLIO_PROJECTS.slice(0, 6).map((project) => project.image),
  ].filter(
    (src) =>
      typeof src === 'string' &&
      src.length > 0 &&
      !isSvga(src)
  );
};

// --------------------------------------------------
// ALL WEBSITE IMAGES
// --------------------------------------------------

export const getAllPageImages = () => {
  return [
    ...new Set([
      ...allLocalImages,
      ...getCriticalImages(),
    ].filter(
      (src) =>
        typeof src === 'string' &&
        src.length > 0 &&
        !isSvga(src)
    )),
  ];
};

// --------------------------------------------------
// ALL WEBSITE SVGA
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

  const uniqueImages = [...new Set(images.filter(Boolean))];

  let currentIndex = 0;

  const scheduleNextBatch = () => {
    if (currentIndex >= uniqueImages.length) return;

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(
        () => void preloadBatch(),
        { timeout: 3000 }
      );
    } else {
      window.setTimeout(() => void preloadBatch(), 1000);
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

  const uniqueSvga = [...new Set(svgaFiles.filter(Boolean))];

  let currentIndex = 0;

  const scheduleNextBatch = () => {
    if (currentIndex >= uniqueSvga.length) return;

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(
        () => void preloadBatch(),
        { timeout: 3000 }
      );
    } else {
      window.setTimeout(() => void preloadBatch(), 1500);
    }
  };

  const preloadBatch = async () => {
    const batch = uniqueSvga.slice(
      currentIndex,
      currentIndex + 1
    );

    currentIndex += batch.length;

    await Promise.allSettled(
      batch.map((src) => preloadSvga(src))
    );

    scheduleNextBatch();
  };

  scheduleNextBatch();
};
