export interface FaqItem {
  question: string;
  answer: string;
}

export interface PortfolioProject {
  title: string;
  description: string;
  link?: string;
  image: string;
  imageAlt: string;
  type: "Sito Live" | "Mockup";
  isLive: boolean;
  nicheSlug?: string;
  nicheLabel?: string;
}

export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceData {
  slug: string;
  name: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  badge: string;
  intro: string;
  priceLabel: string;
  deliveryNote: string;
  benefits: string[];
  deliverables: string[];
  steps: ServiceStep[];
  faqs: FaqItem[];
}

export interface NicheData {
  slug: string;
  name: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  badge: string;
  intro: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  liveExample?: {
    name: string;
    url: string;
    summary: string;
  };
  features: string[];
  benefits: string[];
  faqs: FaqItem[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    title: "Mia Personal Trainer Boutique",
    description:
      "Sito web per personal trainer con gestione pagamenti e prenotazione lezioni online integrata.",
    link: "https://miapersonaltrainer.it/",
    image: "/MiaPersonalTrainer.png",
    imageAlt:
      "Anteprima sito web Mia Personal Trainer Boutique realizzato da SitoOra",
    type: "Sito Live",
    isLive: true,
    nicheSlug: "siti-web-personal-trainer",
    nicheLabel: "Personal Trainer",
  },
  {
    title: "Metodo Tour Digitale",
    description:
      "Sito web ad alte prestazioni con ottimizzazione SEO per agenzia di marketing digitale.",
    link: "https://tourdigitale.it/",
    image: "/MetodoTourDigitale.jpeg",
    imageAlt:
      "Anteprima sito web Metodo Tour Digitale con ottimizzazione SEO",
    type: "Sito Live",
    isLive: true,
  },
  {
    title: "Mastef NCC",
    description:
      "Sito web con ottimizzazione SEO locale per servizio NCC e transfer privati a Roma.",
    link: "https://mastefnccroma.it/",
    image: "/mastefNCC.png",
    imageAlt:
      "Anteprima sito web Mastef NCC Roma per noleggio con conducente",
    type: "Sito Live",
    isLive: true,
    nicheSlug: "siti-web-ncc",
    nicheLabel: "Servizio NCC",
  },
  {
    title: "Canyoning Italy",
    description:
      "Sito web per escursioni, torrentismo e avventure guidate all'aperto in Italia.",
    link: "https://canyoning-italy.com/",
    image: "/MadmadCanyoning.png",
    imageAlt:
      "Anteprima sito web Canyoning Italy per escursioni e turismo outdoor",
    type: "Sito Live",
    isLive: true,
  },
  {
    title: "Only Wood Lake Como",
    description:
      "Sito vetrina elegante per realizzazioni artigianali in legno su misura sul Lago di Como.",
    link: "https://onlywoodlakecomo.it/",
    image: "/onlywoodlakecomo.png",
    imageAlt:
      "Anteprima sito web Only Wood Lake Como per lavorazioni in legno su misura",
    type: "Sito Live",
    isLive: true,
  },
  {
    title: "Selvaggio Blu Sardegna",
    description:
      "Sito web con ottimizzazione SEO per spedizioni guidate lungo il Selvaggio Blu in Sardegna con Guide Alpine UIAGM e logistica completa.",
    link: "https://selvaggio-blu.org/",
    image: "/SelvaggioBlu.webp",
    imageAlt:
      "Anteprima sito web Selvaggio Blu Sardegna per spedizioni e trekking guidati",
    type: "Sito Live",
    isLive: true,
  },
  {
    title: "Centro Estetico",
    description:
      "Design moderno e orientato alla prenotazione trattamenti per salone di bellezza.",
    image: "/beauty-mockup.png",
    imageAlt: "Mockup sito web moderno per centro estetico e salone beauty",
    type: "Mockup",
    isLive: false,
    nicheSlug: "siti-web-centri-estetici",
    nicheLabel: "Centri Estetici",
  },
  {
    title: "Salone Beauty",
    description:
      "Variante design editoriale con listino trattamenti per centro estetico e spa.",
    image: "/beauty-mockup2.png",
    imageAlt: "Variante mockup sito web per centro estetico e benessere",
    type: "Mockup",
    isLive: false,
    nicheSlug: "siti-web-centri-estetici",
    nicheLabel: "Centri Estetici",
  },
  {
    title: "Studio Dentistico",
    description:
      "Sito professionale per dentista con focus su cure, team medico e richiesta visita.",
    image: "/dentista-mockup.png",
    imageAlt: "Mockup sito web professionale per studio dentistico",
    type: "Mockup",
    isLive: false,
    nicheSlug: "siti-web-dentisti",
    nicheLabel: "Studi Dentistici",
  },
  {
    title: "Personal Trainer",
    description:
      "Landing page ad alta conversione per fitness coach e programmi di allenamento.",
    image: "/Personal-trainer-mockup.png",
    imageAlt: "Mockup landing page per personal trainer e fitness coach",
    type: "Mockup",
    isLive: false,
    nicheSlug: "siti-web-personal-trainer",
    nicheLabel: "Personal Trainer",
  },
  {
    title: "Fitness App & Coaching",
    description:
      "Design alternativo per personal trainer con schede online e percorsi personalizzati.",
    image: "/Personal-trainer-mockup2.png",
    imageAlt: "Mockup alternativo sito web per coaching fitness online",
    type: "Mockup",
    isLive: false,
    nicheSlug: "siti-web-personal-trainer",
    nicheLabel: "Personal Trainer",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Quanto costa realizzare un sito web con SitoOra?",
    answer:
      "Un sito web vetrina professionale parte da 400€. Progetti più articolati come siti business multipagina, integrazioni per prenotazioni o pagamenti online e piani di manutenzione o ottimizzazione SEO vengono quotati con un preventivo trasparente su misura dopo una breve chiamata conoscitiva.",
  },
  {
    question: "È davvero possibile avere il sito online in 72 ore?",
    answer:
      "Sì, per i siti web vetrina seguiamo un processo snello e collaudato in 6 fasi (chiamata di allineamento, palette, UI/UX, sviluppo, revisione e deploy) che ci permette di pubblicare il sito in 72 ore dalla raccolta dei materiali.",
  },
  {
    question: "Cosa include il sito vetrina a partire da 400€?",
    answer:
      "Include design moderno e responsive su smartphone e desktop, sviluppo con tecnologie web veloci, struttura SEO tecnica di base (meta tag, sitemap, dati strutturati), certificato HTTPS/SSL, modulo contatti o pulsante WhatsApp e messa online.",
  },
  {
    question: "Qual è la differenza tra Sito Vetrina e Sito Business / Su Misura?",
    answer:
      "Il Sito Vetrina (da 400€) è pensato per professionisti e attività locali che vogliono presentarsi online rapidamente e ricevere contatti. Il Sito Business / Su Misura (su preventivo) include più pagine verticali, integrazioni personalizzate (pagamenti, calendari prenotazione, aree dedicate) e una strategia SEO avanzata.",
  },
  {
    question: "Lavorate solo a Roma o in tutta Italia?",
    answer:
      "La nostra base è a Roma, ma lavoriamo ogni giorno da remoto con professionisti, studi e aziende in tutta Italia. Gestiamo chiamate di allineamento, revisioni e supporto in videochiamata e su WhatsApp.",
  },
  {
    question: "Il sito sarà già ottimizzato per Google e per le ricerche AI?",
    answer:
      "Sì. Ogni sito nasce con codice pulito, tempi di caricamento rapidi, gerarchia corretta dei titoli, sitemap XML, dati strutturati Schema.org e supporto a file come llms.txt. Per chi vuole scalare parole chiave competitive offriamo anche il servizio dedicato di Ottimizzazione SEO.",
  },
  {
    question: "Offrite anche manutenzione e aggiornamenti dopo il lancio?",
    answer:
      "Sì, offriamo piani di manutenzione continua su preventivo personalizzato: monitoraggio 24/7, aggiornamenti di sicurezza, backup periodici e piccole modifiche a testi o immagini quando ne hai bisogno.",
  },
];

export const SERVICES_DATA: Record<string, ServiceData> = {
  "realizzazione-siti-web": {
    slug: "realizzazione-siti-web",
    name: "Realizzazione Siti Web",
    shortTitle: "Sviluppo Siti Web",
    metaTitle: "Realizzazione Siti Web Professionali in 72 Ore da 400€",
    metaDescription:
      "Realizzazione siti web professionali, veloci e responsive a partire da 400€. Sito vetrina online in 72 ore o soluzioni business su misura per Roma e tutta Italia.",
    keywords: [
      "realizzazione siti web",
      "creazione siti web professionali",
      "sito web in 72 ore",
      "sito web da 400 euro",
      "sviluppo siti web Roma",
    ],
    h1: "Realizzazione Siti Web Professionali in 72 Ore",
    badge: "Da 400€ · Online in 72h",
    intro:
      "Progettiamo e sviluppiamo siti web moderni, veloci e pensati per trasformare i visitatori in richieste di contatto. Dal sito vetrina a partire da 400€ pronto in 72 ore, fino a piattaforme business su misura.",
    priceLabel: "Sito Vetrina da 400€ · Business su preventivo",
    deliveryNote: "Consegna in 72 ore per siti vetrina",
    benefits: [
      "Velocità di caricamento elevata e design 100% responsive per smartphone, tablet e desktop.",
      "Architettura SEO-ready fin dal giorno zero per facilitare l'indicizzazione su Google.",
      "Contatto immediato con i clienti tramite form dedicati, telefono e integrazione WhatsApp.",
      "Codice moderno e sicuro con certificato SSL/HTTPS, zero template pesanti o lenti.",
    ],
    deliverables: [
      "Analisi iniziale e chiamata di allineamento su obiettivi e target",
      "Design personalizzato con palette e stile coerenti col tuo brand",
      "Sviluppo responsive ad alte prestazioni (Core Web Vitals)",
      "Setup SEO tecnica base: meta tag, Open Graph, sitemap.xml e dati strutturati",
      "Integrazione form contatti, email professionale e pulsante WhatsApp",
      "Revisione guidata e pubblicazione online sul tuo dominio",
    ],
    steps: [
      {
        title: "1. Chiamata di Allineamento",
        description:
          "Raccogliamo obiettivi, settore, riferimenti visivi e materiali essenziali per partire subito.",
      },
      {
        title: "2. Design & Sviluppo Rapido",
        description:
          "Definiamo palette, layout UI/UX e sviluppiamo il sito con tecnologie moderne e veloci.",
      },
      {
        title: "3. Revisione & Lancio in 72h",
        description:
          "Controlliamo ogni dettaglio insieme e pubblichiamo il sito online pronto a ricevere clienti.",
      },
    ],
    faqs: [
      {
        question: "Cosa serve per iniziare la realizzazione del mio sito web?",
        answer:
          "Basta una breve chiamata o un messaggio su WhatsApp per capire il tuo servizio, il tuo target e quali contenuti (logo, foto, testi o contatti) vuoi inserire. Se non hai tutto pronto, ti aiutiamo a strutturare i testi.",
      },
      {
        question: "Il prezzo da 400€ vale per qualsiasi sito vetrina?",
        answer:
          "Sì, la fascia da 400€ copre il Sito Web Vetrina completo e pronto in 72 ore. Se hai bisogno di molte pagine verticali, pagamenti online, prenotazioni o funzioni personalizzate prepariamo un preventivo su misura.",
      },
      {
        question: "Il sito sarà modificabile e scalabile nel tempo?",
        answer:
          "Assolutamente sì. Puoi aggiungere nuove pagine, servizi o attivare un piano di manutenzione e SEO continua in qualsiasi momento.",
      },
    ],
  },
  "manutenzione-siti-web": {
    slug: "manutenzione-siti-web",
    name: "Manutenzione Siti Web",
    shortTitle: "Manutenzione",
    metaTitle: "Manutenzione e Gestione Siti Web Professionale",
    metaDescription:
      "Servizio di manutenzione siti web: monitoraggio continuo 24/7, aggiornamenti, sicurezza, backup e piccole modifiche rapide per mantenere il sito veloce e protetto.",
    keywords: [
      "manutenzione siti web",
      "assistenza siti web",
      "aggiornamento sito web",
      "sicurezza siti web",
    ],
    h1: "Manutenzione Siti Web: Sicurezza, Aggiornamenti e Supporto",
    badge: "Su preventivo · Monitoraggio 24/7",
    intro:
      "Un sito lento, non aggiornato o non sicuro fa perdere clienti e posizioni su Google. Ci occupiamo noi della salute tecnica del tuo sito, degli aggiornamenti e delle piccole modifiche quotidiane.",
    priceLabel: "Piano mensile su preventivo",
    deliveryNote: "Interventi rapidi su richiesta",
    benefits: [
      "Monitoraggio uptime e controllo costante per prevenire interruzioni o errori.",
      "Aggiornamenti di sistema, dipendenze e librerie per evitare vulnerabilità.",
      "Backup regolari e verifica del corretto funzionamento di form e contatti.",
      "Modifiche rapide a testi, immagini, prezzi o nuove sezioni senza dover imparare pannelli complessi.",
    ],
    deliverables: [
      "Monitoraggio attivo dello stato del sito e dei certificati SSL",
      "Aggiornamenti periodici di sicurezza e manutenzione tecnica",
      "Backup programmati e ripristino rapido in caso di imprevisti",
      "Verifica funzionamento moduli contatti, email e link principali",
      "Pacchetto interventi per aggiornamento testi, foto e offerte",
      "Supporto diretto via email e WhatsApp",
    ],
    steps: [
      {
        title: "1. Check-up Tecnico",
        description:
          "Analizziamo lo stato attuale di hosting, sicurezza, velocità e dipendenze del sito.",
      },
      {
        title: "2. Messa in Sicurezza & Backup",
        description:
          "Attiviamo il monitoraggio continuo, i backup e risolviamo eventuali criticità presenti.",
      },
      {
        title: "3. Gestione Continua",
        description:
          "Applichiamo aggiornamenti periodici e gestiamo le modifiche che ci segnali in tempi rapidi.",
      },
    ],
    faqs: [
      {
        question: "Fate manutenzione anche su siti che non avete sviluppato voi?",
        answer:
          "Sì, possiamo prendere in carico siti esistenti dopo una breve verifica tecnica preliminare per capire architettura e hosting utilizzati.",
      },
      {
        question: "Quanto costa il servizio di manutenzione?",
        answer:
          "Ogni piano è formulato su preventivo in base alla complessità del sito e alla frequenza di modifiche o aggiornamenti di cui hai bisogno.",
      },
      {
        question: "Cosa rientra nelle piccole modifiche incluse?",
        answer:
          "Aggiornamento di orari, prezzi, numeri di telefono, sostituzione foto del portfolio, nuovi testi o aggiunta di piccoli banner promozionali.",
      },
    ],
  },
  "ottimizzazione-seo": {
    slug: "ottimizzazione-seo",
    name: "Ottimizzazione SEO",
    shortTitle: "Ottimizzazione SEO",
    metaTitle: "Ottimizzazione SEO e Posizionamento Google per Siti Web",
    metaDescription:
      "Consulenza e ottimizzazione SEO tecnica, on-page, Local SEO e visibilità sui motori AI (LLM) per far trovare il tuo sito su Google dai clienti giusti.",
    keywords: [
      "ottimizzazione SEO",
      "posizionamento Google",
      "consulenza SEO Roma",
      "SEO tecnica",
      "visibilità motori AI",
    ],
    h1: "Ottimizzazione SEO per Scalare Google e Ricerche AI",
    badge: "Su preventivo · SEO & AI Search",
    intro:
      "Avere un bel sito non basta se nessuno lo trova. Analizziamo parole chiave, concorrenti e struttura tecnica per portare traffico qualificato da Google e dai nuovi assistenti di ricerca AI.",
    priceLabel: "Audit & piano SEO su preventivo",
    deliveryNote: "Report periodici su posizionamento e traffico",
    benefits: [
      "Ricerca keyword ad alto intento commerciale per attirare chi sta cercando davvero il tuo servizio.",
      "Ottimizzazione tecnica completa: Core Web Vitals, canonical, sitemap, robots e dati strutturati JSON-LD.",
      "Local SEO mirata su città e area di servizio per attività locali e professionisti.",
      "Strutturazione contenuti e file llms.txt per massimizzare la comprensione da parte dei motori AI.",
    ],
    deliverables: [
      "Audit SEO tecnico e analisi dei principali competitor di settore",
      "Ottimizzazione titoli, meta description, heading (H1-H3) e testi on-page",
      "Implementazione Schema.org (LocalBusiness, Service, FAQPage, Breadcrumb)",
      "Ottimizzazione velocità immagini e pulizia link interni / redirect",
      "Setup file llms.txt e configurazione crawler per AI Search",
      "Configurazione Google Search Console e monitoraggio risultati",
    ],
    steps: [
      {
        title: "1. Analisi & Keyword Research",
        description:
          "Studiamo il tuo sito, i competitor e le ricerche reali dei tuoi potenziali clienti.",
      },
      {
        title: "2. Ottimizzazione Tecnica & On-Page",
        description:
          "Sistemiamo codice, velocità, metadati, dati strutturati e pagine di servizio dedicate.",
      },
      {
        title: "3. Monitoraggio & Crescita",
        description:
          "Seguiamo impression, clic e posizionamenti con report periodici e affinamenti continui.",
      },
    ],
    faqs: [
      {
        question: "Dopo quanto tempo si vedono i risultati della SEO?",
        answer:
          "Le correzioni tecniche migliorano l'indicizzazione già nelle prime settimane, mentre il posizionamento organico su parole chiave competitive cresce progressivamente nei mesi successivi.",
      },
      {
        question: "Ottimizzate anche per ricerche locali (es. su Roma)?",
        answer:
          "Sì, la Local SEO (pagine geografiche dedicate, dati strutturati locali, coerenza contatti e guida per Google Business Profile) è uno dei modi più rapidi per generare contatti locali.",
      },
      {
        question: "Cosa c'entra l'ottimizzazione per gli LLM (ChatGPT, Gemini, Perplexity)?",
        answer:
          "Sempre più utenti cercano professionisti chiedendo agli assistenti AI. Dati strutturati chiari, FAQ ben scritte e file come llms.txt permettono ai motori AI di citare e consigliare con precisione i tuoi servizi.",
      },
    ],
  },
};

export const NICHES_DATA: Record<string, NicheData> = {
  "siti-web-personal-trainer": {
    slug: "siti-web-personal-trainer",
    name: "Siti Web per Personal Trainer",
    shortTitle: "Personal Trainer",
    metaTitle: "Siti Web per Personal Trainer e Fitness Coach da 400€",
    metaDescription:
      "Realizzazione siti web per personal trainer, fitness coach e studi boutique. Presenta programmi, recensioni e raccogli prenotazioni o pagamenti online in 72 ore.",
    keywords: [
      "sito web personal trainer",
      "creazione sito fitness coach",
      "landing page personal trainer",
      "sito web palestra boutique",
    ],
    h1: "Siti Web per Personal Trainer e Fitness Coach",
    badge: "Settore Fitness · Da 400€ in 72h",
    intro:
      "Trasforma i visitatori e i follower social in clienti paganti con un sito web professionale per personal trainer: chiaro sui tuoi percorsi di allenamento, veloce su mobile e pronto per prenotazioni e coaching online.",
    image: "/MiaPersonalTrainer.png",
    imageAlt: "Sito web professionale per personal trainer realizzato da SitoOra",
    secondaryImage: "/Personal-trainer-mockup.png",
    secondaryImageAlt: "Mockup landing page per fitness coach e allenamento online",
    liveExample: {
      name: "Mia Personal Trainer Boutique",
      url: "https://miapersonaltrainer.it/",
      summary:
        "Progetto reale live realizzato da SitoOra con gestione pagamenti e prenotazione lezioni online.",
    },
    features: [
      "Sezione percorsi e pacchetti (1-to-1, coaching online, pacchetti mensili)",
      "Integrazione rapida con WhatsApp o calendario per prenotare la consulenza iniziale",
      "Predisposizione per gestione pagamenti o aree dedicate ai clienti",
      "Galleria trasformazioni, certificazioni e testimonianze per aumentare la fiducia",
      "Ottimizzazione SEO locale per farti trovare da chi cerca un personal trainer nella tua città",
    ],
    benefits: [
      "Smetti di dipendere solo dall'algoritmo dei social per acquisire nuovi clienti.",
      "Comunica subito autorevolezza e metodo di lavoro con un design premium.",
      "Online in 72 ore per il sito vetrina a partire da 400€, oppure su misura con pagamenti integrati.",
    ],
    faqs: [
      {
        question: "Posso integrare prenotazioni o pagamenti nel sito da personal trainer?",
        answer:
          "Sì. Nel pacchetto vetrina da 400€ colleghiamo subito WhatsApp e form contatti (o il tuo link Calendly/Stripe). Per portali con pagamenti e gestione lezioni integrata come Mia Personal Trainer Boutique realizziamo una soluzione su preventivo.",
      },
      {
        question: "In quanto tempo posso avere il mio sito da coach online?",
        answer:
          "Per un sito vetrina o landing page professionale bastano 72 ore dalla raccolta di foto, biografia e pacchetti.",
      },
    ],
  },
  "siti-web-dentisti": {
    slug: "siti-web-dentisti",
    name: "Siti Web per Studi Dentistici",
    shortTitle: "Studi Dentistici",
    metaTitle: "Siti Web per Dentisti e Studi Odontoiatrici da 400€",
    metaDescription:
      "Realizzazione siti web per dentisti e studi odontoiatrici: design rassicurante, schede trattamenti, presentazione team medico e richiesta appuntamento rapida.",
    keywords: [
      "sito web dentista",
      "sito web studio dentistico",
      "realizzazione sito odontoiatra",
      "web design clinica dentale",
    ],
    h1: "Siti Web per Dentisti e Studi Odontoiatrici",
    badge: "Settore Medicale · Da 400€ in 72h",
    intro:
      "I pazienti scelgono lo studio dentistico anche dalla fiducia che trasmette online. Realizziamo siti chiari, rassicuranti e ottimizzati per ricerche locali, con accesso immediato a trattamenti e contatti.",
    image: "/dentista-mockup.png",
    imageAlt: "Mockup sito web professionale per studio dentistico e odontoiatrico",
    features: [
      "Pagine o sezioni chiare per prestazioni (igiene, implantologia, ortodonzia, estetica dentale)",
      "Presentazione del team medico, strumentazione e standard di igiene dello studio",
      "Pulsanti ben visibili per richiesta appuntamento via telefono, form o WhatsApp",
      "Mappa, orari dello studio e struttura Local SEO per farti trovare nel tuo quartiere o città",
      "Informativa privacy conforme e caricamento ultra rapido su mobile",
    ],
    benefits: [
      "Trasmetti professionalità, pulizia e affidabilità fin dal primo sguardo.",
      "Riduci le telefonate ripetitive grazie a informazioni chiare su orari, sede e prestazioni.",
      "Posizionamento mirato per chi cerca un dentista nella tua zona.",
    ],
    faqs: [
      {
        question: "Il sito aiuta lo studio a farsi trovare su Google Maps e nelle ricerche locali?",
        answer:
          "Sì, strutturiamo titoli, dati strutturati locali (NAP: nome, indirizzo, telefono) e pagine prestazioni in modo coerente per supportare la visibilità locale dello studio.",
      },
      {
        question: "Quanto costa il sito per uno studio dentistico?",
        answer:
          "Un sito vetrina completo per lo studio parte da 400€ ed è pronto in 72 ore. Se desideri pagine dedicate per ogni singolo trattamento o più sedi prepariamo un preventivo personalizzato.",
      },
    ],
  },
  "siti-web-centri-estetici": {
    slug: "siti-web-centri-estetici",
    name: "Siti Web per Centri Estetici",
    shortTitle: "Centri Estetici",
    metaTitle: "Siti Web per Centri Estetici e Saloni Beauty da 400€",
    metaDescription:
      "Creazione siti web eleganti per centri estetici, saloni beauty e spa. Listino trattamenti, offerte, galleria fotografica e prenotazione rapida via WhatsApp.",
    keywords: [
      "sito web centro estetico",
      "sito web salone di bellezza",
      "creazione sito beauty",
      "landing page centro estetico",
    ],
    h1: "Siti Web per Centri Estetici e Saloni Beauty",
    badge: "Settore Beauty · Da 400€ in 72h",
    intro:
      "Valorizza l'atmosfera del tuo centro estetico con un sito elegante, curato nei dettagli visivi e studiato per portare nuove prenotazioni di trattamenti viso, corpo e pacchetti benessere.",
    image: "/beauty-mockup.png",
    imageAlt: "Mockup sito web elegante per centro estetico e salone di bellezza",
    secondaryImage: "/beauty-mockup2.png",
    secondaryImageAlt: "Design alternativo per sito web centro estetico e spa",
    features: [
      "Estetica raffinata e coerente con la palette e l'immagine del tuo salone",
      "Catalogo trattamenti chiaro con durate, benefici e listino prezzi trasparente",
      "Bottone diretto WhatsApp e form per prenotare sedute, consulenze o gift card",
      "Esperienza mobile-first pensata per chi arriva da Instagram, TikTok o Google",
      "Ottimizzazione SEO per ricerche locali sui trattamenti più richiesti",
    ],
    benefits: [
      "Distinguiti dai competitor con un'immagine curata e moderna.",
      "Converti il traffico social in appuntamenti reali senza commissioni di portali terzi.",
      "Aggiornamenti rapidi quando lanci promozioni stagionali o nuovi macchinari.",
    ],
    faqs: [
      {
        question: "Posso collegare il sito al mio gestionale prenotazioni o a WhatsApp?",
        answer:
          "Sì, possiamo collegare direttamente la tua chat WhatsApp precompilata oppure integrare il link/widget del tuo gestionale di prenotazione esistente.",
      },
      {
        question: "Quanto tempo serve per pubblicare il sito del centro estetico?",
        answer:
          "Con il pacchetto vetrina da 400€, una volta ricevute foto e listino trattamenti, andiamo online in 72 ore.",
      },
    ],
  },
  "siti-web-ncc": {
    slug: "siti-web-ncc",
    name: "Siti Web per NCC e Transfer",
    shortTitle: "Servizi NCC",
    metaTitle: "Siti Web per NCC, Transfer Aeroportuali e Auto con Conducente",
    metaDescription:
      "Realizzazione siti web per servizi NCC (Noleggio Con Conducente) e transfer privati. SEO locale, richiesta preventivo veloce e contatto diretto WhatsApp.",
    keywords: [
      "sito web NCC",
      "realizzazione sito noleggio con conducente",
      "SEO per NCC",
      "sito web transfer aeroporto",
    ],
    h1: "Siti Web per NCC e Transfer Privati",
    badge: "Settore Mobilità · Da 400€ in 72h",
    intro:
      "Nel settore NCC la velocità di risposta e la presenza su Google fanno la differenza. Creiamo siti web orientati alla richiesta immediata di transfer aeroportuali, tour privati e servizi business.",
    image: "/mastefNCC.png",
    imageAlt: "Sito web Mastef NCC Roma realizzato da SitoOra per servizio NCC",
    liveExample: {
      name: "Mastef NCC Roma",
      url: "https://mastefnccroma.it/",
      summary:
        "Progetto reale live sviluppato e ottimizzato SEO da SitoOra per servizio NCC a Roma.",
    },
    features: [
      "Struttura chiara per tratte principali (aeroporti, stazioni, porti, tour e disposizione oraria)",
      "Vetrina parco auto con foto reali dei veicoli e capacità passeggeri/bagagli",
      "Richiesta preventivo rapida e pulsante WhatsApp immediato per clienti italiani e stranieri",
      "Ottimizzazione SEO locale su tratte e città chiave per intercettare prenotazioni dirette",
      "Caricamento istantaneo da smartphone per viaggiatori in movimento",
    ],
    benefits: [
      "Ricevi prenotazioni dirette evitando di pagare alte commissioni agli intermediari.",
      "Progetto già validato sul campo con siti NCC live e posizionati.",
      "Online in 72 ore da 400€ per iniziare subito a raccogliere richieste.",
    ],
    faqs: [
      {
        question: "Il sito per NCC può essere realizzato anche con modulo preventivo tratte o multilingua?",
        answer:
          "Sì. Il sito vetrina da 400€ include già form di richiesta preventivo e WhatsApp diretto. Per preventivatori avanzati per tratta o versioni multilingua prepariamo una quotazione su misura.",
      },
      {
        question: "Come aiutate un servizio NCC a farsi trovare su Google?",
        answer:
          "Ottimizziamo struttura, meta tag, velocità e contenuti mirati alle tratte più cercate (es. transfer aeroporto, NCC città), proprio come fatto per Mastef NCC Roma.",
      },
    ],
  },
};

export const ROMA_LOCAL_DATA = {
  metaTitle: "Realizzazione Siti Web Roma | Siti Professionali in 72h da 400€",
  metaDescription:
    "Agenzia creazione siti web a Roma e in tutta Italia. Siti vetrina da 400€ online in 72 ore, siti business su misura, manutenzione e ottimizzazione SEO locale.",
  keywords: [
    "realizzazione siti web Roma",
    "creazione siti web Roma",
    "agenzia web Roma",
    "web designer Roma",
    "sviluppo siti web Roma",
    "SEO Roma",
  ],
  h1: "Realizzazione Siti Web a Roma (e in tutta Italia)",
  badge: "Base a Roma · Attivi in tutta Italia",
  intro:
    "Cerchi un partner rapido e trasparente per la realizzazione del tuo sito web a Roma? SitoOra progetta siti professionali, veloci e ottimizzati SEO a partire da 400€, online in 72 ore. Seguiamo attività locali a Roma e clienti in tutta Italia.",
  highlights: [
    {
      title: "Siti Web per Attività di Roma",
      description:
        "Studi medici, centri estetici, personal trainer, ristoranti, artigiani e servizi NCC su Roma e provincia: progettiamo pagine pensate per farti trovare da chi cerca nella tua zona.",
    },
    {
      title: "Online in 72 Ore da 400€",
      description:
        "Niente attese di mesi né preventivi poco chiari: per il sito vetrina partiamo da 400€ con consegna in 72 ore e processo guidato passo dopo passo.",
    },
    {
      title: "Esperienza Reale sul Territorio",
      description:
        "Abbiamo già realizzato e ottimizzato SEO progetti reali romani come Mastef NCC Roma, oltre a clienti attivi in tutta Italia.",
    },
  ],
  faqs: [
    {
      question: "Possiamo incontrarci o fare una call di allineamento per un progetto su Roma?",
      answer:
        "Certamente: lavoriamo con sede a Roma e gestiamo in modo rapido call conoscitive, allineamento grafico e supporto diretto via telefono o WhatsApp per clienti di Roma, Lazio e di tutta Italia.",
    },
    {
      question: "Quanto costa realizzare un sito web per un'attività a Roma?",
      answer:
        "Un sito web vetrina professionale parte da 400€ ed è pronto in 72 ore. Progetti più ampi, e-commerce o piani continuativi di Local SEO vengono quotati su preventivo.",
    },
    {
      question: "Includete anche la Local SEO per apparire su Google a Roma?",
      answer:
        "Ogni sito include la base SEO tecnica e i dati strutturati locali (Schema.org). Per chi vuole posizionarsi su parole chiave locali competitive offriamo il percorso dedicato di Ottimizzazione SEO.",
    },
  ] as FaqItem[],
};
