import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, User, ChevronDown } from 'lucide-react';
import { AkwaCrest } from './AkwaCrest';

export function ClubHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openSection, setOpenSection] = useState('TEAMS');
  const [lang, setLang] = useState('EN');
  const location = useLocation();

  const drawerSections = [
    {
      label: 'TEAMS',
      active: true,
      links: [
        { name: "Men's First Team Squad", to: '/teams/men/squad' },
        { name: 'Calendar and Results', to: '/teams/men/schedule' },
        { name: 'Standings (NNL)', to: '/teams/men/standing' },
        { name: 'Season 25/26', to: '/teams/men/season2025' },
      ],
    },
    {
      label: 'TICKETS',
      active: true,
      links: [
        { name: 'Nest of Champions Matchdays', to: '/tickets' },
        { name: 'Christmas 2-Match Pack', to: '/tickets' },
        { name: 'VIP Box & Hospitality', to: '/tickets' },
      ],
    },
    {
      label: 'CLUB',
      active: false,
      links: [],
    },
    {
      label: 'UYO & CULTURE',
      active: false,
      links: [],
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-black text-white au-split-border">
        <div className="mx-auto grid h-[52px] lg:h-[72px] max-w-[1600px] grid-cols-3 items-center px-4 lg:px-8">
          {/* Left: Hamburger + 4 uppercase links */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setDrawerOpen(true)}
              className="flex h-8 w-8 items-center justify-center text-white hover:text-[#FF6900] transition-colors cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
            <nav className="hidden lg:flex items-center gap-6">
              <Link
                to="/"
                className={`d3-ty-nav transition-colors ${
                  location.pathname === '/' ? 'text-[#FF6900]' : 'text-white hover:text-[#FF6900]'
                }`}
              >
                LATEST
              </Link>
              <Link
                to="/teams/men/squad"
                className={`d3-ty-nav transition-colors ${
                  location.pathname.startsWith('/teams') ? 'text-[#FF6900]' : 'text-white hover:text-[#FF6900]'
                }`}
              >
                SQUAD
              </Link>
              <span
                aria-disabled="true"
                title="Coming in Phase 1"
                className="d3-ty-nav text-white/30 cursor-not-allowed select-none"
              >
                VIDEO
              </span>
              <span
                aria-disabled="true"
                title="Coming in Phase 1"
                className="d3-ty-nav text-white/30 cursor-not-allowed select-none"
              >
                THE NEST
              </span>
            </nav>
          </div>

          {/* Center: Akwa United Crest */}
          <div className="flex justify-center">
            <Link to="/" className="flex items-center gap-2 group">
              <AkwaCrest className="h-9 w-9 lg:h-11 lg:w-11 text-white transition-transform duration-300 group-hover:scale-105" />
            </Link>
          </div>

          {/* Right: TICKETS (Active) + SHOP (Active) + Icons + Lang */}
          <div className="flex items-center justify-end gap-2 lg:gap-4">
            <Link
              to="/tickets"
              className="hidden sm:inline-flex items-center justify-center bg-[#FF6900] border-2 border-[#FF6900] px-4 py-1.5 d3-ty-nav-sm text-white transition-all duration-300 hover:bg-transparent hover:text-[#FF6900]"
            >
              TICKETS
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center bg-white border-2 border-white px-3.5 lg:px-4 py-1.5 d3-ty-nav-sm text-black transition-all duration-300 hover:bg-[#FF6900] hover:border-[#FF6900] hover:text-white"
            >
              SHOP
            </Link>
            <span
              aria-disabled="true"
              className="hidden md:flex p-1.5 text-white/30 cursor-not-allowed"
              title="Coming in Phase 1"
            >
              <User className="h-5 w-5" />
            </span>
            <span
              aria-disabled="true"
              className="hidden md:flex p-1.5 text-white/30 cursor-not-allowed"
              title="Coming in Phase 1"
            >
              <Search className="h-5 w-5" />
            </span>
            <div className="hidden xl:flex items-center gap-1 text-xs font-bold tracking-wider">
              <button
                onClick={() => setLang('EN')}
                className={`cursor-pointer ${lang === 'EN' ? 'text-[#FF6900]' : 'text-white/60 hover:text-white'}`}
              >
                EN
              </button>
              <span className="text-white/30">|</span>
              <button
                onClick={() => setLang('IBB')}
                className={`cursor-pointer ${lang === 'IBB' ? 'text-[#FF6900]' : 'text-white/60 hover:text-white'}`}
              >
                IBB
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Dark Left Hamburger Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[90] flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-[2px]" onClick={() => setDrawerOpen(false)} />
          <aside className="relative z-10 flex h-full w-full max-w-[360px] flex-col bg-black text-white overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/15 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <AkwaCrest className="h-8 w-8 text-white" />
                <span className="font-display text-lg font-bold uppercase tracking-wider">Akwa United FC</span>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1 text-white hover:text-[#FF6900] cursor-pointer"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 px-6 py-6 space-y-4">
              <Link
                to="/"
                onClick={() => setDrawerOpen(false)}
                className={`block font-display text-2xl font-bold uppercase ${
                  location.pathname === '/' ? 'text-[#FF6900]' : 'text-white hover:text-[#FF6900]'
                }`}
              >
                HOME
              </Link>

              {drawerSections.map((sec) => (
                <div key={sec.label} className="border-t border-white/10 pt-4">
                  {sec.active ? (
                    <>
                      <button
                        onClick={() => setOpenSection(openSection === sec.label ? '' : sec.label)}
                        className="flex w-full items-center justify-between font-display text-2xl font-bold uppercase text-white hover:text-[#FF6900] cursor-pointer"
                      >
                        <span>{sec.label}</span>
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${
                            openSection === sec.label ? 'rotate-180 text-[#FF6900]' : ''
                          }`}
                        />
                      </button>
                      {openSection === sec.label && (
                        <div className="mt-3 space-y-2.5 pl-2">
                          {sec.links.map((l) => (
                            <Link
                              key={l.name}
                              to={l.to}
                              onClick={() => setDrawerOpen(false)}
                              className={`block text-sm font-medium transition-colors ${
                                location.pathname === l.to
                                  ? 'text-[#FF6900] font-bold'
                                  : 'text-white/80 hover:text-white'
                              }`}
                            >
                              {l.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <div
                      aria-disabled="true"
                      className="flex w-full items-center justify-between font-display text-2xl font-bold uppercase text-white/25 cursor-not-allowed select-none"
                    >
                      <span>{sec.label}</span>
                      <span className="border border-white/15 px-2 py-0.5 text-[10px] tracking-widest text-white/35">
                        SOON
                      </span>
                    </div>
                  )}
                </div>
              ))}

              <div className="border-t border-white/10 pt-5 space-y-3">
                <Link
                  to="/shop"
                  onClick={() => setDrawerOpen(false)}
                  className="block w-full bg-[#FF6900] py-3 text-center font-display text-lg font-bold uppercase text-white hover:bg-[#e05a00]"
                >
                  OFFICIAL ONLINE STORE
                </Link>
                <Link
                  to="/shop/products/home-jersey-26-27"
                  onClick={() => setDrawerOpen(false)}
                  className="block w-full border border-white/30 py-3 text-center font-display text-lg font-bold uppercase text-white hover:border-white"
                >
                  26/27 MATCH HOME JERSEY
                </Link>
              </div>
            </div>

            <div className="border-t border-white/15 px-6 py-4 text-xs text-white/50">
              Godswill Akpabio Int. Stadium, Uyo, Akwa Ibom State
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
