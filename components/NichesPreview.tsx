import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { NICHES_DATA } from "@/lib/seo-data";

export default function NichesPreview() {
  const niches = Object.values(NICHES_DATA);

  return (
    <section className="py-20 px-4 md:px-12 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-14 max-w-3xl mx-auto">
        <span className="inline-block mb-3 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold uppercase tracking-wider">
          Esperienza Verticale
        </span>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
          Soluzioni Studiate per il Tuo Settore
        </h2>
        <p className="text-neutral-400 text-lg">
          Abbiamo già realizzato progetti live e layout ad alta conversione per
          attività locali, studi e professionisti.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {niches.map((niche) => (
          <Link
            key={niche.slug}
            href={`/settori/${niche.slug}`}
            className="group rounded-3xl bg-neutral-900/40 border border-white/10 hover:border-blue-500/50 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
          >
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-950">
              <Image
                src={niche.image}
                alt={niche.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                {niche.shortTitle}
              </h3>
              <p className="text-sm text-neutral-400 line-clamp-3 flex-1 mb-4">
                {niche.intro}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400">
                Scopri di più <ArrowRight size={15} />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Local SEO Roma Banner */}
      <div className="mt-10 rounded-3xl p-8 md:p-10 bg-gradient-to-r from-blue-950/60 via-neutral-900/70 to-violet-950/60 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-blue-300 text-sm font-semibold mb-2">
            <MapPin size={16} />
            Local SEO · Roma &amp; Tutta Italia
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Cerchi Realizzazione Siti Web a Roma?
          </h3>
          <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
            Lavoriamo con sede a Roma e seguiamo clienti in tutta Italia da
            remoto. Scopri come aiutiamo attività romane e professionisti a
            posizionarsi su Google in tempi rapidi.
          </p>
        </div>
        <Link
          href="/realizzazione-siti-web-roma"
          className="shrink-0 px-7 py-3.5 rounded-full bg-white text-black font-bold hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
        >
          Siti Web Roma <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
