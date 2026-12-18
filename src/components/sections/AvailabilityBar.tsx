import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Minus, Plus, Search, Users } from 'lucide-react';
import { addDaysISO, nightsBetween, todayISO } from '../../utils/dates';

/** Overlapping availability search bar — routes to the demo booking flow. */
export function AvailabilityBar() {
  const navigate = useNavigate();
  const today = todayISO();
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [adults, setAdults] = useState(2);
  const [error, setError] = useState('');

  const handleCheckin = (value: string) => {
    setCheckin(value);
    setError('');
    if (value && (!checkout || nightsBetween(value, checkout) < 1)) {
      setCheckout(addDaysISO(value, 1));
    }
  };

  const submit = () => {
    if (!checkin || !checkout) {
      setError('Please select your check-in and check-out dates.');
      return;
    }
    if (nightsBetween(checkin, checkout) < 1) {
      setError('Check-out must be at least one night after check-in.');
      return;
    }
    setError('');
    navigate(`/booking?checkin=${checkin}&checkout=${checkout}&adults=${adults}`);
  };

  const fieldLabel = 'mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-charcoal/60';
  const fieldInput =
    'w-full border border-charcoal/15 bg-ivory px-4 py-3 text-sm text-charcoal focus:border-gold focus:outline-none';

  return (
    <section id="availability" aria-label="Check availability" className="relative z-20 px-5 lg:px-8">
      <div className="mx-auto -mt-20 max-w-5xl bg-white p-6 shadow-bar md:p-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1fr_170px_auto] lg:items-end"
          noValidate
        >
          <div>
            <label htmlFor="av-checkin" className={fieldLabel}>
              <CalendarDays size={12} className="mr-1.5 inline text-gold-dark" /> Check-in
            </label>
            <input
              id="av-checkin"
              type="date"
              min={today}
              value={checkin}
              onChange={(e) => handleCheckin(e.target.value)}
              className={fieldInput}
            />
          </div>

          <div>
            <label htmlFor="av-checkout" className={fieldLabel}>
              <CalendarDays size={12} className="mr-1.5 inline text-gold-dark" /> Check-out
            </label>
            <input
              id="av-checkout"
              type="date"
              min={checkin ? addDaysISO(checkin, 1) : today}
              value={checkout}
              onChange={(e) => {
                setCheckout(e.target.value);
                setError('');
              }}
              className={fieldInput}
            />
          </div>

          <div>
            <span id="av-guests-label" className={fieldLabel}>
              <Users size={12} className="mr-1.5 inline text-gold-dark" /> Guests
            </span>
            <div
              role="group"
              aria-labelledby="av-guests-label"
              className="flex items-center justify-between border border-charcoal/15 bg-ivory px-2 py-1.5"
            >
              <button
                type="button"
                aria-label="Remove one guest"
                onClick={() => setAdults((a) => Math.max(1, a - 1))}
                className="p-1.5 text-charcoal/50 transition-colors hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <Minus size={14} />
              </button>
              <span aria-live="polite" className="text-sm">
                {adults} {adults === 1 ? 'Guest' : 'Guests'}
              </span>
              <button
                type="button"
                aria-label="Add one guest"
                onClick={() => setAdults((a) => Math.min(6, a + 1))}
                className="p-1.5 text-charcoal/50 transition-colors hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 bg-gold px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-charcoal transition-all duration-300 hover:bg-gold-dark hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Search size={14} strokeWidth={1.5} />
            Check Availability
          </button>
        </form>
        <p aria-live="assertive" className="mt-3 min-h-[18px] text-xs text-[#B4443C]">
          {error}
        </p>
        <p className="text-[11px] text-charcoal/40">
          Demonstration search — availability shown later is sample data only.
        </p>
      </div>
    </section>
  );
}
