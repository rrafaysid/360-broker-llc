import { Quote } from 'lucide-react';
import type { ReviewItem } from '@/content/reviews';

interface ReviewCardProps {
  review: ReviewItem;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] sm:p-8">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-deep">
            <Quote className="h-5 w-5" aria-hidden="true" />
          </div>
          {review.isSample && (
            <span className="rounded-full bg-blue-mist px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-subtle">
              Sample Preview
            </span>
          )}
        </div>
        <blockquote className="mt-5 font-serif text-base leading-relaxed text-ink sm:text-lg">
          “{review.quote}”
        </blockquote>
      </div>

      <footer className="mt-6 flex items-center gap-3.5 border-t border-charcoal/10 pt-4">
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-navy font-serif text-xs font-bold text-white"
        >
          {getInitials(review.author)}
        </div>
        <div>
          <p className="font-serif text-sm font-bold text-ink">{review.author}</p>
          <p className="mt-0.5 text-xs text-charcoal">
            {review.location} · {review.division}
          </p>
        </div>
      </footer>
    </article>
  );
}
