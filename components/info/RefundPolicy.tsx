import { refundPolicy } from "@/lib/refund-policy";

export function RefundPolicy() {
  return (
    <section className="rounded-2xl border border-line bg-card p-4">
      <h3 className="font-serif text-lg font-bold">취소 환불 규정</h3>
      <p className="mt-1 text-sm leading-relaxed text-ink-sub">여행 취소 시 아래의 비율로 취소 수수료가 부과됩니다.</p>
      <dl className="mt-3 divide-y divide-line border-t border-line">
        {refundPolicy.map((r) => (
          <div key={r.notice} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2.5 text-sm">
            <dt className="text-ink-sub">
              {r.notice} {r.range !== "당일" && <span className="tabular text-xs text-ink-faint">({r.range})</span>}
            </dt>
            <dd className="tabular ml-auto font-bold">{r.fee}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
