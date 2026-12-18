import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 예전에 공유된 일차별 · 정보 페이지 주소를 한 페이지 일정표의 해당 위치로 보냅니다.
  redirects: () => [
    ...[1, 2, 3, 4].map((n) => ({ source: `/day/${n}`, destination: `/#day-${n}`, permanent: false })),
    { source: "/info", destination: "/#info", permanent: false },
  ],
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
