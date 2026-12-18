import { days, docents, type Day } from "@/lib/itinerary";
import { ahnDays } from "@/lib/itinerary-ahn";

export interface Tour {
  path: string;
  nights: string; // "3박 4일"
  leaderShort: string; // 해설하는 분 이름 (상단 바의 투어 탭, 배너)
  period: string;
  guideTitle: string; // 배너 첫 줄 "○○와 함께하는"의 노란 글자
  escort: string; // 인솔자 (투어 요약)
  hotel: string;
  exhibitions: string[];
  flightNote: string;
  flights: { label: string; date: string; text: string }[];
  profiles: { image: string; alt: string }[];
  included: string[];
  excluded: string[];
  contacts: { name: string; phone: string }[];
  contactNote: string;
  moneyMeals: string; // 환전 안내에 들어가는 불포함 식사
  mealInfo: string;
  days: Day[];
}

export const mainTour: Tour = {
  path: "/",
  nights: "3박 4일",
  leaderShort: "이용규 · 채수한",
  period: "2027년 2월 12일(금) ~ 15일(월)",
  guideTitle: "도슨트",
  escort: "이용규 도슨트 · 채수한 도슨트",
  hotel: "도쿄 프린스 호텔 2박 · 하코네 온천 호텔 1박",
  exhibitions: ["오르세", "터너", "한스 하케", "르누아르", "서양미술 500년", "모네 · 세잔", "하코네 오픈에어 뮤지엄", "임윤찬 · 베토벤 협주곡 2번"],
  flightNote: "항공권은 개별 구매이며, 아래 시간에 맞춰 준비해 주세요. 하나투어에서 구매 대행도 가능합니다.",
  flights: [
    { label: "가는 편", date: "2월 12일 (금)", text: "나리타 공항 11:30 이전 도착" },
    { label: "오는 편", date: "2월 15일 (월)", text: "나리타 공항 18:00 이후 출발" },
  ],
  profiles: Object.values(docents).map((d) => ({ image: d.profileImage, alt: d.profileAlt })),
  included: ["숙박 3박", "전용버스", "미술관 입장료", "NHK교향악단 × 임윤찬 협연 (2층 B석)", "식사 (불포함 식사 제외)", "여행자보험"],
  excluded: ["항공권", "음료비", "1일차 중식", "4일차 석식"],
  contacts: [
    { name: "이용규 도슨트", phone: "010-8879-5441" },
    { name: "채수한 도슨트", phone: "010-7407-1224" },
  ],
  contactNote: "궁금하신 사항은 언제든 연락해 주세요. 하나투어 가이드 연락처는 추후 안내해 드립니다.",
  moneyMeals: "1일차 점심과 4일차 저녁",
  mealInfo:
    "1일차는 12:45 나리타 공항 T1 1층 중앙출구 C1에서 모여 바로 미술관으로 이동합니다. 1일차 점심은 포함되어 있지 않으니, 기내식이나 공항에서 가볍게 미리 드시고 오세요. 4일차 저녁도 불포함입니다.",
  days,
};

export const ahnTour: Tour = {
  path: "/2n3d",
  nights: "2박 3일",
  leaderShort: "안현배",
  period: "2027년 2월 12일(금) ~ 14일(일)",
  guideTitle: "미술사학자",
  escort: "에이미",
  hotel: "도쿄 프린스 호텔 2박",
  exhibitions: ["오르세", "터너", "모네 · 세잔", "르누아르", "서양미술 500년", "하코네 오픈에어 뮤지엄", "임윤찬 · 베토벤 협주곡 2번"],
  flightNote: "항공권은 개별 구매이며, 공식 일정은 아래 항공편 기준입니다. 하나투어에서 구매 대행도 가능합니다. 인천 → 나리타 항공편을 타시는 분은 우에노역에서 만납니다.",
  flights: [
    { label: "가는 편", date: "2월 12일 (금)", text: "KE2101 김포 09:00 → 하네다 11:05" },
    { label: "오는 편", date: "2월 14일 (일)", text: "KE2104 하네다 19:50 → 김포 22:25" },
  ],
  profiles: [
    {
      image: "/images/docent-ahn-hyunbae.jpg",
      alt: "안현배 미술사학자 — 메가박스 시네도슨트, 프랑스 국립사회과학고등연구소 〈예술사학〉 석박사, 파리 1대학교 〈역사학〉·〈정치사〉 학부, 저서 〈미술관에 간 인문학자〉",
    },
  ],
  included: ["숙박 2박", "전용버스", "미술관 입장료", "NHK교향악단 × 임윤찬 협연 (2층 B석)", "식사 (불포함 식사 제외)", "여행자보험"],
  excluded: ["항공권", "음료비", "1일차 중식", "3일차 석식"],
  contacts: [{ name: "에이미 인솔자", phone: "010-2228-0235" }],
  contactNote: "궁금하신 사항은 언제든 연락해 주세요. 하나투어 가이드 연락처는 추후 안내해 드립니다.",
  moneyMeals: "1일차 점심과 3일차 저녁",
  mealInfo: "1일차 점심은 우에노에서 자유식입니다. 일정표의 추천 식당을 참고해 주세요. 3일차 저녁은 불포함이니 하네다 공항에서 드시면 됩니다.",
  days: ahnDays,
};

export const tours = [mainTour, ahnTour];
