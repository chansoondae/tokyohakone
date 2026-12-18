import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import { pageMetadata, siteName } from "@/lib/seo";
import { tours } from "@/lib/tours";
import { TopBar } from "@/components/layout/TopBar";
import { FontSizeProvider } from "@/components/FontSizeProvider";

const notoSans = Noto_Sans_KR({
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans",
  preload: false,
});

const notoSerif = Noto_Serif_KR({
  weight: ["500", "700"],
  variable: "--font-noto-serif",
  preload: false,
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const homeTitle = `이용규 · 채수한 도슨트와 3박 4일 | ${siteName}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({
    title: homeTitle,
    description:
      "오르세 · 터너 · 한스 하케 특별전과 임윤찬 협연, 하코네 폴라 미술관까지. 2027년 2월 12일(금)~15일(월) 3박 4일, 아트프렌즈 ART FRIENDS와 함께하는 미술관 여행 일정표입니다.",
    path: "/",
    image: { url: "/og-3n4d.jpg", alt: "도슨트와 함께하는 도쿄 · 하코네 미술관 여행 — 이용규 · 채수한 도슨트, 2027년 2월 12일~15일 3박 4일" },
  }),
  title: { default: homeTitle, template: `%s | ${siteName}` },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎨</text></svg>",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f4f2ed",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" data-scroll-behavior="smooth" className={`${notoSans.variable} ${notoSerif.variable}`}>
      <body className="min-h-screen flex flex-col">
        <FontSizeProvider>
          <div className="max-w-lg mx-auto w-full relative">
            <TopBar tours={tours.map(({ path, nights, leaderShort }) => ({ path, nights, leaderShort }))} />
            <main className="flex-1 pb-20 pt-[56px]">
              {children}
            </main>
          </div>
        </FontSizeProvider>
      </body>
    </html>
  );
}
