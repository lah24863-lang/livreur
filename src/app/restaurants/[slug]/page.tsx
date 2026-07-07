import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { getProductsByRestaurant, getRestaurantBySlug, restaurants } from "@/data/catalog";

export function generateStaticParams() {
  return restaurants.map((restaurant) => ({ slug: restaurant.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);

  if (!restaurant) {
    return { title: "Restaurant introuvable" };
  }

  return {
    title: restaurant.name,
    description: restaurant.description,
  };
}

export default async function RestaurantPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);

  if (!restaurant) {
    notFound();
  }

  const products = getProductsByRestaurant(restaurant.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-gradient-to-br from-orange-500 via-orange-400 to-red-500 p-8 shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-wider text-white/90">{restaurant.location}</p>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl text-white">{restaurant.name}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-white/90">{restaurant.description}</p>
      </div>

      <div className="mt-12">
        <SectionHeading
          eyebrow="MENU"
          title="Order easily from this restaurant"
          description="Each item is designed to be simple to select and confirm via WhatsApp."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
