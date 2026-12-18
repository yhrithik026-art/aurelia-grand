import { SmartImage } from './SmartImage';

interface ImageCardProps {
  src: string;
  alt: string;
  className?: string;
  /** Fixed height class for the inner wrapper, e.g. `h-72`. */
  heightClass?: string;
  /** Link target makes the whole card clickable. */
  to?: string;
  eager?: boolean;
}

/** Lazy-loaded image card with the signature slow hover zoom. */
export function ImageCard({
  src,
  alt,
  className = '',
  heightClass = 'h-full',
  to,
  eager = false,
}: ImageCardProps) {
  const img = (
    <div className={`group relative overflow-hidden ${className}`}>
      <div className={`${heightClass} w-full transition-transform duration-700 ease-out group-hover:scale-105`}>
        <SmartImage src={src} alt={alt} eager={eager} />
      </div>
    </div>
  );

  if (to) {
    return (
      <a
        href={to}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {img}
      </a>
    );
  }
  return img;
}
