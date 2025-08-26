import Loader from "@/component/loader";
import MatchListing from "@/component/tournamnetMatchListing";
import { Suspense } from "react";

export default function TournamentDetailPage() {
  return (
    <Suspense fallback={<Loader />}>
      <MatchListing />
    </Suspense>
  );
}
