import type { Metadata } from "next";
import { RestaurantCard } from "@/components/restaurant-card";
import { SectionHeading } from "@/components/section-heading";
import { restaurants } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Restaurants",
  description: "Parcourez les meilleurs restaurants et adresses de livraison à Marrakech.",
};

export default function RestaurantsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Restaurants"
        title="Livraison de restaurants à Marrakech"
        description="Découvrez les établissements disponibles pour une commande rapide et simple."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.slug} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}
