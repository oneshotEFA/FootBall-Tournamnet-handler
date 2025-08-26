import { Suspense } from "react";
import MatchDetail from "./clientMatchDetai";
import Loader from "@/component/loader";

export default function TournamentDetailPage() {
  return (
    <Suspense fallback={<Loader />}>
      <MatchDetail />
    </Suspense>
  );
}
