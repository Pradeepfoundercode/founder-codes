import { useState } from 'react';
import Breadcrumb from '../components/common/Breadcrumb';
import Icon from '../components/common/Icon';
import {
  CAREERS_CTA,
  CAREERS_HERO,
  CAREERS_LIFE_PHOTOS,
  CAREERS_PERKS,
  CAREERS_STATS,
  HIRING_PROCESS,
  JOB_DEPARTMENTS,
  OPEN_POSITIONS,
} from '../constants/careersData';

function Careers() {
  const [selectedDept, setSelectedDept] = useState('All Departments');

  const filteredJobs =
    selectedDept === 'All Departments'
      ? OPEN_POSITIONS
      : OPEN_POSITIONS.filter((job) => job.department === selectedDept);

  return (
    <>
      {/* Breadcrumb */}
      <Breadcrumb current="Careers" />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-10 lg:pt-4 lg:pb-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pt-3">
              <h1 className="mb-5 text-3xl leading-[1.15] font-extrabold tracking-tight text-heading md:text-4xl lg:text-[2.75rem]">
                {CAREERS_HERO.titleLine1}{' '}
                <span className="text-accent-green">
                  {CAREERS_HERO.titleHighlight1}
                </span>
                <br />
                <span className="text-accent-green">
                  {CAREERS_HERO.titleHighlight2}
                </span>
              </h1>

              <p className="max-w-lg text-[15px] leading-relaxed text-brand-muted">
                {CAREERS_HERO.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#positions"
                  className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <span>{CAREERS_HERO.primaryCta}</span>
                  <Icon name="arrowRight" className="h-4 w-4" />
                </a>

                <a
                  href="#life-at-fc"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-black shadow-2xs transition hover:border-blue-400"
                >
                  <span>{CAREERS_HERO.secondaryCta}</span>
                  <span
                    className="flex h-4 w-4 items-center justify-center rounded-full border border-slate-400 text-[9px]"
                    aria-hidden="true"
                  >
                    ▶
                  </span>
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-6 lg:-mt-4">
              <div className="overflow-hidden rounded-2xl shadow-md">
                <img
                  src={CAREERS_HERO.heroImage}
                  alt="Founder Code team collaborating"
                  className="aspect-[16/10] w-full object-fill"
                />
              </div>

              {/* Top-Right Badge: Great Place To Work */}
              <div className="absolute top-3 right-3 hidden items-center gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-md sm:flex">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-rose-500 text-xs font-extrabold text-white">
                  GPTW
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-bold text-heading">
                    Great Place
                  </p>
                  <p className="text-[11px] font-bold text-heading">To Work</p>
                </div>
              </div>

              {/* Bottom-Left Floating Badge */}
              <div className="absolute bottom-3 left-3 hidden items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2 shadow-md sm:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-accent-green">
                  <Icon name="sparkles" className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-heading">
                    Grow. Learn. Innovate.
                  </p>
                  <p className="text-[10px] text-brand-muted">
                    Shape the future with us
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 5-Column Stats Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {CAREERS_STATS.map((stat) => (
              <div
                key={stat.id}
                className="flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white px-4 py-4 shadow-xs"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${stat.circleClass}`}
                >
                  <Icon name={stat.icon} className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-lg font-extrabold text-heading">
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
      </section>

      {/* Why You'll Love Working Here */}
      <section className="bg-slate-50/50 py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-heading sm:text-3xl">
              Why You&apos;ll Love Working Here
            </h2>
            <div className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-accent-green" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {CAREERS_PERKS.map((perk) => (
              <article
                key={perk.id}
                className="flex flex-col items-center rounded-xl border border-slate-100 bg-white p-5 text-center shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${perk.iconBg}`}
                >
                  <img
                    src={perk.iconImg}
                    alt=""
                    className="h-6 w-6 object-contain"
                  />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-heading">
                  {perk.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                  {perk.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions + Sidebar (Life at FounderCode & Hiring Process) */}
      <section id="positions" className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Open Positions */}
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-bold text-heading">Open Positions</h2>
              <p className="mt-1 text-sm text-brand-muted">
                Explore opportunities and be a part of our amazing journey
              </p>

              {/* Department Filter Pills */}
              <div
                role="tablist"
                aria-label="Filter jobs by department"
                className="mt-5 flex flex-wrap items-center gap-2"
              >
                {JOB_DEPARTMENTS.map((dept) => {
                  const isActive = selectedDept === dept;
                  return (
                    <button
                      key={dept}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedDept(dept)}
                      className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'border border-slate-200 bg-white text-brand-muted hover:border-blue-400 hover:text-blue-600'
                      }`}
                    >
                      {dept}
                    </button>
                  );
                })}
              </div>

              {/* Job Listings */}
              <div className="mt-6 space-y-4">
                {filteredJobs.map((job) => (
                  <article
                    key={job.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-2xs transition hover:border-blue-200 hover:shadow-sm sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-base font-bold text-heading">
                          {job.title}
                        </h3>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-accent-green">
                          {job.type}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-brand-muted">
                        <span>{job.department}</span>
                        <span>•</span>
                        <span>{job.experience}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-black">
                        {job.description}
                      </p>
                    </div>

                    <a
                      href={`mailto:info@foundercodes.com?subject=Application for ${encodeURIComponent(job.title)}`}
                      className="inline-flex shrink-0 items-center justify-center rounded-md bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
                    >
                      Apply Now
                    </a>
                  </article>
                ))}
              </div>
            </div>

            {/* Right Sidebar: Life at FounderCode & Our Hiring Process */}
            <aside className="space-y-8 lg:col-span-4">
              {/* Life at FounderCode */}
              <div id="life-at-fc">
                <h2 className="text-xl font-bold text-heading">
                  Life at FounderCode
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                  We believe in creating an environment where you can do your
                  best work and grow.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {CAREERS_LIFE_PHOTOS.map((photo) => (
                    <div
                      key={photo.id}
                      className="h-28 overflow-hidden rounded-xl border border-slate-100"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Our Hiring Process */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-6">
                <h2 className="text-lg font-bold text-heading">
                  Our Hiring Process
                </h2>

                <div className="mt-5">
                  {HIRING_PROCESS.map((item, idx) => (
                    <div key={item.step} className="flex items-stretch gap-3">
                      <div className="flex flex-col items-center">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">
                          {item.step}
                        </span>
                        {idx < HIRING_PROCESS.length - 1 && (
                          <span className="my-1 w-px flex-1 border-l-2 border-dashed border-emerald-300" />
                        )}
                      </div>

                      <div className="flex h-8 w-8 shrink-0 items-center justify-center self-start rounded-lg bg-blue-100/80 text-blue-600">
                        <Icon name={item.icon} className="h-4 w-4" />
                      </div>

                      <div className="self-start pb-5">
                        <h3 className="text-sm font-bold text-heading">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-brand-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Bottom Gradient CTA Banner */}
      <section className="bg-white pb-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 px-6 py-7 text-white shadow-lg sm:px-10">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="hidden justify-center lg:col-span-3 lg:flex">
                <img
                  src={CAREERS_CTA.image}
                  alt="Send your resume to FounderCode"
                  className="h-28 w-auto object-contain"
                  loading="lazy"
                />
              </div>

              <div className="text-center lg:col-span-6 lg:text-left">
                <h2 className="text-xl font-extrabold sm:text-2xl">
                  {CAREERS_CTA.title}
                </h2>
                <p className="mt-1.5 text-sm text-white/90">
                  {CAREERS_CTA.subtitle}
                </p>
              </div>

              <div className="flex justify-center lg:col-span-3 lg:justify-end">
                <a
                  href="mailto:info@foundercodes.com?subject=Resume Submission"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-heading shadow-sm transition hover:bg-slate-50"
                >
                  <span>{CAREERS_CTA.ctaLabel}</span>
                  <Icon name="arrowRight" className="h-4 w-4 -rotate-90" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Careers;
