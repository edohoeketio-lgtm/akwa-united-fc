import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { ClubHeader } from '../components/ClubHeader';
import { ClubFooter } from '../components/ClubFooter';
import {
  HERO_SLIDES,
  FEATURED_SHOP_PRODUCTS,
  LATEST_NEWS,
  LATEST_VIDEOS,
  formatPrice,
} from '../data/akwaData';
import { useCart } from '../context/CartContext';

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const { currency } = useCart();

  useEffect(() => {
    const t = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
      }
    }
    setTouchStartX(null);
  };

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <div className="min-h-screen bg-white text-black">
      <ClubHeader />

      <main>
        {/* 1. Hero Dynamic Slider (aspect 2/3 mobile, 21/9 desktop, swipeable) */}
        <section
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full overflow-hidden bg-black aspect-[2/3] md:aspect-[21/9] touch-pan-y"
        >
          <Link to={currentSlide.link} className="group/hero block h-full w-full relative">
            <img
              key={currentSlide.id}
              src={currentSlide.image}
              alt={currentSlide.title}
              className={`h-full w-full object-cover transition-transform duration-2000 ease-power-4 group-hover/hero:scale-105 ${
                currentSlide.id === 1 ? 'object-[center_75%]' : 'object-center'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute bottom-14 left-4 right-4 lg:bottom-16 lg:left-12 lg:right-12 max-w-[1100px]">
              <div className="mb-2 flex items-center gap-3 font-display text-sm lg:text-base font-bold uppercase tracking-widest text-[#FF6900]">
                <span>{currentSlide.category}</span>
                <span className="text-white/40">/</span>
                <span className="text-white/80">{currentSlide.date}</span>
              </div>
              <h1 className="d3-ty-uber-2 text-white drop-shadow-sm">
                {currentSlide.title}
              </h1>
            </div>
          </Link>

          {/* Bottom slide indicator pills with generous mobile tap target */}
          <div className="absolute bottom-2 left-4 lg:left-12 z-20 flex items-center gap-1">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSlideIdx(idx);
                }}
                aria-label={`Slide ${idx + 1}`}
                className="py-3 px-1 cursor-pointer"
              >
                <span
                  className={`block h-1.5 transition-all duration-300 ${
                    idx === slideIdx ? 'w-10 bg-[#FF6900]' : 'w-5 bg-white/45 hover:bg-white/80'
                  }`}
                />
              </button>
            ))}
          </div>
        </section>

        {/* 2. Featured Shop Carousel */}
        <section className="mx-auto max-w-[1600px] px-4 lg:px-12 py-12 lg:py-20">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="d3-ty-uber-3 text-black">SHOP</h2>
            <Link
              to="/shop"
              className="bg-[#FF6900] border-2 border-[#FF6900] px-6 py-2.5 d3-ty-nav-sm text-white transition-all duration-300 hover:bg-transparent hover:text-[#FF6900]"
            >
              BUY NOW
            </Link>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-6 no-scrollbar snap-x">
            {FEATURED_SHOP_PRODUCTS.slice(0, 5).map((prod, idx) => (
              <Link
                key={prod.id}
                to={`/shop/products/${prod.slug}`}
                className={`group/card shrink-0 w-[260px] sm:w-[300px] lg:w-[320px] snap-start bg-white pb-10 transition-shadow duration-300 ${
                  idx === 0 ? 'shadow-xl' : 'hover:shadow-lg'
                }`}
              >
                <figure className="relative aspect-square w-full overflow-hidden bg-[#F2F2F2]">
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="h-full w-full object-cover transition-transform duration-2000 ease-power-4 group-hover/card:scale-110"
                  />
                  {prod.badge && (
                    <span
                      className={`absolute left-3 top-3 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-white ${
                        prod.badgeType === 'red'
                          ? 'bg-[#B91C1C]'
                          : prod.badgeType === 'orange'
                          ? 'bg-[#FF6900]'
                          : 'bg-black'
                      }`}
                    >
                      {prod.badge}
                    </span>
                  )}
                </figure>
                <div className="px-4 pt-4">
                  <h3 className="d3-ty-subtitle-2 text-black group-hover/card:text-[#FF6900] transition-colors">
                    {prod.title}
                  </h3>
                  <p className="mt-1 text-base font-bold text-[#6D6D6D]">
                    {formatPrice(prod.priceUsd, currency)}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Progress indicator line */}
          <div className="mt-2 h-1 w-full bg-[#E7E7E7]">
            <div className="h-full w-1/3 bg-[#FF6900]" />
          </div>
        </section>

        {/* 3. Promo Banner 1: The Nest of Champions */}
        <section className="relative w-full overflow-hidden bg-black aspect-[2/3] sm:aspect-square lg:aspect-[16/5]">
          <img
            src="/images/nest-3.jpg"
            alt="The Nest of Champions Uyo"
            className="h-full w-full object-cover object-[center_82%]"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 mx-auto flex max-w-[1600px] flex-col justify-center px-6 lg:px-12 text-white">
            <span className="font-display text-sm font-bold uppercase tracking-widest text-[#FF6900] mb-2">
              UYO, AKWA IBOM STATE
            </span>
            <h2 className="d3-ty-uber-3 max-w-2xl">THE NEST OF CHAMPIONS</h2>
            <p className="mt-3 max-w-xl text-sm lg:text-base text-white/85">
              30,000 seats. Floodlit nights. Experience Nigeria&apos;s finest football arena on matchday.
            </p>
            <div className="mt-6">
              <Link
                to="/teams/men/squad"
                className="inline-block border-2 border-white px-6 py-2.5 d3-ty-nav-sm text-white transition-all duration-300 hover:bg-white hover:text-black"
              >
                EXPLORE THE SQUAD
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Editorial Carousel: Latest News */}
        <section className="mx-auto max-w-[1600px] px-4 lg:px-12 py-12 lg:py-20">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="d3-ty-uber-3 text-black">LATEST NEWS</h2>
            <Link
              to="/teams/men/squad"
              className="border-2 border-black px-5 py-2 d3-ty-nav-sm text-black transition-all duration-300 hover:bg-black hover:text-white"
            >
              VIEW ALL
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LATEST_NEWS.map((item) => (
              <Link
                key={item.id}
                to="/teams/men/squad"
                className="group/card relative block aspect-[2/3] w-full overflow-hidden bg-black"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-2000 ease-power-4 group-hover/card:scale-110"
                />
                {/* Scrim fades on hover like Venezia */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-700 group-hover/card:opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <div className="mb-1.5 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[#FF6900]">
                    <span>{item.category}</span>
                    <span className="text-white/50">&middot;</span>
                    <span className="text-white/80">{item.date}</span>
                  </div>
                  <h3 className="d3-ty-subtitle-3-uppercase text-white">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Promo Banner 2: Matchday Hospitality */}
        <section className="relative w-full overflow-hidden bg-black aspect-[2/3] sm:aspect-square lg:aspect-[16/5]">
          <img
            src="/images/nest-2.jpg"
            alt="Akwa United Fans & Hospitality"
            className="h-full w-full object-cover object-[center_72%]"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 mx-auto flex max-w-[1600px] flex-col justify-center px-6 lg:px-12 text-white">
            <span className="font-display text-sm font-bold uppercase tracking-widest text-[#FF6900] mb-2">
              CORPORATE &amp; VIP
            </span>
            <h2 className="d3-ty-uber-3 max-w-2xl">MATCHDAY HOSPITALITY</h2>
            <p className="mt-3 max-w-xl text-sm lg:text-base text-white/85">
              Host partners and clients in private suites overlooking the pitch at Godswill Akpabio International Stadium.
            </p>
            <div className="mt-6">
              <Link
                to="/shop"
                className="inline-block bg-[#FF6900] border-2 border-[#FF6900] px-6 py-2.5 d3-ty-nav-sm text-white transition-all duration-300 hover:bg-transparent hover:text-[#FF6900]"
              >
                DISCOVER MORE
              </Link>
            </div>
          </div>
        </section>

        {/* 6. Editorial Carousel: Latest Videos */}
        <section className="mx-auto max-w-[1600px] px-4 lg:px-12 py-12 lg:py-20">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="d3-ty-uber-3 text-black">LATEST VIDEOS</h2>
            <Link
              to="/"
              className="border-2 border-black px-5 py-2 d3-ty-nav-sm text-black transition-all duration-300 hover:bg-black hover:text-white"
            >
              VIEW ALL
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LATEST_VIDEOS.map((vid) => (
              <div
                key={vid.id}
                className="group/card relative block aspect-[2/3] w-full overflow-hidden bg-black cursor-pointer"
              >
                <img
                  src={vid.image}
                  alt={vid.title}
                  className="h-full w-full object-cover transition-transform duration-2000 ease-power-4 group-hover/card:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-700 group-hover/card:opacity-60" />
                <div className="absolute right-4 top-4 flex items-center gap-1.5 bg-black/75 px-2.5 py-1 font-display text-xs font-bold text-white">
                  <Play className="h-3 w-3 fill-[#FF6900] text-[#FF6900]" />
                  <span>{vid.duration}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <p className="mb-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#FF6900]">
                    {vid.date}
                  </p>
                  <h3 className="d3-ty-subtitle-3-uppercase text-white">{vid.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <ClubFooter />
    </div>
  );
}
