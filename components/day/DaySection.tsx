import { DayHeader } from "@/components/day/DayHeader";
import { TimelineItem } from "@/components/day/TimelineItem";
import { MealInfo } from "@/components/day/MealInfo";
import { getImageSize } from "@/lib/image-size";
import type { Day } from "@/lib/itinerary";

export function DaySection({ day }: { day: Day }) {
  return (
    <section id={`day-${day.dayNumber}`} className="scroll-mt-[calc(56px+4.5rem)] space-y-8">
      <DayHeader
        dayNumber={day.dayNumber}
        date={day.date}
        weekday={day.weekday}
        region={day.region}
        transport={day.transport}
        summary={day.summary}
      />

      <div>
        {day.spots.map((spot, i) => (
          <TimelineItem
            key={i}
            spot={spot}
            imageSize={getImageSize(spot.imagePath)}
            isLast={i === day.spots.length - 1}
          />
        ))}
      </div>

      <MealInfo
        breakfast={day.breakfast}
        lunch={day.lunch}
        dinner={day.dinner}
        accommodation={day.accommodation}
        hotelMapsUrl={day.hotelMapsUrl}
        hotelImagePath={day.hotelImagePath}
        hotelImageSize={getImageSize(day.hotelImagePath)}
      />
    </section>
  );
}
