import Image from "next/image";
import type { Tour } from "@/lib/tours";
import { Calendar, User, Bus, Hotel, PlaneTakeoff } from "lucide-react";

export function TourSummaryCard({ tour }: { tour: Tour }) {
  const items = [
    { icon: Calendar, label: "기간", value: `${tour.period} · ${tour.nights}` },
    { icon: User, label: "인솔자", value: tour.escort },
    { icon: Bus, label: "교통편", value: "전용버스" },
    { icon: Hotel, label: "숙소", value: tour.hotel },
  ];

  return (
    <section className="bg-card rounded-2xl border border-line p-4">
      <h2 className="font-serif font-bold text-lg mb-3">투어 요약</h2>
      <dl className="divide-y divide-line">
        {items.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-3 py-2.5">
            <Icon className="h-4 w-4 text-accent shrink-0 mt-0.5" />
            <dt className="text-sm text-ink-faint w-14 shrink-0">{label}</dt>
            <dd className="text-sm font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="font-bold text-sm mt-4 mb-1">항공편 (불포함)</h3>
      <p className="text-xs text-ink-faint mb-2.5">{tour.flightNote}</p>
      <ul className="space-y-2 rounded-xl bg-paper px-3.5 py-3">
        {tour.flights.map((f) => (
          <li key={f.label} className="flex items-start gap-2 text-sm">
            <PlaneTakeoff className="h-4 w-4 text-accent shrink-0 mt-0.5" />
            <span className="font-bold w-14 shrink-0">{f.label}</span>
            <span className="tabular text-ink-sub">
              <span className="text-ink-faint">{f.date}</span> {f.text}
            </span>
          </li>
        ))}
      </ul>

      <h3 className="font-bold text-sm mt-4 mb-2.5">함께하는 분</h3>
      <div className="space-y-2.5">
        {tour.profiles.map((p) => (
          <Image
            key={p.image}
            src={p.image}
            alt={p.alt}
            width={1169}
            height={364}
            sizes="(max-width: 512px) calc(100vw - 66px), 446px"
            className="block w-full h-auto rounded-lg"
          />
        ))}
      </div>
    </section>
  );
}
