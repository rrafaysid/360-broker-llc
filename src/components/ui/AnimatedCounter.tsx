import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { RingMotif } from './RingMotif';

interface AnimatedCounterProps {
  targetNumber?: number;
  displayValue: string;
  label: string;
  sublabel: string;
}

export function AnimatedCounter({
  targetNumber,
  displayValue,
  label,
  sublabel,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(targetNumber ?? 0);

  useEffect(() => {
    if (!targetNumber || !inView || prefersReducedMotion) {
      if (targetNumber) setCount(targetNumber);
      return;
    }

    let frame = 0;
    const totalFrames = 28;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(targetNumber * eased));
      if (frame >= totalFrames) {
        window.clearInterval(timer);
      }
    }, 24);

    return () => window.clearInterval(timer);
  }, [inView, targetNumber, prefersReducedMotion]);

  return (
    <div
      ref={ref}
      className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 text-center"
    >
      <div className="pointer-events-none absolute opacity-30">
        <RingMotif variant="light" size={140} animate={!prefersReducedMotion} />
      </div>
      <p className="relative z-10 font-serif text-3xl font-bold text-teal sm:text-4xl">
        {targetNumber ? count : displayValue}
      </p>
      <p className="relative z-10 mt-2 font-serif text-base font-bold text-white">{label}</p>
      <p className="relative z-10 mt-1 text-xs leading-snug text-white/70">{sublabel}</p>
    </div>
  );
}
