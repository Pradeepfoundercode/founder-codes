import Breadcrumb from '../components/common/Breadcrumb';
import Icon from '../components/common/Icon';
import {
  EXPERTISE_NETWORK,
  EXPERTS_CTA,
  EXPERTS_HERO,
  EXPERTS_TRUST,
  INDUSTRY_MENTORS,
  LEGAL_EXPERTS,
} from '../constants/expertsData';

function Experts() {
  return (
    <>
      {/* Breadcrumb */}
      <Breadcrumb current="Experts" />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-10 lg:pt-4 lg:pb-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pt-3 lg:pl-[2px]">
              <p className="text-xs font-bold tracking-[0.14em] text-accent-green uppercase">
                {EXPERTS_HERO.eyebrow}
              </p>

              <h1 className="mt-2.5 mb-5 text-3xl leading-[1.05] font-semibold text-heading md:text-4xl lg:text-[40px]">
                {EXPERTS_HERO.titleLine1}
                <br />
                <span className="text-accent-green">
                  {EXPERTS_HERO.titleHighlight}
                </span>
                <br />
                {EXPERTS_HERO.titleLine3}
              </h1>

              <p className="max-w-lg text-[16px] leading-relaxed text-brand-muted">
                {EXPERTS_HERO.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#mentors"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-[26px] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <Icon name="users" className="h-4 w-4" />
                  <span>{EXPERTS_HERO.primaryCta}</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-[#2563EB] bg-white px-[26px] py-3 text-sm font-semibold text-[#2563EB] transition hover:bg-[#2563EB] hover:text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M8 2v4" />
                    <path d="M16 2v4" />
                    <rect width="18" height="18" x="3" y="4" rx="2" />
                    <path d="M3 10h18" />
                  </svg>
                  <span>{EXPERTS_HERO.secondaryCta}</span>
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-6 lg:-mt-7">
              <img
                src={EXPERTS_HERO.heroImage}
                alt="FounderCode leadership, advisors and legal experts"
                className="w-full rounded-2xl object-contain lg:scale-105"
              />

              {/* Floating Card 1: Innovation Driven */}
              <div className="absolute -top-2 left-[58%] hidden -translate-x-1/4 items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2 shadow-md sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-blue-600"
                    aria-hidden="true"
                  >
                    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                  </svg>
                </div>
                <span className="text-xs leading-tight font-bold text-heading">
                  Innovation
                  <br />
                  Driven
                </span>
              </div>

              {/* Floating Card 2: Expert Guidance */}
              <div className="absolute top-1/2 -left-2 hidden -translate-y-1/2 items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2 shadow-md sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-accent-green"
                    aria-hidden="true"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <span className="text-xs leading-tight font-bold text-heading">
                  Expert
                  <br />
                  Guidance
                </span>
              </div>

              {/* Floating Card 3: Trusted Partnership */}
              <div className="absolute right-4 bottom-3 hidden items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2 shadow-md sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-blue-500"
                    aria-hidden="true"
                  >
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  </svg>
                </div>
                <span className="text-xs leading-tight font-bold text-heading">
                  Trusted
                  <br />
                  Partnership
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Mentors & Advisors */}
      <section id="mentors" className="bg-slate-50/50 ">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-heading sm:text-3xl">
              Industry Mentors &amp; Advisors
            </h2>
            <div className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-accent-green" />
          </div>

          <div className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {INDUSTRY_MENTORS.map((mentor) => (
              <article
                key={mentor.id}
                className="relative flex flex-col items-center justify-between rounded-2xl border border-slate-100 bg-white px-3.5 py-4 text-center shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span
                  className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-accent-green/15 text-accent-green"
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3 w-3 text-accent-green"
                  >
                    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>

                <div className="flex flex-col items-center">
                  <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-slate-100 bg-slate-50">
                    <img
                      src={mentor.avatar}
                      alt={mentor.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-heading">
                    {mentor.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-blue-600">
                    {mentor.role}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 pt-2.5">
                  {mentor.orgs.map((orgLogo, idx) => (
                    <img
                      key={idx}
                      src={orgLogo}
                      alt="Organization logo"
                      className="h-5 w-auto object-contain"
                      loading="lazy"
                    />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Legal & Compliance Experts */}
      <section className="bg-white py-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-5 lg:px-4">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-heading sm:text-3xl">
              Legal &amp; Compliance Experts
            </h2>
            <div className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-accent-green" />
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            {LEGAL_EXPERTS.map((expert) => (
              <article
                key={expert.id}
                className="relative flex flex-col items-start gap-4 rounded-2xl border border-slate-100 bg-white px-4 py-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md sm:flex-row"
              >
                <span
                  className={`absolute top-3 left-3 z-10 flex h-8 w-8 items-center justify-center rounded-md text-white shadow-xs ${expert.badgeBg}`}
                  aria-hidden="true"
                >
                  <Icon name={expert.badgeIcon} className="h-4 w-4" />
                </span>

                <div className="mx-auto flex h-40 w-28 shrink-0 items-center justify-center sm:mx-0 sm:ml-6">
                  <img
                    src={expert.avatar}
                    alt={expert.name}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-base font-bold text-heading">
                    {expert.name}
                  </h3>
                  <p className="mt-0.5 text-[10px] font-semibold text-accent-green">
                    {expert.role}
                  </p>

                  <ul className="mt-3.5 space-y-2">
                    {expert.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-sm text-text-gray"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4 shrink-0 text-accent-green"
                          aria-hidden="true"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                          <path d="m9 11 3 3L22 4" />
                        </svg>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise Network */}
      <section className="bg-[#f8fafc]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 lg:py-4">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-heading sm:text-3xl">
              Our Expertise Network
            </h2>
            <div className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-accent-green" />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {EXPERTISE_NETWORK.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-white px-3 py-5 text-center shadow-[0_2px_8px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-sm"
              >
                <img
                  src={item.iconImg}
                  alt={item.title}
                  className="h-10 w-10 object-contain"
                  loading="lazy"
                />
                <span className="mt-3 text-xs font-semibold text-black">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Clients Trust FounderCode & 2x2 Stats */}
      <section className="bg-white py-8 lg:py-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2">
            {/* Left Trust Card */}
            <div className="relative h-full overflow-hidden rounded-2xl border border-slate-100 bg-[#f4f7fe] p-6 sm:min-h-[276px] sm:p-4">
              <h2 className="relative z-10 mb-2 text-2xl font-bold text-heading md:text-3xl">
                {EXPERTS_TRUST.title}
              </h2>

              <ul className="relative z-10 space-y-3">
                {EXPERTS_TRUST.points.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 shrink-0 text-accent-green"
                      aria-hidden="true"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                    <span className="text-sm font-medium text-text-gray">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <img
                src={EXPERTS_TRUST.illustration}
                alt="Why clients trust FounderCode"
                className="pointer-events-none mt-4 ml-auto block h-36 w-auto object-contain mix-blend-multiply sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:h-[175px]"
                loading="lazy"
              />
            </div>

            {/* Right 2x2 Stats */}
            <div className="grid h-full grid-cols-1 gap-4 rounded-2xl bg-[#f4f7fe] p-5 sm:grid-cols-2">
              {EXPERTS_TRUST.stats.map((stat) => (
                <div
                  key={stat.id}
                  className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white px-5 py-6 shadow-[0_2px_10px_rgba(15,23,42,0.05)] transition hover:shadow-md"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${stat.circleClass}`}
                  >
                    <Icon name={stat.icon} className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-heading">
                      {stat.value}
                    </p>
                    <p className="text-xs font-medium text-brand-muted">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Blue CTA Banner */}
      <section id="contact" className="bg-white pb-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_85%_120%_at_95%_100%,#e3eeff_0%,#93bbfc_22%,#3a76f4_48%,#1d63ed_75%)] px-6 py-9 text-white shadow-lg sm:px-10">
            <div
              className="pointer-events-none absolute -bottom-16 left-[43%] h-44 w-44 rounded-full bg-white/[0.03]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-12 -right-8 h-52 w-52 rounded-full bg-white/[0.03]"
              aria-hidden="true"
            />
            <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-xl font-extrabold sm:text-2xl">
                  {EXPERTS_CTA.title}
                </h2>
                <p className="mt-1.5 text-sm text-blue-100">
                  {EXPERTS_CTA.subtitle}
                </p>
              </div>

              <div className="flex justify-start lg:col-span-3 lg:justify-center">
                <a
                  href="tel:+917705015444"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50"
                >
                  <span>{EXPERTS_CTA.ctaLabel}</span>
                  <Icon name="arrowRight" className="h-4 w-4" />
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 lg:col-span-4">
                <div className="flex items-center gap-4">
                  <span
                    className="hidden h-10 w-px bg-white/25 lg:block"
                    aria-hidden="true"
                  />
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/10">
                    <span className="text-lg leading-none" aria-hidden="true">
                      ☎
                    </span>
                  </span>
                  <div>
                    <p className="text-xs text-blue-100">Call Us Now</p>
                    <a
                      href="tel:+917705015444"
                      className="text-base font-extrabold text-white hover:underline"
                    >
                      {EXPERTS_CTA.phone}
                    </a>
                  </div>
                </div>

                <img
                  src={EXPERTS_CTA.targetImage}
                  alt="Expert guidance target"
                  className="h-16 w-16 shrink-0 object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Experts;
