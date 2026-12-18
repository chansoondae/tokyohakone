"use client";
import { useEffect, useState } from "react";

interface Props {
  items: { id: string; label: string; sub: string }[];
}

// 배너 아래에 있다가 스크롤하면 상단 바 밑에 붙는 일차 메뉴
export function SectionNav({ items }: Props) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      // scroll-mt-32(8rem)로 이동한 구역이 바로 선택되도록 조금 더 아래를 기준으로 삼습니다.
      const line = 9 * parseFloat(getComputedStyle(document.documentElement).fontSize);
      const passed = items.filter(({ id }) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= line;
      });
      setActive(passed.at(-1)?.id ?? null);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-label="일정 바로가기" className="sticky top-14 z-40 -mx-4 border-y border-line bg-paper/95 backdrop-blur-md">
      <div className="flex px-2">
        {items.map(({ id, label, sub }) => {
          const current = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current ? "location" : undefined}
              className={`relative flex min-h-14 flex-1 flex-col items-center justify-center whitespace-nowrap transition-colors ${
                current ? "text-accent" : "text-ink-sub"
              }`}
            >
              <span className="text-sm font-bold">{label}</span>
              <span className={`tabular text-[0.7rem] ${current ? "font-bold" : "text-ink-faint"}`}>{sub}</span>
              {current && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-accent" />}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
