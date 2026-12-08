import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { TeamShell, ClubCrestBadge } from '../components/TeamShell';
import { STANDINGS_26_27, NNL_CLUBS } from '../data/teamFixturesData';

export function StandingsPage() {
  const [filter, setFilter] = useState('FULL');
  const [menuOpen, setMenuOpen] = useState(false);
  const [sortBy, setSortBy] = useState('pts');
  const [expandedCode, setExpandedCode] = useState('AKW');

  const rows = useMemo(() => {
    const mapped = STANDINGS_26_27.map((item) => {
      const src = filter === 'HOME' ? item.home : filter === 'AWAY' ? item.away : item;
      return {
        code: item.code,
        name: NNL_CLUBS[item.code]?.name || item.code,
        p: src.p,
        w: src.w,
        d: src.d,
        l: src.l,
        gf: src.gf,
        ga: src.ga,
        gd: src.gf - src.ga,
        pts: src.pts,
        trend: item.trend,
      };
    });
    return mapped.sort((a, b) => b[sortBy] - a[sortBy] || b.gd - a.gd);
  }, [filter, sortBy]);

  return (
    <TeamShell>
      <section className="mx-auto max-w-[1280px] px-4 lg:px-6 xl:px-12 py-8 lg:py-14">
        {/* Header Row: STANDINGS + Orange Pill Filter Dropdown */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-[28px] lg:text-[34px] font-bold uppercase text-black">
            STANDINGS
          </h2>

          <nav aria-label="Standings filters" className="relative">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex h-8 items-center gap-2 rounded-[30px] border-2 border-[#FF6900] bg-[#FF6900] px-4 font-display text-sm font-bold uppercase tracking-wider text-white cursor-pointer hover:bg-[#e05a00] transition-colors"
            >
              <span>{filter}</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-36 overflow-hidden rounded-2xl border border-[#D1D1D1] bg-white shadow-lg z-30">
                {['FULL', 'HOME', 'AWAY'].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setFilter(opt);
                      setMenuOpen(false);
                    }}
                    className={`block w-full px-4 py-2.5 text-left font-display text-sm font-bold uppercase transition-colors cursor-pointer hover:bg-[#E7E7E7] ${
                      filter === opt ? 'text-[#FF6900]' : 'text-black'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </nav>
        </div>

        {/* Standings Table Container (rounded-2xl bordered card) */}
        <div className="overflow-x-auto rounded-2xl border border-[#D1D1D1] bg-white">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead>
              <tr className="h-[38px] border-b border-[#D1D1D1] font-display text-xs font-bold uppercase tracking-wider text-[#6D6D6D]">
                <th className="py-2 pl-5 pr-4">
                  <div className="flex items-center gap-10">
                    <span>POS</span>
                    <span>CLUB</span>
                  </div>
                </th>
                {[
                  { key: 'pts', label: 'PTS' },
                  { key: 'p', label: 'P' },
                  { key: 'w', label: 'W' },
                  { key: 'd', label: 'D' },
                  { key: 'l', label: 'L' },
                  { key: 'gf', label: 'GF' },
                  { key: 'ga', label: 'GA' },
                  { key: 'gd', label: 'GD' },
                ].map((col) => (
                  <th key={col.key} className="px-3 py-2 text-center">
                    <button
                      onClick={() => setSortBy(col.key)}
                      className={`inline-flex items-center gap-1 uppercase cursor-pointer hover:text-black ${
                        sortBy === col.key ? 'text-black' : ''
                      }`}
                    >
                      <span>{col.label}</span>
                      {sortBy === col.key && <ChevronUp className="h-3 w-3" />}
                    </button>
                  </th>
                ))}
                <th className="py-2 pl-3 pr-5 text-center">TREND</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((r, idx) => {
                const isOpen = expandedCode === r.code;
                return (
                  <React.Fragment key={r.code}>
                    <tr className="h-14 lg:h-16 border-t border-[#E7E7E7] bg-white hover:bg-[#F6F6F6] transition-colors">
                      <td className="py-2 pl-5 pr-4">
                        <div className="flex items-center gap-4">
                          <span className="w-5 text-center font-display text-base font-bold text-black">
                            {idx + 1}
                          </span>
                          <span className="h-6 w-px bg-[#D1D1D1]" />
                          <ClubCrestBadge code={r.code} size={32} />
                          <span className="font-display text-base lg:text-lg font-bold uppercase text-black">
                            {r.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 text-center font-display text-lg font-bold text-black">
                        {r.pts}
                      </td>
                      <td className="px-3 text-center text-sm text-[#3C3C3C]">{r.p}</td>
                      <td className="px-3 text-center text-sm text-[#3C3C3C]">{r.w}</td>
                      <td className="px-3 text-center text-sm text-[#3C3C3C]">{r.d}</td>
                      <td className="px-3 text-center text-sm text-[#3C3C3C]">{r.l}</td>
                      <td className="px-3 text-center text-sm text-[#3C3C3C]">{r.gf}</td>
                      <td className="px-3 text-center text-sm text-[#3C3C3C]">{r.ga}</td>
                      <td className="px-3 text-center text-sm font-medium text-[#3C3C3C]">
                        {r.gd > 0 ? `+${r.gd}` : r.gd}
                      </td>
                      <td className="py-2 pl-3 pr-5 text-center">
                        <button
                          onClick={() => setExpandedCode(isOpen ? '' : r.code)}
                          aria-label={isOpen ? 'Collapse performance graph' : 'Expand performance graph'}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#FF6900] text-[#FF6900] hover:bg-[#FF6900] hover:text-white transition-colors cursor-pointer"
                        >
                          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </button>
                      </td>
                    </tr>

                    {/* Expandable Black PERFORMANCE GRAPH Row (1:1 Venezia) */}
                    {isOpen && (
                      <tr className="bg-black text-white">
                        <td colSpan={10} className="border-l-[6px] border-[#FF6900] px-6 py-4">
                          <p className="font-display text-xs font-bold uppercase tracking-widest text-white/80 mb-4">
                            PERFORMANCE GRAPH &middot; {r.name}
                          </p>
                          <div className="relative flex items-center justify-between gap-2 overflow-x-auto pb-1 no-scrollbar">
                            <div className="pointer-events-none absolute left-2 right-2 top-[6px] h-px bg-white/40" />
                            {Array.from({ length: 16 }).map((_, mdIdx) => {
                              const res = r.trend[mdIdx];
                              const dotColor =
                                res === 'W'
                                  ? 'bg-[#16A34A] border-white'
                                  : res === 'D'
                                  ? 'bg-[#888888] border-white'
                                  : res === 'L'
                                  ? 'bg-[#EB0000] border-white'
                                  : 'bg-[#2A2A2A] border-[#555555]';
                              return (
                                <div key={mdIdx} className="relative z-10 flex flex-col items-center gap-1.5 shrink-0">
                                  <span
                                    title={res ? `Matchday ${mdIdx + 1}: ${res}` : `Matchday ${mdIdx + 1}: Upcoming`}
                                    className={`h-3 w-3 rounded-full border ${dotColor}`}
                                  />
                                  <span
                                    className={`font-display text-[11px] font-bold ${
                                      res ? 'text-white' : 'text-white/35'
                                    }`}
                                  >
                                    {mdIdx + 1}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </TeamShell>
  );
}
