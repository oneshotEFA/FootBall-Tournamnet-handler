import { Suspense } from "react";
import MatchDetail from "./clientMatchDetai";

export default function TournamentDetailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MatchDetail />
    </Suspense>
  );
}
