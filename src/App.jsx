
import { useEffect, useState } from 'react';

import {
  BrowserRouter,
  useLocation,
} from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/common/ScrollToTop';

import {
  getCriticalAssets,
  getAllPageAssets,
  preloadCriticalAssets,
  preloadRemainingAssets,
} from './utils/imagePreloader';


function AppContent() {
  const location = useLocation();

  const [homeReady, setHomeReady] = useState(false);

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    if (!isHomePage) return;

    let mounted = true;

    const initializePreloader = async () => {
      try {
        // 1. Collect all homepage images and SVGAs.
        const criticalAssets = getCriticalAssets();

        // 2. Download homepage assets in parallel.
        await preloadCriticalAssets(criticalAssets);

        if (!mounted) return;

        // 3. Homepage is ready.
        setHomeReady(true);

        // 4. Collect all website assets.
        const allAssets = getAllPageAssets();

        // 5. Remove already downloaded homepage assets.
        const criticalSet = new Set(criticalAssets);

        const remainingAssets = allAssets.filter(
          (src) => !criticalSet.has(src)
        );

        // 6. Download remaining assets in background.
        preloadRemainingAssets(remainingAssets);

      } catch (error) {
        console.error('Homepage preload error:', error);

        // Never keep the user on a white screen permanently.
        if (mounted) {
          setHomeReady(true);
        }
      }
    };

    void initializePreloader();

    return () => {
      mounted = false;
    };

  }, [isHomePage]);

  // White screen until homepage assets are ready.
  if (isHomePage && !homeReady) {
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
