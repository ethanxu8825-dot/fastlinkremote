import type { ReactNode } from "react";
import { pageMetadata } from "@/app/seo";

export const metadata = pageMetadata({
  title: "获取美国机房现场支持报价 | FastLink Remote",
  description: "联系 FastLink Remote，获取美国硅谷数据中心 Remote Hands、服务器上下架、GPU 部署及现场工程师支持报价。",
  path: "/zh/contact", otherPath: "/contact", locale: "zh",
});

export default function ChineseContactLayout({ children }: { children: ReactNode }) {
  return children;
}
