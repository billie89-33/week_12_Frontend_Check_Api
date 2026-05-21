import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchProductDetailsApi } from '../../components/features/productDetail/api/product.api'

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    fetchProductDetailsApi(id).then(setProduct)
  }, [id])

  if (!product) {
    return <div className="text-slate-300">Loading product details...</div>
  }

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-xl shadow-slate-950/20">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <img src={product.imageUrl} alt={product.name} className="aspect-4/3 w-full rounded-3xl object-cover shadow-2xl shadow-slate-950/30 lg:w-1/2" />
        <div className="space-y-5 lg:w-1/2">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Product detail</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">{product.name}</h1>
          </div>
          <div className="rounded-3xl bg-slate-950 p-5 text-slate-200">
            <p className="text-slate-400">{product.description}</p>
            <div className="mt-5 flex items-center gap-4">
              <span className="text-3xl font-semibold text-white">฿ {product.price}</span>
              <span className="rounded-full bg-rose-500/15 px-3 py-1 text-sm text-rose-200">
                {product.discount}% off
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => alert(`Added ${product.name} to your cart successfully!`)}
              className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Add to cart 🛒
            </button>
            <Link
              to="/"
              className="rounded-3xl border border-slate-700 bg-slate-900/90 px-5 py-3 text-sm text-slate-200 transition hover:border-slate-600"
            >
              Back to shop
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
