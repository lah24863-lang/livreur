import Link from "next/link";
import { categories } from "@/data/catalog";

export function CategoryPills() {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {categories.slice(0, 5).map((category) => (
        <Link
          key={category.slug}
          href={`/categories/${category.slug}`}
          className="flex flex-col items-center gap-2 flex-shrink-0 rounded-2xl border border-slate-200 bg-white p-4 text-center text-xs font-medium text-slate-900 transition hover:border-slate-300 hover:shadow-sm min-w-max"
        >
          <span className="text-2xl">{category.emoji}</span>
          <span className="max-w-xs">{category.title}</span>
        </Link>
      ))}
      <Link
        href="/categories"
        className="flex flex-col items-center justify-center gap-2 flex-shrink-0 rounded-2xl border border-slate-200 bg-white p-4 text-center text-xs font-medium text-slate-900 transition hover:border-slate-300 hover:shadow-sm min-w-max"
      >
        <span className="text-2xl">⋯</span>
        <span>Voir tout</span>
      </Link>
    </div>
  );
}
