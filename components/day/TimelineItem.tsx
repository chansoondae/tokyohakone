import Image from "next/image";
import { Bus, ChevronDown, Headphones, MapPin, Music, Plane, Utensils } from "lucide-react";
import { GoogleMapsButton } from "@/components/common/GoogleMapsButton";
import type { ImageSize } from "@/lib/image-size";
import { docents, type Highlight, type Spot } from "@/lib/itinerary";

interface Props {
  spot: Spot;
  imageSize?: ImageSize; // 이미지 파일이 없으면 undefined
  isLast: boolean;
}

const kindLabel = {
  airport: "AIRPORT",
  museum: "MUSEUM",
  concert: "CONCERT",
  free: "FREE TIME",
} as const;

// 미술관 = 쪽빛, 공연 = 해 주홍, 자유시간 = 송림 초록, 공항 = 먹색
const kindColor = {
  airport: "text-ink-sub",
  museum: "text-accent",
  concert: "text-sun",
  free: "text-moss",
} as const;

// 사진이 실제로 표시되는 폭: 화면 폭에서 좌우 여백과 시간 칸을 뺀 값
const CARD_SIZES = "(max-width: 512px) calc(100vw - 114px), 398px";

function Rail({ time, dot, isLast, children }: {
  time: string;
  dot: "major" | "minor";
  isLast: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[3rem_0.75rem_minmax(0,1fr)] gap-x-2.5">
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

// 오디오 도슨트 링크 (아트도슨트)
function AudioGuideLink({ url }: { url: string }) {
  return (
    <div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-accent px-4 text-sm font-bold text-white active:scale-[0.98] transition"
      >
        <Headphones className="h-4 w-4" />
        오디오 도슨트 듣기
      </a>
      <p className="mt-1.5 text-xs text-ink-faint">아트도슨트(artdocent.co.kr)로 연결됩니다. 전시장에서는 이어폰을 사용해 주세요.</p>
    </div>
  );
}

// 주요 작품 소개 (접었다 펼치기)
function HighlightList({ items, hasAudio }: { items: Highlight[]; hasAudio: boolean }) {
  return (
    <details className="group rounded-2xl border border-line">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
        <span>주요 작품 보기 <span className="font-medium text-ink-faint">({items.length}점)</span></span>
        <ChevronDown className="h-4 w-4 shrink-0 text-ink-faint transition group-open:rotate-180" />
      </summary>
      <div className="border-t border-line px-4">
        {hasAudio && <p className="pt-3 text-xs text-ink-faint">번호는 오디오 도슨트의 작품 번호입니다.</p>}
        <ol className="divide-y divide-line">
          {items.map((h) => (
            <li key={h.no} className="flex gap-3 py-3">
              <span className="tabular w-7 shrink-0 text-sm font-bold text-accent">{h.no}</span>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-snug">{h.title}</p>
                <p className="mt-0.5 text-xs text-ink-faint">{[h.artist, h.year].filter(Boolean).join(" · ")}</p>
                <p className="mt-1 text-sm text-ink-sub leading-relaxed">{h.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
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
        sizes={CARD_SIZES}
        className="block w-full h-auto rounded-lg"
      />
    </div>
  );
}

export function TimelineItem({ spot, imageSize, isLast }: Props) {
  if (spot.kind === "meal") {
    return (
      <Rail time={spot.time} dot="minor" isLast={isLast}>
        <div className="flex items-center gap-2.5 text-sm leading-6">
          <Utensils className="h-4 w-4 text-sun shrink-0" />
          <span className="font-bold">{spot.name}</span>
        </div>
        {imageSize && spot.imagePath && (
          <Image
            src={spot.imagePath}
            alt={spot.name}
            width={imageSize.width}
            height={imageSize.height}
            sizes={CARD_SIZES}
            className="mt-2 block w-full h-auto rounded-xl"
          />
        )}
        {spot.gallery && (
          <div className="mt-2 grid grid-cols-2 gap-2">
            {spot.gallery.map((g) => (
              <Image
                key={g.src}
                src={g.src}
                alt={g.alt}
                width={800}
                height={800}
                sizes="(max-width: 512px) calc(50vw - 60px), 196px"
                className="block w-full aspect-square object-cover rounded-xl"
              />
            ))}
          </div>
        )}
        {spot.address && (
          <p className="mt-2 flex items-start gap-1.5 text-xs text-ink-faint">
            <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
            <span>{spot.address}</span>
          </p>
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
        {imageSize && spot.imagePath && (
          <Image
            src={spot.imagePath}
            alt={spot.exhibition ? `${spot.name} ${spot.exhibition}` : spot.name}
            width={imageSize.width}
            height={imageSize.height}
            sizes={CARD_SIZES}
            className="block w-full h-auto"
          />
        )}
        <div className="p-4 space-y-3">
          {spot.docent && <DocentTeam id={spot.docent} />}
          <div>
            <p className={`flex items-center gap-1.5 text-xs font-bold tracking-[0.18em] ${kindColor[spot.kind]}`}>
              {spot.kind === "airport" && <Plane className="h-3.5 w-3.5" />}
              {spot.kind === "concert" && <Music className="h-3.5 w-3.5" />}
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

          {spot.audioGuideUrl && <AudioGuideLink url={spot.audioGuideUrl} />}

          {spot.highlights && <HighlightList items={spot.highlights} hasAudio={!!spot.audioGuideUrl} />}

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

          {spot.figures?.map((f) => (
            <figure key={f.src}>
              <Image
                src={f.src}
                alt={f.alt}
                width={f.width}
                height={f.height}
                sizes={CARD_SIZES}
                className="block w-full h-auto rounded-lg border border-line"
              />
              <figcaption className="mt-1.5 text-xs text-ink-faint leading-relaxed">{f.caption}</figcaption>
            </figure>
          ))}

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
