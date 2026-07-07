import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Document Delivery Service",
  description: "Fast and secure document delivery service for businesses in Marrakech.",
};

export default function DocumentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHero
        eyebrow="DOCUMENTS"
        title="Secure document delivery"
        description="Fast, confidential delivery of important documents with full tracking."
        badge="Signature confirmation included"
        tone="orange"
        actions={[{ href: "/#categories", label: "Send documents", primary: true }, { href: "/contact", label: "Corporate rates" }]}
      />
    </div>
  );
}
