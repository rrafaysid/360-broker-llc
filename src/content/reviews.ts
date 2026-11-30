export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  division: 'Biohazard & Restoration' | 'Brokerage & Financing';
  quote: string;
  date?: string;
  isSample?: boolean;
}

/**
 * Add verified client reviews here as they are received and approved.
 * Leave empty until real, verified client feedback is available.
 */
export const REAL_REVIEWS: ReviewItem[] = [];

/**
 * Sample reviews for local design review ONLY when VITE_SHOW_SAMPLE_REVIEWS=true.
 * Never enabled in production.
 */
const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'sample-1',
    author: 'Sample Property Manager',
    location: 'Sample City, US',
    division: 'Biohazard & Restoration',
    quote:
      'Placeholder design-review testimonial demonstrating how verified restoration client feedback will appear once approved.',
    isSample: true,
  },
  {
    id: 'sample-2',
    author: 'Sample Commercial Client',
    location: 'Sample Metro, US',
    division: 'Brokerage & Financing',
    quote:
      'Placeholder design-review testimonial demonstrating how verified brokerage and financing client feedback will appear once approved.',
    isSample: true,
  },
];

export function getDisplayReviews(): {
  reviews: ReviewItem[];
  showingSamples: boolean;
} {
  if (REAL_REVIEWS.length > 0) {
    return { reviews: REAL_REVIEWS, showingSamples: false };
  }
  const showSamples =
    import.meta.env.DEV && import.meta.env.VITE_SHOW_SAMPLE_REVIEWS === 'true';
  if (showSamples) {
    return { reviews: SAMPLE_REVIEWS, showingSamples: true };
  }
  return { reviews: [], showingSamples: false };
}
