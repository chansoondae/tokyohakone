import Image from "next/image";
import { Bus, ChevronDown, MapPin, Plane, Utensils } from "lucide-react";
import { GoogleMapsButton } from "@/components/common/GoogleMapsButton";
import { docents, type Spot } from "@/lib/itinerary";

interface Props {
  spot: Spot;
  hasImage: boolean;
  isLast: boolean;
}

const kindLabel = {
  airport: "AIRPORT",
  museum: "MUSEUM",
  free: "FREE TIME",
} as const;

// 미술관 = 쪽빛, 자유시간 = 송림 초록, 공항 = 먹색
const kindColor = {
  airport: "text-ink-sub",
  museum: "text-accent",
  free: "text-moss",
} as const;

function Rail({ time, dot, isLast, children }: {
  time: string;
  dot: "major" | "minor";
  isLast: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[3rem_0.75rem_1fr] gap-x-2.5">
      <span className={`tabular text-right leading-6 ${dot === "major" ? "font-bold text-ink text-sm" : "text-ink-faint text-xs"}`}>
        {time}
      </span>
      <div className="flex flex-col items-center">
        <span className="h-6 flex items-center">
          <span className={`block rounded-full ${dot === "major" ? "w-3 h-3 bg-accent ring-4 ring-accent-soft" : "w-1.5 h-1.5 bg-ink-faint"}`} />
        </span>
        {!isLast && <span className="flex-1 w-px bg-line" />}
      </div>
      <div className={isLast ? "" : "pb-6"}>{children}</div>
    </div>
  );
}

// 자유식 추천 식당 목록 (접었다 펼치기)
function RestaurantList({ title, items }: NonNullable<Spot["restaurants"]>) {
  return (
    <details className="group mt-2 rounded-2xl border border-line bg-card">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
        <span>{title} <span className="font-medium text-ink-faint">({items.length}곳)</span></span>
        <ChevronDown className="h-4 w-4 shrink-0 text-ink-faint transition group-open:rotate-180" />
      </summary>
      <ol className="divide-y divide-line border-t border-line">
        {items.map((r, i) => (
          <li key={r.name} className="space-y-2 px-4 py-4">
            <div>
              <h4 className="font-bold text-base leading-snug">
                <span className="tabular text-accent mr-1.5">{i + 1}.</span>
                {r.name}
              </h4>
              <p className="mt-1 flex items-start gap-1.5 text-xs text-ink-faint">
                <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>{r.location}</span>
              </p>
            </div>
            <p className="text-sm text-ink-sub leading-relaxed whitespace-pre-line">{r.description}</p>
            {r.tip && <p className="rounded-lg bg-paper px-3 py-2 text-sm font-medium">💡 {r.tip}</p>}
            <GoogleMapsButton url={r.mapsUrl} />
          </li>
        ))}
      </ol>
    </details>
  );
}

// 특정 도슨트팀만 가는 일정: 팀 이름 + 도슨트 프로필
function DocentTeam({ id }: { id: NonNullable<Spot["docent"]> }) {
  const d = docents[id];
  return (
    <div className="space-y-2">
      <p className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent">
        {d.team} 일정
      </p>
      <Image
        src={d.profileImage}
        alt={d.profileAlt}
        width={1169}
        height={364}
        sizes="(max-width: 512px) 100vw, 512px"
        className="block w-full h-auto rounded-lg"
      />
    </div>
  );
}

export function TimelineItem({ spot, hasImage, isLast }: Props) {
  if (spot.kind === "meal") {
    return (
      <Rail time={spot.time} dot="minor" isLast={isLast}>
        <div className="flex items-center gap-2.5 text-sm leading-6">
          <Utensils className="h-4 w-4 text-sun shrink-0" />
          <span className="font-bold">{spot.name}</span>
        </div>
        {hasImage && spot.imagePath && (
          <Image
            src={spot.imagePath}
            alt={spot.name}
            width={0}
            height={0}
            sizes="(max-width: 512px) 100vw, 512px"
            className="mt-2 block w-full h-auto rounded-xl"
          />
        )}
        {spot.mapsUrl && (
          <div className="mt-2">
            <GoogleMapsButton url={spot.mapsUrl} />
          </div>
        )}
        {spot.restaurants && <RestaurantList {...spot.restaurants} />}
      </Rail>
    );
  }

  if (spot.kind === "move") {
    return (
      <Rail time={spot.time} dot="minor" isLast={isLast}>
        <div className="flex items-start gap-2.5 text-sm rounded-xl bg-moss-soft/60 px-3 py-2.5">
          <Bus className="h-4 w-4 text-moss shrink-0 mt-0.5" />
          <span className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-medium">{spot.name}</span>
            {spot.description && <span className="text-ink-faint text-xs">{spot.description}</span>}
          </span>
        </div>
      </Rail>
    );
  }

  return (
    <Rail time={spot.time} dot="major" isLast={isLast}>
      <article className="bg-card rounded-2xl overflow-hidden border border-line shadow-[0_1px_2px_rgb(31_27_22/0.04)]">
        {hasImage && spot.imagePath && (
          <Image
            src={spot.imagePath}
            alt={spot.exhibition ? `${spot.name} ${spot.exhibition}` : spot.name}
            width={0}
            height={0}
            sizes="(max-width: 512px) 100vw, 512px"
            className="block w-full h-auto"
          />
        )}
        <div className="p-4 space-y-3">
          {spot.docent && <DocentTeam id={spot.docent} />}
          <div>
            <p className={`flex items-center gap-1.5 text-xs font-bold tracking-[0.18em] ${kindColor[spot.kind]}`}>
              {spot.kind === "airport" && <Plane className="h-3.5 w-3.5" />}
              {kindLabel[spot.kind]}
            </p>
            <h3 className="font-serif font-bold text-xl mt-1 leading-snug">{spot.name}</h3>
            {spot.exhibition && (
              <p className="mt-2 inline-block border-l-2 border-accent pl-2 text-base font-bold text-ink">
                {spot.exhibition}
              </p>
            )}
          </div>

          {spot.description && (
            <p className="text-sm text-ink-sub leading-relaxed whitespace-pre-line">{spot.description}</p>
          )}

          {spot.options && (
            <ul className="space-y-1.5">
              {spot.options.map((o) => (
                <li key={o} className="flex items-center gap-2 text-sm font-medium bg-paper rounded-lg px-3 py-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  {o}
                </li>
              ))}
            </ul>
          )}

          {spot.address && (
            <p className="flex items-start gap-1.5 text-xs text-ink-faint">
              <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <span>{spot.address}</span>
            </p>
          )}

          {spot.mapsUrl && <GoogleMapsButton url={spot.mapsUrl} />}
        </div>
      </article>
    </Rail>
  );
}
