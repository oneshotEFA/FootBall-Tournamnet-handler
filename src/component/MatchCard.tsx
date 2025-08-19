import { Clock } from "lucide-react";

const MatchCard = ({ match }: any) => {
  const isLive = match.status === "On-Going";
  const isFinished = match.status === "Played";
  const isScheduled = match.status === "Up-Coming";

  const formatTime = (timeString: any) => {
    if (isLive) return "LIVE";
    if (isFinished) return "FT";
    return timeString;
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:bg-gray-750 transition-colors">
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
            {formatTime(match.time)}
          </div>
          {isScheduled && <Clock className="h-4 w-4 text-gray-400" />}
        </div>
      </div>

      {/* Teams */}
      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs">
              {match.homeTeam.name.charAt(0)}
            </div>
            <span className="text-white font-medium">
              {match.homeTeam.name}
            </span>
          </div>
          {(isLive || isFinished) && (
            <span className="text-xl font-bold text-white">
              {match.score?.home || 0}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs">
              {match.awayTeam.name.charAt(0)}
            </div>
            <span className="text-white font-medium">
              {match.awayTeam.name}
            </span>
          </div>
          {(isLive || isFinished) && (
            <span className="text-xl font-bold text-white">
              {match.score?.away || 0}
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
