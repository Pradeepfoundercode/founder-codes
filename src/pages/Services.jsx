import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import correctMarkIcon from '../assets/correctMarkIcon.png';
import Breadcrumb from '../components/common/Breadcrumb';
import CtaBanner from '../components/common/CtaBanner';
import DevelopmentProcess from '../components/common/DevelopmentProcess';
import Icon from '../components/common/Icon';
import SectionHeader from '../components/common/SectionHeader';
import TechMarquee from '../components/common/TechMarquee';
import { TECH_STACK } from '../constants/homeData';
import {
  FEATURED_CASE_STUDIES,
  SERVICES_CTA,
  SERVICES_FAQS,
  SERVICES_GRID,
  SERVICES_HERO,
  SERVICES_WHY_CHOOSE,
} from '../constants/servicesData';

function Services() {
  const [openFaqId, setOpenFaqId] = useState(null);

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Breadcrumb */}
      <Breadcrumb current="Services" className="pt-12 lg:translate-x-2" />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-3 lg:pt-4 lg:pb-4">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pt-[22px] lg:pl-2">
              <h1 className="mb-5 text-3xl leading-tight font-semibold tracking-tight text-[#111827] md:text-4xl lg:text-[48.5px] lg:leading-[40px]">
                {SERVICES_HERO.titleLine1}
                <br />
                <span className="text-[#22C55E]">
                  {SERVICES_HERO.titleHighlight}
                </span>
              </h1>

              <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-[#6B7280] sm:text-[16.5px]">
                {SERVICES_HERO.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-7 py-[9px] text-[15.5px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <span>{SERVICES_HERO.primaryCta}</span>
                  <Icon name="arrowRight" className="h-4 w-4" />
                </a>

                <Link
                  to="/#portfolio"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-7 py-[9px] text-[15.5px] font-semibold text-black shadow-2xs transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <span>{SERVICES_HERO.secondaryCta}</span>
                  <span
                    className="flex h-4 w-4 items-center justify-center rounded-full border border-slate-400 text-[9px]"
                    aria-hidden="true"
                  >
                    ▶
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:-mt-24">
              <img
                src={SERVICES_HERO.heroImage}
                alt="Digital solutions and software development illustration"
                className="w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Services 3x2 Grid */}
      <section className="bg-slate-50/60 pt-4 pb-6 lg:pt-5 lg:pb-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="WHAT WE DO"
            title="Our Services"
            align="center"
            titleClassName="mt-1.5 text-[30px] font-bold tracking-tight text-slate-900"
          />

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_GRID.map((service) => (
              <article
                key={service.id}
                className="rounded-xl border border-slate-100 bg-white p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-md"
              >
                <div className="flex items-start gap-5">
                  <div
                    className={`-mt-1 -ml-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${service.accentBg}`}
                  >
                    <img
                      src={service.iconImg}
                      alt={service.title}
                      className="h-8 w-8 object-contain"
                      loading="lazy"
                    />
                  </div>

                  <div>
                    <h3 className="text-[19px] font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 text-[14px] font-medium text-[#6B7280]"
                        >
                          <img
                            src={correctMarkIcon}
                            alt=""
                            className="h-[17px] w-[17px] shrink-0 object-contain"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Businesses Choose FounderCode */}
      <section className="bg-[#f8fafc] pt-4 pb-6 lg:pt-5 lg:pb-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="WHY CHOOSE US"
            title="Why Businesses Choose FounderCode"
            align="center"
            titleClassName="mt-1.5 text-[30px] font-bold tracking-tight text-slate-900"
          />

          <div className="mt-[14px] grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {SERVICES_WHY_CHOOSE.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center rounded-xl border border-slate-100 bg-slate-50/40 px-1 py-4 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#e3ebfa] text-blue-600">
                  <Icon name={item.icon} className="h-[31px] w-[31px]" />
                </div>
                <h3 className="mt-4 text-[15px] font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reusable Technologies Marquee */}
      <TechMarquee items={TECH_STACK} />

      {/* Our Development Process */}
      <DevelopmentProcess sectionClassName="border-t border-slate-200/80 bg-white pt-5 pb-6 lg:pt-6 lg:pb-8" />

      {/* Featured Case Studies */}
      <section className="bg-slate-50/70 pt-6 pb-6 lg:pt-8 lg:pb-7">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="FEATURED CASE STUDIES"
            title="Featured Case Studies"
            align="center"
            titleClassName="mt-1.5 text-[30px] font-bold tracking-tight text-slate-900"
          />

          <div className="mt-9 grid grid-cols-1 gap-8 md:grid-cols-3">
            {FEATURED_CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-100 bg-white shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="h-48 w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="h-full w-full object-fill"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-bold text-slate-900">
                      {study.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#6B7280]">
                      {study.tech}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#6B7280]">
                      {study.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pt-2 pb-5">
                  <Link
                    to="/#portfolio"
                    className="inline-flex items-center gap-2 rounded-md border-2 border-blue-500 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                  >
                    <span>View Case Study</span>
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 text-center">
            <Link
              to="/#portfolio"
              className="inline-flex items-center gap-2 rounded-md border-2 border-slate-300 px-6 py-2 text-[15px] font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
            >
              <span>View All Projects</span>
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="bg-white pt-5 pb-6 lg:pt-6 lg:pb-6">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Frequently Asked Questions"
            align="center"
            titleClassName="mt-1.5 text-[30px] font-bold tracking-tight text-slate-900"
          />

          <div className="mt-9 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
            {[SERVICES_FAQS.slice(0, 3), SERVICES_FAQS.slice(3)].map(
              (columnFaqs, colIndex) => (
                <div key={colIndex} className="flex flex-col gap-4">
                  {columnFaqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-200"
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(faq.id)}
                          aria-expanded={isOpen}
                          className={`flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors ${
                            isOpen ? 'bg-slate-50/70' : 'bg-white'
                          }`}
                        >
                          <span className="text-[14px] font-semibold text-black">
                            {faq.question}
                          </span>
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-base font-bold text-blue-600">
                            {isOpen ? '−' : '+'}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: 'easeInOut' }}
                              className="overflow-hidden"
                            >
                              <div className="border-t border-slate-100 px-5 pt-2.5 pb-4 text-[14px] leading-relaxed text-[#6B7280]">
                                {faq.answer}
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Reusable Bottom CTA Banner */}
      <CtaBanner leftImage={SERVICES_CTA.leftImage} />
    </>
  );
}

export default Services;
