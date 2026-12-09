import React, { useState } from 'react';
import { X, Ticket, MapPin, Calendar } from 'lucide-react';
import { ClubHeader } from '../components/ClubHeader';
import { ClubFooter } from '../components/ClubFooter';
import { ClubCrestBadge } from '../components/TeamShell';
import { NNL_CLUBS } from '../data/teamFixturesData';
import { formatPrice } from '../data/akwaData';
import { useCart } from '../context/CartContext';

const HOME_TICKET_MATCHES = [
  { id: 't1', away: 'EKT', comp: 'NNL Conference B', date: '12 December', time: '16:00', onSale: true },
  { id: 't2', away: 'BYL', comp: 'NNL Conference B', date: '09 January', time: '16:00', onSale: true },
  { id: 't3', away: 'SPL', comp: 'NNL Conference B', date: '23 January', time: '16:00', onSale: true },
  { id: 't4', away: 'BLF', comp: 'NNL Conference B', date: '06 February', time: '16:00', onSale: true },
  { id: 't5', away: 'SOL', comp: 'NNL Conference B', date: '20 February', time: '16:00', onSale: false },
  { id: 't6', away: 'SMC', comp: 'NNL Conference B', date: '13 March', time: '16:00', onSale: false },
  { id: 't7', away: 'ABK', comp: 'NNL Conference B', date: '03 April', time: '16:00', onSale: false },
  { id: 't8', away: 'R2W', comp: 'NNL Conference B', date: '17 April', time: '16:00', onSale: false },
  { id: 't9', away: 'OSU', comp: 'NNL Conference B', date: '08 May', time: '16:00', onSale: false },
];

const SECTORS = [
  { id: 'popular', name: 'Popular Stand (North / South Curve)', priceUsd: 1.5, perk: 'General admission · Electric supporter atmosphere' },
  { id: 'covered', name: 'Covered Main Stand (East / West)', priceUsd: 3.5, perk: 'Shaded numbered seating · Clear halfway-line view' },
  { id: 'vip', name: 'Nest VIP Box & Hospitality', priceUsd: 16, perk: 'Executive lounge access · Refreshments & VIP parking' },
];

export function TicketsPage() {
  const { currency, addItem } = useCart();
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [selectedSector, setSelectedSector] = useState(SECTORS[1]);
  const [qty, setQty] = useState(1);

  const openTicketModal = (match) => {
    setSelectedMatch(match);
    setSelectedSector(SECTORS[1]);
    setQty(1);
  };

  const handleConfirmTicket = () => {
    if (!selectedMatch) return;
    const awayName = selectedMatch.isBundle
      ? 'Christmas 2-Match Pack (Ekiti Utd + Bayelsa Utd)'
      : `Akwa United vs ${NNL_CLUBS[selectedMatch.away]?.name || selectedMatch.away}`;
    const unitPrice = selectedMatch.isBundle ? selectedSector.priceUsd * 1.65 : selectedSector.priceUsd;
    addItem({
      title: awayName,
      image: '/images/nest-1.jpg',
      priceUsd: unitPrice * qty,
      meta: `${selectedSector.name} · ${qty} Ticket${qty > 1 ? 's' : ''} · Nest of Champions`,
    });
    setSelectedMatch(null);
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <ClubHeader />

      <main>
        {/* 1. Hero Banner (1:1 Venezia Tickets Header) */}
        <section className="relative h-[220px] lg:h-[420px] w-full overflow-hidden bg-black text-white">
          <img
            src="/images/nest-1.jpg"
            alt="Godswill Akpabio International Stadium Tickets"
            className="h-full w-full object-cover object-[center_72%] opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <h1 className="d3-ty-uber-1 text-white">TICKETS</h1>
            <p className="mt-2 font-display text-base sm:text-xl lg:text-2xl font-bold uppercase tracking-[0.14em] text-[#FF6900]">
              THE PROMISE, REBUILT. ONE SEASON FOREVER.
            </p>
          </div>
        </section>

        {/* 2. Intro Copy Section */}
        <section className="mx-auto max-w-[1280px] px-4 lg:px-12 pt-12 lg:pt-16 pb-8">
          <h2 className="d3-ty-uber-3 text-black mb-5">TICKETS</h2>
          <div className="max-w-3xl space-y-4 text-sm sm:text-base text-[#3C3C3C] leading-relaxed">
            <p>
              In this section, you can find all the information you need to purchase tickets for Akwa United FC home matches at the Godswill Akpabio International Stadium during the 2026/27 season.
            </p>
            <p>
              Select the match you&apos;re interested in to view ticket sectors, VIP Hospitality boxes, and Matchday Experiences, helping you plan your matchday in Uyo with ease.
            </p>
            <p className="font-semibold text-black">
              Experience the floodlit atmosphere of the Nest of Champions and back the Promise Keepers up close.
            </p>
          </div>
        </section>

        {/* 3. Featured Bundle Card: CHRISTMAS PACK (1:1 Venezia Split Feature) */}
        <section className="mx-auto max-w-[1280px] px-4 lg:px-12 py-6">
          <div className="grid grid-cols-1 overflow-hidden border border-[#D1D1D1] bg-black text-white lg:grid-cols-12">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:col-span-6 overflow-hidden">
              <img
                src="/images/nest-3.jpg"
                alt="Akwa United Christmas Pack"
                className="h-full w-full object-cover object-[center_80%] opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-black/70 lg:to-black" />
              <span className="absolute left-5 top-5 bg-[#FF6900] px-3 py-1 font-display text-xs font-bold uppercase tracking-widest text-white">
                FESTIVE 2-MATCH BUNDLE
              </span>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6 space-y-5">
              <div>
                <h3 className="font-display text-4xl lg:text-5xl font-bold uppercase leading-none text-white">
                  CHRISTMAS PACK
                </h3>
                <p className="mt-2 font-display text-lg font-bold uppercase tracking-wider text-[#FF6900]">
                  Starting from {formatPrice(1.5, currency)} per match.
                </p>
              </div>

              <div className="space-y-3 border-y border-white/15 py-4 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-bold uppercase text-white">
                    Akwa United FC &ndash; Ekiti United
                  </span>
                  <span className="text-xs text-white/70">Sat 12 Dec, 16:00</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-bold uppercase text-white">
                    Akwa United FC &ndash; Bayelsa United
                  </span>
                  <span className="text-xs text-white/70">Sat 09 Jan 2027, 16:00</span>
                </div>
              </div>

              <div>
                <button
                  onClick={() => openTicketModal({ isBundle: true, date: '12 Dec & 09 Jan' })}
                  className="inline-flex items-center gap-2 bg-[#FF6900] border-2 border-[#FF6900] px-8 py-3 font-display text-base font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-transparent hover:text-[#FF6900] cursor-pointer"
                >
                  <Ticket className="h-4 w-4" />
                  <span>BUY NOW</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Upcoming Home Matches Ticket Grid (1:1 Venezia Match Cards) */}
        <section className="mx-auto max-w-[1280px] px-4 lg:px-12 pt-8 pb-20">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {HOME_TICKET_MATCHES.map((m) => {
              const away = NNL_CLUBS[m.away] || { code: m.away, name: m.away };
              return (
                <article
                  key={m.id}
                  className="flex flex-col justify-between rounded-lg border border-[#D1D1D1] bg-white p-5 transition-all hover:border-black hover:shadow-md"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(-45deg, rgba(0,0,0,0.014) 0px, rgba(0,0,0,0.014) 12px, transparent 12px, transparent 24px)',
                  }}
                >
                  {/* Top Competition + Date Row */}
                  <div className="flex items-center justify-between border-b border-[#E7E7E7] pb-3 text-xs font-bold uppercase tracking-wider text-[#6D6D6D]">
                    <span>{m.comp}</span>
                    <span className="text-black">{m.date}</span>
                  </div>

                  {/* Teams Match-Up */}
                  <div className="my-6 flex items-center justify-between gap-2">
                    <div className="flex flex-col items-center text-center w-[42%]">
                      <ClubCrestBadge code="AKW" size={48} />
                      <span className="mt-2 font-display text-lg font-bold uppercase leading-tight text-black">
                        AKWA UNITED
                      </span>
                      <span className="text-[11px] font-bold text-[#6D6D6D]">AKW</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <span className="font-display text-xl font-bold text-[#FF6900]">VS</span>
                      <span className="mt-0.5 text-[11px] font-medium text-[#6D6D6D]">{m.time}</span>
                    </div>

                    <div className="flex flex-col items-center text-center w-[42%]">
                      <ClubCrestBadge code={m.away} size={48} />
                      <span className="mt-2 font-display text-lg font-bold uppercase leading-tight text-black">
                        {away.name}
                      </span>
                      <span className="text-[11px] font-bold text-[#6D6D6D]">{away.code}</span>
                    </div>
                  </div>

                  {/* Venue + CTA */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-center gap-1.5 text-xs text-[#6D6D6D]">
                      <MapPin className="h-3.5 w-3.5 text-[#FF6900]" />
                      <span>Nest of Champions, Uyo</span>
                    </div>
                    <button
                      onClick={() => openTicketModal(m)}
                      className={`w-full py-3 font-display text-sm font-bold uppercase tracking-wider border-2 transition-all duration-300 cursor-pointer ${
                        m.onSale
                          ? 'bg-black border-black text-white hover:bg-[#FF6900] hover:border-[#FF6900]'
                          : 'bg-white border-black text-black hover:bg-black hover:text-white'
                      }`}
                    >
                      {m.onSale ? 'BUY NOW' : 'RESERVE / INFO'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      {/* Interactive Sector & Ticket Selection Modal */}
      {selectedMatch && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-[2px]" onClick={() => setSelectedMatch(null)} />
          <div className="relative z-10 w-full max-w-lg bg-white text-black shadow-2xl border border-[#D1D1D1] overflow-hidden">
            <div className="flex items-center justify-between bg-black px-6 py-4 text-white au-split-border-thin">
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-widest text-[#FF6900]">
                  NEST OF CHAMPIONS &middot; UYO
                </p>
                <h3 className="font-display text-2xl font-bold uppercase leading-tight">
                  {selectedMatch.isBundle
                    ? 'CHRISTMAS 2-MATCH PACK'
                    : `AKWA UNITED VS ${NNL_CLUBS[selectedMatch.away]?.name || selectedMatch.away}`}
                </h3>
              </div>
              <button
                onClick={() => setSelectedMatch(null)}
                className="p-1 text-white hover:text-[#FF6900] cursor-pointer"
                aria-label="Close ticket modal"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#6D6D6D]">
                <Calendar className="h-4 w-4 text-[#FF6900]" />
                <span>{selectedMatch.date} &middot; Godswill Akpabio International Stadium</span>
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase text-[#6D6D6D]">
                  Select Stadium Sector
                </label>
                {SECTORS.map((sec) => {
                  const unitPrice = selectedMatch.isBundle ? sec.priceUsd * 1.65 : sec.priceUsd;
                  const active = selectedSector.id === sec.id;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => setSelectedSector(sec)}
                      className={`flex w-full items-center justify-between border p-3.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-2 border-[#FF6900] bg-[#FF6900]/5'
                          : 'border-[#D1D1D1] hover:border-black'
                      }`}
                    >
                      <div>
                        <p className="font-display text-base font-bold uppercase text-black">{sec.name}</p>
                        <p className="text-xs text-[#6D6D6D] mt-0.5">{sec.perk}</p>
                      </div>
                      <span className="font-display text-lg font-bold text-black shrink-0 ml-3">
                        {formatPrice(unitPrice, currency)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-[#E7E7E7] pt-4">
                <span className="text-xs font-bold uppercase text-[#6D6D6D]">Quantity</span>
                <div className="flex items-center border border-[#D1D1D1]">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-1.5 font-bold hover:bg-[#F2F2F2] cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 text-sm font-bold">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(10, q + 1))}
                    className="px-3.5 py-1.5 font-bold hover:bg-[#F2F2F2] cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleConfirmTicket}
                className="w-full bg-[#FF6900] py-4 font-display text-base font-bold uppercase tracking-wider text-white hover:bg-black transition-colors cursor-pointer"
              >
                ADD TO BAG &middot;{' '}
                {formatPrice(
                  (selectedMatch.isBundle ? selectedSector.priceUsd * 1.65 : selectedSector.priceUsd) * qty,
                  currency
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <ClubFooter />
    </div>
  );
}
