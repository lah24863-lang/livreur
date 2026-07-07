"use client";

import type { Product } from "@/data/catalog";
import { useCart } from "@/features/cart/cart-context";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-bold text-slate-900">{product.title}</h3>
        {product.featured ? (
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-700 whitespace-nowrap">
            Popular
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-sm leading-6 text-slate-600">{product.description}</p>
      <button
        type="button"
        onClick={() =>
          addItem({
            id: product.slug,
            title: product.title,
            restaurantName: product.restaurantSlug,
            quantity: 1,
          })
        }
        className="mt-5 w-full rounded-full bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-orange-700 shadow-lg shadow-orange-600/20"
      >
        Add to Cart
      </button>
    </article>
  );
}
