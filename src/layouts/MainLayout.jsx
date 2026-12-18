
import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';
import PageLoader from '../components/common/PageLoader';

function MainLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    window.scrollTo(0, 0);
    setIsLoading(true);

    const waitForImages = async () => {
      const root = mainRef.current;

      if (!root) return;

      const images = Array.from(root.querySelectorAll('img')).filter(
        (img) => img.loading !== 'lazy' && img.getAttribute('src')
      );

      await Promise.all(
        images.map((img) => {
          if (img.complete) {
            return typeof img.decode === 'function'
              ? img.decode().catch(() => undefined)
              : Promise.resolve();
          }

          return new Promise((resolve) => {
            const handleDone = () => {
              img.removeEventListener('load', handleDone);
              img.removeEventListener('error', handleDone);
              resolve();
            };

            img.addEventListener('load', handleDone, { once: true });
            img.addEventListener('error', handleDone, { once: true });
          });
        })
      );
    };

    const loadPage = async () => {
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }

        await new Promise((resolve) =>
          requestAnimationFrame(resolve)
        );

        await waitForImages();

        if (!cancelled) {
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Page loading error:', error);

        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadPage();

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <PageLoader isVisible={isLoading} />
      <Navbar />

      <main ref={mainRef} className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
