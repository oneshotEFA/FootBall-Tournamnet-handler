import Datenavigation from "@/component/dateNavigation";

import UpcomingMatches from "@/component/upcomingGames";

export default function OtherEvents() {
  return (
    <main className="bg-[#0B0B0C] min-h-screen">
      <Datenavigation />

      <UpcomingMatches />
    </main>
  );
}
