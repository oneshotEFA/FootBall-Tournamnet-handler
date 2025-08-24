import useSWR from "swr";
import { fetcher } from "./fetcher";
import { Match } from "../type/match";

type TeamStats = {
  teamId?: number;
  teamName: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
};

export const useScoreBoard = (id: string) => {
  const { data: team, isLoading: loadingTeam } = useSWR(
    `/api/team?id=${id}`,
    fetcher,
    { revalidateOnFocus: false }
  );
  const { data: matches, isLoading: loadingMatch } = useSWR(
    `/api/match?id=${id}`,
    fetcher,
    { revalidateOnFocus: false }
  );

  const teams = team?.data || [];
  const matchData: Match[] = matches?.data || [];
  const playedMatches = matchData.filter((m) => m.MatchStatus === "Played");

  const realScoreBoard: TeamStats[] = teams.map((t: any) => ({
    teamId: t.id,
    teamName: t.TeamName,
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDiff: 0,
    points: 0,
  }));
  console.log("Real Scoreboard:", teams);

  playedMatches.forEach((m) => {
    const team1 = m.team_ones?.[0]?.TeamName;
    const team2 = m.team_twos?.[0]?.TeamName;
    const team1Score = parseInt(m.Team1Score, 10);
    const team2Score = parseInt(m.Team2Score, 10);

    if (!team1 || !team2) return;

    const t1 = realScoreBoard.find((t) => t.teamName === team1);
    const t2 = realScoreBoard.find((t) => t.teamName === team2);
    if (!t1 || !t2) return;

    t1.played++;
    t2.played++;

    t1.goalsFor += team1Score;
    t1.goalsAgainst += team2Score;

    t2.goalsFor += team2Score;
    t2.goalsAgainst += team1Score;

    if (team1Score > team2Score) {
      t1.wins++;
      t1.points += 3;
      t2.losses++;
    } else if (team2Score > team1Score) {
      t2.wins++;
      t2.points += 3;
      t1.losses++;
    } else {
      t1.draws++;
      t2.draws++;
      t1.points++;
      t2.points++;
    }
  });

  realScoreBoard.forEach((t) => {
    t.goalDiff = t.goalsFor - t.goalsAgainst;
  });

  // sort standings like real tournaments
  const standings = [...realScoreBoard].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff;
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
    return a.teamName.localeCompare(b.teamName);
  });

  return {
    standings,
    loading: loadingTeam || loadingMatch,
  };
};
