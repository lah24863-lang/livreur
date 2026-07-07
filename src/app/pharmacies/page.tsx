import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Pharmacies Delivery in Marrakech",
  description: "Get medicines, healthcare and essential products delivered quickly to your home in Marrakech.",
};

export default function PharmaciesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHero
        eyebrow="PHARMACIES"
        title="Pharmacy delivery in Marrakech"
        description="Medicines, healthcare products and essentials delivered quickly to your home 24/7."
        badge="Simple and secure ordering"
        tone="orange"
        actions={[{ href: "/#categories", label: "Browse categories", primary: true }, { href: "/contact", label: "Need help?" }]}
      />
    </div>
  );
}
