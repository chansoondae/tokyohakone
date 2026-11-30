import { PhoneButton } from "@/components/common/PhoneButton";
import { ExternalLinkButton } from "@/components/common/ExternalLinkButton";

// 도슨트팀별 인솔자 + 쓰루가이드(전 일정 동행 가이드) 연락처
export const teamContacts = [
  {
    team: "이용규 도슨트팀",
    docent: { name: "이용규 도슨트", phone: "010-8879-5441" },
    guide: { name: "김성민 가이드", company: "하나투어", phone: "010-6365-0321" },
  },
  {
    team: "채수한 도슨트팀",
    docent: { name: "채수한 도슨트", phone: "010-7407-1224" },
    guide: { name: "최진성 가이드", company: "하나투어", phone: "010-7450-6874" },
  },
];

export function ContactCTA() {
  return (
    <section className="bg-card rounded-2xl border border-line p-4 space-y-4">
      <div>
        <h2 className="font-serif font-bold text-lg">인솔자 · 쓰루가이드 연락처</h2>
        <p className="text-sm text-ink-sub mt-1">궁금하신 사항은 언제든 연락해 주세요.</p>
      </div>
      {teamContacts.map((t) => (
        <div key={t.team} className="space-y-2.5">
          <h3 className="text-sm font-bold text-accent">{t.team}</h3>
          <PhoneButton phone={t.docent.phone} label={`${t.docent.name} ${t.docent.phone}`} />
          <PhoneButton
            phone={t.guide.phone}
            label={`쓰루가이드 ${t.guide.name} (${t.guide.company}) ${t.guide.phone}`}
          />
        </div>
      ))}
      <ExternalLinkButton href="http://pf.kakao.com/_gIxlNb/chat" label="카카오채널 아트프렌즈" />
    </section>
  );
}
