"use client";
import { MatchDetail } from "@/utli/type/team";
import { Clock } from "lucide-react";

import { useRouter } from "next/navigation";

const MatchCard = ({ match }: { match: MatchDetail }) => {
  const router = useRouter();
  const isLive = match.MatchStatus === "On-Going";
  const isFinished = match.MatchStatus === "Played";
  const isScheduled = match.MatchStatus === "Up-Coming";

  const formatTime = (timeString: any) => {
    if (isLive) return "LIVE";
    if (isFinished) return "FT";
    const date = new Date(timeString);

    return date.toLocaleString([], {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  function goToDetail() {
    const matchId = match.id;
    const teamOneId = match.team_ones?.[0]?.id;
    const teamTwoId = match.team_twos?.[0]?.id;
    router.push(
      `/tournaments/detail?matchId=${matchId}&teamOneId=${teamOneId}&teamTwoId=${teamTwoId}`
    );
  }
  return (
    <div
      onClick={goToDetail}
      className="bg-gray-800 border cursor-pointer border-gray-700 rounded-lg p-4 hover:bg-gray-750 transition-colors"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div
            className={`
            px-2 py-1 rounded text-xs font-medium
            ${
              isLive
                ? "bg-green-500 text-white animate-pulse"
                : isFinished
                ? "bg-gray-600 text-gray-300"
                : "bg-blue-600 text-white"
            }
          `}
          >
            {formatTime(match.startingTime)}
          </div>
          {isScheduled && <Clock className="h-4 w-4 text-gray-400" />}
        </div>
      </div>

      {/* Teams */}
      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs">
              {match.team_ones[0]?.TeamName?.charAt(0)}
            </div>
            <span className="text-white font-medium">
              {match.team_ones[0]?.TeamName}
            </span>
          </div>
          {(isLive || isFinished) && (
            <span className="text-xl font-bold text-white">
              {match.Team1Score || 0}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs">
              {match.team_twos[0]?.TeamName.charAt(0)}
            </div>
            <span className="text-white font-medium">
              {match.team_twos[0]?.TeamName}
            </span>
          </div>
          {(isLive || isFinished) && (
            <span className="text-xl font-bold text-white">
              {match.Team2Score || 0}
            </span>
          )}
        </div>
      </div>

      {isLive && (
        <div className="mt-2 text-xs text-green-400">• Live updates</div>
      )}
    </div>
  );
};

export default MatchCard;
