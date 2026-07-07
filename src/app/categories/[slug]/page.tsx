import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RestaurantCard } from "@/components/restaurant-card";
import { SectionHeading } from "@/components/section-heading";
import { categories, getCategoryBySlug, restaurants } from "@/data/catalog";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return { title: "Catégorie introuvable" };
  }

  return {
    title: category.title,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const matchingRestaurants = restaurants.filter((restaurant) => restaurant.categorySlug === category.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className={`rounded-[2rem] bg-gradient-to-br ${category.accent} p-8 text-white shadow-lg`}>
        <p className="text-sm font-semibold uppercase tracking-wider text-white/90">Category</p>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{category.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-white/90">{category.description}</p>
      </div>

      <div className="mt-12">
        <SectionHeading
          eyebrow="AVAILABLE PARTNERS"
          title="Discover the best providers"
          description="Find partners available for this category in Marrakech."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {matchingRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.slug} restaurant={restaurant} />
          ))}
        </div>
      </div>
    </div>
  );
}
