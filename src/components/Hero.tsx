import { ArrowRight, Compass, Gauge, Play, ShieldCheck } from 'lucide-react';
import type { Product } from '../types';

interface HeroProps {
  featuredWatch: Product;
  onQuickAddFeatured: () => void;
  onInspectFeatured: () => void;
}

export function Hero({
  featuredWatch,
  onQuickAddFeatured,
  onInspectFeatured,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-black/8 bg-[#F7F7F5]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Copy column */}
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#0B0C0E] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#FF4D00]" />
            Series 01 &middot; Now Shipping
          </div>

          <h1 className="text-4xl leading-[1.03] font-bold tracking-tight text-[#0B0C0E] sm:text-5xl lg:text-[3.75rem]">
            Precision on the wrist.
            <span className="block text-[#0B0C0E]/45">Clarity on the run.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#0B0C0E]/70 sm:text-lg">
            Ultralight Grade 5 titanium running instruments engineered for sub-second
            GPS lock, effortless glanceability at threshold pace, and multi-week
            autonomy.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onQuickAddFeatured}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0B0C0E] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#FF4D00] cursor-pointer"
            >
              <span>Shop {featuredWatch.name} — ${featuredWatch.price}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onInspectFeatured}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B0C0E] transition-colors hover:border-black/40 cursor-pointer"
            >
              Explore Specs
            </button>

            <a
              href="#film"
              className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-transparent px-5 py-3.5 text-sm font-semibold text-[#0B0C0E] transition-colors hover:bg-white"
            >
              <Play className="h-3.5 w-3.5 fill-[#FF4D00] text-[#FF4D00]" />
              Watch Film
            </a>
          </div>

          {/* Minimal telemetry strip */}
          <div className="mt-12 grid grid-cols-3 gap-4 border-t border-black/10 pt-6">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-[#0B0C0E]/50 uppercase">
                <Gauge className="h-3.5 w-3.5 text-[#FF4D00]" />
                Mass
              </div>
              <p className="font-mono-tabular mt-1 text-xl font-semibold text-[#0B0C0E]">
                39 g
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-[#0B0C0E]/50 uppercase">
                <Compass className="h-3.5 w-3.5 text-[#FF4D00]" />
                Dual-Band
              </div>
              <p className="font-mono-tabular mt-1 text-xl font-semibold text-[#0B0C0E]">
                45 hrs
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-[#0B0C0E]/50 uppercase">
                <ShieldCheck className="h-3.5 w-3.5 text-[#FF4D00]" />
                Crystal
              </div>
              <p className="font-mono-tabular mt-1 text-xl font-semibold text-[#0B0C0E]">
                100 m
              </p>
            </div>
          </div>
        </div>

        {/* Visual showcase */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-black/8 bg-[#EFECE6] shadow-sm">
            <img
              src="/images/hero-apex.jpg"
              alt="RUN CAPTURES RC-01 APEX titanium running GPS watch"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-2xl border border-white/25 bg-[#0B0C0E]/82 px-4 py-3 text-white backdrop-blur-md sm:left-auto sm:min-w-[270px]">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                  Flagship Instrument
                </p>
                <p className="font-['Space_Grotesk'] text-sm font-semibold">
                  RC-01 APEX &middot; Titanium
                </p>
              </div>
              <span className="font-mono-tabular rounded-full bg-[#FF4D00] px-2.5 py-1 text-xs font-semibold text-white">
                $449
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
