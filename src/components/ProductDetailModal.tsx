import { Check, Package, Shield, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Product, WatchVariant } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  initialVariant?: WatchVariant;
  onClose: () => void;
  onAddToCart: (product: Product, variant: WatchVariant, size: string) => void;
}

export function ProductDetailModal({
  product,
  initialVariant,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<WatchVariant | null>(
    () => (product ? initialVariant ?? product.variants[0] : null)
  );
  const [selectedSize, setSelectedSize] = useState<string>(() =>
    product ? product.sizes[0] : ''
  );

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product || !selectedVariant) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl bg-white shadow-2xl md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B0C0E] shadow-xs transition-colors hover:bg-[#0B0C0E] hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left studio image */}
        <div className="flex items-center justify-center bg-[#F1F1EE] p-6 md:col-span-6">
          <img
            src={selectedVariant.image}
            alt={`${product.name} — ${selectedVariant.name}`}
            className="aspect-square w-full rounded-2xl object-cover"
          />
        </div>

        {/* Right configuration & specs */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#FF4D00] uppercase">
                RUN CAPTURES &middot; {product.category === 'watches' ? 'Instrument' : 'Accessory'}
              </span>
              <span className="font-mono-tabular text-xs font-medium text-[#0B0C0E]/55">
                {product.weightGrams}g
              </span>
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h2 className="text-2xl font-bold text-[#0B0C0E]">{product.name}</h2>
              <span className="font-mono-tabular text-2xl font-bold text-[#0B0C0E]">
                ${product.price}
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-[#0B0C0E]/65">{product.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#0B0C0E]/75">
              {product.description}
            </p>

            {/* Variant selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold tracking-wider text-[#0B0C0E]/60 uppercase">
                  Finish / Strap
                </span>
                <span className="font-medium text-[#0B0C0E]">{selectedVariant.name}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'border-[#0B0C0E] bg-[#0B0C0E] text-white'
                          : 'border-black/12 bg-white text-[#0B0C0E] hover:border-black/35'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{
                          background: variant.secondaryHex
                            ? `linear-gradient(135deg, ${variant.swatchHex} 55%, ${variant.secondaryHex} 55%)`
                            : variant.swatchHex,
                        }}
                      />
                      <span>{variant.name.split('/')[0].trim()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-5">
              <span className="text-xs font-semibold tracking-wider text-[#0B0C0E]/60 uppercase">
                Strap Fit
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`font-mono-tabular rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0B0C0E] bg-[#F7F7F5] text-[#0B0C0E]'
                          : 'border-black/10 text-[#0B0C0E]/65 hover:border-black/30'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key specs */}
            <div className="mt-6 border-t border-black/8 pt-4">
              <p className="text-xs font-semibold tracking-wider text-[#0B0C0E]/60 uppercase">
                Technical Specifications
              </p>
              <dl className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="border-b border-black/5 pb-1.5">
                    <dt className="text-[#0B0C0E]/50">{spec.label}</dt>
                    <dd className="font-mono-tabular mt-0.5 font-medium text-[#0B0C0E]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* In the box */}
            <div className="mt-4 rounded-xl bg-[#F7F7F5] p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#0B0C0E]/65 uppercase">
                <Package className="h-3.5 w-3.5 text-[#FF4D00]" />
                In the box
              </p>
              <ul className="mt-1.5 grid grid-cols-1 gap-1 text-xs text-[#0B0C0E]/75 sm:grid-cols-2">
                {product.inBox.map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <Check className="h-3 w-3 shrink-0 text-[#FF4D00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-black/8 pt-5">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedVariant, selectedSize);
                onClose();
              }}
              className="w-full rounded-full bg-[#0B0C0E] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF4D00] cursor-pointer"
            >
              Add to Bag &mdash; ${product.price}
            </button>
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#0B0C0E]/55">
              <Shield className="h-3.5 w-3.5" />
              2-year hardware warranty &middot; 30-day risk-free trial
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
