import { days as mainDays, maps, TOKYO_BREAKFAST, TOKYO_HOTEL, type Day, type Spot } from "@/lib/itinerary";

// 안현배 미술사학자 2박 3일 일정. 전시 · 공연 정보는 3박 4일 일정(lib/itinerary.ts)과 함께 씁니다.
function shared(name: string, time: string): Spot {
  const spot = mainDays.flatMap((d) => d.spots).find((s) => s.name === name);
  if (!spot) throw new Error(`lib/itinerary.ts에 "${name}" 일정이 없습니다.`);
  return { ...spot, time };
}

const uenoLunch: Spot["restaurants"] = {
  title: "⭐️ 우에노역 근처 점심 식사 추천",
  items: [
    {
      name: "레스토랑 뮤즈 (RESTAURANT MUSE)",
      location: "도쿄도 미술관 2층",
      description: "전면 유리창으로 공원의 녹음이 펼쳐지는 밝은 공간입니다. 150년 노포 '우에노 세이요켄'이 운영하며, 폭신한 달걀이 올라간 오므라이스와 기획전 콜라보 한정 런치가 인기입니다.",
      mapsUrl: maps("RESTAURANT MUSE 東京都美術館"),
    },
    {
      name: "이치란 아트레 우에노 야마시타구치점",
      location: "JR 우에노역 야마시타구치 옆",
      description: "혼자 미술관을 관람할 때 눈치 보지 않고 빠르게 든든한 한 끼를 해결하기 좋은 1인 좌석 돈코츠 라멘 전문점입니다.",
      tip: "11시 반 이전이나 2시 이후 방문하면 대기를 줄일 수 있어요",
      mapsUrl: maps("一蘭 アトレ上野山下口店"),
    },
    {
      name: "스타벅스 커피 우에노온시공원점",
      location: "우에노 공원 중앙 광장",
      description: "공원 풍경과 어우러지는 목재 건축 콘셉트 스토어입니다. 가벼운 점심 겸 휴식으로 계절 한정 케이크와 샌드위치, 커피를 야외 테라스에서 즐기기 좋습니다.",
      mapsUrl: maps("スターバックス コーヒー 上野恩賜公園店"),
    },
    {
      name: "우에노 세이요켄 본점",
      location: "우에노 공원 시노바즈 연못가",
      description: "1872년 창업해 메이지 시대 문호와 예술가들이 즐겨 찾던 클래식 양식당입니다. 1층 캐주얼 다이닝 '그릴'에서 시그니처 하야시라이스나 비프 스튜를 맛볼 수 있습니다.",
      mapsUrl: maps("上野精養軒 本店"),
    },
    {
      name: "우에노 양식 토야마 (上野洋食 遠山)",
      location: "우에노 공원 입구 '우에노노모리 사쿠라테라스' 2층 (JR 우에노역 시노바즈 출구 앞)",
      description: "프렌치 요리를 익히고 교토 양식 명가에서 경험을 쌓은 셰프가 프렌치 감각을 더한 일본식 양식(요쇼쿠)을 내는 곳입니다. 밥과 잘 어울리는 진한 소스의 함박스테이크가 인기 메뉴입니다.",
      tip: "런치 11:00~15:00 (L.O. 14:00)",
      mapsUrl: maps("上野洋食 遠山 上野の森さくらテラス"),
    },
    {
      name: "니혼바시 스시도코로 니노미야 우에노점 (日本橋 すし処 二ノ宮)",
      location: "UENO3153 빌딩 2층 (JR 우에노역 시노바즈 출구에서 도보 30초)",
      description: "니혼바시에 본점을 둔 스시 전문점의 우에노 지점입니다. 미술관 관람 전후로 우에노역 바로 앞에서 정갈한 스시 런치를 즐기기 좋습니다.",
      tip: "매일 11:00~23:00 영업 · 런치 약 4,000엔",
      mapsUrl: maps("日本橋 すし処 二ノ宮 上野店"),
    },
  ],
};

export const ahnDays: Day[] = [
  {
    dayNumber: 1,
    weekday: "금",
    date: "2월 12일",
    dow: "FRI",
    region: "김포 · 하네다 · 우에노 · 시부야",
    transport: "✈️ 07:00 김포공항 대한항공 카운터 앞 미팅 · 09:00 출발",
    summary: ["하네다 공항", "도쿄도 미술관 오르세전", "임윤찬 베토벤 협주곡 2번"],
    breakfast: "불포함",
    lunch: "자유식",
    dinner: "오토오토 와규 스테이크",
    ...TOKYO_HOTEL,
    spots: [
      {
        kind: "airport",
        time: "07:00",
        name: "김포공항 대한항공 카운터 앞 미팅",
        description: "📍 김포공항 국제선 대한항공 카운터 앞에서 만나 09:00 대한항공 KE2101편으로 출발합니다.\n\n🚆 인천 → 나리타 항공편을 타시는 분은 김포가 아니라 우에노역에서 만납니다.",
        address: "김포국제공항 국제선 여객터미널",
        mapsUrl: maps("김포국제공항 국제선"),
      },
      {
        kind: "airport",
        time: "11:05",
        name: "하네다 공항 도착",
        description: "입국 수속 후 전용버스로 우에노로 이동합니다.\n\n🚆 인천 → 나리타 항공편을 타시는 분\n나리타 공항에서 공항철도 스카이라이너를 타고 우에노역으로 오시면 우에노역에서 만납니다. 늦게 도착해 오르세전을 보지 못하면 티켓을 따로 드리며, 3일차에 관람할 수 있습니다.",
        address: "東京国際空港 (羽田空港)",
        mapsUrl: maps("羽田空港 第3ターミナル"),
      },
      { kind: "meal", time: "13:00", name: "점심식사 · 자유식", restaurants: uenoLunch },
      shared("도쿄도 미술관", "14:30"),
      { ...shared("점심식사 · 오토오토 우에노 뱀부가든 (와규 스테이크)", "17:00"), name: "저녁식사 · 오토오토 우에노 뱀부가든 (와규 스테이크)" },
      shared("NHK홀", "19:00"),
      { kind: "move", time: "21:00", name: "호텔로 이동 · 체크인", description: "도쿄 프린스 호텔" },
    ],
  },
  {
    dayNumber: 2,
    weekday: "토",
    date: "2월 13일",
    dow: "SAT",
    region: "하코네 · 롯폰기",
    transport: "🚌 전용차량 이동",
    summary: ["폴라 미술관 모네 · 세잔전", "하코네 오픈에어 뮤지엄"],
    breakfast: "호텔식",
    lunch: "하코네 오픈에어 뮤지엄",
    dinner: "폴 보퀴즈 프렌치 코스",
    ...TOKYO_HOTEL,
    spots: [
      TOKYO_BREAKFAST,
      { kind: "move", time: "08:00", name: "호텔 출발" },
      shared("폴라 미술관", "10:00"),
      { kind: "move", time: "12:00", name: "하코네 오픈에어 뮤지엄으로 이동" },
      { kind: "meal", time: "12:30", name: "점심식사 · 하코네 오픈에어 뮤지엄" },
      shared("하코네 오픈에어 뮤지엄", "13:30"),
      { kind: "move", time: "15:30", name: "도쿄 시내로 출발" },
      shared("저녁식사 · 국립신미술관 폴 보퀴즈 (프렌치 코스)", "18:00"),
    ],
  },
  {
    dayNumber: 3,
    weekday: "일",
    date: "2월 14일",
    dow: "SUN",
    region: "하치오지 · 우에노 · 귀국",
    transport: "🚌 전용차량 이동 · ✈️ 19:50 하네다 출발",
    summary: ["도쿄 후지 미술관 르누아르전", "국립서양미술관 터너전", "하네다 공항"],
    breakfast: "호텔식",
    lunch: "간코 우에노 와정식",
    dinner: "불포함",
    accommodation: "귀국",
    hotelMapsUrl: "",
    spots: [
      TOKYO_BREAKFAST,
      { kind: "move", time: "09:00", name: "호텔 출발" },
      shared("도쿄 후지 미술관", "10:00"),
      { kind: "move", time: "11:30", name: "우에노로 출발" },
      { ...shared("저녁식사 · 간코 우에노 본점 (와정식)", "13:00"), name: "점심식사 · 간코 우에노 본점 (와정식)" },
      shared("국립서양미술관", "14:00"),
      { kind: "move", time: "16:30", name: "하네다 공항으로 출발", description: "터너전 관람 후 출발 전까지 자유시간" },
      {
        kind: "airport",
        time: "17:00",
        name: "하네다 공항 도착 · 귀국",
        description: "출국 수속 후 19:50 대한항공 KE2104편으로 귀국합니다. (22:25 김포 도착)\n\n🚆 나리타 공항으로 가시는 분은 국립서양미술관에서 우에노역으로 가서 스카이라이너를 타시면 됩니다.\n\n2박 3일의 아트 투어를 마칩니다.",
        address: "東京国際空港 (羽田空港)",
        mapsUrl: maps("羽田空港 第3ターミナル"),
      },
    ],
  },
];
