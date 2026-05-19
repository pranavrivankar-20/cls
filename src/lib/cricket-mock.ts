import type { Match, Team } from "./cricket-types";

const teams: Record<string, Team> = {
  IND: { name: "India", shortName: "IND", color: "#0a3d91" },
  AUS: { name: "Australia", shortName: "AUS", color: "#ffcc00" },
  ENG: { name: "England", shortName: "ENG", color: "#cf142b" },
  PAK: { name: "Pakistan", shortName: "PAK", color: "#01411c" },
  NZ: { name: "New Zealand", shortName: "NZ", color: "#000000" },
  SA: { name: "South Africa", shortName: "SA", color: "#007749" },
  SL: { name: "Sri Lanka", shortName: "SL", color: "#003478" },
  WI: { name: "West Indies", shortName: "WI", color: "#7b1416" },
};

const now = Date.now();

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getMockMatches(): Match[] {
  // Vary live scores slightly to simulate updates
  const indRuns = 142 + rand(0, 8);
  const indOvers = 15 + Math.random() * 0.5;
  const indWickets = 3;

  return [
    {
      id: "m1",
      status: "LIVE",
      teamA: teams.IND,
      teamB: teams.AUS,
      venue: "Melbourne Cricket Ground",
      city: "Melbourne",
      startTime: new Date(now - 1000 * 60 * 60).toISOString(),
      series: "Border-Gavaskar Trophy",
      matchType: "T20",
      weather: { tempC: 24, condition: "Clear" },
      toss: "India won the toss and chose to bat",
      currentInnings: {
        team: teams.IND,
        runs: indRuns,
        wickets: indWickets,
        overs: Number(indOvers.toFixed(1)),
        runRate: Number((indRuns / indOvers).toFixed(2)),
      },
      batsmen: [
        {
          name: "V. Kohli",
          runs: 58 + rand(0, 4),
          balls: 42,
          strikeRate: 138.1,
          onStrike: true,
        },
        { name: "S. Iyer", runs: 34, balls: 28, strikeRate: 121.4 },
      ],
      bowler: {
        name: "M. Starc",
        overs: 3.2,
        runs: 28,
        wickets: 1,
        economy: 8.4,
      },
      commentary: [
        "Kohli punches it through covers for FOUR!",
        "Tight over from Starc, just 4 runs off it.",
        "SIX! Iyer lofts it over long-on.",
      ],
    },
    {
      id: "m2",
      status: "LIVE",
      teamA: teams.ENG,
      teamB: teams.SA,
      venue: "Lord's",
      city: "London",
      startTime: new Date(now - 1000 * 60 * 90).toISOString(),
      series: "ICC World Cup",
      matchType: "ODI",
      weather: { tempC: 18, condition: "Cloudy" },
      toss: "England won the toss and chose to bowl",
      currentInnings: {
        team: teams.SA,
        runs: 218 + rand(0, 6),
        wickets: 5,
        overs: 34.2,
        runRate: 6.35,
      },
      batsmen: [
        {
          name: "H. Klaasen",
          runs: 72,
          balls: 58,
          strikeRate: 124.1,
          onStrike: true,
        },
        { name: "D. Miller", runs: 41, balls: 33, strikeRate: 124.2 },
      ],
      bowler: {
        name: "A. Rashid",
        overs: 7,
        runs: 42,
        wickets: 2,
        economy: 6.0,
      },
      commentary: [
        "Klaasen sweeps Rashid for a boundary.",
        "WICKET-less over, but only 3 runs.",
      ],
    },
    {
      id: "m3",
      status: "SCHEDULED",
      teamA: teams.PAK,
      teamB: teams.NZ,
      venue: "National Stadium",
      city: "Karachi",
      startTime: new Date(now + 1000 * 60 * 60 * 5).toISOString(),
      series: "PAK vs NZ Series",
      matchType: "T20",
      weather: { tempC: 31, condition: "Sunny" },
    },
    {
      id: "m4",
      status: "SCHEDULED",
      teamA: teams.SL,
      teamB: teams.WI,
      venue: "R. Premadasa Stadium",
      city: "Colombo",
      startTime: new Date(now + 1000 * 60 * 60 * 28).toISOString(),
      series: "SL vs WI ODI Series",
      matchType: "ODI",
      weather: { tempC: 29, condition: "Humid" },
    },
    {
      id: "m5",
      status: "COMPLETED",
      teamA: teams.IND,
      teamB: teams.ENG,
      venue: "Wankhede Stadium",
      city: "Mumbai",
      startTime: new Date(now - 1000 * 60 * 60 * 30).toISOString(),
      series: "IND vs ENG Series",
      matchType: "T20",
      previousInnings: {
        team: teams.ENG,
        runs: 168,
        wickets: 9,
        overs: 20,
        runRate: 8.4,
      },
      currentInnings: {
        team: teams.IND,
        runs: 172,
        wickets: 4,
        overs: 18.3,
        runRate: 9.29,
      },
      result: "India won by 6 wickets",
    },
    {
      id: "m6",
      status: "COMPLETED",
      teamA: teams.AUS,
      teamB: teams.NZ,
      venue: "Eden Park",
      city: "Auckland",
      startTime: new Date(now - 1000 * 60 * 60 * 50).toISOString(),
      series: "Trans-Tasman Trophy",
      matchType: "ODI",
      previousInnings: {
        team: teams.AUS,
        runs: 287,
        wickets: 8,
        overs: 50,
        runRate: 5.74,
      },
      currentInnings: {
        team: teams.NZ,
        runs: 271,
        wickets: 10,
        overs: 48.4,
        runRate: 5.57,
      },
      result: "Australia won by 16 runs",
    },
  ];
}
