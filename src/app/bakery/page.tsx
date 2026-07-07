import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Bakery Delivery in Marrakech",
  description: "Fresh baked goods and pastries delivered warm to your home.",
};

export default function BakeryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHero
        eyebrow="BAKERY"
        title="Fresh bakery delivery"
        description="Hot pastries, breads and desserts baked fresh daily and delivered warm."
        badge="Order before 8 PM for morning delivery"
        tone="orange"
        actions={[{ href: "/#categories", label: "Order now", primary: true }, { href: "/contact", label: "Custom orders" }]}
      />
    </div>
  );
}
