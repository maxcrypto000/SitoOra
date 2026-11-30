import {
  CONTACT_EMAIL,
  CONTACT_PHONE_E164,
  LOCATION_LABEL,
  SERVICE_AREA_LABEL,
  SITE_NAME,
  SITE_URL,
  TRUSTPILOT_URL,
} from "./site-config";
import type { FaqItem } from "./seo-data";

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export function buildOrganizationGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/logoNoBG.png`,
        image: `${SITE_URL}/opengraph-image`,
        description:
          "Agenzia di sviluppo web e SEO con base a Roma, operativa in tutta Italia. Realizzazione siti web professionali in 72 ore a partire da 400€, manutenzione siti web e ottimizzazione SEO.",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE_E164,
        priceRange: "€€",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Roma",
          addressRegion: "RM",
          addressCountry: "IT",
        },
        areaServed: [
          {
            "@type": "City",
            name: "Roma",
          },
          {
            "@type": "Country",
            name: "Italia",
          },
        ],
        sameAs: [TRUSTPILOT_URL],
        knowsAbout: [
          "Realizzazione siti web",
          "Sviluppo web Next.js",
          "Manutenzione siti web",
          "Ottimizzazione SEO",
          "Local SEO Roma",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Servizi ${SITE_NAME} (${LOCATION_LABEL} · ${SERVICE_AREA_LABEL})`,
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Sito Web Vetrina in 72 Ore",
                url: `${SITE_URL}/servizi/realizzazione-siti-web`,
              },
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: 400,
                priceCurrency: "EUR",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Manutenzione Siti Web",
                url: `${SITE_URL}/servizi/manutenzione-siti-web`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Ottimizzazione SEO",
                url: `${SITE_URL}/servizi/ottimizzazione-seo`,
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "it-IT",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  minPrice?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: `${SITE_URL}${input.path}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: [
      { "@type": "City", name: "Roma" },
      { "@type": "Country", name: "Italia" },
    ],
    ...(input.minPrice
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "EUR",
            price: String(input.minPrice),
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}
