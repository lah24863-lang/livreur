import Link from "next/link";
import type { Restaurant } from "@/data/catalog";

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Link
      href={`/restaurants/${restaurant.slug}`}
      className="overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_18px_40px_rgba(236,76,26,0.12)]"
    >
      <div className="h-36 bg-gradient-to-br from-orange-500 via-orange-400 to-red-500" />
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900">{restaurant.name}</h3>
          <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 uppercase tracking-wider">
            {restaurant.location}
          </span>
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-600">{restaurant.description}</p>
        <p className="mt-5 text-sm font-semibold text-orange-600">View Menu →</p>
      </div>
    </Link>
  );
}
