import Datenavigation from "@/component/dateNavigation";
import HomeHeader from "@/component/header";
import UpcomingMatches from "@/component/upcomingGames";

export default function BasketBall() {
  return (
    <main className="bg-[#0B0B0C] min-h-screen">
      <HomeHeader
        title_1="."
        title_2="."
        title_3="."
        description="."
        button_1="Check Matches"
        button_2="Learn More"
        backgroundImage="/image/back.webp"
      />
      <Datenavigation />

      <UpcomingMatches />
    </main>
  );
}
