import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import step1Icon from '../../assets/development/step1.png';
import step2Icon from '../../assets/development/step2.png';
import step3Icon from '../../assets/development/step3.png';
import step4Icon from '../../assets/development/step4.png';
import step5Icon from '../../assets/development/step5.png';
import step6Icon from '../../assets/development/step6.png';
import step7Icon from '../../assets/development/step7.png';
import SectionHeader from './SectionHeader';

const DEFAULT_DEVELOPMENT_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    description: 'Understanding your ideas, goals & requirements.',
    iconImg: step1Icon,
  },
  {
    step: '02',
    title: 'Planning',
    description: 'Analyzing and creating a clear project roadmap.',
    iconImg: step2Icon,
  },
  {
    step: '03',
    title: 'Design',
    description: 'Designing intuitive UI/UX for seamless user experience.',
    iconImg: step3Icon,
  },
  {
    step: '04',
    title: 'Development',
    description: 'Building scalable and high-quality solutions.',
    iconImg: step4Icon,
  },
  {
    step: '05',
    title: 'Testing',
    description: 'Rigorous testing for quality & performance.',
    iconImg: step5Icon,
  },
  {
    step: '06',
    title: 'Deployment',
    description: 'Launching successfully and going live.',
    iconImg: step6Icon,
  },
  {
    step: '07',
    title: 'Support',
    description: 'Ongoing support and maintenance for your product.',
    iconImg: step7Icon,
  },
];

function DevelopmentProcess({
  eyebrow = 'OUR DEVELOPMENT PROCESS',
  title = 'Our Development Process',
  showHeader = true,
  steps = DEFAULT_DEVELOPMENT_STEPS,
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const [visibleStep, setVisibleStep] = useState(0);

  if (!steps.length) return null;

  const totalIntervals = Math.max(steps.length - 1, 1);

  return (
    <section ref={containerRef} className="bg-white py-12 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {showHeader ? (
          <SectionHeader eyebrow={eyebrow} title={title} align="center" />
        ) : null}

        {/* Desktop 7-column horizontal timeline with single continuous line */}
        <div className={`relative hidden lg:block ${showHeader ? 'mt-12' : 'mt-2'}`}>
          {/* Single continuous dashed line from 1st icon center to 7th icon center */}
          <div className="pointer-events-none absolute top-8 right-[7.1428%] left-[7.1428%] z-0 h-[3px]">
            <motion.div
              className="h-full"
              initial={{ width: '0%' }}
              animate={isInView ? { width: '100%' } : { width: '0%' }}
              transition={{ duration: 4.5, ease: 'linear' }}
              onUpdate={(latest) => {
                if (!isInView) return;
                const progress = parseFloat(latest.width);
                if (Number.isNaN(progress)) return;

                const stepPercent = 100 / totalIntervals;
                const touchedIndex = Math.min(
                  steps.length - 1,
                  Math.floor((progress + 2.5) / stepPercent),
                );
                if (touchedIndex > visibleStep) {
                  setVisibleStep(touchedIndex);
                }
              }}
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to right, #2563eb 0 6px, transparent 6px 13px)',
              }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-7">
            {steps.map((item, index) => {
              const isStepShown = isInView && visibleStep >= index;

              return (
                <div
                  key={item.step}
                  className="flex flex-col items-center px-1.5 text-center"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85, y: 8 }}
                    animate={
                      isStepShown
                        ? { opacity: 1, scale: 1, y: 0 }
                        : { opacity: 0, scale: 0.85, y: 8 }
                    }
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="flex flex-col items-center"
                  >
                    <div
                      className="flex h-16 w-16 items-center justify-center bg-indigo-50 shadow-xs"
                      style={{
                        clipPath:
                          'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
                      }}
                    >
                      <img
                        src={item.iconImg}
                        alt={item.title}
                        className="h-8 w-8 object-contain"
                        loading="lazy"
                      />
                    </div>

                    <span className="mt-4 text-xs font-extrabold text-blue-600">
                      {item.step}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-black">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet responsive grid */}
        <div
          className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden ${
            showHeader ? 'mt-9' : 'mt-2'
          }`}
        >
          {steps.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.4, delay: index * 0.12 }}
              className="flex flex-col items-center rounded-xl border border-slate-100 bg-slate-50/50 p-6 text-center"
            >
              <div
                className="flex h-14 w-14 items-center justify-center bg-indigo-50"
                style={{
                  clipPath:
                    'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
                }}
              >
                <img
                  src={item.iconImg}
                  alt={item.title}
                  className="h-7 w-7 object-contain"
                  loading="lazy"
                />
              </div>
              <span className="mt-3 text-xs font-extrabold text-blue-600">
                {item.step}
              </span>
              <h3 className="mt-1 text-base font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-black">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DevelopmentProcess;
