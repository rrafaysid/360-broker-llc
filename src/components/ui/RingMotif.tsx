interface RingMotifProps {
  className?: string;
  variant?: 'dark' | 'light' | 'subtle';
  size?: number;
  animate?: boolean;
}

/**
 * Signature 360° open-arc ring motif echoing the brand mark's segmented outer ring
 * and teal center accent. Used as background watermarks, dividers, and stat rings.
 */
export function RingMotif({
  className = '',
  variant = 'subtle',
  size = 160,
  animate = true,
}: RingMotifProps) {
  const outerStroke =
    variant === 'light'
      ? 'rgba(255, 255, 255, 0.18)'
      : variant === 'dark'
        ? '#111111'
        : 'rgba(74, 74, 74, 0.18)';

  const innerStroke =
    variant === 'light'
      ? 'rgba(0, 168, 181, 0.35)'
      : 'rgba(0, 168, 181, 0.45)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={`${animate ? 'animate-spin-slow' : ''} ${className}`}
    >
      <circle
        cx="100"
        cy="100"
        r="86"
        stroke={outerStroke}
        strokeWidth="6"
        strokeDasharray="46 18 28 18 54 18"
        strokeLinecap="round"
      />
      <circle
        cx="100"
        cy="100"
        r="64"
        stroke={innerStroke}
        strokeWidth="3"
        strokeDasharray="32 22 44 22"
        strokeLinecap="round"
      />
    </svg>
  );
}
