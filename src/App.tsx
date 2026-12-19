import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ComparisonSection } from './components/ComparisonSection';
import { EditorialBanner } from './components/EditorialBanner';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { type CategoryFilter, ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WatchFilmSection } from './components/WatchFilmSection';
import { PRODUCTS } from './data/products';
import type { CartItem, Product, WatchVariant } from './types';

const CART_STORAGE_KEY = 'run_captures_cart_v1';

export function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [promoApplied, setPromoApplied] = useState(false);
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [detailState, setDetailState] = useState<{
    product: Product | null;
    variant?: WatchVariant;
  }>({ product: null });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  }, [cart]);

  const watches = useMemo(
    () =>
      PRODUCTS.filter((p) => p.category === 'watches').sort(
        (a, b) => a.price - b.price
      ),
    []
  );

  const featuredWatch = PRODUCTS[0]; // RC-01 APEX

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (
    product: Product,
    variant: WatchVariant,
    size: string
  ) => {
    const key = `${product.id}__${variant.id}__${size}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          productName: product.name,
          variantId: variant.id,
          variantName: variant.name,
          size,
          price: product.price,
          image: variant.image,
          quantity: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleApplyPromo = (code: string) => {
    if (code.toUpperCase() === 'RUN10') {
      setPromoApplied(true);
      return true;
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#0B0C0E]">
      <Navbar
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        onFilterSelect={(category) => setActiveFilter(category)}
      />

      <main>
        <Hero
          featuredWatch={featuredWatch}
          onQuickAddFeatured={() =>
            handleAddToCart(
              featuredWatch,
              featuredWatch.variants[0],
              featuredWatch.sizes[0]
            )
          }
          onInspectFeatured={() =>
            setDetailState({
              product: featuredWatch,
              variant: featuredWatch.variants[0],
            })
          }
        />

        <ProductCatalog
          products={PRODUCTS}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectProduct={(product, variant) =>
            setDetailState({ product, variant })
          }
          onAddToCart={handleAddToCart}
        />

        <WatchFilmSection
          featuredWatch={featuredWatch}
          onQuickAddFeatured={() =>
            handleAddToCart(
              featuredWatch,
              featuredWatch.variants[0],
              featuredWatch.sizes[0]
            )
          }
          onInspectFeatured={() =>
            setDetailState({
              product: featuredWatch,
              variant: featuredWatch.variants[0],
            })
          }
        />

        <EditorialBanner />

        <ComparisonSection
          watches={watches}
          onQuickAdd={(watch) =>
            handleAddToCart(watch, watch.variants[0], watch.sizes[0])
          }
        />
      </main>

      <Footer />

      <ProductDetailModal
        key={detailState.product ? `${detailState.product.id}-${detailState.variant?.id ?? ''}` : 'closed'}
        product={detailState.product}
        initialVariant={detailState.variant}
        onClose={() => setDetailState({ product: null })}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        promoApplied={promoApplied}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={() => setPromoApplied(false)}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        promoApplied={promoApplied}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderComplete={() => {
          setCart([]);
          setPromoApplied(false);
        }}
      />
    </div>
  );
}

export default App;
