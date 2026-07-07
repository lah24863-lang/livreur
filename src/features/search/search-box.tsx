"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import { getSearchResults } from "@/data/catalog";

export function SearchBox() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => getSearchResults(query), [query]);

  return (
    <div className="relative w-full max-w-2xl">
      <label htmlFor="site-search" className="sr-only">
        Rechercher un restaurant, produit ou catégorie
      </label>
      <div className="flex items-center rounded-full border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <Search className="mr-3 h-5 w-5 text-slate-400" />
        <input
          id="site-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Rechercher restaurants, pharmacies, produits..."
          className="w-full border-none bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
      </div>
      {query ? (
        <div className="absolute left-0 right-0 z-20 mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
          {results.length === 0 ? (
            <p className="px-2 py-3 text-sm text-slate-600">Aucun résultat pour cette recherche.</p>
          ) : (
            <ul className="space-y-2">
              {results.slice(0, 6).map((result) => {
                const href =
                  "name" in result
                    ? `/restaurants/${result.slug}`
                    : "restaurantSlug" in result
                      ? `/restaurants/${result.restaurantSlug}`
                      : `/categories/${result.slug}`;
                const label = "name" in result ? result.name : result.title;

                return (
                  <li key={`${result.slug}-${"name" in result ? "restaurant" : "item"}`}>
                    <Link href={href} className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-slate-50">
                      <span className="text-sm font-medium text-slate-900">{label}</span>
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{result.slug}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
