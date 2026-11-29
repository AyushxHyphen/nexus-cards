import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-void-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulseGlow rounded-full bg-cyan-glow shadow-glow-cyan" />
          <span className="font-display text-lg font-bold tracking-widest text-white">
            NEXUS<span className="text-cyan-glow">.</span>
          </span>
        </Link>

        {user && (
          <nav className="flex items-center gap-6 font-display text-sm uppercase tracking-wider">
            <Link to="/" className="text-white/70 transition hover:text-cyan-glow">
              Dashboard
            </Link>
            <Link to="/leaderboard" className="text-white/70 transition hover:text-cyan-glow">
              Leaderboard
            </Link>
            <span className="text-white/30">{user.username}</span>
            <button
              onClick={handleLogout}
              className="rounded-sm border border-violet-glow/50 px-3 py-1.5 text-violet-glow transition hover:bg-violet-glow/10"
            >
              Sign out
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
