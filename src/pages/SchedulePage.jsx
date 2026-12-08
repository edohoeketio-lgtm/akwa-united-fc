import React from 'react';
import { TeamShell, MatchFixtureCard } from '../components/TeamShell';
import { SCHEDULE_26_27_LEAGUE, SCHEDULE_26_27_CUP } from '../data/teamFixturesData';

export function SchedulePage() {
  return (
    <TeamShell>
      {/* Competition Block 1: NNL Conference B 26/27 */}
      <section className="mx-auto max-w-[1280px] px-4 lg:px-6 xl:px-12 pt-6 lg:pt-12 pb-6 lg:pb-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl lg:text-[30px] font-bold uppercase text-black">
            CALENDAR AND RESULTS
          </h2>
          <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-[#6D6D6D]">
            NNL CONFERENCE B &middot; 26/27
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {SCHEDULE_26_27_LEAGUE.map((m) => (
            <MatchFixtureCard key={m.id} match={m} />
          ))}
        </div>
      </section>

      {/* Competition Block 2: President Federation Cup */}
      <section className="mx-auto max-w-[1280px] px-4 lg:px-6 xl:px-12 pt-4 pb-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl lg:text-[30px] font-bold uppercase text-black">
            CALENDAR AND RESULTS
          </h2>
          <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-[#6D6D6D]">
            PRESIDENT FEDERATION CUP
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {SCHEDULE_26_27_CUP.map((m) => (
            <MatchFixtureCard key={m.id} match={m} />
          ))}
        </div>
      </section>
    </TeamShell>
  );
}
