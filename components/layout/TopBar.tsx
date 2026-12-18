"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFontSize } from "@/components/FontSizeProvider";
import { Minus, Plus, Printer } from "lucide-react";

const stepButton =
  "h-11 flex-1 rounded-xl border border-line flex items-center justify-center text-ink-sub active:bg-paper disabled:text-line";

// 글자 크기 · 인쇄를 모아 둔 보기 설정
function ViewMenu() {
  const { step, increase, decrease } = useFontSize();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative shrink-0">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="글자 크기 · 인쇄"
        className={`h-11 w-11 rounded-full flex items-center justify-center font-bold transition ${
          open ? "bg-line text-ink" : "text-ink-sub active:bg-line"
        }`}
      >
        <span aria-hidden><span className="text-xs">가</span><span className="text-lg">가</span></span>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-52 space-y-3 rounded-2xl border border-line bg-card p-3 shadow-lg">
          <div>
            <p className="mb-1.5 text-xs text-ink-faint">글자 크기</p>
            <div className="flex gap-2">
              <button onClick={decrease} disabled={step === 0} className={stepButton} aria-label="글자 작게">
                <Minus className="h-4 w-4" />
              </button>
              <button onClick={increase} disabled={step === 4} className={stepButton} aria-label="글자 크게">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
          <button
            onClick={() => window.print()}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-line text-sm font-bold text-ink-sub active:bg-paper"
          >
            <Printer className="h-4 w-4" />
            인쇄 / PDF 저장
          </button>
        </div>
      )}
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
    <header className="no-print fixed top-0 left-0 right-0 z-50 bg-paper/90 backdrop-blur-md border-b border-line h-14">
      <div className="max-w-lg mx-auto h-full flex items-center gap-2 pl-4 pr-2">
        <Link href={current} aria-label="도쿄 하코네 아트 투어, 맨 위로" className="flex min-h-11 shrink-0 items-center">
          {/* 해 · 후지산 · 수평선 — 히어로 풍경을 줄인 인장 */}
          <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0 rounded-lg" aria-hidden>
            <rect width="32" height="32" fill="var(--color-night)" />
            <circle cx="23" cy="9.5" r="3" fill="var(--color-sun)" />
            <path d="M5 22 L14 13.5 Q16 11.8 18 13.5 L27 22 Z" fill="#4a6191" />
            <path d="M12.2 15.2 L14 13.5 Q16 11.8 18 13.5 L19.8 15.2 L18.2 14.6 L16.9 15.8 L16 14.8 L15.1 15.8 L13.8 14.6 Z" fill="#e8ecf2" />
            <rect x="0" y="22" width="32" height="10" fill="#16213a" />
            <line x1="0" y1="22" x2="32" y2="22" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="0.8" />
          </svg>
        </Link>

        <div role="navigation" aria-label="투어 선택" className="grid h-11 min-w-0 flex-1 grid-cols-2 rounded-xl bg-line/60 p-0.5">
          {tours.map((t) => {
            const active = t.path === current;
            return (
              <Link
                key={t.path}
                href={t.path}
                aria-current={active ? "page" : undefined}
                className={`flex min-w-0 flex-col items-center justify-center rounded-[0.65rem] px-1 leading-tight transition ${
                  active ? "bg-card text-accent shadow-sm" : "text-ink-sub"
                }`}
              >
                <span className="text-sm font-bold whitespace-nowrap">{t.nights}</span>
                <span className="max-w-full truncate text-[11px] font-medium">{t.leaderShort}</span>
              </Link>
            );
          })}
        </div>

        <ViewMenu />
      </div>
    </header>
  );
}
