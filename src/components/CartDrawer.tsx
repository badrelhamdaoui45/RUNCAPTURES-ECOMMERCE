import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  promoApplied: boolean;
  onApplyPromo: (code: string) => boolean;
  onRemovePromo: () => void;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  promoApplied,
  onApplyPromo,
  onRemovePromo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const totalAfterDiscount = subtotal - discount;
  const freeShippingThreshold = 250;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - totalAfterDiscount);
  const shippingFee = totalAfterDiscount === 0 || remainingForFreeShipping === 0 ? 0 : 15;
  const grandTotal = totalAfterDiscount + shippingFee;

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onApplyPromo(promoInput.trim());
    if (ok) {
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try RUN10 for 10% off.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/8 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-[#0B0C0E]" />
            <h2 className="text-base font-bold tracking-tight text-[#0B0C0E]">
              Your Gear Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#0B0C0E]/65 transition-colors hover:bg-black/5 hover:text-[#0B0C0E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="border-b border-black/6 bg-[#F7F7F5] px-6 py-3">
          <p className="text-xs font-medium text-[#0B0C0E]/75">
            {remainingForFreeShipping === 0 && items.length > 0
              ? 'Complimentary Express Courier Shipping unlocked.'
              : `Add $${remainingForFreeShipping.toFixed(0)} more for free express courier shipping.`}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
            <div
              className="h-full rounded-full bg-[#FF4D00] transition-all duration-300"
              style={{
                width: `${Math.min(100, (totalAfterDiscount / freeShippingThreshold) * 100)}%`,
              }}
            />
          </div>
        </div>

        {/* Item list */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F7F5] text-[#0B0C0E]/40">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-semibold text-[#0B0C0E]">Your bag is empty</p>
              <p className="mt-1 max-w-xs text-xs text-[#0B0C0E]/60">
                Explore the RC-01 Apex, RC-01 Pace, or RC-02 Trail Pro to start your setup.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-4 rounded-2xl border border-black/8 p-3.5"
                >
                  <img
                    src={item.image}
                    alt={item.productName}
                    className="h-20 w-20 shrink-0 rounded-xl bg-[#F1F1EE] object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-[#0B0C0E]">
                          {item.productName}
                        </h3>
                        <p className="text-xs text-[#0B0C0E]/60">{item.variantName}</p>
                        <p className="font-mono-tabular mt-0.5 text-[11px] text-[#0B0C0E]/50">
                          {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.productName}`}
                        className="text-[#0B0C0E]/40 transition-colors hover:text-[#FF4D00] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-black/12">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#0B0C0E]/70 hover:text-[#0B0C0E] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono-tabular px-2.5 text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#0B0C0E]/70 hover:text-[#0B0C0E] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-mono-tabular text-sm font-semibold text-[#0B0C0E]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary & checkout */}
        {items.length > 0 && (
          <div className="border-t border-black/10 bg-[#F7F7F5] px-6 py-5">
            {/* Promo code */}
            {!promoApplied ? (
              <form onSubmit={handlePromoSubmit} className="mb-4">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#0B0C0E]/45" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try RUN10)"
                      className="w-full rounded-full border border-black/12 bg-white py-2 pr-3 pl-8 text-xs text-[#0B0C0E] outline-none focus:border-black/35"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#0B0C0E] hover:border-black/40 cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="mt-1.5 text-[11px] text-[#FF4D00]">{promoError}</p>
                )}
              </form>
            ) : (
              <div className="mb-4 flex items-center justify-between rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-800">
                <span>Code RUN10 applied (-10%)</span>
                <button
                  type="button"
                  onClick={onRemovePromo}
                  className="text-emerald-700 underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            )}

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#0B0C0E]/65">
                <span>Subtotal</span>
                <span className="font-mono-tabular">${subtotal.toFixed(2)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-emerald-700">
                  <span>Promo (RUN10)</span>
                  <span className="font-mono-tabular">-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#0B0C0E]/65">
                <span>Express Courier</span>
                <span className="font-mono-tabular">
                  {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-black/10 pt-2 text-sm font-bold text-[#0B0C0E]">
                <span>Total</span>
                <span className="font-mono-tabular">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 w-full rounded-full bg-[#0B0C0E] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF4D00] cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
