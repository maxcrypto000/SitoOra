import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site-config";

const packages = [
  {
    name: "Sito Web Vetrina",
    badge: "Più richiesto · Live in 72h",
    price: "Da 400€",
    subtitle:
      "Perfetto per professionisti, studi e attività locali che vogliono andare online subito con un'immagine impeccabile.",
    featured: true,
    features: [
      "Design moderno e 100% responsive mobile/desktop",
      "Online in 72 ore dalla raccolta dei materiali",
      "SEO tecnica base, sitemap XML e dati strutturati",
      "Certificato SSL/HTTPS e caricamento ad alta velocità",
      "Modulo contatti e pulsante diretto WhatsApp",
    ],
    ctaLabel: "Richiedi Sito da 400€",
    href: "/contatti",
  },
  {
    name: "Sito Business / Su Misura",
    badge: "Scalabile & Personalizzato",
    price: "Su preventivo",
    subtitle:
      "Pensato per aziende e brand che necessitano di più pagine verticali, integrazioni avanzate e posizionamento mirato.",
    featured: false,
    features: [
      "Architettura multipagina studiata per convertire",
      "Integrazioni prenotazioni, pagamenti o form avanzati",
      "Ottimizzazione SEO dedicata su servizi e territorio",
      "Copia testi persuasiva e consulenza UX completa",
      "Supporto al lancio e formazione rapida",
    ],
    ctaLabel: "Richiedi Preventivo",
    href: "/servizi/realizzazione-siti-web",
  },
  {
    name: "Manutenzione & SEO",
    badge: "Crescita & Sicurezza",
    price: "Su preventivo",
    subtitle:
      "Per mantenere il tuo sito sempre sicuro, aggiornato e farlo salire su Google e nelle ricerche AI nel tempo.",
    featured: false,
    features: [
      "Monitoraggio attivo 24/7 e backup periodici",
      "Aggiornamenti tecnici e piccole modifiche rapide",
      "Audit SEO, ottimizzazione on-page e Local SEO",
      "Configurazione Google Search Console e report periodici",
      "Ottimizzazione per AI Search (llms.txt + JSON-LD)",
    ],
    ctaLabel: "Scopri Manutenzione & SEO",
    href: "/servizi/ottimizzazione-seo",
  },
];

export default function PricingSection() {
  return (
    <section
      id="pacchetti"
      className="py-20 px-4 md:px-12 max-w-7xl mx-auto relative z-10"
    >
      <div className="text-center mb-14 max-w-3xl mx-auto">
        <span className="inline-block mb-3 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold uppercase tracking-wider">
          Trasparenza sui Costi
        </span>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
          Pacchetti Chiari, Zero Sorprese
        </h2>
        <p className="text-neutral-400 text-lg">
          Parti subito con un sito web professionale da 400€ in 72 ore oppure
          costruisci insieme a noi un piano business o SEO su misura.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {packages.map((pkg) => (
          <div
            key={pkg.name}
            className={`rounded-3xl p-8 flex flex-col backdrop-blur-xl transition-all ${
              pkg.featured
                ? "bg-gradient-to-b from-blue-950/50 to-neutral-900/80 border border-blue-500/50 shadow-[0_0_40px_rgba(59,130,246,0.2)]"
                : "bg-neutral-900/40 border border-white/10 hover:border-white/20"
            }`}
          >
            <span
              className={`self-start text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5 ${
                pkg.featured
                  ? "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                  : "bg-white/5 text-neutral-300 border border-white/10"
              }`}
            >
              {pkg.badge}
            </span>

            <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
            <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400 mb-3">
              {pkg.price}
            </p>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              {pkg.subtitle}
            </p>

            <ul className="space-y-3 mb-8 flex-1">
              {pkg.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-3 text-sm text-neutral-300"
                >
                  <Check
                    size={18}
                    className="text-emerald-400 shrink-0 mt-0.5"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 mt-auto">
              <Link
                href={pkg.href}
                className={`w-full py-3.5 px-5 rounded-xl font-semibold text-center transition-all ${
                  pkg.featured
                    ? "bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                    : "bg-white/5 hover:bg-white/10 border border-white/10 text-white"
                }`}
              >
                {pkg.ctaLabel}
              </Link>
              {pkg.featured && (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 rounded-xl font-medium text-sm text-center text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle size={16} />
                  Parliamone su WhatsApp
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
