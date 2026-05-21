import { Link } from 'react-router-dom'

export default function ProductGrid({ products = [] }) {
  if (!products.length) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-8 text-center text-slate-400 shadow-xl shadow-slate-950/20">
        Loading featured products...
      </div>
    )
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/90">Featured products</p>
          <h2 className="text-3xl font-semibold text-white">New arrivals for your wardrobe</h2>
        </div>
        <Link
          to="/category"
          className="rounded-full bg-slate-800 px-5 py-3 text-sm text-slate-200 transition hover:bg-slate-700"
        >
          View all categories
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <div key={product.id} className="group rounded-[28px] border border-slate-800 bg-slate-950 p-5 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-52 w-full rounded-3xl object-cover shadow-inner shadow-slate-900/30"
            />
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">-{product.discount}%</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-semibold text-white">฿ {product.price}</span>
                <span className="text-sm text-slate-500 line-through">฿ {product.originalPrice}</span>
              </div>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => alert(`Added ${product.name} to your cart successfully!`)}
                  className="w-full rounded-3xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  Add to cart 🛒
                </button>
                <Link
                  to={`/product/${product.id}`}
                  className="inline-block w-full rounded-3xl border border-slate-700 bg-slate-800 px-4 py-3 text-center text-sm text-slate-200 transition hover:bg-slate-700"
                >
                  View details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
