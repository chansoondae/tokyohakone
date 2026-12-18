"use client";
import { useCallback, useRef, useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { useDismiss } from "@/components/common/useDismiss";
import { KAKAO_CHANNEL_URL } from "@/lib/contact";
import type { Tour } from "@/lib/tours";

const item =
  "flex min-h-12 items-center gap-2.5 rounded-full px-5 text-sm font-bold shadow-lg transition duration-200 active:scale-95 starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none";

// 오른쪽 아래에 떠 있는 연락 버튼. 누르면 인솔자 전화와 카카오채널 버튼이 펼쳐집니다.
export function ContactFab({ contacts }: { contacts: Tour["contacts"] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(root, open, close);

  return (
    <div className="no-print pointer-events-none fixed inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40">
      <div className="mx-auto flex max-w-lg justify-end px-4">
        <div ref={root} className="pointer-events-auto flex flex-col items-end gap-2.5">
          {open && (
            <div id="contact-menu" className="flex flex-col items-end gap-2.5">
              {contacts.map((c) => (
                <a key={c.phone} href={`tel:${c.phone}`} onClick={close} className={`${item} border border-line bg-card text-ink`}>
                  <Phone className="h-4 w-4 text-accent" aria-hidden />
                  {c.name}
                </a>
              ))}
              <a
                href={KAKAO_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className={`${item} bg-[#FEE500] text-[#191919]`}
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                카카오톡 문의
              </a>
            </div>
          )}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "연락 메뉴 닫기" : "연락하기"}
            aria-expanded={open}
            aria-controls={open ? "contact-menu" : undefined}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg transition active:scale-95"
          >
            {open ? <X className="h-6 w-6" aria-hidden /> : <Phone className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </div>
    </div>
  );
}
