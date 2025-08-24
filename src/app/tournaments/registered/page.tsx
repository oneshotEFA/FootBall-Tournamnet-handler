"use client";
import { fetcher } from "@/utli/lib/fetcher";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import useSWR from "swr";

type teamType = {
  id: number;
  TeamName: string;
  teamDescription: string;
};

export default function RegisteredTeams() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const router = useRouter();

  const { data: teamsRes, isLoading: loading } = useSWR(
    id ? `/api/team?id=${id}` : null,
    fetcher,
    {
      revalidateOnFocus: false,
    }
  );
  const teams: teamType[] = teamsRes?.data;

  return (
    <div className="px-6 md:px-10 lg:px-16 py-20">
      <div className="mb-14 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-gray-500 to-gray-200 bg-clip-text text-transparent">
            Registered Teams
          </span>
        </h1>
        <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">
          Explore the teams battling for glory in this tournament. Click a team
          to view their profile and details.
        </p>
        <div className="mt-6 flex justify-center">
          <div className="h-1 w-32 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"></div>
        </div>
      </div>

      {/* 🔥 Teams Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {loading
          ? [1, 2, 3, 4, 5, 6].map((s) => (
              <div
                key={s}
                className="flex items-center gap-5 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 shadow-md"
              >
                <div className="w-16 h-16 rounded-full bg-gray-700 animate-pulse" />

                <div className="flex flex-col space-y-3 flex-1">
                  <div className="h-5 w-32 bg-gray-700 rounded-md animate-pulse" />
                  <div className="h-4 w-48 bg-gray-700 rounded-md animate-pulse" />
                </div>
              </div>
            ))
          : teams?.map((team) => (
              <div
                onClick={() =>
                  router.push(`/tournaments/registered/detail?id=${team.id}`)
                }
                key={team.id}
                className="flex items-center cursor-pointer gap-5 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white shadow-md rounded-2xl p-6 border border-gray-700 hover:scale-[1.04] hover:shadow-xl transition-all duration-300 ease-out"
              >
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 text-white text-2xl font-extrabold shadow-lg">
                  {team.TeamName.charAt(0)}
                </div>

                <div className="flex flex-col">
                  <h3 className="text-lg font-semibold tracking-wide">
                    {team.TeamName}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-2">
                    {team.teamDescription}
                  </p>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}
