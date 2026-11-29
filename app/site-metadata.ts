import type { Metadata } from "next";

export const siteName = "ANZU Portfolio";
export const siteUrl = "https://portfolio-site-psi-lac.vercel.app";

const portfolioImage = {
  url: "/images/portforio.jpg",
  width: 1600,
  height: 915,
  alt: "ANZU Portfolioのトップページ",
};

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = portfolioImage,
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      locale: "ja_JP",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
