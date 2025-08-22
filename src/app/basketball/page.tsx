import ComingSoon from "@/component/commingsoon";
import HomeHeader from "@/component/header";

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
      <ComingSoon
        title="ACT TOURNAMENTS"
        subtitle="PS games Tournament coming soon"
        launchAt={new Date(Date.now() + 1500 * 60 * 60 * 24 * 21)} 
      />
    </main>
  );
}
