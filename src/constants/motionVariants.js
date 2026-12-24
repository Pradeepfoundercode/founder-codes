export const silkyEase = [0.22, 1, 0.36, 1];
export const crispEase = [0.16, 1, 0.3, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.15, delay, ease: silkyEase },
  }),
};

export const fadeLeft = {
  hidden: { opacity: 0, x: -55 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 1.3, delay, ease: silkyEase },
  }),
};

export const fadeRight = {
  hidden: { opacity: 0, x: 55 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 1.3, delay, ease: silkyEase },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

export const smoothCard = {
  hidden: { opacity: 0, y: 35, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1, ease: silkyEase },
  },
};

export const viewportConfig = { once: false, amount: 0.2 };
