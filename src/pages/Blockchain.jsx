
import { useState } from "react";
import { motion } from "framer-motion";
import Breadcrumb from "../components/common/Breadcrumb";
import CtaBanner from "../components/common/CtaBanner";
import Icon from "../components/common/Icon";
import SEO from "../components/seo/SEO";
import { SEO_DATA } from "../constants/seoData";
import {
  BLOCKCHAIN_APPROACH,
  BLOCKCHAIN_EXPERTISE,
  BLOCKCHAIN_INDUSTRIES,
  BLOCKCHAIN_SERVICES,
  BLOCKCHAIN_TECH_GROUPS,
  BLOCKCHAIN_WHY_US_FAQS,
} from "../constants/blockchainData";
import blockchainWhyUsImage from "../assets/blockchainImage.webp";

// Same animation settings as Home page
const silkyEase = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.15,
      delay,
      ease: silkyEase,
    },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 1.15,
      delay,
      ease: silkyEase,
    },
  }),
};

const fadeRight = {
  hidden: { opacity: 0, x: 55 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 1.3,
      delay,
      ease: silkyEase,
    },
  }),
};

const staggerContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

const smoothCard = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: silkyEase,
    },
  },
};

const viewportConfig = {
  once: false,
  amount: 0.2,
};

function Blockchain() {
  const [openWhyUsFaq, setOpenWhyUsFaq] = useState(0);

  return (
    <div className="overflow-x-clip bg-page-bg">
      <SEO {...SEO_DATA.blockchain} />
      <Breadcrumb
        current="Blockchain"
        parent={{ label: 'Services', to: '/services' }}
        className="pt-3.5 pb-1"
      />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/70 pt-5 pb-10 sm:pt-6 sm:pb-12 lg:pt-7 lg:pb-13">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.14}
          className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
        >
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.04}
            className="text-[40px] leading-tight font-semibold tracking-tight text-slate-900"
          >
            Blockchain Development
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.22}
            className="mx-auto mt-5 max-w-4xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            As a blockchain development company, we create digital journeys for
            enterprises looking to unlock the flexibility of Web3 assets and
            capitalize on the scalability and security of blockchain.
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.34}
            className="mx-auto mt-4 max-w-5xl text-sm leading-relaxed text-slate-600 sm:text-base"
          >
            From blockchain and Web3 consulting to delivering blockchain
            development solutions, we have expertise in working with
            decentralized technologies. We use Hyperledger, Multichain,
            Ethereum, TRON, Hedera Hashgraph, etc., to help businesses build
            future-ready blockchains and secure decentralized ecosystems.
          </motion.p>
        </motion.div>
      </section>

      {/* Blockchain Services */}
      <section className="py-8 lg:py-10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid gap-5 md:grid-cols-2"
          >
            {BLOCKCHAIN_SERVICES.map(([title, description, image]) => (
              <InfoCard
                key={title}
                title={title}
                description={description}
                image={image}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blockchain Expertise */}
      <section className="bg-slate-50 py-10 lg:py-12">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <Header
            eyebrow="Blockchain Expertise"
            title="Blockchain Development Expertise"
            intro="Unlock enterprise value of a blockchain-powered network with us. We are a blockchain development company with expertise in building digital assets that help businesses reinvent their value chains on decentralized technology."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {BLOCKCHAIN_EXPERTISE.map(
              ([title, description, image, color]) => (
                <motion.article
                  key={title}
                  variants={smoothCard}
                  whileHover={{
                    y: -4,
                    transition: {
                      duration: 0.35,
                      ease: silkyEase,
                    },
                  }}
                  className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md hover:shadow-blue-100"
                >
                  <div
                    style={{ backgroundColor: color }}
                    className="mx-auto flex h-15 w-15 items-center justify-center rounded-lg"
                  >
                    <img
                      src={image}
                      alt=""
                      aria-hidden="true"
                      className="h-8 w-8 object-contain"
                    />
                  </div>

                  <h3 className="mt-4 font-bold text-slate-900">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {description}
                  </p>
                </motion.article>
              )
            )}
          </motion.div>
        </div>
      </section>

      {/* Blockchain Industries */}
      <Section
        title="Blockchain Solutions For Industries"
        intro="Our Blockchain solutions revolutionize industries with secure, transparent and efficient operations. From supply chain management to financial services, from healthcare to real estate, and manufacturing, we empower businesses with trustless systems, reduced costs, and enhanced customer experiences, driving innovation and growth."
      >
        <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="overflow-hidden rounded-xl border border-slate-200"
          >
            {BLOCKCHAIN_INDUSTRIES.map(([name], index) => (
              <motion.div
                key={name}
                variants={smoothCard}
                className={`border-b border-slate-100 px-5 py-3.5 text-sm font-medium ${
                  index === 0
                    ? "border-l-4 border-l-[#ef4a2b] bg-slate-50 text-[#ef4a2b]"
                    : "text-slate-700"
                }`}
              >
                {name}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="rounded-xl bg-slate-50 p-7"
          >
            <p className="text-[13px] leading-[1.65] text-slate-600">
              {BLOCKCHAIN_INDUSTRIES[0][1]}
            </p>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mt-6 grid gap-3 text-[13px] text-slate-700 sm:grid-cols-2"
            >
              {[
                "Patient Data Management",
                "Clinical Trails",
                "Drug Supply Management",
                "Medical Credentials Tracking",
                "Medical Process Management",
                "Staff Credential Verification",
              ].map((item) => (
                <motion.li
                  key={item}
                  variants={smoothCard}
                  className="flex items-center gap-2"
                >
                  <span
                    className="text-base text-slate-900"
                    aria-hidden="true"
                  >
                    →
                  </span>
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </Section>

      {/* Technology Stack */}
      <section className="bg-slate-50 py-10 lg:py-12">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <Header
            eyebrow="Technology"
            title="Blockchain technology stacks"
            intro="We select a practical technology stack that supports your product’s performance, interoperability, and future scale."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {BLOCKCHAIN_TECH_GROUPS.map(([title, items, color]) => (
              <motion.article
                key={title}
                variants={smoothCard}
                whileHover={{
                  y: -4,
                  transition: {
                    duration: 0.35,
                    ease: silkyEase,
                  },
                }}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <h3
                  className={`${color} px-4 py-3 text-center font-bold text-white`}
                >
                  {title}
                </h3>

                <ul>
                  {items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-slate-100 px-4 py-3 text-sm text-slate-700 last:border-b-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Process */}
      <Section
        title="Blockchain Solution Building Approach"
        intro="Our blockchain implementation journey comes with the steps of identifying the goals, choosing the right blockchain platform, preparing designs for the software, and building and deploying the application."
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {BLOCKCHAIN_APPROACH.map(([title, description, image, color]) => (
            <motion.article
              key={title}
              variants={smoothCard}
              whileHover={{
                y: -5,
                transition: {
                  duration: 0.35,
                  ease: silkyEase,
                },
              }}
              className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:border-blue-200 hover:shadow-md hover:shadow-blue-100"
            >
              <div
                style={{ backgroundColor: color }}
                className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-white"
              >
                <img
                  src={image}
                  alt=""
                  aria-hidden="true"
                  className="h-8 w-8 object-contain"
                />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </Section>

      {/* Why Us */}
      <section className="bg-[#f5f5f5] py-10 lg:py-12">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <Header
            title="Why Us?"
            intro="Empower your business with our cutting-edge blockchain technology solutions tailored to your needs. Harness the power of decentralized technology for enhanced security, transparency, and efficiency."
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-8 grid overflow-hidden bg-white p-4 shadow-sm lg:grid-cols-[420px_1fr] lg:p-4"
          >
            <img
              src={blockchainWhyUsImage}
              alt="Blockchain network technology"
              className="mx-auto h-56 w-full max-w-[360px] rounded-xl object-cover lg:h-[350px] lg:w-[360px]"
              loading="lazy"
            />

            <div className="px-1 pt-5 lg:px-8 lg:pt-3">
              {BLOCKCHAIN_WHY_US_FAQS.map(([title, answer], index) => {
                const isOpen = openWhyUsFaq === index;
                return <div key={title} className="border-b border-slate-200 py-4 last:border-b-0"><button type="button" onClick={() => setOpenWhyUsFaq(index)} aria-expanded={isOpen} className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-semibold text-slate-900"><span>{title}</span><span className="text-xl font-medium text-[#ef4a2b]">{isOpen ? '−' : '+'}</span></button>{isOpen ? <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">{answer}</p> : null}</div>;
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        <CtaBanner
          eyebrow="READY TO BUILD?"
          title="Let’s create your next blockchain product."
          ctaLabel="Get a Free Estimate"
        />
      </motion.div>
    </div>
  );
}

// Reusable Section Header
function Header({ eyebrow, title, intro }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="mx-auto max-w-4xl text-center"
    >
      {eyebrow ? (
        <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
          {eyebrow}
        </p>
      ) : null}

      <h2
        className={`${eyebrow ? "mt-2" : ""} text-3xl font-bold tracking-tight text-slate-900`}
      >
        {title}
      </h2>

      <p className="mt-4 text-slate-600">{intro}</p>
    </motion.div>
  );
}

// Reusable Section
function Section({ eyebrow, title, intro, children }) {
  return (
    <section className="py-10 lg:py-12">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <Header eyebrow={eyebrow} title={title} intro={intro} />

        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

// Service Info Card
function InfoCard({ title, description, image }) {
  return (
    <motion.article
      variants={smoothCard}
      whileHover={{
        y: -5,
        transition: {
          duration: 0.35,
          ease: silkyEase,
        },
      }}
      className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md hover:shadow-blue-100"
    >
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="h-14 w-14 shrink-0 object-contain"
      />

      <div>
        <h3 className="text-lg font-semibold text-slate-900">
          {title}
        </h3>

        <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
          {description}
        </p>
      </div>
    </motion.article>
  );
}

export default Blockchain;
