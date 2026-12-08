import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Plus, Minus, Shirt } from 'lucide-react';
import { ShopHeader } from '../components/ShopHeader';
import { ShopFooter } from '../components/ShopFooter';
import { FEATURED_SHOP_PRODUCTS, SQUAD_GROUPS, formatPrice } from '../data/akwaData';
import { useCart } from '../context/CartContext';

const ALL_PLAYERS = SQUAD_GROUPS.flatMap((g) => g.players);
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export function ProductDetailPage() {
  const { slug } = useParams();
  const { currency, addItem } = useCart();

  const product =
    FEATURED_SHOP_PRODUCTS.find((p) => p.slug === slug) || FEATURED_SHOP_PRODUCTS[0];

  const [activeImg, setActiveImg] = useState(0);
  const [size, setSize] = useState('M');
  const [customMode, setCustomMode] = useState('Player');
  const [selectedPlayer, setSelectedPlayer] = useState('9 - Kufre Ebong');
  const [customName, setCustomName] = useState('');
  const [customNum, setCustomNum] = useState('');
  const [addPatch, setAddPatch] = useState(false);
  const [openAcc, setOpenAcc] = useState('fit'); // Size & Fit expanded by default like Venezia
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    setActiveImg(0);
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 550);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const finalUsd = product.priceUsd + (product.customizable && addPatch ? 8 : 0);

  const handleAddToCart = () => {
    let metaParts = [];
    if (product.isApparel) {
      metaParts.push(`Size ${size}`);
    } else if (product.oneSizeLabel) {
      metaParts.push(product.oneSizeLabel);
    }
    if (product.customizable) {
      const customLabel =
        customMode === 'Player'
          ? selectedPlayer
          : customName
          ? `${customName.toUpperCase()} #${customNum || '10'}`
          : 'No Print';
      metaParts.push(customLabel);
      if (addPatch) metaParts.push('+League Patch');
    }
    addItem({
      title: product.title,
      image: product.gallery[0] || product.image,
      priceUsd: finalUsd,
      meta: metaParts.join(' · '),
    });
  };

  const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];

  return (
    <div className="min-h-screen bg-white text-black">
      <ShopHeader />

      {/* Sticky Quick-Buy Header Bar on Scroll */}
      {showStickyBar && (
        <div className="fixed top-[108px] left-0 right-0 z-40 border-b border-[#E7E7E7] bg-white/95 backdrop-blur-sm shadow-sm">
          <div className="mx-auto flex max-w-[1329px] items-center justify-between px-4 py-2.5">
            <div className="flex items-center gap-3">
              <img src={gallery[0]} alt={product.title} className="h-11 w-10 bg-[#F2F2F2] object-cover" />
              <div>
                <p className="font-display text-base font-bold uppercase leading-none">{product.title}</p>
                <p className="text-xs font-bold text-[#6D6D6D] mt-0.5">{formatPrice(finalUsd, currency)}</p>
              </div>
            </div>
            <button
              onClick={handleAddToCart}
              className="bg-black px-6 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-white hover:bg-[#FF6900] transition-colors cursor-pointer"
            >
              ADD TO CART
            </button>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-[1329px] px-4 lg:px-8 py-8 lg:py-12">
        {/* Main Product Section (Gallery Left/Center + Sticky Buy Box Right) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left/Center Gallery */}
          <div className="lg:col-span-8 flex flex-col-reverse sm:flex-row gap-4">
            {/* Vertical Thumbnail Rail (only when product has multiple views) */}
            {gallery.length > 1 && (
              <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:w-20 shrink-0 no-scrollbar">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`shrink-0 w-16 sm:w-20 aspect-[4/5] bg-[#F2F2F2] overflow-hidden border transition-all cursor-pointer ${
                      activeImg === i ? 'border-black' : 'border-transparent hover:border-[#B0B0B0]'
                    }`}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Main Large Portrait Photo */}
            <div className="relative flex-1 bg-[#F5F5F5] aspect-[4/5] overflow-hidden">
              <img
                src={gallery[activeImg]}
                alt={product.title}
                className="h-full w-full object-cover"
              />
              {product.isApparel && (
                <button
                  onClick={() => alert('Virtual Fitting Room: Standard athletic fit. Model is 185cm wearing size M.')}
                  className="absolute left-4 top-4 flex items-center gap-2 bg-black px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#FF6900] transition-colors cursor-pointer"
                >
                  <Shirt className="h-3.5 w-3.5" />
                  <span>Virtual Fitting Room</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Sticky Buy Box */}
          <div className="lg:col-span-4 lg:sticky lg:top-[130px] space-y-5">
            <div>
              <h1 className="font-display text-3xl lg:text-4xl font-bold uppercase leading-tight">
                {product.title}
              </h1>
              <p className="mt-1.5 text-xl font-bold">{formatPrice(finalUsd, currency)}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.customizable ? (
                  <>
                    <span className="bg-black px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-white">
                      CUSTOMIZABLE
                    </span>
                    <span className="bg-[#B91C1C] px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-white">
                      FREE CUSTOMIZATION
                    </span>
                  </>
                ) : (
                  <span className="bg-[#FF6900] px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-white">
                    PROMISE CAPSULE
                  </span>
                )}
              </div>
            </div>

            {/* Size Selector (Apparel vs One-Size Accessories) */}
            {product.isApparel ? (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase text-[#6D6D6D]">Size</span>
                  <button
                    onClick={() => setOpenAcc('fit')}
                    className="text-xs underline text-[#6D6D6D] hover:text-black cursor-pointer"
                  >
                    Size chart
                  </button>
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
            ) : (
              <div>
                <span className="block text-xs font-bold uppercase text-[#6D6D6D] mb-2">Size</span>
                <span className="inline-block border-2 border-[#FF6900] px-4 py-2 text-xs font-bold uppercase text-black">
                  {product.oneSizeLabel || 'ONE SIZE'}
                </span>
              </div>
            )}

            {/* Color Swatch */}
            <div>
              <span className="block text-xs font-bold uppercase text-[#6D6D6D] mb-2">
                Color: <span className="text-black">{product.colorName}</span>
              </span>
              <div className="inline-flex items-center justify-center border-2 border-[#FF6900] p-1">
                <span
                  className="block h-7 w-7 border border-black/10"
                  style={{ backgroundColor: product.colorHex }}
                />
              </div>
            </div>

            <hr className="border-[#E7E7E7]" />

            {/* Personalization (Jerseys Only) */}
            {product.customizable && (
              <div className="space-y-3">
                <span className="block text-xs font-bold uppercase text-[#6D6D6D]">
                  Customize this item (optional):
                </span>
                <div className="grid grid-cols-2 gap-2">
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
                      {m} &middot; FREE
                    </button>
                  ))}
                </div>

                {customMode === 'Player' ? (
                  <select
                    value={selectedPlayer}
                    onChange={(e) => setSelectedPlayer(e.target.value)}
                    className="w-full bg-[#F2F2F2] border border-[#D1D1D1] px-3 py-2.5 text-sm text-black"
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
                      placeholder="NAME"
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

                <label className="flex items-center justify-between border border-[#D1D1D1] p-3 cursor-pointer hover:border-black">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={addPatch}
                      onChange={(e) => setAddPatch(e.target.checked)}
                      className="h-4 w-4 accent-[#FF6900]"
                    />
                    <span className="text-xs font-bold uppercase">26/27 Match Pack Sleeve Patch</span>
                  </div>
                  <span className="text-xs font-bold text-[#6D6D6D]">+{formatPrice(8, currency)}</span>
                </label>
              </div>
            )}

            <button
              onClick={handleAddToCart}
              className="w-full bg-black py-4 font-display text-base font-bold uppercase tracking-wider text-white hover:bg-[#FF6900] transition-colors cursor-pointer"
            >
              ADD TO CART
            </button>

            {/* 3 Bordered Accordions */}
            <div className="border-t border-[#E7E7E7] divide-y divide-[#E7E7E7]">
              {[
                {
                  id: 'desc',
                  title: 'Description',
                  body: product.description,
                },
                {
                  id: 'fit',
                  title: 'Size & Fit',
                  body: 'Male model is 186 cm / 6\'1" and wears a size M. Athletic match cut; size up for a looser streetwear fit.',
                },
                {
                  id: 'returns',
                  title: 'Returns & Refunds',
                  body: '14-day hassle-free returns on unworn, non-personalized items. Express tracked delivery across Nigeria (1-3 days) and UK/US/Europe (5-7 days).',
                },
              ].map((acc) => {
                const isOpen = openAcc === acc.id;
                return (
                  <div key={acc.id} className="py-4">
                    <button
                      onClick={() => setOpenAcc(isOpen ? '' : acc.id)}
                      className="flex w-full items-center justify-between text-left font-display text-base font-bold uppercase tracking-wider cursor-pointer"
                    >
                      <span>{acc.title}</span>
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm text-[#6D6D6D] leading-relaxed">{acc.body}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Products Carousel: YOU MAY ALSO LIKE */}
        <section className="mt-20 border-t border-[#E7E7E7] pt-14">
          <h2 className="text-center font-display text-3xl lg:text-4xl font-bold uppercase mb-10">
            YOU MAY ALSO LIKE
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {FEATURED_SHOP_PRODUCTS.filter((p) => p.slug !== product.slug)
              .slice(0, 4)
              .map((p) => (
                <Link key={p.id} to={`/shop/products/${p.slug}`} className="group/card block">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2F2F2]">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-2000 ease-power-4 group-hover/card:scale-110"
                    />
                    {p.customizable ? (
                      <>
                        <span className="absolute left-2.5 top-2.5 bg-black px-2 py-0.5 font-display text-[10px] font-bold uppercase text-white">
                          CUSTOMIZABLE
                        </span>
                        <span className="absolute right-2.5 top-2.5 bg-[#B91C1C] px-2 py-0.5 font-display text-[10px] font-bold uppercase text-white">
                          FREE CUSTOM
                        </span>
                      </>
                    ) : (
                      <span className="absolute left-2.5 top-2.5 bg-[#FF6900] px-2 py-0.5 font-display text-[10px] font-bold uppercase text-white">
                        PROMISE CAPSULE
                      </span>
                    )}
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
      </main>

      <ShopFooter />
    </div>
  );
}
