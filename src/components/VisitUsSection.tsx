import { CalendarCheck, Clock, MapPin, Navigation, Phone, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface BoutiqueLocation {
  id: string;
  city: string;
  label: string;
  address: string;
  hours: string;
  phone: string;
  stockNote: string;
  services: string[];
}

const BOUTIQUES: BoutiqueLocation[] = [
  {
    id: 'boulder',
    city: 'Boulder',
    label: 'Flagship Timing Lab',
    address: '1428 Pearl St, Suite 102, Boulder, CO 80302',
    hours: 'Mon–Sun · 09:00 – 19:00',
    phone: '+1 (303) 555-0194',
    stockNote: 'All RC-01 & RC-02 models in stock for same-day pickup',
    services: [
      '20-min outdoor GPS lock & pace walk-test',
      'Complimentary 22mm Aero & Fluoro strap fitting',
      'Instant Strava & chest HR pod pairing',
    ],
  },
  {
    id: 'chamonix',
    city: 'Chamonix',
    label: 'Alpine Outpost',
    address: '84 Rue du Dr Paccard, 74400 Chamonix-Mont-Blanc',
    hours: 'Mon–Sun · 08:30 – 19:30',
    phone: '+33 4 50 55 01 42',
    stockNote: 'RC-02 Trail Pro & offline topo preload station ready',
    services: [
      'Preloaded Mont-Blanc & UTMB GPX route transfer',
      'Barometric altimeter calibration desk',
      'Glove-fit crown & alpine nylon strap sizing',
    ],
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    label: 'Aoyama Studio',
    address: '5-7-21 Minami-Aoyama, Minato-ku, Tokyo 107-0062',
    hours: 'Tue–Sun · 11:00 – 20:00',
    phone: '+81 3-5555-0188',
    stockNote: 'Full Series 01 showcase & custom strap bar',
    services: [
      'Track mode 400m calibration consultation',
      'Side-by-side 34g vs 39g wrist weight comparison',
      'Express firmware setup & titanium care',
    ],
  },
];

export function VisitUsSection() {
  const [selectedCityId, setSelectedCityId] = useState<string>(BOUTIQUES[0].id);
  const [storeView, setStoreView] = useState<'exterior' | 'interior'>('exterior');
  const [showBooking, setShowBooking] = useState(false);
  const [watchInterest, setWatchInterest] = useState('RC-01 APEX ($449)');
  const [timeSlot, setTimeSlot] = useState('Morning · 10:00');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  const activeBoutique =
    BOUTIQUES.find((b) => b.id === selectedCityId) ?? BOUTIQUES[0];

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorEmail.trim()) return;
    setBookingCode(`RC-FIT-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <section
      id="visit-us"
      className="border-t border-black/8 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-black/8 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#FF4D00] uppercase">
              Physical Retail &amp; Fitting Labs
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#0B0C0E] sm:text-4xl">
              Visit us in person.
            </h2>
          </div>

          {/* City tabs */}
          <div className="inline-flex flex-wrap rounded-full border border-black/10 bg-[#F7F7F5] p-1">
            {BOUTIQUES.map((boutique) => {
              const active = boutique.id === activeBoutique.id;
              return (
                <button
                  key={boutique.id}
                  type="button"
                  onClick={() => {
                    setSelectedCityId(boutique.id);
                    setBookingCode(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B0C0E] text-white'
                      : 'text-[#0B0C0E]/65 hover:text-[#0B0C0E]'
                  }`}
                >
                  {boutique.city}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Flagship Boutique Showcase Visual */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-[#EFECE6] shadow-sm">
              <img
                src={
                  storeView === 'exterior'
                    ? '/images/store-outdoor.jpg'
                    : '/images/flagship-store.jpg'
                }
                alt={
                  storeView === 'exterior'
                    ? 'RUN CAPTURES outdoor flagship storefront showing architectural fascia signage and window watch displays'
                    : 'RUN CAPTURES flagship interior fitting gallery showcasing RC-01 and RC-02 running watches'
                }
                className="aspect-[16/11] w-full object-cover transition-opacity duration-300"
                loading="lazy"
              />
              <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 rounded-full border border-white/25 bg-[#0B0C0E]/85 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>
                    {activeBoutique.city} Store &middot; {activeBoutique.label}
                  </span>
                </div>

                <div className="inline-flex rounded-full border border-white/25 bg-[#0B0C0E]/85 p-1 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setStoreView('exterior')}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      storeView === 'exterior'
                        ? 'bg-[#FF4D00] text-white'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    Storefront
                  </button>
                  <button
                    type="button"
                    onClick={() => setStoreView('interior')}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      storeView === 'interior'
                        ? 'bg-[#FF4D00] text-white'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    Inside Lab
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Store Details + In-Store Fitting Reservation */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-black/8 bg-[#F7F7F5] p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.14em] text-[#FF4D00] uppercase">
                  {activeBoutique.label}
                </span>
                <span className="font-mono-tabular rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B0C0E]">
                  In Stock
                </span>
              </div>

              <h3 className="mt-2 text-2xl font-bold text-[#0B0C0E]">
                RUN CAPTURES &mdash; {activeBoutique.city}
              </h3>

              <p className="mt-2 text-sm text-[#0B0C0E]/70">
                Try the 34g carbon and 39g titanium chassis side by side on your wrist, test
                strap ergonomics, and pick up your watch ready to run.
              </p>

              <dl className="mt-6 space-y-3 border-t border-black/8 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
                  <div>
                    <dt className="sr-only">Address</dt>
                    <dd className="font-medium text-[#0B0C0E]">{activeBoutique.address}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
                  <div>
                    <dt className="sr-only">Hours</dt>
                    <dd className="font-mono-tabular text-xs font-medium text-[#0B0C0E]/80">
                      {activeBoutique.hours}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
                  <div>
                    <dt className="sr-only">Phone</dt>
                    <dd className="font-mono-tabular text-xs font-medium text-[#0B0C0E]/80">
                      {activeBoutique.phone}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 rounded-2xl bg-white p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#0B0C0E]/60 uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF4D00]" />
                  In-Store Experience
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[#0B0C0E]/75">
                  {activeBoutique.services.map((service) => (
                    <li key={service} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#FF4D00]" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Booking Toggle / Form */}
              {!showBooking ? (
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowBooking(true);
                      setBookingCode(null);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0B0C0E] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#FF4D00] cursor-pointer"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Book In-Store Wrist Fitting
                  </button>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      activeBoutique.address
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-3 text-xs font-semibold text-[#0B0C0E] hover:border-black/40"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Directions
                  </a>
                </div>
              ) : bookingCode ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
                  <p className="font-bold">
                    Fitting Reserved &middot;{' '}
                    <span className="font-mono-tabular">{bookingCode}</span>
                  </p>
                  <p className="mt-1">
                    {activeBoutique.city} Lab ({timeSlot}) &mdash; {watchInterest} held for{' '}
                    <span className="font-medium">{visitorEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowBooking(false);
                      setBookingCode(null);
                      setVisitorEmail('');
                    }}
                    className="mt-2 font-semibold underline cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleBookSubmit}
                  className="mt-6 space-y-3 rounded-2xl border border-black/10 bg-white p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0B0C0E]">
                      Reserve {activeBoutique.city} Fitting
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowBooking(false)}
                      className="text-[11px] font-medium text-[#0B0C0E]/55 hover:text-[#0B0C0E] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={watchInterest}
                      onChange={(e) => setWatchInterest(e.target.value)}
                      aria-label="Select watch to try on"
                      className="rounded-xl border border-black/12 bg-[#F7F7F5] px-2.5 py-2 text-xs text-[#0B0C0E] outline-none"
                    >
                      <option>RC-01 APEX ($449)</option>
                      <option>RC-01 PACE ($299)</option>
                      <option>RC-02 TRAIL PRO ($549)</option>
                    </select>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      aria-label="Select preferred time"
                      className="rounded-xl border border-black/12 bg-[#F7F7F5] px-2.5 py-2 text-xs text-[#0B0C0E] outline-none"
                    >
                      <option>Morning · 10:00</option>
                      <option>Midday · 13:30</option>
                      <option>Evening · 17:30</option>
                    </select>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={visitorEmail}
                      onChange={(e) => setVisitorEmail(e.target.value)}
                      placeholder="Your email for reservation pass"
                      className="flex-1 rounded-xl border border-black/12 px-3 py-2 text-xs outline-none focus:border-[#0B0C0E]"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-[#0B0C0E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#FF4D00] cursor-pointer"
                    >
                      Reserve
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

