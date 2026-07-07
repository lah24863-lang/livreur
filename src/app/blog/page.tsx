import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { blogPosts } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides et conseils pour commander plus facilement à Marrakech.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Blog"
        title="Guides et bonnes adresses"
        description="Des articles pratiques pour trouver les meilleures options de livraison autour de Marrakech."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article key={post.slug} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-medium text-emerald-600">{post.category}</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">{post.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{post.description}</p>
            <p className="mt-6 text-sm font-semibold text-slate-900">{post.readingTime}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
