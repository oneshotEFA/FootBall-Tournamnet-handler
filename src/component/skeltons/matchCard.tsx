"use client";

export const MatchCardSkeleton = () => {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 animate-pulse">
      {/* Status + clock */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="px-6 py-2 rounded bg-gray-700"></div>
          <div className="h-4 w-4 bg-gray-700 rounded"></div>
        </div>
      </div>

      {/* Teams */}
      <div className="mt-3 space-y-4">
        {/* Team One */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-gray-700 rounded-full"></div>
            <div className="h-4 w-24 bg-gray-700 rounded"></div>
          </div>
          <div className="h-5 w-6 bg-gray-700 rounded"></div>
        </div>

        {/* Team Two */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-gray-700 rounded-full"></div>
            <div className="h-4 w-20 bg-gray-700 rounded"></div>
          </div>
          <div className="h-5 w-6 bg-gray-700 rounded"></div>
        </div>
      </div>

      {/* Footer (like Live updates placeholder) */}
      <div className="mt-3 h-3 w-20 bg-gray-700 rounded"></div>
    </div>
  );
};
