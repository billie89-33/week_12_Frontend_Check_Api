import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function LogoutPage() {
  const { logout } = useAuth()
  const [status, setStatus] = useState('Logging out...')
  const navigate = useNavigate()

  useEffect(() => {
    async function doLogout() {
      const response = await logout()
      if (response.success) {
        setStatus('You have been logged out.')
        window.setTimeout(() => navigate('/login', { replace: true }), 800)
      } else {
        setStatus('Unable to log out. Please try again.')
      }
    }
    doLogout()
  }, [logout, navigate])

  return (
    <div className="rounded-3xl bg-slate-950 p-8 text-center shadow-xl shadow-slate-950/30">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Logout</p>
      <h2 className="mt-4 text-3xl font-semibold text-white">{status}</h2>
      <p className="mt-2 text-slate-400">Redirecting to login page shortly...</p>
    </div>
  )
}
