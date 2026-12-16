import { Link, useParams } from 'react-router-dom';
import DevelopmentProcess from '../components/common/DevelopmentProcess';
import Icon from '../components/common/Icon';
import { TECHNOLOGY_PAGES } from '../constants/technologyPagesData';

function TechnologyDetail({ slug: propSlug }) {
  const { slug: paramSlug } = useParams();
  const data =
    TECHNOLOGY_PAGES[propSlug || paramSlug] || TECHNOLOGY_PAGES['php-developer'];

  const { hero, breadcrumb, servicesHeading, services, applicationsHeading, applications, whyChooseHeading, whyChoose, cta } =
    data;

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50/70 to-white pt-3 pb-12 lg:pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs shadow-2xs"
          >
            <Link
              to="/"
              className="font-medium text-slate-500 transition hover:text-blue-600"
            >
              Home
            </Link>
            <span className="text-slate-400" aria-hidden="true">
              ›
            </span>
            <Link
              to="/services"
              className="font-medium text-slate-500 transition hover:text-blue-600"
            >
              Services
            </Link>
            <span className="text-slate-400" aria-hidden="true">
              ›
            </span>
            <span className="font-semibold text-heading">{breadcrumb}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl lg:text-[42px] lg:leading-tight">
                {hero.titleLine1}
                <span className="mt-0.5 block text-accent-green">
                  {hero.titleHighlight}
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-brand-muted sm:text-[15px]">
                {hero.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:text-sm"
                >
                  {hero.primaryCta}
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-heading transition hover:border-blue-400 hover:text-blue-600 sm:text-sm"
                >
                  {hero.secondaryCta}
                </Link>
              </div>
            </div>

            {/* Right Technology Logo */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <img
                src={hero.logo}
                alt={hero.logoAlt}
                className="max-h-44 w-auto object-contain sm:max-h-52"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: WHAT WE OFFER */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              WHAT WE OFFER
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              {servicesHeading}
            </h2>
          </div>

          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-slate-50/60 p-5 shadow-2xs transition hover:border-emerald-200 hover:bg-white hover:shadow-sm"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-green text-white">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-heading">
                    {srv.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                    {srv.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: APPLICATIONS */}
      <section className="bg-slate-50/70 py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              APPLICATIONS
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              {applicationsHeading}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((app) => (
              <article
                key={app.id}
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${app.iconBg}`}
                >
                  <Icon name="layers" className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-heading sm:text-base">
                  {app.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                  {app.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: WHY FOUNDERCODE */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              WHY FOUNDERCODE
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              {whyChooseHeading}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((item) => (
              <article
                key={item.id}
                className="flex flex-col items-center rounded-xl border border-slate-100 bg-white p-6 text-center shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconBg}`}
                >
                  <Icon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-heading">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: OUR DEVELOPMENT PROCESS */}
      <DevelopmentProcess />

      {/* Section 5: Bottom Gradient CTA Banner */}
      <section className="bg-white pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 p-7 text-white shadow-lg sm:p-10 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                <Icon name="sparkles" className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold sm:text-2xl">{cta.title}</h2>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-blue-50 sm:text-sm">
                  {cta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
              <Link
                to="/portfolio"
                className="inline-flex items-center rounded-full border border-white/60 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                {cta.secondaryCta}
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50"
              >
                {cta.primaryCta}
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default TechnologyDetail;
