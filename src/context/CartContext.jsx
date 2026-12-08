import React, { createContext, useContext, useState } from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { formatPrice } from '../data/akwaData';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [currency, setCurrency] = useState('NGN');
  const [items, setItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addItem = (item) => {
    setItems((prev) => [...prev, { ...item, uid: `${Date.now()}-${Math.random()}` }]);
    setCartOpen(true);
  };

  const removeItem = (uid) => {
    setItems((prev) => prev.filter((i) => i.uid !== uid));
  };

  const subtotalUsd = items.reduce((sum, i) => sum + i.priceUsd, 0);

  return (
    <CartContext.Provider
      value={{ currency, setCurrency, items, addItem, removeItem, cartOpen, setCartOpen, subtotalUsd }}
    >
      {children}
      {/* Slide-over Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="fixed inset-0 bg-black/60" onClick={() => setCartOpen(false)} />
          <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white text-black shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E7E7E7] px-6 py-5">
              <div className="flex items-center gap-2 font-display text-xl font-bold uppercase tracking-wide">
                <ShoppingBag className="h-5 w-5" />
                <span>Your Bag ({items.length})</span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1 text-black hover:text-[#FF6900] transition-colors cursor-pointer"
                aria-label="Close cart"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <p className="text-sm text-[#6D6D6D] py-12 text-center">
                  Your Akwa United bag is empty.
                </p>
              ) : (
                items.map((item) => (
                  <div key={item.uid} className="flex gap-4 border-b border-[#E7E7E7] pb-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-24 w-20 bg-[#F2F2F2] object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-lg font-bold uppercase leading-tight">
                        {item.title}
                      </h4>
                      {item.meta && (
                        <p className="mt-1 text-xs text-[#6D6D6D]">{item.meta}</p>
                      )}
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm font-bold">
                          {formatPrice(item.priceUsd, currency)}
                        </span>
                        <button
                          onClick={() => removeItem(item.uid)}
                          className="text-[#6D6D6D] hover:text-black cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E7E7E7] bg-[#F5F5F5] px-6 py-5">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display text-lg font-bold uppercase">Subtotal</span>
                  <span className="text-lg font-bold">{formatPrice(subtotalUsd, currency)}</span>
                </div>
                <button
                  onClick={() => {
                    alert('Checkout preview: Ready for Paystack (NGN) & Stripe (USD/GBP/EUR) integration.');
                  }}
                  className="w-full bg-black py-4 font-display text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#FF6900] cursor-pointer"
                >
                  Proceed to Checkout
                </button>
                <p className="mt-2 text-center text-[11px] text-[#6D6D6D]">
                  Ships to Uyo, Lagos, Abuja, UK, US &amp; Europe
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
