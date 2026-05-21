import { useMemo } from 'react'
import { useAuth } from '../../hooks/useAuth'

export default function UserProfilePage() {
  const { user } = useAuth()
  const avatarLetter = useMemo(() => {
    const email = user?.email || ''
    return email.charAt(0).toUpperCase() || 'U'
  }, [user])

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-8 shadow-xl shadow-slate-950/30">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500 text-4xl font-bold text-slate-950">
            {avatarLetter}
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Welcome!</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">{user?.username || 'Guest User'}</h1>
            <p className="mt-2 text-slate-400">Your email: {user?.email || 'Unknown'}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl bg-slate-950 p-6 text-slate-200 shadow-inner shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">User data</p>
          <p className="mt-4 text-lg text-white">Role: {user?.role || 'guest'}</p>
          <p className="mt-2 text-slate-400">ID: {user?.id || 'N/A'}</p>
        </div>
        <div className="rounded-3xl bg-slate-950 p-6 text-slate-200 shadow-inner shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Session</p>
          <p className="mt-4 text-lg text-white">Active session detected</p>
          <p className="mt-2 text-slate-400">The app will keep you signed in until logout.</p>
        </div>
      </div>
    </div>
  )
}
