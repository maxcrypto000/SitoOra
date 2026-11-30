"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Target, Zap } from "lucide-react";

export default function ChiSiamoContent() {
  const features = [
    {
      icon: Users,
      title: "Chi Siamo",
      description:
        "Siamo un team di sviluppatori, designer ed esperti SEO appassionati del web. La nostra missione è trasformare idee in progetti digitali concreti e redditizi.",
    },
    {
      icon: Target,
      title: "Il Nostro Obiettivo",
      description:
        "Vogliamo rendere il web professionale accessibile a tutte le aziende e professionisti, fornendo siti veloci, moderni e ottimizzati per convertire i visitatori in clienti.",
    },
    {
      icon: Zap,
      title: "Il Nostro Metodo",
      description:
        "Lavoriamo a stretto contatto con te: dalla chiamata iniziale al lancio in 72 ore per i siti vetrina, fino alla manutenzione continua e alla crescita SEO.",
    },
  ];

  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />

      <div className="text-center mb-16 relative z-10 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-white">
          La mente dietro{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">
            SitoOra
          </span>
        </h1>
        <p className="text-lg md:text-xl text-neutral-400">
          Un&apos;agenzia web nata a Roma e operativa in tutta Italia con uno
          scopo chiaro: costruire siti web veloci, curati e pronti a generare
          contatti reali per il tuo business.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10 w-full">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
            className="p-8 rounded-3xl bg-neutral-900/40 backdrop-blur-md border border-neutral-800/50 hover:border-violet-500/50 transition-colors"
          >
            <div className="w-12 h-12 bg-neutral-800 rounded-xl flex items-center justify-center mb-6 text-violet-400">
              <feature.icon size={24} />
            </div>
            <h2 className="text-xl font-bold mb-3 text-white">
              {feature.title}
            </h2>
            <p className="text-neutral-400 leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap justify-center gap-4 relative z-10">
        <Link
          href="/servizi"
          className="px-7 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all"
        >
          Esplora i Servizi
        </Link>
        <Link
          href="/contatti"
          className="px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all"
        >
          Inizia il Tuo Progetto
        </Link>
      </div>
    </main>
  );
}
