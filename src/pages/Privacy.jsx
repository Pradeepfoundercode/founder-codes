import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/common/Icon';
import {
  PRIVACY_CTA,
  PRIVACY_FAQS,
  PRIVACY_HERO,
  PRIVACY_PRACTICES,
  PRIVACY_RIGHTS,
  PRIVACY_SCOPE,
  PRIVACY_STANDARDS,
} from '../constants/privacyData';

function Privacy() {
  const [openFaqId, setOpenFaqId] = useState(PRIVACY_FAQS[0].id);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 to-white pt-6 pb-12 lg:pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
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
              <span className="font-semibold text-heading">
                Custom Software Development
              </span>
            </nav>

            <div className="mt-2 text-center">
              <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl lg:text-[42px] lg:leading-tight">
                {PRIVACY_HERO.titleLine1}
                <span className="mt-0.5 block text-accent-green">
                  {PRIVACY_HERO.titleHighlight}
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-brand-muted sm:text-[15px]">
                {PRIVACY_HERO.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="mailto:info@foundercodes.com?subject=Custom%20Software%20Development%20Consultation"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:text-sm"
                >
                  {PRIVACY_HERO.primaryCta}
                  <Icon name="arrowRight" className="h-4 w-4" />
                </a>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-heading transition hover:border-blue-400 hover:text-blue-600 sm:text-sm"
                >
                  {PRIVACY_HERO.secondaryCta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Our Services (3x2 Grid) */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              OUR SERVICES
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              What We Offer in Custom Software Development
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRIVACY_PRACTICES.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon name={item.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-bold text-heading">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-brand-muted sm:text-sm">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Why Choose Us (2-Column Checklist) */}
      <section className="bg-slate-50/70 py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              WHY CHOOSE US
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              Benefits of Our Custom Software Development
            </h2>
          </div>

          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
            {PRIVACY_RIGHTS.map((right) => (
              <div
                key={right}
                className="group flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white px-5 py-4 shadow-2xs transition hover:border-emerald-200 hover:shadow-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-accent-green transition group-hover:border-accent-green group-hover:bg-accent-green group-hover:text-white">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <span className="text-xs font-medium text-heading sm:text-sm">
                  {right}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Technologies We Use (Pills Strip) */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              TECHNOLOGIES WE USE
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              Our Tech Stack
            </h2>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {PRIVACY_STANDARDS.map((std) => (
              <div
                key={std.id}
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-heading shadow-2xs"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Icon name={std.icon} className="h-3.5 w-3.5" />
                </span>
                <span>{std.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Use Cases (5-Column Cards) */}
      <section className="bg-slate-50/70 py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              USE CASES
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              Applications of Custom Software Development
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PRIVACY_SCOPE.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconClass}`}
                    >
                      <Icon name={item.icon} className="h-6 w-6" />
                    </div>
                    <span
                      className="text-sm font-medium text-slate-300"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                    {item.description}
                  </p>
                </div>
                <span className="mt-4 text-[11px] font-semibold text-slate-300">
                  {item.num}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Frequently Asked Questions */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              FAQS
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-heading sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mx-auto mt-8 max-w-3xl space-y-3">
            {PRIVACY_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-xl border transition ${
                    isOpen
                      ? 'border-blue-200 bg-blue-50/40'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span
                      className={`text-sm font-semibold transition ${
                        isOpen ? 'text-blue-600' : 'text-heading'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
                        isOpen
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-brand-muted'
                      }`}
                    >
                      <svg
                        className={`h-4 w-4 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m19.5 8.25-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 text-xs leading-relaxed text-brand-muted sm:text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Bottom Gradient CTA Banner */}
      <section className="bg-white pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 p-7 text-white shadow-lg sm:p-10 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                <Icon name="sparkles" className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold sm:text-2xl">
                  {PRIVACY_CTA.title}
                </h2>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-blue-50 sm:text-sm">
                  {PRIVACY_CTA.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
              <Link
                to="/portfolio"
                className="inline-flex items-center rounded-full border border-white/60 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                {PRIVACY_CTA.secondaryCta}
              </Link>
              <a
                href="mailto:info@foundercodes.com?subject=Privacy%20Policy%20Inquiry"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50"
              >
                {PRIVACY_CTA.primaryCta}
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Privacy;
