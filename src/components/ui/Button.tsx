import { Link } from 'react-router-dom';

type Variant = 'gold' | 'outline-dark' | 'outline-light' | 'ghost-light';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: React.ReactNode;
  /** Renders a router Link when provided. */
  to?: string;
  href?: string;
  variant?: Variant;
  size?: Size;
  type?: 'button' | 'submit';
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

const variantClasses: Record<Variant, string> = {
  gold: 'bg-gold text-charcoal hover:bg-gold-dark hover:text-white',
  'outline-dark': 'border border-charcoal/40 text-charcoal hover:border-gold hover:text-gold-dark',
  'outline-light': 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal',
  'ghost-light': 'text-ivory underline decoration-gold/60 underline-offset-8 hover:decoration-gold',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-[10px]',
  md: 'px-8 py-3.5 text-[11px]',
  lg: 'px-10 py-4 text-xs',
};

const base =
  'inline-flex items-center justify-center gap-2 font-medium uppercase tracking-[0.2em] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';

/** Signature AURELIA GRAND button — spaced caps, gold or hairline outline. */
export function Button({
  children,
  to,
  href,
  variant = 'gold',
  size = 'md',
  type = 'button',
  onClick,
  className = '',
  ariaLabel,
}: ButtonProps) {
    const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

    if (to) {
      return (
        <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
          {children}
        </Link>
      );
    }
    if (href) {
      return (
        <a href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
          {children}
        </a>
      );
    }
    return (
      <button type={type} onClick={onClick} className={classes} aria-label={ariaLabel}>
        {children}
      </button>
    );
}
