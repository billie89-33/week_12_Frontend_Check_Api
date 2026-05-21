import { Link, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function AdminLayout() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-xl shadow-slate-950/20 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Admin dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Control center</h1>
            <p className="mt-2 text-slate-400">Signed in as {user?.username || 'Admin'}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-700"
            >
              Visit store
            </Link>
            <button
              onClick={logout}
              className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-lg shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Revenue</p>
            <p className="mt-4 text-4xl font-semibold text-white">฿ 76,400</p>
            <p className="mt-2 text-slate-400">24% growth over last period</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-lg shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Orders</p>
            <p className="mt-4 text-4xl font-semibold text-white">254</p>
            <p className="mt-2 text-slate-400">High demand for premium sneakers</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-lg shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Products</p>
            <p className="mt-4 text-4xl font-semibold text-white">32</p>
            <p className="mt-2 text-slate-400">Fresh items ready to publish</p>
          </div>
        </div>

        <section className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-xl shadow-slate-950/15">
          <h2 className="text-xl font-semibold text-white">Admin insights</h2>
          <p className="mt-3 text-slate-400">จัดการสินค้าทั้งหมด ดูสรุปคำสั่งซื้อ และปรับโปรโมชั่นของร้านได้ที่นี่</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-800 p-4 text-slate-200">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Today</p>
              <p className="mt-2 text-3xl font-semibold">135</p>
              <p className="mt-2 text-slate-400">active sessions</p>
            </div>
            <div className="rounded-3xl bg-slate-800 p-4 text-slate-200">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Alerts</p>
              <p className="mt-2 text-3xl font-semibold">4</p>
              <p className="mt-2 text-slate-400">requires review</p>
            </div>
          </div>
        </section>
        <Outlet />
      </div>
    </div>
  )
}
