"use client";

import { useSearchParams } from "next/navigation";
import { Calendar, Clock, MapPin, Users, Trophy } from "lucide-react";
import Image from "next/image";
export default function MatchDetail() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const match = {
    id: id,
    status: "On-Going",
    date: "2025-08-20",
    time: "18:30",
    venue: "National Stadium",
    referee: "John Smith",
    tournament: "Champions League",
    homeTeam: {
      name: "Real Madrid",
      score: 1,
      players: [
        "Courtois",
        "Carvajal",
        "Alaba",
        "Modrić",
        "Kroos",
        "Vinícius Jr.",
        "Benzema",
      ],
    },
    awayTeam: {
      name: "Barcelona",
      score: 4,
      players: [
        "Ter Stegen",
        "Koundé",
        "Pedri",
        "Gavi",
        "Lewandowski",
        "Ferran Torres",
        "De Jong",
      ],
    },
    goals: [
      { team: "Barcelona", player: "Lewandowski", minute: 12 },
      { team: "Real Madrid", player: "Vinícius Jr.", minute: 34 },
      { team: "Barcelona", player: "Pedri", minute: 55 },
      { team: "Barcelona", player: "Ferran Torres", minute: 70 },
      { team: "Barcelona", player: "Gavi", minute: 88 },
    ],
  };

  const isLive = match.status === "On-Going";
  const isFinished = match.status === "Played";

  // Split goals by team
  const homeGoals = match.goals.filter((g) => g.team === match.homeTeam.name);
  const awayGoals = match.goals.filter((g) => g.team === match.awayTeam.name);

  // Helper to get first letter
  const getInitial = (name: string) => name.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen py-20 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">Match Details</h1>

        {/* Match Card */}
        <div className="bg-gray-900 rounded-xl shadow-lg p-6">
          <div className="flex items-start justify-between gap-4">
            {/* Home Team */}
            <div className="flex flex-col items-center w-1/3">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-xl font-bold">
                {match.homeTeam.name.charAt(0)}
              </div>
              <p className="mt-2 text-lg font-semibold">
                {match.homeTeam.name}
              </p>

              {/* Goal scorers */}
              <div className="mt-2 text-sm text-gray-300 text-center space-y-1 max-h-24 overflow-y-auto">
                {homeGoals.length > 0 ? (
                  homeGoals.map((goal, i) => (
                    <p key={i}>
                      {goal.player}{" "}
                      <span className="text-gray-400">{goal.minute}'</span>
                    </p>
                  ))
                ) : (
                  <p className="text-gray-500">—</p>
                )}
              </div>
            </div>

            {/* Score */}
            <div className="text-center w-1/3 border-x border-gray-700 px-4">
              {isLive && (
                <p className="text-green-400 text-sm animate-pulse">LIVE</p>
              )}
              {isFinished && <p className="text-gray-400 text-sm">FT</p>}
              <p className="text-4xl font-bold my-2">
                {match.homeTeam.score} - {match.awayTeam.score}
              </p>
              <p className="text-sm text-gray-400">{match.tournament}</p>
            </div>

            {/* Away Team */}
            <div className="flex flex-col items-center w-1/3">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-xl font-bold">
                {match.awayTeam.name.charAt(0)}
              </div>
              <p className="mt-2 text-lg font-semibold">
                {match.awayTeam.name}
              </p>

              {/* Goal scorers */}
              <div className="mt-2 text-sm text-gray-300 text-center space-y-1 max-h-24 overflow-y-auto">
                {awayGoals.length > 0 ? (
                  awayGoals.map((goal, i) => (
                    <p key={i}>
                      {goal.player}{" "}
                      <span className="text-gray-400">{goal.minute}'</span>
                    </p>
                  ))
                ) : (
                  <p className="text-gray-500">—</p>
                )}
              </div>
            </div>
          </div>

          {/* Match Info */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar size={16} /> <span>{match.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} /> <span>{match.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} /> <span>{match.venue}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} /> <span>Referee: {match.referee}</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy size={16} /> <span>{match.tournament}</span>
            </div>
          </div>
        </div>

        {/* Players Section */}
        <div className="mt-8 grid grid-cols-2 gap-6">
          {/* Home Team Players */}
          <div className="bg-gray-800 p-4 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-center border-b border-gray-700 pb-2">
              {match.homeTeam.name} Players
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {match.homeTeam.players.map((player, i) => (
                <div
                  key={i}
                  className="flex flex-row gap-3 items-center p-2 rounded-lg bg-gray-700/40 hover:bg-gray-700 transition"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm">
                    {getInitial(player)}
                  </div>
                  <p className="text-sm font-medium">{player}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Away Team Players */}
          <div className="bg-gray-800 p-4 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-center border-b border-gray-700 pb-2">
              {match.awayTeam.name} Players
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {match.awayTeam.players.map((player, i) => (
                <div
                  key={i}
                  className="flex flex-row gap-3 items-center p-2 rounded-lg bg-gray-700/40 hover:bg-gray-700 transition"
                >
                  <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center font-bold text-sm">
                    {getInitial(player)}
                  </div>
                  <p className="text-sm font-medium">{player}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
