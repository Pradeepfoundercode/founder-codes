import { useState } from 'react';
import Breadcrumb from '../components/common/Breadcrumb';
import Icon from '../components/common/Icon';
import {
  CONTACT_HERO,
  CONTACT_SERVICES_OPTIONS,
  HELP_CHANNELS,
  OFFICE_LOCATIONS,
  OFFICE_MAP_IMAGE,
  SUPPORT_TEAM_IMAGE,
  WHY_CONTACT_POINTS,
} from '../constants/contactData';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  message: '',
};

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <Breadcrumb current="Contact Us" className="pt-0.5" />

      {/* Hero + Send Us a Message Form */}
      <section className="bg-gradient-to-b from-slate-50/60 to-white pt-1 pb-14 lg:pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-6">
              <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl lg:text-[42px] lg:leading-tight">
                {CONTACT_HERO.titleLine1}
                <span className="block text-accent-green">
                  {CONTACT_HERO.titleHighlight}
                </span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-brand-muted sm:text-[15px]">
                {CONTACT_HERO.subtitle}
              </p>

              <div className="mt-8 grid max-w-lg grid-cols-1 gap-5 sm:grid-cols-2">
                {CONTACT_HERO.quickInfo.map((info) => (
                  <div key={info.id} className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <Icon name={info.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-heading">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="mt-0.5 block text-xs font-semibold text-blue-600 hover:underline"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-xs text-brand-muted">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Form Card */}
            <div id="contact-form" className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-md sm:p-7">
                <h2 className="text-lg font-bold text-heading">
                  Send Us a Message
                </h2>

                {submitted && (
                  <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
                    Thank you! Your message has been received. Our team will
                    contact you shortly.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                    />
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>

                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                  />

                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Company Name"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                  />

                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                  >
                    <option value="">Select Service</option>
                    {CONTACT_SERVICES_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>

                  <textarea
                    name="message"
                    rows={3}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-heading placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                  />

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent-green px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-600 sm:text-sm"
                  >
                    <Icon name="send" className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* We're Here to Help You */}
      <section className="bg-slate-50/70 py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-heading sm:text-3xl">
              We&apos;re Here to Help You
            </h2>
            <p className="mt-1.5 text-xs text-brand-muted sm:text-sm">
              Feel free to reach out to us through any of these channels.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HELP_CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.href}
                className="flex flex-col items-center rounded-2xl border border-slate-100 bg-white px-6 py-8 text-center shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className={ch.iconColor}>
                  <Icon name={ch.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-4 text-sm font-bold text-heading">
                  {ch.title}
                </h3>
                {ch.highlight && (
                  <p className="mt-1.5 text-xs font-semibold text-heading">
                    {ch.highlight}
                  </p>
                )}
                <p className="mt-1 text-xs text-brand-muted">{ch.line1}</p>
                <p className="text-xs text-brand-muted">{ch.line2}</p>
                {ch.line3 && (
                  <p className="text-xs text-brand-muted">{ch.line3}</p>
                )}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Our Office Locations */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-heading sm:text-3xl">
              Our Office Locations
            </h2>
            <p className="mt-1.5 text-xs text-brand-muted sm:text-sm">
              We have multiple offices to serve you better.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Office Cards */}
            <div className="space-y-4 lg:col-span-5">
              {OFFICE_LOCATIONS.map((loc) => (
                <article
                  key={loc.id}
                  className="rounded-xl border border-slate-100 bg-white p-5 shadow-2xs transition hover:border-blue-200 hover:shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <Icon name="mapPin" className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-heading">
                        {loc.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                        {loc.address}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-heading">
                        {loc.phone}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Right Office Map Illustration */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
                <img
                  src={OFFICE_MAP_IMAGE}
                  alt="FounderCode Office Locations in Lucknow and Noida"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Contact FounderCode? + Let's discuss your idea! */}
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Illustration */}
            <div className="flex justify-center lg:col-span-4">
              <img
                src={SUPPORT_TEAM_IMAGE}
                alt="FounderCode support specialists"
                className="max-h-56 w-auto object-contain"
              />
            </div>

            {/* Middle Checklist */}
            <div className="lg:col-span-4">
              <h2 className="text-xl font-bold text-heading sm:text-2xl">
                Why Contact FounderCode?
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {WHY_CONTACT_POINTS.map((point) => (
                  <div key={point} className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-accent-green">
                      <Icon name="check" className="h-3 w-3" />
                    </span>
                    <span className="text-xs font-medium text-heading">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right CTA Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-6 shadow-2xs">
                <h3 className="text-base font-bold text-heading">
                  Let&apos;s discuss your idea!
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                  Share your requirements and our experts will get back to you
                  with the best solution.
                </p>
                <a
                  href="#contact-form"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Get Free Consultation
                  <Icon name="arrowRight" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stay Updated Newsletter Banner */}
      <section className="bg-white pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 px-6 py-7 text-white shadow-lg sm:px-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10">
                  <Icon name="mail" className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-base font-bold sm:text-lg">
                    Stay Updated with FounderCode
                  </h2>
                  <p className="mt-0.5 text-xs text-blue-50">
                    Subscribe to get the latest updates on our services, blogs,
                    and technology trends.
                  </p>
                </div>
              </div>

              <div className="flex w-full items-center gap-4 lg:w-auto">
                <form
                  onSubmit={handleNewsletter}
                  className="flex w-full max-w-md items-center rounded-xl bg-white p-1.5 shadow-sm lg:w-96"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address for newsletter"
                    className="w-full bg-transparent px-3 text-xs text-heading placeholder-slate-400 focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    className="shrink-0 cursor-pointer rounded-lg bg-accent-green px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600"
                  >
                    {subscribed ? 'Subscribed' : 'Subscribe'}
                  </button>
                </form>

                <span
                  className="hidden shrink-0 text-white/75 sm:inline-flex"
                  aria-hidden="true"
                >
                  <Icon name="send" className="h-10 w-10" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
