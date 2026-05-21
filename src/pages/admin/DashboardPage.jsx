export default function DashboardPage() {
  return (
    <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-xl shadow-slate-950/20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Welcome back</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Admin Dashboard</h2>
        </div>
        <div className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">Quick overview</div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-3xl bg-slate-950 p-6 text-slate-100 shadow-lg shadow-slate-950/30">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Daily traffic</p>
          <p className="mt-4 text-4xl font-semibold">21.4k</p>
          <p className="mt-2 text-slate-400">เติบโต 11% จากเมื่อวาน</p>
        </div>
        <div className="rounded-3xl bg-slate-950 p-6 text-slate-100 shadow-lg shadow-slate-950/30">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Conversion</p>
          <p className="mt-4 text-4xl font-semibold">6.9%</p>
          <p className="mt-2 text-slate-400">ยอดขายดีขึ้นทุกช่วงเช้า</p>
        </div>
        <div className="rounded-3xl bg-slate-950 p-6 text-slate-100 shadow-lg shadow-slate-950/30">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Customer score</p>
          <p className="mt-4 text-4xl font-semibold">4.9/5</p>
          <p className="mt-2 text-slate-400">รีวิวแง่บวกสูงสุด</p>
        </div>
      </div>
    </div>
  )
}
