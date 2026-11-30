import ComeFunzionaContent from "@/components/ComeFunzionaContent";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { buildPageMetadata } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Come Funziona | Sito Web in 72 Ore, Manutenzione e SEO",
  description:
    "Scopri il metodo SitoOra in 6 passaggi: dalla chiamata di allineamento al lancio online in 72 ore, più i processi di manutenzione continua e ottimizzazione SEO.",
  path: "/come-funziona",
  keywords: [
    "come funziona SitoOra",
    "processo creazione sito web 72 ore",
    "manutenzione siti web",
    "processo ottimizzazione SEO",
  ],
});

export default function ComeFunzionaPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Come Funziona", path: "/come-funziona" },
        ])}
      />
      <ComeFunzionaContent />
    </>
  );
}
