import { useLoginForm } from '../../components/features/auth/hooks/useLoginForm'

export default function LoginPage() {
  const { values, showPassword, setShowPassword, error, isSubmitting, handleChange, handleSubmit } = useLoginForm()

  return (
    <div className="relative space-y-6">
      {isSubmitting && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/90 text-white">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-8 text-center shadow-2xl shadow-slate-950/40">
            <p className="text-xl font-semibold">Signing in...</p>
            <p className="mt-3 text-slate-400">กำลังตรวจสอบข้อมูลผู้ใช้งาน กรุณารอสักครู่</p>
          </div>
        </div>
      )}

      <div className="rounded-3xl bg-slate-950 p-6 shadow-xl shadow-slate-950/30">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Login</p>
        <h3 className="mt-3 text-3xl font-semibold text-white">เข้าสู่ระบบผู้ดูแล</h3>
        <p className="mt-2 text-slate-400">ใช้บัญชี mock admin เพื่อเข้าถึงแดชบอร์ด</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl bg-slate-900/95 p-6 shadow-lg shadow-slate-950/20">
        {error && <div className="rounded-2xl bg-rose-500/15 px-4 py-3 text-sm text-rose-200">{error}</div>}
        <label className="block text-sm text-slate-300">
          Email
          <input
            type="email"
            value={values.email}
            onChange={handleChange('email')}
            className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
            required
          />
        </label>
        <label className="block text-sm text-slate-300">
          Password
          <input
            type={showPassword ? 'text' : 'password'}
            value={values.password}
            onChange={handleChange('password')}
            className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
            required
          />
        </label>
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <input
            type="checkbox"
            id="showPassword"
            checked={showPassword}
            onChange={(event) => setShowPassword(event.target.checked)}
            className="h-4 w-4 rounded border-slate-700 bg-slate-800 text-cyan-400 focus:ring-cyan-400"
          />
          <label htmlFor="showPassword">Show Password</label>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Submit
        </button>
      </form>

      <p className="pt-4 text-center text-sm text-slate-500">Made with ❤️ by JSD 🧑‍💻 👩‍💻 TH 🇹🇭</p>
    </div>
  )
}
