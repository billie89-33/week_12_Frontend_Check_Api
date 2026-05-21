import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Owner', to: '/category' },
]

function NavLinkItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `rounded-full px-4 py-2 transition ${
          isActive ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' : 'text-slate-100/80 hover:text-white'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

export default function UserLayout() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-900/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Modern Shop</p>
            <h1 className="text-2xl font-semibold text-white">E-Commerce Experience</h1>
            {user ? (
              <p className="mt-1 text-sm text-slate-400">Signed in as {user.email}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {navigation.map((item) => (
              <NavLinkItem key={item.to} to={item.to}>
                {item.label}
              </NavLinkItem>
            ))}
            {user && (
              <NavLinkItem to="/profile">Profile</NavLinkItem>
            )}
            {user?.role === 'admin' && (
              <NavLinkItem to="/admin">🔑 Admin Section</NavLinkItem>
            )}
            {!user ? (
              <>
                <NavLinkItem to="/login">Login</NavLinkItem>
                <NavLinkItem to="/register">Register</NavLinkItem>
              </>
            ) : (
              <NavLinkItem to="/logout">Logout</NavLinkItem>
            )}
            <div className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">
              Cart <span className="ml-2 rounded-full bg-cyan-400 px-2 py-1 text-slate-950">0</span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
