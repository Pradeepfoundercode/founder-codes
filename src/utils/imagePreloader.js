
import fcLogo from '../assets/fcLogo.png';
import correctMarkIcon from '../assets/correctMarkIcon.png';
import heroSvga from '../assets/hero_tight_crop.svga';
import ctaPeopleSvga from '../assets/cta_people_motion_v2.svga';
import rocketSvga from '../assets/rocket_animation_2.0.svga';
import teamworkSvga from '../assets/teamwork_animated.svga';

import SVGA from 'svgaplayerweb';

import {
  HERO_DATA,
  INDUSTRIES_DATA,
  SERVICES_DATA,
  WHY_CHOOSE_DATA,
  GALLERY_IMAGES,
  PROCESS_STEPS,
  TECH_STACK,
  STATS_DATA,
} from '../constants/homeData';

import {
  ABOUT_HERO,
  ABOUT_PLATFORMS,
  ABOUT_STATS,
  ABOUT_VALUES,
} from '../constants/aboutData';

// --------------------------------------------------
// SHARED CACHE
// --------------------------------------------------

const imageCache = new Map();
const imagePromises = new Map();

const svgaCache = new Map();
const svgaPromises = new Map();

let backgroundPromise = null;

const IMAGE_EXT = /\.(png|jpe?g|webp|avif|svg)(?:$|[?#])/i;
const SVGA_EXT = /\.svga(?:$|[?#])/i;

// --------------------------------------------------
// ASSET CHECK
// --------------------------------------------------

export const isImage = (src) =>
  typeof src === 'string' && IMAGE_EXT.test(src);

export const isSvga = (src) =>
  typeof src === 'string' && SVGA_EXT.test(src);

// --------------------------------------------------
// RECURSIVE ASSET COLLECTION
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
// COLLECT ALL LOCAL WEBSITE FILES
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
    ctaPeopleSvga,
    rocketSvga,
    teamworkSvga,

    HERO_DATA,
    INDUSTRIES_DATA,
    SERVICES_DATA,
    WHY_CHOOSE_DATA,
    GALLERY_IMAGES,
    PROCESS_STEPS,
    TECH_STACK,
    STATS_DATA,
  ])];
};

export const getAboutAssets = () => {
  return [...collectAssets([
    ABOUT_HERO,
    ABOUT_PLATFORMS,
    ABOUT_STATS,
    ABOUT_VALUES,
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
    }, 20000);

    const finish = (success) => {
      if (settled) return;

      settled = true;

      window.clearTimeout(timeout);

      if (success) {
        imageCache.set(src, img);
      } else {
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
        // Image remains usable if decode is unsupported.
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
// SVGA PRELOADER + PARSER CACHE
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

  const promise = new Promise((resolve) => {
    const parser = new SVGA.Parser();

    let settled = false;

    const timeout = window.setTimeout(() => {
      finish(null);
    }, 30000);

    const finish = (videoItem) => {
      if (settled) return;

      settled = true;

      window.clearTimeout(timeout);

      if (videoItem) {
        svgaCache.set(src, videoItem);
      } else {
        svgaPromises.delete(src);
        console.warn('SVGA preload failed:', src);
      }

      resolve(videoItem || null);
    };

    try {
      // Download and parse only once.
      parser.load(
        src,
        (videoItem) => {
          finish(videoItem);
        },
        (error) => {
          console.error('SVGA parser error:', error);
          finish(null);
        }
      );
    } catch (error) {
      console.error('SVGA loading error:', error);
      finish(null);
    }
  });

  svgaPromises.set(src, promise);

  return promise;
};

// --------------------------------------------------
// PARALLEL WORKER
// --------------------------------------------------

const preloadParallel = async (
  assets,
  workerFunction,
  concurrency = 4,
  priority = 'low'
) => {
  const uniqueAssets = [...new Set(assets.filter(Boolean))];

  let index = 0;

  const worker = async () => {
    while (index < uniqueAssets.length) {
      const src = uniqueAssets[index++];

      await workerFunction(src, priority);
    }
  };

  const count = Math.min(
    concurrency,
    uniqueAssets.length
  );

  await Promise.all(
    Array.from(
      { length: count },
      () => worker()
    )
  );
};

// --------------------------------------------------
// PRELOAD ASSET GROUP
// --------------------------------------------------

export const preloadAssetGroup = async (
  assets,
  priority = 'low'
) => {
  const unique = [...new Set(assets)];

  const images = unique.filter(isImage);
  const svgas = unique.filter(isSvga);

  await Promise.all([
    preloadParallel(
      images,
      preloadImage,
      priority === 'high' ? 10 : 4,
      priority
    ),

    preloadParallel(
      svgas,
      getSvgaVideoItem,
      priority === 'high' ? 4 : 2,
      priority
    ),
  ]);
};

// --------------------------------------------------
// STEP 1: HOMEPAGE SVGA + IMAGES
// --------------------------------------------------

export const preloadHomepageAssets = async () => {
  const criticalAssets = getCriticalAssets();

  // Homepage images and SVGA download together.
  await preloadAssetGroup(
    criticalAssets,
    'high'
  );

  // Check homepage SVGA parsing.
  const homepageSvga = criticalAssets.filter(isSvga);

  const failedSvga = homepageSvga.filter(
    (src) => !svgaCache.has(src)
  );

  if (failedSvga.length) {
    throw new Error(
      `Homepage SVGA failed: ${failedSvga.join(', ')}`
    );
  }

  return true;
};

// --------------------------------------------------
// STEP 2: ABOUT PAGE ASSETS (FAST BACKGROUND)
// --------------------------------------------------

export const preloadAboutAssets = async () => {
  await preloadAssetGroup(getAboutAssets(), 'high');
  return true;
};

// --------------------------------------------------
// STEP 3: REMAINING WEBSITE ASSETS (IMAGES + SVGA)
// --------------------------------------------------

export const preloadRemainingAssets = () => {
  if (backgroundPromise) {
    return backgroundPromise;
  }

  const loadedSet = new Set([
    ...getCriticalAssets(),
    ...getAboutAssets(),
  ]);

  const remainingAssets = getAllWebsiteAssets().filter(
    (src) => !loadedSet.has(src)
  );



  backgroundPromise = preloadAssetGroup(
    remainingAssets,
    'low'
  )
    .then(() => {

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
// ACCESS CACHED SVGA
// --------------------------------------------------

export const getCachedSvga = (src) => {
  return svgaCache.get(src) || null;
};
