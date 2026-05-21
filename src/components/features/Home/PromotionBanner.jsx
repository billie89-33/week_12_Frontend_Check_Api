export default function PromotionBanner() {
  return (
    <section className="rounded-4xl border border-slate-800 bg-linear-to-r from-slate-900 via-slate-950 to-cyan-700 p-8 shadow-2xl shadow-cyan-500/10">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/90">Tech sale event</p>
          <h2 className="text-4xl font-semibold text-white">Black Friday Flash Deal</h2>
          <p className="max-w-2xl text-slate-200/90">
            รับส่วนลดสูงสุด 40% สำหรับรองเท้ากีฬาระดับพรีเมียม ตอบโจทย์ทั้งสไตล์และการใช้งาน
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">Free shipping over ฿2,000</span>
            <span className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">Limited time offer</span>
          </div>
        </div>
        <div className="rounded-[28px] bg-slate-950 p-6 text-slate-100 shadow-xl shadow-slate-950/30">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Discount</p>
          <p className="mt-4 text-5xl font-semibold text-white">40%</p>
          <p className="mt-2 text-slate-400">for the latest sportswear collection</p>
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between rounded-3xl bg-slate-900/80 px-4 py-3 text-slate-300">
              <span>Fast delivery</span>
              <span className="text-cyan-300">Express</span>
            </div>
            <div className="flex items-center justify-between rounded-3xl bg-slate-900/80 px-4 py-3 text-slate-300">
              <span>24/7 support</span>
              <span className="text-cyan-300">Ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
