import { Link } from 'react-router-dom';

function Breadcrumb({ current, className = 'pt-3.5' }) {
  return (
    <div className={`bg-slate-50/60 pb-0 ${className}`}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-[15px] py-[7px] text-[15px] shadow-2xs"
        >
          <Link to="/" className="font-medium text-slate-500 hover:text-blue-600">
            Home
          </Link>
          <span className="text-slate-400" aria-hidden="true">
            ›
          </span>
          <span className="font-semibold text-black">{current}</span>
        </nav>
      </div>
    </div>
  );
}

export default Breadcrumb;
