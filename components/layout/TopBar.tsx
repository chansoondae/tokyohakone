"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFontSize } from "@/components/FontSizeProvider";

// 상단 바는 글자 크기 설정과 무관하게 늘 같은 크기이도록 모두 px로 적습니다.
const stepButton =
  "flex h-[44px] w-[40px] items-center justify-center rounded-full font-bold text-ink-sub transition active:bg-line disabled:text-ink-faint/40";

function FontSizeButtons() {
  const { step, increase, decrease } = useFontSize();
  return (
    <div role="group" aria-label="글자 크기" className="flex shrink-0">
      <button onClick={decrease} disabled={step === 0} className={stepButton} aria-label="글자 작게">
        <span className="text-[14px]" aria-hidden>가−</span>
      </button>
      <button onClick={increase} disabled={step === 4} className={stepButton} aria-label="글자 크게">
        <span className="text-[18px]" aria-hidden>가+</span>
      </button>
    </div>
  );
}

interface Props {
  tours: { path: string; nights: string; leaderShort: string }[];
}

export function TopBar({ tours }: Props) {
  const pathname = usePathname();
  const current = tours.find((t) => t.path === pathname)?.path ?? "/";

  return (
    <header className="no-print fixed top-0 left-0 right-0 z-50 bg-paper/90 backdrop-blur-md border-b border-line h-[56px]">
      <div className="max-w-[512px] mx-auto h-full flex items-center gap-[8px] pl-[16px] pr-[6px]">
        <Link href={current} aria-label="도쿄 하코네 아트 투어, 맨 위로" className="flex min-h-[44px] shrink-0 items-center">
          {/* 해 · 후지산 · 수평선 — 히어로 풍경을 줄인 인장 */}
          <svg viewBox="0 0 32 32" className="w-[32px] h-[32px] shrink-0 rounded-[8px]" aria-hidden>
            <rect width="32" height="32" fill="var(--color-night)" />
            <circle cx="23" cy="9.5" r="3" fill="var(--color-sun)" />
            <path d="M5 22 L14 13.5 Q16 11.8 18 13.5 L27 22 Z" fill="#4a6191" />
            <path d="M12.2 15.2 L14 13.5 Q16 11.8 18 13.5 L19.8 15.2 L18.2 14.6 L16.9 15.8 L16 14.8 L15.1 15.8 L13.8 14.6 Z" fill="#e8ecf2" />
            <rect x="0" y="22" width="32" height="10" fill="#16213a" />
            <line x1="0" y1="22" x2="32" y2="22" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="0.8" />
          </svg>
        </Link>

        <div role="navigation" aria-label="투어 선택" className="grid h-[44px] min-w-0 flex-1 grid-cols-2 rounded-[12px] bg-line/60 p-[2px]">
          {tours.map((t) => {
            const active = t.path === current;
            return (
              <Link
                key={t.path}
                href={t.path}
                aria-current={active ? "page" : undefined}
                className={`flex min-w-0 flex-col items-center justify-center rounded-[10px] px-[4px] leading-tight transition ${
                  active ? "bg-card text-accent shadow-sm" : "text-ink-sub"
                }`}
              >
                <span className="text-[14px] font-bold whitespace-nowrap">{t.nights}</span>
                <span className="max-w-full truncate text-[11px] font-medium">{t.leaderShort}</span>
              </Link>
            );
          })}
        </div>

        <FontSizeButtons />
      </div>
    </header>
  );
}
