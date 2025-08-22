export type Team = {
  id: number;
  documentId: string;
  TeamName: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
};

export type MatchDetail = {
  id: number;
  documentId: string;
  MatchName: string;
  MatchStatus: "On-Going" | "Played" | "Up-Coming"; // tighten this if you know all statuses
  Team1Score: string; // could be number if Strapi field type is number
  Team2Score: string;
  location: string;
  matchType: "Knock Out" | "Group" | string; // expand as needed
  createdAt: string;
  publishedAt: string;
  startingTime: string;
  team_ones: Team[];
  team_twos: Team[];
};
