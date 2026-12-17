import { CheckCircle2, Lock, X } from 'lucide-react';
import { useState } from 'react';
import type { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  promoApplied: boolean;
  onClose: () => void;
  onOrderComplete: () => void;
}

export function CheckoutModal({
  isOpen,
  items,
  promoApplied,
  onClose,
  onOrderComplete,
}: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postal, setPostal] = useState('');
  const [orderId, setOrderId] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const totalAfterDiscount = subtotal - discount;
  const shippingFee = totalAfterDiscount >= 250 || totalAfterDiscount === 0 ? 0 : 15;
  const grandTotal = totalAfterDiscount + shippingFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = `RC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderId(generated);
    onOrderComplete();
  };

  const handleCloseDone = () => {
    setOrderId(null);
    setName('');
    setEmail('');
    setAddress('');
    setCity('');
    setPostal('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={orderId ? handleCloseDone : onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={orderId ? handleCloseDone : onClose}
          aria-label="Close checkout"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full text-[#0B0C0E]/60 hover:bg-black/5 hover:text-[#0B0C0E] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {orderId ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-[#FF4D00] uppercase">
              Order Confirmed
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0B0C0E]">
              Ready for the start line.
            </h2>
            <p className="mt-2 text-sm text-[#0B0C0E]/70">
              Confirmation sent to <span className="font-medium text-[#0B0C0E]">{email}</span>.
              Your RUN CAPTURES shipment dispatches within 24 hours.
            </p>

            <div className="mt-6 rounded-2xl border border-black/8 bg-[#F7F7F5] p-4 text-left text-xs">
              <div className="flex justify-between py-1">
                <span className="text-[#0B0C0E]/60">Order Reference</span>
                <span className="font-mono-tabular font-semibold text-[#0B0C0E]">
                  {orderId}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#0B0C0E]/60">Recipient</span>
                <span className="font-medium text-[#0B0C0E]">{name}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#0B0C0E]/60">Destination</span>
                <span className="font-medium text-[#0B0C0E]">
                  {address}, {city} {postal}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseDone}
              className="mt-6 w-full rounded-full bg-[#0B0C0E] py-3.5 text-sm font-semibold text-white hover:bg-[#FF4D00] cursor-pointer"
            >
              Continue Exploring
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#FF4D00] uppercase">
                Express Checkout
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#0B0C0E]">
                Dispatch &amp; Summary
              </h2>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0B0C0E]/75">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full rounded-xl border border-black/12 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B0C0E]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0B0C0E]/75">
                    Email for Telemetry &amp; Tracking
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="runner@example.com"
                    className="w-full rounded-xl border border-black/12 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B0C0E]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0B0C0E]/75">
                  Shipping Address
                </label>
                <input
                  required
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="420 Stride Ave, Apt 4B"
                  className="w-full rounded-xl border border-black/12 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B0C0E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0B0C0E]/75">
                    City
                  </label>
                  <input
                    required
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Boulder"
                    className="w-full rounded-xl border border-black/12 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B0C0E]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0B0C0E]/75">
                    Postal Code
                  </label>
                  <input
                    required
                    type="text"
                    value={postal}
                    onChange={(e) => setPostal(e.target.value)}
                    placeholder="80302"
                    className="w-full rounded-xl border border-black/12 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B0C0E]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#F7F7F5] p-4">
              <div className="flex items-center justify-between text-xs text-[#0B0C0E]/65">
                <span>
                  {items.reduce((s, i) => s + i.quantity, 0)} item(s) &middot; Express Courier
                </span>
                <span className="font-mono-tabular">
                  {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-black/10 pt-2 text-base font-bold text-[#0B0C0E]">
                <span>Total Due</span>
                <span className="font-mono-tabular">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#0B0C0E] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF4D00] cursor-pointer"
            >
              <Lock className="h-4 w-4" />
              Complete Demo Order &mdash; ${grandTotal.toFixed(2)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
