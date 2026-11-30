import type { Metadata } from "next";

export const SITE_URL = "https://sitoora.it";
export const SITE_NAME = "SitoOra";
export const SITE_TAGLINE = "Il tuo sito, ora.";
export const CONTACT_EMAIL = "info@sitoora.it";
export const CONTACT_PHONE_DISPLAY = "+39 331 734 9165";
export const CONTACT_PHONE_E164 = "+393317349165";
export const WHATSAPP_URL =
  "https://wa.me/393317349165?text=Ciao%20SitoOra%2C%20vorrei%20informazioni%20per%20un%20sito%20web";
export const TRUSTPILOT_URL = "https://it.trustpilot.com/review/sitoora.it";
export const LOCATION_LABEL = "Roma, Italia";
export const SERVICE_AREA_LABEL = "Roma e tutta Italia";

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

/**
 * Costruisce un oggetto Metadata Next.js coerente con canonical, Open Graph e Twitter card.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
}: BuildMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      locale: "it_IT",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
    },
  };
}
