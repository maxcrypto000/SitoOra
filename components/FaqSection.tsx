import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/seo-data";

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FaqItem[];
}

export default function FaqSection({
  title = "Domande Frequenti",
  subtitle = "Risposte rapide su prezzi, tempi di consegna in 72 ore, manutenzione e ottimizzazione SEO.",
  faqs,
}: FaqSectionProps) {
  return (
    <section className="py-20 px-4 md:px-12 max-w-4xl mx-auto relative z-10">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          {title}
        </h2>
        <p className="text-neutral-400 text-lg">{subtitle}</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-2xl bg-neutral-900/50 border border-white/10 open:border-blue-500/40 px-6 py-5 transition-colors"
          >
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-left font-semibold text-lg text-white">
              <span>{faq.question}</span>
              <ChevronDown
                size={20}
                className="text-neutral-400 shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:text-blue-400"
              />
            </summary>
            <p className="mt-4 text-neutral-300 leading-relaxed text-base">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
