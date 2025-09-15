"use client";
import { useTopScorer } from "@/utli/lib/calculateTopScorer";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

export default function TopScorer() {
  const id = useSearchParams().get("id") || "";
  const { topScorers, error, loadingGoalScorer } = useTopScorer(id);

  const filterTopScorer = topScorers.slice(0, 10);

  if (loadingGoalScorer) {
    return <p className="text-center text-gray-500">Loading top scorers...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">Failed to load scorers.</p>;
  }

  return (
    <Suspense fallback={<div>Loading top scorers...</div>}>
      <div className="p-6 py-30 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-300">
          🏆 Top 10 Goal Scorers Of The Tournament
        </h2>
        <div className="overflow-x-auto rounded-lg shadow-lg border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Rank</th>
                <th className="py-3 px-4 text-left">Player</th>
                <th className="py-3 px-4 text-left">Team</th>
                <th className="py-3 px-4 text-center">Goals</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filterTopScorer.map((scorer, index) => {
                let medal = "";
                if (index === 0) medal = "🥇";
                else if (index === 1) medal = "🥈";
                else if (index === 2) medal = "🥉";

                return (
                  <tr
                    key={`${scorer.name}-${scorer.team}`}
                    className="hover:bg-gray-100 transition"
                  >
                    <td className="py-3 px-4 font-semibold text-gray-700">
                      {medal || index + 1}
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">
                      {scorer.name}
                    </td>
                    <td className="py-3 px-4 text-gray-600">{scorer.team}</td>
                    <td className="py-3 px-4 text-center font-bold text-gray-900">
                      {scorer.goals}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </Suspense>
  );
}
