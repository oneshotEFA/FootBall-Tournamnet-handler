// Mock data for the LiveScore application

export const mockMatches = [
  
  // MLS
  {
    id: "1",
    homeTeam: { name: "Vancouver Whitecaps", logo: "", country: "Canada" },
    awayTeam: { name: "Houston Dynamo", logo: "", country: "USA" },
    league: {
      id: "mls",
      name: "MLS",
      country: "USA",
      color: "border-blue-500",
      flag: "🇺🇸",
    },
    status: "Played",
    time: "FT",
    score: { home: 1, away: 1 },
    isFavorite: false,
  },

  // Premier League
  {
    id: "2",
    homeTeam: { name: "Leeds United", logo: "", country: "England" },
    awayTeam: { name: "Everton", logo: "", country: "England" },
    league: {
      id: "premier-league",
      name: "Premier League",
      country: "England",
      color: "border-purple-500",
      flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    },
    status: "Up-Coming",
    time: "19:00",
    score: null,
    isFavorite: true,
  },

  // LaLiga
  {
    id: "3",
    homeTeam: { name: "Elche", logo: "", country: "Spain" },
    awayTeam: { name: "Real Betis", logo: "", country: "Spain" },
    league: {
      id: "laliga",
      name: "LaLiga",
      country: "Spain",
      color: "border-orange-500",
      flag: "🇪🇸",
    },
    status: "Up-Coming",
    time: "19:00",
    score: null,
    isFavorite: false,
  },

  // DFB Cup
  {
    id: "4",
    homeTeam: { name: "Dynamo Dresden", logo: "", country: "Germany" },
    awayTeam: { name: "Mainz 05", logo: "", country: "Germany" },
    league: {
      id: "dfb-cup",
      name: "DFB Cup: Round 1",
      country: "Germany",
      color: "border-red-500",
      flag: "🇩🇪",
    },
    status: "On-Going",
    time: "16:00",
    score: { home: 0, away: 1 },
    isFavorite: false,
  },

  {
    id: "5",
    homeTeam: { name: "FC Schweinfurt", logo: "", country: "Germany" },
    awayTeam: { name: "Fortuna Dusseldorf", logo: "", country: "Germany" },
    league: {
      id: "dfb-cup",
      name: "DFB Cup: Round 1",
      country: "Germany",
      color: "border-red-500",
      flag: "🇩🇪",
    },
    status: "On-Going",
    time: "16:00",
    score: { home: 2, away: 0 },
    isFavorite: true,
  },

  // Serie A
  {
    id: "6",
    homeTeam: { name: "Udinese", logo: "", country: "Italy" },
    awayTeam: { name: "Carrarese", logo: "", country: "Italy" },
    league: {
      id: "coppa-italia",
      name: "Coppa Italia: Round of 32",
      country: "Italy",
      color: "border-green-500",
      flag: "🇮🇹",
    },
    status: "Up-Coming",
    time: "18:45",
    score: null,
    isFavorite: false,
  },

  // Liga MX
  {
    id: "7",
    homeTeam: { name: "Monterrey", logo: "", country: "Mexico" },
    awayTeam: { name: "Mazatlan FC", logo: "", country: "Mexico" },
    league: {
      id: "liga-mx",
      name: "Liga MX: Apertura",
      country: "Mexico",
      color: "border-yellow-500",
      flag: "🇲🇽",
    },
    status: "Played",
    time: "FT",
    score: { home: 3, away: 2 },
    isFavorite: false,
  },

  // Ligue 2
  {
    id: "8",
    homeTeam: { name: "Le Mans", logo: "", country: "France" },
    awayTeam: { name: "Montpellier", logo: "", country: "France" },
    league: {
      id: "ligue-2",
      name: "Ligue 2",
      country: "France",
      color: "border-indigo-500",
      flag: "🇫🇷",
    },
    status: "Up-Coming",
    time: "18:45",
    score: null,
    isFavorite: false,
  },
];

// Group matches by league
