import { Link } from 'react-router-dom'

export default function HeroBanner() {
  return (
    <section className="rounded-4xl border border-slate-800 bg-linear-to-br from-slate-900 via-slate-950 to-slate-900 p-6 shadow-2xl shadow-slate-950/30 sm:p-8">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="space-y-6">
          <p className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300">
            New release · Spring drop
          </p>
          <div className="space-y-4">
            <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Premium performance shoes for bold city journeys
            </h1>
            <p className="max-w-xl text-slate-300 sm:text-lg">
              พบกับดีไซน์ที่ผสานความเบาและสไตล์ล้ำหน้า พร้อมบทบาทเดียวที่ตอบทุกกิจกรรม
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/category"
              className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Explore categories
            </Link>
            <button
              type="button"
              className="rounded-full border border-slate-700 bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-600"
            >
              Discover more
            </button>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <span className="rounded-full bg-slate-800 px-3 py-2">Limited to 120 units</span>
            <span className="rounded-full bg-slate-800 px-3 py-2">Fast delivery</span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-4xl bg-slate-950 p-5 shadow-2xl shadow-cyan-500/10">
          <div className="absolute inset-x-0 top-0 h-1/2 bg-cyan-500/10 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between gap-6">
            <div className="rounded-[28px] bg-slate-900 p-5 text-slate-200 shadow-xl shadow-slate-950/40">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Featured</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Aero Runner XR</h2>
              <p className="mt-3 text-slate-400">รองเท้าที่รวมทั้งความสบายและความเฉียบ พร้อมให้คุณวิ่งในทุกเส้นทาง</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950 p-4 text-slate-200 shadow-inner shadow-slate-900/40">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Speed</p>
                <p className="mt-3 text-3xl font-semibold text-white">9.8</p>
              </div>
              <div className="rounded-3xl bg-slate-950 p-4 text-slate-200 shadow-inner shadow-slate-900/40">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Comfort</p>
                <p className="mt-3 text-3xl font-semibold text-white">Ultra</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span className="h-2 w-2 rounded-full bg-slate-700" />
              <span className="h-2 w-2 rounded-full bg-slate-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
