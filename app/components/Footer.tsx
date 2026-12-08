"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isChinese = pathname === "/zh" || pathname.startsWith("/zh/");
  const homeHref = isChinese ? "/zh" : "/en";
  const servicesHref = isChinese ? "/zh/services" : "/services";
  const coverageHref = isChinese ? "/zh/coverage" : "/coverage";
  const contactHref = isChinese ? "/zh/contact" : "/contact";

  const services = isChinese
    ? [
        { label: "服务器上下架", href: servicesHref },
        { label: "收货、验货与发货", href: servicesHref },
        { label: "GPU服务器部署", href: servicesHref },
        { label: "紧急现场支持", href: servicesHref },
      ]
    : [
        { label: "Rack & Stack", href: "/services/rack-and-stack" },
        { label: "Receiving & Shipping", href: servicesHref },
        { label: "GPU Deployment", href: "/services/gpu-deployment" },
        { label: "Emergency Support", href: servicesHref },
      ];

  const locations = isChinese
    ? ["圣何塞", "圣克拉拉", "硅谷", "湾区"]
    : ["San Jose", "Santa Clara", "Silicon Valley", "Bay Area"];

  return (
    <footer className="border-t border-cyan-400/10 bg-[#030712]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link
              href={homeHref}
              aria-label={isChinese ? "FastLink Remote 首页" : "FastLink Remote home"}
              className="inline-block max-w-full"
            >
              <Image
                src="/brand/fastlink-logo-header.png"
                alt="FastLink Remote"
                width={2172}
                height={724}
                sizes="190px"
                className="h-auto w-[190px] max-w-full"
              />
            </Link>

            <p className="mt-6 max-w-xs leading-8 text-gray-400">
              {isChinese
                ? "FastLink Remote 为中国及全球客户提供美国硅谷数据中心现场支持服务。"
                : "Silicon Valley Remote Hands & Smart Hands Services for global customers."}
            </p>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-500">
              {isChinese
                ? "服务器上下架 · 现场工程师支持 · GPU服务器部署 · 收货发货 · 紧急现场支持"
                : "Rack & Stack · Smart Hands · GPU Deployment · Logistics · Emergency Support"}
            </p>
          </div>

          <nav aria-label={isChinese ? "页脚服务导航" : "Footer services"}>
            <h4 className="mb-4 font-bold text-white">
              <Link href={servicesHref} className="hover:text-cyan-400">
                {isChinese ? "服务" : "Services"}
              </Link>
            </h4>
            <ul className="space-y-2 text-gray-400">
              {services.map((service) => (
                <li key={service.label}>
                  <Link href={service.href} className="hover:text-cyan-400">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={isChinese ? "页脚覆盖范围导航" : "Footer coverage"}>
            <h4 className="mb-4 font-bold text-white">
              <Link href={coverageHref} className="hover:text-cyan-400">
                {isChinese ? "覆盖范围" : "Coverage"}
              </Link>
            </h4>
            <ul className="space-y-3 text-gray-400">
              {locations.map((location) => (
                <li key={location}>
                  <Link href={coverageHref} className="hover:text-cyan-400">
                    {location}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="mb-4 font-bold text-white">
              <Link href={contactHref} className="hover:text-cyan-400">
                {isChinese ? "联系我们" : "Contact"}
              </Link>
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>{isChinese ? "邮箱：" : "Email:"}</li>
              <li className="break-words">ethanxu8825@gmail.com</li>
              <li className="pt-3">WhatsApp:</li>
              <li>{isChinese ? "即将上线" : "Coming Soon"}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-cyan-400/10 pt-8 text-sm text-gray-500 md:flex-row">
          <div>
            {isChinese
              ? "© 2026 FastLink Remote. 版权所有。"
              : "© 2026 FastLink Remote. All Rights Reserved."}
          </div>
          <div className="mt-4 md:mt-0">
            {isChinese ? "专业 · 高效 · 可靠" : "Professional · Efficient · Reliable"}
          </div>
        </div>
      </div>
    </footer>
  );
}
