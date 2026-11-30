import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from "@/lib/jsonld";
import { ROMA_LOCAL_DATA } from "@/lib/seo-data";
import {
  buildPageMetadata,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  WHATSAPP_URL,
} from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: ROMA_LOCAL_DATA.metaTitle,
  description: ROMA_LOCAL_DATA.metaDescription,
  path: "/realizzazione-siti-web-roma",
  keywords: ROMA_LOCAL_DATA.keywords,
});

export default function RealizzazioneSitiWebRomaPage() {
  return (
    <main className="min-h-screen px-4 md:px-12 py-16 max-w-6xl mx-auto relative overflow-hidden">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          {
            name: "Realizzazione Siti Web Roma",
            path: "/realizzazione-siti-web-roma",
          },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: "Realizzazione Siti Web a Roma",
          description: ROMA_LOCAL_DATA.metaDescription,
          path: "/realizzazione-siti-web-roma",
          minPrice: 400,
        })}
      />
      <JsonLd data={buildFaqJsonLd(ROMA_LOCAL_DATA.faqs)} />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-sm text-neutral-400 mb-8 pt-6 flex items-center gap-2"
      >
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-white font-medium">
          Realizzazione Siti Web Roma
        </span>
      </nav>

      {/* Hero */}
      <section className="mb-16">
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm font-semibold">
          <MapPin size={15} />
          {ROMA_LOCAL_DATA.badge}
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          {ROMA_LOCAL_DATA.h1}
        </h1>
        <p className="text-lg md:text-xl text-neutral-300 max-w-3xl leading-relaxed mb-8">
          {ROMA_LOCAL_DATA.intro}
        </p>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/contatti"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold shadow-[0_0_20px_rgba(59,130,246,0.3)] inline-flex items-center gap-2"
          >
            Richiedi Preventivo <ArrowRight size={18} />
          </Link>
          <a
            href={`tel:${CONTACT_PHONE_E164}`}
            className="px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold inline-flex items-center gap-2"
          >
            <Phone size={18} />
            {CONTACT_PHONE_DISPLAY}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-4 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-semibold inline-flex items-center gap-2"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
        </div>
      </section>

      {/* Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {ROMA_LOCAL_DATA.highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl p-7 bg-neutral-900/50 border border-white/10"
          >
            <CheckCircle2 size={24} className="text-blue-400 mb-4" />
            <h2 className="text-xl font-bold text-white mb-3">{item.title}</h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </section>

      {/* Local Case Study */}
      <section className="rounded-3xl p-8 md:p-10 bg-neutral-900/40 border border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-16">
        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-neutral-950">
          <Image
            src="/mastefNCC.png"
            alt="Sito web Mastef NCC Roma sviluppato e ottimizzato SEO da SitoOra"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </div>
        <div>
          <span className="inline-block mb-3 px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 text-xs font-bold uppercase tracking-wider">
            Caso Reale su Roma
          </span>
          <h2 className="text-3xl font-bold text-white mb-4">
            Mastef NCC Roma · Sito &amp; Local SEO
          </h2>
          <p className="text-neutral-300 leading-relaxed mb-6">
            Abbiamo sviluppato e ottimizzato lato SEO il sito web di Mastef NCC
            a Roma per intercettare clienti alla ricerca di transfer aeroportuali
            e servizi di noleggio con conducente nella Capitale.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://mastefnccroma.it/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold inline-flex items-center gap-2"
            >
              Visita mastefnccroma.it <ExternalLink size={15} />
            </a>
            <Link
              href="/settori/siti-web-ncc"
              className="px-5 py-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/25 text-blue-300 text-sm font-semibold inline-flex items-center gap-2"
            >
              Soluzione Siti per NCC <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection
        title="Domande Frequenti per Siti Web a Roma"
        subtitle="Informazioni su tempi di consegna, prezzi e visibilità locale."
        faqs={ROMA_LOCAL_DATA.faqs}
      />
    </main>
  );
}
