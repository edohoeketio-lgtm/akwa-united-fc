import React from 'react';
import { Link } from 'react-router-dom';
import { CURRENCIES } from '../data/akwaData';
import { useCart } from '../context/CartContext';

export function ShopFooter() {
  const { currency, setCurrency } = useCart();

  return (
    <footer role="contentinfo" className="bg-black text-white pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 pb-14 border-b border-white/15">
          {/* Col 1: Newsletter + Bio */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider mb-4">Newsletter</h3>
            <p className="text-xs text-white/70 mb-4 leading-relaxed">
              Get early access to 26/27 kit drops, Uyo pop-up events, and diaspora shipping promos.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Subscribed to Akwa United Official Store updates!');
              }}
              className="space-y-3"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                className="w-full bg-black border border-white/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#FF6900]"
              />
              <button
                type="submit"
                className="w-full bg-[#FF6900] py-3 font-display text-base font-bold uppercase tracking-wider text-white hover:bg-[#e05a00] transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Col 2: Help & Support */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider mb-4">Help &amp; Support</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><a href="#shipping" className="hover:text-white">Nigeria &amp; Diaspora Shipping</a></li>
              <li><a href="#returns" className="hover:text-white">Returns &amp; Exchanges</a></li>
              <li><a href="#sizing" className="hover:text-white">Size &amp; Fit Guide</a></li>
              <li><a href="#track" className="hover:text-white">Track Your Order</a></li>
              <li><a href="#contact" className="hover:text-white">Contact Support</a></li>
            </ul>
          </div>

          {/* Col 3: Policies */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider mb-4">Policies</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><a href="#terms" className="hover:text-white">Terms of Sale</a></li>
              <li><a href="#privacy" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#cookie" className="hover:text-white">Cookie Policy</a></li>
              <li><Link to="/" className="hover:text-white">Official Club Website</Link></li>
            </ul>
          </div>

          {/* Col 4: Our Stores */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider mb-4">Our Stores</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>Nest of Champions Megastore, Uyo</li>
              <li>Ibom Plaza Pop-Up, Uyo</li>
              <li>Victor Attah Airport Lounge</li>
              <li>Victoria Island Flagship, Lagos</li>
              <li>Wuse II Concept Space, Abuja</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row text-xs text-white/60">
          <div className="flex items-center gap-4">
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-black border border-white/30 px-2.5 py-1.5 text-xs font-bold text-white uppercase cursor-pointer"
            >
              {Object.entries(CURRENCIES).map(([code, info]) => (
                <option key={code} value={code} className="bg-black">
                  {info.label}
                </option>
              ))}
            </select>
          </div>
          <p className="font-display text-sm tracking-wider uppercase text-white/80">
            &copy; 2026 - AKWA UNITED FC OFFICIAL STORE
          </p>
          <div className="flex items-center gap-2 font-bold text-[10px] tracking-wider uppercase">
            <span className="border border-white/25 px-2 py-1">PAYSTACK</span>
            <span className="border border-white/25 px-2 py-1">VISA</span>
            <span className="border border-white/25 px-2 py-1">MASTERCARD</span>
            <span className="border border-white/25 px-2 py-1">APPLE PAY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
