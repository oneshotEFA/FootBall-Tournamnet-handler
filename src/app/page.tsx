import Collaborate from "@/component/collab";
import HomeHeader from "@/component/header";
import TournamentSelector from "@/component/selector";
export default function Home() {
  return (
    <main className="bg-[#0B0B0C] min-h-screen">
      <HomeHeader
        title_1="FOOT"
        title_2="BALL"
        title_3="TOURNAMENTS"
        description="The ACT Football Tournament brings together passion, teamwork, and talent on one field. A thrilling competition where students showcase their skills, unity, and school spirit — building memories beyond the game."
        button_1="Check Tournaments"
        backgroundImage="/image/background.jpeg"
      />
      <TournamentSelector />
     
    </main>
  ); //
}
