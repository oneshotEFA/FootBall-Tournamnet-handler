"use client";
import { Match } from "@/utli/type/match";
import React from "react";
import useSWR from "swr";
import { fetcher } from "@/utli/lib/fetcher";
import { useRouter } from "next/navigation";
interface BracketProps {
  id: number;
}
const Bracket: React.FC<BracketProps> = ({ id }) => {
  const router = useRouter();
  const { data: matchesRes, isLoading: loadingMatch } = useSWR(
    id ? `/api/match?id=${id}` : null,
    fetcher,
    { revalidateOnFocus: false }
  );

  const allMatches: Match[] = matchesRes?.data ?? [];

  const quarterFinalsMatches = allMatches.filter(
    (m) => m.matchType === "Quarter Final"
  );

  const semiFinalsMatches = allMatches.filter(
    (m) => m.matchType === "Semi Final"
  );
  const finalMatch = allMatches.find((m) => m.matchType === "Final");

  const mapToBracket = (match: Match) => [
    {
      id: match.team_ones[0]?.id || 0,
      name: match.team_ones[0]?.TeamName || "TBD",
      logoUrl:
        "https://placehold.co/60x60/111/fff?text=" +
        (match.team_ones[0]?.TeamName?.[0] || "?"),
    },
    {
      id: match.team_twos[0]?.id || 0,
      name: match.team_twos[0]?.TeamName || "TBD",
      logoUrl:
        "https://placehold.co/60x60/444/fff?text=" +
        (match.team_twos[0]?.TeamName?.[0] || "?"),
    },
  ];

  const quarterFinals =
    quarterFinalsMatches.length > 0
      ? quarterFinalsMatches.map(mapToBracket)
      : Array(4).fill([
          {
            id: 0,
            name: "TBD",
            logoUrl: "https://placehold.co/60x60/111/fff?text=?",
          },
          {
            id: 0,
            name: "TBD",
            logoUrl: "https://placehold.co/60x60/444/fff?text=?",
          },
        ]);
  const quarterLeftMatch = quarterFinals.filter((_, i) => i === 0 || i === 2);
  const quarterRightMatch = quarterFinals.filter((_, i) => i === 1 || i === 3);
  const placeholderMatch = () => [
    {
      id: 0,
      name: "TBD",
      logoUrl: "https://placehold.co/60x60/111/fff?text=?",
    },
    {
      id: 0,
      name: "TBD",
      logoUrl: "https://placehold.co/60x60/444/fff?text=?",
    },
  ];

  const semiFinals = Array.from({ length: 2 }, (_, i) =>
    semiFinalsMatches[i]
      ? mapToBracket(semiFinalsMatches[i])
      : placeholderMatch()
  );

  const final = finalMatch
    ? mapToBracket(finalMatch)
    : [
        {
          id: 0,
          name: "TBD",
          logoUrl: "https://placehold.co/60x60/111/fff?text=?",
        },
        {
          id: 0,
          name: "TBD",
          logoUrl: "https://placehold.co/60x60/444/fff?text=?",
        },
      ];

  const TeamBox = ({
    team,
  }: {
    team: { id: number; name: string; logoUrl: string };
  }) => (
    <div
      onClick={() => {
        router.push(`/tournaments/registered/detail?id=${team.id}`);
      }}
      className="relative cursor-pointer flex items-center bg-gray-800 rounded-full pr-4 shadow-md w-56 my-2 h-14 hover:scale-105 transition-transform"
    >
      {team.logoUrl ? (
        <img
          src={team.logoUrl}
          alt={team.name}
          className="w-12 h-12 rounded-full border-2 border-gray-700 object-cover"
        />
      ) : (
        <div className="w-12 h-12 rounded-full border-2 border-gray-700 bg-gray-600 flex items-center justify-center text-gray-300 text-xs">
          ?
        </div>
      )}
      <span className="ml-4 text-white font-semibold tracking-wide">
        {team.name}
      </span>
    </div>
  );

  return (
    <div className="flex w-full flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 to-black text-gray-200 p-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold uppercase text-white">
          Tournament Bracket
        </h1>
        <h2 className="text-lg tracking-wider text-gray-400">
          ACT League 24-25
        </h2>
      </div>

      <div className="flex w-full max-w-7xl justify-between">
        <div className="flex flex-col items-end space-y-12">
          {quarterLeftMatch.map((match, i) => (
            <div key={i} className="flex">
              <div className="flex gap-10 flex-col">
                <TeamBox team={match[0]} />
                <TeamBox team={match[1]} />
              </div>
              <div className="w-16 border-t border-gray-500 self-center"></div>
            </div>
          ))}
        </div>

        {/* SEMI-FINAL LEFT */}
        <div className="flex flex-col gap-5 justify-center">
          {semiFinals[0] && (
            <div className="flex">
              <div className="flex gap-10 flex-col">
                <TeamBox team={semiFinals[0][0]} />
                <TeamBox team={semiFinals[0][1]} />
              </div>
              <div className="w-16 border-t border-gray-500 self-center"></div>
            </div>
          )}
        </div>

        {/* FINAL */}
        <div className="flex flex-col justify-center items-center relative top-15">
          {final.length > 0 && (
            <div className="flex flex-col items-center">
              <TeamBox team={final[0]} />
              <TeamBox team={final[1]} />
            </div>
          )}
          <div className="w-24 h-24 mt-4 flex items-center justify-center">
            🏆
          </div>
        </div>

        {/* SEMI-FINAL RIGHT */}
        <div className="flex flex-col justify-center">
          {semiFinals[1] && (
            <div className="flex">
              <div className="w-16 border-t border-gray-500 self-center"></div>
              <div className="flex gap-10 flex-col">
                <TeamBox team={semiFinals[1][0]} />
                <TeamBox team={semiFinals[1][1]} />
              </div>
            </div>
          )}
        </div>

        {/* RIGHT SIDE (QF -> SF) */}
        <div className="flex flex-col items-start space-y-12">
          {quarterRightMatch.map((match, i) => (
            <div key={i} className="flex">
              <div className="w-16 border-t border-gray-500 self-center"></div>
              <div className="flex gap-10 flex-col">
                <TeamBox team={match[0]} />
                <TeamBox team={match[1]} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Bracket;
