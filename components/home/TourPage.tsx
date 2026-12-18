import { HeroBanner } from "@/components/home/HeroBanner";
import { DayHighlightCard } from "@/components/home/DayHighlightCard";
import { TourSummaryCard } from "@/components/home/TourSummaryCard";
import { InclusionAccordion } from "@/components/home/InclusionAccordion";
import { ContactCTA } from "@/components/home/ContactCTA";
import { DaySection } from "@/components/day/DaySection";
import { TravelInfo } from "@/components/info/TravelInfo";
import { ContactFab } from "@/components/layout/ContactFab";
import { SectionNav } from "@/components/layout/SectionNav";
import type { Day } from "@/lib/itinerary";
import type { Tour } from "@/lib/tours";

const navItems = (days: Day[]) => [
  ...days.map((d) => ({
    id: `day-${d.dayNumber}`,
    label: `${d.dayNumber}일차`,
    sub: `${d.date.replace("월 ", ".").replace("일", "")} ${d.weekday}`,
  })),
  { id: "info", label: "정보", sub: "준비·연락" },
];

export function TourPage({ tour }: { tour: Tour }) {
  const { days } = tour;
  return (
    <div className="space-y-6 px-4 py-6">
      <HeroBanner tour={tour} />

      <SectionNav items={navItems(days)} />

      <section className="space-y-2.5">
        <h2 className="font-serif font-bold text-lg px-1">일정 한눈에 보기</h2>
        {days.map((d) => (
          <DayHighlightCard
            key={d.dayNumber}
            day={d.dayNumber}
            date={d.date}
            weekday={d.weekday}
            region={d.region}
            spots={d.summary}
          />
        ))}
      </section>

      <TourSummaryCard tour={tour} />
      <InclusionAccordion included={tour.included} excluded={tour.excluded} />

      <div className="space-y-14 pt-6">
        {days.map((d) => (
          <DaySection key={d.dayNumber} day={d} />
        ))}
        <TravelInfo tour={tour} />
      </div>

      <ContactCTA tour={tour} />
      <ContactFab contacts={tour.contacts} />
    </div>
  );
}
