import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClubHeader } from '../components/ClubHeader';
import { ClubFooter } from '../components/ClubFooter';
import { AkwaCrest } from '../components/AkwaCrest';
import { SQUAD_GROUPS, LATEST_NEWS } from '../data/akwaData';

export function SquadPage() {
  const [activeTab, setActiveTab] = useState('Team');

  const tabs = ['News', 'Team', 'Calendar and Results', 'Standings'];

  return (
    <div className="min-h-screen bg-white text-black">
      <ClubHeader />

      <main>
        {/* 1. Image Header (420px tall on desktop, bg-black) */}
        <section className="relative h-[280px] lg:h-[420px] w-full overflow-hidden bg-black text-white">
          <img
            src="/images/akwa-squad-huddle.jpg"
            alt="Akwa United Men's First Team"
            className="h-full w-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <span className="font-display text-sm font-bold uppercase tracking-widest text-[#FF6900] mb-2">
              SEASON 26/27 &middot; HEAD COACH PAUL OFFOR
            </span>
            <h1 className="d3-ty-uber-1 text-white">MEN&apos;S TEAM</h1>
          </div>
        </section>

        {/* 2. Sub-Navigation Bar (53px tall) */}
        <div className="border-b border-[#E7E7E7] bg-white">
          <div className="mx-auto flex h-[53px] max-w-[1600px] items-center justify-center gap-6 lg:gap-10 px-4 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative h-full shrink-0 font-display text-sm lg:text-base font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === tab
                    ? 'text-black after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:bg-[#FF6900]'
                    : 'text-[#6D6D6D] hover:text-black'
                }`}
              >
                {tab}
              </button>
            ))}
            <span className="hidden sm:inline-block border-l border-[#D1D1D1] pl-6 font-display text-sm font-bold uppercase text-[#6D6D6D]">
              Season 26/27
            </span>
          </div>
        </div>

        {/* 3. Team Roster (4 position blocks, 1:1 Venezia card geometry) */}
        <section className="mx-auto max-w-[1600px] px-4 lg:px-6 xl:px-12 py-8 lg:py-14">
          {SQUAD_GROUPS.map((group) => (
            <div key={group.role} className="mb-16">
              <h2 className="d3-ty-uber-3 mb-6 lg:mb-8 text-black">{group.role}</h2>
              <div className="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-3 lg:gap-x-6 lg:gap-y-8 2xl:grid-cols-4">
                {group.players.map((player) => (
                  <Link
                    key={`${player.number}-${player.lastName}`}
                    to="/shop/products/home-jersey-26-27"
                    className="group relative block aspect-[2/3] w-full overflow-hidden bg-[#F2F2F2]"
                  >
                    {/* Faint top-right crest watermark */}
                    <div className="pointer-events-none absolute -right-8 top-4 opacity-[0.06]">
                      <AkwaCrest className="h-56 w-56 text-black" accent="#FF6900" />
                    </div>

                    {/* Top-left player name */}
                    <div className="relative z-20 px-3 py-3 md:px-5 md:py-6">
                      <p className="text-xs md:text-base uppercase tracking-wide text-[#3C3C3C]">
                        {player.firstName}
                      </p>
                      <h3 className="d3-ty-h3-uppercase text-black line-clamp-1">
                        {player.lastName}
                      </h3>
                    </div>

                    {/* Left-edge giant outlined rotated jersey number */}
                    <div className="pointer-events-none absolute left-2 top-1/2 z-10 -translate-y-1/2 -rotate-90 origin-center">
                      <span className="jersey-number-outline text-6xl md:text-8xl leading-none select-none">
                        {player.number}
                      </span>
                    </div>

                    {/* Bottom-anchored grey footballer silhouette zooming on hover */}
                    <svg
                      viewBox="0 0 300 340"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-2 right-0 z-10 h-[76%] w-[88%] transition-transform duration-2000 ease-power-4 group-hover:scale-110"
                    >
                      <circle cx="165" cy="96" r="46" fill="#CCCCCC" />
                      <path
                        d="M72 340C72 248 106 186 165 186C224 186 258 248 258 340H72Z"
                        fill="#CCCCCC"
                      />
                      <path
                        d="M142 152H188V194C188 205 178 214 165 214C152 214 142 205 142 194V152Z"
                        fill="#CCCCCC"
                      />
                    </svg>

                    {/* Subtle bottom orange accent bar on hover */}
                    <div className="absolute bottom-0 left-0 right-0 z-30 h-1 bg-[#FF6900] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* 4. Editorial Grid: News (16:9 landscape cards) */}
        <section className="mx-auto max-w-[1600px] border-t border-[#E7E7E7] px-4 lg:px-6 xl:px-12 py-12 lg:py-16">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="d3-ty-uber-2 text-black">NEWS</h2>
            <button className="border-2 border-black px-5 py-2 d3-ty-nav-sm text-black hover:bg-black hover:text-white transition-all duration-300 cursor-pointer">
              LOAD MORE
            </button>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
            {LATEST_NEWS.slice(0, 3).map((item) => (
              <article key={item.id} className="group/card cursor-pointer">
                <figure className="aspect-video w-full overflow-hidden bg-[#F2F2F2]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-2000 ease-power-4 group-hover/card:scale-110"
                  />
                </figure>
                <div className="pt-4">
                  <h3 className="d3-ty-subtitle-3-uppercase text-black group-hover/card:text-[#FF6900] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-[#6D6D6D]">{item.date}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <ClubFooter />
    </div>
  );
}
