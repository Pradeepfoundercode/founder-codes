import { Link } from 'react-router-dom';
import Icon from '../components/common/Icon';
import SEO from '../components/seo/SEO';

function NotFound() {
  return (
    <div className="flex min-h-[70vh] w-full items-center justify-center bg-page-bg px-4 py-16 sm:px-6 lg:px-8">
      <SEO
        title="Page Not Found | Founder Code"
        description="The page you are looking for does not exist or has been moved."
        robots="noindex, nofollow"
      />

      <div className="mx-auto max-w-lg text-center">
        <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-5xl">
          Page Not Found
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-text-gray sm:text-base">
          Sorry, the page you are looking for doesn&apos;t exist or may have
          been moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-btn-bg px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Back to Home
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-600"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
