export default function SidebarNews() {
  return (
    <section className="grid gap-6 xl:grid-cols-[1.6fr_0.9fr]">
      <div className="grid gap-6 rounded-[32px] border border-slate-800 bg-slate-900/95 p-6 shadow-xl shadow-slate-950/20">
        <div className="rounded-[28px] bg-slate-950 p-6 text-slate-200 shadow-inner shadow-slate-950/15">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/90">Frame 3</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">Luxury comfort at every step</h3>
          <p className="mt-3 text-slate-400">รองเท้าดีไซน์ชัดเจน พร้อมโทนสีเรียบหรู ที่เข้ากับทุกชุด</p>
        </div>
        <div className="rounded-[28px] bg-slate-950 p-6 text-slate-200 shadow-inner shadow-slate-950/15">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/90">Frame 2</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">Built for adventures in the city</h3>
          <p className="mt-3 text-slate-400">พื้นรองเท้าคุณภาพเยี่ยม พร้อมทุกการเดินทางและกิจกรรมกลางแจ้ง</p>
        </div>
      </div>
      <div className="space-y-4 rounded-4xl border border-slate-800 bg-slate-900/95 p-6 shadow-xl shadow-slate-950/20">
        <div className="sticky top-6 space-y-4">
          <div className="rounded-[28px] bg-slate-950 p-5 shadow-inner shadow-slate-950/10">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/90">News feed</p>
            <h3 className="mt-3 text-xl font-semibold text-white">Weekly highlights</h3>
          </div>
          <div className="space-y-4">
            {['New stock arrivals', 'Brand collaboration', 'Weekend flash sale'].map((note) => (
              <div key={note} className="flex gap-3 rounded-3xl bg-slate-950 p-4">
                <div className="grid h-14 w-14 place-items-center rounded-3xl bg-cyan-500/10 text-2xl">✨</div>
                <div>
                  <p className="font-semibold text-white">{note}</p>
                  <p className="text-sm text-slate-400">อัปเดตล่าสุดจากทีม design และ marketing</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
