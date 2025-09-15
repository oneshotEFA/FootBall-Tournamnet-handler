"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, use } from "react";
import useSWR from "swr";
import { Trophy, Users, Table, Calendar, MapPin, Star } from "lucide-react";
import Image from "next/image";

import MatchCard from "@/component/MatchCard";
import TournamentCardSkeleton from "@/component/skeltons/tournamentHeader";
import { MatchCardSkeleton } from "@/component/skeltons/matchCard";

import { Tournament } from "@/utli/type/tournament";
import { MatchDetail } from "@/utli/type/team";
import { fetcher } from "@/utli/lib/fetcher";
import Link from "next/link";

export default function MatchListing() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const router = useRouter();
  const [search, setSearch] = useState("");

  const gameDate = ["Up-Coming", "On-Going", "Played"];
  const [selectedDate, setSelectedDate] = useState(0);
  const [filtered, setFiltered] = useState<MatchDetail[]>([]);

  const { data: tournamentRes, isLoading: loadingTour } = useSWR(
    id ? `/api/tournament/detail?id=${id}` : null,
    fetcher,
    { revalidateOnFocus: false }
  );

  const tournament: Tournament | undefined = tournamentRes?.data?.[0];

  const { data: matchesRes, isLoading: loadingMatch } = useSWR(
    id ? `/api/match?id=${id}` : null,
    fetcher,
    { revalidateOnFocus: false }
  );

  const matches: MatchDetail[] = matchesRes?.data ?? [];
  useEffect(() => {
    if (!matches || matches.length === 0) return;

    setFiltered(
      matches.filter((s) => {
        const statusMatch = s.MatchStatus === gameDate[selectedDate];

        if (!search) {
          // No search → only filter by status
          return statusMatch;
        }

        const searchMatch =
          s.team_ones?.[0]?.TeamName.toLowerCase().includes(
            search.toLowerCase()
          ) ||
          s.team_twos?.[0]?.TeamName.toLowerCase().includes(
            search.toLowerCase()
          );

        // Must match BOTH status and search
        return statusMatch && searchMatch;
      })
    );
  }, [selectedDate, matches, search]);

  const dataToRender = filtered ?? [];

  // 🏆 Static highlights
  const highlights = [
    {
      id: 1,
      title: "Opening Ceremony Kick-off",
      desc: "A spectacular opening ceremony with fireworks and performances.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: 2,
      title: "Semi-Final Thriller",
      desc: "An intense penalty shootout deciding the semi-final winner.",
      videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
    },
  ];

  // 📸 Static tournament memories
  const memories = [
    { id: 1, img: "/image/memory1.jpg", alt: "Team celebration" },
    { id: 2, img: "/image/memory2.jpg", alt: "Crowd cheering" },
    { id: 3, img: "/image/memory3.jpg", alt: "Trophy display" },
    { id: 4, img: "/image/memory4.jpg", alt: "Match action shot" },
  ];

  return (
    <div className="px-6 md:px-10 lg:px-16 py-30 space-y-20">
      {/* Tournament Header */}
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
                {tournament?.TournamnetName}
              </h1>
              <p className="text-gray-200 text-sm md:text-base max-w-2xl mt-3 leading-relaxed">
                {tournament?.Description}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-yellow-300" />
                <span>Starts: {tournament?.startingDate}</span>
              </div>
              <Link
                href={"https://maps.app.goo.gl/VCzYDs89sZyqWpQZ8"}
                className="flex cursor-pointer items-center gap-2"
              >
                <MapPin className="w-4 h-4 text-yellow-300" />
                <span>{tournament?.Location}</span>
              </Link>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-300" />
                <span>Prize: {tournament?.prize}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              {tournament?.TournamnetStatus === "On-Going" && (
                <button
                  onClick={() =>
                    router.push(`/tournaments/scoreboard?id=${id}`)
                  }
                  className="flex items-center gap-2 px-5 py-2 bg-white text-violet-700 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
                >
                  <Table className="w-4 h-4" /> Scoreboard
                </button>
              )}
              <button
                onClick={() => router.push(`/tournaments/registered?id=${id}`)}
                className="flex items-center gap-2 px-5 py-2 bg-white text-violet-700 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
              >
                <Users className="w-4 h-4" /> Registered Teams
              </button>

              {tournament?.TournamnetStatus === "On-Going" && (
                <button
                  onClick={() => router.push(`/tournaments/topScorer?id=${id}`)}
                  className="px-6 py-2 bg-violet-400 text-black font-semibold rounded-lg shadow hover:bg-violet-500 transition"
                >
                  Top Scorers
                </button>
              )}

              {tournament?.TournamnetStatus === "Up-Coming" && (
                <>
                  <button
                    onClick={() => router.push("/tournaments/register?id=123")}
                    className="px-6 py-2 bg-yellow-400 text-black font-semibold rounded-lg shadow hover:bg-yellow-500 transition"
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Date filter */}
      <div className="flex flex-col items-center gap-4">
        {/* Search Input */}
        <div className="w-full max-w-md">
          <div className="relative group">
            <input
              type="text"
              placeholder="Search games..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-5 py-2.5 rounded-xl bg-gray-800/60 backdrop-blur-sm border border-violet-500/40 
                 text-sm md:text-base text-gray-200 placeholder-gray-400 
                 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 
                 transition-all duration-300 shadow-md group-hover:shadow-lg"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 absolute right-4 top-1/2 transform -translate-y-1/2 
                 text-violet-400 transition-colors duration-300 group-hover:text-violet-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-4.35-4.35M16.65 10.65a6 6 0 11-12 0 6 6 0 0112 0z"
              />
            </svg>
          </div>
        </div>

        {/* Date Filter */}
        <div className="flex justify-center flex-wrap gap-5 md:gap-8 lg:gap-10">
          {gameDate.map((date, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedDate(idx)}
              className={`px-5 py-2 text-sm md:text-base rounded-[7px] cursor-pointer transition-all duration-300 font-medium
          ${
            selectedDate === idx
              ? "bg-violet-600 text-white shadow-md scale-105"
              : "border border-violet-500 text-violet-600 text-[11px] lg:text-base hover:bg-violet-500 hover:text-white"
          }`}
            >
              {date}
            </div>
          ))}
        </div>
      </div>

      {/* Matches */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loadingMatch ? (
          [1, 2, 3].map((s) => <MatchCardSkeleton key={s} />)
        ) : dataToRender.length === 0 ? (
          <p className="text-center text-gray-500 col-span-full">
            No Match Found
          </p>
        ) : (
          dataToRender.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))
        )}
      </div>

      {/* Tournament Highlights */}
      <div>
        <h2 className="text-4xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500">
          Tournament Highlights
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {highlights.map((h) => (
            <div
              key={h.id}
              className="bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden shadow-md"
            >
              <div className="aspect-video"></div>
              <div className="p-5">
                <h3 className="text-xl font-semibold text-white">{h.title}</h3>
                <p className="text-gray-400 mt-2">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tournament Memories */}
      <div>
        <h2 className="text-4xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          Tournament Memories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {memories.map((m) => (
            <div
              key={m.id}
              className="relative aspect-square rounded-2xl overflow-hidden group"
            >
              <Image
                src={m.img}
                alt={m.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white font-semibold text-lg transition-opacity duration-300">
                {m.alt}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
