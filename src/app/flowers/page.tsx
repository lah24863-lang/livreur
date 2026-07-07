import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Flowers Delivery in Marrakech",
  description: "Fresh flowers and beautiful arrangements delivered same-day in Marrakech.",
};

export default function FlowersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHero
        eyebrow="FLOWERS"
        title="Fresh flowers delivered daily"
        description="Beautiful flower arrangements for every occasion, delivered same-day across Marrakech."
        badge="Order via WhatsApp for custom arrangements"
        tone="orange"
        actions={[{ href: "/#categories", label: "Send flowers", primary: true }, { href: "/contact", label: "Custom order" }]}
      />
    </div>
  );
}
