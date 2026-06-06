import type { Metadata } from "next";
import Script from "next/script";
import { Layout } from "@/components/layout/Layout";
import { siteConfig } from "@/data/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`
  },
  description: siteConfig.subtitle,
  icons: {
    icon: "/favicon.ico"
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: siteUrl,
    siteName: siteConfig.title,
    title: siteConfig.title,
    description: siteConfig.subtitle,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.title} · 无名姬管理的幻想档案库`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.subtitle,
    images: ["/opengraph-image"]
  }
};

const themeBoot = `
(() => {
  const root = document.documentElement;
  root.dataset.theme = localStorage.getItem("archive-theme") || "otaku-night";
  root.dataset.palette = localStorage.getItem("archive-palette") || "neon";
  root.dataset.mode = localStorage.getItem("archive-mode") || "dark";
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-CN"
      data-theme="otaku-night"
      data-palette="neon"
      data-mode="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
