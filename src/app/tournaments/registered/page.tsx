
import { Suspense } from "react";
import RegisteredTeams from "./teamsClient";

export default function TournamentDetailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RegisteredTeams />
    </Suspense>
  );
}
