
import { useEffect, useState } from 'react';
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
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      const criticalImages = getCriticalImages();

      // Download and decode homepage's important images first.
      await Promise.allSettled(
        criticalImages.map((src) => preloadImage(src, 'high'))
      );

      if (!mounted) return;

      // Reveal homepage after critical images are ready.
      setIsReady(true);

      // Exclude already-preloaded critical images.
      const criticalSet = new Set(criticalImages);

      const remainingImages = getAllPageImages().filter(
        (src) => !criticalSet.has(src)
      );

      // Preload other page images when browser is idle.
      preloadInBackground(remainingImages);
    };

    void initialize();

    return () => {
      mounted = false;
    };
  }, []);

  if (!isReady) {
    return <div className="min-h-screen bg-white" />;
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
