import { motion, useReducedMotion } from 'framer-motion';
import { staggerContainerVariants, staggerItemVariants, viewportOnce } from '@/lib/motion';

export interface ProcessStepItem {
  title: string;
  description: string;
}

interface ProcessStepsProps {
  steps: ProcessStepItem[];
  columns?: 3 | 4 | 5;
}

export function ProcessSteps({ steps, columns = 4 }: ProcessStepsProps) {
  const prefersReducedMotion = useReducedMotion();

  const gridClass =
    columns === 5
      ? 'md:grid-cols-2 lg:grid-cols-5'
      : columns === 4
        ? 'md:grid-cols-2 lg:grid-cols-4'
        : 'md:grid-cols-3';

  return (
    <div className="relative">
      {/* Connecting horizontal line on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-9 right-12 left-12 hidden h-[2px] bg-gradient-to-r from-teal/20 via-teal to-blue-subtle/30 lg:block"
      />

      <motion.ol
        variants={prefersReducedMotion ? undefined : staggerContainerVariants}
        initial={prefersReducedMotion ? undefined : 'hidden'}
        whileInView={prefersReducedMotion ? undefined : 'visible'}
        viewport={viewportOnce}
        className={`relative grid grid-cols-1 gap-6 ${gridClass}`}
      >
        {steps.map((step, index) => (
          <motion.li
            key={step.title}
            variants={prefersReducedMotion ? undefined : staggerItemVariants}
            className="group relative flex flex-col rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-[var(--shadow-card-hover)]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-teal bg-white font-serif text-lg font-bold text-teal-deep shadow-xs transition-colors group-hover:bg-teal-deep group-hover:text-white">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-charcoal/60">
                Stage {index + 1}
              </span>
            </div>
            <h3 className="mt-5 font-serif text-lg font-bold text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal">{step.description}</p>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  );
}
