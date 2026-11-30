"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Loader2, MessageCircle } from "lucide-react";
import { useState } from "react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  WHATSAPP_URL,
} from "@/lib/site-config";

export default function ContattiContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({
          type: "success",
          message:
            "Messaggio inviato con successo! Ti risponderemo al più presto.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message:
            data.message || "Si è verificato un errore durante l'invio.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Errore di connessione. Riprova più tardi.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background Animated Glows */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-600/20 blur-[130px] rounded-full mix-blend-screen pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-violet-600/20 blur-[130px] rounded-full mix-blend-screen pointer-events-none"
      />

      <div className="text-center mb-16 relative z-10 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-white">
          Iniziamo a{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">
            Collaborare
          </span>
        </h1>
        <p className="text-lg md:text-xl text-neutral-400">
          Hai bisogno di un sito web veloce da 400€ in 72 ore, di manutenzione o
          ottimizzazione SEO? Scrivici e ricevi un preventivo chiaro.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-5xl mx-auto relative z-10">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center space-y-7"
        >
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex items-center space-x-6 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex items-center justify-center text-blue-500 group-hover:text-violet-400 group-hover:border-violet-500/50 transition-all">
              <Mail size={28} />
            </div>
            <div>
              <p className="text-neutral-500 text-sm font-medium mb-1 uppercase tracking-wider">
                Email
              </p>
              <p className="text-white text-lg font-semibold group-hover:text-blue-400 transition-colors">
                {CONTACT_EMAIL}
              </p>
            </div>
          </a>

          <a
            href={`tel:${CONTACT_PHONE_E164}`}
            className="flex items-center space-x-6 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex items-center justify-center text-blue-500 group-hover:text-violet-400 group-hover:border-violet-500/50 transition-all">
              <Phone size={28} />
            </div>
            <div>
              <p className="text-neutral-500 text-sm font-medium mb-1 uppercase tracking-wider">
                Telefono
              </p>
              <p className="text-white text-lg font-semibold group-hover:text-blue-400 transition-colors">
                {CONTACT_PHONE_DISPLAY}
              </p>
            </div>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-6 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:border-emerald-400/60 transition-all">
              <MessageCircle size={28} />
            </div>
            <div>
              <p className="text-neutral-500 text-sm font-medium mb-1 uppercase tracking-wider">
                WhatsApp Diretto
              </p>
              <p className="text-emerald-300 text-lg font-semibold group-hover:text-emerald-200 transition-colors">
                Chatta ora su WhatsApp &rarr;
              </p>
            </div>
          </a>

          <Link
            href="/realizzazione-siti-web-roma"
            className="flex items-center space-x-6 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex items-center justify-center text-blue-500 group-hover:text-violet-400 group-hover:border-violet-500/50 transition-all">
              <MapPin size={28} />
            </div>
            <div>
              <p className="text-neutral-500 text-sm font-medium mb-1 uppercase tracking-wider">
                Sede &amp; Operatività
              </p>
              <p className="text-white text-lg font-semibold group-hover:text-blue-400 transition-colors">
                Roma, Italia · Operativi in tutta Italia
              </p>
            </div>
          </Link>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <form
            onSubmit={handleSubmit}
            className="p-8 rounded-3xl bg-neutral-900/40 backdrop-blur-md border border-neutral-800/50 flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-neutral-400"
                >
                  Nome
                </label>
                <input
                  required
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-xl bg-neutral-950/50 border border-neutral-800 focus:border-blue-500 outline-none text-white transition-colors"
                  placeholder="Mario Rossi"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-neutral-400"
                >
                  Email
                </label>
                <input
                  required
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-xl bg-neutral-950/50 border border-neutral-800 focus:border-blue-500 outline-none text-white transition-colors"
                  placeholder="mario@email.it"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-sm font-medium text-neutral-400"
              >
                Messaggio
              </label>
              <textarea
                required
                id="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="px-4 py-3 rounded-xl bg-neutral-950/50 border border-neutral-800 focus:border-blue-500 outline-none text-white transition-colors resize-none"
                placeholder="Descrivi brevemente la tua attività e il sito o servizio SEO di cui hai bisogno..."
              ></textarea>
            </div>

            {status.message && (
              <div
                className={`p-4 rounded-xl text-sm font-medium ${
                  status.type === "success"
                    ? "bg-green-500/10 text-green-400 border border-green-500/20"
                    : "bg-red-500/10 text-red-400 border border-red-500/20"
                }`}
              >
                {status.message}
              </div>
            )}

            <button
              disabled={isSubmitting}
              type="submit"
              className="w-full flex justify-center items-center gap-2 py-4 mt-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold rounded-xl shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Invio in corso...
                </>
              ) : (
                "Invia Messaggio"
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </main>
  );
}
