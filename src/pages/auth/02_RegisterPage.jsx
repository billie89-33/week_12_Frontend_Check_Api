import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('ลงทะเบียนสำเร็จ! โปรดล็อกอินเพื่อเข้าใช้งาน')
    setTimeout(() => navigate('/login'), 1200)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-950 p-6 shadow-xl shadow-slate-950/30">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Register</p>
        <h3 className="mt-3 text-3xl font-semibold text-white">สร้างบัญชีใหม่</h3>
        <p className="mt-2 text-slate-400">สร้างบัญชี mock ของคุณและทดลอง UI ได้ทันที</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl bg-slate-900/95 p-6 shadow-lg shadow-slate-950/20">
        {message && <div className="rounded-2xl bg-emerald-500/15 px-4 py-3 text-sm text-emerald-200">{message}</div>}
        <label className="block text-sm text-slate-300">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
            required
          />
        </label>
        <label className="block text-sm text-slate-300">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
            required
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Create account
        </button>
      </form>
    </div>
  )
}
