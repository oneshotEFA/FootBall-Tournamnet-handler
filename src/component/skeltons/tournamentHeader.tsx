export default function TournamentCardSkeleton() {
  return (
    <div className="relative bg-gradient-to-r from-gray-500 via-gray-600 to-gray-900 text-white rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden animate-pulse">
      {/* Decorative glow */}
      <div className="absolute -top-14 -right-14 w-56 h-56 bg-violet-400 rounded-full opacity-20 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-yellow-400 rounded-full opacity-20 blur-2xl" />

      <div className="relative z-10 space-y-6">
        {/* Title */}
        <div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-yellow-400/40" />
            <div className="h-6 w-48 bg-white/40 rounded" />
          </div>
          <div className="h-4 w-72 bg-white/30 rounded mt-4" />
          <div className="h-4 w-60 bg-white/30 rounded mt-2" />
        </div>

        {/* Tournament Info */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm md:text-base">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-yellow-400/40" />
            <div className="h-3 w-24 bg-white/30 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-yellow-400/40" />
            <div className="h-3 w-20 bg-white/30 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-yellow-400/40" />
            <div className="h-3 w-28 bg-white/30 rounded" />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4">
          <div className="h-9 w-32 bg-white/40 rounded-lg" />
          <div className="h-9 w-40 bg-white/40 rounded-lg" />
          <div className="h-9 w-28 bg-yellow-400/40 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
