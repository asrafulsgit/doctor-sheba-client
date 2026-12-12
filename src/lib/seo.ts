import type { Metadata } from "next";

export const SITE_NAME = "DoctorSheba";
export const DEFAULT_OG_IMAGE = "/og-image.png";
export const DEFAULT_OG_IMAGE_METADATA = {
  url: DEFAULT_OG_IMAGE,
  width: 1200,
  height: 630,
  alt: "DoctorSheba | Find doctors and book care in Bangladesh",
};

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function getSiteUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const url = new URL(configuredUrl || "http://localhost:3000");

  return url.toString().replace(/\/$/, "");
}

type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  image?: string;
};

export function createPageMetadata({
  title,
  description,
  path,
  noindex = false,
  image = DEFAULT_OG_IMAGE,
}: PageSeoOptions): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const socialImage =
    image === DEFAULT_OG_IMAGE
      ? DEFAULT_OG_IMAGE_METADATA
      : {
          url: image,
          alt: "DoctorSheba | Find doctors and book care in Bangladesh",
        };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    robots: {
      index: !noindex,
      follow: !noindex,
      googleBot: {
        index: !noindex,
        follow: !noindex,
        "max-image-preview": "large",
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_BD",
      type: "website",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [socialImage],
    },
  };
}
