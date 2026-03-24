import Image from 'next/image';
import { Product } from '@/lib/types';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded-xl border border-zinc-800 bg-card p-3 shadow-lg shadow-black/20">
      <div className="relative mb-3 h-40 overflow-hidden rounded-lg">
        <Image src={product.previewUrl} alt={product.title} fill className="object-cover" />
      </div>
      <p className="mb-1 text-xs text-zinc-400">{product.category} • {product.subcategory}</p>
      <h3 className="text-sm font-semibold">{product.title}</h3>
      <p className="mt-2 line-clamp-2 text-xs text-zinc-300">{product.description}</p>
      <div className="mt-3 flex flex-wrap gap-1">
        {product.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">#{tag}</span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-bold text-accent">${product.price}</span>
        <button className="rounded-md bg-accent px-3 py-1 text-xs font-semibold text-black hover:opacity-90">Buy & Download</button>
      </div>
    </article>
  );
}
