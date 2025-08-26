import MatchListing from "@/component/tournamnetMatchListing";
import { Suspense } from "react";

export default function TournamentDetailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MatchListing />
    </Suspense>
  );
}
