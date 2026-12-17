import { Check, Plus, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import type { Product, WatchVariant } from '../types';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product, variant: WatchVariant) => void;
  onAddToCart: (product: Product, variant: WatchVariant, size: string) => void;
}

export function ProductCard({
  product,
  onSelectProduct,
  onAddToCart,
}: ProductCardProps) {
  const [selectedVariant, setSelectedVariant] = useState<WatchVariant>(
    product.variants[0]
  );
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedVariant, product.sizes[0]);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      onClick={() => onSelectProduct(product, selectedVariant)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-black/8 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-black/20 hover:shadow-md"
    >
      {/* Studio packshot stage */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F1F1EE]">
        <img
          src={selectedVariant.image}
          alt={`${product.name} — ${selectedVariant.name}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />

        {product.badge && (
          <span className="absolute top-3.5 left-3.5 rounded-full bg-[#0B0C0E] px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-white uppercase">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct(product, selectedVariant);
          }}
          aria-label={`View details for ${product.name}`}
          className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#0B0C0E] opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100 hover:bg-white cursor-pointer"
        >
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      {/* Product info */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold tracking-tight text-[#0B0C0E]">
                {product.name}
              </h3>
              <p className="mt-0.5 text-sm text-[#0B0C0E]/60">{product.subtitle}</p>
            </div>
            <span className="font-mono-tabular text-base font-semibold text-[#0B0C0E]">
              ${product.price}
            </span>
          </div>

          {/* Compact telemetry chips */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            <span className="font-mono-tabular rounded-md bg-[#F4F4F2] px-2 py-0.5 text-[11px] font-medium text-[#0B0C0E]/75">
              {product.weightGrams}g
            </span>
            {product.batteryHours && (
              <span className="font-mono-tabular rounded-md bg-[#F4F4F2] px-2 py-0.5 text-[11px] font-medium text-[#0B0C0E]/75">
                {product.batteryHours}
              </span>
            )}
          </div>
        </div>

        {/* Variants + Quick Add */}
        <div className="mt-5 flex items-center justify-between border-t border-black/6 pt-4">
          <div className="flex items-center gap-2" role="group" aria-label="Color options">
            {product.variants.map((variant) => {
              const active = variant.id === selectedVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  title={variant.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedVariant(variant);
                  }}
                  className={`relative h-5 w-5 rounded-full transition-transform cursor-pointer ${
                    active ? 'ring-2 ring-[#0B0C0E] ring-offset-2 scale-105' : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{
                    background: variant.secondaryHex
                      ? `linear-gradient(135deg, ${variant.swatchHex} 55%, ${variant.secondaryHex} 55%)`
                      : variant.swatchHex,
                  }}
                  aria-label={variant.name}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-[#0B0C0E] text-white hover:bg-[#FF4D00]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Add to Bag
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
