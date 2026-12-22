
import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/common/ScrollToTop';

import {
  getCriticalImages,
  getAllPageImages,
  preloadImage,
  preloadInBackground,
} from './utils/imagePreloader';

function App() {
  useEffect(() => {
    let mounted = true;

    const initializePreloader = async () => {
      // Get homepage important images.
      const criticalImages = getCriticalImages();

      // Preload critical images first.
      await Promise.allSettled(
        criticalImages.map((src) =>
          preloadImage(src, 'high')
        )
      );

      if (!mounted) return;

      // Get all local website images.
      const allImages = getAllPageImages();

      // Remove already loaded critical images.
      const criticalSet = new Set(criticalImages);

      const remainingImages = allImages.filter(
        (src) => !criticalSet.has(src)
      );

      // Preload remaining images in background.
      preloadInBackground(remainingImages);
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
