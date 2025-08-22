"use client";

import { useSearchParams } from "next/navigation";
import { Calendar, Clock, MapPin, Users, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import { Match } from "@/utli/type/match";
import { MatchDetailSkeleton } from "@/component/skeltons/matchDetail";
export type Team = {
  id: number;
  documentId: string;
  TeamName: string;
  teamDescription: string;
  players: player[]; // or a more specific player type if you have it
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};
type player = {
  playerName: string;
  jerseyNumber: number;
};

export default function MatchDetail() {
  const [loading, setLoading] = useState(true);
  const [matchDetail, setMatchDetail] = useState<Match>();
  const [team, setTeam] = useState<{ teamOne: Team[]; teamTwo: Team[] }>();
  const searchParams = useSearchParams();
  const id = searchParams.get("matchId");
  const teamOneID = searchParams.get("teamOneId");
  const teamTwoId = searchParams.get("teamTwoId");
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const matchRes = fetch(`/api/match/detail?id=${id}`);
      const teamOneRes = fetch(`/api/team/detail?id=${teamOneID}`);
      const teamTwoRes = fetch(`/api/team/detail?id=${teamTwoId}`);

      const [matchData, teamOneData, teamTwoData] = await Promise.all([
        matchRes.then((res) => res.json()),
        teamOneRes.then((res) => res.json()),
        teamTwoRes.then((res) => res.json()),
      ]);

      setMatchDetail(matchData.data[0]);
      setTeam({
        teamOne: teamOneData.data,
        teamTwo: teamTwoData.data,
      });

      setLoading(false);
    };

    fetchData();
  }, [id, teamOneID, teamTwoId]);

  const teamOneGoal =
    matchDetail?.goal_scorer?.filter(
      (g: any) => g?.team?.TeamName === matchDetail?.team_ones?.[0]?.TeamName
    ) || [];
  const teamTwoGoal =
    matchDetail?.goal_scorer?.filter(
      (g: any) => g?.team?.TeamName === matchDetail?.team_twos?.[0]?.TeamName
    ) || [];
  const groupedGoalsOne = teamOneGoal.reduce(
    (acc: Record<string, string[]>, goal) => {
      if (!acc[goal.Name]) {
        acc[goal.Name] = [];
      }
      acc[goal.Name].push(String(goal.minuteOfScore)); // ✅ Correct
      return acc;
    },
    {}
  );

  const groupedGoalsTwo = teamTwoGoal.reduce(
    (acc: Record<string, string[]>, goal) => {
      if (!acc[goal.Name]) {
        acc[goal.Name] = [];
      }
      acc[goal.Name].push(String(goal.minuteOfScore)); // ✅ Correct
      return acc;
    },
    {}
  );

  const isLive = matchDetail?.MatchStatus === "On-Going";
  const isFinished = matchDetail?.MatchStatus === "Played";

  const getInitial = (name?: string | null) => {
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return "?";
    }
    return name.trim().charAt(0).toUpperCase();
  };

  return (
    <>
      {loading ? (
        <MatchDetailSkeleton />
      ) : (
        <div className="min-h-screen py-20 text-white p-6">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-center mb-6">
              Match Details
            </h1>

            {/* Score + Teams */}
            <div className="bg-gray-900 rounded-xl shadow-lg p-6">
              <div className="flex items-start justify-between gap-4">
                {/* Team One */}
                <div className="flex flex-col items-center w-1/3">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-xl font-bold">
                    {matchDetail?.team_ones?.[0]?.TeamName?.charAt(0) ?? ""}
                  </div>
                  <p className="mt-2 text-lg font-semibold">
                    {matchDetail?.team_ones?.[0]?.TeamName ?? ""}
                  </p>

                  {/* Goals */}
                  <div className="mt-2 text-sm text-gray-300 text-center space-y-1 max-h-24 overflow-y-auto">
                    {Object.entries(groupedGoalsOne).map(
                      ([player, minutes], i) => (
                        <p key={i}>
                          {player}{" "}
                          <span className="text-gray-400">
                            {minutes.join("', ")}'
                          </span>
                        </p>
                      )
                    )}
                  </div>
                </div>

                {/* Scoreboard */}
                <div className="text-center w-1/3 border-x border-gray-700 px-4">
                  {isLive && (
                    <p className="text-green-400 text-sm animate-pulse">LIVE</p>
                  )}
                  {isFinished && <p className="text-gray-400 text-sm">FT</p>}
                  <p className="lg:text-4xl text-2xl font-bold my-2">
                    {matchDetail?.Team1Score} - {matchDetail?.Team2Score}
                  </p>
                  <p className="text-sm text-gray-400">
                    {matchDetail?.matchType}
                  </p>
                </div>

                {/* Team Two */}
                <div className="flex flex-col items-center w-1/3">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-xl font-bold">
                    {matchDetail?.team_twos?.[0]?.TeamName?.charAt(0) ?? ""}
                  </div>
                  <p className="mt-2 text-lg font-semibold">
                    {matchDetail?.team_twos?.[0]?.TeamName ?? ""}
                  </p>

                  {/* Goals */}
                  <div className="mt-2 text-sm text-gray-300 text-center space-y-1 max-h-24 overflow-y-auto">
                    {Object.entries(groupedGoalsTwo).map(
                      ([player, minutes], i) => (
                        <p key={i}>
                          {player}{" "}
                          <span className="text-gray-400">
                            {minutes.join("', ")}'
                          </span>
                        </p>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Match Info */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />{" "}
                  <span>{matchDetail?.startingTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} /> <span>{matchDetail?.startingTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} /> <span>{matchDetail?.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} />{" "}
                  <span>Referee: {matchDetail?.MatchName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy size={16} /> <span>{matchDetail?.matchType}</span>
                </div>
              </div>
            </div>

            {/* Teams */}
            <div className="mt-8 grid grid-cols-2 gap-6">
              {/* Team One */}
              <div className="bg-gray-800 p-4 rounded-xl shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-center border-b border-gray-700 pb-2">
                  {team?.teamOne[0].TeamName} Players
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  {team?.teamOne[0].players.map((player, i) => (
                    <div
                      key={player.jerseyNumber ?? i}
                      className="flex flex-row gap-3 items-center p-2 rounded-lg bg-gray-700/40 hover:bg-gray-700 transition"
                    >
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm">
                        {getInitial(player.playerName)}
                      </div>
                      <p className="text-sm font-medium">{player.playerName}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Team Two */}
              <div className="bg-gray-800 p-4 rounded-xl shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-center border-b border-gray-700 pb-2">
                  {team?.teamTwo[0].TeamName} Players
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  {team?.teamTwo[0].players.map((player, i) => (
                    <div
                      key={i}
                      className="flex flex-row gap-3 items-center p-2 rounded-lg bg-gray-700/40 hover:bg-gray-700 transition"
                    >
                      <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center font-bold text-sm">
                        {getInitial(player.playerName)}
                      </div>
                      <p className="text-sm font-medium">{player.playerName}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
