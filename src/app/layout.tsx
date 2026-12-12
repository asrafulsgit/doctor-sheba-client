import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/providers/QueryProvider";
import { Toaster } from "@/components/ui/sonner";
import {
  DEFAULT_OG_IMAGE_METADATA,
  getSiteUrl,
} from "@/lib/seo";

const manrope = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Find Doctors & Book Care | DoctorSheba",
    template: "%s | DoctorSheba",
  },
  description:
    "DoctorSheba helps people in Bangladesh find doctors, compare specialties, book appointments, and manage health records through one online healthcare platform.",
  applicationName: "DoctorSheba",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  other: {
    "msapplication-TileColor": "#1d4ed8",
    "msapplication-config": "/browserconfig.xml",
  },
  openGraph: {
    title: "Find Doctors & Book Care | DoctorSheba",
    description:
      "DoctorSheba helps people in Bangladesh find doctors, compare specialties, book appointments, and manage health records through one online healthcare platform.",
    url: "/",
    siteName: "DoctorSheba",
    locale: "en_BD",
    type: "website",
    images: [DEFAULT_OG_IMAGE_METADATA],
  },
  twitter: {
    card: "summary_large_image",
    title: "Find Doctors & Book Care | DoctorSheba",
    description:
      "DoctorSheba helps people in Bangladesh find doctors, compare specialties, book appointments, and manage health records through one online healthcare platform.",
    images: [DEFAULT_OG_IMAGE_METADATA],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1d4ed8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>{children}</QueryProvider>
        <noscript>
          <p className="p-4 text-center">
            DoctorSheba helps you find doctors and explore healthcare services. Enable JavaScript to use search and account features.
          </p>
        </noscript>
        <Toaster richColors closeButton position="top-right" />
      </body>
    </html>
  );
}
