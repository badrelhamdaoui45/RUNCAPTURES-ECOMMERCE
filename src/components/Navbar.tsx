import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onFilterSelect: (category: 'all' | 'watches' | 'accessories') => void;
}

export function Navbar({ cartCount, onOpenCart, onFilterSelect }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (category?: 'all' | 'watches' | 'accessories') => {
    if (category) onFilterSelect(category);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/8 bg-[#F7F7F5]/90 backdrop-blur-md">
      {/* Top utility strip */}
      <div className="bg-[#0B0C0E] px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.12em] text-white/85 uppercase">
        Free express courier over $250 &middot; 30-day road &amp; trail guarantee &middot; Code{' '}
        <span className="font-mono-tabular text-[#FF4D00]">RUN10</span> for 10% off
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-[#0B0C0E]"
          aria-label="RUN CAPTURES Home"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-md bg-[#0B0C0E] transition-transform group-hover:scale-105">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-white" />
            <span className="absolute h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
          </span>
          <span className="font-['Space_Grotesk'] text-base font-bold tracking-[0.14em] uppercase">
            RUN CAPTURES
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <a
            href="#catalog"
            onClick={() => handleNavClick('watches')}
            className="text-sm font-medium text-[#0B0C0E]/75 transition-colors hover:text-[#0B0C0E]"
          >
            Watches
          </a>
          <a
            href="#catalog"
            onClick={() => handleNavClick('accessories')}
            className="text-sm font-medium text-[#0B0C0E]/75 transition-colors hover:text-[#0B0C0E]"
          >
            Straps &amp; Sensors
          </a>
          <a
            href="#engineering"
            className="text-sm font-medium text-[#0B0C0E]/75 transition-colors hover:text-[#0B0C0E]"
          >
            Engineering
          </a>
          <a
            href="#compare"
            className="text-sm font-medium text-[#0B0C0E]/75 transition-colors hover:text-[#0B0C0E]"
          >
            Compare
          </a>
          <a
            href="#visit-us"
            className="text-sm font-medium text-[#0B0C0E]/75 transition-colors hover:text-[#0B0C0E]"
          >
            Visit Us
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-4 py-2 text-xs font-semibold tracking-wider text-[#0B0C0E] uppercase transition-all hover:border-black/30 hover:shadow-xs cursor-pointer"
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
            <span>Bag</span>
            <span className="font-mono-tabular inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0B0C0E] px-1.5 text-[11px] font-semibold text-white">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#0B0C0E] md:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-black/8 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <a
              href="#catalog"
              onClick={() => handleNavClick('watches')}
              className="py-1.5 text-sm font-medium text-[#0B0C0E]"
            >
              Watches
            </a>
            <a
              href="#catalog"
              onClick={() => handleNavClick('accessories')}
              className="py-1.5 text-sm font-medium text-[#0B0C0E]"
            >
              Straps &amp; Sensors
            </a>
            <a
              href="#engineering"
              onClick={() => handleNavClick()}
              className="py-1.5 text-sm font-medium text-[#0B0C0E]"
            >
              Engineering
            </a>
            <a
              href="#compare"
              onClick={() => handleNavClick()}
              className="py-1.5 text-sm font-medium text-[#0B0C0E]"
            >
              Compare Models
            </a>
            <a
              href="#visit-us"
              onClick={() => handleNavClick()}
              className="py-1.5 text-sm font-medium text-[#0B0C0E]"
            >
              Visit Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

