import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube, Send } from 'lucide-react';
import { useState } from 'react';
import { NAV_LINKS, SITE } from '../../data/site';

const SOCIALS = [
  { label: 'Instagram', icon: Instagram },
  { label: 'Facebook', icon: Facebook },
  { label: 'Twitter', icon: Twitter },
  { label: 'YouTube', icon: Youtube },
];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-charcoal text-ivory/70">
      <div className="container-lux grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        {/* Brand */}
        <div>
          <Link to="/" className="font-serif text-2xl tracking-[0.28em] text-ivory">
            AURELIA&nbsp;GRAND
          </Link>
          <p className="mt-1 text-[9px] uppercase tracking-[0.35em] text-gold">{SITE.tagline}</p>
          <p className="mt-5 text-sm leading-relaxed">{SITE.description}</p>
          <div className="mt-6 flex gap-4">
            {SOCIALS.map(({ label, icon: Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={`${label} (demo link)`}
                className="flex h-9 w-9 items-center justify-center border border-ivory/20 transition-colors hover:border-gold hover:text-gold"
              >
                <Icon size={15} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <nav aria-label="Footer">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.3em] text-ivory">Explore</h3>
          <ul className="mt-6 space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="transition-colors hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/booking" className="transition-colors hover:text-gold">
                Booking
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-gold">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="text-[11px] font-medium uppercase tracking-[0.3em] text-ivory">Contact</h3>
          <ul className="mt-6 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold" />
              <span>
                {SITE.address[0]}
                <br />
                {SITE.address[1]}
              </span>
            </li>
            <li>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 transition-colors hover:text-gold">
                <Phone size={15} strokeWidth={1.5} className="shrink-0 text-gold" />
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 transition-colors hover:text-gold">
                <Mail size={15} strokeWidth={1.5} className="shrink-0 text-gold" />
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-[11px] font-medium uppercase tracking-[0.3em] text-ivory">The Aurelia Letter</h3>
          <p className="mt-6 text-sm leading-relaxed">
            Seasonal notes from the house — offers, tables and tides. Demonstration only.
          </p>
          {subscribed ? (
            <p className="mt-5 border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold-light">
              Thank you — subscription recorded for demonstration purposes only.
            </p>
          ) : (
            <form
              className="mt-5 flex"
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Your email address"
                className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex items-center justify-center bg-gold px-4 text-charcoal transition-colors hover:bg-gold-dark hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <Send size={15} strokeWidth={1.5} />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-lux flex flex-col items-center justify-between gap-3 py-6 text-[11px] tracking-wide text-ivory/45 md:flex-row">
          <p>© 2026 AURELIA GRAND Hotel &amp; Spa. A fictional hotel.</p>
          <p className="text-center md:text-right">{SITE.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
