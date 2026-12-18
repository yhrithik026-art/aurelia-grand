interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'center' | 'left';
  /** Use on dark (charcoal) bands. */
  dark?: boolean;
  className?: string;
}

/** The signature "eyebrow → title → lede" stack used across the site. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'} ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <div className={`mt-4 flex items-center gap-3 ${centered ? 'justify-center' : ''}`} aria-hidden="true">
        <span className="h-px w-10 bg-gold" />
        <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
        <span className="h-px w-10 bg-gold" />
      </div>
      <h2
        className={`mt-5 font-serif text-4xl font-light leading-[1.1] md:text-5xl ${
          dark ? 'text-ivory' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-[15px] leading-relaxed ${dark ? 'text-ivory/70' : 'text-charcoal/65'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
