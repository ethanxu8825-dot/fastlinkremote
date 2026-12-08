import Script from "next/script";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { StructuredData, organizationSchema, socialImage } from "./seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fastlinkremote.com"),
  applicationName: "FastLink Remote",
  icons: {
    icon: [{ url: "/brand/fastlink-icon.png", type: "image/png", sizes: "256x256" }],
    shortcut: "/brand/fastlink-icon.png",
    apple: [{ url: "/brand/fastlink-icon.png", type: "image/png", sizes: "256x256" }],
  },

  title: "FastLink Remote | Silicon Valley Remote Hands Services",

  description:
  "Professional Remote Hands and Smart Hands services in Silicon Valley data centers. Rack & Stack, Receiving & Shipping, GPU Deployment, Hardware Replacement, Emergency Support and Data Center Logistics across San Jose, Santa Clara, Sunnyvale and Milpitas.",

  keywords: [
  "remote hands",
  "smart hands",
  "silicon valley remote hands",
  "san jose remote hands",
  "santa clara remote hands",
  "rack and stack",
  "gpu deployment",
  "receiving and shipping",
  "server installation",
  "hardware replacement",
  "data center support",
  "data center logistics",
  "emergency remote hands",
  "bay area remote hands",
  "silicon valley data center",
],

  openGraph: {
    title: "FastLink Remote",
    description:
      "Professional Silicon Valley Remote Hands & Smart Hands Services",
    url: "https://fastlinkremote.com",
    siteName: "FastLink Remote",
    locale: "en_US",
    type: "website",
    images: [socialImage],
  },

  twitter: { card: "summary_large_image", images: [socialImage] },

  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const language = (await headers()).get("x-fastlink-locale") === "zh-CN" ? "zh-CN" : "en";
  return (
    <html
      lang={language}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050816] text-white">
      <StructuredData data={organizationSchema} />
      <Script
  async
  src="https://www.googletagmanager.com/gtag/js?id=G-J770MSEESZ"
/>

<Script id="google-analytics">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-J770MSEESZ');
  `}
</Script>

  <Header />

  <main className="flex-1">
    {children}
  </main>

  <Footer />

      </body>
    </html>
  );
}
