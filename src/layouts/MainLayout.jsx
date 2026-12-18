import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';
import PageLoader from '../components/common/PageLoader';

const MAX_WAIT_MS = 3500;

function MainLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsLoading(true);

    let cancelled = false;
    let observer;
    let fallbackTimer;
    let settleTimer;

    const finishLoading = () => {
      if (cancelled) return;
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(settleTimer);
      if (observer) observer.disconnect();

      settleTimer = window.setTimeout(() => {
        if (!cancelled) setIsLoading(false);
      }, 120);
    };

    const checkAssetsReady = async () => {
      try {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Ignore font API issues
      }

      if (cancelled) return;

      const waitForImages = () => {
        const root = mainRef.current;
        if (!root) return Promise.resolve();

        const imgs = Array.from(root.querySelectorAll('img')).filter(
          (img) => img.loading !== 'lazy' && img.getAttribute('src'),
        );

        if (imgs.length === 0) return Promise.resolve();

        return Promise.all(
          imgs.map((img) => {
            if (img.complete) {
              return typeof img.decode === 'function'
                ? img.decode().catch(() => undefined)
                : Promise.resolve();
            }

            return new Promise((resolve) => {
              const onDone = () => {
                img.removeEventListener('load', onDone);
                img.removeEventListener('error', onDone);
                resolve();
              };
              img.addEventListener('load', onDone, { once: true });
              img.addEventListener('error', onDone, { once: true });
            });
          }),
        );
      };

      await new Promise((resolve) => requestAnimationFrame(resolve));
      await waitForImages();
      finishLoading();
    };

    fallbackTimer = window.setTimeout(finishLoading, MAX_WAIT_MS);

    const root = mainRef.current;
    if (root && typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(() => {
        checkAssetsReady();
      });
      observer.observe(root, { childList: true, subtree: true });
    }

    checkAssetsReady();

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(settleTimer);
      if (observer) observer.disconnect();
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