import Datenavigation from "@/component/dateNavigation";
import MatchListing from "@/component/matchListing";
import UpcomingMatches from "@/component/upcomingGames";
import HomeHeader from "@/component/header";
export default function Home() {
  return (
    <main className="bg-[#0B0B0C] min-h-screen">
      <HomeHeader
        title_1="FOOT"
        title_2="BALL"
        title_3="TOURNAMENTS"
        description="We offer a comprehensive range of digital services to help your business grow and succeed in the digital landscape."
        button_1="Check Matches"
        button_2="Learn More"
        backgroundImage="/image/background.jpeg"
      />
      <MatchListing />
    </main>
  ); //
}
