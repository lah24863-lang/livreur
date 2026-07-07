import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "À propos",
  description: "Découvrez l’histoire et la mission de Saad Delivery à Marrakech.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHero
        eyebrow="À propos"
        title="Votre partenaire livraison de confiance"
        description="Saad Delivery accompagne les habitants, touristes et entreprises de Marrakech avec une expérience rapide, simple et orientée WhatsApp pour les repas, courses, fleurs et documents."
        badge="Service local, humain et fiable"
        tone="emerald"
      />
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {[
          { title: "Disponible 24/7", description: "Des commandes rapides à toute heure du jour et de la nuit." },
          { title: "Paiement simple", description: "Validation directe par WhatsApp pour une expérience sans friction." },
          { title: "Couverture locale", description: "Des quartiers centraux aux zones plus éloignées, avec des réponses claires." },
        ].map((item) => (
          <div key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
            <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
