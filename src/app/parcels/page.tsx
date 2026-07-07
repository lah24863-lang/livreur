import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Parcels & Courier Delivery",
  description: "Send and receive parcels safely with fast courier service in Marrakech.",
};

export default function ParcelsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHero
        eyebrow="PARCELS & COURIER"
        title="Reliable parcel delivery"
        description="Send packages safely with tracking and fast delivery across Marrakech."
        badge="Insured parcels up to 10,000 DH"
        tone="orange"
        actions={[{ href: "/#categories", label: "Send a parcel", primary: true }, { href: "/contact", label: "Track package" }]}
      />
    </div>
  );
}
