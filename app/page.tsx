import { ProductCard } from '@/components/ProductCard';
import { categories, mockProducts } from '@/lib/data';

export default function HomePage() {
  const featured = mockProducts.filter((p) => p.featured);
  const trending = [...mockProducts].sort((a, b) => (b.trendingScore || 0) - (a.trendingScore || 0));

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-zinc-800 bg-gradient-to-r from-cyan-950/60 to-zinc-900 p-6">
        <h1 className="text-3xl font-black">Digital Sim Racing Marketplace</h1>
        <p className="mt-2 max-w-3xl text-zinc-300">Buy and sell setups, telemetry, liveries, tools, strategies, and training packs from private sim racers.</p>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Browse categories</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {categories.map((category) => (
            <div key={category.id} className="rounded-xl border border-zinc-800 bg-card p-4">
              <h3 className="font-semibold">{category.name}</h3>
              <ul className="mt-2 space-y-1 text-sm text-zinc-400">
                {category.children?.slice(0, 3).map((sub) => <li key={sub.id}>• {sub.name}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Featured products</h2>
          <input placeholder="Search products, tags, sims..." className="w-64 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Trending now</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trending.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </div>
  );
}
