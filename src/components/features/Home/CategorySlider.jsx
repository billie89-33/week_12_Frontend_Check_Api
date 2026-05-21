export default function CategorySlider({ categories = [] }) {
  return (
    <section className="rounded-4xl border border-slate-800 bg-slate-950/95 p-5 shadow-xl shadow-slate-950/20">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/90">Category slider</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Browse by category</h2>
        </div>
      </div>
      <div className="mt-6 flex gap-4 overflow-x-auto pb-2">
        {categories.map((category) => (
          <div key={category.id} className="min-w-[140px] rounded-3xl border border-slate-800 bg-slate-900 px-5 py-4 text-center shadow-sm shadow-slate-950/20">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500/10 text-2xl">
              {category.icon}
            </div>
            <p className="font-semibold text-white">{category.name}</p>
            <p className="mt-2 text-sm text-slate-400">{category.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
