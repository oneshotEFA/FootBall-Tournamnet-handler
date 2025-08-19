"use client";

const matches = [
  { id: 1, home: "UCLA", away: "WSU", date: "2017-18", logo: "/ucla.png" },
  { id: 2, home: "UCLA", away: "STAN", date: "2011-10", logo: "/ucla.png" },
  { id: 3, home: "UCLA", away: "ACU", date: "J07 12", logo: "/ucla.png" },
];

export default function UpcomingMatches() {
  return (
    <section className="bg-[#121316] text-white py-8">
      <h2 className="text-center text-2xl font-bold mb-6">Upcoming Matches</h2>
      <div className="flex justify-center gap-10 overflow-x-auto px-6">
        {matches.map((m) => (
          <div
            key={m.id}
            className="min-w-[160px] bg-[#1F2937] rounded-lg p-4 flex flex-col items-center"
          >
            <img src={m.logo} alt={m.home} className="w-12 h-12 mb-2" />
            <p className="text-lg font-semibold">{m.home}</p>
            <p className="text-sm text-gray-400">{m.date}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
