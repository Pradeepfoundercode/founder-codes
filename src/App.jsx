
import { useEffect, useState } from 'react';

import {
  BrowserRouter,
  useLocation,
} from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/common/ScrollToTop';

import {
  preloadAllSvga,
  preloadHomepageImages,
  preloadRemainingImages,
} from './utils/imagePreloader';

let initialLoadPromise = null;

const preloadInitialWebsite = () => {
  if (!initialLoadPromise) {
    initialLoadPromise = (async () => {
      // STEP 1: Every local SVGA downloads and parses.
      await preloadAllSvga();

      // STEP 2: Homepage images download and decode.
      await preloadHomepageImages();

      return true;
    })();
  }

  return initialLoadPromise;
};

function AppContent() {
  const location = useLocation();

  const pathname = location.pathname;

  const [initialReady, setInitialReady] = useState(false);

  const [allImagesReady, setAllImagesReady] = useState(false);

  useEffect(() => {
    let active = true;

    const initializeWebsite = async () => {
      try {
        // First SVGA, then homepage images.
        await preloadInitialWebsite();

        if (!active) return;

        // Homepage can now become visible.
        setInitialReady(true);

        // STEP 3: All remaining website images.
        // These downloads are already running before
        // the user navigates to another page.
        const backgroundReady = await preloadRemainingImages();

        if (!active) return;

        setAllImagesReady(backgroundReady);

      } catch (error) {
        console.error('Website initialization failed:', error);

        // Keep the initial screen white on failure.
      }
    };

    void initializeWebsite();

    return () => {
      active = false;
    };
  }, []);

  // Homepage can appear after all SVGA and
  // homepage images are ready.
  const canShowHome =
    pathname === '/' && initialReady;

  // Other pages wait until all remaining images
  // have been preloaded.
  const canShowOtherPages =
    pathname !== '/' && allImagesReady;

  if (!canShowHome && !canShowOtherPages) {
    return (
      <div className="min-h-screen w-full bg-white" />
    );
  }

  return (
    <>
      <ScrollToTop />
      <AppRoutes />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
