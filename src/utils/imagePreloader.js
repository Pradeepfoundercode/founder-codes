
import fcLogo from '../assets/fcLogo.png';
import correctMarkIcon from '../assets/correctMarkIcon.png';
import heroSvga from '../assets/hero_tight_crop.svga';

import SVGA from 'svgaplayerweb';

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
  STATS_DATA,
} from '../constants/homeData';

import { PORTFOLIO_PROJECTS } from '../constants/portfolioData';

// --------------------------------------------------
// ASSET CACHE
// --------------------------------------------------

const imageCache = new Map();
const imagePromises = new Map();

const svgaCache = new Map();
const svgaPromises = new Map();

let backgroundPromise = null;

const IMAGE_EXT = /\.(png|jpe?g|webp|avif|svg)(?:$|[?#])/i;
const SVGA_EXT = /\.svga(?:$|[?#])/i;

export const isImage = (src) =>
  typeof src === 'string' && IMAGE_EXT.test(src);

export const isSvga = (src) =>
  typeof src === 'string' && SVGA_EXT.test(src);

// --------------------------------------------------
// COLLECT ASSETS
// --------------------------------------------------

export const collectAssets = (data, result = new Set()) => {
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
// ALL LOCAL WEBSITE ASSETS
// --------------------------------------------------

const assetModules = import.meta.glob(
  '../assets/**/*.{png,jpg,jpeg,webp,avif,svg,svga}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

const allLocalAssets = Object.values(assetModules);

// --------------------------------------------------
// HOMEPAGE ASSETS
// --------------------------------------------------

export const getCriticalAssets = () => {
  return [...collectAssets([
    fcLogo,
    correctMarkIcon,
    heroSvga,

    HERO_DATA,
    INDUSTRIES_DATA,
    LEADERSHIP_TEAM,
    SERVICES_DATA,
    TESTIMONIALS_DATA,
    WHY_CHOOSE_DATA,
    GALLERY_IMAGES,
    PROCESS_STEPS,
    TECH_STACK,
    STATS_DATA,

    PORTFOLIO_PROJECTS.slice(0, 6),
  ])];
};

// --------------------------------------------------
// ALL WEBSITE ASSETS
// --------------------------------------------------

export const getAllWebsiteAssets = () => {
  return [...new Set([
    ...allLocalAssets,
    ...getCriticalAssets(),
  ])];
};

// --------------------------------------------------
// IMAGE PRELOADER
// --------------------------------------------------

export const preloadImage = (src, priority = 'low') => {
  if (!src || !isImage(src)) {
    return Promise.resolve(false);
  }

  if (imageCache.has(src)) {
    return Promise.resolve(true);
  }

  if (imagePromises.has(src)) {
    return imagePromises.get(src);
  }

  const promise = new Promise((resolve) => {
    const img = new Image();

    let settled = false;

    const timeout = window.setTimeout(() => {
      finish(false);
    }, 30000);

    const finish = (success) => {
      if (settled) return;

      settled = true;
      window.clearTimeout(timeout);

      if (success) {
        imageCache.set(src, img);
      } else {
        imagePromises.delete(src);
        console.warn('Image failed:', src);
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
        // Continue if decode is unsupported.
      }

      finish(img.naturalWidth > 0);
    };

    img.onerror = () => finish(false);

    img.src = src;

    if (img.complete) {
      if (img.naturalWidth > 0) {
        img.decode()
          .catch(() => {})
          .finally(() => finish(img.naturalWidth > 0));
      } else {
        finish(false);
      }
    }
  });

  imagePromises.set(src, promise);

  return promise;
};

// --------------------------------------------------
// ARRAYBUFFER TO BASE64
// --------------------------------------------------

const bufferToBase64 = (buffer) => {
  const bytes = new Uint8Array(buffer);

  const chunkSize = 0x8000;

  let binary = '';

  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(
      i,
      Math.min(i + chunkSize, bytes.length)
    );

    binary += String.fromCharCode(...chunk);
  }

  return btoa(binary);
};

// --------------------------------------------------
// LOAD AND PARSE SVGA
// --------------------------------------------------

export const getSvgaVideoItem = (src) => {
  if (!src || !isSvga(src)) {
    return Promise.resolve(null);
  }

  if (svgaCache.has(src)) {
    return Promise.resolve(svgaCache.get(src));
  }

  if (svgaPromises.has(src)) {
    return svgaPromises.get(src);
  }

  const promise = fetch(src, {
    cache: 'force-cache',
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`SVGA failed: ${response.status}`);
      }

      return response.arrayBuffer();
    })
    .then((buffer) => {
      const base64 = bufferToBase64(buffer);

      const dataUrl =
        `data:svga/2.0;base64,${base64}`;

      return new Promise((resolve, reject) => {
        const parser = new SVGA.Parser();

        parser.load(
          dataUrl,
          (videoItem) => {
            if (!videoItem) {
              reject(new Error('SVGA parsing failed'));
              return;
            }

            svgaCache.set(src, videoItem);

            resolve(videoItem);
          },
          (error) => {
            reject(error || new Error('SVGA parser error'));
          }
        );
      });
    })
    .catch((error) => {
      svgaPromises.delete(src);

      console.error('SVGA preload failed:', src, error);

      return null;
    });

  svgaPromises.set(src, promise);

  return promise;
};

// --------------------------------------------------
// PARALLEL PRELOADER
// --------------------------------------------------

const preloadParallel = async (
  assets,
  workerFunction,
  concurrency = 4,
  priority = 'low'
) => {
  const unique = [...new Set(assets.filter(Boolean))];

  let index = 0;

  const worker = async () => {
    while (index < unique.length) {
      const src = unique[index++];

      await workerFunction(src, priority);
    }
  };

  await Promise.all(
    Array.from(
      { length: Math.min(concurrency, unique.length) },
      () => worker()
    )
  );
};

// --------------------------------------------------
// STEP 1: DOWNLOAD AND PARSE ALL SVGA
// --------------------------------------------------

export const preloadAllSvga = async () => {
  const allAssets = getAllWebsiteAssets();

  const svgaFiles = allAssets.filter(isSvga);

  await preloadParallel(
    svgaFiles,
    getSvgaVideoItem,
    3,
    'high'
  );

  const failed = svgaFiles.filter(
    (src) => !svgaCache.has(src)
  );

  if (failed.length) {
    throw new Error(
      `SVGA files failed to load: ${failed.join(', ')}`
    );
  }

  console.log('ALL SVGA READY');
};

// --------------------------------------------------
// STEP 2: HOMEPAGE IMAGES
// --------------------------------------------------

export const preloadHomepageImages = async () => {
  const images = getCriticalAssets().filter(isImage);

  await preloadParallel(
    images,
    preloadImage,
    6,
    'high'
  );

  console.log('Homepage images ready');
};

// --------------------------------------------------
// STEP 3: ALL REMAINING IMAGES
// --------------------------------------------------

export const preloadRemainingImages = () => {
  if (backgroundPromise) {
    return backgroundPromise;
  }

  const criticalImages = new Set(
    getCriticalAssets().filter(isImage)
  );

  const remainingImages = getAllWebsiteAssets().filter(
    (src) => isImage(src) && !criticalImages.has(src)
  );

  backgroundPromise = preloadParallel(
    remainingImages,
    preloadImage,
    5,
    'low'
  )
    .then(() => {
      console.log('ALL WEBSITE IMAGES READY');

      return true;
    })
    .catch((error) => {
      console.error('Background preload error:', error);

      backgroundPromise = null;

      return false;
    });

  return backgroundPromise;
};

// --------------------------------------------------
// SHARED VIDEO CACHE ACCESS
// --------------------------------------------------

export const getCachedSvga = (src) => {
  return svgaCache.get(src) || null;
};
