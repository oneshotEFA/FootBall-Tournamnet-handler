export type Match = {
  id: number;
  documentId: string;
  Team1Score: string;
  Team2Score: string;
  startingTime: string; // ISO Date
  location: string;
  MatchStatus: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  matchType: string;
  MatchName: string;
  team_ones: Team[];
  team_twos: Team[];
  goal_scorer: GoalScorer[];
  Referee?: string;
};

export type Team = {
  id: number;
  documentId: string;
  TeamName: string;
  TeamLogo?: string | null;
};

export type GoalScorer = {
  id: number;
  documentId: string;
  minuteOfScore: number;
  Name: string;
  team: Team;
};
