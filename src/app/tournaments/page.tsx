"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Trophy, Users, Table, Calendar, MapPin, Star } from "lucide-react";
import { mockMatches } from "@/mockData/data";
import MatchCard from "@/component/MatchCard";
import { useRouter } from "next/navigation";
import { Tournament } from "@/utli/type/tournament";
import TournamentCardSkeleton from "@/component/skeltons/tournamentHeader";
import { MatchDetail } from "@/utli/type/team";
import { MatchCardSkeleton } from "@/component/skeltons/matchCard";
export default function MatchListing() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const gameDate = ["Up-Coming", "On-Going", "Played"];
  const [selectedDate, setSelectedDate] = useState(0);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [tournaments, setTournament] = useState<Tournament>();

  const [matches, setMatches] = useState<MatchDetail[]>();
  const [loadingTour, setLoadingTour] = useState(true);
  const [loadingMatch, setLoadingMatch] = useState(true);

  useEffect(() => {
    const fetchTournamentDetail = async () => {
      setLoadingTour(true);
      const res = await fetch(`/api/tournament/detail?id=${id}`);
      const data = await res.json();

      setTournament(data.data[0]);
      setLoadingTour(false);
    };
    const fetchMatches = async () => {
      setLoadingMatch(true);
      const res = await fetch("/api/match");
      const data = await res.json();
      // console.log(data.data);
      setMatches(data.data);
      setLoadingMatch(false);
    };
    fetchTournamentDetail();
    fetchMatches();
  }, []);

  const router = useRouter();
  useEffect(() => {
    if (!matches || matches.length === 0) return;
    setFiltered(
      matches.filter((s) => s.MatchStatus === gameDate[selectedDate])
    );
  }, [selectedDate, matches]);

  const dataToRender = filtered ?? [];
  if (matches) {
    console.log(matches[0].team_ones);
  }
  return (
    <div className="px-6 md:px-10 lg:px-16 py-30 space-y-10">
      {loadingTour ? (
        <TournamentCardSkeleton />
      ) : (
        <div className="relative bg-gradient-to-r from-gray-500 via-gray-600 to-gray-900 text-white rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden">
          <div className="absolute -top-14 -right-14 w-56 h-56 bg-violet-400 rounded-full opacity-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-yellow-400 rounded-full opacity-20 blur-2xl" />

          <div className="relative z-10 space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide flex items-center gap-3">
                <Trophy className="w-8 h-8 text-yellow-400" />
                {tournaments?.TournamnetName}
              </h1>
              <p className="text-gray-200 text-sm md:text-base max-w-2xl mt-3 leading-relaxed">
                {tournaments?.Description}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-yellow-300" />
                <span>Starts: {tournaments?.startingDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-300" />
                <span>{tournaments?.Location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-300" />
                <span>Prize: {tournaments?.prize}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => router.push("/tournaments/scoreboard?id=123")}
                className="flex items-center gap-2 px-5 py-2 bg-white text-violet-700 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
              >
                <Table className="w-4 h-4" /> Scoreboard
              </button>
              <button
                onClick={() => router.push("/tournaments/registered?id=123")}
                className="flex items-center gap-2 px-5 py-2 bg-white text-violet-700 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
              >
                <Users className="w-4 h-4" /> Registered Teams
              </button>
              {tournaments?.TournamnetStatus === "Up-Coming" && (
                <button
                  onClick={() => router.push("/tournaments/register?id=123")}
                  className="px-6 py-2 bg-yellow-400 text-black font-semibold rounded-lg shadow hover:bg-yellow-500 transition"
                >
                  Register
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-center gap-5 md:gap-8 lg:gap-10">
        {gameDate.map((date, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedDate(idx)}
            className={`px-5 py-2 text-sm md:text-base rounded-full cursor-pointer transition-all duration-300 font-medium
              ${
                selectedDate === idx
                  ? "bg-violet-600 text-white  shadow-md scale-105"
                  : "border border-violet-500 text-violet-600 text-[11px] lg:text-base hover:bg-violet-500 hover:text-white"
              }`}
          >
            {date}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loadingMatch ? (
          [1, 2, 3].map((s) => <MatchCardSkeleton key={s} />)
        ) : dataToRender.length === 0 ? (
          <p className="text-center text-gray-500 col-span-full">
            No Match Found
          </p>
        ) : (
          dataToRender?.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))
        )}
      </div>
    </div>
  );
}
