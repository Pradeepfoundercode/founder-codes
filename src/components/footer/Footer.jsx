import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import fcLogo from '../../assets/fcLogo.png';
import { FOOTER_SECTIONS } from '../../constants/navigation';
import { SERVICE_OFFERING_ROUTES } from '../../constants/serviceCityData';
import { getVisitorCount } from '../../services/visitorApi';

const silkyEase = [0.16, 1, 0.3, 1];
const viewportConfig = { once: false, amount: 0.1 };

const footerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const footerColumn = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: silkyEase },
  },
};

export const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/founder-codes/posts/',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/foundercodeofficial?igsh=NjM1bTB4Z2w2M2N4',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/people/Founder-Code/100092416011310/',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/foundercodetech',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@FounderCode/shorts',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" />
      </svg>
    ),
  },
];

const formatReviewCount = (count) => {
  if (count >= 1000) {
    const formatted = (count / 1000).toFixed(1).replace(/\.0$/, '');
    return `${formatted}K+`;
  }
  return count.toLocaleString('en-IN');
};

function VisitorCounterCard() {
  const cardRef = useRef(null);
  const totalRef = useRef(null);
  const ratingRef = useRef(null);
  const reviewCountRef = useRef(null);
  const isInView = useInView(cardRef, { once: false, amount: 0.3 });
  const [total, setTotal] = useState(500000);
  const [rating, setRating] = useState({ average: 0, count: 0 });

  useEffect(() => {
    getVisitorCount()
      .then((data) => {
        if (data?.total) setTotal(data.total);
        if (data?.average_rating) {
          setRating({
            average: data.average_rating,
            count: data?.rating_user_count || 0,
          });
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!isInView) return undefined;

    const ease = [0.22, 1, 0.36, 1];
    const controls = [];

    if (totalRef.current) {
      totalRef.current.textContent = '0+';
      controls.push(
        animate(0, total, {
          duration: 2.5,
          ease,
          onUpdate: (latest) => {
            if (totalRef.current) {
              totalRef.current.textContent = `${Math.round(latest).toLocaleString('en-IN')}+`;
            }
          },
        }),
      );
    }

    if (rating.average > 0 && ratingRef.current) {
      const targetAvg = Number(rating.average);
      ratingRef.current.textContent = '0.0';
      controls.push(
        animate(0, targetAvg, {
          duration: 2.5,
          ease,
          onUpdate: (latest) => {
            if (ratingRef.current) {
              ratingRef.current.textContent = latest.toFixed(1);
            }
          },
        }),
      );
    }

    if (rating.count > 0 && reviewCountRef.current) {
      reviewCountRef.current.textContent = '0';
      controls.push(
        animate(0, rating.count, {
          duration: 2.5,
          ease,
          onUpdate: (latest) => {
            if (reviewCountRef.current) {
              reviewCountRef.current.textContent = formatReviewCount(
                Math.round(latest),
              );
            }
          },
        }),
      );
    }

    return () => controls.forEach((c) => c.stop());
  }, [isInView, total, rating.average, rating.count]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportConfig}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.45, ease: silkyEase }}
      className="mt-4 inline-flex max-w-full items-center gap-4 rounded-xl border border-blue-100/80 bg-[#f4f7fe] px-4 py-2.5 shadow-2xs transition-shadow duration-300 hover:border-blue-200 hover:shadow-md hover:shadow-blue-100/60"
    >
      <div className="text-center">
        <p
          ref={totalRef}
          className="text-base font-bold tracking-tight text-heading tabular-nums"
        >
          {total.toLocaleString('en-IN')}+
        </p>
        <p className="whitespace-nowrap text-[11px] font-medium text-text-gray">
          Website Visitors
        </p>
      </div>

      {rating.average > 0 && (
        <>
          <div className="h-8 w-px shrink-0 bg-blue-200/80" aria-hidden="true" />

          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <span
                ref={ratingRef}
                className="text-base font-bold tracking-tight text-heading tabular-nums"
              >
                {Number(rating.average).toFixed(1)}
              </span>
              <svg
                className="h-4 w-4 fill-amber-400 text-amber-400"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <p className="whitespace-nowrap text-[11px] font-medium text-text-gray">
              <span ref={reviewCountRef}>
                {formatReviewCount(rating.count)}
              </span>{' '}
              {rating.count === 1 ? 'Client Review' : 'Client Reviews'}
            </p>
          </div>
        </>
      )}
    </motion.div>
  );
}

function Footer() {
  const { brand, serviceOfferings, technologies, corporateInfo, contact } =
    FOOTER_SECTIONS;
  const [showAllServices, setShowAllServices] = useState(false);
  const [showAllTechnologies, setShowAllTechnologies] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    if (!showAllServices && !showAllTechnologies) return undefined;
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < lastScrollYRef.current - 30) {
        setShowAllServices(false);
        setShowAllTechnologies(false);
      }
      lastScrollYRef.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showAllServices, showAllTechnologies]);

  const visibleServices = showAllServices
    ? serviceOfferings
    : serviceOfferings.slice(0, 4);
  const visibleTechnologies = showAllTechnologies
    ? technologies
    : technologies.slice(0, 5);

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={viewportConfig}
      transition={{ duration: 0.5, ease: silkyEase }}
      className="overflow-x-clip bg-white pt-6 pb-4"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={footerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5 xl:gap-8"
        >
          <motion.div variants={footerColumn}>
            <img
              src={fcLogo}
              alt={`${brand.name} ${brand.tagline}`}
              className="h-12 w-auto object-contain sm:h-10"
            />
            <p className="mt-4 text-sm leading-relaxed text-gray-700">
              {brand.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5 lg:gap-1.5 xl:gap-2.5">
              {SOCIAL_LINKS.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    item.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  aria-label={item.name}
                  whileTap={{ scale: 0.94 }}
                  transition={{ duration: 0.22, ease: silkyEase }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-btn-bg bg-white text-slate-900 transition-colors duration-300 hover:bg-btn-bg hover:text-white lg:h-7.5 lg:w-7.5 xl:h-9 xl:w-9"
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
            <VisitorCounterCard />
          </motion.div>

          <motion.div variants={footerColumn}>
            <h3 className="text-[15px] font-bold text-slate-900">
              Service Offerings
            </h3>
            <ul className="mt-3 space-y-2">
              {visibleServices.map((item) => {
                const target = SERVICE_OFFERING_ROUTES[item];
                return (
                  <li key={item}>
                    {target ? (
                      <Link
                        to={target}
                        className="inline-block text-sm text-gray-700 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
                      >
                        {item}
                      </Link>
                    ) : (
                      <a
                        href="#services"
                        className="inline-block text-sm text-gray-700 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
                      >
                        {item}
                      </a>
                    )}
                  </li>
                );
              })}
              {!showAllServices && serviceOfferings.length > 4 && (
                <li>
                  <button
                    type="button"
                    onClick={() => setShowAllServices(true)}
                    className="cursor-pointer text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
                  >
                    More
                  </button>
                </li>
              )}
            </ul>
          </motion.div>

          <motion.div variants={footerColumn}>
            <h3 className="text-[15px] font-bold text-slate-900">Technology</h3>
            <ul className="mt-3 space-y-2">
              {visibleTechnologies.map((tech) => {
                const techRoutes = {
                  'PHP Developer': '/technology/php-developer',
                  'Laravel Developer': '/technology/laravel-developer',
                  'Node.js Developer': '/technology/nodejs-developer',
                  'React Developer': '/technology/react-developer',
                  'Python Developer': '/technology/python-developer',
                  'Flutter Developer': '/technology/flutter-developer',
                  'Business Development': '/technology/business-development',
                  '.NET Developer': '/technology/dotnet-developer',
                  'Android Developer': '/technology/android-developer',
                };
                const target = techRoutes[tech];
                return (
                  <li key={tech}>
                    {target ? (
                      <Link
                        to={target}
                        className="inline-block text-sm text-gray-700 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
                      >
                        {tech}
                      </Link>
                    ) : (
                      <a
                        href="#tech-stack"
                        className="inline-block text-sm text-gray-700 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
                      >
                        {tech}
                      </a>
                    )}
                  </li>
                );
              })}
              {!showAllTechnologies && technologies.length > 5 && (
                <li>
                  <button
                    type="button"
                    onClick={() => setShowAllTechnologies(true)}
                    className="cursor-pointer text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
                  >
                    More
                  </button>
                </li>
              )}
            </ul>
          </motion.div>

          <motion.div variants={footerColumn}>
            <h3 className="text-[15px] font-bold text-slate-900">
              Corporate Info
            </h3>
            <ul className="mt-3 space-y-2">
              {corporateInfo.map((item) => (
                <li key={item.label}>
                  {!item.href ? (
                    <span className="inline-block cursor-default text-sm text-gray-700 transition-all duration-200 hover:translate-x-1 hover:text-blue-600">
                      {item.label}
                    </span>
                  ) : item.href.startsWith('/') ? (
                    <Link
                      to={item.href}
                      className="inline-block text-sm text-gray-700 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="inline-block text-sm text-gray-700 transition-all duration-200 hover:translate-x-1 hover:text-blue-600"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={footerColumn}>
            <h3 className="text-[15px] font-bold text-slate-900">Contact Us</h3>
            <ul className="mt-3 space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                  />
                </svg>
                <span className="leading-relaxed">{contact.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 shrink-0 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                  />
                </svg>
                <a
                  href={`tel:${contact.phone}`}
                  className="transition-colors hover:text-blue-600"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 shrink-0 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                  />
                </svg>
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-blue-600"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.65, delay: 0.25, ease: silkyEase }}
          className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm text-[#9CA3AF] sm:flex-row"
        >
          <p>© {new Date().getFullYear()} Founder Code. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-gray-600">
              Privacy Policy
            </Link>
            <a href="#terms" className="hover:text-gray-600">
              Terms &amp; Conditions
            </a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}

export default Footer;
