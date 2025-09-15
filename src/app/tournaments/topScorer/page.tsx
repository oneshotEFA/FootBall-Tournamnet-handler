// app/tournaments/topScorer/page.tsx
import { Suspense } from "react";
import TopScorer from "./TopScorer";
import Loader from "@/component/loader";

export default function TopScorerPage() {
  return (
    <Suspense fallback={<Loader />}>
      <TopScorer />
    </Suspense>
  );
}
