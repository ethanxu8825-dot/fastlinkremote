import type { Metadata } from "next";

export const siteUrl = "https://fastlinkremote.com";
export const siteName = "FastLink Remote";
export const socialImage = "/images/hero/rack-default.webp";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  locale: "en" | "zh";
  otherPath?: string;
  keywords?: string[];
};

export function pageMetadata({ title, description, path, locale, otherPath, keywords }: PageSeo): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
      ...(otherPath ? {
        languages: {
          en: locale === "en" ? path : otherPath,
          "zh-CN": locale === "zh" ? path : otherPath,
          "x-default": "/",
        },
      } : {}),
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      type: "website",
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
    robots: { index: true, follow: true },
  };
}

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/brand/fastlink-logo-header.png`,
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  inLanguage: ["zh-CN", "en"],
};
