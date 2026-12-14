import { motion } from 'framer-motion';

function TechMarquee({
  title = 'Technologies We Work With',
  items = [],
  id = 'tech-stack',
  duration = 48,
}) {
  if (!items.length) return null;

  const trackItems = [...items, ...items];

  return (
    <section id={id} className="border-y border-slate-100 bg-white py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {title ? (
          <p className="text-center text-xs font-bold tracking-[0.16em] text-black uppercase">
            {title}
          </p>
        ) : null}

        <div className="mt-7 overflow-hidden">
          <motion.div
            className="flex w-max items-center gap-12 will-change-transform sm:gap-16"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration,
                ease: 'linear',
              },
            }}
          >
            {trackItems.map((tech, index) => (
              <div
                key={`${tech.id}-${index}`}
                className="flex shrink-0 items-center justify-center px-2 py-1"
              >
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className={`w-auto object-contain ${tech.sizeClass || 'h-8 sm:h-10'}`}
                  loading="lazy"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default TechMarquee;
