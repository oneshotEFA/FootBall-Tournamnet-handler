"use client";
import { useEffect, useState } from "react";
import MatchCard from "./MatchCard";
import { mockMatches } from "@/mockData/data";
export default function MatchListing() {
  const gameDate = ["Up-Coming", "On-Going", "Played"];
  const [selectedDate, setSelectedDate] = useState(0);
  const [filtered, setFiltered] = useState<any[]>();
  useEffect(() => {
    if (!mockMatches || mockMatches.length === 0) return;
    setFiltered(mockMatches.filter((s) => s.status === gameDate[selectedDate]));
  }, [selectedDate, mockMatches]);
  const dataToRender = filtered ? filtered : mockMatches;
  return (
    <div>
      <div className="flex pt-10 pb-10 items-center justify-center gap-5 md:gap-8 lg:gap-10">
        {gameDate.map((date, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedDate(idx)}
            className={`p-3 text-[14px] rounded-[5px] text-center min-w-[120px] cursor-pointer transition-all duration-300 ${
              selectedDate === idx
                ? "bg-violet-500 text-white"
                : "border border-violet-500 hover:bg-violet-500 text-white"
            }`}
          >
            {date}
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 grid-cols-2 lg:grid-cols-3 gap-3 m-5">
        {dataToRender?.length === 0 ? (
          <p className="text-center text-gray-500 col-span-full">
            No Match Found
          </p>
        ) : (
          dataToRender?.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))
        )}
      </div>
      <div className="grid grid-cols-3 gap-3 m-5">{}</div>
    </div>
  );
}
