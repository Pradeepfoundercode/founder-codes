import CtaBanner from '../components/common/CtaBanner';
import Icon from '../components/common/Icon';
import ImagePlaceholder from '../components/common/ImagePlaceholder';
import SectionHeader from '../components/common/SectionHeader';
import TechMarquee from '../components/common/TechMarquee';
import {
  GALLERY_IMAGES,
  HERO_DATA,
  INDUSTRIES_DATA,
  LEADERSHIP_TEAM,
  PROCESS_STEPS,
  RECENT_PROJECTS,
  SERVICES_DATA,
  STATS_DATA,
  TECH_STACK,
  TESTIMONIALS_DATA,
  WHY_CHOOSE_DATA,
} from '../constants/homeData';

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/30 to-white pt-3 pb-10 lg:pt-4 lg:pb-12"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-black shadow-2xs">
                <span className="text-amber-400" aria-hidden="true">
                  ★
                </span>
                <span>{HERO_DATA.badge}</span>
              </div>

              <h1 className="mt-4 text-4xl leading-[1.14] font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[50px]">
                {HERO_DATA.titleLine1}
                <br />
                {HERO_DATA.titleLine2}
                <br />
                <span className="text-brand-accent">
                  {HERO_DATA.titleHighlight}
                </span>
              </h1>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-black sm:text-[17px]">
                {HERO_DATA.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <span>{HERO_DATA.primaryCta}</span>
                  <Icon name="arrowRight" className="h-4 w-4" />
                </a>

                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-black shadow-2xs transition hover:border-slate-300 hover:bg-slate-50"
                >
                  {HERO_DATA.secondaryCta}
                </a>
              </div>

              <div className="mt-7">
                <p className="text-xs font-medium text-black">
                  {HERO_DATA.trustedLabel}
                </p>
                <div className="mt-2 flex items-center">
                  <div className="flex -space-x-2">
                    {HERO_DATA.clientAvatars.map((avatar, index) => (
                      <img
                        key={index}
                        src={avatar}
                        alt={`Client ${index + 1}`}
                        className="h-8 w-8 rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </div>
                  <span className="ml-1.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-blue-600 text-xs font-bold text-white">
                    +
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <img
                src={HERO_DATA.heroImage}
                alt="Founder Code web and mobile product showcase"
                className="w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section aria-label="Company metrics" className="bg-white py-4">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS_DATA.map((stat) => (
              <div
                key={stat.id}
                className="flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white px-5 py-4 shadow-xs transition hover:shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon name={stat.icon} className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xl font-extrabold tracking-tight text-slate-900">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-black">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="WHAT WE DO"
            title="Our Services"
            subtitle="End-to-end digital solutions to accelerate your business growth."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {SERVICES_DATA.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-md"
              >
                <div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${service.accentBg}`}
                  >
                    <img
                      src={service.iconImg}
                      alt={service.title}
                      className="h-6 w-6 object-contain"
                    />
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-black">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 flex justify-end">
                  <a
                    href="#contact"
                    aria-label={`Learn more about ${service.title}`}
                    className="text-blue-600 transition-transform group-hover:translate-x-0.5"
                  >
                    <Icon name="arrowRight" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects Section */}
      <section id="portfolio" className="bg-slate-50/70 py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader eyebrow="OUR WORK" title="Recent Projects" />
            <a
              href="#portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
            >
              <span>View All Projects</span>
              <Icon name="arrowRight" className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {RECENT_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-xl border border-slate-100 bg-white shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-black">
                    {project.tech}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <TechMarquee items={TECH_STACK} />

      {/* Development Process & Why Choose Us */}
      <section id="about" className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="OUR PROCESS"
                title="Our Development Process"
              />

              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex flex-col items-center rounded-xl border border-slate-100 bg-slate-50/50 p-4 text-center transition hover:border-blue-100 hover:bg-white hover:shadow-xs"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-blue-100 bg-white text-blue-600 shadow-2xs">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </div>
                    <span className="mt-3 text-xs font-extrabold text-slate-900">
                      {item.step}
                    </span>
                    <h3 className="mt-0.5 text-sm font-bold text-black">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-snug text-black">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="WHY CHOOSE US"
                title={
                  <>
                    Why Clients Choose
                    <br />
                    Founder Code
                  </>
                }
              />

              <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                <ul className="space-y-3.5 sm:col-span-7">
                  {WHY_CHOOSE_DATA.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <Icon name="check" className="h-3 w-3" />
                      </span>
                      <span className="text-sm font-medium text-black sm:text-[15px]">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="sm:col-span-5">
                  <img
                    src={WHY_CHOOSE_DATA.illustration}
                    alt="Founder Code collaborative engineering team illustration"
                    className="w-full rounded-xl object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="bg-slate-50/60 py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-extrabold tracking-wide text-slate-900 uppercase sm:text-xl">
            Industries We Serve
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8">
            {INDUSTRIES_DATA.map((industry) => (
              <div
                key={industry.id}
                className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-white px-3 py-5 text-center shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-sm"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${industry.bg} ${industry.text}`}
                >
                  <Icon name={industry.icon} className="h-6 w-6" />
                </div>
                <span className="mt-2.5 text-sm font-semibold text-black">
                  {industry.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="TESTIMONIALS"
            title="What Our Clients Say"
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS_DATA.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-2xs transition hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <ImagePlaceholder
                      src={item.avatar}
                      alt={item.name}
                      label=""
                      className="h-12 w-12 shrink-0 rounded-full"
                      imgClassName="h-12 w-12 rounded-full object-cover"
                    />
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-slate-900">
                        {item.name}
                      </h3>
                      <p className="truncate text-xs text-black">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div
                    className="mt-3 flex items-center gap-0.5 text-sm text-amber-400"
                    aria-label="5 out of 5 stars"
                  >
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>

                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-black">
                    {item.quote}
                  </p>
                </div>

                <a
                  href="#testimonials"
                  className="mt-3 inline-block text-xs font-semibold text-blue-600 hover:underline"
                >
                  Read More
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Life at Founder Code & Leadership */}
      <section id="life" className="bg-slate-50/70 pt-12 pb-4 lg:pt-14 lg:pb-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Life at FounderCode */}
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-[11px] font-bold tracking-wider text-blue-600 uppercase">
                LIFE AT FOUNDERCODE
              </span>
              <h2 className="mt-3 text-xl font-bold text-heading sm:text-2xl">
                We build products and create amazing memories
              </h2>

              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {/* Left tall photo */}
                <div className="col-span-1 row-span-2 overflow-hidden rounded-xl">
                  <img
                    src={GALLERY_IMAGES[0].src}
                    alt={GALLERY_IMAGES[0].label}
                    className="h-full min-h-[210px] w-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Middle column: 2 stacked photos */}
                <div className="col-span-1 flex flex-col gap-2.5">
                  <div className="h-28 overflow-hidden rounded-xl">
                    <img
                      src={GALLERY_IMAGES[1].src}
                      alt={GALLERY_IMAGES[1].label}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="h-28 overflow-hidden rounded-xl">
                    <img
                      src={GALLERY_IMAGES[3].src}
                      alt={GALLERY_IMAGES[3].label}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Right column: 2 stacked photos + View More Photos card */}
                <div className="col-span-1 flex flex-col gap-2.5">
                  <div className="h-20 overflow-hidden rounded-xl">
                    <img
                      src={GALLERY_IMAGES[2].src}
                      alt={GALLERY_IMAGES[2].label}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="h-20 overflow-hidden rounded-xl">
                    <img
                      src={GALLERY_IMAGES[4].src}
                      alt={GALLERY_IMAGES[4].label}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <a
                    href="#gallery"
                    className="flex h-14 items-center justify-center gap-1.5 rounded-xl bg-blue-50 px-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                  >
                    <span>View More Photos</span>
                    <Icon name="arrowRight" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Meet the Leadership */}
            <div id="leadership" className="lg:col-span-7">
              <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-[11px] font-bold tracking-wider text-blue-600 uppercase">
                MEET THE LEADERSHIP
              </span>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {LEADERSHIP_TEAM.map((member) => (
                  <article
                    key={member.id}
                    className="flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-xs transition hover:shadow-md"
                  >
                    <ImagePlaceholder
                      src={member.avatar}
                      alt={member.name}
                      label="Photo"
                      className="h-24 w-24 rounded-full"
                      imgClassName="h-24 w-24 rounded-full object-cover"
                    />
                    <h3 className="mt-4 text-sm font-bold text-heading">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-brand-muted">
                      {member.role}
                    </p>

                    <div className="mt-4 flex items-center gap-3 text-black">
                      <a
                        href={member.linkedin}
                        aria-label={`${member.name} LinkedIn`}
                        className="transition hover:text-blue-600"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        >
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect width="4" height="12" x="2" y="9" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                      </a>
                      <a
                        href={member.email}
                        aria-label={`Email ${member.name}`}
                        className="transition hover:text-blue-600"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        >
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reusable Bottom CTA Banner */}
      <CtaBanner />
    </>
  );
}

export default Home;
