"use client";

import { useState } from "react";
import { Trophy } from "lucide-react";

// Mock Scoreboard Data
const mockScoreboard = [
  {
    id: 1,
    team: "Red Dragons",
    played: 5,
    wins: 4,
    draws: 0,
    losses: 1,
    points: 12,
  },
  {
    id: 2,
    team: "Blue Sharks",
    played: 5,
    wins: 3,
    draws: 1,
    losses: 1,
    points: 10,
  },
  {
    id: 3,
    team: "Golden Eagles",
    played: 5,
    wins: 2,
    draws: 2,
    losses: 1,
    points: 8,
  },
  {
    id: 4,
    team: "Shadow Wolves",
    played: 5,
    wins: 2,
    draws: 1,
    losses: 2,
    points: 7,
  },
  {
    id: 5,
    team: "Iron Giants",
    played: 5,
    wins: 1,
    draws: 1,
    losses: 3,
    points: 4,
  },
];

export default function Scoreboard() {
  const [teams] = useState(mockScoreboard);

  return (
    <div className="px-6 md:px-10 lg:px-16 py-30">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Trophy className="w-8 h-8 text-yellow-500" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Tournament Scoreboard
        </h2>
      </div>

      {/* Scoreboard Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow-md">
        <table className="w-full text-sm md:text-base">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Team</th>
              <th className="px-4 py-3">Played</th>
              <th className="px-4 py-3">Wins</th>
              <th className="px-4 py-3">Draws</th>
              <th className="px-4 py-3">Losses</th>
              <th className="px-4 py-3">Points</th>
            </tr>
          </thead>
          <tbody>
            {teams.map((team, index) => {
              const isTop3 = index < 3;
              return (
                <tr
                  key={team.id}
                  className={`border-b border-gray-200 dark:border-gray-700 ${
                    index % 2 === 0
                      ? "bg-white dark:bg-gray-900"
                      : "bg-gray-50 dark:bg-gray-800"
                  }`}
                >
                  <td className="px-4 py-3 font-medium">{index + 1}</td>
                  <td
                    className={`px-4 py-3 font-semibold ${
                      isTop3 ? "text-yellow-600 dark:text-yellow-400" : ""
                    }`}
                  >
                    {team.team}
                  </td>
                  <td className="px-4 py-3 text-center">{team.played}</td>
                  <td className="px-4 py-3 text-center">{team.wins}</td>
                  <td className="px-4 py-3 text-center">{team.draws}</td>
                  <td className="px-4 py-3 text-center">{team.losses}</td>
                  <td className="px-4 py-3 text-center font-bold">
                    {team.points}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
