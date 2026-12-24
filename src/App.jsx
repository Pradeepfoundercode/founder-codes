
import { useEffect, useState } from 'react';

import {
  BrowserRouter,
  useLocation,
} from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/common/ScrollToTop';

import {
  // Images
  getCriticalImages,
  getAllPageImages,
  preloadImage,
  preloadInBackground,

  // SVGA
  getCriticalSvga,
  getAllPageSvga,
  preloadSvga,
  preloadSvgaInBackground,
} from './utils/imagePreloader';


function AppContent() {
  const location = useLocation();

  const [readyPath, setReadyPath] = useState(null);

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    if (!isHomePage) return;

    let mounted = true;

    const initializePreloader = async () => {
      try {
        // 1. Get homepage critical SVGA.
        const criticalSvga = getCriticalSvga();

        // 2. Preload homepage SVGA first.
        await Promise.all(
          criticalSvga.map((src) => preloadSvga(src))
        );

        if (!mounted) return;

        // 3. Get homepage critical images.
        const criticalImages = getCriticalImages();

        // 4. Preload homepage images.
        await Promise.allSettled(
          criticalImages.map((src) =>
            preloadImage(src, 'high')
          )
        );

        if (!mounted) return;

        // 5. Homepage is ready.
        setReadyPath('/');

        // 6. Collect all website images.
        const allImages = getAllPageImages();

        const criticalImageSet = new Set(criticalImages);

        const remainingImages = allImages.filter(
          (src) => !criticalImageSet.has(src)
        );

        // 7. Collect all website SVGA.
        const allSvga = getAllPageSvga();

        const criticalSvgaSet = new Set(criticalSvga);

        const remainingSvga = allSvga.filter(
          (src) => !criticalSvgaSet.has(src)
        );

        // 8. Preload remaining SVGA in background.
        preloadSvgaInBackground(remainingSvga);

        // 9. Preload remaining images in background.
        preloadInBackground(remainingImages);

      } catch (error) {
        console.error('Homepage preload error:', error);

        // Prevent permanent loading screen.
        if (mounted) {
          setReadyPath('/');
        }
      }
    };

    void initializePreloader();

    return () => {
      mounted = false;
    };

  }, [isHomePage]);


  // Show plain white screen until homepage assets are ready.
  if (isHomePage && readyPath !== '/') {
    return <div className="min-h-screen w-full bg-white" />;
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
