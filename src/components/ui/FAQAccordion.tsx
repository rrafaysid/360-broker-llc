import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { useId, useState } from 'react';
import type { FAQEntry } from '@/content/faqs';

interface FAQAccordionProps {
  items: FAQEntry[];
  allowMultiple?: boolean;
}

export function FAQAccordion({ items, allowMultiple = false }: FAQAccordionProps) {
  const baseId = useId();
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const prefersReducedMotion = useReducedMotion();

  function toggle(index: number) {
    setOpenIndices((prev) => {
      const isOpen = prev.includes(index);
      if (isOpen) {
        return prev.filter((i) => i !== index);
      }
      return allowMultiple ? [...prev, index] : [index];
    });
  }

  return (
    <div className="divide-y divide-charcoal/10 overflow-hidden rounded-2xl border border-charcoal/15 bg-white shadow-[var(--shadow-card)]">
      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        const buttonId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div
            key={item.question}
            className={`border-l-4 transition-colors duration-200 ${
              isOpen ? 'border-l-teal bg-teal-50/25' : 'border-l-transparent'
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(idx)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-serif text-base font-bold text-ink transition hover:bg-paper/60 sm:px-6 sm:text-lg"
              >
                <span>{item.question}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? 'border-teal-deep bg-teal-deep text-white'
                      : 'border-charcoal/20 bg-white text-teal-deep'
                  }`}
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 text-base leading-relaxed text-charcoal sm:px-6">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
