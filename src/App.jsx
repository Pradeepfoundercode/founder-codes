
import { useEffect, useState } from 'react';

import {
  BrowserRouter,
} from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/common/ScrollToTop';
import SvgaPlayer from './components/common/SvgaPlayer';
import founderCodeLoaderSvga from './assets/founder-code-loader.svga';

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

    const initializeWebsite = async () => {
      try {
        // Stage 1: Wait for Home page assets + Home APIs (Portfolio, Teams, Testimonials) so Home renders 100% complete.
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

        // Stage 2: Open Home page immediately and preload all remaining pages & APIs in the background.
        setHomeReady(true);
        void preloadRemainingAssets();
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
        void queryClient
          .prefetchQuery({
            queryKey: LEGAL_EXPERTS_QUERY_KEY,
            queryFn: fetchAndPreloadLegalExperts,
          })
          .catch(() => {});
      } catch (error) {
        console.error(
          'Homepage initialization error:',
          error
        );

        if (!mounted) return;

        setHomeReady(true);
        void preloadRemainingAssets();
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
