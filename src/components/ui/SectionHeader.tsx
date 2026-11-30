interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  lead?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}

export function SectionHeader({
  eyebrow,
  heading,
  lead,
  align = 'left',
  theme = 'light',
}: SectionHeaderProps) {
  const isDark = theme === 'dark';
  const alignClass = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-2xl flex-col ${alignClass}`}>
      <div className="inline-flex items-center gap-2.5">
        <span
          className={`inline-block h-2 w-2 rounded-full ${isDark ? 'bg-teal' : 'bg-teal-deep'}`}
          aria-hidden="true"
        />
        <p
          className={`text-xs font-semibold tracking-[0.18em] uppercase ${
            isDark ? 'text-teal' : 'text-teal-deep'
          }`}
        >
          {eyebrow}
        </p>
      </div>
      <h2
        className={`mt-2.5 font-serif text-3xl font-bold tracking-tight sm:text-4xl ${
          isDark ? 'text-white' : 'text-ink'
        }`}
      >
        {heading}
      </h2>
      {/* Small 360° arc divider */}
      <div
        className={`mt-3.5 flex items-center gap-1.5 ${align === 'center' ? 'justify-center' : ''}`}
        aria-hidden="true"
      >
        <span className="h-[2px] w-8 rounded-full bg-teal" />
        <span className={`h-[2px] w-3 rounded-full ${isDark ? 'bg-white/30' : 'bg-charcoal/30'}`} />
        <span className={`h-[2px] w-1.5 rounded-full ${isDark ? 'bg-white/20' : 'bg-charcoal/20'}`} />
      </div>
      {lead && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-white/80' : 'text-charcoal'
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
