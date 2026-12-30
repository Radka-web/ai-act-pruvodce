import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { EN_DOMENA, NAZEV_NASTROJE_EN } from "@/content/meta";
import { Hlavicka, Paticka } from "@/components/Hlavicka";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(EN_DOMENA),
  title: `EU AI Act self-check for SMEs | ${NAZEV_NASTROJE_EN}`,
  description:
    "A free, practical EU AI Act self-check for small businesses. Get a prioritised action plan and editable Word templates. No registration and no answers sent to our servers.",
  openGraph: {
    type: "website",
    url: "/",
    title: `EU AI Act self-check for SMEs | ${NAZEV_NASTROJE_EN}`,
    description:
      "A practical five-minute EU AI Act self-check with legal sources and editable Word templates. No registration.",
    locale: "en_GB",
    alternateLocale: ["cs_CZ"],
    siteName: NAZEV_NASTROJE_EN,
    images: [
      {
        url: "/brand/og-en.png",
        width: 1200,
        height: 630,
        alt: "AI Act, without the panic, a practical self-check for SMEs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `EU AI Act self-check for SMEs | ${NAZEV_NASTROJE_EN}`,
    description:
      "A practical five-minute EU AI Act self-check with legal sources and editable Word templates.",
    images: ["/brand/og-en.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Hlavicka locale="en" />
        <div className="flex-1">{children}</div>
        <Paticka locale="en" />
      </body>
    </html>
  );
}
