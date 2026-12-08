"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./RackTopNav.module.css";

const items = [
  { key: "home", en: "Home", zh: "首页", enHref: "/en", zhHref: "/zh" },
  { key: "services", en: "Services", zh: "服务", enHref: "/services", zhHref: "/zh/services" },
  { key: "coverage", en: "Coverage", zh: "覆盖范围", enHref: "/coverage", zhHref: "/zh/coverage" },
  { key: "blog", en: "Resource Center", zh: "资源中心", enHref: "/blog", zhHref: "/zh/blog" },
  { key: "faq", en: "FAQ", zh: "常见问题", enHref: "/faq", zhHref: "/zh/faq" },
  { key: "contact", en: "Contact", zh: "联系我们", enHref: "/contact", zhHref: "/zh/contact" },
] as const;

export function getActiveSection(pathname: string) {
  const localPath = pathname.replace(/^\/zh(?=\/|$)/, "") || "/";
  if (localPath === "/" || localPath === "/en") return "home";
  if (localPath === "/contact-success") return "contact";
  for (const item of items.slice(1)) {
    const base = item.enHref;
    if (localPath === base || localPath.startsWith(`${base}/`)) return item.key;
  }
  return null;
}

export function RackTopNav({ locale }: { locale: "en" | "zh" }) {
  const pathname = usePathname();
  const active = getActiveSection(pathname);

  return (
    <nav className={styles.nav} aria-label={locale === "zh" ? "站点导航" : "Site navigation"}>
      <div className={styles.scroller}>
        <div className={styles.items}>
          {items.map((item) => (
            <Link
              key={item.key}
              className={`${styles.link} ${active === item.key ? styles.active : ""}`}
              href={locale === "zh" ? item.zhHref : item.enHref}
              aria-current={active === item.key ? "page" : undefined}
            >
              {item[locale]}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
