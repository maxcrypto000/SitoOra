import PortfolioContent from "@/components/PortfolioContent";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { PORTFOLIO_PROJECTS } from "@/lib/seo-data";
import { buildPageMetadata, SITE_URL } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Portfolio Siti Web Realizzati | Progetti Live e Mockup",
  description:
    "Esplora il portfolio di SitoOra: siti web live con ottimizzazione SEO per personal trainer, agenzie, servizi NCC, attività locali e mockup per studi dentistici e centri estetici.",
  path: "/portfolio",
  keywords: [
    "portfolio siti web",
    "esempi siti web professionali",
    "siti web realizzati SitoOra",
  ],
});

export default function PortfolioPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Portfolio SitoOra",
    url: `${SITE_URL}/portfolio`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: PORTFOLIO_PROJECTS.filter((p) => p.isLive).map(
        (p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: p.title,
          url: p.link,
        })
      ),
    },
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ])}
      />
      <JsonLd data={collectionJsonLd} />
      <PortfolioContent />
    </>
  );
}
