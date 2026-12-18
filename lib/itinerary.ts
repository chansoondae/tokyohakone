export type SpotKind = "airport" | "museum" | "concert" | "free" | "meal" | "move";

export interface Spot {
  kind: SpotKind;
  time: string;
  name: string;
  exhibition?: string;
  description?: string;
  options?: string[];
  address?: string;
  imagePath?: string;
  gallery?: { src: string; alt: string }[]; // 식사 사진 여러 장 (2열로 표시)
  figures?: { src: string; alt: string; width: number; height: number; caption: string }[]; // 설명이 붙는 안내 사진
  mapsUrl?: string;
  docent?: DocentId; // 특정 도슨트팀만 가는 일정
  audioGuideUrl?: string; // 오디오 도슨트 (artdocent.co.kr)
  highlights?: Highlight[]; // 주요 작품 소개
  restaurants?: { title: string; items: Restaurant[] }; // 자유식 추천 식당
}

export interface Highlight {
  no: string; // 아트도슨트 작품 번호
  title: string;
  artist?: string;
  year: string;
  note: string;
}

export interface Restaurant {
  name: string;
  location: string;
  description: string;
  tip?: string;
  mapsUrl: string;
}

export interface Day {
  dayNumber: number;
  weekday: string; // "금"
  date: string; // "2월 12일"
  dow: string; // "FRI"
  region: string;
  transport: string;
  summary: string[];
  breakfast: string;
  lunch: string;
  dinner: string;
  accommodation: string;
  hotelMapsUrl: string;
  hotelImagePath?: string;
  spots: Spot[];
}

export const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export type DocentId = "lee" | "chae";

export const docents: Record<DocentId, { team: string; profileImage: string; profileAlt: string }> = {
  lee: {
    team: "이용규 도슨트팀",
    profileImage: "/images/docent-lee-yonggyu.jpg",
    profileAlt:
      "이용규 도슨트 — (현) 트래블레이블 대표, (현) 예술의전당 한가람미술관 등 전시 해설 도슨트, 2005~2016 루브르 박물관·오르세미술관 도슨트, 〈90일밤의 미술관〉 대표 저자",
  },
  chae: {
    team: "채수한 도슨트팀",
    profileImage: "/images/docent-chae-suhan.jpg",
    profileAlt:
      "채수한 도슨트 — 홍익대학교 예술 경영 석사, (현) 예술의전당 한가람미술관 등 전시 해설 도슨트, (현) 상하이·나오시마·아부다비 루브르 전시 해설, (전) 2016~2020 이탈리아 가이드 및 관광청 홍보대사",
  },
};

export const TOKYO_HOTEL = {
  accommodation: "도쿄 프린스 호텔",
  hotelMapsUrl: "https://maps.app.goo.gl/KdD3rx6A43W6yPV46",
  hotelImagePath: "/images/tokyo-prince-hotel.jpg",
};

// 2·3일차 아침 (시간이 정해지면 time에 적기)
export const TOKYO_BREAKFAST: Spot = {
  kind: "meal",
  time: "",
  name: "조식 · 도쿄타워 뷰를 보며 즐기는 도쿄 프린스 호텔 아침",
  imagePath: "/images/tokyo-prince-breakfast.jpg",
};

const turnerHighlights: Highlight[] = [
  {
    no: "02",
    title: "월광, 밀뱅크에서 그린 습작",
    artist: "터너",
    year: "1797",
    note: "20대 초반의 터너가 그린 템스강의 달밤입니다. 평생 이어질 빛에 대한 관심을 일찍부터 보여 줍니다.",
  },
  {
    no: "26",
    title: "그리종주의 눈사태",
    artist: "터너",
    year: "1810",
    note: "거대한 바위와 눈이 오두막을 덮치는 순간입니다. 자연 앞에서 느끼는 두려움, 곧 ‘숭고’를 보여 주는 대표작입니다.",
  },
  {
    no: "31",
    title: "녹는 빙하 시리즈 1999/2019",
    artist: "올라퍼 엘리아슨",
    year: "2019",
    note: "같은 빙하를 20년 간격으로 찍어 나란히 놓은 사진 30쌍입니다. 터너의 알프스 그림과 비교해 보세요.",
  },
  {
    no: "41",
    title: "바쿠스와 아리아드네",
    artist: "터너",
    year: "1840",
    note: "신화 속 두 연인의 만남을 눈부신 빛 속에 풀어낸 작품입니다.",
  },
  {
    no: "46",
    title: "베네치아 ― 낮",
    artist: "터너",
    year: "1845",
    note: "한낮의 빛에 건물과 물의 경계가 녹아드는, 말년의 베네치아 풍경입니다.",
  },
  {
    no: "61",
    title: "폭풍우 치는 바다에서 불타는 난파선",
    artist: "터너",
    year: "1835–40년경",
    note: "어두운 폭풍 속에서 타오르는 불빛이 바다의 공포를 더합니다.",
  },
  {
    no: "72",
    title: "포경선 에레부스호 만세! 고래 또 한 마리 잡았다!",
    artist: "터너",
    year: "1846",
    note: "고래잡이를 그린 말년작입니다. 배와 사람이 뿌연 빛과 안개 속에 어렴풋이 떠오릅니다.",
  },
  {
    no: "79",
    title: "부표가 있는 바다 풍경",
    artist: "터너",
    year: "1840년경",
    note: "바다와 하늘의 경계가 거의 사라진 화면입니다.",
  },
  {
    no: "107",
    title: "돌고래가 있는 거친 바다",
    artist: "터너",
    year: "1835–40년경",
    note: "형태보다 색과 움직임이 앞서는 작품으로, 추상화에 한 걸음 다가선 터너를 볼 수 있습니다.",
  },
  {
    no: "110",
    title: "무제",
    artist: "마크 로스코",
    year: "1969",
    note: "마지막 방에서 터너와 마주합니다. 색과 빛만 남은 터너의 바다가 20세기 추상회화와 어떻게 이어지는지 비교해 보세요.",
  },
];

const orsayHighlights: Highlight[] = [
  {
    no: "07",
    title: "르 펠티에 거리 오페라 극장의 무용 연습실",
    artist: "에드가 드가",
    year: "1872",
    note: "화려한 무대 대신 연습실의 긴장과 쉬는 순간을 담은, 드가의 초기 발레 그림입니다.",
  },
  {
    no: "17",
    title: "봄",
    artist: "장프랑수아 밀레",
    year: "1868–73",
    note: "소나기가 지나간 과수원 위로 무지개가 떴습니다. 밀레가 말년에 그린 사계 연작의 하나입니다.",
  },
  {
    no: "34",
    title: "이삭 줍는 여인들",
    artist: "장프랑수아 밀레",
    year: "1857",
    note: "추수가 끝난 들판에서 허리 굽혀 이삭을 줍는 세 여인. 가난한 노동을 당당하고 품위 있게 그린 밀레의 대표작입니다.",
  },
  {
    no: "38",
    title: "낮잠",
    artist: "빈센트 반 고흐",
    year: "1889–90",
    note: "생레미 요양원에서 밀레의 그림을 자신의 색으로 다시 그린 작품입니다. 〈이삭 줍는 여인들〉과 함께 보면 더 재미있습니다.",
  },
  {
    no: "42",
    title: "마루 깎는 사람들",
    artist: "귀스타브 카유보트",
    year: "1875",
    note: "도시 노동자의 몸과 바닥에 비치는 빛을 사실적으로 그렸습니다. 살롱전에서 떨어진 뒤 인상파 전시에 나왔습니다.",
  },
  {
    no: "46",
    title: "파리 몽토르게유 거리, 1878년 6월 30일의 축제",
    artist: "클로드 모네",
    year: "1878",
    note: "창가에서 내려다본 거리를 삼색기가 가득 메웁니다. 빠른 붓질로 축제의 함성까지 전합니다.",
  },
  {
    no: "59",
    title: "피아노 앞의 소녀들",
    artist: "피에르오귀스트 르누아르",
    year: "1892",
    note: "부드러운 색으로 그린 다정한 실내 풍경입니다. 프랑스 정부의 의뢰로 그린 작품입니다.",
  },
  {
    no: "60",
    title: "서커스 (밑그림)",
    artist: "조르주 쇠라",
    year: "1891",
    note: "쇠라가 마지막으로 매달린 대작 〈서커스〉의 밑그림입니다.",
  },
  {
    no: "96",
    title: "크리스털 꽃병의 꽃",
    artist: "에두아르 마네",
    year: "1882년경",
    note: "병으로 큰 그림을 그리기 어려웠던 말년의 마네가 남긴 작고 맑은 꽃 그림입니다.",
  },
  {
    no: "107",
    title: "론강의 별이 빛나는 밤",
    artist: "빈센트 반 고흐",
    year: "1888",
    note: "아를의 밤하늘과 강물에 길게 번지는 가스등 불빛, 그리고 강가를 걷는 연인. 이번 전시의 하이라이트입니다.",
  },
  {
    no: "110",
    title: "아레아레아 (즐거움)",
    artist: "폴 고갱",
    year: "1892",
    note: "첫 타히티 시절의 작품입니다. 앞쪽의 붉은 개와 강렬한 색면이 꿈같은 분위기를 만듭니다.",
  },
  {
    no: "111",
    title: "목욕하는 여인들",
    artist: "피에르오귀스트 르누아르",
    year: "1918–19",
    note: "손이 불편했던 르누아르가 생애 마지막 무렵까지 붙든 작품으로, 삶의 기쁨을 노래합니다.",
  },
];

export const days: Day[] = [
  {
    dayNumber: 1,
    weekday: "금",
    date: "2월 12일",
    dow: "FRI",
    region: "나리타 · 우에노 · 시부야",
    transport: "🚌 12:45 나리타 공항 T1 중앙출구 C1 미팅 · 전용차량 이동",
    summary: ["나리타 공항", "국립서양미술관 터너전", "임윤찬 베토벤 협주곡 2번"],
    breakfast: "불포함",
    lunch: "불포함",
    dinner: "간코 와정식",
    ...TOKYO_HOTEL,
    spots: [
      {
        kind: "airport",
        time: "12:45",
        name: "나리타 공항 T1 중앙출구 C1 미팅",
        description: "📍 나리타 공항 제1터미널(T1) 1층 도착층, 중앙빌딩의 중앙출구 C1에서 만나 전용버스로 이동합니다. 항공편은 11:30 이전에 도착하는 편으로 준비해 주세요.\n\n🛬 T1 도착\n· 북쪽윙: 대한항공 등 스카이팀\n· 남쪽윙: 스타얼라이언스 항공사\n도착로비로 나온 뒤 같은 1층에서 가운데 중앙빌딩 쪽으로 걸어오시면 C1입니다. 아시아나항공은 2026년 12월 대한항공으로 통합되었으니, 항공권에 적힌 편명과 터미널을 확인해 주세요.\n\n🚌 T2 · T3 도착\n1층에서 무료 터미널 셔틀버스를 타고 T1으로 오세요. C1 바로 앞 6번 정류장에 도착합니다.\n· T2: 8번 또는 18번 정류장 (약 10분)\n· T3: 3번 정류장 (T2를 거쳐 T1 도착)\n\n🍱 점심은 기내식이나 공항에서 가볍게 미리 드시고 오세요.\n\n🎧 도슨트 해설용 개인 수신기를 나눠 드립니다.",
        address: "成田国際空港 第1ターミナル 1F 中央ビル C1",
        figures: [
          { src: "/images/narita-t1-c1-map.jpg", alt: "나리타 공항 제1터미널 1층 안내도, 북쪽윙과 남쪽윙 사이 중앙출구 C1", width: 700, height: 384, caption: "T1 1층 안내도 · 가운데 중앙빌딩의 중앙출구 C1" },
        ],
        mapsUrl: maps("成田国際空港 第1ターミナル"),
      },
      {
        kind: "museum",
        time: "14:00",
        name: "국립서양미술관",
        exhibition: "테이트 미술관 터너전 ― 숭고의 회화, 현대미술과의 대화",
        description: "영국 풍경화의 거장 J.M.W. 터너의 작품을 런던 테이트 미술관 소장품으로 소개합니다. 유화와 수채화 등 80점 이상이 출품됩니다.\n\n자연의 압도적인 힘을 그린 '숭고'의 풍경화에서 시작해 알프스, 베네치아, 폭풍우 치는 바다를 지나, 형태가 빛 속으로 풀려 가는 말년작까지 이어집니다. 엘리아슨, 로스코, 바넷 뉴먼 등 현대미술 작품도 나란히 걸려 터너와 대화하듯 볼 수 있습니다.\n\n📷 촬영할 수 없는 구역이 있으니 전시장 표시를 확인해 주세요.\n\n전시 기간 2026.10.24 ~ 2027.2.21",
        audioGuideUrl: "https://artdocent.co.kr/turner-2026",
        highlights: turnerHighlights,
        address: "7-7 Uenokoen, Taito City, Tokyo 110-0007",
        imagePath: "/images/nmwa-turner.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=7-7+Uenokoen,+Taito+City,+Tokyo+110-0007",
      },
      {
        kind: "meal",
        time: "17:00",
        name: "저녁식사 · 간코 우에노 본점 (와정식)",
        address: "東京都台東区上野4-9-6 永藤ビル 6F",
        imagePath: "/images/ganko-ueno.jpg",
        mapsUrl: "https://maps.app.goo.gl/kMvXbxrbWpmRa46P8",
      },
      {
        kind: "concert",
        time: "19:00",
        name: "NHK홀",
        exhibition: "임윤찬 협연 ― 베토벤 피아노 협주곡 제2번",
        description: "🎹 피아니스트 임윤찬이 NHK교향악단과 베토벤 피아노 협주곡 제2번을 협연합니다.\n\nNHK교향악단 제2083회 정기공연으로, 베토벤 서거 200주년을 맞아 열리는 피아노 협주곡 전곡 연주 시리즈의 두 번째 무대입니다. 좌석은 2층 B석입니다.\n\n지휘 오타카 다다아키 · 피아노 임윤찬\n\n🎼 프로그램\n· 슈만 ― 오페라 〈게노페파〉 서곡\n· ⭐️ 베토벤 ― 피아노 협주곡 제2번 B♭장조 Op.19 (협연 임윤찬)\n· 오타카 히사타다 ― 교향시 〈아시야 오토메〉 Op.9\n· 파누프니크 ― 교향곡 제2번 〈비가〉\n\n18:00 개장 · 19:00 시작 · 약 2시간 (휴식 20분 포함)",
        address: "東京都渋谷区神南2-2-1",
        imagePath: "/images/nhk-imyunchan.jpg",
        mapsUrl: maps("NHKホール"),
      },
      { kind: "move", time: "21:00", name: "호텔로 이동 · 체크인", description: "도쿄 프린스 호텔" },
    ],
  },
  {
    dayNumber: 2,
    weekday: "토",
    date: "2월 13일",
    dow: "SAT",
    region: "우에노 · 기요스미시라카와 · 롯폰기",
    transport: "🚌 전용차량 이동",
    summary: ["도쿄도 미술관 오르세전", "도쿄도 현대미술관 한스 하케전", "아자부다이힐스"],
    breakfast: "호텔식",
    lunch: "오토오토 와규 스테이크",
    dinner: "폴 보퀴즈 프렌치 코스",
    ...TOKYO_HOTEL,
    spots: [
      TOKYO_BREAKFAST,
      { kind: "move", time: "08:00", name: "호텔 출발" },
      {
        kind: "museum",
        time: "10:00",
        name: "도쿄도 미술관",
        exhibition: "오르세 미술관 소장 ― 지금을 사는 기쁨",
        description: "도쿄도 미술관 개관 100주년과 오르세 미술관 개관 40주년을 함께 기념하는 전시입니다. '인상파의 전당' 오르세 미술관에서 온 회화·조각·공예·사진 112점이 '지금을 사는 기쁨'을 주제로 모였습니다.\n\n춤으로 문을 열어 자연, 노동과 휴식, 파리의 일상, 밤의 오락, 가족의 행복을 지나 고흐 〈론강의 별이 빛나는 밤〉이 있는 에필로그로 마무리됩니다.\n\n📷 전시실 안은 촬영할 수 없습니다.\n\n전시 기간 2026.11.14 ~ 2027.3.28",
        audioGuideUrl: "https://artdocent.co.kr/orsay-2026",
        highlights: orsayHighlights,
        address: "8-36 Uenokoen, Taito City, Tokyo 110-0007",
        imagePath: "/images/tobikan-orsay.jpg",
        mapsUrl: "https://maps.app.goo.gl/eGVQ4mZYER1mi7E6A",
      },
      {
        kind: "meal",
        time: "13:00",
        name: "점심식사 · 오토오토 우에노 뱀부가든 (와규 스테이크)",
        address: "東京都台東区上野公園1-52 バンブーガーデン 2F",
        imagePath: "/images/otooto-ueno-bamboo.jpg",
        mapsUrl: "https://maps.app.goo.gl/US4cy2uTYXiZXMqU7",
      },
      {
        kind: "museum",
        time: "14:00",
        name: "도쿄도 현대미술관",
        exhibition: "한스 하케 ― 인포메이션 플로",
        description: "현대미술의 중요한 작가 한스 하케의 아시아 첫 대규모 회고전입니다. 자연현상을 다룬 초기작부터 정치·경제 권력과 미술 제도를 묻는 작품까지, 60년이 넘는 활동을 돌아봅니다.\n\n전시 기간 2027.2.6 ~ 5.16",
        address: "東京都江東区三好4-1-1",
        imagePath: "/images/mot-haacke.jpg",
        mapsUrl: maps("東京都現代美術館"),
      },
      {
        kind: "free",
        time: "16:00",
        name: "아자부다이힐스 자유시간",
        description: "영국 디자이너 토머스 헤더윅의 스튜디오가 설계한 물결 모양 건물과 정원 사이를 자유롭게 둘러보세요.\n\n사진: Kenji Masunaga",
        address: "1 Chome-3-1 Azabudai, Minato City, Tokyo 106-0041",
        imagePath: "/images/azabudai-hills-garden.jpg",
        mapsUrl: maps("麻布台ヒルズ"),
      },
      {
        kind: "meal",
        time: "18:00",
        name: "저녁식사 · 국립신미술관 폴 보퀴즈 (프렌치 코스)",
        address: "東京都港区六本木7-22-2 国立新美術館 3F",
        gallery: [
          { src: "/images/paul-bocuse-interior.jpg", alt: "국립신미술관 3층 폴 보퀴즈 레스토랑" },
          { src: "/images/paul-bocuse-starter.jpg", alt: "폴 보퀴즈 전채 요리" },
          { src: "/images/paul-bocuse-fish.jpg", alt: "폴 보퀴즈 생선 요리" },
          { src: "/images/paul-bocuse-meat.jpg", alt: "폴 보퀴즈 고기 요리" },
        ],
        mapsUrl: maps("ブラッスリー ポール・ボキューズ ミュゼ"),
      },
    ],
  },
  {
    dayNumber: 3,
    weekday: "일",
    date: "2월 14일",
    dow: "SUN",
    region: "하치오지 · 하코네",
    transport: "🚌 전용차량 이동",
    summary: ["도쿄 후지 미술관 르누아르전", "폴라 미술관 모네 · 세잔전", "하코네 온천 호텔"],
    breakfast: "호텔식",
    lunch: "포함",
    dinner: "호텔식",
    accommodation: "하코네 온천 호텔 (추후 안내)",
    hotelMapsUrl: "",
    spots: [
      TOKYO_BREAKFAST,
      { kind: "move", time: "09:00", name: "호텔 출발" },
      {
        kind: "museum",
        time: "10:00",
        name: "도쿄 후지 미술관",
        exhibition: "우리들의 르누아르 · 서양미술 500년",
        description: "〈우리들의 르누아르〉는 일본 각지의 미술관이 소장한 르누아르 작품을 한자리에 모은 전시입니다. 르누아르에게 영향을 받은 일본 화가들과 동시대 인상파 화가들의 작품도 함께 소개하며, 르누아르가 일본에서 사랑받게 된 과정을 따라갑니다.\n\n🖼 상설전 〈서양미술 500년〉에서는 르네상스부터 20세기까지의 서양회화를 관람합니다.\n\n전시 기간 2027.1.26 ~ 3.28",
        address: "東京都八王子市谷野町492-1",
        imagePath: "/images/fujibi-renoir.jpg",
        mapsUrl: maps("東京富士美術館"),
      },
      { kind: "meal", time: "13:00", name: "점심식사" },
      {
        kind: "museum",
        time: "15:00",
        name: "폴라 미술관",
        exhibition: "새로운 눈 ― 모네와 21세기 아트 · 세잔 레전드",
        description: "하코네 센고쿠하라의 숲속에 자리한 미술관입니다. 모네 서거 100주년과 개관 25주년을 기념해, 소장한 모네 유화 19점을 모두 공개하고 국내외 현대작가 18팀의 작품과 나란히 보여줍니다. 같은 기간 열리는 〈세잔 레전드〉도 함께 관람합니다.\n\n전시 기간 2026.6.17 ~ 2027.4.7",
        address: "神奈川県足柄下郡箱根町仙石原小塚山1285",
        imagePath: "/images/pola-monet.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=ポーラ美術館",
      },
      { kind: "move", time: "17:00", name: "하코네 온천 호텔로 이동" },
      { kind: "meal", time: "18:00", name: "호텔 도착 · 저녁식사" },
    ],
  },
  {
    dayNumber: 4,
    weekday: "월",
    date: "2월 15일",
    dow: "MON",
    region: "하코네 · 귀국",
    transport: "🚌 전용차량 이동 · 16:00 나리타 공항 T2 도착",
    summary: ["하코네 오픈에어 뮤지엄", "나리타 공항"],
    breakfast: "호텔식",
    lunch: "포함",
    dinner: "불포함",
    accommodation: "귀국",
    hotelMapsUrl: "",
    spots: [
      { kind: "move", time: "09:30", name: "호텔 출발" },
      {
        kind: "museum",
        time: "10:00",
        name: "하코네 오픈에어 뮤지엄",
        exhibition: "조각의 숲",
        description: "하코네의 산을 배경으로 넓은 야외 정원에서 조각 작품을 감상하는 미술관입니다. 피카소 작품을 모은 전시관도 있습니다.\n\n대부분 야외를 걸으며 관람하니 편한 신발과 따뜻한 옷을 준비하세요.",
        address: "神奈川県足柄下郡箱根町二ノ平1121",
        imagePath: "/images/hakone-open-air.jpg",
        mapsUrl: maps("箱根彫刻の森美術館"),
      },
      { kind: "meal", time: "12:30", name: "점심식사 · 하코네 오픈에어 뮤지엄" },
      { kind: "move", time: "13:30", name: "나리타 공항 T2로 출발" },
      {
        kind: "airport",
        time: "16:00",
        name: "나리타 공항 T2 도착 · 귀국",
        description: "전용버스는 제2터미널(T2)에 도착합니다. 각자 예약한 항공편의 터미널에서 출국 수속을 해 주세요. 항공편은 18:00 이후에 출발하는 편으로 준비해 주세요.\n\n🚌 T1 · T3에서 출발하시는 분\nT2 1층 도착층 밖으로 나가 무료 터미널 셔틀버스를 타세요. 표는 필요 없습니다.\n\n▶ T1으로 갈 때: 8번 또는 18번 정류장\n· 8번은 북쪽 출구 1, 18번은 국내선 출구 근처\n· 5~7분 간격, 약 10분 소요\n\n▶ T3으로 갈 때: 1번 정류장\n· 북쪽 출구 3으로 나와 맨 끝\n· 5~6분 간격, 약 6분 소요 (연결 통로로 걸어갈 수도 있습니다)\n\n도로 사정에 따라 늦어질 수 있으니 여유 있게 이동해 주세요.\n\n3박 4일의 아트 투어를 마칩니다.",
        address: "成田国際空港 第2ターミナル, Chiba",
        figures: [
          { src: "/images/narita-shuttle-bus.jpg", alt: "나리타 공항 무료 터미널 셔틀버스", width: 1280, height: 960, caption: "무료 터미널 셔틀버스 (차량 모습은 다를 수 있습니다) · 사진: Comyu, CC BY-SA 4.0, Wikimedia Commons" },
          { src: "/images/narita-t2-stop-8.jpg", alt: "T2 1층 8번 정류장 위치", width: 1100, height: 900, caption: "T1행 · 8번 정류장 (북쪽 출구 1 근처) · 출처: 나리타국제공항" },
          { src: "/images/narita-t2-stop-18.jpg", alt: "T2 1층 18번 정류장 위치", width: 1200, height: 900, caption: "T1행 · 18번 정류장 (국내선 출구 근처) · 출처: 나리타국제공항" },
          { src: "/images/narita-t2-stop-1.jpg", alt: "T2 1층 1번 정류장 위치", width: 1200, height: 900, caption: "T3행 · 1번 정류장 (북쪽 출구 3에서 맨 끝) · 출처: 나리타국제공항" },
        ],
        mapsUrl: maps("成田国際空港 第2ターミナル"),
      },
    ],
  },
];
