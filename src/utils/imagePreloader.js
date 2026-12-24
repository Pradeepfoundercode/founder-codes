
import fcLogo from '../assets/fcLogo.png';
import correctMarkIcon from '../assets/correctMarkIcon.png';

import {
  HERO_DATA,
  INDUSTRIES_DATA,
  LEADERSHIP_TEAM,
  SERVICES_DATA,
  TESTIMONIALS_DATA,
  WHY_CHOOSE_DATA,
  GALLERY_IMAGES,
  PROCESS_STEPS,
  TECH_STACK,
} from '../constants/homeData';

import { PORTFOLIO_PROJECTS } from '../constants/portfolioData';
import heroSvga from '../assets/hero_tight_crop.svga';

// --------------------------------------------------
// GLOBAL CACHE
// --------------------------------------------------

const imagePromises = new Map();
const svgaPromises = new Map();

let backgroundPreloadStarted = false;

// --------------------------------------------------
// COLLECT ALL LOCAL ASSETS
// --------------------------------------------------

const allAssetModules = import.meta.glob(
  '../assets/**/*.{png,jpg,jpeg,webp,avif,svg,svga}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

const allLocalAssets = Object.values(allAssetModules);

const isSvga = (src) =>
  typeof src === 'string' && /\.svga(?:$|[?#])/i.test(src);

const isImage = (src) =>
  typeof src === 'string' &&
  /\.(png|jpe?g|webp|avif|svg)(?:$|[?#])/i.test(src);

// --------------------------------------------------
// RECURSIVELY COLLECT ASSETS FROM DATA
// --------------------------------------------------

const collectAssets = (data, result = new Set()) => {
  if (!data) return result;

  if (typeof data === 'string') {
    if (isImage(data) || isSvga(data)) {
      result.add(data);
    }

    return result;
  }

  if (Array.isArray(data)) {
    data.forEach((item) => collectAssets(item, result));
    return result;
  }

  if (typeof data === 'object') {
    Object.values(data).forEach((value) => {
      collectAssets(value, result);
    });
  }

  return result;
};

// --------------------------------------------------
// HOMEPAGE ASSETS
// --------------------------------------------------

export const getCriticalAssets = () => {
  const assets = collectAssets([
    fcLogo,
    correctMarkIcon,
    heroSvga,

    HERO_DATA,
    SERVICES_DATA,
    INDUSTRIES_DATA,
    LEADERSHIP_TEAM,
    TESTIMONIALS_DATA,
    WHY_CHOOSE_DATA,
    GALLERY_IMAGES,
    PROCESS_STEPS,
    TECH_STACK,

    // Homepage displays first 6 projects.
    PORTFOLIO_PROJECTS.slice(0, 6),
  ]);

  return [...assets];
};

// --------------------------------------------------
// ALL WEBSITE ASSETS
// --------------------------------------------------

export const getAllPageAssets = () => {
  return [...new Set([
    ...allLocalAssets,
    ...getCriticalAssets(),
  ])];
};

// --------------------------------------------------
// IMAGE PRELOADER
// --------------------------------------------------

export const preloadImage = (src, priority = 'low') => {
  if (!src || typeof src !== 'string' || !isImage(src)) {
    return Promise.resolve(false);
  }

  if (imagePromises.has(src)) {
    return imagePromises.get(src);
  }

  const promise = new Promise((resolve) => {
    const img = new Image();
    let settled = false;

    const timeout = window.setTimeout(() => {
      finish(false);
    }, 15000);

    const finish = (success) => {
      if (settled) return;

      settled = true;
      window.clearTimeout(timeout);

      if (!success) {
        imagePromises.delete(src);
        console.warn('Image preload failed:', src);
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
        // Image is still usable if decode is unsupported.
      }

      finish(true);
    };

    img.onerror = () => finish(false);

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
  if (!src || typeof src !== 'string' || !isSvga(src)) {
    return Promise.resolve(false);
  }

  if (svgaPromises.has(src)) {
    return svgaPromises.get(src);
  }

  const controller = new AbortController();

  const timeout = window.setTimeout(() => {
    controller.abort();
  }, 15000);

  const promise = fetch(src, {
    method: 'GET',
    cache: 'force-cache',
    signal: controller.signal,
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`SVGA loading failed: ${response.status}`);
      }

      // Read complete SVGA response.
      await response.arrayBuffer();

      return true;
    })
    .catch((error) => {
      svgaPromises.delete(src);

      console.warn('SVGA preload failed:', src, error);

      return false;
    })
    .finally(() => {
      window.clearTimeout(timeout);
    });

  svgaPromises.set(src, promise);

  return promise;
};

// --------------------------------------------------
// PARALLEL ASSET WORKER
// --------------------------------------------------

const preloadParallel = async (
  assets,
  preloadFunction,
  concurrency = 5,
  priority = 'low'
) => {
  const uniqueAssets = [...new Set(assets.filter(Boolean))];

  let currentIndex = 0;

  const worker = async () => {
    while (currentIndex < uniqueAssets.length) {
      const index = currentIndex++;

      await preloadFunction(
        uniqueAssets[index],
        priority
      );
    }
  };

  const workerCount = Math.min(
    concurrency,
    uniqueAssets.length
  );

  await Promise.all(
    Array.from(
      { length: workerCount },
      () => worker()
    )
  );
};

// --------------------------------------------------
// HOMEPAGE CRITICAL PRELOADING
// --------------------------------------------------

export const preloadCriticalAssets = async (assets) => {
  const images = assets.filter(isImage);
  const svgaFiles = assets.filter(isSvga);

  // Images and SVGA download simultaneously.
  await Promise.all([
    preloadParallel(images, preloadImage, 6, 'high'),
    preloadParallel(svgaFiles, preloadSvga, 4),
  ]);
};

// --------------------------------------------------
// BACKGROUND PRELOADING
// --------------------------------------------------

export const preloadRemainingAssets = (assets) => {
  if (backgroundPreloadStarted) return;

  backgroundPreloadStarted = true;

  const images = assets.filter(isImage);
  const svgaFiles = assets.filter(isSvga);

  // Start both asset groups in parallel.
  void Promise.all([
    preloadParallel(images, preloadImage, 5, 'low'),
    preloadParallel(svgaFiles, preloadSvga, 3),
  ]).catch((error) => {
    console.warn('Background preload error:', error);
  });
};
