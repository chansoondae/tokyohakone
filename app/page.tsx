import { TourPage } from "@/components/home/TourPage";
import { mainTour } from "@/lib/tours";

export default function HomePage() {
  return <TourPage tour={mainTour} />;
}
