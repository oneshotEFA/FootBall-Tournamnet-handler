"use client";
import { useSearchParams } from "next/navigation";
import { useScoreBoard } from "@/utli/lib/calcualteScoreboard";
import { Trophy } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Scoreboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "7";
  const { standings, loading } = useScoreBoard(id);

  return (
    <div className="px-6 md:px-10 lg:px-16 py-30">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Trophy className="w-8 h-8 text-yellow-500" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Tournament Scoreboard
        </h2>
      </div>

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
              <th className="px-4 py-3">GF</th>
              <th className="px-4 py-3">GA</th>
              <th className="px-4 py-3">GD</th>
              <th className="px-4 py-3">Points</th>
            </tr>
          </thead>

          <tbody>
            {loading
              ? Array.from({ length: 15 }).map((_, i) => (
                  <tr
                    key={i}
                    className="animate-pulse border-b border-gray-200 dark:border-gray-700"
                  >
                    <td className="px-4 py-3">
                      <div className="h-4 w-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 w-24 bg-gray-300 dark:bg-gray-600 rounded"></div>
                    </td>
                    {[...Array(8)].map((_, j) => (
                      <td key={j} className="px-4 py-3 text-center">
                        <div className="h-4 w-8 mx-auto bg-gray-300 dark:bg-gray-600 rounded"></div>
                      </td>
                    ))}
                  </tr>
                ))
              : standings.map((team, index) => {
                  const isTop8 = index < 8;
                  return (
                    <tr
                      onClick={() =>
                        router.push(
                          `/tournaments/registered/detail?id=${team.teamId}`
                        )
                      }
                      key={team.teamId ?? team.teamName}
                      className={`border-b cursor-pointer border-gray-200 dark:border-gray-700 ${
                        index % 2 === 0
                          ? "bg-white dark:bg-gray-900"
                          : "bg-gray-50 dark:bg-gray-800"
                      }`}
                    >
                      <td className="px-4 py-3 font-medium">{index + 1}</td>
                      <td
                        className={`px-4 py-3 font-semibold ${
                          isTop8 ? "text-violet-400 dark:text-violet-400" : ""
                        }`}
                      >
                        {team.teamName}
                      </td>
                      <td className="px-4 py-3 text-center">{team.played}</td>
                      <td className="px-4 py-3 text-center">{team.wins}</td>
                      <td className="px-4 py-3 text-center">{team.draws}</td>
                      <td className="px-4 py-3 text-center">{team.losses}</td>
                      <td className="px-4 py-3 text-center">{team.goalsFor}</td>
                      <td className="px-4 py-3 text-center">
                        {team.goalsAgainst}
                      </td>
                      <td className="px-4 py-3 text-center">{team.goalDiff}</td>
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
