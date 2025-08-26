import { Suspense } from "react";
import Scoreboard from "./clentScoreboard";

export default function TournamentDetailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Scoreboard />
    </Suspense>
  );
}
