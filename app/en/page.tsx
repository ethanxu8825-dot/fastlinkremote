import type { Metadata } from "next";
import { ServerRackNav } from "../components/ServerRackNav";
import styles from "../home.module.css";
import { StructuredData, websiteSchema } from "../seo";

export const metadata: Metadata = {
  title: "Silicon Valley Remote Hands Services | FastLink Remote",
  description:
    "FastLink Remote provides professional Remote Hands and Smart Hands services for data centers across San Jose, Santa Clara and Silicon Valley.",
  alternates: {
    canonical: "/en",
    languages: { en: "/en", "zh-CN": "/zh", "x-default": "/" },
  },
  openGraph: {
    title: "Silicon Valley Remote Hands Services | FastLink Remote",
    description:
      "Professional Remote Hands and Smart Hands services for Silicon Valley data centers.",
    url: "/en",
    siteName: "FastLink Remote",
    locale: "en_US",
    type: "website",
    images: ["/images/hero/rack-default.webp"],
  },
  twitter: { card: "summary_large_image" },
};

export default function EnglishHome() {
  return (
    <main className={`home-console ${styles.root}`}>
      <StructuredData data={websiteSchema} />
      <section className={styles.content} aria-labelledby="home-title">
        <div className={`${styles.heroCopy} ${styles.heroCopyEnglish}`}>
          <p className={styles.eyebrow}>HANDS ON. HIGHER POSSIBILITIES.</p>
          <h1 id="home-title" className={styles.heroTitle}>Silicon Valley Remote Hands</h1>
          <p className={styles.serviceLine}>
            Rack &amp; Stack <span>|</span> GPU Deployment <span>|</span> Ongoing Data Center Support
          </p>
          <p className={styles.description}>
            Fast, reliable, and experienced on-site support for your critical infrastructure in the heart of Silicon Valley.
          </p>
          <div className={styles.heroActions} aria-label="Primary service actions">
            <a className={styles.heroActionPrimary} href="/contact">Get a Quote <span aria-hidden="true">→</span></a>
            <a className={styles.heroActionSecondary} href="/services">View Services <span aria-hidden="true">→</span></a>
          </div>
        </div>

        <ServerRackNav locale="en" />
      </section>
    </main>
  );
}
