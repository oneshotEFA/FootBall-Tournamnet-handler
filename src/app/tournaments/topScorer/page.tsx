// app/tournaments/topScorer/page.tsx
import { Suspense } from "react";
import TopScorer from "./TopScorer";
import Loader from "@/component/loader";

export default function TopScorerPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  return (
    <Suspense fallback={<Loader />}>
      <TopScorer id={searchParams.id as string} />
    </Suspense>
  );
}
