"use client";

import Image from "next/image";
import Link from "next/link";
import ReactDOM from "react-dom";
import { useLayoutEffect, useRef, useState } from "react";
import styles from "./ServerRackNav.module.css";

type LabelPoint = readonly [number, number];
type RackItem = {
  image: string;
  zh: string;
  en: string;
  zhHref: string;
  enHref: string;
  defaultLabel: LabelPoint;
  activeLabel: LabelPoint;
  enDefaultLabel?: LabelPoint;
  zhActiveLabel?: LabelPoint;
};

const rackItems: RackItem[] = [
  { image: "/images/hero/rack-home.webp", zh: "首页", en: "Home", zhHref: "/zh", enHref: "/en", defaultLabel: [275, 590.5], enDefaultLabel: [269, 590.5], activeLabel: [225, 606.5] },
  { image: "/images/hero/rack-services.webp", zh: "服务", en: "Services", zhHref: "/zh/services", enHref: "/services", defaultLabel: [497, 590.5], activeLabel: [475, 603.5] },
  { image: "/images/hero/rack-coverage.webp", zh: "覆盖范围", en: "Coverage", zhHref: "/zh/coverage", enHref: "/coverage", defaultLabel: [723.5, 590.5], activeLabel: [712.5, 613] },
  { image: "/images/hero/rack-resources.webp", zh: "资源中心", en: "Resource Center", zhHref: "/zh/blog", enHref: "/blog", defaultLabel: [949, 590.5], activeLabel: [954, 607] },
  { image: "/images/hero/rack-faq.webp", zh: "常见问题", en: "FAQ", zhHref: "/zh/faq", enHref: "/faq", defaultLabel: [1182, 590], enDefaultLabel: [1173, 590], activeLabel: [1194, 597.5] },
  { image: "/images/hero/rack-contact.webp", zh: "联系我们", en: "Contact", zhHref: "/zh/contact", enHref: "/contact", defaultLabel: [1406.5, 589.5], activeLabel: [1437.5, 614] },
];

const defaultImage = "/images/hero/rack-default.webp";
const heroImages = [defaultImage, ...rackItems.map((item) => item.image)];
const imageWidth = 1672;
const imageHeight = 941;

type ServerRackNavProps = { locale: "en" | "zh" };

export function ServerRackNav({ locale }: ServerRackNavProps) {
  rackItems.forEach((item) => ReactDOM.preload(item.image, { as: "image" }));
  const [activeImage, setActiveImage] = useState(defaultImage);
  const visualRef = useRef<HTMLDivElement>(null);
  const rackRef = useRef<HTMLElement>(null);
  const localizedItems = rackItems.map((item) => ({
    image: item.image,
    label: item[locale],
    href: item[`${locale}Href`],
  }));

  useLayoutEffect(() => {
    const visual = visualRef.current;
    const rack = rackRef.current;
    if (!visual || !rack) return;

    const positionLabels = () => {
      const imageBounds = visual.getBoundingClientRect();
      const scale = Math.max(imageBounds.width / imageWidth, imageBounds.height / imageHeight);
      const imageLeft = imageBounds.left + (imageBounds.width - imageWidth * scale) / 2;
      const imageTop = imageBounds.top + (imageBounds.height - imageHeight * scale) / 2;
      const slots = rack.querySelectorAll<HTMLAnchorElement>(`.${styles.slot}`);

      slots.forEach((slot, index) => {
        const item = rackItems[index];
        const defaultLabel = locale === "en" ? item.enDefaultLabel ?? item.defaultLabel : item.defaultLabel;
        const activeLabel = locale === "zh" ? item.zhActiveLabel ?? item.activeLabel : item.activeLabel;
        const slotBounds = slot.getBoundingClientRect();
        slot.style.setProperty("--default-label-x", `${imageLeft + defaultLabel[0] * scale - slotBounds.left}px`);
        slot.style.setProperty("--default-label-y", `${imageTop + defaultLabel[1] * scale - slotBounds.top}px`);
        slot.style.setProperty("--active-label-x", `${imageLeft + activeLabel[0] * scale - slotBounds.left}px`);
        slot.style.setProperty("--active-label-y", `${imageTop + activeLabel[1] * scale - slotBounds.top}px`);
      });
    };

    positionLabels();
    const observer = new ResizeObserver(positionLabels);
    observer.observe(visual);
    observer.observe(rack);
    window.addEventListener("resize", positionLabels);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", positionLabels);
    };
  }, [locale]);

  const showItemImage = (image: string, pointerType?: string) => {
    if (window.innerWidth >= 1024 && (!pointerType || pointerType === "mouse")) {
      setActiveImage(image);
    }
  };

  const restoreDefaultImage = () => {
    setActiveImage(defaultImage);
  };

  return (
    <>
      <div ref={visualRef} className={styles.visual} aria-hidden="true">
        {heroImages.map((image) => (
          <Image
            key={image}
            src={image}
            alt=""
            fill
            preload
            unoptimized
            sizes="100vw"
            className={`${styles.image} ${activeImage === image ? styles.imageActive : ""}`}
          />
        ))}
      </div>

      <nav ref={rackRef} className={styles.rack} aria-label={locale === "zh" ? "主要导航" : "Primary navigation"}>
        {localizedItems.map((item) => {
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.slot} ${activeImage === item.image ? styles.slotActive : ""}`}
              aria-label={locale === "zh" ? `打开${item.label}页面` : `Open ${item.label} page`}
              onPointerEnter={(event) => showItemImage(item.image, event.pointerType)}
              onPointerLeave={restoreDefaultImage}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) showItemImage(item.image);
              }}
              onBlur={restoreDefaultImage}
            >
              <span className={styles.slotLabel} aria-hidden="true">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
