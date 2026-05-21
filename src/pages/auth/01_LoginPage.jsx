import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function LoginPage() {
  const [email, setEmail] = useState('admin@bank.com')
  const [password, setPassword] = useState('password123')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    const response = await login(email, password)
    setIsSubmitting(false)

    if (response.success) {
      navigate('/')
    } else {
      setError(response.error || 'Login failed')
    }
  }

  return (
    <div className="space-y-6">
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
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
          />
        </label>
        <label className="block text-sm text-slate-300">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </div>
  )
}
