import React, { useState, useMemo } from 'react';
import { ChevronDown } from 'lucide-react';
import { TeamShell, MatchFixtureCard, ClubCrestBadge } from '../components/TeamShell';
import { SEASON_25_26_FIXTURES, STANDINGS_26_27 } from '../data/teamFixturesData';

export function Season2025Page() {
  const [filter, setFilter] = useState('FULL');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTrend, setShowTrend] = useState(true);

  const compactRows = useMemo(() => {
    return STANDINGS_26_27.map((item) => {
      const src = filter === 'HOME' ? item.home : filter === 'AWAY' ? item.away : item;
      return {
        code: item.code,
        pts: src.pts,
        w: src.w,
        d: src.d,
        l: src.l,
        gf: src.gf,
        ga: src.ga,
        trendDir: item.trendDir,
      };
    }).sort((a, b) => b.pts - a.pts);
  }, [filter]);

  return (
    <TeamShell>
      <section className="mx-auto max-w-[1280px] px-4 lg:px-6 xl:px-12 py-8 lg:py-14">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-12 items-start">
          {/* Left Column (8 cols): 25/26 Calendar and Results */}
          <div className="lg:col-span-8">
            <h2 className="font-display text-2xl lg:text-[30px] font-bold uppercase text-black mb-6">
              CALENDAR AND RESULTS
            </h2>
            <div className="flex flex-col gap-2">
              {SEASON_25_26_FIXTURES.map((m) => (
                <MatchFixtureCard key={m.id} match={m} />
              ))}
            </div>
          </div>

          {/* Right Column (4 cols): Compact Standings + Show Trend Toggle */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-center font-display text-2xl lg:text-[30px] font-bold uppercase text-black">
              STANDINGS
            </h2>

            {/* Full-width Pill Filter */}
            <div className="relative">
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="flex h-8 w-full items-center justify-center gap-2 rounded-[30px] bg-[#FF6900] font-display text-sm font-bold uppercase tracking-wider text-white cursor-pointer hover:bg-[#e05a00] transition-colors"
              >
                <span>{filter}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
              </button>
              {menuOpen && (
                <div className="absolute left-0 right-0 mt-2 overflow-hidden rounded-2xl border border-[#D1D1D1] bg-white shadow-lg z-30">
                  {['FULL', 'HOME', 'AWAY'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => {
                        setFilter(opt);
                        setMenuOpen(false);
                      }}
                      className={`block w-full px-4 py-2.5 text-center font-display text-sm font-bold uppercase hover:bg-[#E7E7E7] cursor-pointer ${
                        filter === opt ? 'text-[#FF6900]' : 'text-black'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Show Trend Toggle Row */}
            <div className="flex h-8 items-center justify-between px-1">
              <span className="text-sm font-bold text-black">Show Trend</span>
              <button
                onClick={() => setShowTrend((s) => !s)}
                aria-label="Toggle trend arrows"
                className={`relative h-6 w-12 rounded-[20px] transition-colors cursor-pointer ${
                  showTrend ? 'bg-[#FF6900]/25' : 'bg-[#E7E7E7]'
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-[#FF6900] transition-all ${
                    showTrend ? 'left-[26px]' : 'left-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Compact 8-Column Standings Card */}
            <div className="overflow-x-auto rounded-2xl border border-[#D1D1D1] bg-white">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="h-9 border-b border-[#D1D1D1] font-display text-[11px] font-bold uppercase text-[#6D6D6D]">
                    <th className="pl-3 pr-1">POS</th>
                    <th className="px-1">CLUB</th>
                    <th className="px-1.5 text-center text-black">PTS</th>
                    <th className="px-1 text-center">W</th>
                    <th className="px-1 text-center">D</th>
                    <th className="px-1 text-center">L</th>
                    <th className="px-1 text-center">GF</th>
                    <th className="pl-1 pr-3 text-center">GA</th>
                  </tr>
                </thead>
                <tbody>
                  {compactRows.map((r, idx) => (
                    <tr key={r.code} className="h-10 border-t border-[#E7E7E7] bg-white hover:bg-[#F6F6F6]">
                      <td className="pl-3 pr-1">
                        <div className="flex items-center gap-1">
                          {showTrend && (
                            <span
                              className={`text-[9px] leading-none ${
                                r.trendDir === 'up'
                                  ? 'text-[#16A34A]'
                                  : r.trendDir === 'down'
                                  ? 'text-[#EB0000]'
                                  : 'text-transparent'
                              }`}
                            >
                              {r.trendDir === 'up' ? '▲' : r.trendDir === 'down' ? '▼' : '•'}
                            </span>
                          )}
                          <span className="font-display text-sm font-bold text-black">{idx + 1}</span>
                        </div>
                      </td>
                      <td className="px-1">
                        <div className="flex items-center gap-1.5">
                          <ClubCrestBadge code={r.code} size={24} />
                          <span className="font-display text-sm font-bold uppercase text-black">
                            {r.code}
                          </span>
                        </div>
                      </td>
                      <td className="px-1.5 text-center font-display text-sm font-bold text-black">
                        {r.pts}
                      </td>
                      <td className="px-1 text-center text-xs text-[#3C3C3C]">{r.w}</td>
                      <td className="px-1 text-center text-xs text-[#3C3C3C]">{r.d}</td>
                      <td className="px-1 text-center text-xs text-[#3C3C3C]">{r.l}</td>
                      <td className="px-1 text-center text-xs text-[#3C3C3C]">{r.gf}</td>
                      <td className="pl-1 pr-3 text-center text-xs text-[#3C3C3C]">{r.ga}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </TeamShell>
  );
}
