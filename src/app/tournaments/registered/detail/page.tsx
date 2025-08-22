"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type teamDetail = {
  TeamName: string;
  teamDescription: string;
  players: player[];
};
type player = {
  playerName: string;
  jerseyNumber: number;
  role: string;
};

export default function TeamDetail() {
  const searchparams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [teamInfo, setTeamInfo] = useState<teamDetail>();
  const id = searchparams.get("id");

  useEffect(() => {
    const fetchTeamDetail = async () => {
      setLoading(true);
      const res = await fetch(`/api/team/detail?id=${id}`);
      const data = await res.json();
      setTeamInfo(data.data[0]);
      setLoading(false);
    };
    fetchTeamDetail();
  }, [id]);

  return (
    <div className="min-h-screen py-30">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-gray-500 to-gray-200 text-white">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-4 mb-6">
              {loading ? (
                <div className="w-16 h-16 rounded-full bg-gray-300 animate-pulse" />
              ) : (
                <div className="w-16 h-16 flex items-center text-black justify-center rounded-full bg-white text-3xl shadow-lg">
                  {teamInfo?.TeamName.charAt(0)}
                </div>
              )}
              {/* Team Name */}
              <h1 className="text-4xl font-extrabold">
                {loading ? (
                  <span className="block w-40 h-8 bg-gray-300 rounded animate-pulse"></span>
                ) : (
                  teamInfo?.TeamName
                )}
              </h1>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-200 opacity-70">
              {loading ? (
                <span className="block w-80 h-5 bg-gray-300 rounded animate-pulse"></span>
              ) : (
                teamInfo?.teamDescription
              )}
            </p>
          </div>

          <div className="pt-10 lg:p-0 md:p-0 lg:block">
            {loading ? (
              <div className="w-80 h-48 rounded-xl bg-gray-300 animate-pulse" />
            ) : (
              <div className="w-80 h-48 rounded-xl bg-cover bg-center shadow-2xl ring-2 ring-white/30" />
            )}
          </div>
        </div>
      </div>

      {/* Players */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-gray-400 mb-8">Team Members</h2>
        <div className="grid grid-cols-1 gap-6">
          {loading
            ? // Skeleton players
              Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 border-b border-gray-900 rounded-xl shadow-md p-4"
                >
                  <div className="w-14 h-14 rounded-full bg-gray-300 animate-pulse" />
                  <div>
                    <div className="w-32 h-4 bg-gray-300 rounded mb-2 animate-pulse"></div>
                    <div className="w-20 h-3 bg-gray-300 rounded animate-pulse"></div>
                  </div>
                </div>
              ))
            : // Real players
              teamInfo?.players.map((player, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 border-b border-gray-900 rounded-xl shadow-md p-4 hover:shadow-lg transition"
                >
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-indigo-600 text-white text-xl font-bold">
                    {player.playerName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-300">
                      {player.playerName}
                    </h3>
                    <p className="text-sm text-gray-500">{player.role}</p>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
}
