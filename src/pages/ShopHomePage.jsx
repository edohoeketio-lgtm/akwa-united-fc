import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopHeader } from '../components/ShopHeader';
import { ShopFooter } from '../components/ShopFooter';
import {
  FEATURED_SHOP_PRODUCTS,
  OFFICIAL_STORES,
  SQUAD_GROUPS,
  formatPrice,
} from '../data/akwaData';
import { useCart } from '../context/CartContext';

const ALL_PLAYERS = SQUAD_GROUPS.flatMap((g) => g.players);
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const GIFT_AMOUNTS = [25, 50, 100, 150, 200];

export function ShopHomePage() {
  const { currency, addItem } = useCart();

  // Interactive Kit Configurator state (only actual customizable match kits)
  const kits = FEATURED_SHOP_PRODUCTS.filter((p) => p.customizable);
  const [selectedKitIdx, setSelectedKitIdx] = useState(0);
  const [version, setVersion] = useState('Match');
  const [sleeve, setSleeve] = useState('Short');
  const [size, setSize] = useState('M');
  const [customMode, setCustomMode] = useState('Player');
  const [selectedPlayer, setSelectedPlayer] = useState('9 - Kufre Ebong');
  const [customName, setCustomName] = useState('');
  const [customNum, setCustomNum] = useState('');
  const [addPatch, setAddPatch] = useState(false);

  // Gift card state
  const [giftUsd, setGiftUsd] = useState(50);

  const activeKit = kits[selectedKitIdx];
  const kitFinalPriceUsd = activeKit.priceUsd + (addPatch ? 8 : 0);

  const handleAddConfiguredKit = () => {
    const customLabel =
      customMode === 'Player'
        ? selectedPlayer
        : customName
        ? `${customName.toUpperCase()} #${customNum || '10'}`
        : 'No Print';
    addItem({
      title: activeKit.title,
      image: activeKit.image,
      priceUsd: kitFinalPriceUsd,
      meta: `${version} · ${sleeve} Sleeve · Size ${size} · ${customLabel}${addPatch ? ' · +League Patch' : ''}`,
    });
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <ShopHeader />

      <main>
        {/* 1. Shop Hero Slideshow */}
        <section className="relative h-[540px] lg:h-[760px] w-full overflow-hidden bg-black">
          <img
            src="/images/akwa-home-hero.jpg"
            alt="26/27 Akwa United Collection"
            className="h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#FF6900] mb-3">
              AKWA UNITED FC &middot; OFFICIAL STORE
            </span>
            <h1 className="d3-ty-uber-1 max-w-4xl">26/27 PROMISE ORANGE KIT</h1>
            <p className="mt-3 max-w-lg text-sm lg:text-base text-white/85">
              Authentic matchday strips &amp; Uyo streetwear. Worldwide tracked delivery.
            </p>
            <Link
              to="/shop/products/home-jersey-26-27"
              className="mt-8 bg-[#FF6900] border-2 border-[#FF6900] px-10 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-transparent hover:text-[#FF6900]"
            >
              SHOP NOW
            </Link>
          </div>
        </section>

        {/* 2. Personalize Your Kit (3-Column Interactive Configurator) */}
        <section className="mx-auto max-w-[1360px] px-4 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl lg:text-5xl font-bold uppercase tracking-tight">
              PERSONALIZE YOUR KIT
            </h2>
            <p className="mt-2 text-sm text-[#6D6D6D]">
              This season, get your Akwa United jersey personalised for free.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Left Rail: Kit Thumbnail Switcher */}
            <div className="flex lg:flex-col gap-3 overflow-x-auto lg:col-span-2 no-scrollbar">
              {kits.map((k, idx) => (
                <button
                  key={k.id}
                  onClick={() => setSelectedKitIdx(idx)}
                  className={`shrink-0 w-24 lg:w-full border text-left transition-all cursor-pointer ${
                    idx === selectedKitIdx ? 'border-black' : 'border-[#E7E7E7] hover:border-[#888]'
                  }`}
                >
                  <div className="aspect-square w-full bg-[#F2F2F2] overflow-hidden">
                    <img src={k.image} alt={k.shortLabel} className="h-full w-full object-cover" />
                  </div>
                  <div
                    className={`py-1.5 text-center font-display text-xs font-bold uppercase tracking-wider ${
                      idx === selectedKitIdx ? 'bg-black text-white' : 'bg-white text-black'
                    }`}
                  >
                    {k.shortLabel}
                  </div>
                </button>
              ))}
            </div>

            {/* Center: Tall Studio Preview Canvas */}
            <div className="lg:col-span-5 bg-[#F2F2F2] aspect-[3/4] w-full overflow-hidden relative">
              <img
                src={activeKit.image}
                alt={activeKit.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 bg-[#B91C1C] px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-white">
                FREE CUSTOMIZATION
              </span>
            </div>

            {/* Right Panel: Interactive Buy Box */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <h3 className="font-display text-3xl font-bold uppercase leading-tight">
                  {activeKit.title}
                </h3>
                <p className="mt-1 text-xl font-bold">{formatPrice(kitFinalPriceUsd, currency)}</p>
              </div>

              {/* Versione & Sleeve toggles */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#6D6D6D] mb-1.5">
                    Version
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {['Match', 'Supporter'].map((v) => (
                      <button
                        key={v}
                        onClick={() => setVersion(v)}
                        className={`py-2 text-xs font-bold uppercase border cursor-pointer transition-colors ${
                          version === v
                            ? 'bg-[#FF6900] border-[#FF6900] text-white'
                            : 'bg-white border-[#D1D1D1] text-black hover:border-black'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#6D6D6D] mb-1.5">
                    Sleeve
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {['Short', 'Long'].map((s) => (
                      <button
                        key={s}
                        onClick={() => setSleeve(s)}
                        className={`py-2 text-xs font-bold uppercase border cursor-pointer transition-colors ${
                          sleeve === s
                            ? 'bg-[#FF6900] border-[#FF6900] text-white'
                            : 'bg-white border-[#D1D1D1] text-black hover:border-black'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Size Grid */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase text-[#6D6D6D]">Size: {size}</span>
                  <span className="text-xs underline text-[#6D6D6D] cursor-pointer">Size chart</span>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {SIZES.map((s) => {
                    const soldOut = s === 'XXL';
                    return (
                      <button
                        key={s}
                        disabled={soldOut}
                        onClick={() => setSize(s)}
                        className={`py-2.5 text-xs font-bold uppercase border transition-colors ${
                          soldOut
                            ? 'border-[#E7E7E7] text-[#B0B0B0] size-sold-out cursor-not-allowed'
                            : size === s
                            ? 'border-2 border-[#FF6900] bg-white text-black cursor-pointer'
                            : 'border-[#D1D1D1] hover:border-black cursor-pointer'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Player / Personalized Tabs */}
              <div>
                <span className="block text-xs font-bold uppercase text-[#6D6D6D] mb-2">
                  Customize this item (Free Promo):
                </span>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {['Player', 'Personalized'].map((m) => (
                    <button
                      key={m}
                      onClick={() => setCustomMode(m)}
                      className={`py-2.5 text-xs font-bold uppercase border cursor-pointer ${
                        customMode === m
                          ? 'bg-[#FF6900] border-[#FF6900] text-white'
                          : 'bg-white border-[#D1D1D1] text-black hover:border-black'
                      }`}
                    >
                      {m} (FREE)
                    </button>
                  ))}
                </div>

                {customMode === 'Player' ? (
                  <select
                    value={selectedPlayer}
                    onChange={(e) => setSelectedPlayer(e.target.value)}
                    className="w-full bg-[#F2F2F2] border border-[#D1D1D1] px-3 py-2.5 text-sm text-black focus:outline-none focus:border-black"
                  >
                    {ALL_PLAYERS.map((p) => (
                      <option key={`${p.number}-${p.lastName}`} value={`${p.number} - ${p.firstName} ${p.lastName}`}>
                        #{p.number} &middot; {p.firstName} {p.lastName}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      maxLength={12}
                      placeholder="YOUR NAME"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      className="col-span-2 bg-[#F2F2F2] border border-[#D1D1D1] px-3 py-2.5 text-sm uppercase"
                    />
                    <input
                      type="text"
                      maxLength={2}
                      placeholder="NO."
                      value={customNum}
                      onChange={(e) => setCustomNum(e.target.value)}
                      className="bg-[#F2F2F2] border border-[#D1D1D1] px-3 py-2.5 text-sm uppercase"
                    />
                  </div>
                )}
              </div>

              {/* Add Patches Checkbox */}
              <label className="flex items-center justify-between border border-[#D1D1D1] p-3 cursor-pointer hover:border-black">
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={addPatch}
                    onChange={(e) => setAddPatch(e.target.checked)}
                    className="h-4 w-4 accent-[#FF6900]"
                  />
                  <span className="text-xs font-bold uppercase">Add 26/27 Official Sleeve Patch</span>
                </div>
                <span className="text-xs font-bold text-[#6D6D6D]">+{formatPrice(8, currency)}</span>
              </label>

              <button
                onClick={handleAddConfiguredKit}
                className="w-full bg-black py-4 font-display text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#FF6900] cursor-pointer"
              >
                ADD TO CART &middot; {formatPrice(kitFinalPriceUsd, currency)}
              </button>
            </div>
          </div>
        </section>

        {/* 3. Promise Capsule Collection Carousel */}
        <section className="mx-auto max-w-[1440px] border-t border-[#E7E7E7] px-4 lg:px-8 py-16">
          <h2 className="text-center font-display text-3xl lg:text-4xl font-bold uppercase mb-10">
            PROMISE CAPSULE COLLECTION
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {[
              FEATURED_SHOP_PRODUCTS.find((p) => p.slug === 'home-jersey-26-27'),
              FEATURED_SHOP_PRODUCTS.find((p) => p.slug === 'promise-orange-tumbler'),
              FEATURED_SHOP_PRODUCTS.find((p) => p.slug === 'uyo-lifestyle-tee'),
              FEATURED_SHOP_PRODUCTS.find((p) => p.slug === 'uyo-bandana-cap'),
            ]
              .filter(Boolean)
              .map((p) => (
              <Link key={p.id} to={`/shop/products/${p.slug}`} className="group/card block">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2F2F2]">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-2000 ease-power-4 group-hover/card:scale-110"
                  />
                  <span
                    className={`absolute left-3 top-3 px-2 py-0.5 font-display text-[11px] font-bold uppercase text-white ${
                      p.badgeType === 'red'
                        ? 'bg-[#B91C1C]'
                        : p.badgeType === 'orange'
                        ? 'bg-[#FF6900]'
                        : 'bg-black'
                    }`}
                  >
                    {p.badge}
                  </span>
                </div>
                <div className="pt-3">
                  <h3 className="text-sm font-bold text-black group-hover/card:text-[#FF6900] transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#6D6D6D]">{formatPrice(p.priceUsd, currency)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. 3-Column Category Media Grid */}
        <section className="mx-auto max-w-[1440px] px-4 lg:px-8 py-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { title: '26/27 KITS', img: '/images/akwa-home-lookbook.jpg', to: '/shop/products/home-jersey-26-27' },
              { title: 'LIFESTYLE', img: '/images/akwa-lifestyle-lookbook.jpg', to: '/shop/products/uyo-lifestyle-tee' },
              { title: 'HEADWEAR & BANDANAS', img: '/images/akwa-headwear-bandana.jpg', to: '/shop/products/uyo-bandana-cap' },
            ].map((tile) => (
              <Link
                key={tile.title}
                to={tile.to}
                className="group relative block aspect-[3/4] w-full overflow-hidden bg-black"
              >
                <img
                  src={tile.img}
                  alt={tile.title}
                  className="h-full w-full object-cover opacity-85 transition-transform duration-2000 ease-power-4 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center text-center px-4 text-white">
                  <h3 className="font-display text-3xl lg:text-4xl font-bold uppercase mb-4">
                    {tile.title}
                  </h3>
                  <span className="border-2 border-white px-7 py-2 font-display text-sm font-bold uppercase tracking-wider transition-colors group-hover:bg-white group-hover:text-black">
                    SHOP NOW
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Featured Product: Akwa United Gift Card */}
        <section className="mx-auto max-w-[1200px] px-4 lg:px-8 py-20">
          <h2 className="text-center font-display text-3xl lg:text-4xl font-bold uppercase mb-12">
            AKWA UNITED FC GIFT CARD
          </h2>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 items-center">
            <div className="aspect-[16/10] w-full rounded-xl bg-gradient-to-br from-black via-[#1a1a1a] to-[#FF6900] p-8 text-white flex flex-col justify-between shadow-xl">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold uppercase tracking-wider">AKWA UNITED FC</span>
                <span className="font-display text-lg font-bold text-[#FF6900]">OFFICIAL GIFT CARD</span>
              </div>
              <div>
                <p className="font-display text-4xl font-extrabold">{formatPrice(giftUsd, currency)}</p>
                <p className="text-xs text-white/70 mt-1 uppercase tracking-widest">
                  Redeemable Online &amp; At Nest of Champions Megastore
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <h3 className="font-display text-2xl font-bold uppercase">Digital Gift Card</h3>
              <p className="text-sm text-[#6D6D6D]">
                Send official Promise Keepers merch to family and friends in Uyo, Lagos, or anywhere in the diaspora.
              </p>
              <div className="flex flex-wrap gap-2">
                {GIFT_AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setGiftUsd(amt)}
                    className={`px-4 py-2.5 text-xs font-bold border cursor-pointer transition-colors ${
                      giftUsd === amt
                        ? 'bg-[#FF6900] border-[#FF6900] text-white'
                        : 'bg-white border-[#D1D1D1] text-black hover:border-black'
                    }`}
                  >
                    {formatPrice(amt, currency)}
                  </button>
                ))}
              </div>
              <button
                onClick={() =>
                  addItem({
                    title: 'Akwa United FC Digital Gift Card',
                    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=600&q=80',
                    priceUsd: giftUsd,
                    meta: `Digital Voucher · ${formatPrice(giftUsd, currency)}`,
                  })
                }
                className="w-full bg-black py-4 font-display text-base font-bold uppercase tracking-wider text-white hover:bg-[#FF6900] transition-colors cursor-pointer"
              >
                ADD TO CART
              </button>
            </div>
          </div>
        </section>

        {/* 6. Our Stores (6-card 3x2 grid) */}
        <section className="mx-auto max-w-[1440px] border-t border-[#E7E7E7] px-4 lg:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-4xl lg:text-5xl font-bold uppercase">OUR STORES</h2>
            <p className="mt-3 text-sm text-[#6D6D6D]">
              From our flagship inside the Nest of Champions in Uyo to pop-ups in Lagos, Abuja, and express worldwide diaspora dispatch.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {OFFICIAL_STORES.map((store) => (
              <div key={store.name} className="group">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F2F2F2]">
                  <img
                    src={store.image}
                    alt={store.name}
                    className="h-full w-full object-cover transition-transform duration-2000 ease-power-4 group-hover:scale-110"
                  />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase">{store.name}</h3>
                <p className="mt-1.5 text-sm text-[#6D6D6D] leading-relaxed">{store.copy}</p>
                <p className="mt-2 text-xs font-bold underline text-black">{store.address}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <ShopFooter />
    </div>
  );
}
