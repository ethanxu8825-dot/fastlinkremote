import type { Metadata } from "next";
import { ServerRackNav } from "../components/ServerRackNav";
import styles from "../home.module.css";
import { StructuredData, websiteSchema } from "../seo";

export const metadata: Metadata = {
  title: "美国硅谷机房远程运维与现场支持 | FastLink Remote",
  description: "FastLink Remote 立足美国加州圣何塞，为全球团队提供硅谷数据中心 Remote Hands、服务器上下架及 GPU 部署等专业现场支持。",
  keywords: ["美国机房远程运维", "美国数据中心运维", "圣何塞机房运维", "硅谷数据中心", "美国服务器上下架", "美国 GPU 服务器部署", "Remote Hands", "Smart Hands"],
  alternates: { canonical: "/zh", languages: { en: "/en", "zh-CN": "/zh", "x-default": "/" } },
  openGraph: {
    title: "美国硅谷机房远程运维与现场支持 | FastLink Remote",
    description: "美国硅谷数据中心现场支持、服务器上下架与 GPU 部署服务。",
    url: "/zh", siteName: "FastLink Remote", locale: "zh_CN", type: "website",
    images: ["/images/hero/rack-default.webp"],
  },
  twitter: { card: "summary_large_image" },
};

export default function ChineseHome() {
  return (
    <main className={`home-console ${styles.root}`}>
      <StructuredData data={websiteSchema} />
      <section className={styles.content} aria-labelledby="home-title">
        <div className={`${styles.heroCopy} ${styles.heroCopyChinese}`}>
          <h1 id="home-title" className={`${styles.heroTitle} ${styles.heroTitleChinese}`}>
            远程助手 精益求精
          </h1>
          <p className={styles.description}>
            立足美国加州硅谷圣何塞，为全球团队提供专业、可靠、高效的现场远程支持。
          </p>
          <div className={styles.heroActions} aria-label="主要服务入口">
            <a className={styles.heroActionPrimary} href="/zh/contact">获取报价 <span aria-hidden="true">→</span></a>
            <a className={styles.heroActionSecondary} href="/zh/services">查看服务 <span aria-hidden="true">→</span></a>
          </div>
        </div>

        <ServerRackNav locale="zh" />
      </section>
    </main>
  );
}
