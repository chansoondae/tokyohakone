import { PhoneButton } from "@/components/common/PhoneButton";
import { ExternalLinkButton } from "@/components/common/ExternalLinkButton";
import { KAKAO_CHANNEL_URL } from "@/lib/contact";
import type { Tour } from "@/lib/tours";

export function ContactCTA({ tour }: { tour: Tour }) {
  return (
    <section className="bg-card rounded-2xl border border-line p-4 space-y-4">
      <div>
        <h2 className="font-serif font-bold text-lg">{tour.contacts.length > 0 ? "인솔자 연락처" : "문의"}</h2>
        <p className="text-sm text-ink-sub mt-1">{tour.contactNote}</p>
      </div>
      {tour.contacts.map((c) => (
        <PhoneButton key={c.phone} phone={c.phone} label={`${c.name} ${c.phone}`} />
      ))}
      <ExternalLinkButton href={KAKAO_CHANNEL_URL} label="카카오채널 아트프렌즈" />
    </section>
  );
}
