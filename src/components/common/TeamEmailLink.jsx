import { useEffect, useState } from 'react';

/**
 * Renders a team email link that opens native Gmail/mail compose (`mailto:`)
 * on small/mobile devices and Gmail web compose on desktop.
 */
function TeamEmailLink({ email, name, className = '' }) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const handleChange = (e) => setIsMobile(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const rawEmail = (email || '').replace(/^mailto:/i, '');
  const href = isMobile
    ? `mailto:${rawEmail}`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(rawEmail)}`;

  return (
    <a
      href={href}
      target={isMobile ? undefined : '_blank'}
      rel={isMobile ? undefined : 'noopener noreferrer'}
      aria-label={`Email ${name}`}
      className={className}
    >
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    </a>
  );
}

export default TeamEmailLink;
