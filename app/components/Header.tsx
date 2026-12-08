"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { RackTopNav } from "./RackTopNav";

export default function Header() {
  const pathname = usePathname();
  const isChinese = pathname.startsWith("/zh");
  const englishPath = isChinese ? pathname.replace(/^\/zh(?=\/|$)/, "") || "/en" : "/en";
  const chinesePath = pathname === "/en" || pathname === "/"
    ? "/zh"
    : pathname.startsWith("/services/")
      ? "/zh/services"
      : pathname.startsWith("/blog/")
        ? "/zh/blog"
      : pathname === "/contact-success"
        ? "/zh/contact"
        : `/zh${pathname}`;
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__home" href={isChinese ? "/zh" : "/en"} aria-label={isChinese ? "FastLink Remote 首页" : "FastLink Remote home"}>
          <Image
            src="/brand/fastlink-logo-header.png"
            alt="FastLink Remote"
            width={2172}
            height={724}
            sizes="(max-width: 460px) 164px, (max-width: 760px) 192px, 220px"
            className="site-header__logo"
            loading="eager"
          />
        </Link>

        <div className="site-header__nav">
          <RackTopNav locale={isChinese ? "zh" : "en"} />
        </div>

        <div className="site-header__actions">
          <Link className="site-header__language" href={isChinese ? englishPath : chinesePath} lang={isChinese ? "en" : "zh-CN"}>
            {isChinese ? "EN" : "中文"}
          </Link>
          <Link
            className="site-header__ticket"
            href={isChinese ? "/zh/contact" : "/contact"}
          >
            {isChinese ? "获取报价" : "Get a Quote"} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
