import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

/**
 * Image with graceful degradation: while loading shows a warm beige
 * placeholder; if the network image fails, shows a branded fallback
 * so the layout never breaks.
 */
export function SmartImage({ src, alt, className = '', eager = false }: SmartImageProps) {
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading');

  return (
    <span className="relative block h-full w-full overflow-hidden bg-beige">
      {status === 'loading' && (
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-beige via-ivory to-beige"
        />
      )}
      {status === 'error' ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-beige to-ivory"
        >
          <span className="font-serif text-5xl tracking-[0.2em] text-gold/50">A</span>
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('ok')}
          onError={() => setStatus('error')}
          className={`h-full w-full object-cover ${className} ${status === 'ok' ? 'opacity-100' : 'opacity-0'} transition-opacity duration-700`}
        />
      )}
    </span>
  );
}
