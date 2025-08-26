import { Suspense } from "react";
import TeamDetail from "./detailTeam";

export default function TournamentDetailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TeamDetail />
    </Suspense>
  );
}
