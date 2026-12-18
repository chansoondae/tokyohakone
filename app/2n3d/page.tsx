import type { Metadata } from "next";
import { TourPage } from "@/components/home/TourPage";
import { pageMetadata } from "@/lib/seo";
import { ahnTour } from "@/lib/tours";

export const metadata: Metadata = pageMetadata({
  title: "안현배 미술사학자와 2박 3일",
  description:
    "오르세 · 터너 특별전과 임윤찬 협연, 하코네 폴라 미술관까지. 2027년 2월 12일(금)~14일(일) 2박 3일, 안현배 미술사학자와 함께하는 미술관 여행 일정표입니다.",
  path: ahnTour.path,
});

export default function AhnTourPage() {
  return <TourPage tour={ahnTour} />;
}
