import ContattiContent from "@/components/ContattiContent";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { buildPageMetadata } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Contatti e Preventivo Sito Web | Roma & Tutta Italia",
  description:
    "Contatta SitoOra per un preventivo gratuito per la realizzazione di un sito web da 400€ in 72 ore, manutenzione o ottimizzazione SEO. Email, telefono e WhatsApp.",
  path: "/contatti",
  keywords: [
    "preventivo sito web",
    "contatti SitoOra",
    "agenzia web Roma contatti",
  ],
});

export default function ContattiPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contatti", path: "/contatti" },
        ])}
      />
      <ContattiContent />
    </>
  );
}
