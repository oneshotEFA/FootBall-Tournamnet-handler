export interface Match {
  id: number;
  documentId: string;
  Team1Score: string | null;
  Team2Score: string | null;
  startingTime: string;
  location: string | null;
  MatchStatus: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  matchType: string | null;
  MatchName: string;
  Referee: string | null;
  goal_scorer?: GoalScorer[];
  team_ones: Team[];
  team_twos: Team[];
}

export type Team = {
  id: number;
  documentId: string;
  TeamName: string;
  TeamLogo?: string | null;
  teamDescription: string | null;
};

export type GoalScorer = {
  id: number;
  documentId: string;
  minuteOfScore: number;
  Name: string;
  team: Team;
};
