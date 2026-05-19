import type { Match } from "@/lib/cricket-types";
import { getMockMatches } from "@/lib/cricket-mock";

/**
 * Service layer for cricket data.
 * Swap fetchMatches() to call a real API (e.g. cricketdata.org) with an API key.
 */
export async function fetchMatches(): Promise<Match[]> {
  // Simulate network latency
  await new Promise((r) => setTimeout(r, 400));
  return getMockMatches();
}
