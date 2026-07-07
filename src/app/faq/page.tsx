import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { faqItems } from "@/data/catalog";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Consultez les réponses aux questions fréquentes sur la livraison à Marrakech.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHero
        eyebrow="FAQ"
        title="Questions fréquentes"
        description="Tout ce qu’il faut savoir pour commander rapidement et sereinement."
        badge="Réponses claires et utiles"
        tone="emerald"
      />
      <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:p-8">
        <div className="space-y-4">
          {faqItems.map((item) => (
            <details key={item.question} className="rounded-2xl border border-slate-200 p-5">
              <summary className="cursor-pointer text-base font-semibold text-slate-900">{item.question}</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
