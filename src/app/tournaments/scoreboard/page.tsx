import { Suspense } from "react";
import Scoreboard from "./clentScoreboard";
import Loader from "@/component/loader";

export default function TournamentDetailPage() {
  return (
    <Suspense fallback={<Loader />}>
      <Scoreboard />
    </Suspense>
  );
}
