"use client";

import Link from "next/link";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  SERVICE_AREA_LABEL,
  TRUSTPILOT_URL,
  WHATSAPP_URL,
} from "@/lib/site-config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 z-10 border-t border-white/5 bg-black/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-500">
                SitoOra
              </span>
            </Link>
            <p className="mt-4 text-neutral-400 max-w-sm leading-relaxed">
              Trasformiamo le tue idee in siti web professionali, veloci e
              ottimizzati per Google. Con base a Roma e operativi in tutta Italia.
            </p>
            <div className="mt-6">
              <a
                href={TRUSTPILOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00b67a] hover:bg-[#009e6a] text-white text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,182,122,0.3)]"
              >
                <svg viewBox="0 0 512 512" fill="currentColor" className="w-4 h-4">
                  <path d="M495.8 190.5H307L256 12l-51 178.5H16.2l153 111.4-58.4 179.8L256 374l145.2 107.7-58.4-179.8 153-111.4z" />
                </svg>
                Recensiscici su Trustpilot
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Navigazione
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Servizi", href: "/servizi" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Come Funziona", href: "/come-funziona" },
                { label: "Chi Siamo", href: "/chi-siamo" },
                { label: "Contatti", href: "/contatti" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Servizi &amp; Settori
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                {
                  label: "Realizzazione Siti Web",
                  href: "/servizi/realizzazione-siti-web",
                },
                {
                  label: "Manutenzione Siti Web",
                  href: "/servizi/manutenzione-siti-web",
                },
                {
                  label: "Ottimizzazione SEO",
                  href: "/servizi/ottimizzazione-seo",
                },
                {
                  label: "Siti Web Roma",
                  href: "/realizzazione-siti-web-roma",
                },
                {
                  label: "Siti per Personal Trainer",
                  href: "/settori/siti-web-personal-trainer",
                },
                {
                  label: "Siti per Dentisti",
                  href: "/settori/siti-web-dentisti",
                },
                {
                  label: "Siti per Centri Estetici",
                  href: "/settori/siti-web-centri-estetici",
                },
                {
                  label: "Siti per NCC",
                  href: "/settori/siti-web-ncc",
                },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Contatti
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_PHONE_E164}`}
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                >
                  Scrivici su WhatsApp &rarr;
                </a>
              </li>
              <li className="text-neutral-500 pt-1">{SERVICE_AREA_LABEL}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-500 text-sm">
            &copy; {currentYear} SitoOra. Tutti i diritti riservati.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-neutral-500">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/termini" className="hover:text-white transition-colors">
              Termini di Servizio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
