import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Search, User, Heart, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import { AkwaCrest } from './AkwaCrest';
import { CURRENCIES } from '../data/akwaData';
import { useCart } from '../context/CartContext';

const ANNOUNCEMENTS = [
  'FREE CUSTOMISATION ON 26/27 MATCH JERSEYS',
  'GLOBAL DIASPORA SHIPPING TO UK, US, CANADA & EUROPE',
  'ORDER BY DEC 16 FOR CHRISTMAS DELIVERY IN LAGOS, ABUJA & UYO',
];

export function ShopHeader() {
  const [annIndex, setAnnIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { currency, setCurrency, items, setCartOpen } = useCart();

  const prevAnn = () => setAnnIndex((i) => (i - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  const nextAnn = () => setAnnIndex((i) => (i + 1) % ANNOUNCEMENTS.length);

  return (
    <>
      <div className="sticky top-0 z-50">
        {/* Announcement Bar (Solid Promise Orange) */}
        <div role="complementary" className="bg-[#FF6900] text-white">
          <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-between px-4">
            <button onClick={prevAnn} className="p-1 hover:opacity-75 cursor-pointer" aria-label="Previous announcement">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-center truncate px-2">
              {ANNOUNCEMENTS[annIndex]}
            </p>
            <button onClick={nextAnn} className="p-1 hover:opacity-75 cursor-pointer" aria-label="Next announcement">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Black Shop Header with Split Orange/White Border */}
        <header role="banner" className="bg-black text-white au-split-border">
          <div className="mx-auto grid h-[68px] max-w-[1440px] grid-cols-3 items-center px-4 lg:px-8">
            {/* Left: Menu + Club link */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDrawerOpen(true)}
                className="p-1 text-white hover:text-[#FF6900] transition-colors cursor-pointer"
                aria-label="Open shop menu"
              >
                <Menu className="h-6 w-6" />
              </button>
              <Link to="/" className="hidden md:inline-block d3-ty-nav-sm text-white/70 hover:text-white">
                &larr; CLUB SITE
              </Link>
            </div>

            {/* Center: Crest */}
            <div className="flex justify-center">
              <Link to="/shop" className="flex items-center gap-2">
                <AkwaCrest className="h-10 w-10 text-white" />
              </Link>
            </div>

            {/* Right: Currency Selector + Utility Icons + Bag */}
            <div className="flex items-center justify-end gap-2 sm:gap-4">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                aria-label="Select currency"
                className="bg-black border border-white/25 px-2 py-1 text-xs font-bold text-white uppercase focus:outline-none focus:border-[#FF6900] cursor-pointer"
              >
                {Object.keys(CURRENCIES).map((code) => (
                  <option key={code} value={code} className="bg-black text-white">
                    {code} {CURRENCIES[code].symbol}
                  </option>
                ))}
              </select>

              <button className="hidden sm:flex p-1 text-white hover:text-[#FF6900] cursor-pointer" aria-label="Account">
                <User className="h-5 w-5" />
              </button>
              <button className="hidden sm:flex p-1 text-white hover:text-[#FF6900] cursor-pointer" aria-label="Search">
                <Search className="h-5 w-5" />
              </button>
              <button className="hidden md:flex p-1 text-white hover:text-[#FF6900] cursor-pointer" aria-label="Wishlist">
                <Heart className="h-5 w-5" />
              </button>
              <button
                onClick={() => setCartOpen(true)}
                className="relative flex items-center p-1 text-white hover:text-[#FF6900] cursor-pointer"
                aria-label="Open cart"
              >
                <ShoppingBag className="h-5 w-5" />
                {items.length > 0 && (
                  <span className="absolute -right-1.5 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF6900] text-[10px] font-bold text-white">
                    {items.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Shop Left Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[90] flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setDrawerOpen(false)} />
          <aside className="relative z-10 flex h-full w-full max-w-[340px] flex-col bg-black text-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-6">
              <span className="font-display text-xl font-bold uppercase">Akwa United Store</span>
              <button onClick={() => setDrawerOpen(false)} className="cursor-pointer hover:text-[#FF6900]">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex-1 space-y-4 font-display text-2xl font-bold uppercase">
              <Link to="/shop" onClick={() => setDrawerOpen(false)} className="block text-[#FF6900]">
                PROMISE CAPSULE
              </Link>
              <Link to="/shop/products/home-jersey-26-27" onClick={() => setDrawerOpen(false)} className="block hover:text-[#FF6900]">
                Kits &amp; Matchday
              </Link>
              <Link to="/shop" onClick={() => setDrawerOpen(false)} className="block hover:text-[#FF6900]">
                Lifestyle
              </Link>
              <Link to="/shop" onClick={() => setDrawerOpen(false)} className="block hover:text-[#FF6900]">
                Training
              </Link>
              <Link to="/shop/products/uyo-bandana-cap" onClick={() => setDrawerOpen(false)} className="block hover:text-[#FF6900]">
                Headwear &amp; Bandanas
              </Link>
              <Link to="/" onClick={() => setDrawerOpen(false)} className="block pt-6 text-base text-white/60 hover:text-white">
                &larr; Back to Club Website
              </Link>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
