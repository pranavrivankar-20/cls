import type { Match } from "@/lib/cricket-types";
import { StatusBadge } from "./status-badge";
import { MapPin, Calendar, CloudSun } from "lucide-react";

function TeamBadge({
  shortName,
  color,
  align = "left",
}: {
  shortName: string;
  color: string;
  align?: "left" | "right";
}) {
  return (
    <div
      className={`flex items-center gap-2 ${align === "right" ? "flex-row-reverse" : ""}`}
    >
      <span
        className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      >
        {shortName}
      </span>
      <span className="text-base font-semibold text-[#1a2638]">{shortName}</span>
    </div>
  );
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    day: "numeric",
    month: "short",
  });
}

export function LiveMatchCard({ match }: { match: Match }) {
  const inns = match.currentInnings;
  return (
    <article className="group rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-xl sm:p-6">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium uppercase tracking-wider text-[#34495e]/70">
            {match.series} · {match.matchType}
          </p>
          <h3 className="mt-0.5 truncate text-base font-semibold text-[#1a2638]">
            {match.teamA.name} vs {match.teamB.name}
          </h3>
        </div>
        <StatusBadge status={match.status} />
      </header>

      <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <TeamBadge shortName={match.teamA.shortName} color={match.teamA.color} />
        <span className="text-xs font-bold uppercase tracking-widest text-[#34495e]/60">
          vs
        </span>
        <TeamBadge
          shortName={match.teamB.shortName}
          color={match.teamB.color}
          align="right"
        />
      </div>

      {inns && (
        <div className="mt-5 rounded-xl bg-[#1a5f2d] p-4 text-white">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm font-medium opacity-90">
              {inns.team.shortName} batting
            </span>
            <span className="text-xs opacity-80">RR {inns.runRate.toFixed(2)}</span>
          </div>
          <div className="mt-1 flex items-baseline gap-2 font-mono-score">
            <span className="text-4xl font-bold tracking-tight sm:text-5xl">
              {inns.runs}
              <span className="text-[#f39c12]">/{inns.wickets}</span>
            </span>
            <span className="text-base font-medium opacity-85">
              ({inns.overs} ov)
            </span>
          </div>
        </div>
      )}

      {match.batsmen && match.batsmen.length > 0 && (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#34495e]/70">
              Batsmen
            </h4>
            <ul className="space-y-1 text-sm">
              {match.batsmen.map((b) => (
                <li
                  key={b.name}
                  className="flex items-center justify-between gap-2 rounded-md bg-[#ecf0f1] px-2.5 py-1.5"
                >
                  <span className="truncate font-medium text-[#1a2638]">
                    {b.name}
                    {b.onStrike && (
                      <span
                        className="ml-1 text-[#e74c3c]"
                        aria-label="on strike"
                      >
                        *
                      </span>
                    )}
                  </span>
                  <span className="font-mono-score text-[#34495e]">
                    {b.runs}({b.balls}){" "}
                    <span className="text-xs text-[#34495e]/70">
                      SR {b.strikeRate.toFixed(1)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {match.bowler && (
            <div>
              <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#34495e]/70">
                Bowler
              </h4>
              <div className="rounded-md bg-[#ecf0f1] px-2.5 py-1.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[#1a2638]">
                    {match.bowler.name}
                  </span>
                  <span className="font-mono-score text-[#34495e]">
                    {match.bowler.wickets}/{match.bowler.runs}
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-[#34495e]/70">
                  {match.bowler.overs} ov · Econ {match.bowler.economy.toFixed(1)}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {match.commentary && match.commentary.length > 0 && (
        <div className="mt-4 border-t border-[#ecf0f1] pt-3">
          <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#34495e]/70">
            Commentary
          </h4>
          <p className="text-sm italic text-[#34495e]">
            "{match.commentary[0]}"
          </p>
        </div>
      )}

      <footer className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#34495e]/80">
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {match.venue}, {match.city}
        </span>
        {match.weather && (
          <span className="inline-flex items-center gap-1">
            <CloudSun className="h-3.5 w-3.5" aria-hidden="true" />
            {match.weather.tempC}°C · {match.weather.condition}
          </span>
        )}
        {match.toss && (
          <span className="basis-full text-[#34495e]/70">{match.toss}</span>
        )}
      </footer>
    </article>
  );
}

export function UpcomingMatchCard({ match }: { match: Match }) {
  return (
    <article className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="truncate text-xs font-medium uppercase tracking-wider text-[#34495e]/70">
          {match.series} · {match.matchType}
        </p>
        <StatusBadge status={match.status} />
      </div>
      <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <TeamBadge shortName={match.teamA.shortName} color={match.teamA.color} />
        <span className="text-xs font-bold uppercase text-[#34495e]/60">vs</span>
        <TeamBadge
          shortName={match.teamB.shortName}
          color={match.teamB.color}
          align="right"
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#34495e]/80">
        <span className="inline-flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          {formatTime(match.startTime)}
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {match.city}
        </span>
      </div>
    </article>
  );
}

export function CompletedMatchCard({ match }: { match: Match }) {
  return (
    <article className="rounded-lg bg-white p-3.5 shadow-sm ring-1 ring-black/5 transition hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-xs font-medium uppercase tracking-wider text-[#34495e]/70">
          {match.matchType} · {match.city}
        </p>
        <StatusBadge status={match.status} />
      </div>
      <div className="mt-2 space-y-1 font-mono-score text-sm">
        {match.previousInnings && (
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#1a2638]">
              {match.previousInnings.team.shortName}
            </span>
            <span className="text-[#34495e]">
              {match.previousInnings.runs}/{match.previousInnings.wickets} (
              {match.previousInnings.overs})
            </span>
          </div>
        )}
        {match.currentInnings && (
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#1a2638]">
              {match.currentInnings.team.shortName}
            </span>
            <span className="text-[#34495e]">
              {match.currentInnings.runs}/{match.currentInnings.wickets} (
              {match.currentInnings.overs})
            </span>
          </div>
        )}
      </div>
      {match.result && (
        <p className="mt-2 text-xs font-medium text-[#1a5f2d]">{match.result}</p>
      )}
    </article>
  );
}
