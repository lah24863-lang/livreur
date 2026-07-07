import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Shopping Delivery in Marrakech",
  description: "Online shopping delivery from your favorite stores in Marrakech.",
};

export default function ShoppingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHero
        eyebrow="SHOPPING"
        title="Shopping delivery service"
        description="From fashion to electronics, everything you love delivered to your door."
        badge="Same-day delivery available"
        tone="orange"
        actions={[{ href: "/#categories", label: "Start shopping", primary: true }, { href: "/contact", label: "Help & support" }]}
      />
    </div>
  );
}
