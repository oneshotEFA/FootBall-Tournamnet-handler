"use client";
import { useState } from "react";
const Datenavigation = () => {
  const gameDate = ["Up-Coming", "On-Going", "Played-Games"];
  const [selectedDate, setSelectedDate] = useState(9);
  return (
    <div>
      <div className="flex py-30 items-center justify-center gap-10">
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
    </div>
  );
};

export default Datenavigation;
