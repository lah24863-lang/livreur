import Link from "next/link";
import { CategoryCard } from "@/components/category-card";
import { ProductCard } from "@/components/product-card";
import { RestaurantCard } from "@/components/restaurant-card";
import { SectionHeading } from "@/components/section-heading";
import { areas, blogPosts, categories, faqItems, getFeaturedProducts, restaurants, trustPoints } from "@/data/catalog";
import { SearchBox } from "@/features/search/search-box";

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] items-start">
        {/* Left Column */}
        <div className="pt-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 mb-6">
            <div className="h-2 w-2 rounded-full bg-orange-600 animate-pulse" />
            <span className="text-sm font-semibold text-orange-600 uppercase tracking-wider">24/7 HOME DELIVERY</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900">
            Delivery in <span className="text-orange-600">Marrakech</span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            Your favourite restaurants, pharmacies, supermarkets and more, delivered fast to your door.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://wa.me/212708561113"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-600 hover:-translate-y-0.5"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-9.746 9.813c0 2.7.738 5.333 2.134 7.646L2.957 23.08l8.066-2.122a9.822 9.822 0 004.7 1.201h.005c5.487 0 9.96-4.479 9.98-9.979.015-2.607-.744-5.07-2.155-7.202-1.41-2.133-3.425-3.85-5.82-4.765-2.395-.914-5.031-.89-7.747.089zm0-2.452c3.159 0 6.253 1.232 8.52 3.428 2.266 2.197 3.518 5.15 3.518 8.242 0 6.552-5.338 11.89-11.893 11.89a11.815 11.815 0 01-5.675-1.438L1 24.9l2.89-8.414A11.738 11.738 0 011.135 11.866c0-6.552 5.338-11.89 11.893-11.89" />
              </svg>
              Order on WhatsApp
            </a>
            <Link
              href="/#categories"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-base font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Explore Categories
            </Link>
          </div>

          {/* Search */}
          <div className="mt-8">
            <SearchBox />
          </div>

          {/* Trust Badges */}
          <div className="mt-12 grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center text-center">
              <div className="text-3xl mb-2">⚡</div>
              <p className="text-sm font-semibold text-slate-900">Fast Delivery</p>
              <p className="text-xs text-slate-500 mt-1">30-60 min</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="text-3xl mb-2">✓</div>
              <p className="text-sm font-semibold text-slate-900">Trusted Partners</p>
              <p className="text-xs text-slate-500 mt-1">Verified stores</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="text-3xl mb-2">🎧</div>
              <p className="text-sm font-semibold text-slate-900">24/7 Support</p>
              <p className="text-xs text-slate-500 mt-1">We're here</p>
            </div>
          </div>
        </div>

        {/* Right Column - Illustration Placeholder */}
        <div className="hidden lg:block">
          <div className="rounded-[2rem] bg-gradient-to-br from-orange-400 via-orange-300 to-orange-200 p-8 min-h-96 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Placeholder for delivery scooter illustration */}
            <div className="text-center">
              <div className="text-7xl mb-4 animate-bounce">🛵</div>
              <p className="text-sm font-semibold text-orange-900">Delivery in Progress</p>
            </div>
            
            {/* Order Status Card */}
            <div className="absolute bottom-6 right-6 bg-white rounded-2xl shadow-lg p-4 max-w-xs">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-lg">🍕</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900">Your order is on the way</p>
                  <div className="flex items-center gap-1 mt-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <p className="text-xs text-slate-500">20 - 30 min</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Location Badge */}
            <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-lg p-3 max-w-xs">
              <div className="flex items-center gap-2">
                <span className="text-lg">📍</span>
                <div>
                  <p className="text-xs text-slate-500">Delivering to</p>
                  <p className="text-sm font-semibold text-slate-900">Guéliz, Marrakech</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories">
        <SectionHeading
          eyebrow="CATEGORIES"
          title="Find everything you need"
          description="From restaurants to pharmacies and daily groceries, every need is covered in Marrakech."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      {/* Restaurants Section */}
      <section>
        <SectionHeading
          eyebrow="RESTAURANTS"
          title="Places to order from today"
          description="From well-known chains to local boutiques, delivery remains simple, fast and reliable."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {restaurants.slice(0, 4).map((restaurant) => (
            <RestaurantCard key={restaurant.slug} restaurant={restaurant} />
          ))}
        </div>
      </section>

      {/* Popular Products Section */}
      <section>
        <SectionHeading
          eyebrow="POPULAR ITEMS"
          title="Dishes and services in demand"
          description="Items quickly added to cart and ready to confirm via WhatsApp."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* Coverage Areas Section */}
      <section>
        <SectionHeading
          eyebrow="COVERAGE AREAS"
          title="Delivery everywhere in Marrakech"
          description="From central neighborhoods to residential areas, coverage continues to expand."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {areas.map((area) => (
            <div key={area.slug} className="rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
              <h3 className="text-lg font-semibold text-slate-900">{area.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{area.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Everything you need to know to order quickly and securely."
        />
        <div className="mt-8 space-y-4">
          {faqItems.map((item) => (
            <details key={item.question} className="rounded-2xl border border-slate-200 p-5 transition hover:border-orange-200">
              <summary className="cursor-pointer text-base font-semibold text-slate-900 flex items-center justify-between">
                {item.question}
                <span className="text-orange-600">+</span>
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
        <SectionHeading
          eyebrow="BLOG"
          title="Delivery tips and guides"
          description="Helpful articles to order better, compare and save time."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.slug} className="rounded-[1.5rem] bg-slate-50 p-6 border border-slate-200/50 transition hover:border-orange-200">
              <p className="text-sm font-medium text-orange-600">{post.category}</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">{post.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{post.description}</p>
              <p className="mt-4 text-sm font-semibold text-slate-900">{post.readingTime}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
