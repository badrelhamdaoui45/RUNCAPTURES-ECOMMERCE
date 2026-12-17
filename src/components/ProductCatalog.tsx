import { useMemo, useState } from 'react';
import type { Product, WatchVariant } from '../types';
import { ProductCard } from './ProductCard';

export type CategoryFilter = 'all' | 'watches' | 'accessories';
type SortOption = 'featured' | 'price-asc' | 'weight-asc';

interface ProductCatalogProps {
  products: Product[];
  activeFilter: CategoryFilter;
  onFilterChange: (filter: CategoryFilter) => void;
  onSelectProduct: (product: Product, variant: WatchVariant) => void;
  onAddToCart: (product: Product, variant: WatchVariant, size: string) => void;
}

export function ProductCatalog({
  products,
  activeFilter,
  onFilterChange,
  onSelectProduct,
  onAddToCart,
}: ProductCatalogProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const base =
      activeFilter === 'all'
        ? products
        : products.filter((p) => p.category === activeFilter);

    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'weight-asc') {
      return [...base].sort((a, b) => a.weightGrams - b.weightGrams);
    }
    return base;
  }, [products, activeFilter, sortBy]);

  const filterTabs: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'All Gear' },
    { id: 'watches', label: 'Running Watches' },
    { id: 'accessories', label: 'Straps & Sensors' },
  ];

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex flex-col justify-between gap-6 border-b border-black/8 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#FF4D00] uppercase">
            Lineup
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#0B0C0E] sm:text-4xl">
            Built for every kilometer.
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Category pills */}
          <div className="inline-flex rounded-full border border-black/10 bg-white p-1">
            {filterTabs.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onFilterChange(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B0C0E] text-white'
                      : 'text-[#0B0C0E]/65 hover:text-[#0B0C0E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Sort selector */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold text-[#0B0C0E] outline-none focus:border-black/30 cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Sort: Price (Low to High)</option>
            <option value="weight-asc">Sort: Lightest First</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelectProduct={onSelectProduct}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}
