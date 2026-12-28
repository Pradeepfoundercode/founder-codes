
import { useEffect, useState } from 'react';

import {
  BrowserRouter,
} from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/common/ScrollToTop';

import {
  preloadHomepageAssets,
  preloadRemainingAssets,
} from './utils/imagePreloader';
import { StructuredData } from './components/seo/SEO';
import { queryClient } from './lib/queryClient';
import {
  fetchAndPreloadProjects,
  PORTFOLIO_QUERY_KEY,
} from './hooks/usePortfolioProjects';
import { fetchAndPreloadGalleryPhotos } from './hooks/useGalleryPhotos';
import {
  fetchAndPreloadMentors,
  MENTORS_QUERY_KEY,
} from './hooks/useMentors';

// --------------------------------------------------
// INITIAL LOADING CACHE
// --------------------------------------------------

let initialLoadPromise = null;

const initializeHomepage = () => {
  if (!initialLoadPromise) {
    initialLoadPromise = preloadHomepageAssets();
  }

  return initialLoadPromise;
};

// --------------------------------------------------
// APP CONTENT
// --------------------------------------------------

function AppContent() {
  const [homeReady, setHomeReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const initializeWebsite = async () => {
      try {
        // Prefetch portfolio & gallery API data + images in the background while homepage assets initialize.
        void queryClient
          .prefetchQuery({
            queryKey: PORTFOLIO_QUERY_KEY,
            queryFn: fetchAndPreloadProjects,
          })
          .catch(() => {});
        void queryClient
          .prefetchQuery({
            queryKey: ['gallery-photos', 'All Photos'],
            queryFn: () => fetchAndPreloadGalleryPhotos('All Photos'),
          })
          .catch(() => {});
        void queryClient
          .prefetchQuery({
            queryKey: MENTORS_QUERY_KEY,
            queryFn: fetchAndPreloadMentors,
          })
          .catch(() => {});

        // STEP 1: Homepage SVGA + images.
        await initializeHomepage();

        if (!mounted) return;

        // STEP 2: Show homepage immediately.
        setHomeReady(true);

        // STEP 3: Remaining website assets
        // download in the background.
        void preloadRemainingAssets();

      } catch (error) {
        console.error(
          'Homepage initialization error:',
          error
        );

        if (!mounted) return;

        // Avoid keeping the website white forever
        // if a required asset fails.
        setHomeReady(true);

        void preloadRemainingAssets();
      }
    };

    void initializeWebsite();

    return () => {
      mounted = false;
    };
  }, []);

  // Initial white screen only.
  if (!homeReady) {
    return (
      <div className="min-h-screen w-full bg-white" />
    );
  }

  return (
    <>
     <StructuredData />
      <ScrollToTop />
      <AppRoutes />
    </>
  );
}

// --------------------------------------------------
// MAIN APP
// --------------------------------------------------

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
