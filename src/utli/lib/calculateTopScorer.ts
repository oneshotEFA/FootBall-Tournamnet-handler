import useSWR from "swr";
import { fetcher } from "./fetcher";

export interface Team {
  id: number;
  documentId: string;
  TeamName: string;
}

export interface MatchRelation {
  id: number;
  MatchName: string;
  Referee: string;
}

export interface GoalScorer {
  id: number;
  minuteOfScore: number;
  type: "penality" | "ownGoal" | "FreeKick" | "Normal" | null;
  Name: string;
  matchRelation: MatchRelation;
  team: Team;
}

export const useTopScorer = (id: string) => {
  const {
    data: GoalscorerRes,
    isLoading: loadingGoalScorer,
    error,
  } = useSWR<{ data: GoalScorer[] }>(`/api/topScorer?id=${id}`, fetcher, {
    revalidateOnFocus: false,
  });

  const goalScorers: GoalScorer[] = GoalscorerRes?.data || [];

  const scorerMap: {
    [key: string]: { name: string; team: string; goals: number };
  } = {};

  goalScorers.forEach((scorer) => {
    const key = scorer.Name.trim().toLowerCase();

    if (key in scorerMap) {
      scorerMap[key].goals += 1;
    } else {
      scorerMap[key] = {
        name: scorer.Name,
        team: scorer.team?.TeamName || "Unknown",
        goals: 1,
      };
    }
  });

  const topScorers = Object.values(scorerMap).sort((a, b) => b.goals - a.goals);

  return { topScorers, loadingGoalScorer, error };
};
