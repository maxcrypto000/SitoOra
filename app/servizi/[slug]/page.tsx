import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from "@/lib/jsonld";
import { SERVICES_DATA } from "@/lib/seo-data";
import { buildPageMetadata, WHATSAPP_URL } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];
  if (!service) return {};

  return buildPageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/servizi/${service.slug}`,
    keywords: service.keywords,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];
  if (!service) {
    notFound();
  }

  const otherServices = Object.values(SERVICES_DATA).filter(
    (s) => s.slug !== service.slug
  );

  return (
    <main className="min-h-screen px-4 md:px-12 py-16 max-w-6xl mx-auto relative overflow-hidden">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Servizi", path: "/servizi" },
          { name: service.name, path: `/servizi/${service.slug}` },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: service.name,
          description: service.metaDescription,
          path: `/servizi/${service.slug}`,
          minPrice:
            service.slug === "realizzazione-siti-web" ? 400 : undefined,
        })}
      />
      <JsonLd data={buildFaqJsonLd(service.faqs)} />

      {/* Breadcrumb visibile */}
      <nav
        aria-label="Breadcrumb"
        className="text-sm text-neutral-400 mb-8 pt-6 flex items-center gap-2"
      >
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/servizi" className="hover:text-white transition-colors">
          Servizi
        </Link>
        <span>/</span>
        <span className="text-white font-medium">{service.name}</span>
      </nav>

      {/* Hero */}
      <section className="mb-16">
        <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm font-semibold">
          {service.badge}
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          {service.h1}
        </h1>
        <p className="text-lg md:text-xl text-neutral-300 max-w-3xl leading-relaxed mb-8">
          {service.intro}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/contatti"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold shadow-[0_0_20px_rgba(59,130,246,0.3)] inline-flex items-center gap-2 transition-all"
          >
            Richiedi Preventivo Gratuito <ArrowRight size={18} />
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-4 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <MessageCircle size={18} />
            Scrivici su WhatsApp
          </a>
          <span className="text-sm text-neutral-400 px-4 py-2 rounded-full bg-white/5 border border-white/10">
            {service.priceLabel} · {service.deliveryNote}
          </span>
        </div>
      </section>

      {/* Benefits & Deliverables */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="rounded-3xl p-8 bg-neutral-900/50 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-5">
            Perché Scegliere SitoOra
          </h2>
          <ul className="space-y-4">
            {service.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 text-neutral-300 leading-relaxed"
              >
                <CheckCircle2
                  size={20}
                  className="text-blue-400 shrink-0 mt-0.5"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl p-8 bg-neutral-900/50 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-5">
            Cosa È Incluso
          </h2>
          <ul className="space-y-4">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-neutral-300 leading-relaxed"
              >
                <CheckCircle2
                  size={20}
                  className="text-emerald-400 shrink-0 mt-0.5"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-white mb-8">
          Come Lavoriamo Passo dopo Passo
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.steps.map((step) => (
            <div
              key={step.title}
              className="rounded-3xl p-7 bg-neutral-900/40 border border-white/10"
            >
              <h3 className="text-xl font-bold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <FaqSection
        title={`Domande su ${service.shortTitle}`}
        subtitle="Tutto quello che devi sapere prima di iniziare."
        faqs={service.faqs}
      />

      {/* Cross-links */}
      <section className="mt-10 pt-10 border-t border-white/10">
        <h2 className="text-2xl font-bold text-white mb-6">
          Altri Servizi SitoOra
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherServices.map((other) => (
            <Link
              key={other.slug}
              href={`/servizi/${other.slug}`}
              className="rounded-2xl p-6 bg-neutral-900/40 border border-white/10 hover:border-blue-500/40 transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs text-blue-300 font-semibold uppercase mb-1">
                  {other.badge}
                </p>
                <h3 className="text-lg font-bold text-white">{other.name}</h3>
              </div>
              <ArrowRight size={18} className="text-blue-400 shrink-0" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
