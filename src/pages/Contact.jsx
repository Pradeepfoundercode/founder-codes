import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema } from '../validation/contactSchema';
import {
  useContactMutation,
  useNewsletterMutation,
} from '../hooks/useContactMutation';
import Breadcrumb from '../components/common/Breadcrumb';
import Icon from '../components/common/Icon';
import contactMail from '../assets/contactMail.png';
import contactTely from '../assets/paper_plane_hd.svga';
import {
  CONTACT_HERO,
  CONTACT_SERVICES_OPTIONS,
  HELP_CHANNELS,
  OFFICE_LOCATIONS,
  OFFICE_MAP_IMAGE,
  SUPPORT_TEAM_IMAGE,
  WHY_CONTACT_POINTS,
} from '../constants/contactData';
import SEO from '../components/seo/SEO';
import { SEO_DATA } from '../constants/seoData';
import SvgaPlayer from '../components/common/SvgaPlayer';

const smoothEase = [0.22, 1, 0.36, 1];
const silkyEase = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: smoothEase },
  }),
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: smoothEase },
  },
};

const viewportConfig = { once: false, amount: 0.12 };

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '+91 ',
  company: '',
  service: '',
  message: '',
};

function Contact() {
  const [toast, setToast] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [hoursOpen, setHoursOpen] = useState(false);
  const hoursRef = useRef(null);

  useEffect(() => {
    if (!hoursOpen) return undefined;
    const handleClickOutside = (e) => {
      if (hoursRef.current && !hoursRef.current.contains(e.target)) {
        setHoursOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [hoursOpen]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const { mutateAsync: sendContactMessage, isPending } = useContactMutation();
  const { mutateAsync: subscribeToNewsletter, isPending: isSubscribing } =
    useNewsletterMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: INITIAL_FORM,
  });

  const onSubmit = async (data) => {
    try {
      const result = await sendContactMessage(data);
      if (result?.message) {
        setToast({ type: 'success', text: result.message });
      }
      reset(INITIAL_FORM);
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message;
      if (errorMessage) {
        setToast({ type: 'error', text: errorMessage });
      }
    }
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email) return;

    try {
      const result = await subscribeToNewsletter({
        email,
        source: 'contact',
      });
      if (result?.message) {
        setToast({
          type: result?.success === false ? 'error' : 'success',
          text: result.message,
        });
      }
      if (result?.success !== false) {
        setSubscribed(true);
        setNewsletterEmail('');
      }
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message;
      if (errorMessage) {
        setToast({ type: 'error', text: errorMessage });
      }
    }
  };

  return (
    <>
    <SEO {...SEO_DATA.contact} />
      <AnimatePresence>
        {toast?.text && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            role="status"
            className={`fixed top-20 right-4 z-50 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg ${
              toast.type === 'error'
                ? 'border-red-200 bg-red-50 text-red-700'
                : 'border-emerald-200 bg-emerald-50 text-emerald-800'
            }`}
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="overflow-x-clip bg-white">
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: silkyEase }}
      >
        <Breadcrumb current="Contact Us" className="pt-5 pb-1" />
      </motion.div>

      {/* Hero + Send Us a Message Form */}
      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-3 pb-12 lg:pt-4 lg:pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-6 lg:gap-8">
            {/* Left Info */}
            <div className="md:col-span-5 lg:col-span-6">
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.08}
                className="mb-4 text-3xl leading-[1.1] font-semibold text-heading md:text-4xl lg:text-[47px]"
              >
                {CONTACT_HERO.titleLine1}
                <span className="block text-accent-green">
                  {CONTACT_HERO.titleHighlight}
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.2}
                className="mb-[31px] max-w-lg text-base leading-relaxed font-medium text-gray-600"
              >
                {CONTACT_HERO.subtitle}
              </motion.p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="mt-8 grid max-w-lg grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2"
              >
                {CONTACT_HERO.quickInfo.map((info) => (
                  <motion.div
                    key={info.id}
                    variants={cardItem}
                    className="flex items-start gap-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full  text-blue-600">
                      <Icon name={info.icon} className="h-9 w-9" />
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold text-heading">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={
                            info.href.startsWith('mailto:')
                              ? `https://mail.google.com/mail/?view=cm&fs=1&to=${info.href.replace('mailto:', '')}`
                              : info.href
                          }
                          target={
                            info.href.startsWith('mailto:')
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            info.href.startsWith('mailto:')
                              ? 'noopener noreferrer'
                              : undefined
                          }
                          className="mt-0.5 block text-[14px] font-semibold text-blue-600"
                        >
                          {info.value}
                        </a>
                      ) : info.hoursSchedule ? (
                        <div ref={hoursRef} className="relative mt-1">
                          <button
                            type="button"
                            onClick={() => setHoursOpen((prev) => !prev)}
                            aria-expanded={hoursOpen}
                            className="inline-flex cursor-pointer items-center justify-between gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-left text-[11px] font-medium text-heading shadow-2xs focus:outline-none"
                          >
                            <span>{info.value}</span>
                            <svg
                              className={`h-3.5 w-3.5 shrink-0 text-blue-600 transition-transform duration-200 ${
                                hoursOpen ? 'rotate-180' : ''
                              }`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2.2}
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m19.5 8.25-7.5 7.5-7.5-7.5"
                              />
                            </svg>
                          </button>

                          <AnimatePresence>
                            {hoursOpen && (
                              <motion.div
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.16, ease: smoothEase }}
                                className="absolute top-full left-0 z-30 mt-1 w-60 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
                              >
                                <ul className="divide-y divide-slate-100">
                                  {info.hoursSchedule.map((row) => (
                                    <li
                                      key={row.day}
                                      className="flex items-center justify-between px-3 py-1.5 text-xs transition-colors hover:bg-blue-50/50"
                                    >
                                      <span className="font-medium text-heading">
                                        {row.day}
                                      </span>
                                      {row.closed ? (
                                        <span className="font-semibold text-rose-600">
                                          {row.time}
                                        </span>
                                      ) : (
                                        <span className="text-brand-muted">
                                          {row.time}
                                        </span>
                                      )}
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <p className="mt-0.5 text-xs text-brand-muted">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right Form Card */}
            <motion.div
              id="contact-form"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: smoothEase }}
              className="md:col-span-7 md:-mt-6 lg:col-span-6 lg:-mt-12"
            >
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-md sm:p-7">
                <h2 className="text-lg font-bold text-heading">
                  Send Us a Message
                </h2>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="mt-4 space-y-3.5"
                >
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name"
                        {...register('name')}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Your Email"
                        {...register('email')}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <input
                      type="tel"
                      inputMode="numeric"
                      placeholder="+91 Phone Number"
                      {...register('phone', {
                        onChange: (e) => {
                          const raw = e.target.value;
                          const withoutPrefix = raw.startsWith('+91')
                            ? raw.slice(3)
                            : raw.replace(/^\+?91/, '');
                          const digits = withoutPrefix
                            .replace(/\D/g, '')
                            .slice(0, 10);
                          e.target.value = `+91 ${digits}`;
                        },
                      })}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <input
                    type="text"
                    placeholder="Company Name"
                    {...register('company')}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                  />

                  <select
                    {...register('service')}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                  >
                    <option value="">Select Service</option>
                    {CONTACT_SERVICES_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>

                  <div>
                    <textarea
                      rows={3}
                      placeholder="Your Message"
                      {...register('message')}
                      className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isPending}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent-green px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-600 disabled:opacity-60 sm:text-sm"
                  >
                    <Icon name="send" className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* We're Here to Help You */}
      <section className="bg-slate-50/70 py-1 lg:py-2">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-heading sm:text-[30px]">
              We&apos;re Here to Help You
            </h2>
            <p className="mt-1.5 text-sm text-text-gray">
              Feel free to reach out to us through any of these channels.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-4 lg:gap-6"
          >
            {HELP_CHANNELS.map((ch) => (
              <motion.a
                key={ch.id}
                variants={cardItem}
                href={
                  ch.href.startsWith('mailto:')
                    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${ch.href.replace('mailto:', '')}`
                    : ch.href
                }
                target={ch.href.startsWith('mailto:') ? '_blank' : undefined}
                rel={
                  ch.href.startsWith('mailto:')
                    ? 'noopener noreferrer'
                    : undefined
                }
                className="flex flex-col items-center rounded-2xl border border-slate-100 bg-white px-6 py-7 text-center shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-100 md:px-4 md:py-5 lg:px-6 lg:py-7"
              >
                <span className={ch.iconColor}>
                  <Icon name={ch.icon} className="h-10 w-10" />
                </span>
                <h3 className="mt-4 text-sm font-bold text-heading">
                  {ch.title}
                </h3>
                {ch.highlight && (
                  <p className="mt-1.5 text-xs font-semibold text-heading">
                    {ch.highlight}
                  </p>
                )}
                <p className="mt-1 text-xs text-text-gray">{ch.line1}</p>
                <p className="text-xs text-text-gray">{ch.line2}</p>
                {ch.line3 && (
                  <p className="text-xs text-text-gray">{ch.line3}</p>
                )}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Office Locations */}
      <section className="bg-white py-2 lg:py-4">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-heading sm:text-[30px]">
              Our Office Locations
            </h2>
            <p className="mt-1.5 text-sm text-text-gray">
              We have multiple offices to serve you better.
            </p>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-6 lg:gap-8">
            {/* Left Office Cards */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="space-y-4 md:col-span-5 lg:col-span-4"
            >
              {OFFICE_LOCATIONS.map((loc) => (
                <motion.article
                  key={loc.id}
                  variants={cardItem}
                  className="rounded-xl border border-slate-100 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition hover:border-blue-200 hover:shadow-sm hover:shadow-blue-100"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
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
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-heading">
                        {loc.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-text-gray">
                        {loc.address}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-heading">
                        {loc.phone}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* Right Office Map Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.75, ease: smoothEase }}
              className="md:col-span-7 lg:col-span-8"
            >
              <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
                <img
                  src={OFFICE_MAP_IMAGE}
                  alt="FounderCode Office Locations in Lucknow and Noida"
                  className="h-full w-full object-fill md:h-[320px] lg:h-[380px]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Contact FounderCode? + Let's discuss your idea! */}
      <section className="bg-white py-6 lg:py-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Illustration */}
            <motion.div
  initial={{ opacity: 0, scale: 0.94 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={viewportConfig}
  transition={{ duration: 0.7, ease: smoothEase }}
  className="flex justify-center lg:col-span-4"
>
  <SvgaPlayer
    src={SUPPORT_TEAM_IMAGE}
    className="h-56 w-full max-w-full"
  />
</motion.div>

            {/* Middle Checklist */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="lg:col-span-4"
            >
              <h2 className="text-2xl font-bold text-heading sm:text-[28px] lg:text-2xl xl:text-[28px]">
                Why Contact Founder Code?
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-2.5 xl:gap-3">
                {WHY_CONTACT_POINTS.map((point) => (
                  <div key={point} className="flex items-center gap-2.5">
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
                    <span className="text-xs font-medium text-text-gray sm:text-sm lg:text-xs xl:text-sm">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right CTA Card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              custom={0.12}
              className="lg:col-span-4"
            >
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
                <h3 className="text-base font-bold text-heading">
                  Let&apos;s discuss your idea!
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-gray sm:text-sm">
                  Share your requirements and our experts will get back to you
                  with the best solution.
                </p>
                <a
                  href="#contact-form"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-btn-bg px-5 py-2.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Get Free Consultation
                  <Icon name="arrowRight" className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stay Updated Newsletter Banner */}
      <section className="bg-white pb-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 px-6 py-7 text-white shadow-lg sm:px-10 md:px-5 md:py-5 lg:px-7 lg:py-6 xl:px-10 xl:py-7"
          >
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center md:gap-3 lg:flex-row lg:items-center lg:gap-4 xl:gap-6">
              <div className="flex min-w-0 flex-1 items-center gap-4 md:gap-2.5 lg:gap-3 xl:gap-4">
                <img
                  src={contactMail}
                  alt="Newsletter mail"
                  className="h-14 w-14 shrink-0 object-contain md:h-10 md:w-10 lg:h-12 lg:w-12 xl:h-14 xl:w-14"
                />
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold sm:text-xl md:text-base lg:text-lg xl:text-xl">
                    Stay Updated with Founder Code
                  </h2>
                  <p className="mt-0.5 text-xs text-blue-50 sm:text-sm md:text-[11px] lg:text-xs xl:text-sm">
                    Subscribe to get the latest updates on our services, blogs,
                    and technology trends.
                  </p>
                </div>
              </div>

              <div className="flex w-full shrink-0 items-center gap-5 md:w-auto md:gap-2.5 lg:w-auto lg:gap-4 xl:gap-5">
                <form
                  onSubmit={handleNewsletter}
                  className="flex w-full max-w-md items-center rounded-xl bg-white p-1 shadow-sm sm:p-1.5 md:w-[235px] lg:w-[320px] xl:w-[420px]"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address for newsletter"
                    className="w-full min-w-0 bg-transparent px-2.5 text-xs text-heading placeholder-slate-400 focus:outline-none sm:px-3.5 sm:text-sm md:px-2.5 md:text-xs lg:px-3.5 lg:text-sm"
                  />
                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className="shrink-0 cursor-pointer rounded-lg bg-accent-green px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60 sm:px-5 sm:py-2.5 sm:text-sm md:px-3 md:py-2 md:text-xs lg:px-4 lg:py-2.5 lg:text-sm xl:px-5"
                  >
                    {subscribed ? 'Subscribed' : 'Subscribe'}
                  </button>
                </form>

                <SvgaPlayer
  src={contactTely}
  className="hidden h-16 w-56 shrink-0 object-fill sm:block md:h-10 md:w-20 lg:h-14 lg:w-36 xl:h-16 xl:w-56"
/>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
    </>
  );
}

export default Contact;
