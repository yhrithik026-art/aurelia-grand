import { NavLink, Link } from 'react-router-dom';
import { Phone, Menu } from 'lucide-react';
import { useState } from 'react';
import { NAV_LINKS, SITE } from '../../data/site';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { MobileMenu } from './MobileMenu';

/**
 * Fixed navigation — transparent over dark heroes, ivory/blurred after
 * scroll. Centered wordmark on desktop, hamburger below `lg`.
 */
export function Navbar() {
  const scrolled = useScrollPosition(40);
  const [menuOpen, setMenuOpen] = useState(false);

  const textColor = scrolled ? 'text-charcoal' : 'text-ivory';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-ivory/95 shadow-sm backdrop-blur-md' : 'bg-transparent'
        } ${textColor}`}
      >
        <div className="container-lux flex h-20 items-center justify-between">
          {/* Mobile: hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="flex items-center gap-2 p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold lg:hidden"
          >
            <Menu size={22} strokeWidth={1.5} />
            <span className="sr-only">Menu</span>
          </button>

          {/* Wordmark */}
          <Link
            to="/"
            className="group flex flex-col items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold lg:items-start"
            aria-label="Aurelia Grand — home"
          >
            <span className="font-serif text-xl tracking-[0.28em] md:text-2xl">
              AURELIA&nbsp;GRAND
            </span>
            <span className={`mt-0.5 text-[9px] uppercase tracking-[0.35em] ${scrolled ? 'text-charcoal/50' : 'text-ivory/70'}`}>
              {SITE.tagline}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 hover:text-gold ${
                        isActive ? 'text-gold' : ''
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: phone + book */}
          <div className="hidden items-center gap-6 lg:flex">
            <a
              href={`tel:${SITE.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-[11px] tracking-[0.15em] transition-colors hover:text-gold"
            >
              <Phone size={14} strokeWidth={1.5} />
              <span>{SITE.phone}</span>
            </a>
            <Link
              to="/booking"
              className={`inline-flex items-center px-7 py-3 text-[11px] font-medium uppercase tracking-[0.22em] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                scrolled
                  ? 'bg-gold text-charcoal hover:bg-gold-dark hover:text-white'
                  : 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal'
              }`}
            >
              Book Now
            </Link>
          </div>

          {/* Mobile: book link placeholder keeps layout symmetric */}
          <Link
            to="/booking"
            className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold lg:hidden"
          >
            Book
          </Link>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
