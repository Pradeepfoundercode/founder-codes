import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import fcLogo from '../../assets/fcLogo.png';
import drawerLogo from '../../assets/fcLogo.png';
import { NAV_LINKS } from '../../constants/navigation';

const silkyEase = [0.16, 1, 0.3, 1];

const mobileMenuVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: {
      duration: 0.36,
      ease: silkyEase,
      when: 'beforeChildren',
      staggerChildren: 0.04,
    },
  },
  exit: {
    x: '100%',
    transition: {
      duration: 0.28,
      ease: silkyEase,
    },
  },
};

const mobileItemVariants = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: silkyEase },
  },
  exit: {
    opacity: 0,
    x: 10,
    transition: { duration: 0.16 },
  },
};

function BrandLogo() {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25, ease: silkyEase }}
    >
      <Link to="/" className="flex items-center gap-2.5 focus:outline-none">
        <img
          src={fcLogo}
          alt="Founder Code"
          className="h-auto w-[160px] object-contain"
        />
      </Link>
    </motion.div>
  );
}

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: silkyEase }}
      className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-9">
        <BrandLogo />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link, index) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.08 + index * 0.05,
                ease: silkyEase,
              }}
            >
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative pb-1 text-sm font-medium transition-colors duration-200 ${
                    isActive && !link.to.includes('#')
                      ? 'text-blue-600'
                      : 'text-heading hover:text-blue-600'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && !link.to.includes('#') && (
                      <motion.span
                        layoutId="desktopNavUnderline"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-blue-600"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.25, ease: silkyEase }}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="hidden lg:inline-flex"
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-5.5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-700"
            >
              Contact Us
            </Link>
          </motion.div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-md p-2 text-black hover:bg-slate-100 lg:hidden"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 5.5h16.5M3.75 12h16.5m-16.5 6.5h16.5"
                />
              )}
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[55] bg-slate-900/35 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />

            <motion.nav
              key="mobile-drawer"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              aria-label="Mobile navigation"
              className="fixed top-0 right-0 bottom-0 z-[60] flex w-[280px] max-w-[82vw] flex-col border-l border-slate-100 bg-white px-5 py-4 shadow-2xl lg:hidden"
            >
              <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                <img
                  src={drawerLogo}
                  alt="Founder Code"
                  className="h-9 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18 18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-1 overflow-y-auto pt-1 pb-4">
                {NAV_LINKS.map((link) => (
                  <motion.div key={link.label} variants={mobileItemVariants}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-md px-3 py-2 text-[14px] font-medium transition-colors ${
                          isActive && !link.to.includes('#')
                            ? 'bg-blue-50 font-semibold text-blue-600'
                            : 'text-[#6B7280] hover:bg-slate-50 hover:text-blue-600'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
                <motion.div variants={mobileItemVariants}>
                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="mt-3 block rounded-md bg-blue-600 px-3 py-1.5 text-center text-[14px] font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    Contact Us
                  </Link>
                </motion.div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;