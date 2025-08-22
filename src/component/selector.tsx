"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { Tournament } from "@/utli/type/tournament";
import { useEffect, useState } from "react";

const tournaments = [
  {
    id: "ucl",
    name: "ACT League 24/25",
    logo: "/logos/ucl.png",
    status: "Upcoming",
  },
  {
    id: "epl",
    name: "Premier League",
    logo: "/logos/epl.png",
    status: "Ongoing",
  },
  { id: "laliga", name: "La Liga", logo: "/logos/laliga.png", status: "Ended" },
];

export default function TournamentSelector() {
  const router = useRouter();
  const [tournament, setTournament] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(true);
  const handleSelect = (id: string) => {
    router.push(`/tournaments?id=${id}`);
  };
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const res = await fetch("/api/tournament");
      const data = await res.json();
      setTournament(data.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="px-6 py-10">
      <h2 className="text-center font-mono text-2xl md:text-3xl font-bold mb-8 text-violet-600">
        Select Tournament
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading
          ? [1, 2, 3].map((s) => (
              <motion.div
                key={s}
                className="animate-pulse cursor-pointer rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white/70 dark:from-violet-950/40 dark:to-black/20 backdrop-blur-md p-6 flex flex-col items-center justify-center shadow-md"
              >
                <div className="relative w-24 h-24 mb-5 bg-violet-200 dark:bg-violet-700 rounded-full" />

                <div className="h-6 w-32 mb-3 bg-violet-200 dark:bg-violet-700 rounded" />

                <div className="h-5 w-20 rounded-full bg-violet-200 dark:bg-violet-700" />
              </motion.div>
            ))
          : tournament.map((t) => (
              <motion.div
                key={t.id}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(String(t.id))}
                className="cursor-pointer rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white/70 dark:from-violet-950/40 dark:to-black/20 backdrop-blur-md p-6 flex flex-col items-center justify-center shadow-md hover:shadow-xl transition-all"
              >
                <div className="relative w-24 h-24 mb-5">
                  <Image
                    src={"/logos/epl.png"}
                    alt={`${t.TournamnetName} logo`}
                    fill
                    className="object-contain"
                  />
                </div>

                <p className="text-xl font-semibold text-violet-800 dark:text-violet-200 mb-3">
                  {t.TournamnetName}
                </p>

                <span
                  className={`px-4 py-1 rounded-full text-sm font-medium shadow-sm 
                ${t.TournamnetStatus === "Upcoming" ? "bg-yellow-100 text-yellow-700" : ""} 
                ${t.TournamnetStatus === "Ongoing" ? "bg-green-100 text-green-700" : ""} 
                ${t.TournamnetStatus === "Ended" ? "bg-red-100 text-red-700" : ""}`}
                >
                  {t.TournamnetStatus}
                </span>
              </motion.div>
            ))}
      </div>
    </div>
  );
}
