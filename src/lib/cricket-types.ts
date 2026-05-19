export type MatchStatus = "LIVE" | "SCHEDULED" | "COMPLETED";

export interface Team {
  name: string;
  shortName: string;
  color: string;
}

export interface BatsmanStats {
  name: string;
  runs: number;
  balls: number;
  strikeRate: number;
  onStrike?: boolean;
}

export interface BowlerStats {
  name: string;
  overs: number;
  runs: number;
  wickets: number;
  economy: number;
}

export interface InningsScore {
  team: Team;
  runs: number;
  wickets: number;
  overs: number;
  runRate: number;
}

export interface Match {
  id: string;
  status: MatchStatus;
  teamA: Team;
  teamB: Team;
  venue: string;
  city: string;
  startTime: string; // ISO
  series: string;
  matchType: string; // T20, ODI, Test
  weather?: { tempC: number; condition: string };
  toss?: string;
  currentInnings?: InningsScore;
  previousInnings?: InningsScore;
  batsmen?: BatsmanStats[];
  bowler?: BowlerStats;
  commentary?: string[];
  result?: string;
}
