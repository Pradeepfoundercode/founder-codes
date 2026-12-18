import ctaPeopleImg from '../../assets/ctaPeople.png';
import flyRocketGif from '../../assets/gif/home/flyRocket.gif';
import Icon from './Icon';

function CtaBanner({
  eyebrow = 'Have an Idea?',
  title = "Let's Build Something Extraordinary Together",
  ctaLabel = 'Book Free Consultation',
  phone = '+91-7705015444',
  leftImage = ctaPeopleImg,
  rightImage = flyRocketGif,
}) {
  const telHref = `tel:${phone.replace(/[^+\d]/g, '')}`;

  return (
    <section
      id="contact"
      className="bg-gradient-to-r from-sky-50/80 via-blue-50/60 to-sky-50/80 py-2.5"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left Illustration */}
          <div className="hidden justify-start lg:col-span-3 lg:flex">
            <img
              src={leftImage}
              alt="Team brainstorming an idea"
              className="h-32 w-auto object-contain"
              loading="lazy"
            />
          </div>

          {/* Center CTA */}
          <div className="text-center lg:col-span-5">
            <p className="mb-1 text-xs font-bold text-[#22C55E] md:text-lg">
              {eyebrow}
            </p>
            <h2 className="mb-3 text-lg font-bold text-[#111827] md:text-xl">
              {title}
            </h2>
            <div>
              <a
                href={telHref}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <span>{ctaLabel}</span>
                <Icon name="arrowRight" className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Phone + Rocket GIF */}
          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row lg:col-span-4 lg:justify-end">
            <div className="flex items-center gap-3 lg:-translate-x-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue-600 shadow-2xs">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                  />
                </svg>
              </span>
              <div className="text-left">
                <p className="text-[18px] font-medium text-brand-muted">
                  Call Us Now
                </p>
                <a
                  href={telHref}
                  className="text-lg font-extrabold text-heading hover:text-blue-600"
                >
                  {phone}
                </a>
              </div>
            </div>

            <img
              src={rightImage}
              alt="Launch rocket animation"
              className="h-[136px] w-auto shrink-0 object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaBanner;
