import type { MetadataRoute } from "next";
import { siteUrl } from "./seo";

const localized = [
  ["/en", "/zh"],
  ["/services", "/zh/services"],
  ["/coverage", "/zh/coverage"],
  ["/blog", "/zh/blog"],
  ["/faq", "/zh/faq"],
  ["/contact", "/zh/contact"],
] as const;

const englishOnly = [
  "/services/rack-and-stack",
  "/services/gpu-deployment",
  "/blog/HTFRMT",
  "/blog/remote-hands-vs-smart-hands",
  "/blog/gpu-deployment-best-practices",
  "/blog/receiving-shipping-checklist",
  "/blog/choosing-remote-hands-provider",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paired = localized.flatMap(([en, zh]) => [
    { url: `${siteUrl}${en}`, alternates: { languages: { en: `${siteUrl}${en}`, "zh-CN": `${siteUrl}${zh}` } } },
    { url: `${siteUrl}${zh}`, alternates: { languages: { en: `${siteUrl}${en}`, "zh-CN": `${siteUrl}${zh}` } } },
  ]);
  return [...paired, ...englishOnly.map((path) => ({ url: `${siteUrl}${path}` }))];
}
