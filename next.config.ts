import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 예전에 공유된 일차별 · 정보 페이지 주소를 한 페이지 일정표의 해당 위치로 보냅니다.
  redirects: () => [
    ...[1, 2, 3, 4].map((n) => ({ source: `/day/${n}`, destination: `/#day-${n}`, permanent: false })),
    { source: "/info", destination: "/#info", permanent: false },
  ],
  images: {
    // 변환한 사진을 31일 보관해 Vercel 이미지 변환 횟수를 줄입니다.
    // 사진을 바꿀 때는 같은 이름으로 덮어쓰지 말고 파일 이름을 새로 지어야 바로 반영됩니다.
    minimumCacheTTL: 2678400,
  },
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
