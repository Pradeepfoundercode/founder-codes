import { useState } from "react";
import { motion } from "framer-motion";
import Breadcrumb from "../components/common/Breadcrumb";
import CtaBanner from "../components/common/CtaBanner";
import SEO from "../components/seo/SEO";
import { SEO_DATA } from "../constants/seoData";
import {
  SEO_PAGE_SERVICES,
  SEO_PAGE_SIGNALS,
  SEO_PAGE_BENEFITS,
  SEO_PAGE_CASES,
  SEO_PAGE_PARTNERS
} from "../constants/seoServicesData";
import toolsImage from "../assets/marketing/tools.png";
import experienceImage from "../assets/marketing/experience.jpg";
import plansImage from "../assets/marketing/plans.jpg";

const silkyEase = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.15, ease: silkyEase } },
};

const reveal = {
  variants: fadeUp,
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: false, amount: 0.2 },
};

const card =
  "rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md hover:shadow-blue-100";
const button =
  "inline-block rounded-md bg-[#ef4a2b] px-6 py-3 text-sm font-semibold text-white hover:bg-[#d93d20]";

function SeoServices() {
  const [openSignal, setOpenSignal] = useState(0);

  return (
    <div className="overflow-x-clip bg-page-bg">
      <SEO
        title="Digital Marketing & SEO Services | Founder Code"
        description="Grow your organic traffic, search rankings, and qualified leads with Founder Code's data-driven SEO and digital marketing services."
        path="/marketing"
      />
      <Breadcrumb
        current="SEO Services"
        parent={{ label: 'Services', to: '/services' }}
        className="pt-3.5 pb-1"
      />

      {/* Hero (no banner image) */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-teal-50/70 pt-5 pb-10 sm:pt-6 sm:pb-12 lg:pt-7">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-[40px] leading-tight font-semibold tracking-tight text-slate-900">SEO Services</h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            A professional SEO company, we offer custom SEO plans, helping SMEs and enterprises get discovered on
            search engines. Our SEO services drive quality traffic and get leads that maximize the conversion rate.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            As a Google Premier Partner, our SEO experts keep businesses ahead of the curve with the latest SEO trends
            and algorithm updates. Our custom SEO services encompass SEO audits, on-page and off-page SEO, local and
            technical SEO, ecommerce SEO, and voice SEO to meet your business requirements.
          </p>
        </motion.div>
      </section>

      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {SEO_PAGE_SERVICES.map(([title, text, image]) => (
            <motion.article key={title} {...reveal} className={`${card} flex gap-4 p-6`}>
              <img src={image} alt="" className="h-14 w-14 shrink-0 object-contain" />
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section
        shaded
        title="SEO Competence And Expertise"
        intro="Finding an SEO company that turns your website into an ROI machine is challenging. That is why our competence in using different SEO tools and our deep domain expertise make us an ideal SEO partner."
      >
        <motion.div {...reveal} className="rounded-xl bg-white p-4 shadow-sm">
          <p className="mb-3 font-semibold text-slate-900">Tools We Use</p>
          <img
            src={toolsImage}
            alt="PageSpeed Insights, Google Analytics, Search Console, Keyword Planner, Trends, Semrush, GTmetrix, Yoast, Similarweb, Moz and more"
            className="w-full"
            loading="lazy"
          />
        </motion.div>
      </Section>

      <Section
        title="Page Experience Signals"
        intro="Our SEO professionals help in analyzing different page experience signals - HTTPS, core web vitals, intrusive interstitial guidelines, and mobile-friendliness - to improve real-world user experience."
      >
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            {SEO_PAGE_SIGNALS.map(([title, text], index) => {
              const isOpen = openSignal === index;
              return (
                <div key={title} className="rounded-lg border border-slate-200 px-4 py-4">
                  <button
                    type="button"
                    onClick={() => setOpenSignal(index)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between text-left font-semibold text-slate-900"
                  >
                    {title}
                    <span className="text-xl text-[#ef4a2b]">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>}
                </div>
              );
            })}
          </div>
          <img src={experienceImage} alt="Analyst reviewing performance charts" className="h-full max-h-80 w-full rounded-xl object-cover" loading="lazy" />
        </div>
      </Section>

      <Section
        shaded
        title="SEO Services Benefits"
        intro="Businesses invest in SEO marketing services for a variety of reasons. Here is why businesses from different industries swear by our result-driven SEO services."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SEO_PAGE_BENEFITS.map(([title, text, image]) => (
            <motion.article key={title} {...reveal} className={`${card} p-5 text-center`}>
              <img src={image} alt="" className="mx-auto h-14 w-14 object-contain" />
              <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section>
        <motion.div {...reveal} className="grid overflow-hidden rounded-xl bg-slate-100 lg:grid-cols-2">
          <img src={plansImage} alt="Team discussing an SEO plan" className="h-full w-full object-cover" loading="lazy" />
          <div className="p-7">
            <h2 className="text-3xl font-bold text-slate-900">Custom SEO Plans</h2>
            <p className="mt-4 text-slate-600">
              How much would SEO cost? The answer depends on the SEO management services you choose. Check our SEO
              packages to find the one that aligns with your budget. You can request a custom SEO plan too.
            </p>
            {/* Apna SEO plans / contact route yahan lagayein */}
            <a href="/contact-us" className={`${button} mt-5`}>Discover SEO Plans</a>
          </div>
        </motion.div>
      </Section>

 
  <section className="py-5">
  <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
    <motion.div
      {...reveal}
      className="flex flex-col items-center gap-6 bg-[#f4f4f4] px-6 py-8 lg:flex-row lg:justify-between lg:px-10"
    >
      <h2 className="shrink-0 font-serif text-[28px] font-bold text-black">
        Our Digital Partners
      </h2>

      <div className="flex w-full flex-wrap justify-center gap-3 lg:flex-1 lg:flex-nowrap lg:justify-end">
        {SEO_PAGE_PARTNERS.map((partner) => (
          <div
            key={partner.id}
            className="flex h-[68px] w-[130px] shrink-0 items-center justify-center rounded-md bg-white p-2 lg:max-w-[145px] lg:flex-1"
          >
            <img
              src={partner.image}
              alt={partner.name}
              className="h-full w-full rounded-md object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </motion.div>
  </div>
</section>

      <Section
        title="Case Studies"
        intro="Discover our growing portfolio of digital products and technology solutions that accelerate business transformation for global enterprises and SMBs from different verticals."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {SEO_PAGE_CASES.map(([type, title, text, image]) => (
            <motion.article key={title} {...reveal} className={`${card} overflow-hidden`}>
              <img src={image} alt="" className="h-40 w-full object-cover object-top" loading="lazy" />
              <div className="p-5">
                <p className="text-xs text-slate-500 underline">{type}</p>
                <h3 className="mt-3 font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <motion.div {...reveal}>
        <CtaBanner eyebrow="READY TO BUILD?" title="Want to start a project?" ctaLabel="Get Estimation" />
      </motion.div>
    </div>
  );
}

function Section({ title, intro, shaded, children }) {
  return (
    <section className={`py-10 lg:py-12 ${shaded ? "bg-slate-50" : ""}`}>
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {title && (
          <motion.div {...reveal} className="mx-auto mb-8 max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h2>
            {intro && <p className="mt-4 text-slate-600">{intro}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}

export default SeoServices;