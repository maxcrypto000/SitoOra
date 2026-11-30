import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { NICHES_DATA, SERVICES_DATA } from "@/lib/seo-data";
import { buildPageMetadata, WHATSAPP_URL } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Servizi Web e SEO | Realizzazione Siti Web, Manutenzione e SEO",
  description:
    "Scopri i servizi SitoOra: realizzazione siti web professionali in 72 ore da 400€, manutenzione continua 24/7, ottimizzazione SEO per Google e soluzioni per settore.",
  path: "/servizi",
  keywords: [
    "servizi realizzazione siti web",
    "manutenzione siti web",
    "ottimizzazione SEO",
    "agenzia web Roma servizi",
  ],
});

export default function ServiziHubPage() {
  const servicesList = Object.values(SERVICES_DATA);
  const nichesList = Object.values(NICHES_DATA);

  return (
    <main className="min-h-screen px-4 md:px-12 py-20 max-w-7xl mx-auto relative overflow-hidden">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Servizi", path: "/servizi" },
        ])}
      />

      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto pt-8 mb-16 relative z-10">
        <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm font-medium">
          Servizi Digitali SitoOra · Roma &amp; Tutta Italia
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
          Tutto Quello Che Serve per{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">
            Crescere Online
          </span>
        </h1>
        <p className="text-lg md:text-xl text-neutral-400">
          Dalla creazione del tuo sito web in 72 ore a partire da 400€ fino alla
          manutenzione tecnica e al posizionamento SEO su Google e motori AI.
        </p>
      </div>

      {/* 3 Main Services */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 mb-20">
        {servicesList.map((service) => (
          <div
            key={service.slug}
            className="rounded-3xl p-8 bg-neutral-900/50 border border-white/10 hover:border-blue-500/50 flex flex-col transition-all"
          >
            <span className="self-start text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/25 mb-5">
              {service.badge}
            </span>
            <h2 className="text-2xl font-bold text-white mb-3">
              {service.name}
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              {service.intro}
            </p>
            <ul className="space-y-2.5 mb-8 flex-1">
              {service.benefits.slice(0, 3).map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-neutral-300"
                >
                  <CheckCircle2
                    size={16}
                    className="text-emerald-400 shrink-0 mt-0.5"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <Link
              href={`/servizi/${service.slug}`}
              className="mt-auto inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white/5 hover:bg-gradient-to-r hover:from-blue-600 hover:to-violet-600 border border-white/10 hover:border-transparent text-white font-semibold transition-all"
            >
              Scopri {service.shortTitle} <ArrowRight size={16} />
            </Link>
          </div>
        ))}
      </section>

      {/* Niche Solutions */}
      <section className="relative z-10 mb-16">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Soluzioni Verticali per Settore
          </h2>
          <p className="text-neutral-400">
            Layout e strategie già testate su attività reali ad alta richiesta.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {nichesList.map((niche) => (
            <Link
              key={niche.slug}
              href={`/settori/${niche.slug}`}
              className="group rounded-3xl bg-neutral-900/40 border border-white/10 hover:border-violet-500/50 overflow-hidden flex flex-col transition-all"
            >
              <div className="relative w-full aspect-[4/3] bg-neutral-950 overflow-hidden">
                <Image
                  src={niche.image}
                  alt={niche.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">
                  {niche.name}
                </h3>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400">
                  Vedi soluzione <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Local SEO Roma + CTA */}
      <section className="relative z-10 rounded-3xl p-8 md:p-12 bg-gradient-to-r from-blue-950/60 via-neutral-900/80 to-violet-950/60 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-blue-300 text-sm font-semibold mb-2">
            <MapPin size={16} />
            Local SEO Roma &amp; Supporto Diretto
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Operativi a Roma e in Tutta Italia
          </h2>
          <p className="text-neutral-300 leading-relaxed">
            Vuoi un preventivo rapido o capire qual è il pacchetto migliore per
            la tua attività? Scrivici ora o scopri la pagina dedicata a Roma.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/realizzazione-siti-web-roma"
            className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/15 transition-colors"
          >
            Siti Web Roma
          </Link>
          <Link
            href="/contatti"
            className="px-6 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold"
          >
            Richiedi Preventivo
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold inline-flex items-center gap-2"
          >
            <MessageCircle size={17} />
            WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
