import { useState } from 'react';
import Breadcrumb from '../components/common/Breadcrumb';
import CtaBanner from '../components/common/CtaBanner';
import DevelopmentProcess from '../components/common/DevelopmentProcess';
import Icon from '../components/common/Icon';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_CTA,
  PORTFOLIO_HERO,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_STATS,
  PORTFOLIO_TESTIMONIALS,
} from '../constants/portfolioData';

function PlatformIcon({ type }) {
  if (type === 'web') {
    return <Icon name="globe" className="h-3.5 w-3.5 text-blue-600" />;
  }
  if (type === 'android') {
    return <Icon name="smartphone" className="h-3.5 w-3.5 text-blue-600" />;
  }
  return <Icon name="sparkles" className="h-3.5 w-3.5 text-blue-600" />;
}

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : activeCategory === 'Others'
        ? PORTFOLIO_PROJECTS.filter(
            (item) =>
              ![
                'AI Solutions',
                'E-Commerce',
                'Healthcare',
                'Hospitality',
                'Finance',
                'Logistics',
                'Education',
                'Dating & Matrimony',
              ].includes(item.category),
          )
        : PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Breadcrumb */}
      <Breadcrumb current="Portfolio" />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-2 lg:pt-4 lg:pb-3">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pt-3">
              <h1 className="mb-4 text-3xl leading-[1.15] font-bold tracking-tight text-heading md:text-4xl lg:text-[2.75rem]">
                {PORTFOLIO_HERO.titleLine1}
                <br />
                <span className="text-accent-green">
                  {PORTFOLIO_HERO.titleHighlight}
                </span>
              </h1>

              <p className="max-w-lg text-[15px] leading-relaxed text-brand-muted">
                {PORTFOLIO_HERO.subtitle}
              </p>

              {/* 4 Stats Row */}
              <div className="mt-7 grid grid-cols-2 gap-y-4 sm:flex sm:items-center sm:divide-x sm:divide-slate-200">
                {PORTFOLIO_STATS.map((stat, index) => (
                  <div
                    key={stat.id}
                    className={`flex items-center gap-3 ${
                      index === 0 ? 'sm:pr-5' : 'sm:px-5'
                    }`}
                  >
                    <img
                      src={stat.iconImg}
                      alt={stat.label}
                      className="h-7 w-7 shrink-0 object-contain"
                    />
                    <div>
                      <p className="text-lg leading-tight font-extrabold text-heading">
                        {stat.value}
                      </p>
                      <p className="text-xs font-medium whitespace-nowrap text-brand-muted">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 lg:-mt-14">
              <img
                src={PORTFOLIO_HERO.heroImage}
                alt="FounderCode portfolio showcase"
                className="w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs + 5-Column Project Grid */}
      <section className="bg-slate-50/50 pt-4 pb-10 lg:pt-5 lg:pb-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          {/* Horizontal Scrollable Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="no-scrollbar flex flex-nowrap items-center gap-3 overflow-x-auto pb-1"
          >
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`group inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl border px-5 py-3 text-sm font-semibold whitespace-nowrap transition ${
                    isActive
                      ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-brand-muted hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-sm'
                  }`}
                >
                  <img
                    src={cat.iconImg}
                    alt=""
                    aria-hidden="true"
                    className={`h-5 w-5 object-contain transition ${
                      isActive
                        ? 'brightness-0 invert'
                        : 'group-hover:brightness-0 group-hover:invert'
                    }`}
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* 5-Column Project Cards */}
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden rounded-xl bg-slate-50">
                    <span
                      className={`absolute top-2.5 left-2.5 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-2xs ${project.badgeColor}`}
                    >
                      {project.badge}
                    </span>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-fill"
                      loading="lazy"
                    />
                  </div>

                  <div className="pt-3.5">
                    <h2 className="text-base font-bold text-heading">
                      {project.title}
                    </h2>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-brand-muted">
                      {project.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2.5 text-[11px] font-medium text-brand-muted">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 pt-2">
                  {project.platforms.map((platform) => (
                    <span
                      key={platform}
                      title={platform}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-200 bg-white"
                    >
                      <PlatformIcon type={platform} />
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Development Process */}
      <DevelopmentProcess showHeader={false} />

      {/* What Our Clients Say */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">
            What Our Clients Say
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PORTFOLIO_TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-6 shadow-2xs transition hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                    loading="lazy"
                  />
                  <p className="text-xs leading-relaxed text-black">
                    {item.quote}{' '}
                    <a
                      href="#contact"
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      Read More
                    </a>
                  </p>
                </div>

                <div className="mt-4 pl-13">
                  <h3 className="text-xs font-bold text-heading">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-brand-muted">{item.role}</p>
                  <div
                    className="mt-1 flex items-center gap-0.5 text-xs text-amber-400"
                    aria-label="5 out of 5 stars"
                  >
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Reusable Bottom CTA Banner */}
      <CtaBanner
        eyebrow=""
        title={
          <>
            Have a <span className="text-accent-green">Project</span> in Mind?
          </>
        }
        leftImage={PORTFOLIO_CTA.leftImage}
      />
    </>
  );
}

export default Portfolio;
