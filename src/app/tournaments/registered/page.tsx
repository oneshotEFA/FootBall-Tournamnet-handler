
import { Suspense } from "react";
import RegisteredTeams from "./teamsClient";
import Loader from "@/component/loader";


export default function TournamentDetailPage() {
  return (
    <Suspense fallback={<Loader />}>
      <RegisteredTeams />
    </Suspense>
  );
}
