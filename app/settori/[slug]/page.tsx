import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from "@/lib/jsonld";
import { NICHES_DATA } from "@/lib/seo-data";
import { buildPageMetadata, WHATSAPP_URL } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(NICHES_DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const niche = NICHES_DATA[slug];
  if (!niche) return {};

  return buildPageMetadata({
    title: niche.metaTitle,
    description: niche.metaDescription,
    path: `/settori/${niche.slug}`,
    keywords: niche.keywords,
  });
}

export default async function NicheDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const niche = NICHES_DATA[slug];
  if (!niche) {
    notFound();
  }

  const otherNiches = Object.values(NICHES_DATA).filter(
    (item) => item.slug !== niche.slug
  );

  return (
    <main className="min-h-screen px-4 md:px-12 py-16 max-w-6xl mx-auto relative overflow-hidden">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Servizi", path: "/servizi" },
          { name: niche.shortTitle, path: `/settori/${niche.slug}` },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: niche.name,
          description: niche.metaDescription,
          path: `/settori/${niche.slug}`,
          minPrice: 400,
        })}
      />
      <JsonLd data={buildFaqJsonLd(niche.faqs)} />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-sm text-neutral-400 mb-8 pt-6 flex items-center gap-2 flex-wrap"
      >
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/servizi" className="hover:text-white transition-colors">
          Servizi
        </Link>
        <span>/</span>
        <span className="text-white font-medium">{niche.shortTitle}</span>
      </nav>

      {/* Hero with Image */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
        <div>
          <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-sm font-semibold">
            {niche.badge}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            {niche.h1}
          </h1>
          <p className="text-lg text-neutral-300 leading-relaxed mb-8">
            {niche.intro}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contatti"
              className="px-7 py-4 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold shadow-[0_0_20px_rgba(59,130,246,0.3)] inline-flex items-center gap-2 transition-all"
            >
              Richiedi Sito da 400€ <ArrowRight size={18} />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 bg-neutral-950 shadow-2xl">
            <Image
              src={niche.image}
              alt={niche.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
          {niche.liveExample && (
            <div className="rounded-2xl p-5 bg-blue-500/10 border border-blue-500/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-white">
                  Progetto Live: {niche.liveExample.name}
                </p>
                <p className="text-xs text-neutral-300 mt-1">
                  {niche.liveExample.summary}
                </p>
              </div>
              <a
                href={niche.liveExample.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold inline-flex items-center gap-1.5"
              >
                Vedi Sito <ExternalLink size={14} />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="rounded-3xl p-8 bg-neutral-900/50 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-5">
            Funzionalità Chiave per {niche.shortTitle}
          </h2>
          <ul className="space-y-4">
            {niche.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-3 text-neutral-300 leading-relaxed"
              >
                <CheckCircle2
                  size={20}
                  className="text-blue-400 shrink-0 mt-0.5"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl p-8 bg-neutral-900/50 border border-white/10 flex flex-col">
          <h2 className="text-2xl font-bold text-white mb-5">
            Vantaggi e Offerta Trasparente
          </h2>
          <ul className="space-y-4 mb-6 flex-1">
            {niche.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 text-neutral-300 leading-relaxed"
              >
                <CheckCircle2
                  size={20}
                  className="text-emerald-400 shrink-0 mt-0.5"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-2xl p-5 bg-white/5 border border-white/10 text-sm text-neutral-300">
            <strong className="text-white block mb-1">
              Sito Vetrina da 400€ · Live in 72h
            </strong>
            Funzionalità avanzate, prenotazioni complesse o SEO continuativa
            vengono quotate con preventivo personalizzato.
          </div>
        </div>
      </section>

      {niche.secondaryImage && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">
            Esempio Alternativo di Layout
          </h2>
          <div className="relative w-full max-w-3xl aspect-[16/10] rounded-3xl overflow-hidden border border-white/10 bg-neutral-950">
            <Image
              src={niche.secondaryImage}
              alt={niche.secondaryImageAlt ?? niche.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover object-top"
            />
          </div>
        </section>
      )}

      {/* FAQ */}
      <FaqSection
        title={`Domande Frequenti (${niche.shortTitle})`}
        subtitle="Chiarimenti su tempi, personalizzazioni e costi."
        faqs={niche.faqs}
      />

      {/* Other Niches */}
      <section className="mt-10 pt-10 border-t border-white/10">
        <h2 className="text-2xl font-bold text-white mb-6">
          Altre Soluzioni per Settore
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherNiches.map((item) => (
            <Link
              key={item.slug}
              href={`/settori/${item.slug}`}
              className="rounded-2xl p-6 bg-neutral-900/40 border border-white/10 hover:border-blue-500/40 transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs text-violet-300 font-semibold uppercase mb-1">
                  Da 400€ · 72h
                </p>
                <h3 className="text-lg font-bold text-white">
                  {item.shortTitle}
                </h3>
              </div>
              <ArrowRight size={18} className="text-blue-400 shrink-0" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
