import Link from "next/link";
import type { Category } from "@/data/catalog";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_18px_40px_rgba(236,76,26,0.12)]"
    >
      <div className={`inline-flex rounded-2xl bg-gradient-to-br ${category.accent} p-4 text-3xl`}>
        {category.emoji}
      </div>
      <h3 className="mt-5 text-lg font-bold text-slate-900">{category.title}</h3>
      <p className="mt-2 text-xs leading-5 text-slate-600">{category.description}</p>
      <p className="mt-5 text-sm font-semibold text-orange-600 transition group-hover:translate-x-1">Explore →</p>
    </Link>
  );
}
