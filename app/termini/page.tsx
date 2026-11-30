import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import {
  buildPageMetadata,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
} from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Termini di Servizio",
  description:
    "Condizioni generali di utilizzo del sito e dei servizi di sviluppo web, manutenzione e ottimizzazione SEO offerti da SitoOra.",
  path: "/termini",
});

export default function TerminiDiServizio() {
  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Termini di Servizio", path: "/termini" },
        ])}
      />

      {/* Elementi decorativi in background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-violet-500/10 blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
            Termini di{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-500">
              Servizio
            </span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            Ultimo aggiornamento: Novembre 2026
          </p>
        </div>

        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative">
          <div className="prose prose-invert prose-blue max-w-none prose-headings:text-white prose-p:text-neutral-300 prose-a:text-blue-400 hover:prose-a:text-blue-300 prose-li:text-neutral-300">
            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4 text-white">
                1. Oggetto del Servizio
              </h2>
              <p>
                <strong>SitoOra</strong> fornisce servizi di progettazione e
                sviluppo di siti web, manutenzione tecnica e ottimizzazione SEO
                per professionisti, studi e imprese in Italia. Le informazioni
                presenti sul sito hanno carattere informativo e non costituiscono
                offerta vincolante fino all&apos;accettazione di un preventivo
                dedicato.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4 text-white">
                2. Preventivi, Tempi e Modalità di Consegna
              </h2>
              <p>
                I siti web vetrina partono da 400€ e vengono consegnati entro 72
                ore lavorative dalla conferma dell&apos;incarico e dalla ricezione
                completa dei materiali concordati (testi, immagini, loghi ed
                eventuali accessi a dominio/hosting). Progetti business su misura,
                manutenzione continua e attività SEO sono regolati da preventivi
                dedicati.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4 text-white">
                3. Obblighi del Cliente e Contenuti
              </h2>
              <p>
                Il Cliente garantisce di disporre dei diritti d&apos;uso su
                marchi, immagini, testi e materiali forniti per la pubblicazione
                sul sito web, manlevando SitoOra da eventuali pretese di terzi
                relative ai contenuti forniti.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4 text-white">
                4. Proprietà Intellettuale
              </h2>
              <p>
                Salvo diverso accordo scritto, al saldo completo del corrispettivo
                concordato il Cliente acquisisce il diritto di utilizzo del sito
                web realizzato per la propria attività. I marchi, i mockup e gli
                elementi distintivi di SitoOra restano di proprietà di SitoOra.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4 text-white">
                5. Limitazione di Responsabilità e Servizi Esterni
              </h2>
              <p>
                SitoOra cura qualità tecnica, sicurezza e conformità alle buone
                pratiche SEO; tuttavia il posizionamento sui motori di ricerca
                dipende da algoritmi di terze parti e non può essere garantito in
                termini di posizione fissa. SitoOra non risponde di interruzioni
                imputabili a provider esterni di hosting, domini o connettività.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4 text-white">
                6. Trattamento dei Dati
              </h2>
              <p>
                Il trattamento dei dati personali raccolti tramite il sito è
                descritto nella nostra{" "}
                <Link href="/privacy" className="text-blue-400 underline">
                  Informativa sulla Privacy
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-white">
                7. Contatti
              </h2>
              <p>
                Per chiarimenti sui presenti Termini di Servizio è possibile
                contattarci ai seguenti recapiti:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>
                  Email:{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </li>
                <li>
                  Telefono:{" "}
                  <a href={`tel:${CONTACT_PHONE_E164}`}>
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
