
import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';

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

function App() {
  useEffect(() => {
    let mounted = true;

    const initializePreloader = async () => {
      // ------------------------------------------
      // 1. Get homepage critical images
      // ------------------------------------------

      const criticalImages = getCriticalImages();

      // ------------------------------------------
      // 2. Get homepage critical SVGA
      // ------------------------------------------

      const criticalSvga = getCriticalSvga();

      // ------------------------------------------
      // 3. Preload critical assets first
      // ------------------------------------------

      await Promise.allSettled([
        ...criticalImages.map((src) =>
          preloadImage(src, 'high')
        ),

        ...criticalSvga.map((src) =>
          preloadSvga(src)
        ),
      ]);

      if (!mounted) return;

      // ------------------------------------------
      // 4. Collect all website images
      // ------------------------------------------

      const allImages = getAllPageImages();

      const criticalImageSet = new Set(criticalImages);

      const remainingImages = allImages.filter(
        (src) => !criticalImageSet.has(src)
      );

      // ------------------------------------------
      // 5. Collect all website SVGA animations
      // ------------------------------------------

      const allSvga = getAllPageSvga();

      const criticalSvgaSet = new Set(criticalSvga);

      const remainingSvga = allSvga.filter(
        (src) => !criticalSvgaSet.has(src)
      );

      // ------------------------------------------
      // 6. Start background image preloading
      // ------------------------------------------

      preloadInBackground(remainingImages);

      // ------------------------------------------
      // 7. Start background SVGA preloading
      // ------------------------------------------

      preloadSvgaInBackground(remainingSvga);
    };

    void initializePreloader();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
