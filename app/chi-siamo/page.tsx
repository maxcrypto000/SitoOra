import ChiSiamoContent from "@/components/ChiSiamoContent";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { buildPageMetadata } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Chi Siamo | Agenzia Sviluppo Web e SEO a Roma e in Italia",
  description:
    "Scopri il team di SitoOra: sviluppatori, designer ed esperti SEO con base a Roma. Realizziamo siti web veloci, moderni e ottimizzati per far crescere il tuo business.",
  path: "/chi-siamo",
  keywords: [
    "chi siamo SitoOra",
    "agenzia sviluppo web Roma",
    "team web designer e SEO",
  ],
});

export default function ChiSiamoPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Chi Siamo", path: "/chi-siamo" },
        ])}
      />
      <ChiSiamoContent />
    </>
  );
}
