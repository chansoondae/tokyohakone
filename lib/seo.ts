import type { Metadata } from "next";

export const siteName = "도쿄 하코네 아트 투어";

// Child pages that set openGraph/twitter replace the parent's object entirely,
// so every page builds its tags through this helper to keep the shared image.
export function pageMetadata({ title, description, path, image }: {
  title: string;
  description: string;
  path: string;
  image: { url: string; alt: string }; // 1200×630
}): Metadata {
  const ogImage = { ...image, width: 1200, height: 630 };
  const shareTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName,
      title: shareTitle,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [ogImage],
    },
  };
}
