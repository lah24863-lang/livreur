import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/section-heading";
import { areas, getAreaBySlug } from "@/data/catalog";

export function generateStaticParams() {
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);

  if (!area) {
    return { title: "Zone introuvable" };
  }

  return {
    title: area.name,
    description: area.description,
  };
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);

  if (!area) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">Zone couverte</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">Livraison {area.name}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">{area.description}</p>
        <p className="mt-4 text-sm font-semibold text-slate-900">{area.subtitle}</p>
      </div>

      <div className="mt-12">
        <SectionHeading
          eyebrow="SEO local"
          title="Un contenu conçu pour le référencement local"
          description="Chaque page d’aire apporte du contexte utile pour les recherches de livraison autour de Marrakech."
        />
      </div>
    </div>
  );
}
