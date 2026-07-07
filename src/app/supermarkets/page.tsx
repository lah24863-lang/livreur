import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Supermarkets Delivery in Marrakech",
  description: "Grocery shopping delivered to your doorstep in 30-60 minutes across Marrakech.",
};

export default function SupermarketsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHero
        eyebrow="SUPERMARKETS"
        title="Grocery delivery in Marrakech"
        description="Fresh groceries, everyday essentials and more delivered fast to your door."
        badge="Fast checkout via WhatsApp"
        tone="orange"
        actions={[{ href: "/#categories", label: "Shop now", primary: true }, { href: "/contact", label: "Contact us" }]}
      />
    </div>
  );
}
