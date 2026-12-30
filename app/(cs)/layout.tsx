import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { NAZEV_NASTROJE } from "@/content/meta";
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
  metadataBase: new URL("https://ai-akt.sme-union.cz"),
  title: `${NAZEV_NASTROJE} - průvodce EU AI Actem pro firmy i OSVČ`,
  description:
    "Za 5 minut zjistíte, co pro vás EU AI Act opravdu znamená - a co ne. Česky, s citacemi, bez sběru dat. Připravila Unie malých a středních podniků.",
  openGraph: {
    type: "website",
    url: "/",
    title: `${NAZEV_NASTROJE} | průvodce EU AI Actem pro firmy i OSVČ`,
    description:
      "Za 5 minut zjistíte, co pro vás EU AI Act znamená. Bez registrace, s právními zdroji a editovatelnými šablonami.",
    locale: "cs_CZ",
    alternateLocale: ["en_GB"],
    siteName: NAZEV_NASTROJE,
    images: [
      {
        url: "/brand/og-cs.png",
        width: 1200,
        height: 630,
        alt: "AI Act bez paniky, praktický průvodce pro firmy i OSVČ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${NAZEV_NASTROJE} | průvodce pro firmy i OSVČ`,
    description:
      "Praktická orientace v EU AI Actu za 5 minut. Bez registrace a s editovatelnými šablonami.",
    images: ["/brand/og-cs.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Hlavicka locale="cs" />
        <div className="flex-1">{children}</div>
        <Paticka locale="cs" />
      </body>
    </html>
  );
}
