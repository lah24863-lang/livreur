import type { Metadata } from "next";
import { CategoryCard } from "@/components/category-card";
import { SectionHeading } from "@/components/section-heading";
import { categories } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Catégories",
  description: "Découvrez toutes les catégories de livraison à Marrakech : restaurants, pharmacie, courses et plus encore.",
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Catégories"
        title="Toutes les commandes à portée de main"
        description="Choisissez une catégorie et passez rapidement votre commande depuis Marrakech."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </div>
  );
}
