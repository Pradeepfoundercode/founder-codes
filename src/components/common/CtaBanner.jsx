
import { motion } from 'framer-motion';
import ctaPeopleSvga from '../../assets/cta_people_motion_v2.svga';
import rocketSvga from '../../assets/rocket_animation_2.0.svga';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import SvgaPlayer from './SvgaPlayer';

const silkyEase = [0.16, 1, 0.3, 1];
const viewportConfig = { once: true, amount: 0.2 };

function CtaBanner({
  eyebrow = 'Have an Idea?',
  title = "Let's Build Something Extraordinary Together",
  ctaLabel = 'Book Free Consultation',
  phone = '+91-7705015444',
  leftImage = ctaPeopleSvga,
  rightImage = rocketSvga,
}) {
  const telHref = `tel:${phone.replace(/[^+\d]/g, '')}`;

  return (
    <section
      id="contact"
      className="overflow-x-clip bg-gradient-to-r from-sky-50/80 via-blue-50/60 to-sky-50/80 py-6 sm:py-7 lg:py-2.5"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-6">

          {/* Left People Animation */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, delay: 0.08, ease: silkyEase }}
            className="hidden justify-start lg:col-span-3 lg:flex"
          >
            <SvgaPlayer
              src={leftImage}
              className="h-32 w-full"
            />
          </motion.div>

          {/* Center Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.75, delay: 0.12, ease: silkyEase }}
            className="text-center lg:col-span-5"
          >
            <p className="mb-1 text-xs font-bold text-[#22C55E] sm:text-sm md:text-lg">
              {eyebrow}
            </p>

            <h2 className="mx-auto mb-3.5 max-w-[260px] text-lg leading-snug font-extrabold text-[#111827] sm:max-w-md sm:text-xl lg:mb-3 lg:max-w-none lg:font-bold">
              {title}
            </h2>

            <div>
              <motion.div
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: silkyEase }}
              >
                <Link
                  to="/contact"
                  className="inline-flex w-auto items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-250 hover:bg-blue-700"
                >
                  <span>{ctaLabel}</span>
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Contact + Rocket */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, delay: 0.16, ease: silkyEase }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:col-span-4 lg:justify-end lg:gap-5"
          >
            {/* Phone */}
            <div className="flex items-center gap-3 lg:-translate-x-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-blue-600 shadow-2xs">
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

              <div className="text-left leading-tight">
                <p className="text-sm font-medium text-brand-muted lg:text-[18px]">
                  Call Us Now
                </p>

                <a
                  href={telHref}
                  className="text-base font-extrabold text-heading transition-colors hover:text-blue-600 sm:text-lg"
                >
                  {phone}
                </a>
              </div>
            </div>

            {/* Rocket SVGA - Fixed Dimensions */}
            <SvgaPlayer
              src={rightImage}
              className="hidden h-[136px] w-[180px] shrink-0 lg:block"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default CtaBanner;
