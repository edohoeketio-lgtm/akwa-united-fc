import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ClubHeader } from './ClubHeader';
import { ClubFooter } from './ClubFooter';
import { NNL_CLUBS } from '../data/teamFixturesData';

export function ClubCrestBadge({ code, size = 40 }) {
  const club = NNL_CLUBS[code] || { code, name: code, logo: null, bg: '#222222', fg: '#FFFFFF', accent: '#FF6900' };

  if (club.logo) {
    return (
      <img
        src={club.logo}
        alt={club.name}
        style={{ width: size, height: size }}
        className="object-contain shrink-0 select-none"
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 select-none"
      aria-label={club.name}
    >
      <path
        d="M6 5H38V23C38 32.5 29.8 38.5 22 41C14.2 38.5 6 32.5 6 23V5Z"
        fill={club.bg}
        stroke={club.accent}
        strokeWidth="2.5"
      />
      <path d="M6 12H38" stroke={club.accent} strokeWidth="1.5" opacity="0.7" />
      <text
        x="22"
        y="27"
        textAnchor="middle"
        fill={club.fg}
        fontFamily="Barlow Condensed, Arial Narrow, sans-serif"
        fontWeight="800"
        fontSize="13"
        letterSpacing="0.5"
      >
        {club.code}
      </text>
    </svg>
  );
}

export function MatchFixtureCard({ match }) {
  const home = NNL_CLUBS[match.home] || { code: match.home, name: match.home };
  const away = NNL_CLUBS[match.away] || { code: match.away, name: match.away };
  const played = match.homeScore !== null && match.awayScore !== null;

  return (
    <article
      className="rounded-lg border border-[#D1D1D1] bg-white px-4 py-3 md:px-6 md:py-5 transition-colors hover:border-black/40"
      style={{
        backgroundImage:
          'repeating-linear-gradient(-45deg, rgba(0,0,0,0.015) 0px, rgba(0,0,0,0.015) 14px, transparent 14px, transparent 28px)',
      }}
    >
      <div className="flex flex-col gap-3 md:grid md:grid-cols-12 md:items-center md:gap-3">
        {/* Left: Matchday + Date | Time */}
        <div className="flex items-center justify-between md:col-span-3 md:flex-col md:items-start md:gap-1">
          <span className="font-display text-sm font-bold uppercase tracking-wider text-[#3C3C3C]">
            {match.round}
          </span>
          <div className="flex items-center divide-x divide-[#D1D1D1] text-xs font-medium text-[#3C3C3C]">
            <span className="pr-2">{match.date}</span>
            <span className="pl-2">{match.time}</span>
          </div>
        </div>

        {/* Center: Home + Crest + Score/VS + Crest + Away */}
        <div className="flex items-center justify-center gap-3 md:col-span-6">
          {/* Home Team */}
          <div className="flex flex-1 items-center justify-end gap-2.5 sm:gap-3 min-w-0">
            <span className="hidden sm:inline font-display text-lg lg:text-xl font-bold uppercase text-black truncate text-right">
              {home.name}
            </span>
            <span className="sm:hidden font-display text-base font-bold uppercase text-black">
              {home.code}
            </span>
            <ClubCrestBadge code={match.home} size={40} />
          </div>

          {/* Score or VS */}
          <div className="w-fit shrink-0 px-1 sm:px-2">
            {played ? (
              <div className="flex items-center divide-x divide-[#D1D1D1] font-display text-2xl lg:text-[30px] font-bold leading-none text-black">
                <span className="pr-2.5">{match.homeScore}</span>
                <span className="pl-2.5">{match.awayScore}</span>
              </div>
            ) : (
              <span className="font-display text-base font-bold uppercase tracking-wider text-[#3C3C3C]">
                VS
              </span>
            )}
          </div>

          {/* Away Team */}
          <div className="flex flex-1 items-center justify-start gap-2.5 sm:gap-3 min-w-0">
            <ClubCrestBadge code={match.away} size={40} />
            <span className="hidden sm:inline font-display text-lg lg:text-xl font-bold uppercase text-black truncate">
              {away.name}
            </span>
            <span className="sm:hidden font-display text-base font-bold uppercase text-black">
              {away.code}
            </span>
          </div>
        </div>

        {/* Right: Empty actions column matching Venezia 12-col rhythm */}
        <div className="hidden md:block md:col-span-3" />
      </div>
    </article>
  );
}

export function TeamShell({ children }) {
  const location = useLocation();

  const tabs = [
    { label: 'Team', to: '/teams/men/squad' },
    { label: 'Calendar and Results', to: '/teams/men/schedule' },
    { label: 'Standings', to: '/teams/men/standing' },
    { label: 'Season 25/26', to: '/teams/men/season2025' },
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      <ClubHeader />

      <main>
        {/* Shared Hero Banner (180px mobile / 420px desktop) */}
        <section className="relative h-[180px] lg:h-[420px] w-full overflow-hidden bg-black text-white">
          <img
            src="/images/akwa-squad-huddle.jpg"
            alt="Akwa United Men's First Team"
            className="h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF6900] mb-1.5">
              NNL CONFERENCE B &middot; HEAD COACH PAUL OFFOR
            </span>
            <h1 className="font-display text-[2.25rem] lg:text-[3.375rem] font-bold uppercase leading-none text-white">
              MEN&apos;S TEAM
            </h1>
          </div>
        </section>

        {/* Shared Sub-Navigation Bar */}
        <nav className="border-b border-[#E7E7E7] bg-white">
          <div className="mx-auto flex max-w-[1440px] items-center justify-start sm:justify-center gap-6 lg:gap-10 px-4 lg:px-12 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => {
              const active = location.pathname === tab.to;
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`relative shrink-0 py-4 font-display text-base lg:text-lg font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? 'text-black after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:bg-black'
                      : 'text-[#6D6D6D] hover:text-black'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>
        </nav>

        {children}
      </main>

      <ClubFooter />
    </div>
  );
}
