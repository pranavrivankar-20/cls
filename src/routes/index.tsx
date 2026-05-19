import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { RefreshCw, Search, Trophy } from "lucide-react";
import { useMatches } from "@/hooks/use-matches";
import {
  CompletedMatchCard,
  LiveMatchCard,
  UpcomingMatchCard,
} from "@/components/cricket/match-card";
import { ErrorState, LoadingSpinner } from "@/components/cricket/state-views";
import type { Match, MatchStatus } from "@/lib/cricket-types";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const STATUS_ORDER: Record<MatchStatus, number> = {
  LIVE: 0,
  SCHEDULED: 1,
  COMPLETED: 2,
};

const SEARCH_KEY = "cricket-tracker:last-search";

function filterAndSort(matches: Match[], query: string): Match[] {
  const q = query.trim().toLowerCase();
  const filtered = q
    ? matches.filter(
        (m) =>
          m.teamA.name.toLowerCase().includes(q) ||
          m.teamB.name.toLowerCase().includes(q) ||
          m.teamA.shortName.toLowerCase().includes(q) ||
          m.teamB.shortName.toLowerCase().includes(q),
      )
    : matches;

  return [...filtered].sort((a, b) => {
    const s = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
    if (s !== 0) return s;
    return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
  });
}

function HomePage() {
  const { data, isLoading, isError, error, refetch, isFetching, dataUpdatedAt } =
    useMatches();
  const [query, setQuery] = useState("");
  const [showCompleted, setShowCompleted] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SEARCH_KEY);
      if (saved) setQuery(saved);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SEARCH_KEY, query);
    } catch {
      /* ignore */
    }
  }, [query]);

  const sorted = useMemo(() => filterAndSort(data ?? [], query), [data, query]);

  const live = sorted.filter((m) => m.status === "LIVE");
  const upcoming = sorted.filter((m) => m.status === "SCHEDULED");
  const completed = sorted.filter((m) => m.status === "COMPLETED");

  const lastUpdated = dataUpdatedAt
    ? new Date(dataUpdatedAt).toLocaleTimeString()
    : "—";

  return (
    <div className="min-h-screen bg-[#ecf0f1]">
      <header className="sticky top-0 z-20 border-b border-black/5 bg-[#1a5f2d] text-white shadow-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f39c12]">
              <Trophy className="h-5 w-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight sm:text-lg">
                Live Cricket Tracker
              </h1>
              <p className="text-[11px] text-white/70">
                Updated {lastUpdated} · auto-refresh 30s
              </p>
            </div>
          </div>
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-2 text-sm font-medium text-white transition hover:bg-white/20 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Refresh matches"
          >
            <RefreshCw
              className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <section aria-label="Search and filters" className="mb-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label htmlFor="team-search" className="sr-only">
              Search by team
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#34495e]/60"
                aria-hidden="true"
              />
              <input
                id="team-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by team (India, AUS, England...)"
                className="w-full rounded-lg border border-black/10 bg-white py-2.5 pl-9 pr-3 text-sm text-[#1a2638] shadow-sm transition focus:border-[#1a5f2d] focus:outline-none focus:ring-2 focus:ring-[#1a5f2d]/30"
              />
            </div>
            <div className="flex items-center gap-2 text-xs text-[#34495e]">
              <span className="rounded-full bg-white px-2.5 py-1 font-medium shadow-sm">
                {live.length} Live
              </span>
              <span className="rounded-full bg-white px-2.5 py-1 font-medium shadow-sm">
                {upcoming.length} Upcoming
              </span>
              <span className="rounded-full bg-white px-2.5 py-1 font-medium shadow-sm">
                {completed.length} Done
              </span>
            </div>
          </div>
        </section>

        {isLoading && <LoadingSpinner />}

        {isError && (
          <ErrorState
            message={
              error instanceof Error
                ? error.message
                : "Something went wrong while fetching match data."
            }
            onRetry={() => refetch()}
          />
        )}

        {!isLoading && !isError && (
          <>
            <section aria-labelledby="live-heading" className="mb-8">
              <h2
                id="live-heading"
                className="mb-3 text-xs font-bold uppercase tracking-widest text-[#1a5f2d]"
              >
                Live Matches
              </h2>
              {live.length > 0 ? (
                <div className="grid gap-4 lg:grid-cols-2">
                  {live.map((m) => (
                    <LiveMatchCard key={m.id} match={m} />
                  ))}
                </div>
              ) : (
                <p className="rounded-lg bg-white p-4 text-sm text-[#34495e] shadow-sm">
                  No live matches right now.
                </p>
              )}
            </section>

            <section aria-labelledby="upcoming-heading" className="mb-8">
              <h2
                id="upcoming-heading"
                className="mb-3 text-xs font-bold uppercase tracking-widest text-[#1a5f2d]"
              >
                Upcoming
              </h2>
              {upcoming.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {upcoming.map((m) => (
                    <UpcomingMatchCard key={m.id} match={m} />
                  ))}
                </div>
              ) : (
                <p className="rounded-lg bg-white p-4 text-sm text-[#34495e] shadow-sm">
                  No upcoming matches match your search.
                </p>
              )}
            </section>

            <section aria-labelledby="completed-heading">
              <div className="mb-3 flex items-center justify-between">
                <h2
                  id="completed-heading"
                  className="text-xs font-bold uppercase tracking-widest text-[#1a5f2d]"
                >
                  Recently Completed
                </h2>
                <button
                  onClick={() => setShowCompleted((v) => !v)}
                  className="text-xs font-semibold text-[#34495e] hover:text-[#1a5f2d]"
                  aria-expanded={showCompleted}
                >
                  {showCompleted ? "Hide" : "Show"}
                </button>
              </div>
              {showCompleted &&
                (completed.length > 0 ? (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {completed.map((m) => (
                      <CompletedMatchCard key={m.id} match={m} />
                    ))}
                  </div>
                ) : (
                  <p className="rounded-lg bg-white p-4 text-sm text-[#34495e] shadow-sm">
                    No completed matches to show.
                  </p>
                ))}
            </section>
          </>
        )}
      </main>

      <footer className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-[#34495e]/70 sm:px-6">
        Live Cricket Tracker · Scores auto-refresh every 30 seconds
      </footer>
    </div>
  );
}
