import { useEffect, useState } from 'react'
import { fetchCategoriesApi } from '../../components/features/category/api/category.api'

export default function CategoryPage() {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetchCategoriesApi().then(setCategories)
  }, [])

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-xl shadow-slate-950/20">
        <h2 className="text-3xl font-semibold text-white">Categories</h2>
        <p className="mt-2 text-slate-400">สำรวจหมวดหมู่สินค้าที่ยอดนิยมทั้งหมด</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((item) => (
          <div key={item.id} className="rounded-3xl border border-slate-800 bg-slate-950 p-6 text-center shadow-lg shadow-slate-950/20">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/10 text-3xl">
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold text-white">{item.name}</h3>
            <p className="mt-2 text-slate-400">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
