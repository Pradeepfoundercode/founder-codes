import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';

const defaultEase = [0.22, 1, 0.36, 1];

/**
 * Animates a numeric stat value (e.g. "500+", "98.5%") when it enters the viewport.
 */
function AnimatedStatValue({
  value,
  once = false,
  duration = 2.5,
  ease = defaultEase,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 0.3 });
  const strValue = String(value);
  const match = strValue.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);

  useEffect(() => {
    if (!isInView || !match || !ref.current) return;

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    if (!once) {
      ref.current.textContent = `${prefix}0${suffix}`;
    }

    const controls = animate(0, target, {
      duration,
      ease,
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = `${prefix}${latest.toFixed(decimals)}${suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [isInView, strValue, once, duration, ease]);

  if (!match) {
    return <span>{value}</span>;
  }

  return (
    <span ref={ref}>
      {match[1]}0{match[3]}
    </span>
  );
}

export default AnimatedStatValue;
