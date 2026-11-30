import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { buildOrganizationGraphJsonLd } from "@/lib/jsonld";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Realizzazione Siti Web Professionali in 72 Ore da 400€`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Agenzia web a Roma attiva in tutta Italia. Realizzazione siti web professionali in 72 ore a partire da 400€, manutenzione siti web e ottimizzazione SEO su Google.",
  keywords: [
    "realizzazione siti web",
    "creazione siti web professionali",
    "agenzia web Roma",
    "sito web in 72 ore",
    "sito web da 400 euro",
    "ottimizzazione SEO",
    "manutenzione siti web",
    "SitoOra",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Realizzazione Siti Web Professionali in 72 Ore da 400€`,
    description:
      "Creiamo, manteniamo e ottimizziamo siti web veloci e orientati ai clienti. Siti vetrina live in 72 ore da 400€ a Roma e in tutta Italia.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Realizzazione Siti Web Professionali in 72 Ore da 400€`,
    description:
      "Sviluppo siti web moderni, manutenzione e ottimizzazione SEO. Online in 72h a partire da 400€.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-[#141414] text-[#f5f5f5]"
        suppressHydrationWarning
      >
        <JsonLd data={buildOrganizationGraphJsonLd()} />
        <GoogleAnalytics />
        <Navbar />
        <div className="flex-1 pt-20">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
