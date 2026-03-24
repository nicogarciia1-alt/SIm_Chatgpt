import { mockProducts, PLATFORM_COMMISSION } from '@/lib/data';

export default function SellerDashboardPage() {
  const gross = mockProducts.reduce((sum, p) => sum + p.price, 0);
  const commission = Number((gross * PLATFORM_COMMISSION).toFixed(2));
  const net = Number((gross - commission).toFixed(2));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Seller Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Stat title="Total products" value={`${mockProducts.length}`} />
        <Stat title="Gross revenue" value={`$${gross.toFixed(2)}`} />
        <Stat title={`Net after ${PLATFORM_COMMISSION * 100}%`} value={`$${net}`} />
      </div>

      <section className="rounded-xl border border-zinc-800 bg-card p-4">
        <h2 className="mb-3 text-lg font-semibold">Manage products</h2>
        <div className="space-y-2">
          {mockProducts.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-lg border border-zinc-800 p-3">
              <div>
                <p className="font-medium">{p.title}</p>
                <p className="text-sm text-zinc-400">{p.fileType} • {p.subcategory}</p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-md border border-zinc-700 px-3 py-1 text-sm">Edit</button>
                <button className="rounded-md bg-accent px-3 py-1 text-sm text-black">Upload new version</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-zinc-800 bg-card p-4">
        <h2 className="mb-3 text-lg font-semibold">Upload product</h2>
        <form className="grid gap-3 md:grid-cols-2">
          <input className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2" placeholder="Title" />
          <input className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2" placeholder="Price" />
          <select className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"><option>Category</option></select>
          <select className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"><option>Subcategory</option></select>
          <input className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 md:col-span-2" placeholder="Tags (comma separated)" />
          <textarea className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 md:col-span-2" rows={4} placeholder="Description" />
          <button type="button" className="rounded-md bg-accent px-4 py-2 font-semibold text-black md:col-span-2">Create product</button>
        </form>
      </section>
    </div>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-card p-4">
      <p className="text-sm text-zinc-400">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
