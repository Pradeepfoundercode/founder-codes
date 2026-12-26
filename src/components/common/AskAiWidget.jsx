import { useState } from 'react';
import { motion } from 'framer-motion';
import WhatsAppContact from '../footer/WhatsAppContact';

const silkyEase = [0.16, 1, 0.3, 1];

function AskAiWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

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
        <motion.div
          role="dialog"
          aria-label="Founder Code Assistant"
          aria-hidden={!isOpen}
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={
            isOpen
              ? {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  visibility: 'visible',
                  pointerEvents: 'auto',
                }
              : {
                  opacity: 0,
                  y: 14,
                  scale: 0.96,
                  pointerEvents: 'none',
                  transitionEnd: { visibility: 'hidden' },
                }
          }
          transition={{ duration: 0.28, ease: silkyEase }}
          className="fixed inset-x-3 bottom-17 z-50 flex h-[460px] max-h-[calc(100dvh-5.25rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:inset-x-auto sm:top-5 sm:right-5 sm:bottom-20 sm:h-auto sm:max-h-none sm:w-[390px] sm:max-w-[calc(100vw-2.5rem)]"
        >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-100 px-4 py-2.5 sm:px-5 sm:py-4">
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
                aria-label="Close assistant"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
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
            <div className="relative min-h-0 flex-1 overflow-hidden bg-white">
              {!isLoaded ? (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-white">
                  <span
                    className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600"
                    aria-label="Loading assistant"
                  />
                </div>
              ) : null}
              <iframe
                src="https://aiassistance.foundercodes.in/"
                title="Founder Code AI Assistant"
                scrolling="no"
                onLoad={() => setIsLoaded(true)}
                className="absolute top-0 left-0 h-[142.857%] w-[142.857%] origin-top-left scale-[0.7] border-0 sm:inset-0 sm:h-full sm:w-full sm:scale-100"
                allow="microphone; clipboard-write"
              />
            </div>
          </motion.div>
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
