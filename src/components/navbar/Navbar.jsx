import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import fcLogo from '../../assets/fcLogo.png';
import { NAV_LINKS } from '../../constants/navigation';

function BrandLogo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 focus:outline-none">
      <img
        src={fcLogo}
        alt="Founder Code Technology Pvt. Ltd."
        className="h-12 w-auto object-contain"
      />
    </Link>
  );
}

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-[14px] font-medium transition-colors ${
                  isActive && !link.to.includes('#')
                    ? 'border-b-2 border-blue-600 pb-0.5 font-semibold text-blue-600'
                    : 'text-black hover:text-blue-600'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA & Mobile menu toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden rounded-md bg-blue-600 px-4 py-2 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:inline-flex"
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-md p-2 text-black hover:bg-slate-100 md:hidden"
          >
            <svg
              className="h-5 w-5"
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
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-100 bg-white px-4 pt-2 pb-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium ${
                    isActive && !link.to.includes('#')
                      ? 'bg-blue-50 font-semibold text-blue-600'
                      : 'text-black hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700"
            >
              Contact Us
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export default Navbar;
