
import { motion } from "framer-motion";
import Breadcrumb from "../components/common/Breadcrumb";
import CtaBanner from "../components/common/CtaBanner";
import Icon from "../components/common/Icon";
import SEO from "../components/seo/SEO";
import {
  EXPERIENCE_DESIGN_SERVICES,
  EXPERIENCE_DOMAINS,
  EXPERIENCE_TECHNOLOGIES,
} from "../constants/experienceDesignData";
import { SEO_DATA } from "../constants/seoData";
import uiuxCenterIcon from "../assets/uiux_de_center_icon.png";

// Same animation system as Home / Portfolio
const silkyEase = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: silkyEase,
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -22,
    y: 28,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: silkyEase,
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 22,
    y: 28,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: silkyEase,
    },
  },
};

const staggerContainer = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const smoothCard = {
  hidden: {
    opacity: 0,
    x: -18,
    y: 28,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: silkyEase,
    },
  },
};

// Re-trigger animation whenever section enters viewport
const viewportConfig = {
  once: false,
  amount: 0.12,
};

// Main Component
function ExperienceDesign() {
  return (
    <div className="overflow-x-clip bg-page-bg">
      <SEO {...SEO_DATA.experienceDesign} />

      {/* Breadcrumb */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <Breadcrumb
          current="Experience Design"
          parent={{ label: 'Services', to: '/services' }}
          className="pt-3.5 pb-1"
        />
      </motion.div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-5 pb-10 sm:pt-6 sm:pb-12 lg:pt-7 lg:pb-13">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
        >
          <h1 className="text-[40px] leading-tight font-semibold tracking-tight text-slate-900">
            Experience Design
          </h1>

          <p className="mx-auto mt-5 max-w-4xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Adopt a structured approach to creating intuitive, human-centered
            designs with us. We are an experience design company that unleashes
            the power of ingenuity and creates interactive experiences that
            enhance engagement.
          </p>
        </motion.div>
      </section>

      {/* Experience Design Services */}
      <Section intro="Digital-first brands deliver immersive, compelling user experiences that lift ROI. Our user experience design services include UX research, UX design, front-end development, visualization, integration support, and more. Partner with us to get a UX strategy optimized for digital touchpoints across customer journeys.">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid gap-5 md:grid-cols-2"
        >
          {EXPERIENCE_DESIGN_SERVICES.map(
            ([title, description, icon]) => (
              <motion.article
                key={title}
                variants={smoothCard}
                whileHover={{
                  y: -4,
                  transition: {
                    duration: 0.3,
                    ease: silkyEase,
                  },
                }}
                className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md hover:shadow-blue-100"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-rose-50 text-[#fa4b21]">
                  <Icon name={icon} className="h-7 w-7" />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    {title}
                  </h2>

                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                    {description}
                  </p>
                </div>
              </motion.article>
            ),
          )}
        </motion.div>
      </Section>

      {/* Technology Competency */}
      <section className="bg-slate-50 py-10 lg:py-12">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">

          <Header
            title="Technology Competency"
            intro="Our user experience designers have design thinking capabilities that help us match an enterprise's UI and UX development needs. We use cutting-edge technologies and agile design methodologies to perform empathy mapping and craft agile stunning customer experiences or CX."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mx-auto mt-8 grid max-w-[880px] gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {EXPERIENCE_TECHNOLOGIES.map(([tech, image]) => (
              <motion.div
                key={tech}
                variants={smoothCard}
                whileHover={{
                  y: -3,
                  transition: {
                    duration: 0.3,
                    ease: silkyEase,
                  },
                }}
                className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md hover:shadow-blue-100"
              >
                <img
                  src={image}
                  alt=""
                  aria-hidden="true"
                  className="h-7 w-7 shrink-0 object-contain"
                />

                {tech}
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Domain Expertise */}
      <Section
        title="Domain Expertise"
        intro="We help companies meet their UI and UX development challenges and address user pain points. Our experts understand the techniques and tools required for intuitive user engagement."
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="relative grid gap-3 md:grid-cols-2"
        >
          {EXPERIENCE_DOMAINS.map(
            ([title, description, icon, color], index) => (
              <motion.article
                key={title}
                variants={smoothCard}
                whileHover={{
                  y: -4,
                  transition: {
                    duration: 0.3,
                    ease: silkyEase,
                  },
                }}
                className={`flex items-center gap-4 rounded-lg p-5 text-white ${
                  index % 2
                    ? "md:flex-row-reverse md:text-right"
                    : ""
                } ${color}`}
              >
                <Icon name={icon} className="h-9 w-9 shrink-0" />

                <div>
                  <h2 className="font-semibold">{title}</h2>

                  <p className="mt-1 text-sm leading-relaxed text-white/90">
                    {description}
                  </p>
                </div>
              </motion.article>
            ),
          )}

          <motion.img
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            src={uiuxCenterIcon}
            alt="UI and UX design"
            className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden w-40 -translate-x-1/2 -translate-y-1/2 drop-shadow-lg md:block lg:w-48"
          />
        </motion.div>
      </Section>

      {/* CTA */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        <CtaBanner
          eyebrow="READY TO DESIGN?"
          title="Let’s create exceptional digital experiences."
          ctaLabel="Get a Free Estimate"
        />
      </motion.div>

    </div>
  );
}

// Section Header
function Header({ title, intro }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="mx-auto max-w-4xl text-center"
    >
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">
        {title}
      </h2>

      <p className="mt-4 text-slate-600">{intro}</p>
    </motion.div>
  );
}

// Reusable Section
function Section({ title, intro, children }) {
  return (
    <section className="py-10 lg:py-12">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {title || intro ? (
          <Header title={title} intro={intro} />
        ) : null}

        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export default ExperienceDesign;
