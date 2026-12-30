import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import WhatsAppContact from '../footer/WhatsAppContact';

const silkyEase = [0.16, 1, 0.3, 1];

function AskAiWidget() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const hasAutoOpenedRef = useRef(false);

  useEffect(() => {
    if (pathname !== '/' || hasAutoOpenedRef.current || hasOpened) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      hasAutoOpenedRef.current = true;
      setHasOpened(true);
      setIsOpen(true);
    }, 10000);

    return () => window.clearTimeout(timer);
  }, [pathname, hasOpened]);

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) setHasOpened(true);
      return next;
    });
  };

  return (
    <>
      {hasOpened ? (
        <div
          className={`fixed right-5 bottom-5 z-[60] ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        >
          <motion.section
            id="founder-code-ai-assistant"
            role="dialog"
            aria-label="Founder Code Assistant"
            aria-hidden={!isOpen}
            
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={
              isOpen
                ? {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    visibility: 'visible',
                  }
                : {
                    opacity: 0,
                    y: 20,
                    scale: 0.94,
                    transitionEnd: { visibility: 'hidden' },
                  }
            }
            transition={{ duration: 0.45, ease: silkyEase }}
            style={{
              transformOrigin: 'bottom right',
              width: 'min(400px, calc(100vw - 2.5rem))',
              height: 'min(680px, calc(100dvh - 2.5rem))',
            }}
            className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-4 py-3">
              <div className="min-w-0 pr-2">
                <h2 className="truncate text-sm font-bold text-slate-900">
                  Founder Code Assistant
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Ask me about our services
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI assistant"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-slate-900"
              >
                <svg
                  className="h-4.5 w-4.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            
{/* AI Assistant Iframe */}
<div className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-white">
  {!isLoaded && (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white">
      <span
        className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600"
        aria-label="Loading assistant"
      />
    </div>
  )}

  <iframe
    src="https://aiassistance.foundercodes.in/"
    title="Founder Code AI assistant chat"
    scrolling="no"
    onLoad={() => setIsLoaded(true)}
    referrerPolicy="strict-origin-when-cross-origin"
    className="relative block h-full min-h-0 w-full flex-1 border-0"
    allow="clipboard-write; microphone"
  />
</div>

          </motion.section>
        </div>
      ) : null}

      <WhatsAppContact />

      {/* Floating Ask AI Button */}
      <motion.button
        type="button"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.2, ease: silkyEase }}
        onClick={handleToggle}
        aria-label="Ask AI"
        aria-expanded={isOpen}
        className="fixed right-3.5 bottom-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full bg-btn-bg px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-blue-700 sm:right-5 sm:bottom-12 sm:px-5 sm:py-3"
      >
        <svg
          className="h-4.5 w-4.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z"
          />
        </svg>
        Ask AI
      </motion.button>
    </>
  );
}

export default AskAiWidget;
