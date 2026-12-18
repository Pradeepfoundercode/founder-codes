import { AnimatePresence, motion } from 'framer-motion';
import logo from '../../assets/logo.png';

function PageLoader({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm"
          role="status"
          aria-live="polite"
          aria-label="Loading page"
        >
          <div className="relative flex items-center justify-center">
            <span
              className="h-40 w-40 rounded-full border-[3px] border-slate-200"
              aria-hidden="true"
            />
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
              className="absolute h-40 w-40 rounded-full border-[3px] border-transparent border-t-blue-600"
              aria-hidden="true"
            />
            <img
              src={logo}
              alt="Founder Code"
              className="absolute h-auto max-h-24 w-24 object-contain"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PageLoader;