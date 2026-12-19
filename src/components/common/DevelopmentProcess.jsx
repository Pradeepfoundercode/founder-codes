
import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

import step1Icon from '../../assets/development/step1.png';
import step2Icon from '../../assets/development/step2.png';
import step3Icon from '../../assets/development/step3.png';
import step4Icon from '../../assets/development/step4.png';
import step5Icon from '../../assets/development/step5.png';
import step6Icon from '../../assets/development/step6.png';
import step7Icon from '../../assets/development/step7.png';

import Icon from './Icon';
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
  compact = false,
  eyebrowClassName = '',
  titleClassName = 'mt-1.5 text-[30px] font-bold tracking-tight text-slate-900',
  sectionClassName = 'bg-white py-12 lg:py-14',
  steps = DEFAULT_DEVELOPMENT_STEPS,
}) {
  const containerRef = useRef(null);

  const isInView = useInView(containerRef, {
    once: false,
    amount: 0.25,
  });

  const [visibleStep, setVisibleStep] = useState(0);

  // Reset animation whenever section leaves viewport
  useEffect(() => {
    if (!isInView) {
      setVisibleStep(0);
    }
  }, [isInView]);

  if (!steps.length) return null;

  const totalIntervals = Math.max(steps.length - 1, 1);
  const halfColPercent = `${50 / steps.length}%`;

  const gridColsClass =
    steps.length === 6 ? 'grid-cols-6' : 'grid-cols-7';

  const content = (
    <div>
      {showHeader && (
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          eyebrowClassName={eyebrowClassName}
          titleClassName={titleClassName}
          align={compact ? 'left' : 'center'}
        />
      )}

      {/* Desktop Horizontal Timeline */}
      <div
        className={`relative hidden lg:block ${
          showHeader ? (compact ? 'mt-8' : 'mt-12') : 'mt-2'
        }`}
      >
        {/* Continuous Animated Line */}
        <div
  className={`pointer-events-none absolute z-0 h-[3px] ${
    compact ? 'top-[26px]' : 'top-8'
  }`}
  style={{
    left: halfColPercent,
    right: halfColPercent,
  }}
>
          <motion.div
            key={isInView ? 'active' : 'inactive'}
            className="h-full"
            initial={{ width: '0%' }}
            animate={{
              width: isInView ? '100%' : '0%',
            }}
            transition={{
              duration: 4.5,
              ease: 'linear',
            }}
            onUpdate={(latest) => {
              if (!isInView) return;

              const progress = parseFloat(latest.width);

              if (Number.isNaN(progress)) return;

              const stepPercent = 100 / totalIntervals;

              const touchedIndex = Math.min(
                steps.length - 1,
                Math.floor((progress + 8) / stepPercent),
              );

              setVisibleStep((previous) =>
                Math.max(previous, touchedIndex),
              );
            }}
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, #2563eb 0 6px, transparent 6px 13px)',
            }}
          />
        </div>

        {/* Steps */}
        <div className={`relative z-10 grid ${gridColsClass}`}>
          {steps.map((item, index) => {
            const isStepShown =
              isInView && visibleStep >= index;

            return (
              <div
                key={item.step}
                className={`flex flex-col items-center text-center ${
                  compact ? 'px-1' : 'px-1.5'
                }`}
              >
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.85,
                    y: 8,
                  }}
                  animate={
                    isStepShown
                      ? {
                          opacity: 1,
                          scale: 1,
                          y: 0,
                        }
                      : {
                          opacity: 0,
                          scale: 0.85,
                          y: 8,
                        }
                  }
                  transition={{
                    duration: 0.3,
                    ease: 'easeOut',
                  }}
                  className="flex flex-col items-center"
                >
                  <div
                    className={`flex items-center justify-center bg-indigo-50 text-blue-600 shadow-xs ${
                      compact
                        ? 'h-[52px] w-12'
                        : 'h-16 w-16'
                    }`}
                    style={{
                      clipPath:
                        'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    }}
                  >
                    {item.icon ? (
                      <Icon
                        name={item.icon}
                        className="h-[19px] w-[19px]"
                      />
                    ) : (
                      <img
                        src={item.iconImg}
                        alt={item.title}
                        className="h-[31px] w-[31px] object-contain"
                        loading="lazy"
                      />
                    )}
                  </div>

                  <span
                    className={`font-extrabold text-blue-600 ${
                      compact
                        ? 'mt-3 text-[10px]'
                        : 'mt-4 text-xs'
                    }`}
                  >
                    {item.step}
                  </span>

                  <h3
                    className={`mt-1 font-bold text-slate-900 ${
                      compact
                        ? 'text-[13px] leading-snug'
                        : 'text-[15px]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-1 leading-relaxed text-[#6B7280] ${
                      compact
                        ? 'text-[11px]'
                        : 'mt-1.5 text-[11.5px]'
                    }`}
                  >
                    {item.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet Responsive Grid */}
      <div
        className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden ${
          showHeader ? 'mt-7' : 'mt-2'
        }`}
      >
        {steps.map((item, index) => (
          <motion.div
            key={`${isInView}-${item.step}`}
            initial={{
              opacity: 0,
              y: 12,
            }}
            animate={
              isInView
                ? {
                    opacity: 1,
                    y: 0,
                  }
                : {
                    opacity: 0,
                    y: 12,
                  }
            }
            transition={{
              duration: 0.4,
              delay: isInView ? index * 0.12 : 0,
            }}
            className="flex flex-col items-center rounded-xl border border-slate-100 bg-slate-50/50 p-5 text-center"
          >
            <div
              className="flex h-14 w-13 items-center justify-center bg-indigo-50 text-blue-600"
              style={{
                clipPath:
                  'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
              }}
            >
              {item.icon ? (
                <Icon
                  name={item.icon}
                  className="h-[19px] w-[19px]"
                />
              ) : (
                <img
                  src={item.iconImg}
                  alt={item.title}
                  className="h-[27px] w-[27px] object-contain"
                  loading="lazy"
                />
              )}
            </div>

            <span className="mt-3 text-xs font-extrabold text-blue-600">
              {item.step}
            </span>

            <h3 className="mt-1 text-[15px] font-bold text-slate-900">
              {item.title}
            </h3>

            <p className="mt-1.5 text-[13px] leading-relaxed text-[#6B7280]">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );

  if (compact) {
    return (
      <div ref={containerRef}>
        {content}
      </div>
    );
  }

  return (
    <section
      ref={containerRef}
      className={sectionClassName}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {content}
      </div>
    </section>
  );
}

export default DevelopmentProcess;
