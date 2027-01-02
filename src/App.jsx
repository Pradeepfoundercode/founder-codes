
import { useEffect, useState } from 'react';

import {
  BrowserRouter,
} from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/common/ScrollToTop';
import SvgaPlayer from './components/common/SvgaPlayer';
import founderCodeLoaderSvga from './assets/founder-code-loader.svga';

import {
  preloadAboutAssets,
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
import {
  fetchAndPreloadLegalExperts,
  LEGAL_EXPERTS_QUERY_KEY,
} from './hooks/useLegalExperts';
import {
  fetchAndPreloadTeams,
  TEAMS_QUERY_KEY,
} from './hooks/useTeams';
import {
  fetchAndPreloadTestimonials,
  TESTIMONIALS_QUERY_KEY,
} from './hooks/useTestimonials';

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

    const runBackgroundPreload = async () => {
      // Stage 2: Fast preload About page assets right after Home opens.
      await preloadAboutAssets().catch(() => {});

      // Stage 3: Prefetch Gallery + remaining APIs in the background.
      await Promise.allSettled([
        queryClient.prefetchQuery({
          queryKey: ['gallery-photos', 'All Photos'],
          queryFn: () => fetchAndPreloadGalleryPhotos('All Photos'),
        }),
        queryClient.prefetchQuery({
          queryKey: MENTORS_QUERY_KEY,
          queryFn: fetchAndPreloadMentors,
        }),
        queryClient.prefetchQuery({
          queryKey: LEGAL_EXPERTS_QUERY_KEY,
          queryFn: fetchAndPreloadLegalExperts,
        }),
      ]);

      // Stage 4: Preload remaining pages' images and SVGAs in the background.
      await preloadRemainingAssets();
    };

    const initializeWebsite = async () => {
      try {
        // Stage 1: Wait only for Home page SVGAs, images, and Home APIs.
        await Promise.allSettled([
          initializeHomepage(),
          queryClient.prefetchQuery({
            queryKey: PORTFOLIO_QUERY_KEY,
            queryFn: fetchAndPreloadProjects,
          }),
          queryClient.prefetchQuery({
            queryKey: TEAMS_QUERY_KEY,
            queryFn: fetchAndPreloadTeams,
          }),
          queryClient.prefetchQuery({
            queryKey: TESTIMONIALS_QUERY_KEY,
            queryFn: fetchAndPreloadTestimonials,
          }),
        ]);

        if (!mounted) return;

        setHomeReady(true);
        void runBackgroundPreload();
      } catch (error) {
        console.error(
          'Homepage initialization error:',
          error
        );

        if (!mounted) return;

        setHomeReady(true);
        void runBackgroundPreload();
      }
    };

    void initializeWebsite();

    return () => {
      mounted = false;
    };
  }, []);

  // Initial loader screen while homepage assets initialize.
  if (!homeReady) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-white">
        <SvgaPlayer
          src={founderCodeLoaderSvga}
          className="h-72 w-72 sm:h-80 sm:w-80"  
        />
      </div>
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
