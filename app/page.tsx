import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PricingSection from "@/components/PricingSection";
import NichesPreview from "@/components/NichesPreview";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { buildFaqJsonLd } from "@/lib/jsonld";
import { HOME_FAQS } from "@/lib/seo-data";
import { buildPageMetadata } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Realizzazione Siti Web Professionali in 72 Ore da 400€",
  description:
    "Agenzia web a Roma attiva in tutta Italia. Realizziamo siti web veloci e ottimizzati per Google in 72 ore a partire da 400€, manutenzione e SEO.",
  path: "/",
  keywords: [
    "realizzazione siti web",
    "sito web in 72 ore",
    "sito web da 400 euro",
    "agenzia web Roma",
    "ottimizzazione SEO",
    "manutenzione siti web",
  ],
});

export default function Home() {
  return (
    <main className="min-h-screen bg-[#141414] text-[#f5f5f5] selection:bg-blue-500/30 selection:text-white font-sans overflow-x-hidden">
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />

      {/* Optional Top Gradient Highlight */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none" />

      <Hero />
      <Services />
      <PricingSection />
      <NichesPreview />
      <FaqSection faqs={HOME_FAQS} />
    </main>
  );
}
