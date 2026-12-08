import type { ReactNode } from "react";
import { pageMetadata } from "@/app/seo";

export const metadata = pageMetadata({
  title: "Request a Quote for Data Center Support | FastLink Remote",
  description: "Contact FastLink Remote for a quote on Silicon Valley Remote Hands, Smart Hands, rack and stack, GPU deployment or other on-site data center support.",
  path: "/contact", otherPath: "/zh/contact", locale: "en",
});

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
