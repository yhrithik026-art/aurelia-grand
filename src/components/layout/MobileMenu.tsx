import { Link } from 'react-router-dom';
import { X, Phone, Mail } from 'lucide-react';
import { NAV_LINKS, SITE } from '../../data/site';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Full-screen mobile navigation drawer. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useLockBodyScroll(open);
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-[70] flex flex-col bg-charcoal text-ivory animate-fadeIn"
    >
      <div className="container-lux flex h-20 items-center justify-between">
        <span className="font-serif text-xl tracking-[0.28em]">AURELIA&nbsp;GRAND</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
        >
          <X size={26} strokeWidth={1.25} />
        </button>
      </div>

      <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center">
        <ul className="container-lux space-y-7">
          <li>
            <Link
              to="/"
              onClick={onClose}
              className="font-serif text-4xl font-light transition-colors hover:text-gold"
            >
              Home
            </Link>
          </li>
          {NAV_LINKS.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                onClick={onClose}
                className="font-serif text-4xl font-light transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/booking"
              onClick={onClose}
              className="font-serif text-4xl font-light text-gold transition-colors hover:text-gold-light"
            >
              Book Your Stay
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              onClick={onClose}
              className="font-serif text-4xl font-light transition-colors hover:text-gold"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>

      <div className="container-lux space-y-3 pb-10 text-sm text-ivory/60">
        <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-gold">
          <Phone size={15} strokeWidth={1.5} /> {SITE.phone}
        </a>
        <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-gold">
          <Mail size={15} strokeWidth={1.5} /> {SITE.email}
        </a>
      </div>
    </div>
  );
}
