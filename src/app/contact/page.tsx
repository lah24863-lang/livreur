import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez l’équipe Livraison Marrakech pour vos commandes ou questions.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHero
        eyebrow="Contact"
        title="Besoin d’aide ?"
        description="Nous sommes disponibles pour vous aider à trouver la meilleure option de livraison à Marrakech."
        badge="Réponse rapide sur WhatsApp"
        tone="emerald"
      />
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
          <p className="font-semibold text-slate-900">WhatsApp</p>
          <a href="https://wa.me/212708561113" className="mt-2 block text-emerald-600">+212 708 561113</a>
        </div>
        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
          <p className="font-semibold text-slate-900">Email</p>
          <p className="mt-2 text-slate-600">hello@livraisons-marrakech.com</p>
        </div>
      </div>
    </div>
  );
}
