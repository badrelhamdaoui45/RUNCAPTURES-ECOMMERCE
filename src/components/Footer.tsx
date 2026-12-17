import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-black/10 bg-[#0B0C0E] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-7 w-7 items-center justify-center rounded-md bg-white">
                <span className="h-3.5 w-3.5 rounded-full border-2 border-[#0B0C0E]" />
                <span className="absolute h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
              </span>
              <span className="font-['Space_Grotesk'] text-base font-bold tracking-[0.14em] uppercase">
                RUN CAPTURES
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Precision GPS running instruments crafted for athletes who measure progress
              in quiet consistency.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6 max-w-sm">
              <label className="mb-2 block text-xs font-semibold tracking-wider text-white/60 uppercase">
                Firmware &amp; Drop Dispatches
              </label>
              {subscribed ? (
                <div className="flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-300">
                  <Check className="h-4 w-4" />
                  You&apos;re on the RUN CAPTURES dispatch list.
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white placeholder:text-white/40 outline-none focus:border-white/40"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF4D00] text-white transition-colors hover:bg-[#E04300] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-white/50 uppercase">
                Instruments
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a href="#catalog" className="hover:text-white">
                    RC-01 APEX
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="hover:text-white">
                    RC-01 PACE
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="hover:text-white">
                    RC-02 TRAIL PRO
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="hover:text-white">
                    Straps &amp; Sensors
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-white/50 uppercase">
                Support
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a href="#compare" className="hover:text-white">
                    Watch Comparison
                  </a>
                </li>
                <li>
                  <a href="#engineering" className="hover:text-white">
                    GPS Architecture
                  </a>
                </li>
                <li>
                  <a href="#visit-us" className="hover:text-white">
                    Flagship Stores
                  </a>
                </li>
                <li>
                  <span className="text-white/60">2-Year Warranty</span>
                </li>
                <li>
                  <span className="text-white/60">30-Day Trial Returns</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-white/50 uppercase">
                Integrations
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                <li>Strava Auto-Sync</li>
                <li>TrainingPeaks</li>
                <li>Apple Health</li>
                <li>GPX / FIT Export</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
          <p>&copy; 2026 RUN CAPTURES. All rights reserved.</p>
          <p className="font-mono-tabular">DESIGNED FOR DISTANCE &middot; USD ($)</p>
        </div>
      </div>
    </footer>
  );
}

