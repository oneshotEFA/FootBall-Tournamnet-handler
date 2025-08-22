
export function MatchDetailSkeleton() {
  return (
    <div className="min-h-screen py-20 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="h-8 w-48 bg-gray-700 rounded mx-auto mb-6 animate-pulse" />

        <div className="bg-gray-900 rounded-xl shadow-lg p-6 animate-pulse">
          {/* Teams & Score */}
          <div className="flex items-start justify-between gap-4">
            {/* Team One */}
            <div className="flex flex-col items-center w-1/3">
              <div className="w-16 h-16 rounded-full bg-gray-700" />
              <div className="h-4 w-24 bg-gray-700 rounded mt-2" />
              <div className="mt-2 space-y-2 w-full max-h-24 overflow-y-auto">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-3 w-20 bg-gray-700 rounded mx-auto"
                  />
                ))}
              </div>
            </div>

            {/* Score */}
            <div className="text-center w-1/3 border-x border-gray-700 px-4">
              <div className="h-3 w-12 bg-gray-700 rounded mx-auto mb-2" />
              <div className="h-6 w-20 bg-gray-700 rounded mx-auto mb-2" />
              <div className="h-3 w-16 bg-gray-700 rounded mx-auto" />
            </div>

            {/* Team Two */}
            <div className="flex flex-col items-center w-1/3">
              <div className="w-16 h-16 rounded-full bg-gray-700" />
              <div className="h-4 w-24 bg-gray-700 rounded mt-2" />
              <div className="mt-2 space-y-2 w-full max-h-24 overflow-y-auto">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-3 w-20 bg-gray-700 rounded mx-auto"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Match Info */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-700 rounded" />
                <div className="h-3 w-20 bg-gray-700 rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Player Lists */}
        <div className="mt-8 grid grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="bg-gray-800 p-4 rounded-xl shadow-md animate-pulse"
            >
              <div className="h-5 w-32 bg-gray-700 rounded mx-auto mb-4" />
              <div className="grid grid-cols-1 gap-3">
                {[...Array(5)].map((_, j) => (
                  <div
                    key={j}
                    className="flex flex-row gap-3 items-center p-2 rounded-lg bg-gray-700/40"
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-700" />
                    <div className="h-3 w-24 bg-gray-700 rounded" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
